import { t } from 'elysia'

export const DbtAdapterVersionSchema = t.UnionEnum(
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
  { title: 'DbtAdapterVersion', description: 'An enumeration.', default: undefined },
)

export const SnowflakeConnectionSchema = t.Object(
  {
    account: t.String({ minLength: 1, maxLength: 255, title: 'Account' }),
    database: t.String({ minLength: 1, maxLength: 255, title: 'Database' }),
    warehouse: t.String({ minLength: 1, maxLength: 255, title: 'Warehouse' }),
    client_session_keep_alive: t.Optional(
      t.Boolean({ title: 'Client Session Keep Alive', default: false }),
    ),
    role: t.Optional(t.String({ minLength: 1, maxLength: 255, title: 'Role' })),
    allow_sso: t.Optional(t.Boolean({ title: 'Allow Sso', default: false })),
    oauth_client_id: t.Optional(t.String({ title: 'Oauth Client Id', writeOnly: true })),
    oauth_client_secret: t.Optional(t.String({ title: 'Oauth Client Secret', writeOnly: true })),
  },
  { title: 'SnowflakeConnection' },
)

export const PostgresConnectionSchema = t.Object(
  {
    hostname: t.String({ minLength: 1, maxLength: 1024, title: 'Hostname' }),
    dbname: t.String({ minLength: 1, maxLength: 63, title: 'Dbname' }),
    port: t.Optional(
      t.Integer({ maximum: 65535, exclusiveMinimum: 0, title: 'Port', default: 5432 }),
    ),
    retries: t.Optional(t.Integer({ minimum: 0, maximum: 10, title: 'Retries' })),
  },
  { title: 'PostgresConnection' },
)

export const RedshiftConnectionSchema = t.Object(
  {
    hostname: t.String({ title: 'Hostname' }),
    dbname: t.String({ title: 'Dbname' }),
    port: t.Optional(
      t.Integer({ maximum: 65535, exclusiveMinimum: 0, title: 'Port', default: 5439 }),
    ),
    retries: t.Optional(t.Integer({ minimum: 0, maximum: 10, title: 'Retries' })),
  },
  { title: 'RedshiftConnection' },
)

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = t.UnionEnum(
  ['interactive', 'batch'],
  { title: 'Priority', description: 'An enumeration.', default: undefined },
)

export const BigqueryConnectionSchema = t.Object(
  {
    project_id: t.String({ minLength: 1, maxLength: 255, title: 'Project Id' }),
    timeout_seconds: t.Integer({ maximum: 86400, exclusiveMinimum: 0, title: 'Timeout Seconds' }),
    private_key_id: t.String({ minLength: 1, maxLength: 255, title: 'Private Key Id' }),
    private_key: t.String({ title: 'Private Key', writeOnly: true }),
    client_email: t.String({ minLength: 1, maxLength: 1024, title: 'Client Email' }),
    client_id: t.String({ minLength: 1, maxLength: 255, title: 'Client Id' }),
    auth_uri: t.String({ title: 'Auth Uri' }),
    token_uri: t.String({ title: 'Token Uri' }),
    auth_provider_x509_cert_url: t.String({ title: 'Auth Provider X509 Cert Url' }),
    client_x509_cert_url: t.String({ title: 'Client X509 Cert Url' }),
    priority: t.Optional(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
    scopes: t.Optional(t.Array(t.String(), { title: 'Scopes' })),
    location: t.Optional(t.String({ minLength: 1, maxLength: 255, title: 'Location' })),
    maximum_bytes_billed: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Maximum Bytes Billed' }),
    ),
    execution_project: t.Optional(t.String({ title: 'Execution Project' })),
    impersonate_service_account: t.Optional(t.String({ title: 'Impersonate Service Account' })),
    retries: t.Optional(t.Integer({ minimum: 0, maximum: 60, title: 'Retries', default: 1 })),
    job_retry_deadline_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Retry Deadline Seconds' }),
    ),
    job_creation_timeout_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Creation Timeout Seconds' }),
    ),
    application_id: t.Optional(t.String({ title: 'Application Id', writeOnly: true })),
    application_secret: t.Optional(t.String({ title: 'Application Secret', writeOnly: true })),
    gcs_bucket: t.Optional(t.String({ title: 'Gcs Bucket' })),
    dataproc_region: t.Optional(t.String({ title: 'Dataproc Region' })),
    dataproc_cluster_name: t.Optional(t.String({ title: 'Dataproc Cluster Name' })),
    api_endpoint: t.Optional(t.String({ title: 'Api Endpoint' })),
  },
  { title: 'BigqueryConnection' },
)

export const DeploymentEnvironmentAuthTypeSchema = t.UnionEnum(
  ['service-account-json', 'external-oauth-wif'],
  { title: 'DeploymentEnvironmentAuthType', description: 'An enumeration.', default: undefined },
)

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = t.UnionEnum(
  ['interactive', 'batch'],
  { title: 'Priority', description: 'An enumeration.', default: undefined },
)

export const BigqueryConnectionV1Schema = t.Object(
  {
    deployment_env_auth_type: t.Optional(DeploymentEnvironmentAuthTypeSchema),
    project_id: t.String({ minLength: 1, maxLength: 255, title: 'Project Id' }),
    private_key_id: t.Optional(t.String({ maxLength: 255, title: 'Private Key Id' })),
    private_key: t.Optional(t.String({ title: 'Private Key', writeOnly: true })),
    client_email: t.Optional(t.String({ maxLength: 1024, title: 'Client Email' })),
    client_id: t.Optional(t.String({ maxLength: 255, title: 'Client Id' })),
    auth_uri: t.Optional(t.String({ title: 'Auth Uri' })),
    token_uri: t.Optional(t.String({ title: 'Token Uri' })),
    auth_provider_x509_cert_url: t.Optional(t.String({ title: 'Auth Provider X509 Cert Url' })),
    client_x509_cert_url: t.Optional(t.String({ title: 'Client X509 Cert Url' })),
    job_execution_timeout_seconds: t.Optional(
      t.Integer({ maximum: 86400, exclusiveMinimum: 0, title: 'Job Execution Timeout Seconds' }),
    ),
    priority: t.Optional(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
    scopes: t.Optional(t.Array(t.String(), { title: 'Scopes' })),
    location: t.Optional(t.String({ minLength: 1, maxLength: 255, title: 'Location' })),
    maximum_bytes_billed: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Maximum Bytes Billed' }),
    ),
    execution_project: t.Optional(t.String({ title: 'Execution Project' })),
    impersonate_service_account: t.Optional(t.String({ title: 'Impersonate Service Account' })),
    retries: t.Optional(t.Integer({ minimum: 0, maximum: 60, title: 'Retries' })),
    job_retry_deadline_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Retry Deadline Seconds' }),
    ),
    job_creation_timeout_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Creation Timeout Seconds' }),
    ),
    application_id: t.Optional(t.String({ title: 'Application Id', writeOnly: true })),
    application_secret: t.Optional(t.String({ title: 'Application Secret', writeOnly: true })),
    gcs_bucket: t.Optional(t.String({ title: 'Gcs Bucket' })),
    dataproc_region: t.Optional(t.String({ title: 'Dataproc Region' })),
    dataproc_cluster_name: t.Optional(t.String({ title: 'Dataproc Cluster Name' })),
    api_endpoint: t.Optional(t.String({ title: 'Api Endpoint' })),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use credentials.adapter_version',
      }),
    ),
  },
  { title: 'BigqueryConnectionV1' },
)

export const ClickHouseConnectionSchema = t.Object(
  {
    host: t.String({ minLength: 1, maxLength: 1024, title: 'Host' }),
    port: t.Optional(
      t.Integer({ maximum: 65535, exclusiveMinimum: 0, title: 'Port', default: 8443 }),
    ),
    database: t.Optional(t.String({ maxLength: 255, title: 'Database', default: '' })),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use credentials.adapter_version',
      }),
    ),
  },
  { title: 'ClickHouseConnection' },
)

export const DatabricksConnectionSchema = t.Object(
  {
    host: t.String({ pattern: '.*databricks.*', title: 'Host' }),
    http_path: t.String({ pattern: '^(\\/sql\\/|sql\\/)', title: 'Http Path' }),
    catalog: t.Optional(t.String({ title: 'Catalog', default: '' })),
    client_id: t.Optional(t.String({ title: 'Client Id', writeOnly: true })),
    client_secret: t.Optional(t.String({ title: 'Client Secret', writeOnly: true })),
    scopes: t.Optional(t.Array(t.String(), { title: 'Scopes' })),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'DatabricksConnection' },
)

export const MethodSchema = t.Literal('odbc', { title: 'Method', description: 'An enumeration.' })

export const DatabricksSparkConnectionSchema = t.Object(
  {
    host: t.String({ title: 'Host' }),
    method: t.Optional(MethodSchema),
    port: t.Optional(t.Integer({ minimum: 1, maximum: 65535, title: 'Port', default: 443 })),
    cluster: t.Optional(t.String({ title: 'Cluster', default: '' })),
    endpoint: t.Optional(t.String({ title: 'Endpoint', default: '' })),
    driver: t.Optional(
      t.String({ title: 'Driver', default: '/opt/simba/spark/lib/64/libsparkodbc_sb64.so' }),
    ),
    organization: t.Optional(t.String({ title: 'Organization', default: '' })),
    user: t.Optional(t.String({ title: 'User', default: '' })),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'DatabricksSparkConnection' },
)

export const TrinoConnectionSchema = t.Object(
  {
    host: t.String({ title: 'Host' }),
    method: t.Optional(t.String({ title: 'Method', default: 'ldap' })),
    port: t.Optional(
      t.Integer({ maximum: 65535, exclusiveMinimum: 0, title: 'Port', default: 443 }),
    ),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'TrinoConnection' },
)

export const FabricConnectionSchema = t.Object(
  {
    server: t.String({ title: 'Server' }),
    database: t.String({ title: 'Database' }),
    driver: t.Optional(t.String({ title: 'Driver', default: 'ODBC Driver 18 for SQL Server' })),
    port: t.Optional(t.Integer({ minimum: 1, maximum: 65535, title: 'Port', default: 1433 })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries', default: 1 })),
    login_timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Login Timeout', default: 0 }),
    ),
    query_timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Query Timeout', default: 0 }),
    ),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'FabricConnection' },
)

export const SynapseConnectionSchema = t.Object(
  {
    host: t.String({ title: 'Host' }),
    database: t.String({ title: 'Database' }),
    driver: t.Optional(t.String({ title: 'Driver', default: 'ODBC Driver 18 for SQL Server' })),
    port: t.Optional(
      t.Integer({ maximum: 65535, exclusiveMinimum: 0, title: 'Port', default: 1433 }),
    ),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries', default: 1 })),
    login_timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Login Timeout', default: 0 }),
    ),
    query_timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Query Timeout', default: 0 }),
    ),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'SynapseConnection' },
)

export const ConnectionMethodSchema = t.UnionEnum(['http', 'thrift'], {
  title: 'ConnectionMethod',
  description: 'An enumeration.',
  default: undefined,
})

export const ApacheSparkConnectionSchema = t.Object(
  {
    host: t.String({ title: 'Host' }),
    cluster: t.String({ title: 'Cluster' }),
    method: t.Optional(ConnectionMethodSchema),
    connect_timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Connect Timeout', default: 10 }),
    ),
    connect_retries: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Connect Retries', default: 0 }),
    ),
    organization: t.Optional(t.String({ title: 'Organization', default: '' })),
    user: t.Optional(t.String({ title: 'User', default: '' })),
    auth: t.Optional(t.String({ title: 'Auth', default: '' })),
    kerberos_service_name: t.Optional(t.String({ title: 'Kerberos Service Name', default: '' })),
    port: t.Optional(t.Integer({ minimum: 1, maximum: 65535, title: 'Port', default: 443 })),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'ApacheSparkConnection' },
)

export const AthenaConnectionSchema = t.Object(
  {
    region_name: t.String({ title: 'Region Name' }),
    database: t.String({ title: 'Database' }),
    work_group: t.Optional(t.String({ title: 'Work Group' })),
    spark_work_group: t.Optional(t.String({ title: 'Spark Work Group' })),
    s3_staging_dir: t.String({ title: 'S3 Staging Dir' }),
    s3_data_dir: t.Optional(t.String({ title: 'S3 Data Dir' })),
    s3_data_naming: t.Optional(t.String({ title: 'S3 Data Naming' })),
    s3_tmp_table_dir: t.Optional(t.String({ title: 'S3 Tmp Table Dir' })),
    poll_interval: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Poll Interval' })),
    num_retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Num Retries' })),
    num_boto3_retries: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Num Boto3 Retries' }),
    ),
    num_iceberg_retries: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Num Iceberg Retries' }),
    ),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'AthenaConnection' },
)

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = t.Literal('jwt_bearer', {
  title: 'AuthType',
  description: 'An enumeration.',
})

export const SalesforceConnectionSchema = t.Object(
  {
    login_url: t.String({ minLength: 1, maxLength: 255, title: 'Login Url' }),
    database: t.Optional(
      t.String({ minLength: 1, maxLength: 255, title: 'Database', default: 'default' }),
    ),
    data_transform_run_timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Data Transform Run Timeout',
        default: 180000,
      }),
    ),
    auth_type: t.Optional(SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'SalesforceConnection' },
)

export const TeradataConnectionSchema = t.Object(
  {
    port: t.Optional(t.String({ title: 'Port' })),
    tmode: t.Optional(t.Literal('ANSI', { title: 'Tmode', default: 'ANSI' })),
    host: t.String({ title: 'Host' }),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
    request_timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Request Timeout' })),
    adapter_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Adapter Id',
        description: 'Deprecated, use connection_details.adapter_version',
      }),
    ),
  },
  { title: 'TeradataConnection' },
)

export const AccountConnectionCreateBodyRequestSchema = t.Object(
  {
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the connection is associated with',
    }),
    name: t.String({ title: 'Name', description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema,
    private_link_endpoint_id: t.Optional(t.String({ title: 'Private Link Endpoint Id' })),
    is_ssh_tunnel_enabled: t.Optional(
      t.Boolean({ title: 'Is Ssh Tunnel Enabled', default: false }),
    ),
    oauth_configuration_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Oauth Configuration Id' }),
    ),
    config: t.Union(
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
      { title: 'Config', description: 'The adapter-specific configuration for the connection' },
    ),
  },
  {
    additionalProperties: false,
    title: 'AccountConnectionCreateBody',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const AccountConnectionDetailSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the connection is associated with',
    }),
    name: t.String({ title: 'Name', description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema,
    private_link_endpoint_id: t.Optional(t.String({ title: 'Private Link Endpoint Id' })),
    is_ssh_tunnel_enabled: t.Optional(
      t.Boolean({ title: 'Is Ssh Tunnel Enabled', default: false }),
    ),
    oauth_redirect_uri: t.String({
      title: 'Oauth Redirect Uri',
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
    }),
    oauth_configuration_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Oauth Configuration Id' }),
    ),
    is_configured_for_native_oauth: t.Optional(
      t.Boolean({ title: 'Is Configured For Native Oauth' }),
    ),
    platform_metadata_credentials_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Platform Metadata Credentials Id',
      }),
    ),
    analytics_credentials_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Analytics Credentials Id' }),
    ),
    config: t.Union(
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
      { title: 'Config', description: 'The adapter-specific configuration for the connection' },
    ),
  },
  { title: 'AccountConnectionDetail' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Code' })),
    is_success: t.Optional(t.Boolean({ title: 'Is Success' })),
    user_message: t.Optional(t.String({ title: 'User Message' })),
    developer_message: t.Optional(t.String({ title: 'Developer Message', default: '' })),
  },
  { title: 'Status' },
)

export const AccountConnectionDetailResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: AccountConnectionDetailSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'AccountConnectionDetailResponse' },
)

export const AccountConnectionListSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the connection is associated with',
    }),
    name: t.String({ title: 'Name', description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema,
    private_link_endpoint_id: t.Optional(t.String({ title: 'Private Link Endpoint Id' })),
    is_ssh_tunnel_enabled: t.Optional(
      t.Boolean({ title: 'Is Ssh Tunnel Enabled', default: false }),
    ),
    oauth_configuration_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Oauth Configuration Id',
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
    ),
    environment__count: t.Integer({
      maximum: 9007199254740991,
      title: 'Environment  Count',
      description: 'The number of environments using this connection',
    }),
    platform_metadata_credentials_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Platform Metadata Credentials Id',
      }),
    ),
    analytics_credentials_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Analytics Credentials Id' }),
    ),
    config: t.Optional(
      t.Union(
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
          title: 'Config',
          description:
            'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
        },
      ),
    ),
  },
  { title: 'AccountConnectionList' },
)

export const AccountConnectionListResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: AccountConnectionListSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'AccountConnectionListResponse' },
)

export const OptionalSnowflakeConnectionSchema = t.Object(
  {
    account: t.Optional(t.String({ title: 'Account' })),
    database: t.Optional(t.String({ title: 'Database' })),
    warehouse: t.Optional(t.String({ title: 'Warehouse' })),
    client_session_keep_alive: t.Optional(t.Boolean({ title: 'Client Session Keep Alive' })),
    role: t.Optional(t.String({ title: 'Role' })),
    allow_sso: t.Optional(t.Boolean({ title: 'Allow Sso' })),
    oauth_client_id: t.Optional(t.String({ title: 'Oauth Client Id', writeOnly: true })),
    oauth_client_secret: t.Optional(t.String({ title: 'Oauth Client Secret', writeOnly: true })),
  },
  { title: 'OptionalSnowflakeConnection' },
)

export const OptionalPostgresConnectionSchema = t.Object(
  {
    hostname: t.Optional(t.String({ title: 'Hostname' })),
    dbname: t.Optional(t.String({ title: 'Dbname' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
  },
  { title: 'OptionalPostgresConnection' },
)

export const OptionalRedshiftConnectionSchema = t.Object(
  {
    hostname: t.Optional(t.String({ title: 'Hostname' })),
    dbname: t.Optional(t.String({ title: 'Dbname' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
  },
  { title: 'OptionalRedshiftConnection' },
)

export const OptionalBigqueryConnectionSchema = t.Object(
  {
    project_id: t.Optional(t.String({ title: 'Project Id' })),
    timeout_seconds: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Timeout Seconds' })),
    private_key_id: t.Optional(t.String({ title: 'Private Key Id' })),
    private_key: t.Optional(t.String({ title: 'Private Key', writeOnly: true })),
    client_email: t.Optional(t.String({ title: 'Client Email' })),
    client_id: t.Optional(t.String({ title: 'Client Id' })),
    auth_uri: t.Optional(t.String({ title: 'Auth Uri' })),
    token_uri: t.Optional(t.String({ title: 'Token Uri' })),
    auth_provider_x509_cert_url: t.Optional(t.String({ title: 'Auth Provider X509 Cert Url' })),
    client_x509_cert_url: t.Optional(t.String({ title: 'Client X509 Cert Url' })),
    priority: t.Optional(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
    scopes: t.Optional(t.Array(t.String(), { title: 'Scopes' })),
    location: t.Optional(t.String({ title: 'Location' })),
    maximum_bytes_billed: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Maximum Bytes Billed' }),
    ),
    execution_project: t.Optional(t.String({ title: 'Execution Project' })),
    impersonate_service_account: t.Optional(t.String({ title: 'Impersonate Service Account' })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
    job_retry_deadline_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Retry Deadline Seconds' }),
    ),
    job_creation_timeout_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Creation Timeout Seconds' }),
    ),
    application_id: t.Optional(t.String({ title: 'Application Id', writeOnly: true })),
    application_secret: t.Optional(t.String({ title: 'Application Secret', writeOnly: true })),
    gcs_bucket: t.Optional(t.String({ title: 'Gcs Bucket' })),
    dataproc_region: t.Optional(t.String({ title: 'Dataproc Region' })),
    dataproc_cluster_name: t.Optional(t.String({ title: 'Dataproc Cluster Name' })),
    api_endpoint: t.Optional(t.String({ title: 'Api Endpoint' })),
  },
  { title: 'OptionalBigqueryConnection' },
)

export const OptionalBigqueryConnectionV1Schema = t.Object(
  {
    deployment_env_auth_type: t.Optional(DeploymentEnvironmentAuthTypeSchema),
    project_id: t.Optional(t.String({ title: 'Project Id' })),
    private_key_id: t.Optional(t.String({ title: 'Private Key Id' })),
    private_key: t.Optional(t.String({ title: 'Private Key', writeOnly: true })),
    client_email: t.Optional(t.String({ title: 'Client Email' })),
    client_id: t.Optional(t.String({ title: 'Client Id' })),
    auth_uri: t.Optional(t.String({ title: 'Auth Uri' })),
    token_uri: t.Optional(t.String({ title: 'Token Uri' })),
    auth_provider_x509_cert_url: t.Optional(t.String({ title: 'Auth Provider X509 Cert Url' })),
    client_x509_cert_url: t.Optional(t.String({ title: 'Client X509 Cert Url' })),
    job_execution_timeout_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Execution Timeout Seconds' }),
    ),
    priority: t.Optional(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
    scopes: t.Optional(t.Array(t.String(), { title: 'Scopes' })),
    location: t.Optional(t.String({ title: 'Location' })),
    maximum_bytes_billed: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Maximum Bytes Billed' }),
    ),
    execution_project: t.Optional(t.String({ title: 'Execution Project' })),
    impersonate_service_account: t.Optional(t.String({ title: 'Impersonate Service Account' })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
    job_retry_deadline_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Retry Deadline Seconds' }),
    ),
    job_creation_timeout_seconds: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Job Creation Timeout Seconds' }),
    ),
    application_id: t.Optional(t.String({ title: 'Application Id', writeOnly: true })),
    application_secret: t.Optional(t.String({ title: 'Application Secret', writeOnly: true })),
    gcs_bucket: t.Optional(t.String({ title: 'Gcs Bucket' })),
    dataproc_region: t.Optional(t.String({ title: 'Dataproc Region' })),
    dataproc_cluster_name: t.Optional(t.String({ title: 'Dataproc Cluster Name' })),
    api_endpoint: t.Optional(t.String({ title: 'Api Endpoint' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalBigqueryConnectionV1' },
)

export const OptionalClickHouseConnectionSchema = t.Object(
  {
    host: t.Optional(t.String({ title: 'Host' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    database: t.Optional(t.String({ title: 'Database' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalClickHouseConnection' },
)

export const OptionalDatabricksConnectionSchema = t.Object(
  {
    host: t.Optional(t.String({ title: 'Host' })),
    http_path: t.Optional(t.String({ title: 'Http Path' })),
    catalog: t.Optional(t.String({ title: 'Catalog' })),
    client_id: t.Optional(t.String({ title: 'Client Id', writeOnly: true })),
    client_secret: t.Optional(t.String({ title: 'Client Secret', writeOnly: true })),
    scopes: t.Optional(t.Array(t.String(), { title: 'Scopes' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalDatabricksConnection' },
)

export const OptionalDatabricksSparkConnectionSchema = t.Object(
  {
    host: t.Optional(t.String({ title: 'Host' })),
    method: t.Optional(MethodSchema),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    cluster: t.Optional(t.String({ title: 'Cluster' })),
    endpoint: t.Optional(t.String({ title: 'Endpoint' })),
    driver: t.Optional(t.String({ title: 'Driver' })),
    organization: t.Optional(t.String({ title: 'Organization' })),
    user: t.Optional(t.String({ title: 'User' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalDatabricksSparkConnection' },
)

export const OptionalTrinoConnectionSchema = t.Object(
  {
    host: t.Optional(t.String({ title: 'Host' })),
    method: t.Optional(t.String({ title: 'Method' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalTrinoConnection' },
)

export const OptionalFabricConnectionSchema = t.Object(
  {
    server: t.Optional(t.String({ title: 'Server' })),
    database: t.Optional(t.String({ title: 'Database' })),
    driver: t.Optional(t.String({ title: 'Driver' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
    login_timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Login Timeout' })),
    query_timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Query Timeout' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalFabricConnection' },
)

export const OptionalSynapseConnectionSchema = t.Object(
  {
    host: t.Optional(t.String({ title: 'Host' })),
    database: t.Optional(t.String({ title: 'Database' })),
    driver: t.Optional(t.String({ title: 'Driver' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
    login_timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Login Timeout' })),
    query_timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Query Timeout' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalSynapseConnection' },
)

export const OptionalApacheSparkConnectionSchema = t.Object(
  {
    host: t.Optional(t.String({ title: 'Host' })),
    cluster: t.Optional(t.String({ title: 'Cluster' })),
    method: t.Optional(ConnectionMethodSchema),
    connect_timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Connect Timeout' })),
    connect_retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Connect Retries' })),
    organization: t.Optional(t.String({ title: 'Organization' })),
    user: t.Optional(t.String({ title: 'User' })),
    auth: t.Optional(t.String({ title: 'Auth' })),
    kerberos_service_name: t.Optional(t.String({ title: 'Kerberos Service Name' })),
    port: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Port' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalApacheSparkConnection' },
)

export const OptionalAthenaConnectionSchema = t.Object(
  {
    region_name: t.Optional(t.String({ title: 'Region Name' })),
    database: t.Optional(t.String({ title: 'Database' })),
    work_group: t.Optional(t.String({ title: 'Work Group' })),
    spark_work_group: t.Optional(t.String({ title: 'Spark Work Group' })),
    s3_staging_dir: t.Optional(t.String({ title: 'S3 Staging Dir' })),
    s3_data_dir: t.Optional(t.String({ title: 'S3 Data Dir' })),
    s3_data_naming: t.Optional(t.String({ title: 'S3 Data Naming' })),
    s3_tmp_table_dir: t.Optional(t.String({ title: 'S3 Tmp Table Dir' })),
    poll_interval: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Poll Interval' })),
    num_retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Num Retries' })),
    num_boto3_retries: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Num Boto3 Retries' }),
    ),
    num_iceberg_retries: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Num Iceberg Retries' }),
    ),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalAthenaConnection' },
)

export const OptionalSalesforceConnectionSchema = t.Object(
  {
    login_url: t.Optional(t.String({ title: 'Login Url' })),
    database: t.Optional(t.String({ title: 'Database' })),
    data_transform_run_timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Data Transform Run Timeout' }),
    ),
    auth_type: t.Optional(SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalSalesforceConnection' },
)

export const OptionalTeradataConnectionSchema = t.Object(
  {
    port: t.Optional(t.String({ title: 'Port' })),
    tmode: t.Optional(t.String({ title: 'Tmode' })),
    host: t.Optional(t.String({ title: 'Host' })),
    retries: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Retries' })),
    request_timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Request Timeout' })),
    adapter_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Adapter Id' }),
    ),
  },
  { title: 'OptionalTeradataConnection' },
)

export const AccountConnectionUpdateBodyRequestSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'The account the connection is associated with',
      }),
    ),
    name: t.Optional(t.String({ title: 'Name', description: 'The name of the connection' })),
    private_link_endpoint_id: t.Optional(t.String({ title: 'Private Link Endpoint Id' })),
    is_ssh_tunnel_enabled: t.Optional(
      t.Boolean({ title: 'Is Ssh Tunnel Enabled', default: false }),
    ),
    oauth_configuration_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Oauth Configuration Id' }),
    ),
    config: t.Optional(
      t.Union(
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
        { title: 'Config', description: 'The adapter-specific configuration for the connection' },
      ),
    ),
  },
  {
    additionalProperties: false,
    title: 'AccountConnectionUpdateBody',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PlanEnumSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
    default: undefined,
  },
)

export const LockCauseEnumSchema = t.UnionEnum(
  [
    'trial_expired',
    'cancelled',
    'unpaid',
    'provisioned_team_annual',
    'other',
    'migrated',
    'workshop',
    'frozen',
  ],
  {
    description:
      '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
    default: undefined,
  },
)

export const DefaultLicenseTypeEnumSchema = t.UnionEnum(
  ['developer', 'read_only', 'analyst', 'it'],
  {
    description:
      '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
    default: undefined,
  },
)

export const GroupSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  assign_by_default: t.Boolean(),
  sso_mapping_groups: t.Optional(t.Array(t.String())),
})

export const AccountResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  name: t.Optional(t.String({ description: 'The name of the account' })),
  plan: t.Readonly(PlanEnumSchema),
  run_slots: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of run slots the account may use',
      default: 1,
      readOnly: true,
    }),
  ),
  developer_seats: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of developer seats the account may use',
      default: 0,
      readOnly: true,
    }),
  ),
  it_seats: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of IT seats the account may use',
      default: 0,
      readOnly: true,
    }),
  ),
  explorer_seats: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of explorer seats the account may use',
      default: 0,
      readOnly: true,
    }),
  ),
  analyst_seats: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of pre-purchased analyst seats for the account',
      default: 0,
      readOnly: true,
    }),
  ),
  read_only_seats: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of Read Only seats the account may use',
      default: 0,
      readOnly: true,
    }),
  ),
  locked: t.Readonly(
    t.Boolean({
      description: 'Whether the account is currently locked',
      default: false,
      readOnly: true,
    }),
  ),
  lock_reason: t.Readonly(t.String({ description: 'Why the account is locked', readOnly: true })),
  lock_cause: t.Readonly(LockCauseEnumSchema),
  unlocked_at: t.Readonly(t.Date({ readOnly: true })),
  pending_cancel: t.Readonly(
    t.Boolean({
      description: 'Whether the account is pending cancellation',
      default: false,
      readOnly: true,
    }),
  ),
  billing_email_address: t.Readonly(
    t.String({ description: 'The email address to send billing notifications to', readOnly: true }),
  ),
  pod_memory_request_mebibytes: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The amount of memory (in MiB) to request for run pods',
      default: 600,
      readOnly: true,
    }),
  ),
  develop_pod_memory_request_mebibytes: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The amount of memory (in MiB) to request for develop pods',
      default: 0,
      readOnly: true,
    }),
  ),
  run_duration_limit_seconds: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The maximum duration that a run may is permitted to execute for before it is terminated',
      default: 86400,
      readOnly: true,
    }),
  ),
  queue_limit: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of runs that may be queued at once',
      default: 50,
      readOnly: true,
    }),
  ),
  enterprise_login_slug: t.Readonly(
    t.String({ description: 'The enterprise login URL, if available', readOnly: true }),
  ),
  business_critical: t.Readonly(
    t.Boolean({
      description: 'Whether this account is on a Business Critical plan',
      default: false,
      readOnly: true,
    }),
  ),
  default_license_type: t.Optional(DefaultLicenseTypeEnumSchema),
  starter_repo_url: t.Readonly(
    t.String({
      description: 'If defined, the URL used to initialize new dbt projects',
      readOnly: true,
    }),
  ),
  git_auth_level: t.Readonly(t.String({ readOnly: true })),
  identifier: t.Readonly(
    t.String({ description: 'A globally unique (cross-cell) identifier', readOnly: true }),
  ),
  trial_end_date: t.Readonly(t.Date({ readOnly: true })),
  static_subdomain: t.Readonly(t.String({ readOnly: true })),
  vanity_subdomain: t.Readonly(t.String({ readOnly: true })),
  run_locked_until: t.Readonly(t.Date({ readOnly: true })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  docs_job_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: '(Deprecated)' }),
  ),
  freshness_job_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: '(Deprecated)' }),
  ),
  copilot_locked_until: t.Readonly(
    t.Date({ description: 'When copilot will be enabled again for the account', readOnly: true }),
  ),
  agent_credit_locked: t.Readonly(
    t.Boolean({
      description:
        "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
      default: false,
      readOnly: true,
    }),
  ),
  account_migration_events: t.Readonly(
    t.Array(t.Unknown(), { description: '(Deprecated)', readOnly: true }),
  ),
  groups: t.Readonly(
    t.Array(GroupSchema, {
      description: 'The user groups in the account',
      default: [],
      readOnly: true,
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const CustomPaginationSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of items in the current page',
  }),
  total_count: t.Integer({ maximum: 9007199254740991, description: 'Total number of items' }),
})

export const ExtraSchema = t.Object({
  filters: t.Record(t.String(), t.Unknown(), { description: 'Filters applied to the request' }),
  order_by: t.String({ description: 'Ordering applied to the request' }),
  pagination: CustomPaginationSchema,
})

export const ResponseStatusSchema = t.Object({
  code: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'HTTP status code', default: 200 }),
  ),
  is_success: t.Boolean({ description: 'Whether the request was successful or not' }),
  user_message: t.String({ description: 'End-user friendly success or error message' }),
  developer_message: t.String({ description: 'Developer friendly success or error message' }),
})

export const AccountListEnvelopedSchema = t.Object({
  data: t.Array(AccountResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const UserSchema = t.Object({ first_name: t.String(), last_name: t.String() })

export const Type34eEnumSchema = t.UnionEnum([1, 2, 3, 4], {
  description: '* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM',
  default: undefined,
})

export const PermissionSetEnumSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
    default: undefined,
  },
)

export const ServiceTokenPermissionSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  service_token_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all_projects: t.Boolean(),
  permission_set: PermissionSetEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  writable_environment_categories: t.Array(t.String(), {
    description:
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  }),
})

export const AccountScopedPATResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uid: t.Optional(t.String()),
  name: t.Optional(t.String()),
  token: t.Optional(t.String()),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  token_string: t.Readonly(t.String({ readOnly: true })),
  last_used: t.Readonly(t.Date({ readOnly: true })),
  last_identify: t.Readonly(t.Date({ readOnly: true })),
  user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  user: t.Optional(UserSchema),
  type: t.Optional(Type34eEnumSchema),
  expires_at: t.Optional(t.Date()),
  metadata_only: t.Optional(t.Boolean({ default: false })),
  webhooks_only: t.Optional(t.Boolean({ default: false })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  service_token_permissions: t.Readonly(
    t.Array(ServiceTokenPermissionSchema, { default: [], readOnly: true }),
  ),
})

export const AccountScopedPATResponseEnvelopedSchema = t.Object({
  data: AccountScopedPATResponseSchema,
  status: ResponseStatusSchema,
})

export const AccountScopedPATRotateRequestRequestSchema = t.Object({
  expires_at: t.Optional(t.Date()),
})

export const LicenseTypeSchema = t.UnionEnum(['developer', 'read_only', 'analyst', 'it'], {
  title: 'LicenseType',
  description: 'An enumeration.',
  default: undefined,
})

export const AccountUserLicenseSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    license_type: LicenseTypeSchema,
  },
  { title: 'AccountUserLicense' },
)

export const AccountUserSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    email: t.String({ title: 'Email', description: 'The email address of the user' }),
    first_name: t.String({ title: 'First Name', description: 'The first name of the user' }),
    last_name: t.String({ title: 'Last Name', description: 'The last name of the user' }),
    fullname: t.String({ title: 'Fullname', description: 'The full name of the user' }),
    email_verified: t.Boolean({
      title: 'Email Verified',
      description: 'Whether the user has verified their email',
    }),
    license: AccountUserLicenseSchema,
    is_active: t.Optional(
      t.Boolean({
        title: 'Is Active',
        description: 'A boolean indicating if this user is active',
        default: false,
      }),
    ),
    is_staff: t.Optional(t.Boolean({ title: 'Is Staff', default: false })),
    scim_managed: t.Optional(
      t.Boolean({ title: 'Scim Managed', description: 'Whether the user is managed via SCIM' }),
    ),
  },
  { title: 'AccountUser' },
)

export const ConnectionTypeEnumSchema = t.UnionEnum(
  ['postgres', 'redshift', 'snowflake', 'bigquery', 'adapter'],
  {
    description:
      '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
    default: undefined,
  },
)

export const AdapterPrivateLinkPropertiesSchema = t.Object({
  endpoint_type: ConnectionTypeEnumSchema,
  hostname_field: t.Optional(
    t.String({
      description: 'The field in the connection schema that contains the hostname',
      default: 'host',
    }),
  ),
  strip_suffix: t.String({
    description:
      'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
  }),
})

export const AdapterMetadataSchema = t.Object({
  title: t.String({ description: 'Brief human-facing name for the adapter' }),
  docs_link: t.String({ description: 'Link to the dbt core docs for this adapter' }),
  image_link: t.String(),
  private_link: t.Optional(AdapterPrivateLinkPropertiesSchema),
})

export const FieldGroupSchema = t.Object({ name: t.String(), members: t.Array(t.String()) })

export const SchemaSchema = t.Object({
  field_order: t.Optional(
    t.Array(t.String(), { description: 'The field order for display in the UI' }),
  ),
  field_groups: t.Optional(
    t.Array(FieldGroupSchema, {
      description: 'Specification of how certain fields should be grouped',
    }),
  ),
})

export const AdapterSchema = t.Object({
  metadata: AdapterMetadataSchema,
  connection: t.Optional(SchemaSchema),
  credential: t.Optional(SchemaSchema),
  platform_metadata_credentials: t.Optional(SchemaSchema),
  analytics_credentials: t.Optional(SchemaSchema),
  semantic_layer_credentials: t.Optional(SchemaSchema),
  cost_insights_config: t.Optional(SchemaSchema),
})

export const AdapterConfigSchemaSchema = t.Object({}, { title: 'AdapterConfigSchema' })

export const AdapterSchemaResponseSchema = t.Object({ adapter: t.Optional(AdapterSchema) })

export const AdapterSchemaResponseEnvelopedSchema = t.Object({
  data: AdapterSchemaResponseSchema,
  status: ResponseStatusSchema,
})

export const AdapterVersionEnumSchema = t.UnionEnum(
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
  {
    description:
      '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    default: undefined,
  },
)

export const All597EnumSchema = t.Literal(false)

export const All61dEnumSchema = t.Literal(true)

export const SelectionEnumSchema = t.Literal('all')

export const StatusEnumSchema = t.UnionEnum(['complete', 'partial'], { default: undefined })

export const StopReasonEnumSchema = t.Literal('request_limit')

export const AllEnvironmentOverridesResourceSchema = t.Object(
  {
    selection: SelectionEnumSchema,
    status: StatusEnumSchema,
    processed_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Processed Environment Count',
    }),
    changed_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Changed Environment Count',
    }),
    unchanged_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Unchanged Environment Count',
    }),
    skipped_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Skipped Environment Count',
    }),
    remaining_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Remaining Environment Count',
      description: "Matching environments still after this request's slice when it committed.",
    }),
    stop_reason: t.Union([StopReasonEnumSchema, t.Null()]),
    next_cursor: t.Union([
      t.String({
        title: 'Next Cursor',
        description: 'Resume with the identical all-mode selection and action.',
      }),
      t.Null(),
    ]),
  },
  { title: 'AllEnvironmentOverridesResource' },
)

export const AnalyticsCredentialsDeleteSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: 'The id of the deleted credentials',
    }),
  },
  { title: 'AnalyticsCredentialsDelete' },
)

export const AnalyticsCredentialsDeleteResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: AnalyticsCredentialsDeleteSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'AnalyticsCredentialsDeleteResponse' },
)

export const AnalyticsCredentialsDetailSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: 'The ID for the credential',
    }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The ID of the associated account',
    }),
    connection_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Connection Id',
      description: 'The Connection ID',
    }),
    adapter_version: t.String({ title: 'Adapter Version', description: 'The adapter version' }),
    config: AdapterConfigSchemaSchema,
  },
  { title: 'AnalyticsCredentialsDetail' },
)

export const AnalyticsCredentialsDetailResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: AnalyticsCredentialsDetailSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'AnalyticsCredentialsDetailResponse' },
)

export const AnalyticsCredentialsListSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: 'The ID for the credential',
    }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The ID of the associated account',
    }),
    connection_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Connection Id',
      description: 'The Connection ID',
    }),
    adapter_version: t.String({ title: 'Adapter Version', description: 'The adapter version' }),
  },
  { title: 'AnalyticsCredentialsList' },
)

export const V3RequestParamsSchema = t.Object(
  {},
  {
    title: 'V3RequestParams',
    description:
      'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
  },
)

export const V3ResponsePaginationSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    total_count: t.Integer({ maximum: 9007199254740991, title: 'Total Count' }),
  },
  { title: 'V3ResponsePagination' },
)

export const V3ResponseExtraDataSchema = t.Object(
  {
    filters: t.Optional(V3RequestParamsSchema),
    order_by: t.Optional(t.Union([t.String(), t.Array(t.String())], { title: 'Order By' })),
    pagination: V3ResponsePaginationSchema,
  },
  { title: 'V3ResponseExtraData' },
)

export const AnalyticsCredentialsListResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(AnalyticsCredentialsListSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'AnalyticsCredentialsListResponse' },
)

export const AssignGroupsRequestRequestSchema = t.Object({
  user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  desired_group_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  add_group_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  remove_group_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const AuditLogBulkExportDownloadResponseSchema = t.Object({
  download_url: t.Optional(t.String()),
})

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = t.Object({
  data: AuditLogBulkExportDownloadResponseSchema,
  status: ResponseStatusSchema,
})

export const AuditLogBulkExportStatusResponseSchema = t.Object({
  is_running: t.Optional(t.Boolean()),
})

export const AuditLogBulkExportStatusResponseEnvelopedSchema = t.Object({
  data: AuditLogBulkExportStatusResponseSchema,
  status: ResponseStatusSchema,
})

export const AuditLogStartBulkExportResponseSchema = t.Object({ job_id: t.Optional(t.String()) })

export const AuditLogStartBulkExportResponseEnvelopedSchema = t.Object({
  data: AuditLogStartBulkExportResponseSchema,
  status: ResponseStatusSchema,
})

export const AvailabilityEnumSchema = t.UnionEnum(['available', 'empty', 'unavailable'], {
  default: undefined,
})

export const BaseConnectionV3Schema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the connection is associated with',
  }),
  project_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The project the connection is associated with',
  }),
  name: t.String({ description: 'The name of the connection' }),
  type: ConnectionTypeEnumSchema,
  adapter_version: t.Optional(AdapterVersionEnumSchema),
  created_by_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_service_token_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  private_link_endpoint_id: t.Optional(t.String()),
  oauth_configuration_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    }),
  ),
})

export const BaseConnectionV3ResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The account the connection is associated with',
    }),
  ),
  project_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The project the connection is associated with',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the connection' })),
  type: t.Optional(ConnectionTypeEnumSchema),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
  created_by_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_service_token_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  private_link_endpoint_id: t.Optional(t.String()),
  oauth_redirect_uri: t.Readonly(
    t.String({
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
      readOnly: true,
    }),
  ),
  oauth_configuration_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const BaseConnectionV3EnvelopedSchema = t.Object({
  data: BaseConnectionV3ResponseSchema,
  status: ResponseStatusSchema,
})

export const BaseConnectionV3ListEnvelopedSchema = t.Object({
  data: t.Array(BaseConnectionV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const BaseConnectionV3RequestSchema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the connection is associated with',
  }),
  project_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The project the connection is associated with',
  }),
  name: t.String({ minLength: 1, description: 'The name of the connection' }),
  type: ConnectionTypeEnumSchema,
  adapter_version: t.Optional(AdapterVersionEnumSchema),
  created_by_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_service_token_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  private_link_endpoint_id: t.Optional(t.String({ minLength: 1 })),
  oauth_configuration_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    }),
  ),
})

export const BasisEnumSchema = t.Literal('effective')

export const BigqueryCredentialsSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  schema: t.String(),
  target_name: t.String(),
  _refresh_token: t.Optional(t.String({ title: ' refresh token' })),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const BigqueryCredentialsRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  schema: t.String({ minLength: 1 }),
  target_name: t.String({ minLength: 1 }),
  _refresh_token: t.Optional(t.String({ minLength: 1, title: ' refresh token' })),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const BlockedReasonEnumSchema = t.UnionEnum(
  ['not_legacy', 'no_develop_access', 'unavailable'],
  { default: undefined },
)

export const BulkPutErrorResponseSchema = t.Object({ reason: t.Optional(t.String()) })

export const BulkPutErrorResponseEnvelopedSchema = t.Object({
  data: BulkPutErrorResponseSchema,
  status: ResponseStatusSchema,
})

export const BulkPutSuccessResponseSchema = t.Object({
  message: t.Optional(t.String()),
  new_var_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  deleted_var_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  failures: t.Optional(t.Unknown()),
})

export const BulkPutSuccessResponseEnvelopedSchema = t.Object({
  data: BulkPutSuccessResponseSchema,
  status: ResponseStatusSchema,
})

export const CohortEnumSchema = t.Literal('baseline_legacy')

export const ComplianceCountsResourceSchema = t.Object(
  {
    total: t.Integer({ maximum: 9007199254740991, title: 'Total' }),
    compliant: t.Integer({ maximum: 9007199254740991, title: 'Compliant' }),
    non_compliant: t.Integer({ maximum: 9007199254740991, title: 'Non Compliant' }),
  },
  { title: 'ComplianceCountsResource' },
)

export const ScopeEnumSchema = t.UnionEnum(['account', 'project'], { default: undefined })

export const ComplianceSummaryResourceSchema = t.Object(
  {
    basis: BasisEnumSchema,
    scope: ScopeEnumSchema,
    projects: ComplianceCountsResourceSchema,
    environments: ComplianceCountsResourceSchema,
    jobs: ComplianceCountsResourceSchema,
  },
  { title: 'ComplianceSummaryResource' },
)

export const ServiceTokenTypeSchema = t.UnionEnum([1, 2, 3, 4], {
  title: 'ServiceTokenType',
  description: 'An enumeration.',
  default: undefined,
})

export const CreateAccountScopedPATSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the service token is associated with',
    }),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'User Id' }),
    ),
    type: t.Optional(ServiceTokenTypeSchema),
    uid: t.String({ title: 'Uid', description: 'The unique identifier for the service token' }),
    name: t.String({ title: 'Name', description: 'The name of the service token' }),
    state: t.Integer({
      maximum: 9007199254740991,
      title: 'State',
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
    token: t.Optional(t.String({ title: 'Token', description: 'The hashed token secret' })),
    token_string: t.String({
      title: 'Token String',
      description: 'The full token string used to authenticate clients',
    }),
    expires_at: t.Optional(
      t.Date({
        title: 'Expires At',
        description: 'When the token stops authenticating. Null means it never expires.',
      }),
    ),
    last_used: t.Optional(t.Date({ title: 'Last Used', description: 'Deprecated.' })),
    last_identify: t.Optional(t.Date({ title: 'Last Identify', description: 'Deprecated.' })),
    user: t.Optional(t.Object({}, { title: 'User', description: 'Deprecated.' })),
    service_token_permissions: t.Optional(
      t.Array(t.Object({}), { title: 'Service Token Permissions', description: 'Deprecated.' }),
    ),
    semantic_layer_credentials: t.Optional(
      t.Array(t.Object({}), { title: 'Semantic Layer Credentials', description: 'Deprecated.' }),
    ),
    metadata_only: t.Optional(
      t.Boolean({ title: 'Metadata Only', description: 'Deprecated.', default: false }),
    ),
    webhooks_only: t.Optional(
      t.Boolean({ title: 'Webhooks Only', description: 'Deprecated.', default: false }),
    ),
  },
  { title: 'CreateAccountScopedPAT' },
)

export const CreateAccountScopedPATBodyTypeEnumSchema = t.UnionEnum([1, 2], { default: undefined })

export const CreateAccountScopedPATBodyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, title: 'Name' }),
    type: t.Optional(CreateAccountScopedPATBodyTypeEnumSchema),
    expires_at: t.Optional(
      t.Date({
        title: 'Expires At',
        description:
          'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
      }),
    ),
  },
  {
    title: 'CreateAccountScopedPATBody',
    description: 'Request body for creating an account-scoped personal access token.',
  },
)

export const CreateAnalyticsCredentialBodyRequestSchema = t.Object(
  {
    connection_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Connection Id',
      description: 'The Connection ID',
    }),
    config: t.Optional(
      t.Object(
        {},
        { title: 'Config', description: 'The adapter-specific configuration for the credentials' },
      ),
    ),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Read-only, ignored.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CreateAnalyticsCredentialBody',
    description: 'Analytics credentials for a connection.',
  },
)

export const CreateEnvironmentVariableValuesBodySchema = t.Object(
  {
    new_name: t.String({ title: 'New Name', description: 'Name of the variable to create.' }),
    project: t.Optional(
      t.String({ title: 'Project', description: 'The project-wide default value.' }),
    ),
  },
  {
    additionalProperties: t.Union([
      t.String({
        description:
          'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
      }),
      t.Null(),
    ]),
    title: 'CreateEnvironmentVariableValuesBody',
    description: 'A new variable, keyed by `new_name`, and its value per environment name.',
  },
)

export const CreateEnvironmentVariablesBulkBodyRequestSchema = t.Object(
  {
    env_var: t.Union(
      [
        t.Array(CreateEnvironmentVariableValuesBodySchema),
        CreateEnvironmentVariableValuesBodySchema,
      ],
      { title: 'Env Var' },
    ),
  },
  {
    additionalProperties: false,
    title: 'CreateEnvironmentVariablesBulkBody',
    description: 'One variable, or a list of variables, to create.',
  },
)

export const CreateGroupBodyRequestSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Defaults to the account in the path.',
      }),
    ),
    state: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'State',
        description: '1 is active, 2 deletes the group.',
        default: 1,
      }),
    ),
    assign_by_default: t.Optional(t.Boolean({ title: 'Assign By Default', default: false })),
    sso_mapping_groups: t.Optional(t.Array(t.String(), { title: 'Sso Mapping Groups' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Id',
        description: 'Read-only, ignored.',
      }),
    ),
    created_at: t.Optional(t.Date({ title: 'Created At', description: 'Read-only, ignored.' })),
    updated_at: t.Optional(t.Date({ title: 'Updated At', description: 'Read-only, ignored.' })),
    group_permissions: t.Optional(
      t.Array(t.Object({}), { title: 'Group Permissions', description: 'Read-only, ignored.' }),
    ),
    member_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Member Count',
        description: 'Read-only, ignored.',
      }),
    ),
    scim_managed: t.Optional(
      t.Boolean({ title: 'Scim Managed', description: 'Read-only, ignored.' }),
    ),
  },
  { additionalProperties: false, title: 'CreateGroupBody', description: 'A permission group.' },
)

export const IPRestrictionTypeSchema = t.UnionEnum([1, 2], {
  title: 'IPRestrictionType',
  description: 'An enumeration.',
  default: undefined,
})

export const IPRestrictionCidrBodySchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' })),
    cidr: t.String({ title: 'Cidr' }),
    enabled: t.Optional(t.Boolean({ title: 'Enabled', default: true })),
    state: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'State',
        description: '1 keeps the range, 2 deletes it.',
      }),
    ),
    ip_restriction_rule_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Ip Restriction Rule Id',
        description: 'Read-only, ignored.',
      }),
    ),
    cidr_ipv6: t.Optional(t.String({ title: 'Cidr Ipv6', description: 'Read-only, ignored.' })),
    created_at: t.Optional(t.Date({ title: 'Created At', description: 'Read-only, ignored.' })),
    updated_at: t.Optional(t.Date({ title: 'Updated At', description: 'Read-only, ignored.' })),
  },
  {
    additionalProperties: false,
    title: 'IPRestrictionCidrBody',
    description:
      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
  },
)

export const CreateIPRestrictionBodyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, title: 'Name' }),
    type: IPRestrictionTypeSchema,
    description: t.Optional(t.String({ title: 'Description' })),
    rule_set_enabled: t.Optional(t.Boolean({ title: 'Rule Set Enabled' })),
    cidrs: t.Optional(t.Array(IPRestrictionCidrBodySchema, { title: 'Cidrs', default: [] })),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Read-only, ignored.',
      }),
    ),
    ip_restriction_rule_set_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Ip Restriction Rule Set Id',
        description: 'Read-only, ignored.',
      }),
    ),
    state: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'State', description: 'Read-only, ignored.' }),
    ),
    created_by_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Created By Id',
        description: 'Read-only, ignored.',
      }),
    ),
    enabled_for_service_tokens: t.Optional(
      t.Boolean({ title: 'Enabled For Service Tokens', description: 'Read-only, ignored.' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CreateIPRestrictionBody',
    description: 'An IP restriction rule and its CIDR ranges.',
  },
)

export const CreateManagedRepositoryRequestRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
})

export const GroupMemberComponentSchema = t.Object(
  {
    value: t.String({ title: 'Value', description: 'The ID of the member' }),
    display: t.String({ title: 'Display', description: 'The display name of the member' }),
  },
  { title: 'GroupMemberComponent' },
)

export const CreateOrReplaceGroupSCIMRequestRequestSchema = t.Object(
  {
    schemas: t.Array(t.String(), {
      title: 'Schemas',
      description: 'The SCIM schema of the request',
    }),
    externalId: t.Optional(
      t.String({
        example: '12uhdfs0',
        title: 'Externalid',
        description: 'The external ID of the group',
      }),
    ),
    displayName: t.String({ title: 'Displayname', description: 'The display name of the group' }),
    members: t.Optional(
      t.Array(GroupMemberComponentSchema, {
        title: 'Members',
        description: 'The members of the group',
      }),
    ),
  },
  {
    title: 'CreateOrReplaceGroupSCIMRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const CreateProfileBodyRequestSchema = t.Object(
  {
    key: t.String({
      title: 'Key',
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
    connection_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Connection Id',
      description: 'The ID of the connection',
    }),
    credentials_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Credentials Id',
      description: 'The ID of the credentials',
    }),
    extended_attributes_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Extended Attributes Id',
        description: 'The ID of the extended attributes',
      }),
    ),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Read-only, ignored.',
      }),
    ),
    project_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Project Id',
        description: 'Read-only, ignored.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CreateProfileBody',
    description: 'A profile: a connection, credentials and optional extended attributes.',
  },
)

export const CreateSCIMConfigurationRequestRequestSchema = t.Object(
  {
    enabled: t.Boolean({ title: 'Enabled' }),
    manual_updates_allowed: t.Boolean({ title: 'Manual Updates Allowed' }),
    scim_controlled_license_type: t.Optional(t.Boolean({ title: 'Scim Controlled License Type' })),
  },
  {
    additionalProperties: false,
    title: 'CreateSCIMConfigurationRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const CreateSCIMTokenSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    name: t.String({ title: 'Name' }),
    created_at: t.Date({ title: 'Created At' }),
    last_used: t.Optional(t.Date({ title: 'Last Used' })),
    token_string: t.String({ title: 'Token String' }),
  },
  { title: 'CreateSCIMToken' },
)

export const CreateSCIMTokenRequestRequestSchema = t.Object(
  { name: t.String({ title: 'Name' }) },
  {
    additionalProperties: false,
    title: 'CreateSCIMTokenRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PredefinedPermissionSetSchema = t.UnionEnum(
  [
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
  ],
  { title: 'PredefinedPermissionSet', description: 'An enumeration.', default: undefined },
)

export const ServiceTokenPermissionGrantSchema = t.Object(
  {
    permission_set: PredefinedPermissionSetSchema,
    project_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Project Id',
        description:
          'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
      }),
    ),
    writable_environment_categories: t.Optional(
      t.Array(t.String(), {
        title: 'Writable Environment Categories',
        description:
          'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
      }),
    ),
  },
  { title: 'ServiceTokenPermissionGrant' },
)

export const CreateServiceTokenSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the service token is associated with',
    }),
    uid: t.String({ title: 'Uid', description: 'The unique identifier for the service token' }),
    name: t.String({ title: 'Name', description: 'The name of the service token' }),
    state: t.Integer({
      maximum: 9007199254740991,
      title: 'State',
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
    permission_grants: t.Optional(
      t.Array(ServiceTokenPermissionGrantSchema, {
        title: 'Permission Grants',
        description: 'The permissions to be assigned to the service token',
      }),
    ),
    last_used: t.Optional(
      t.Date({ title: 'Last Used', description: 'The time the service token was last used' }),
    ),
    expires_at: t.Optional(
      t.Date({
        title: 'Expires At',
        description: 'When the token stops authenticating. Null means it never expires.',
      }),
    ),
    semantic_layer_credentials: t.Optional(
      t.Array(t.Object({}), { title: 'Semantic Layer Credentials' }),
    ),
    metadata_only: t.Optional(
      t.Boolean({
        title: 'Metadata Only',
        description: 'Deprecated. Use the metadata_only permission set instead.',
        default: false,
      }),
    ),
    webhooks_only: t.Optional(t.Boolean({ title: 'Webhooks Only', default: false })),
    service_principal_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Service Principal Id',
        description: 'The service principal the token acts as, if any.',
      }),
    ),
    is_expired: t.Optional(t.Boolean({ title: 'Is Expired', default: false })),
    token: t.Optional(t.String({ title: 'Token', description: 'The hashed token secret' })),
    token_string: t.String({
      title: 'Token String',
      description: 'The full token string used to authenticate clients',
    }),
    last_identify: t.Optional(t.Date({ title: 'Last Identify' })),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'User Id' }),
    ),
    user: t.Optional(t.Object({}, { title: 'User' })),
    type: t.Optional(ServiceTokenTypeSchema),
    service_token_permissions: t.Optional(
      t.Array(t.Object({}), { title: 'Service Token Permissions' }),
    ),
  },
  { title: 'CreateServiceToken' },
)

export const CreateServiceTokenRequestRequestSchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'The name of the service token' }),
    permission_grants: t.Optional(
      t.Array(ServiceTokenPermissionGrantSchema, {
        title: 'Permission Grants',
        description: 'Permissions to assign to the service token',
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        title: 'Expires At',
        description:
          'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
      }),
    ),
    service_principal_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Service Principal Id',
        description:
          'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
      }),
    ),
    metadata_only: t.Optional(
      t.Boolean({
        title: 'Metadata Only',
        description: 'Deprecated. Use the metadata_only permission set instead.',
        default: false,
      }),
    ),
    webhooks_only: t.Optional(t.Boolean({ title: 'Webhooks Only', default: false })),
  },
  {
    title: 'CreateServiceTokenRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const SubscriptionSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.String({ description: 'Webhook name' }),
  description: t.Optional(t.String({ description: 'Webhook description' })),
  event_types: t.Array(t.Unknown(), {
    description: 'Event types that trigger this webhook. Must not be empty.',
  }),
  job_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
    }),
  ),
  client_url: t.String({ description: 'Endpoint where events are sent' }),
  active: t.Boolean({ description: 'Whether or not this Webhook is currently active' }),
  http_status_code: t.Optional(
    t.String({
      description:
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
    }),
  ),
  dispatched_at: t.Optional(
    t.String({ description: 'Timestamp of when the webhook was last dispatched.' }),
  ),
  deactivate_reason: t.Optional(t.String({ description: 'Reason for deactivation' })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  account_identifier: t.Optional(t.String()),
})

export const WebhookResponseStatusSchema = t.Object({
  code: t.Integer({ maximum: 9007199254740991 }),
})

export const CreateSubscriptionResponseEnvelopeSchema = t.Object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export const UserNameComponentSchema = t.Object(
  {
    givenName: t.Optional(
      t.String({ title: 'Givenname', description: 'The given name of the user', default: '' }),
    ),
    familyName: t.Optional(
      t.String({ title: 'Familyname', description: 'The family name of the user', default: '' }),
    ),
  },
  {
    title: 'UserNameComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const UserEmailComponentSchema = t.Object(
  {
    value: t.Optional(
      t.String({ title: 'Value', description: 'The email address of the user', default: '' }),
    ),
    primary: t.Optional(
      t.Boolean({
        title: 'Primary',
        description: 'Whether the email address is the primary email address of the user',
        default: false,
      }),
    ),
    type: t.Optional(
      t.String({ title: 'Type', description: 'The type of the email address', default: 'work' }),
    ),
  },
  {
    title: 'UserEmailComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const CustomAttributesComponentSchema = t.Object(
  { licenseType: LicenseTypeSchema },
  {
    title: 'CustomAttributesComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const CreateUserSCIMRequestRequestSchema = t.Object(
  {
    schemas: t.Array(t.String(), {
      title: 'Schemas',
      description: 'The user schemas supported by the SCIM provider',
    }),
    externalId: t.Optional(
      t.String({
        example: '12uhdfs0',
        title: 'Externalid',
        description: "The external ID of the user (user's scim id)",
      }),
    ),
    userName: t.String({
      title: 'Username',
      description: 'The username for the user which is their email address',
    }),
    active: t.Boolean({ title: 'Active', description: 'Whether the user is active' }),
    name: UserNameComponentSchema,
    emails: t.Array(UserEmailComponentSchema, {
      example: [{ value: 'john.smith@example.com', primary: true }],
      title: 'Emails',
      description: "The user's email addresses",
    }),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': t.Optional(
      CustomAttributesComponentSchema,
    ),
  },
  {
    title: 'CreateUserSCIMRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PostgresCredentialsRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  username: t.String({ minLength: 1 }),
  default_schema: t.String({ minLength: 1 }),
  target_name: t.String({ minLength: 1 }),
  password: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const RedshiftCredentialsAuthTypeEnumSchema = t.UnionEnum(['password', 'external_oauth'], {
  description: '* `password` - PASSWORD\n* `external_oauth` - OAUTH',
  default: undefined,
})

export const RedshiftCredentialsRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: t.Optional(t.String({ minLength: 1, default: '' })),
  default_schema: t.String({ minLength: 1 }),
  target_name: t.String({ minLength: 1 }),
  password: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const SnowflakeCredentialsAuthTypeEnumSchema = t.UnionEnum(
  ['password', 'keypair', 'sso', 'external_oauth'],
  {
    description:
      '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
    default: undefined,
  },
)

export const SnowflakeCredentialsRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: t.String({ minLength: 1 }),
  user: t.Optional(t.String({ minLength: 1 })),
  target_name: t.String({ minLength: 1 }),
  role: t.Optional(t.String({ minLength: 1 })),
  database: t.Optional(t.String({ minLength: 1 })),
  warehouse: t.Optional(t.String({ minLength: 1 })),
  _refresh_token: t.Optional(t.String({ minLength: 1, title: ' refresh token' })),
  password: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  private_key: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  private_key_passphrase: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const EncryptedJSONValueRequestSchema = t.Object({
  _ciphertext: t.Optional(t.String({ minLength: 1, title: ' ciphertext', default: 'NOT_SET' })),
})

export const DbtAdapterCredentialsRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  adapter_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  credential_details: t.Optional(EncryptedJSONValueRequestSchema),
  target_name: t.String({ minLength: 1 }),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const CredentialsRequestRequestSchema = t.Union([
  PostgresCredentialsRequestSchema,
  RedshiftCredentialsRequestSchema,
  SnowflakeCredentialsRequestSchema,
  BigqueryCredentialsRequestSchema,
  DbtAdapterCredentialsRequestSchema,
])

export const PostgresCredentialsSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  username: t.String(),
  default_schema: t.String(),
  target_name: t.String(),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const RedshiftCredentialsSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: t.Optional(t.String({ default: '' })),
  default_schema: t.String(),
  target_name: t.String(),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const SnowflakeCredentialsSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: t.String(),
  user: t.Optional(t.String()),
  target_name: t.String(),
  role: t.Optional(t.String()),
  database: t.Optional(t.String()),
  warehouse: t.Optional(t.String()),
  _refresh_token: t.Optional(t.String({ title: ' refresh token' })),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const DbtAdapterCredentialsSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: ConnectionTypeEnumSchema,
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  threads: t.Integer({ maximum: 9007199254740991 }),
  adapter_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  target_name: t.String(),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
})

export const CredentialsResponseSchema = t.Union([
  PostgresCredentialsSchema,
  RedshiftCredentialsSchema,
  SnowflakeCredentialsSchema,
  BigqueryCredentialsSchema,
  DbtAdapterCredentialsSchema,
])

export const CredentialsResponseEnvelopedSchema = t.Object({
  data: CredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export const CredentialsResponseListSchema = t.Union([
  PostgresCredentialsSchema,
  RedshiftCredentialsSchema,
  SnowflakeCredentialsSchema,
  BigqueryCredentialsSchema,
  DbtAdapterCredentialsSchema,
])

export const CredentialsResponseListEnvelopedSchema = t.Object({
  data: t.Array(CredentialsResponseListSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const ResponseDataSchema = t.Object({
  message: t.String(),
  new_var_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  failures: t.Optional(t.Unknown()),
})

export const CustomEnvironmentVariableBulkResponseSchema = t.Object({
  status: t.Optional(t.String()),
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  key_name: t.Optional(t.String()),
  data: t.Optional(ResponseDataSchema),
})

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = t.Object({
  status: t.Optional(t.String()),
  status_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  key_name: t.Optional(t.String()),
  reason: t.Optional(t.String()),
})

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = t.Object({
  data: t.Array(CustomEnvironmentVariableBulkResponseFailResponseSchema),
  status: ResponseStatusSchema,
})

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = t.Object({
  data: t.Array(CustomEnvironmentVariableBulkResponseSchema),
  status: ResponseStatusSchema,
})

export const CustomEnvironmentVariableTypeEnumSchema = t.UnionEnum(
  ['project', 'environment', 'job', 'user'],
  {
    description:
      '* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user',
    default: undefined,
  },
)

export const Type76eEnumSchema = t.UnionEnum(['development', 'deployment'], {
  description: '* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT',
  default: undefined,
})

export const DeploymentTypeEnumSchema = t.UnionEnum(['production', 'staging'], {
  description: '* `production` - production\n* `staging` - staging',
  default: undefined,
})

export const EnvironmentV3Schema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the environment is associated with',
  }),
  project_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The project the environment is associated with',
  }),
  credentials_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    }),
  ),
  connection_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    }),
  ),
  extended_attributes_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.String({ description: 'The name of the environment' }),
  dbt_version: t.String({ description: 'The default dbt Version to use for this environment' }),
  type: Type76eEnumSchema,
  use_custom_branch: t.Boolean(),
  custom_branch: t.Optional(t.String()),
  supports_docs: t.Boolean(),
  deployment_type: t.Optional(DeploymentTypeEnumSchema),
  enable_model_query_history: t.Optional(t.Boolean({ default: false })),
  enable_dbt_state: t.Optional(t.Boolean({ default: false })),
  enable_dbt_state_model_lock: t.Boolean(),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  primary_profile_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The id of the primary profile for this environment',
    }),
  ),
})

export const CustomEnvironmentVariableResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  type: t.Optional(CustomEnvironmentVariableTypeEnumSchema),
  user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  environment_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  job_definition_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  display_value: t.Optional(t.String()),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  environment: t.Readonly(EnvironmentV3Schema),
})

export const CustomEnvironmentVariableEnvelopedSchema = t.Object({
  data: CustomEnvironmentVariableResponseSchema,
  status: ResponseStatusSchema,
})

export const CustomEnvironmentVariableRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String({ minLength: 1 }),
  type: CustomEnvironmentVariableTypeEnumSchema,
  user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  environment_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  job_definition_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  raw_value: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  display_value: t.Optional(t.String({ minLength: 1 })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
})

export const DbtAdapterResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_service_token_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
  metadata_json: t.Optional(t.Unknown()),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const DbtAdapterEnvelopedSchema = t.Object({
  data: DbtAdapterResponseSchema,
  status: ResponseStatusSchema,
})

export const DbtAdapterRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  created_by_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_service_token_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  adapter_version: AdapterVersionEnumSchema,
  metadata_json: t.Unknown(),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
})

export const DeleteSubscriptionResponseDataSchema = t.Object({ id: t.String() })

export const DeleteSubscriptionResponseStatusSchema = t.Object({
  code: t.Integer({ maximum: 9007199254740991 }),
  is_success: t.Boolean(),
})

export const DeleteSubscriptionResponseEnvelopeSchema = t.Object({
  data: DeleteSubscriptionResponseDataSchema,
  status: DeleteSubscriptionResponseStatusSchema,
})

export const DeployKeySchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  public_key: t.String(),
  state: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: '(Deprecated)', default: 1 }),
  ),
})

export const DetailAccountUserResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: AccountUserSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailAccountUserResponse' },
)

export const DetailCreateAccountScopedPATResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: CreateAccountScopedPATSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailCreateAccountScopedPATResponse' },
)

export const DetailCreateSCIMTokenResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: CreateSCIMTokenSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailCreateSCIMTokenResponse' },
)

export const DetailCreateServiceTokenResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: CreateServiceTokenSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailCreateServiceTokenResponse' },
)

export const FavoriteAssetSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    project_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Project Id',
        description:
          'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
      }),
    ),
    environment_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Environment Id',
        description: 'The environment ID the favorited asset is associated with',
      }),
    ),
    asset_id: t.String({ title: 'Asset Id', description: 'The asset ID of the favorited asset' }),
    name: t.String({ title: 'Name', description: 'The name of the favorited asset' }),
    platform: t.String({ title: 'Platform', description: 'The platform of the favorited asset' }),
    asset_type: t.Optional(
      t.String({ title: 'Asset Type', description: 'The resource type of the favorited asset' }),
    ),
  },
  { title: 'FavoriteAsset' },
)

export const DetailFavoriteAssetResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: FavoriteAssetSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailFavoriteAssetResponse' },
)

export const GithubApplicationSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Account Id' }),
    app_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'App Id' }),
    github_base_url: t.String({ title: 'Github Base Url' }),
    github_api_url: t.String({ title: 'Github Api Url' }),
    install_url: t.Optional(t.String({ title: 'Install Url' })),
    client_id: t.String({ title: 'Client Id' }),
    oauth_redirect_uri: t.String({ title: 'Oauth Redirect Uri' }),
    private_link_endpoint_id: t.Optional(t.String({ title: 'Private Link Endpoint Id' })),
  },
  { title: 'GithubApplication' },
)

export const DetailGithubApplicationResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: GithubApplicationSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailGithubApplicationResponse' },
)

export const MetaComponentSchema = t.Object(
  {
    resourceType: t.String({
      title: 'Resourcetype',
      description: 'The resource type of the metadata',
    }),
    location: t.String({ title: 'Location', description: 'The location of the resource' }),
    created: t.Optional(
      t.String({ title: 'Created', description: 'The date and time the resource was created' }),
    ),
    lastModified: t.Optional(
      t.String({
        title: 'Lastmodified',
        description: 'The date and time the resource was last modified',
      }),
    ),
  },
  {
    title: 'MetaComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const GroupSCIMSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The ID of the group' }),
    externalId: t.Optional(
      t.String({ title: 'Externalid', description: 'The external ID of the group' }),
    ),
    displayName: t.String({ title: 'Displayname', description: 'The display name of the group' }),
    members: t.Optional(
      t.Array(GroupMemberComponentSchema, {
        title: 'Members',
        description: 'The members of the group',
      }),
    ),
    meta: MetaComponentSchema,
    schemas: t.Optional(
      t.Array(t.Unknown(), {
        title: 'Schemas',
        default: ['urn:ietf:params:scim:schemas:core:2.0:Group'],
      }),
    ),
  },
  { title: 'GroupSCIM' },
)

export const DetailGroupSCIMResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: GroupSCIMSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailGroupSCIMResponse' },
)

export const LineageIntegrationSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: "The integration's ID",
    }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the integration is associated with',
    }),
    project_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Project Id',
      description: 'The project the integration is associated with',
    }),
    name: t.String({ title: 'Name', description: 'The name of the integration' }),
  },
  { title: 'LineageIntegration' },
)

export const DetailLineageIntegrationResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: LineageIntegrationSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailLineageIntegrationResponse' },
)

export const SCIMConfigSchema = t.Object(
  {
    enabled: t.Boolean({ title: 'Enabled' }),
    manual_updates_allowed: t.Boolean({ title: 'Manual Updates Allowed' }),
    scim_controlled_license_type: t.Boolean({ title: 'Scim Controlled License Type' }),
  },
  { title: 'SCIMConfig' },
)

export const DetailSCIMConfigResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: SCIMConfigSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailSCIMConfigResponse' },
)

export const SCIMListSchema = t.Object(
  {
    schemas: t.Optional(
      t.Array(t.String(), {
        title: 'Schemas',
        description: 'The SCIM schema of the response',
        default: ['urn:ietf:params:scim:api:messages:2.0:ListResponse'],
      }),
    ),
    totalResults: t.Integer({
      maximum: 9007199254740991,
      title: 'Totalresults',
      description: 'The total number of results',
    }),
    startIndex: t.Integer({
      maximum: 9007199254740991,
      title: 'Startindex',
      description: 'The start index of the results',
    }),
    itemsPerPage: t.Integer({
      maximum: 9007199254740991,
      title: 'Itemsperpage',
      description: 'The number of results per page',
    }),
    Resources: t.Array(t.Unknown(), { title: 'Resources', description: 'The list of resources' }),
  },
  { title: 'SCIMList' },
)

export const DetailSCIMListResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: SCIMListSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailSCIMListResponse' },
)

export const SCIMSchemaExtensionSchema = t.Object(
  {
    schema: t.String({
      title: 'Schema',
      description: 'The URI of an extension schema supported by the resource type',
    }),
    required: t.Boolean({
      title: 'Required',
      description: 'Whether the extension schema is required for the resource type',
    }),
  },
  { title: 'SCIMSchemaExtension' },
)

export const SCIMResourceTypeSchema = t.Object(
  {
    schemas: t.Optional(
      t.Array(t.String(), {
        title: 'Schemas',
        description: 'The SCIM schema of the resource type',
        default: ['urn:ietf:params:scim:schemas:core:2.0:ResourceType'],
      }),
    ),
    id: t.String({ title: 'Id', description: 'The ID of the resource type' }),
    name: t.String({ title: 'Name', description: 'The name of the resource type' }),
    endpoint: t.String({
      title: 'Endpoint',
      description: 'The endpoint to access the resource type',
    }),
    description: t.String({
      title: 'Description',
      description: 'The description of the resource type',
    }),
    schema: t.String({ title: 'Schema', description: 'The schema of the resource type' }),
    schemaExtensions: t.Optional(
      t.Array(SCIMSchemaExtensionSchema, {
        title: 'Schemaextensions',
        description: 'The extension schemas supported by the resource type',
      }),
    ),
    meta: MetaComponentSchema,
  },
  { title: 'SCIMResourceType' },
)

export const DetailSCIMResourceTypeResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: SCIMResourceTypeSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailSCIMResourceTypeResponse' },
)

export const SCIMTokenSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    name: t.String({ title: 'Name' }),
    created_at: t.Date({ title: 'Created At' }),
    last_used: t.Optional(t.Date({ title: 'Last Used' })),
  },
  { title: 'SCIMToken' },
)

export const DetailSCIMTokenResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: SCIMTokenSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailSCIMTokenResponse' },
)

export const ServiceTokenSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the service token is associated with',
    }),
    uid: t.String({ title: 'Uid', description: 'The unique identifier for the service token' }),
    name: t.String({ title: 'Name', description: 'The name of the service token' }),
    state: t.Integer({
      maximum: 9007199254740991,
      title: 'State',
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
    permission_grants: t.Optional(
      t.Array(ServiceTokenPermissionGrantSchema, {
        title: 'Permission Grants',
        description: 'The permissions to be assigned to the service token',
      }),
    ),
    last_used: t.Optional(
      t.Date({ title: 'Last Used', description: 'The time the service token was last used' }),
    ),
    expires_at: t.Optional(
      t.Date({
        title: 'Expires At',
        description: 'When the token stops authenticating. Null means it never expires.',
      }),
    ),
    semantic_layer_credentials: t.Optional(
      t.Array(t.Object({}), {
        title: 'Semantic Layer Credentials',
        description: 'The semantic layer credentials associated with the service token',
      }),
    ),
    metadata_only: t.Optional(
      t.Boolean({
        title: 'Metadata Only',
        description: 'Deprecated. Use the metadata_only permission set instead.',
        default: false,
      }),
    ),
    webhooks_only: t.Optional(t.Boolean({ title: 'Webhooks Only', default: false })),
    service_principal_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Service Principal Id',
        description: 'The service principal the token acts as, if any.',
      }),
    ),
    is_expired: t.Optional(t.Boolean({ title: 'Is Expired', default: false })),
  },
  { title: 'ServiceToken' },
)

export const DetailServiceTokenResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: ServiceTokenSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailServiceTokenResponse' },
)

export const UserGroupComponentSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The ID of the group' }),
    externalId: t.Optional(
      t.String({ title: 'Externalid', description: 'The external ID of the group' }),
    ),
    displayName: t.String({ title: 'Displayname', description: 'The display name of the group' }),
    members: t.Optional(
      t.Array(GroupMemberComponentSchema, {
        title: 'Members',
        description: 'The members of the group',
      }),
    ),
    meta: MetaComponentSchema,
    schemas: t.Optional(
      t.Array(t.Unknown(), {
        title: 'Schemas',
        default: ['urn:ietf:params:scim:schemas:core:2.0:Group'],
      }),
    ),
    value: t.String({ title: 'Value', description: 'The ID of the group' }),
    display: t.String({ title: 'Display', description: 'The display name of the group' }),
  },
  { title: 'UserGroupComponent' },
)

export const UserSCIMSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The unique identifier for the user' }),
    externalId: t.Optional(
      t.String({
        example: '12uhdfs0',
        title: 'Externalid',
        description: "The external ID of the user (user's scim id)",
      }),
    ),
    userName: t.String({
      title: 'Username',
      description: 'The username for the user which is their email address',
    }),
    active: t.Boolean({ title: 'Active', description: 'Whether the user is active' }),
    schemas: t.Optional(
      t.Array(t.String(), {
        title: 'Schemas',
        description: 'The schemas supported by the SCIM provider',
        default: [
          'urn:ietf:params:scim:schemas:core:2.0:User',
          'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User',
        ],
      }),
    ),
    name: UserNameComponentSchema,
    emails: t.Array(UserEmailComponentSchema, {
      example: [{ value: 'john.smith@example.com', primary: 'True' }],
      title: 'Emails',
      description: "The user's email addresses",
    }),
    groups: t.Optional(
      t.Array(UserGroupComponentSchema, {
        example: [{ value: '1234', externalId: 'group-1234', display: 'Example Group' }],
        title: 'Groups',
        description: 'The groups the user belongs to',
      }),
    ),
    meta: MetaComponentSchema,
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': t.Optional(
      CustomAttributesComponentSchema,
    ),
  },
  { title: 'UserSCIM' },
)

export const DetailUserSCIMResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: UserSCIMSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'DetailUserSCIMResponse' },
)

export const ViewEnumSchema = t.UnionEnum(['all', 'enabled'], { default: undefined })

export const DisableEnvironmentOverridesBodyRequestSchema = t.Union(
  [t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()])), t.Not(t.Unknown())],
  {
    title: 'DisableEnvironmentOverridesBody',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const TargetDbtVersionEnumSchema = t.Literal('latest')

export const EnableEnvironmentOverridesBodyRequestSchema = t.Union(
  [t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()])), t.Not(t.Unknown())],
  {
    title: 'EnableEnvironmentOverridesBody',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const EnableIPRestrictionsBodyRequestSchema = t.Object(
  {
    enabled: t.Boolean({ title: 'Enabled' }),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Read-only, ignored.',
      }),
    ),
    state: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'State', description: 'Read-only, ignored.' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'EnableIPRestrictionsBody',
    description: 'Turns IP restrictions on or off for the account.',
  },
)

export const EncryptedJSONValueSchema = t.Object({
  _ciphertext: t.Optional(t.String({ title: ' ciphertext', default: 'NOT_SET' })),
})

export const EntraExtraDataSchema = t.Object({ application_id_uri: t.String() })

export const EntraExtraDataRequestSchema = t.Object({
  application_id_uri: t.String({ minLength: 1 }),
})

export const EnvVarValueSchema = t.Object(
  {
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
    value: t.Optional(t.String({ title: 'Value' })),
  },
  {
    title: 'EnvVarValue',
    description: 'A single environment variable override: its database ID and display value.',
  },
)

export const EnvVarEnvironmentDataSchema = t.Object(
  {
    environments: t.Array(t.String(), {
      title: 'Environments',
      description: "Ordered list of environment names (includes 'project' as the first entry).",
    }),
    variables: t.Record(t.String(), t.Record(t.String(), EnvVarValueSchema), {
      title: 'Variables',
      description:
        "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
    }),
  },
  { title: 'EnvVarEnvironmentData' },
)

export const EnvVarEnvironmentResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: EnvVarEnvironmentDataSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  {
    title: 'EnvVarEnvironmentResponse',
    description: 'Response envelope for the environment/ environment-variable endpoint.',
  },
)

export const EnvVarJobScopeMapSchema = t.Object(
  {
    project: t.Optional(EnvVarValueSchema),
    environment: t.Optional(EnvVarValueSchema),
    job: t.Optional(EnvVarValueSchema),
  },
  {
    title: 'EnvVarJobScopeMap',
    description:
      'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  },
)

export const EnvVarJobResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Record(t.String(), EnvVarJobScopeMapSchema, { title: 'Data' }),
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  {
    title: 'EnvVarJobResponse',
    description:
      'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
  },
)

export const EnvVarUserScopeMapSchema = t.Object(
  {
    project: t.Optional(EnvVarValueSchema),
    environment: t.Optional(EnvVarValueSchema),
    user: t.Optional(EnvVarValueSchema),
  },
  {
    title: 'EnvVarUserScopeMap',
    description:
      'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  },
)

export const EnvVarUserResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Record(t.String(), EnvVarUserScopeMapSchema, { title: 'Data' }),
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  {
    title: 'EnvVarUserResponse',
    description:
      'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
  },
)

export const EnvironmentOverrideResultResourceSchema = t.Object(
  {
    migration_target: t.Optional(
      t.Union([
        t.String({
          title: 'Migration Target',
          description: 'Current override target; null when disabled.',
        }),
        t.Null(),
      ]),
    ),
    migration_enabled: t.Boolean({
      title: 'Migration Enabled',
      description: 'Whether an override target is set.',
    }),
    migration_change_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'Migration Change Id',
          description:
            'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
        }),
        t.Null(),
      ]),
    ),
    migration_changed_at: t.Optional(
      t.Union([
        t.Date({
          title: 'Migration Changed At',
          description:
            'When the current change was made; null when the environment has never been upgraded.',
        }),
        t.Null(),
      ]),
    ),
    environment_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Environment Id',
    }),
    changed: t.Boolean({ title: 'Changed' }),
  },
  { title: 'EnvironmentOverrideResultResource' },
)

export const EnvironmentOverridesResourceSchema = t.Object(
  {
    results: t.Array(EnvironmentOverrideResultResourceSchema, { title: 'Results' }),
    changed_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Changed Environment Count',
    }),
  },
  { title: 'EnvironmentOverridesResource' },
)

export const EnvironmentOverridesResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Union([EnvironmentOverridesResourceSchema, AllEnvironmentOverridesResourceSchema], {
      title: 'Data',
    }),
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'EnvironmentOverridesResponse' },
)

export const Type24eEnumSchema = t.UnionEnum([0, 1], {
  description: '* `0` - DEFAULT\n* `1` - HYBRID',
  default: undefined,
})

export const ProjectSchema = t.Object({
  name: t.String({ description: 'The name of the project' }),
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the project is associated with',
  }),
  description: t.Optional(t.String({ description: 'The description of the project' })),
  connection_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The active connection' }),
  ),
  repository_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The active repository' }),
  ),
  semantic_layer_config_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The active semantic layer configuration',
    }),
  ),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  dbt_project_subdirectory: t.Optional(
    t.String({
      description: 'The path in the associated repository where a dbt project can be found',
    }),
  ),
  docs_job_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The job used for docs generation',
    }),
  ),
  freshness_job_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The job used for source freshness generation',
    }),
  ),
  type: Type24eEnumSchema,
})

export const EnvironmentV3ResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The account the environment is associated with',
    }),
  ),
  project_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The project the environment is associated with',
    }),
  ),
  credentials_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    }),
  ),
  connection_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    }),
  ),
  extended_attributes_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(
    t.String({ description: 'The name of the environment', default: 'New Environment' }),
  ),
  dbt_version: t.Optional(
    t.String({
      description: 'The default dbt Version to use for this environment',
      default: 'latest',
    }),
  ),
  raw_dbt_version: t.Readonly(t.String({ readOnly: true })),
  type: t.Optional(Type76eEnumSchema),
  use_custom_branch: t.Optional(t.Boolean({ default: false })),
  custom_branch: t.Optional(t.String()),
  supports_docs: t.Optional(t.Boolean({ default: false })),
  deployment_type: t.Optional(DeploymentTypeEnumSchema),
  is_deferrable: t.Readonly(t.Boolean({ readOnly: true })),
  enable_model_query_history: t.Optional(t.Boolean({ default: false })),
  enable_dbt_state: t.Optional(t.Boolean({ default: false })),
  enable_dbt_state_model_lock: t.Optional(t.Boolean({ default: true })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  project: t.Readonly(ProjectSchema),
  primary_profile_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The id of the primary profile for this environment',
    }),
  ),
  credentials: t.Readonly(PostgresCredentialsSchema),
  fusion_readiness: t.Readonly(t.Unknown()),
})

export const EnvironmentV3EnvelopedSchema = t.Object({
  data: EnvironmentV3ResponseSchema,
  status: ResponseStatusSchema,
})

export const EnvironmentV3ListEnvelopedSchema = t.Object({
  data: t.Array(EnvironmentV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const EnvironmentV3RequestSchema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the environment is associated with',
  }),
  project_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The project the environment is associated with',
  }),
  credentials_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    }),
  ),
  connection_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    }),
  ),
  extended_attributes_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.String({ minLength: 1, description: 'The name of the environment' }),
  dbt_version: t.String({
    minLength: 1,
    description: 'The default dbt Version to use for this environment',
  }),
  type: Type76eEnumSchema,
  use_custom_branch: t.Boolean(),
  custom_branch: t.Optional(t.String({ minLength: 1 })),
  supports_docs: t.Boolean(),
  deployment_type: t.Optional(DeploymentTypeEnumSchema),
  enable_model_query_history: t.Optional(t.Boolean({ default: false })),
  enable_dbt_state: t.Optional(t.Boolean({ default: false })),
  enable_dbt_state_model_lock: t.Boolean(),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  primary_profile_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The id of the primary profile for this environment',
    }),
  ),
})

export const EventSchema = t.Object({
  id: t.String(),
  subscription_id: t.String(),
  account_identifier: t.String(),
  job_id: t.String(),
  trigger_event_type: t.String(),
  payload: t.String(),
  http_status_code: t.String(),
  account_id: t.String(),
})

export const EventResponseEnvelopeSchema = t.Object({
  data: EventSchema,
  status: WebhookResponseStatusSchema,
})

export const ExtendedAttributesSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: 'The ID of the extended attributes record',
    }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The ID of the parent account',
    }),
    project_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Project Id',
      description: 'The ID of the parent project',
    }),
    extended_attributes: t.Object(
      {},
      {
        title: 'Extended Attributes',
        description: 'The key-value pairs stored as extended attributes',
      },
    ),
    state: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'State',
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        default: 1,
      }),
    ),
  },
  { title: 'ExtendedAttributes' },
)

export const ExtendedAttributesCreateBodyRequestSchema = t.Object(
  {
    extended_attributes: t.Object(
      {},
      {
        title: 'Extended Attributes',
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      },
    ),
  },
  {
    title: 'ExtendedAttributesCreateBody',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const ExtendedAttributesResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: ExtendedAttributesSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ExtendedAttributesResponse' },
)

export const ExtendedAttributesUpdateBodyRequestSchema = t.Object(
  {
    extended_attributes: t.Object(
      {},
      {
        title: 'Extended Attributes',
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      },
    ),
    state: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'State' })),
  },
  {
    title: 'ExtendedAttributesUpdateBody',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const FiltersSchema = t.Object({
  offset: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
})

export const GetLineageIntegrationWatchSelectionResponseSchema = t.Object(
  {
    added: t.Integer({
      maximum: 9007199254740991,
      title: 'Added',
      description: 'Number of collections additionally being watched',
    }),
    removed: t.Integer({
      maximum: 9007199254740991,
      title: 'Removed',
      description: 'Number of collections no longer being watched',
    }),
  },
  { title: 'GetLineageIntegrationWatchSelectionResponse' },
)

export const ReceiptSchema = t.Object({
  id: t.String(),
  event_id: t.String(),
  subscription_id: t.String(),
  dispatched_at: t.String(),
  http_status_code: t.String(),
  error_info: t.String(),
  request_body: t.String(),
  request_headers: t.String(),
  response_body: t.String(),
})

export const GetWebhooksReceiptResponseEnvelopeSchema = t.Object({
  data: ReceiptSchema,
  status: WebhookResponseStatusSchema,
})

export const GitCloneStrategyEnumSchema = t.UnionEnum(
  ['azure_active_directory_app', 'deploy_key', 'deploy_token', 'github_app', 'git_token'],
  {
    description:
      '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
    default: undefined,
  },
)

export const GroupPermissionSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all_projects: t.Boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  writable_environment_categories: t.Array(t.String(), {
    description:
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  }),
})

export const GroupResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  assign_by_default: t.Optional(t.Boolean({ default: false })),
  sso_mapping_groups: t.Optional(t.Array(t.String())),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  group_permissions: t.Readonly(t.Array(GroupPermissionSchema, { default: [], readOnly: true })),
  member_count: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  scim_managed: t.Readonly(t.Boolean({ readOnly: true })),
})

export const GroupEnvelopedSchema = t.Object({
  data: GroupResponseSchema,
  status: ResponseStatusSchema,
})

export const GroupListEnvelopedSchema = t.Object({
  data: t.Array(GroupResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const GroupPermissionResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all_projects: t.Optional(t.Boolean()),
  permission_set: t.Optional(PermissionSetEnumSchema),
  permission_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  writable_environment_categories: t.Optional(
    t.Array(t.String(), {
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
      default: [],
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const GroupPermissionListEnvelopedSchema = t.Object({
  data: t.Array(GroupPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const GroupPermissionRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all_projects: t.Boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  writable_environment_categories: t.Array(t.String({ minLength: 1 }), {
    description:
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  }),
})

export const GroupPermissionListRequestSchema = t.Object({
  '': t.Array(GroupPermissionRequestSchema),
})

export const GroupRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String({ minLength: 1 }),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  assign_by_default: t.Boolean(),
  sso_mapping_groups: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const HumanReadableDateStrategyTypeEnumSchema = t.UnionEnum(
  ['every_day', 'days_of_week', 'custom_cron', 'interval_cron'],
  {
    description:
      '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
    default: undefined,
  },
)

export const HumanReadableTimeStrategTypeEnumSchema = t.UnionEnum(
  ['every_hour', 'at_exact_hours'],
  {
    description: '* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours',
    default: undefined,
  },
)

export const IPRestrictionCidrSchema = t.Object({
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  ip_restriction_rule_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  enabled: t.Boolean(),
  cidr: t.String(),
  cidr_ipv6: t.Optional(t.String()),
})

export const IPRestrictionRuleSchema = t.Object({
  name: t.String(),
  type: t.Integer({ maximum: 9007199254740991 }),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  ip_restriction_rule_set_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  rule_set_enabled: t.Boolean(),
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  cidrs: t.Optional(t.Array(IPRestrictionCidrSchema)),
  created_by_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_service_token_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  description: t.Optional(t.String()),
})

export const IPRestrictionRuleResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  name: t.Optional(t.String()),
  type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  ip_restriction_rule_set_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  rule_set_enabled: t.Optional(t.Boolean()),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  cidrs: t.Optional(t.Array(IPRestrictionCidrSchema)),
  created_by_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_by_service_token_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  enabled_for_service_tokens: t.Readonly(t.Boolean({ readOnly: true })),
  description: t.Optional(t.String()),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const IPRestrictionRuleEnvelopedSchema = t.Object({
  data: IPRestrictionRuleResponseSchema,
  status: ResponseStatusSchema,
})

export const IPRestrictionRuleListEnvelopedSchema = t.Object({
  data: t.Array(IPRestrictionRuleResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const IPRestrictionRuleSetResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  enabled_for_service_tokens: t.Readonly(t.Boolean({ readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const IPRestrictionRuleSetEnvelopedSchema = t.Object({
  data: IPRestrictionRuleSetResponseSchema,
  status: ResponseStatusSchema,
})

export const IPRestrictionSetValidateSchema = t.Object({ is_valid_for_admin: t.Boolean() })

export const TargetCapabilityResourceSchema = t.Object(
  {
    target: t.String({
      title: 'Target',
      description: 'Supported migration target. Currently only latest is offered.',
    }),
    display_name: t.String({ title: 'Display Name' }),
    can_enable: t.Boolean({ title: 'Can Enable' }),
    blocked_reason: t.Optional(
      t.Union([
        t.String({
          title: 'Blocked Reason',
          description: 'Why enabling is blocked: insufficient_permissions or no_legacy_workloads.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'TargetCapabilityResource' },
)

export const UnavailableReasonEnumSchema = t.UnionEnum(['runs_read_denied', 'no_change'], {
  default: undefined,
})

export const NullEnumSchema = t.Null()

export const MigrationRunCountsResourceSchema = t.Union([
  t.Object(
    {
      succeeded: t.Integer({ maximum: 9007199254740991, title: 'Succeeded' }),
      failed: t.Integer({ maximum: 9007199254740991, title: 'Failed' }),
      queued: t.Integer({ maximum: 9007199254740991, title: 'Queued' }),
      starting: t.Integer({ maximum: 9007199254740991, title: 'Starting' }),
      running: t.Integer({ maximum: 9007199254740991, title: 'Running' }),
      cancelled: t.Integer({ maximum: 9007199254740991, title: 'Cancelled' }),
      unknown: t.Integer({ maximum: 9007199254740991, title: 'Unknown' }),
      no_qualifying_run: t.Integer({ maximum: 9007199254740991, title: 'No Qualifying Run' }),
    },
    { title: 'MigrationRunCountsResource' },
  ),
  t.Null(),
])

export const MigrationRunSummaryResourceSchema = t.Union([
  t.Object(
    {
      cohort: CohortEnumSchema,
      job_count: t.Integer({ maximum: 9007199254740991, title: 'Job Count' }),
      change_id: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'Change Id',
            description:
              'Migration change whose attributed runs are counted; null when there is none.',
          }),
          t.Null(),
        ]),
      ),
      window_started_at: t.Optional(
        t.Union([
          t.Date({
            title: 'Window Started At',
            description:
              'When that change was made. Display only: runs are selected by change, not by time.',
          }),
          t.Null(),
        ]),
      ),
      availability: AvailabilityEnumSchema,
      unavailable_reason: t.Optional(
        t.Union([
          t.Union([UnavailableReasonEnumSchema, NullEnumSchema], {
            title: 'Unavailable Reason',
            description: 'no_change when the environment has never been upgraded.',
          }),
          t.Null(),
        ]),
      ),
      counts: t.Optional(t.Union([MigrationRunCountsResourceSchema, t.Null()])),
    },
    { title: 'MigrationRunSummaryResource' },
  ),
  t.Null(),
])

export const InventoryEnvironmentSchema = t.Object(
  {
    migration_target: t.Optional(
      t.Union([
        t.String({
          title: 'Migration Target',
          description: 'Current override target; null when disabled.',
        }),
        t.Null(),
      ]),
    ),
    migration_enabled: t.Boolean({
      title: 'Migration Enabled',
      description: 'Whether an override target is set.',
    }),
    migration_change_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'Migration Change Id',
          description:
            'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
        }),
        t.Null(),
      ]),
    ),
    migration_changed_at: t.Optional(
      t.Union([
        t.Date({
          title: 'Migration Changed At',
          description:
            'When the current change was made; null when the environment has never been upgraded.',
        }),
        t.Null(),
      ]),
    ),
    environment_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Environment Id',
    }),
    environment_name: t.String({ title: 'Environment Name' }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Project Id' }),
    project_name: t.String({ title: 'Project Name' }),
    environment_type: t.String({ title: 'Environment Type' }),
    deployment_type: t.Optional(t.String({ title: 'Deployment Type' })),
    configured_dbt_version: t.Optional(t.String({ title: 'Configured Dbt Version' })),
    baseline_dbt_version: t.String({
      title: 'Baseline Dbt Version',
      description: 'Resolved version before applying the migration override.',
    }),
    effective_dbt_version: t.String({
      title: 'Effective Dbt Version',
      description: 'Resolved version after applying a supported migration override.',
    }),
    is_legacy: t.Boolean({ title: 'Is Legacy' }),
    job_count: t.Integer({ maximum: 9007199254740991, title: 'Job Count' }),
    legacy_job_count: t.Integer({ maximum: 9007199254740991, title: 'Legacy Job Count' }),
    effective_legacy_job_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Effective Legacy Job Count',
    }),
    overridden_job_count: t.Integer({ maximum: 9007199254740991, title: 'Overridden Job Count' }),
    can_enable: t.Boolean({
      title: 'Can Enable',
      description: 'Whether this actor may enable or replace the override.',
    }),
    can_disable: t.Boolean({
      title: 'Can Disable',
      description: 'Whether this actor may disable the override.',
    }),
    enable_blocked_reason: t.Optional(
      t.Union([
        t.String({
          title: 'Enable Blocked Reason',
          description:
            'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
        }),
        t.Null(),
      ]),
    ),
    disable_blocked_reason: t.Optional(
      t.Union([
        t.String({
          title: 'Disable Blocked Reason',
          description: 'insufficient_permissions when the actor cannot disable; null otherwise.',
        }),
        t.Null(),
      ]),
    ),
    can_read_runs: t.Optional(
      t.Boolean({
        title: 'Can Read Runs',
        description: 'Omitted when include_run_summary is false.',
        default: false,
      }),
    ),
    last_run_at: t.Optional(
      t.Union([
        t.Date({
          title: 'Last Run At',
          description:
            'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
        }),
        t.Null(),
      ]),
    ),
    resolved_execution_version: t.Optional(
      t.Union([
        t.String({
          title: 'Resolved Execution Version',
          description: 'Execution version; currently always equal to effective_dbt_version.',
        }),
        t.Null(),
      ]),
    ),
    execution_blocked_reason: t.Optional(
      t.Union([
        t.String({ title: 'Execution Blocked Reason', description: 'Currently always null.' }),
        t.Null(),
      ]),
    ),
    target_capabilities: t.Array(TargetCapabilityResourceSchema, { title: 'Target Capabilities' }),
    migration_run_summary: t.Union([MigrationRunSummaryResourceSchema, t.Null()]),
  },
  { title: 'InventoryEnvironment' },
)

export const OverrideActionCountsResourceSchema = t.Object(
  {
    eligible_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Eligible Environment Count',
    }),
    legacy_job_count: t.Integer({ maximum: 9007199254740991, title: 'Legacy Job Count' }),
    excluded_environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Excluded Environment Count',
    }),
  },
  { title: 'OverrideActionCountsResource' },
)

export const OverrideActionPreviewsResourceSchema = t.Union([
  t.Object(
    {
      enable_latest: OverrideActionCountsResourceSchema,
      disable: OverrideActionCountsResourceSchema,
    },
    { title: 'OverrideActionPreviewsResource' },
  ),
  t.Null(),
])

export const InventorySummaryResourceSchema = t.Object(
  {
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Account Id' }),
    compliance: ComplianceSummaryResourceSchema,
    environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Environment Count',
      description: 'Environment count in the selected worklist, before pagination.',
    }),
    supported_targets: t.Array(t.String(), {
      title: 'Supported Targets',
      description: 'Targets offered for new overrides; currently only latest.',
    }),
    actions: t.Optional(t.Union([OverrideActionPreviewsResourceSchema, t.Null()])),
  },
  { title: 'InventorySummaryResource' },
)

export const InventoryEnvironmentExtraDataSchema = t.Object(
  {
    filters: t.Optional(V3RequestParamsSchema),
    order_by: t.Optional(t.Union([t.String(), t.Array(t.String())], { title: 'Order By' })),
    pagination: V3ResponsePaginationSchema,
    migration_summary: t.Optional(t.Union([InventorySummaryResourceSchema, t.Null()])),
  },
  { title: 'InventoryEnvironmentExtraData' },
)

export const InventoryEnvironmentResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(InventoryEnvironmentSchema, { title: 'Data' }),
    extra: InventoryEnvironmentExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'InventoryEnvironmentResponse' },
)

export const VersionGroupEnumSchema = t.UnionEnum(['compliant', 'legacy'], { default: undefined })

export const LatestJobRunResourceSchema = t.Union([
  t.Object(
    {
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
      status: t.Integer({ maximum: 9007199254740991, title: 'Status' }),
      status_humanized: t.String({ title: 'Status Humanized' }),
      status_message: t.Union([t.String({ title: 'Status Message' }), t.Null()]),
    },
    { title: 'LatestJobRunResource' },
  ),
  t.Null(),
])

export const LastJobRunResourceSchema = t.Union([
  t.Object(
    {
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Id' }),
      status: t.Integer({ maximum: 9007199254740991, title: 'Status' }),
      status_humanized: t.String({ title: 'Status Humanized' }),
      status_message: t.Union([t.String({ title: 'Status Message' }), t.Null()]),
      created_at: t.Date({ title: 'Created At' }),
      dbt_version: t.Union([
        t.String({
          title: 'Dbt Version',
          description:
            'Version saved on this run; null when execution has not started or the version is unknown.',
        }),
        t.Null(),
      ]),
    },
    { title: 'LastJobRunResource' },
  ),
  t.Null(),
])

export const InventoryJobResourceSchema = t.Object(
  {
    migration_target: t.Union([t.String({ title: 'Migration Target' }), t.Null()]),
    migration_enabled: t.Boolean({
      title: 'Migration Enabled',
      description: 'Whether an override target is set.',
    }),
    migration_change_id: t.Union([
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Migration Change Id' }),
      t.Null(),
    ]),
    migration_changed_at: t.Union([t.Date({ title: 'Migration Changed At' }), t.Null()]),
    job_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Job Id' }),
    job_name: t.String({ title: 'Job Name' }),
    environment_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Environment Id',
    }),
    configured_dbt_version: t.Union([t.String({ title: 'Configured Dbt Version' }), t.Null()]),
    baseline_dbt_version: t.String({ title: 'Baseline Dbt Version' }),
    effective_dbt_version: t.String({ title: 'Effective Dbt Version' }),
    version_source: t.String({ title: 'Version Source' }),
    is_legacy: t.Boolean({ title: 'Is Legacy' }),
    is_effectively_legacy: t.Boolean({ title: 'Is Effectively Legacy' }),
    is_overridden: t.Boolean({ title: 'Is Overridden' }),
    is_deactivated: t.Boolean({ title: 'Is Deactivated' }),
    version_group: VersionGroupEnumSchema,
    can_read_runs: t.Boolean({ title: 'Can Read Runs' }),
    latest_run: t.Union([LatestJobRunResourceSchema, t.Null()]),
    last_run: t.Union([LastJobRunResourceSchema, t.Null()]),
    resolved_execution_version: t.Union([
      t.String({ title: 'Resolved Execution Version' }),
      t.Null(),
    ]),
    execution_blocked_reason: t.Union([t.String({ title: 'Execution Blocked Reason' }), t.Null()]),
  },
  { title: 'InventoryJobResource' },
)

export const InventoryJobPaginationResourceSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    total_count: t.Integer({ maximum: 9007199254740991, title: 'Total Count' }),
    limit: t.Integer({ maximum: 9007199254740991, title: 'Limit' }),
    offset: t.Integer({ maximum: 9007199254740991, title: 'Offset' }),
  },
  { title: 'InventoryJobPaginationResource' },
)

export const InventoryJobGroupPageResourceSchema = t.Object(
  {
    jobs: t.Array(InventoryJobResourceSchema, { title: 'Jobs' }),
    pagination: InventoryJobPaginationResourceSchema,
  },
  { title: 'InventoryJobGroupPageResource' },
)

export const InventoryJobGroupsSchema = t.Object(
  {
    environment_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Environment Id',
    }),
    compliant: InventoryJobGroupPageResourceSchema,
    legacy: InventoryJobGroupPageResourceSchema,
  },
  { title: 'InventoryJobGroups' },
)

export const InventoryJobGroupsResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: InventoryJobGroupsSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'InventoryJobGroupsResponse' },
)

export const InventorySummarySchema = t.Object(
  {
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Account Id' }),
    compliance: ComplianceSummaryResourceSchema,
    environment_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Environment Count',
      description: 'Environment count in the selected worklist, before pagination.',
    }),
    supported_targets: t.Array(t.String(), {
      title: 'Supported Targets',
      description: 'Targets offered for new overrides; currently only latest.',
    }),
    actions: t.Optional(t.Union([OverrideActionPreviewsResourceSchema, t.Null()])),
  },
  { title: 'InventorySummary' },
)

export const InventorySummaryResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: InventorySummarySchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'InventorySummaryResponse' },
)

export const LicenseTypeEnumSchema = t.UnionEnum(['developer', 'read_only', 'analyst', 'it'], {
  description:
    '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  default: undefined,
})

export const InviteUsersRequestRequestSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  email_addresses: t.Array(t.String({ minLength: 1 })),
  license_type: LicenseTypeEnumSchema,
  group_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const InviteUsersResponseSchema = t.Object({ sent: t.Optional(t.Array(t.String())) })

export const InviteUsersResponseEnvelopedSchema = t.Object({
  data: InviteUsersResponseSchema,
  status: ResponseStatusSchema,
})

export const JobDefinitionExecutionSchema = t.Object({
  timeout_seconds: t.Integer({ maximum: 9007199254740991 }),
})

export const JobDefinitionScheduleSchema = t.Object({
  cron: t.String({ description: 'Cron syntax schedule for the job string' }),
  date: HumanReadableDateStrategyTypeEnumSchema,
  time: HumanReadableTimeStrategTypeEnumSchema,
})

export const JobDefinitionSettingsSchema = t.Object({
  threads: t.Integer({
    maximum: 9007199254740991,
    description: 'The maximum number of models to run in parallel in a single dbt run',
  }),
  target_name: t.String({
    description:
      'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
  }),
})

export const JobDefinitionTriggersSchema = t.Object({
  github_webhook: t.Boolean(),
  schedule: t.Boolean(),
  git_provider_webhook: t.Optional(t.Boolean()),
  on_merge: t.Optional(t.Boolean()),
  custom_branch_only: t.Optional(t.Boolean({ description: '(Deprecated)' })),
})

export const JobTypeEnumSchema = t.UnionEnum(
  ['ci', 'scheduled', 'other', 'merge', 'exposure_sync', 'adaptive', 'hybrid'],
  {
    description:
      '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
    default: undefined,
  },
)

export const JobDefinitionV2Schema = t.Object({
  environment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String({ description: 'The name of the job' }),
  description: t.Optional(t.String()),
  generate_docs: t.Boolean({
    description: 'When true, `dbt docs generate` will be run at the end of all runs for this Job',
  }),
  run_generate_sources: t.Boolean(),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  dbt_version: t.Optional(
    t.String({
      description: "When set, overrides the dbt_version specified in the Job's Environment",
    }),
  ),
  triggers: t.Optional(JobDefinitionTriggersSchema),
  settings: JobDefinitionSettingsSchema,
  execution: JobDefinitionExecutionSchema,
  schedule: t.Optional(JobDefinitionScheduleSchema),
  execute_steps: t.Optional(t.Array(t.String(), { description: 'A list of dbt commands to run' })),
  job_type: t.Optional(JobTypeEnumSchema),
  triggers_on_draft_pr: t.Optional(t.Boolean({ default: false })),
  run_compare_changes: t.Optional(t.Boolean({ default: false })),
  compare_changes_flags: t.Optional(
    t.String({
      description: 'dbt syntax flags to be used for compare changes',
      default: '--select state:modified',
    }),
  ),
  run_lint: t.Optional(t.Boolean({ default: false })),
  errors_on_lint_failure: t.Optional(t.Boolean({ default: true })),
  deferring_environment_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  deferring_job_definition_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  cost_optimization_features: t.Optional(
    t.Array(t.String(), {
      description:
        'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
    }),
  ),
})

export const JobTimezonesSchema = t.Object(
  {
    timezones: t.ReadonlyOptional(
      t.Array(t.String(), {
        title: 'Timezones',
        description: 'Sorted IANA timezone names a job schedule may use, including UTC.',
        readOnly: true,
      }),
    ),
  },
  { title: 'JobTimezones' },
)

export const JobTimezonesResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: JobTimezonesSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'JobTimezonesResponse' },
)

export const LicenseMapResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  license_type: t.Optional(LicenseTypeEnumSchema),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  sso_license_mapping_groups: t.Optional(t.Array(t.String())),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const LicenseMapEnvelopedSchema = t.Object({
  data: LicenseMapResponseSchema,
  status: ResponseStatusSchema,
})

export const LicenseMapListEnvelopedSchema = t.Object({
  data: t.Array(LicenseMapResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const LicenseMapRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  license_type: LicenseTypeEnumSchema,
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  sso_license_mapping_groups: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const WatchSelectionTypeSchema = t.UnionEnum(['folder', 'dashboard'], {
  title: 'WatchSelectionType',
  description: 'An enumeration.',
  default: undefined,
})

export const WatchSelectionItemSchema = t.Object(
  {
    identifier: t.String({ title: 'Identifier' }),
    name: t.String({ title: 'Name' }),
    type: WatchSelectionTypeSchema,
    watching: t.Optional(t.Boolean({ title: 'Watching' })),
  },
  { title: 'WatchSelectionItem' },
)

export const LineageIntegrationCollectionSchema = t.Object(
  {
    collections: t.Array(WatchSelectionItemSchema, {
      title: 'Collections',
      description: 'List of collections',
    }),
  },
  { title: 'LineageIntegrationCollection' },
)

export const LineageIntegrationConfigSchemaSchema = t.Object(
  {},
  { title: 'LineageIntegrationConfigSchema' },
)

export const LineageIntegrationTypeSchema = t.UnionEnum(['tableau', 'powerbi'], {
  title: 'LineageIntegrationType',
  description: 'An enumeration.',
  default: undefined,
})

export const ListGithubApplicationResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(GithubApplicationSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ListGithubApplicationResponse' },
)

export const ListGroupSCIMResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(GroupSCIMSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ListGroupSCIMResponse' },
)

export const ListLineageIntegrationCollectionResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(LineageIntegrationCollectionSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ListLineageIntegrationCollectionResponse' },
)

export const ListLineageIntegrationResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(LineageIntegrationSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ListLineageIntegrationResponse' },
)

export const ListSCIMTokenResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(SCIMTokenSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ListSCIMTokenResponse' },
)

export const ListServiceTokenResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(ServiceTokenSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ListServiceTokenResponse' },
)

export const ListUserSCIMResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(UserSCIMSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ListUserSCIMResponse' },
)

export const ListWebhooksReceiptsResponseEnvelopeSchema = t.Object({
  data: t.Array(ReceiptSchema),
  status: WebhookResponseStatusSchema,
})

export const MantleStatusResourceSchema = t.Object(
  {
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Account Id' }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Project Id' }),
    is_legacy: t.Boolean({
      title: 'Is Legacy',
      description: 'Whether any environment or job resolves to a pre-1.8 dbt Core version',
    }),
    oldest_legacy_version: t.Union([
      t.String({
        title: 'Oldest Legacy Version',
        description: 'Oldest legacy version as "major.minor"',
      }),
      t.Null(),
    ]),
    legacy_job_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Legacy Job Count',
      description: 'Jobs with an effective legacy version, pinned or inherited',
    }),
    target_dbt_version: t.String({
      title: 'Target Dbt Version',
      description: 'Migration target release track, currently "latest"',
    }),
  },
  { title: 'MantleStatusResource' },
)

export const MantleEligibilitySchema = t.Object(
  {
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Project Id' }),
    eligible: t.Boolean({ title: 'Eligible' }),
    blocked_reason: t.Union([BlockedReasonEnumSchema, t.Null()]),
    status: t.Union([MantleStatusResourceSchema, t.Null()]),
  },
  { title: 'MantleEligibility' },
)

export const MantleEligibilityResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(MantleEligibilitySchema, { title: 'Data' }),
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'MantleEligibilityResponse' },
)

export const NotFoundStatusSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, default: 404 })),
  is_success: t.Boolean({ description: 'Whether the request was successful or not' }),
  user_message: t.String({ description: 'End-user friendly success or error message' }),
  developer_message: t.String({ description: 'Developer friendly success or error message' }),
})

export const NotFoundSchema = t.Object({
  data: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  status: NotFoundStatusSchema,
})

export const OAuthConfigurationResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
  name: t.Optional(t.String()),
  extra_data: t.Optional(EntraExtraDataSchema),
  client_id: t.Optional(t.String()),
  authorize_url: t.Optional(t.String()),
  token_url: t.Optional(t.String()),
  redirect_uri: t.Optional(t.String()),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const OAuthConfigurationEnvelopedSchema = t.Object({
  data: OAuthConfigurationResponseSchema,
  status: ResponseStatusSchema,
})

export const OAuthConfigurationListEnvelopedSchema = t.Object({
  data: t.Array(OAuthConfigurationResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const OAuthConfigurationRequestSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  type: t.String({ minLength: 1 }),
  name: t.Optional(t.String({ minLength: 1 })),
  extra_data: t.Optional(EntraExtraDataRequestSchema),
  client_id: t.Optional(t.String({ minLength: 1 })),
  client_secret: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  authorize_url: t.Optional(t.String({ minLength: 1 })),
  token_url: t.Optional(t.String({ minLength: 1 })),
  redirect_uri: t.Optional(t.String({ minLength: 1 })),
})

export const OptionalLineageIntegrationConfigSchemaSchema = t.Object(
  {},
  { title: 'OptionalLineageIntegrationConfigSchema' },
)

export const PaginationSchema = t.Object({
  total_count: t.Integer({ maximum: 9007199254740991 }),
  count: t.Integer({ maximum: 9007199254740991 }),
})

export const PaginationExtraSchema = t.Object({
  pagination: PaginationSchema,
  filters: FiltersSchema,
})

export const PaginatedWebhooksEventsSchema = t.Object({
  data: t.Array(EventSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export const PaginatedWebhooksSubscriptionsSchema = t.Object({
  data: t.Array(SubscriptionSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export const PatchGithubApplicationRequestRequestSchema = t.Object(
  {
    app_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'App Id',
        description: "The GitHub App's ID",
        default: null,
      }),
    ),
    github_base_url: t.Optional(
      t.String({
        title: 'Github Base Url',
        description: 'The base URL of the GitHub instance',
        default: null,
      }),
    ),
    install_url: t.Optional(
      t.String({
        title: 'Install Url',
        description: 'The URL used to install the GitHub App',
        default: null,
      }),
    ),
    client_id: t.Optional(
      t.String({
        title: 'Client Id',
        description: 'The OAuth client ID for the GitHub App',
        default: null,
      }),
    ),
    client_secret: t.Optional(
      t.String({
        title: 'Client Secret',
        description: 'The OAuth client secret for the GitHub App',
        default: null,
        writeOnly: true,
      }),
    ),
    private_key: t.Optional(
      t.String({
        title: 'Private Key',
        description: 'The private key for the GitHub App',
        default: null,
        writeOnly: true,
      }),
    ),
    private_link_endpoint_id: t.Optional(
      t.String({
        title: 'Private Link Endpoint Id',
        description:
          'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
        default: null,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PatchGithubApplicationRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PatchOpSchema = t.UnionEnum(['add', 'remove', 'replace'], {
  title: 'PatchOp',
  description: 'An enumeration.',
  default: undefined,
})

export const PatchOperationSchema = t.Object(
  {
    op: PatchOpSchema,
    path: t.Optional(
      t.String({ title: 'Path', description: 'The target [sub]attribute of the operation' }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { title: 'PatchOperation' },
)

export const PatchGroupSCIMRequestRequestSchema = t.Object(
  {
    Operations: t.Array(PatchOperationSchema, {
      title: 'Operations',
      description: 'The operations to perform',
    }),
    schemas: t.Optional(
      t.Array(t.Unknown(), {
        title: 'Schemas',
        default: ['urn:ietf:params:scim:api:messages:2.0:PatchOp'],
      }),
    ),
  },
  {
    title: 'PatchGroupSCIMRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PatchLineageIntegrationRequestSchema = t.Object(
  {
    name: t.Optional(LineageIntegrationTypeSchema),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'The account the integration is associated with',
      }),
    ),
    project_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Project Id',
        description: 'The project the integration is associated with',
      }),
    ),
    config: t.Optional(OptionalLineageIntegrationConfigSchemaSchema),
  },
  {
    additionalProperties: false,
    title: 'PatchLineageIntegration',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PostGithubApplicationRequestRequestSchema = t.Object(
  {
    github_base_url: t.String({ title: 'Github Base Url' }),
    app_id: t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'App Id' }),
    client_id: t.String({ title: 'Client Id' }),
    private_key: t.String({ title: 'Private Key', writeOnly: true }),
    client_secret: t.String({ title: 'Client Secret', writeOnly: true }),
    install_url: t.Optional(t.String({ title: 'Install Url' })),
    private_link_endpoint_id: t.Optional(t.String({ title: 'Private Link Endpoint Id' })),
  },
  {
    additionalProperties: false,
    title: 'PostGithubApplicationRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PostLineageIntegrationRequestSchema = t.Object(
  {
    name: LineageIntegrationTypeSchema,
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The account the integration is associated with',
    }),
    project_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Project Id',
        description: 'The project the integration is associated with',
      }),
    ),
    config: t.Optional(LineageIntegrationConfigSchemaSchema),
  },
  {
    additionalProperties: false,
    title: 'PostLineageIntegration',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PostLineageIntegrationWatchSelectionRequestSchema = t.Object(
  {
    to_add: t.Optional(
      t.Array(WatchSelectionItemSchema, {
        title: 'To Add',
        description: 'Collections to start watching',
      }),
    ),
    to_remove: t.Optional(
      t.Array(t.String(), {
        title: 'To Remove',
        description: 'Identifiers of collections to stop watching',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'PostLineageIntegrationWatchSelection',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const PrivateEndpointDetailSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The unique identifier of the Private Endpoint.' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The ID of the account',
    }),
    state: t.Integer({
      maximum: 9007199254740991,
      title: 'State',
      description: 'The soft-deletion state of the private endpoint record',
    }),
    name: t.Optional(t.String({ title: 'Name', description: 'The name of the Private Endpoint.' })),
    type: t.Optional(t.String({ title: 'Type', description: 'The type of the Private Endpoint.' })),
    private_link_endpoint: t.Optional(
      t.String({
        title: 'Private Link Endpoint',
        description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
      }),
    ),
    cidr_range: t.Optional(
      t.String({
        title: 'Cidr Range',
        description: 'The CIDR range associated with the Private Endpoint.',
      }),
    ),
    egress_cidr: t.Optional(
      t.String({
        title: 'Egress Cidr',
        description:
          'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
      }),
    ),
    endpoint_identifier: t.Optional(
      t.String({
        title: 'Endpoint Identifier',
        description: "The cloud provider's PrivateLink endpoint ID.",
      }),
    ),
    endpoint_state: t.Optional(
      t.String({
        title: 'Endpoint State',
        description: 'The current state of the Private Endpoint.',
      }),
    ),
    connectivity_status: t.Optional(
      t.String({
        title: 'Connectivity Status',
        description: 'The connectivity status of the Private Endpoint.',
      }),
    ),
    connection_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Connection Count',
        description: 'The number of active connections using this Private Endpoint.',
        default: 0,
      }),
    ),
    created_at: t.Date({
      title: 'Created At',
      description: 'The timestamp when the Private Endpoint was created.',
    }),
    updated_at: t.Date({
      title: 'Updated At',
      description: 'The timestamp when the Private Endpoint was last updated.',
    }),
    port: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Port',
        description: 'The network port associated with the Private Endpoint.',
      }),
    ),
    provisioning_status: t.Optional(
      t.String({
        title: 'Provisioning Status',
        description: 'Current provisioning status of the Private Endpoint, when known.',
      }),
    ),
    provisioning_status_message: t.Optional(
      t.String({
        title: 'Provisioning Status Message',
        description:
          'Customer-facing message describing the current provisioning status, when one is available.',
      }),
    ),
  },
  { title: 'PrivateEndpointDetail' },
)

export const PrivateEndpointDetailResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: PrivateEndpointDetailSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'PrivateEndpointDetailResponse' },
)

export const PrivateEndpointListSchema = t.Object(
  {
    id: t.String({ title: 'Id', description: 'The unique identifier of the Private Endpoint.' }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The ID of the account',
    }),
    state: t.Integer({
      maximum: 9007199254740991,
      title: 'State',
      description: 'The soft-deletion state of the private endpoint record',
    }),
    name: t.Optional(t.String({ title: 'Name', description: 'The name of the Private Endpoint.' })),
    type: t.Optional(t.String({ title: 'Type', description: 'The type of the Private Endpoint.' })),
    private_link_endpoint: t.Optional(
      t.String({
        title: 'Private Link Endpoint',
        description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
      }),
    ),
    cidr_range: t.Optional(
      t.String({
        title: 'Cidr Range',
        description: 'The CIDR range associated with the Private Endpoint.',
      }),
    ),
    egress_cidr: t.Optional(
      t.String({
        title: 'Egress Cidr',
        description:
          'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
      }),
    ),
    endpoint_identifier: t.Optional(
      t.String({
        title: 'Endpoint Identifier',
        description: "The cloud provider's PrivateLink endpoint ID.",
      }),
    ),
    endpoint_state: t.Optional(
      t.String({
        title: 'Endpoint State',
        description: 'The current state of the Private Endpoint.',
      }),
    ),
    connectivity_status: t.Optional(
      t.String({
        title: 'Connectivity Status',
        description: 'The connectivity status of the Private Endpoint.',
      }),
    ),
    connection_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Connection Count',
        description: 'The number of active connections using this Private Endpoint.',
        default: 0,
      }),
    ),
    created_at: t.Date({
      title: 'Created At',
      description: 'The timestamp when the Private Endpoint was created.',
    }),
    updated_at: t.Date({
      title: 'Updated At',
      description: 'The timestamp when the Private Endpoint was last updated.',
    }),
  },
  { title: 'PrivateEndpointList' },
)

export const PrivateEndpointListResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: t.Array(PrivateEndpointListSchema, { title: 'Data' }),
    extra: V3ResponseExtraDataSchema,
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'PrivateEndpointListResponse' },
)

export const ProfileEnvironmentBindingSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: 'The ID of the environment binding',
    }),
    name: t.String({ title: 'Name', description: 'The name of the environment binding' }),
    type: t.String({ title: 'Type', description: 'The type of the environment binding' }),
    deployment_type: t.String({
      title: 'Deployment Type',
      description: 'The deployment type of the environment binding',
    }),
  },
  { title: 'ProfileEnvironmentBinding' },
)

export const ProfileDetailSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: 'The ID of the profile',
    }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The ID of the account',
    }),
    project_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Project Id',
      description: 'The ID of the project',
    }),
    key: t.String({
      title: 'Key',
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
    connection_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Connection Id',
        description:
          'The ID of the connection. Null for profiles that have not been assigned a connection.',
      }),
    ),
    credentials_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Credentials Id',
        description:
          'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      }),
    ),
    extended_attributes_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Extended Attributes Id',
        description: 'The ID of the extended attributes',
      }),
    ),
    primary_bindings: t.Array(ProfileEnvironmentBindingSchema, {
      title: 'Primary Bindings',
      description: 'The primary bindings for the profile',
    }),
    catalog_bindings: t.Optional(
      t.Array(ProfileEnvironmentBindingSchema, {
        title: 'Catalog Bindings',
        description: 'The catalog bindings for the profile (deprecated)',
        default: [],
      }),
    ),
  },
  { title: 'ProfileDetail' },
)

export const ProfileDetailResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: ProfileDetailSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ProfileDetailResponse' },
)

export const ProfileListSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Id',
      description: 'The ID of the profile',
    }),
    account_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Account Id',
      description: 'The ID of the account',
    }),
    project_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      title: 'Project Id',
      description: 'The ID of the project',
    }),
    key: t.String({
      title: 'Key',
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
    connection_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Connection Id',
        description:
          'The ID of the connection. Null for profiles that have not been assigned a connection.',
      }),
    ),
    credentials_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Credentials Id',
        description:
          'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      }),
    ),
    extended_attributes_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Extended Attributes Id',
        description: 'The ID of the extended attributes',
      }),
    ),
    primary_bindings: t.Array(ProfileEnvironmentBindingSchema, {
      title: 'Primary Bindings',
      description: 'The primary bindings for the profile',
    }),
    catalog_bindings: t.Optional(
      t.Array(ProfileEnvironmentBindingSchema, {
        title: 'Catalog Bindings',
        description: 'The catalog bindings for the profile (deprecated)',
        default: [],
      }),
    ),
  },
  { title: 'ProfileList' },
)

export const ProfileListResponseSchema = t.Object(
  {
    status: t.Optional(StatusSchema),
    data: ProfileListSchema,
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    error_code: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Error Code' })),
  },
  { title: 'ProfileListResponse' },
)

export const RemoteBackendEnumSchema = t.UnionEnum(
  ['ado', 'github', 'managed', 'gitlab', 'manual_config'],
  {
    description:
      '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
    default: undefined,
  },
)

export const RepositoryV3Schema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the repo is associated with',
  }),
  project_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The project the repo is associated with',
    }),
  ),
  full_name: t.Optional(
    t.String({
      description:
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
    }),
  ),
  remote_backend: t.Optional(RemoteBackendEnumSchema),
  git_clone_strategy: t.Optional(GitCloneStrategyEnumSchema),
  deploy_key_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  repository_credentials_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  github_installation_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  github_webhook_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  private_link_endpoint_id: t.Optional(t.String()),
  git_provider_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProjectResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  name: t.Optional(t.String({ description: 'The name of the project' })),
  account_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The account the project is associated with',
    }),
  ),
  description: t.Optional(t.String({ description: 'The description of the project' })),
  connection_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The active connection' }),
  ),
  repository_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The active repository' }),
  ),
  semantic_layer_config_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The active semantic layer configuration',
    }),
  ),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  dbt_project_subdirectory: t.Optional(
    t.String({
      description: 'The path in the associated repository where a dbt project can be found',
    }),
  ),
  docs_job_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The job used for docs generation',
    }),
  ),
  freshness_job_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The job used for source freshness generation',
    }),
  ),
  type: t.Optional(Type24eEnumSchema),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  connection: t.Readonly(BaseConnectionV3Schema),
  environments: t.Readonly(t.Array(EnvironmentV3Schema, { readOnly: true })),
  repository: t.Readonly(RepositoryV3Schema),
  group_permissions: t.Readonly(t.Array(GroupPermissionSchema, { readOnly: true })),
  docs_job: t.Readonly(JobDefinitionV2Schema),
  freshness_job: t.Readonly(JobDefinitionV2Schema),
  fusion_readiness: t.Readonly(t.Unknown()),
  default_version: t.Readonly(
    t.String({
      description:
        'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
      readOnly: true,
    }),
  ),
})

export const ProjectEnvelopedSchema = t.Object({
  data: ProjectResponseSchema,
  status: ResponseStatusSchema,
})

export const ProjectListEnvelopedSchema = t.Object({
  data: t.Array(ProjectResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const ProjectRequestSchema = t.Object({
  name: t.String({ minLength: 1, description: 'The name of the project' }),
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the project is associated with',
  }),
  description: t.Optional(
    t.String({ minLength: 1, description: 'The description of the project' }),
  ),
  connection_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The active connection' }),
  ),
  repository_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The active repository' }),
  ),
  semantic_layer_config_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The active semantic layer configuration',
    }),
  ),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  dbt_project_subdirectory: t.Optional(
    t.String({
      minLength: 1,
      description: 'The path in the associated repository where a dbt project can be found',
    }),
  ),
  docs_job_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The job used for docs generation',
    }),
  ),
  freshness_job_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The job used for source freshness generation',
    }),
  ),
  type: Type24eEnumSchema,
})

export const PublicAuditLogResponseSchema = t.Object({
  id: t.Optional(t.String()),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  source: t.Optional(t.String()),
  service: t.Optional(t.String()),
  actor: t.Optional(t.Unknown()),
  event_type: t.Optional(t.String()),
  event_label: t.Optional(t.String()),
  event_context: t.Optional(t.Unknown()),
  created_at: t.Readonly(t.Date({ readOnly: true })),
})

export const PublicAuditLogListEnvelopedSchema = t.Object({
  data: t.Array(PublicAuditLogResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const ReplaceUserSCIMRequestRequestSchema = t.Object(
  {
    schemas: t.Array(t.String(), {
      title: 'Schemas',
      description: 'The user schemas supported by the SCIM provider',
    }),
    externalId: t.Optional(
      t.String({
        example: '12uhdfs0',
        title: 'Externalid',
        description: "The external ID of the user (user's scim id)",
      }),
    ),
    userName: t.String({
      title: 'Username',
      description: 'The username for the user which is their email address',
    }),
    active: t.Boolean({ title: 'Active', description: 'Whether the user is active' }),
    name: UserNameComponentSchema,
    emails: t.Array(UserEmailComponentSchema, {
      example: [{ value: 'john.smith@example.com', primary: true }],
      title: 'Emails',
      description: "The user's email addresses",
    }),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': t.Optional(
      CustomAttributesComponentSchema,
    ),
  },
  {
    title: 'ReplaceUserSCIMRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const RepositoryGitlabSchema = t.Object({
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  repository_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  gitlab_project_id: t.Integer({ maximum: 9007199254740991 }),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  project_access_token_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  expires_at: t.Optional(t.Date()),
})

export const RepositoryV3ResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The account the repo is associated with',
    }),
  ),
  project_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The project the repo is associated with',
    }),
  ),
  full_name: t.Optional(
    t.String({
      description:
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
    }),
  ),
  remote_backend: t.Optional(RemoteBackendEnumSchema),
  git_clone_strategy: t.Optional(GitCloneStrategyEnumSchema),
  deploy_key_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  repository_credentials_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  github_installation_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  github_webhook_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  private_link_endpoint_id: t.Optional(t.String()),
  git_provider_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  github_repo: t.Readonly(t.String({ readOnly: true })),
  name: t.Readonly(t.String({ readOnly: true })),
  web_url: t.Readonly(t.String({ readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  deploy_key: t.Readonly(DeployKeySchema),
  git_provider: t.Readonly(t.Unknown()),
  gitlab: t.Readonly(RepositoryGitlabSchema),
  is_private_link_enabled: t.Readonly(
    t.Boolean({
      description: 'Whether the repository is using a private link endpoint',
      default: false,
      readOnly: true,
    }),
  ),
})

export const RepositoryV3EnvelopedSchema = t.Object({
  data: RepositoryV3ResponseSchema,
  status: ResponseStatusSchema,
})

export const RepositoryV3ListEnvelopedSchema = t.Object({
  data: t.Array(RepositoryV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const RepositoryV3RequestSchema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the repo is associated with',
  }),
  project_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The project the repo is associated with',
    }),
  ),
  full_name: t.Optional(
    t.String({
      minLength: 1,
      description:
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
    }),
  ),
  remote_backend: t.Optional(RemoteBackendEnumSchema),
  git_clone_strategy: t.Optional(GitCloneStrategyEnumSchema),
  deploy_key_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  repository_credentials_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  github_installation_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  github_webhook_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  private_link_endpoint_id: t.Optional(t.String({ minLength: 1 })),
  git_provider_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SchemaTypeEnumSchema = t.Literal('semantic_layer_credentials', {
  description: '* `semantic_layer_credentials` - semantic_layer_credentials',
})

export const ServiceTokenLiteSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  uid: t.String(),
  name: t.String(),
})

export const SemanticLayerCredentialsResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The account the credentials are associated with',
    }),
  ),
  project_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The project the credentials are associated with',
    }),
  ),
  adapter_version: t.Optional(AdapterVersionEnumSchema),
  schema_type: t.Optional(SchemaTypeEnumSchema),
  name: t.Optional(
    t.String({ description: 'The user-facing name to identify these credentials.' }),
  ),
  values: t.Optional(t.Unknown()),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  service_tokens: t.Readonly(t.Array(ServiceTokenLiteSchema, { readOnly: true })),
})

export const SemanticLayerCredentialsListEnvelopedSchema = t.Object({
  data: t.Array(SemanticLayerCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const ServiceTokenResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  uid: t.Optional(t.String()),
  name: t.Optional(t.String()),
  token: t.Optional(t.String()),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  token_string: t.Readonly(t.String({ readOnly: true })),
  last_used: t.Readonly(t.Date({ readOnly: true })),
  last_identify: t.Readonly(t.Date({ readOnly: true })),
  user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  user: t.Optional(UserSchema),
  type: t.Optional(Type34eEnumSchema),
  expires_at: t.Optional(t.Date()),
  metadata_only: t.Optional(t.Boolean({ default: false })),
  webhooks_only: t.Optional(t.Boolean({ default: false })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  service_token_permissions: t.Readonly(
    t.Array(ServiceTokenPermissionSchema, { default: [], readOnly: true }),
  ),
})

export const ServiceTokenListEnvelopedSchema = t.Object({
  data: t.Array(ServiceTokenResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const ServiceTokenPermissionResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  service_token_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  all_projects: t.Optional(t.Boolean()),
  permission_set: t.Optional(PermissionSetEnumSchema),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  writable_environment_categories: t.Optional(
    t.Array(t.String(), {
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
      default: [],
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
})

export const ServiceTokenPermissionListEnvelopedSchema = t.Object({
  data: t.Array(ServiceTokenPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const SubscriptionRequestSchema = t.Object({
  id: t.Optional(t.String({ minLength: 1 })),
  name: t.String({ minLength: 1, description: 'Webhook name' }),
  description: t.Optional(t.String({ minLength: 1, description: 'Webhook description' })),
  event_types: t.Array(t.Unknown(), {
    description: 'Event types that trigger this webhook. Must not be empty.',
  }),
  job_ids: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
    }),
  ),
  client_url: t.String({ minLength: 1, description: 'Endpoint where events are sent' }),
  active: t.Boolean({ description: 'Whether or not this Webhook is currently active' }),
  http_status_code: t.Optional(
    t.String({
      minLength: 1,
      description:
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
    }),
  ),
  dispatched_at: t.Optional(
    t.String({ minLength: 1, description: 'Timestamp of when the webhook was last dispatched.' }),
  ),
  deactivate_reason: t.Optional(t.String({ minLength: 1, description: 'Reason for deactivation' })),
  account_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  account_identifier: t.Optional(t.String({ minLength: 1 })),
})

export const SubscriptionResponseEnvelopeSchema = t.Object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export const TestSubscriptionResponseDataSchema = t.Object({ event_id: t.String() })

export const TestSubscriptionResponseEnvelopeSchema = t.Object({
  data: TestSubscriptionResponseDataSchema,
  status: WebhookResponseStatusSchema,
})

export const UpdateAnalyticsCredentialBodyRequestSchema = t.Object(
  {
    config: t.Optional(
      t.Object(
        {},
        { title: 'Config', description: 'The adapter-specific configuration for the credentials' },
      ),
    ),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Read-only, ignored.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'UpdateAnalyticsCredentialBody',
    description: 'New values for analytics credentials.',
  },
)

export const UpdateEnvironmentVariableValuesBodySchema = t.Object(
  {
    name: t.String({ title: 'Name', description: 'Current name of the environment variable.' }),
    new_name: t.Optional(
      t.String({
        title: 'New Name',
        description: "New name for the environment variable. Requires 'name' to also be set.",
      }),
    ),
  },
  {
    additionalProperties: t.Union([
      t.String({
        description:
          'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
      }),
      t.Null(),
    ]),
    title: 'UpdateEnvironmentVariableValuesBody',
    description: 'A variable, keyed by its current `name`, and its new name and values.',
  },
)

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = t.Object(
  { env_vars: UpdateEnvironmentVariableValuesBodySchema },
  {
    additionalProperties: false,
    title: 'UpdateEnvironmentVariablesBulkBody',
    description: 'The environment variable to update.',
  },
)

export const UpdateIPRestrictionBodyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, title: 'Name' }),
    type: IPRestrictionTypeSchema,
    description: t.Optional(t.String({ title: 'Description' })),
    rule_set_enabled: t.Optional(t.Boolean({ title: 'Rule Set Enabled' })),
    cidrs: t.Optional(t.Array(IPRestrictionCidrBodySchema, { title: 'Cidrs', default: [] })),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Read-only, ignored.',
      }),
    ),
    ip_restriction_rule_set_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Ip Restriction Rule Set Id',
        description: 'Read-only, ignored.',
      }),
    ),
    state: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'State', description: 'Read-only, ignored.' }),
    ),
    created_by_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Created By Id',
        description: 'Read-only, ignored.',
      }),
    ),
    enabled_for_service_tokens: t.Optional(
      t.Boolean({ title: 'Enabled For Service Tokens', description: 'Read-only, ignored.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Id',
        description: 'Read-only, ignored.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'UpdateIPRestrictionBody',
    description: 'New values for an IP restriction rule and its CIDR ranges.',
  },
)

export const UpdateProfileBodyRequestSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        title: 'Key',
        description:
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
      }),
    ),
    connection_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Connection Id',
        description:
          "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
      }),
    ),
    credentials_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Credentials Id',
        description:
          'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
      }),
    ),
    extended_attributes_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Extended Attributes Id',
        description: 'The ID of the extended attributes. Set to null to unset.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Id',
        description: 'Read-only, ignored.',
      }),
    ),
    account_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Account Id',
        description: 'Read-only, ignored.',
      }),
    ),
    project_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        title: 'Project Id',
        description: 'Read-only, ignored.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'UpdateProfileBody',
    description: 'New values for a profile.',
  },
)

export const UpdateServiceTokenRequestRequestSchema = t.Object(
  { name: t.String({ title: 'Name', description: 'The name of the service token' }) },
  {
    title: 'UpdateServiceTokenRequest',
    description: 'Request body for updating a service token name.',
  },
)

export const UpdateSubscriptionResponseEnvelopeSchema = t.Object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export const UserValueComponentSchema = t.Object(
  { active: t.Boolean({ title: 'Active', description: 'The active status of the user' }) },
  {
    title: 'UserValueComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const UserOperationComponentSchema = t.Object(
  {
    op: PatchOpSchema,
    value: t.Union([UserValueComponentSchema, t.String()], {
      title: 'Value',
      description: 'The value to perform the operation on',
    }),
    path: t.Optional(
      t.String({ title: 'Path', description: 'The path to the value to perform the operation on' }),
    ),
  },
  {
    title: 'UserOperationComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const UpdateUserSCIMRequestRequestSchema = t.Object(
  {
    schemas: t.Array(t.String(), {
      title: 'Schemas',
      description: 'The user schemas supported by the SCIM provider',
    }),
    Operations: t.Array(UserOperationComponentSchema, {
      title: 'Operations',
      description: 'The operations to perform on the user',
    }),
  },
  {
    title: 'UpdateUserSCIMRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export const UserCredentialsResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  account_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The account the user credentials are associated with',
    }),
  ),
  user_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The user the user credentials are associated with',
    }),
  ),
  project_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The project the user credentials are associated with',
    }),
  ),
  credentials_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The credentials the user is associated with',
    }),
  ),
  state: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      default: 1,
    }),
  ),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  updated_at: t.Readonly(t.Date({ readOnly: true })),
  credentials: t.Readonly(PostgresCredentialsSchema),
  project: t.Readonly(ProjectSchema),
})

export const UserCredentialsEnvelopedSchema = t.Object({
  data: UserCredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export const UserCredentialsListEnvelopedSchema = t.Object({
  data: t.Array(UserCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const UserCredentialsRequestSchema = t.Object({
  account_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The account the user credentials are associated with',
  }),
  user_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The user the user credentials are associated with',
  }),
  project_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The project the user credentials are associated with',
  }),
  credentials_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The credentials the user is associated with',
  }),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
})

export const UserLicenseSchema = t.Object({
  license_type: t.String({ description: 'The type of license, e.g. `developer` or `read_only`' }),
  state: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
})

export const UserResponseSchema = t.Object({
  id: t.Readonly(t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true })),
  first_name: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  email: t.Readonly(t.String({ readOnly: true })),
  apitoken_last_used: t.Readonly(t.Date({ readOnly: true })),
  azure_active_directory_connected: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  azure_active_directory_token_retrieval_failure: t.Readonly(t.Boolean({ readOnly: true })),
  azure_active_directory_username: t.Readonly(t.String({ readOnly: true })),
  email_connected: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  email_verified: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  enterprise_connected: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  enterprise_authentication_method: t.Readonly(t.String({ readOnly: true })),
  github_connected: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  github_username: t.Readonly(t.String({ readOnly: true })),
  gitlab_connected: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  gitlab_username: t.Readonly(t.String({ readOnly: true })),
  is_active: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  is_staff: t.Readonly(t.Boolean({ default: false, readOnly: true })),
  last_login: t.Readonly(t.Date({ readOnly: true })),
  show_existing_user_email_verification: t.Readonly(t.Boolean({ readOnly: true })),
  sso_only_user: t.Readonly(t.Boolean({ readOnly: true })),
  github_token_retrieval_failure: t.Readonly(t.Boolean({ readOnly: true })),
  gitlab_token_retrieval_failure: t.Readonly(t.Boolean({ readOnly: true })),
  created_at: t.Readonly(t.Date({ readOnly: true })),
  permissions: t.Readonly(t.Array(UserLicenseSchema, { readOnly: true })),
  auth_provider_infos: t.Readonly(t.Unknown()),
  licenses: t.Readonly(t.Unknown()),
})

export const UserListEnvelopedSchema = t.Object({
  data: t.Array(UserResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = t.Literal('token', {
  title: 'AuthType',
  description: 'An enumeration.',
})
