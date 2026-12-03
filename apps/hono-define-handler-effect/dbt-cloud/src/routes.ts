import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DbtAdapterVersionSchema = Schema.Literals([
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
]).annotate({ description: 'An enumeration.' })

export type DbtAdapterVersion = Schema.Schema.Type<typeof DbtAdapterVersionSchema>

export const SnowflakeConnectionSchema = Schema.Struct({
  account: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  database: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  warehouse: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  client_session_keep_alive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  role: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  allow_sso: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  oauth_client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  oauth_client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
})

export type SnowflakeConnection = Schema.Schema.Type<typeof SnowflakeConnectionSchema>

export const PostgresConnectionSchema = Schema.Struct({
  hostname: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  dbname: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 63, {
      expected: 'a string of at most 63 characters',
    }),
  ),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThan(0),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(5432))),
  retries: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
})

export type PostgresConnection = Schema.Schema.Type<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = Schema.Struct({
  hostname: Schema.String,
  dbname: Schema.String,
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThan(0),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(5439))),
  retries: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
})

export type RedshiftConnection = Schema.Schema.Type<typeof RedshiftConnectionSchema>

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = Schema.Literals([
  'interactive',
  'batch',
]).annotate({ description: 'An enumeration.' })

export type SchemasAdaptersBigqueryV0ConnectionSchemaPriority = Schema.Schema.Type<
  typeof SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionSchema = Schema.Struct({
  project_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  timeout_seconds: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThan(0),
    Schema.isLessThanOrEqualTo(86400),
  ),
  private_key_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  private_key: Schema.String.annotate({ writeOnly: true }),
  client_email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  client_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  auth_uri: Schema.String,
  token_uri: Schema.String,
  auth_provider_x509_cert_url: Schema.String,
  client_x509_cert_url: Schema.String,
  priority: Schema.optionalKey(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  location: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  maximum_bytes_billed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  execution_project: Schema.optionalKey(Schema.String),
  impersonate_service_account: Schema.optionalKey(Schema.String),
  retries: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(60),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  job_retry_deadline_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  job_creation_timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  gcs_bucket: Schema.optionalKey(Schema.String),
  dataproc_region: Schema.optionalKey(Schema.String),
  dataproc_cluster_name: Schema.optionalKey(Schema.String),
  api_endpoint: Schema.optionalKey(Schema.String),
})

export type BigqueryConnection = Schema.Schema.Type<typeof BigqueryConnectionSchema>

export const DeploymentEnvironmentAuthTypeSchema = Schema.Literals([
  'service-account-json',
  'external-oauth-wif',
]).annotate({ description: 'An enumeration.' })

export type DeploymentEnvironmentAuthType = Schema.Schema.Type<
  typeof DeploymentEnvironmentAuthTypeSchema
>

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = Schema.Literals([
  'interactive',
  'batch',
]).annotate({ description: 'An enumeration.' })

export type SchemasAdaptersBigqueryV1ConnectionSchemaPriority = Schema.Schema.Type<
  typeof SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionV1Schema = Schema.Struct({
  deployment_env_auth_type: DeploymentEnvironmentAuthTypeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('service-account-json')),
  ),
  project_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  private_key_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  private_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  client_email: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ),
  client_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  auth_uri: Schema.optionalKey(Schema.String),
  token_uri: Schema.optionalKey(Schema.String),
  auth_provider_x509_cert_url: Schema.optionalKey(Schema.String),
  client_x509_cert_url: Schema.optionalKey(Schema.String),
  job_execution_timeout_seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(86400)),
  ),
  priority: Schema.optionalKey(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  location: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  maximum_bytes_billed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  execution_project: Schema.optionalKey(Schema.String),
  impersonate_service_account: Schema.optionalKey(Schema.String),
  retries: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  job_retry_deadline_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  job_creation_timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  gcs_bucket: Schema.optionalKey(Schema.String),
  dataproc_region: Schema.optionalKey(Schema.String),
  dataproc_cluster_name: Schema.optionalKey(Schema.String),
  api_endpoint: Schema.optionalKey(Schema.String),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use credentials.adapter_version' }),
  ),
})

export type BigqueryConnectionV1 = Schema.Schema.Type<typeof BigqueryConnectionV1Schema>

export const ClickHouseConnectionSchema = Schema.Struct({
  host: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThan(0),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(8443))),
  database: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use credentials.adapter_version' }),
  ),
})

export type ClickHouseConnection = Schema.Schema.Type<typeof ClickHouseConnectionSchema>

export const DatabricksConnectionSchema = Schema.Struct({
  host: Schema.String.check(Schema.isPattern(/.*databricks.*/)),
  http_path: Schema.String.check(Schema.isPattern(/^(\/sql\/|sql\/)/)),
  catalog: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type DatabricksConnection = Schema.Schema.Type<typeof DatabricksConnectionSchema>

export const MethodSchema = Schema.Literal('odbc').annotate({ description: 'An enumeration.' })

export type Method = Schema.Schema.Type<typeof MethodSchema>

export const DatabricksSparkConnectionSchema = Schema.Struct({
  host: Schema.String,
  method: MethodSchema.pipe(Schema.withDecodingDefault(Effect.succeed('odbc'))),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(443))),
  cluster: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  endpoint: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  driver: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('/opt/simba/spark/lib/64/libsparkodbc_sb64.so')),
  ),
  organization: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  user: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type DatabricksSparkConnection = Schema.Schema.Type<typeof DatabricksSparkConnectionSchema>

export const TrinoConnectionSchema = Schema.Struct({
  host: Schema.String,
  method: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ldap'))),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThan(0),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(443))),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type TrinoConnection = Schema.Schema.Type<typeof TrinoConnectionSchema>

export const FabricConnectionSchema = Schema.Struct({
  server: Schema.String,
  database: Schema.String,
  driver: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('ODBC Driver 18 for SQL Server')),
  ),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1433))),
  retries: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  login_timeout: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  query_timeout: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type FabricConnection = Schema.Schema.Type<typeof FabricConnectionSchema>

export const SynapseConnectionSchema = Schema.Struct({
  host: Schema.String,
  database: Schema.String,
  driver: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('ODBC Driver 18 for SQL Server')),
  ),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThan(0),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1433))),
  retries: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  login_timeout: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  query_timeout: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type SynapseConnection = Schema.Schema.Type<typeof SynapseConnectionSchema>

export const ConnectionMethodSchema = Schema.Literals(['http', 'thrift']).annotate({
  description: 'An enumeration.',
})

export type ConnectionMethod = Schema.Schema.Type<typeof ConnectionMethodSchema>

export const ApacheSparkConnectionSchema = Schema.Struct({
  host: Schema.String,
  cluster: Schema.String,
  method: ConnectionMethodSchema.pipe(Schema.withDecodingDefault(Effect.succeed('http'))),
  connect_timeout: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(10)),
  ),
  connect_retries: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  organization: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  user: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  auth: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  kerberos_service_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(443))),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type ApacheSparkConnection = Schema.Schema.Type<typeof ApacheSparkConnectionSchema>

export const AthenaConnectionSchema = Schema.Struct({
  region_name: Schema.String,
  database: Schema.String,
  work_group: Schema.optionalKey(Schema.String),
  spark_work_group: Schema.optionalKey(Schema.String),
  s3_staging_dir: Schema.String,
  s3_data_dir: Schema.optionalKey(Schema.String),
  s3_data_naming: Schema.optionalKey(Schema.String),
  s3_tmp_table_dir: Schema.optionalKey(Schema.String),
  poll_interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_boto3_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_iceberg_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type AthenaConnection = Schema.Schema.Type<typeof AthenaConnectionSchema>

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = Schema.Literal(
  'jwt_bearer',
).annotate({ description: 'An enumeration.' })

export type SchemasAdaptersSalesforceConnectionSchemaAuthType = Schema.Schema.Type<
  typeof SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema
>

export const SalesforceConnectionSchema = Schema.Struct({
  login_url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  database: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('default'))),
  data_transform_run_timeout: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(180000)),
  ),
  auth_type: SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('jwt_bearer')),
  ),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type SalesforceConnection = Schema.Schema.Type<typeof SalesforceConnectionSchema>

export const TeradataConnectionSchema = Schema.Struct({
  port: Schema.optionalKey(Schema.String),
  tmode: Schema.Literal('ANSI').pipe(Schema.withDecodingDefault(Effect.succeed('ANSI'))),
  host: Schema.String,
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  request_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
  ),
})

export type TeradataConnection = Schema.Schema.Type<typeof TeradataConnectionSchema>

export const AccountConnectionCreateBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the connection is associated with' }),
    name: Schema.String.annotate({ description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema.annotate({
      description:
        'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
    }),
    private_link_endpoint_id: Schema.optionalKey(Schema.String),
    is_ssh_tunnel_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    oauth_configuration_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    config: Schema.Union([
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
    ]).annotate({ description: 'The adapter-specific configuration for the connection' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_id',
          'name',
          'adapter_version',
          'private_link_endpoint_id',
          'is_ssh_tunnel_enabled',
          'oauth_configuration_id',
          'config',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type AccountConnectionCreateBodyRequest = Schema.Schema.Type<
  typeof AccountConnectionCreateBodyRequestSchema
>

export const AccountConnectionDetailSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the connection is associated with' }),
  name: Schema.String.annotate({ description: 'The name of the connection' }),
  adapter_version: DbtAdapterVersionSchema.annotate({
    description: 'Identifies the warehouse and version of its adapter',
  }),
  private_link_endpoint_id: Schema.optionalKey(Schema.String),
  is_ssh_tunnel_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  oauth_redirect_uri: Schema.String.annotate({
    description:
      'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
  }),
  oauth_configuration_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  is_configured_for_native_oauth: Schema.optionalKey(Schema.Boolean),
  platform_metadata_credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  analytics_credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  config: Schema.Union([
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
  ]).annotate({ description: 'The adapter-specific configuration for the connection' }),
})

export type AccountConnectionDetail = Schema.Schema.Type<typeof AccountConnectionDetailSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_success: Schema.optionalKey(Schema.Boolean),
  user_message: Schema.optionalKey(Schema.String),
  developer_message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const AccountConnectionDetailResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: AccountConnectionDetailSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AccountConnectionDetailResponse = Schema.Schema.Type<
  typeof AccountConnectionDetailResponseSchema
>

export const AccountConnectionListSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the connection is associated with' }),
  name: Schema.String.annotate({ description: 'The name of the connection' }),
  adapter_version: DbtAdapterVersionSchema.annotate({
    description: 'Identifies the warehouse and version of its adapter',
  }),
  private_link_endpoint_id: Schema.optionalKey(Schema.String),
  is_ssh_tunnel_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  oauth_configuration_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
  ),
  environment__count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of environments using this connection',
  }),
  platform_metadata_credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  analytics_credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  config: Schema.optionalKey(
    Schema.Union([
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
    ]).annotate({
      description:
        'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
    }),
  ),
})

export type AccountConnectionList = Schema.Schema.Type<typeof AccountConnectionListSchema>

export const AccountConnectionListResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: AccountConnectionListSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AccountConnectionListResponse = Schema.Schema.Type<
  typeof AccountConnectionListResponseSchema
>

export const OptionalSnowflakeConnectionSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  warehouse: Schema.optionalKey(Schema.String),
  client_session_keep_alive: Schema.optionalKey(Schema.Boolean),
  role: Schema.optionalKey(Schema.String),
  allow_sso: Schema.optionalKey(Schema.Boolean),
  oauth_client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  oauth_client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
})

export type OptionalSnowflakeConnection = Schema.Schema.Type<
  typeof OptionalSnowflakeConnectionSchema
>

export const OptionalPostgresConnectionSchema = Schema.Struct({
  hostname: Schema.optionalKey(Schema.String),
  dbname: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OptionalPostgresConnection = Schema.Schema.Type<typeof OptionalPostgresConnectionSchema>

export const OptionalRedshiftConnectionSchema = Schema.Struct({
  hostname: Schema.optionalKey(Schema.String),
  dbname: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type OptionalRedshiftConnection = Schema.Schema.Type<typeof OptionalRedshiftConnectionSchema>

export const OptionalBigqueryConnectionSchema = Schema.Struct({
  project_id: Schema.optionalKey(Schema.String),
  timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  private_key_id: Schema.optionalKey(Schema.String),
  private_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  client_email: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  auth_uri: Schema.optionalKey(Schema.String),
  token_uri: Schema.optionalKey(Schema.String),
  auth_provider_x509_cert_url: Schema.optionalKey(Schema.String),
  client_x509_cert_url: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  location: Schema.optionalKey(Schema.String),
  maximum_bytes_billed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  execution_project: Schema.optionalKey(Schema.String),
  impersonate_service_account: Schema.optionalKey(Schema.String),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  job_retry_deadline_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  job_creation_timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  gcs_bucket: Schema.optionalKey(Schema.String),
  dataproc_region: Schema.optionalKey(Schema.String),
  dataproc_cluster_name: Schema.optionalKey(Schema.String),
  api_endpoint: Schema.optionalKey(Schema.String),
})

export type OptionalBigqueryConnection = Schema.Schema.Type<typeof OptionalBigqueryConnectionSchema>

export const OptionalBigqueryConnectionV1Schema = Schema.Struct({
  deployment_env_auth_type: Schema.optionalKey(DeploymentEnvironmentAuthTypeSchema),
  project_id: Schema.optionalKey(Schema.String),
  private_key_id: Schema.optionalKey(Schema.String),
  private_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  client_email: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  auth_uri: Schema.optionalKey(Schema.String),
  token_uri: Schema.optionalKey(Schema.String),
  auth_provider_x509_cert_url: Schema.optionalKey(Schema.String),
  client_x509_cert_url: Schema.optionalKey(Schema.String),
  job_execution_timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  priority: Schema.optionalKey(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  location: Schema.optionalKey(Schema.String),
  maximum_bytes_billed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  execution_project: Schema.optionalKey(Schema.String),
  impersonate_service_account: Schema.optionalKey(Schema.String),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  job_retry_deadline_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  job_creation_timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  gcs_bucket: Schema.optionalKey(Schema.String),
  dataproc_region: Schema.optionalKey(Schema.String),
  dataproc_cluster_name: Schema.optionalKey(Schema.String),
  api_endpoint: Schema.optionalKey(Schema.String),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalBigqueryConnectionV1 = Schema.Schema.Type<
  typeof OptionalBigqueryConnectionV1Schema
>

export const OptionalClickHouseConnectionSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  database: Schema.optionalKey(Schema.String),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalClickHouseConnection = Schema.Schema.Type<
  typeof OptionalClickHouseConnectionSchema
>

export const OptionalDatabricksConnectionSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String),
  http_path: Schema.optionalKey(Schema.String),
  catalog: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalDatabricksConnection = Schema.Schema.Type<
  typeof OptionalDatabricksConnectionSchema
>

export const OptionalDatabricksSparkConnectionSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(MethodSchema),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cluster: Schema.optionalKey(Schema.String),
  endpoint: Schema.optionalKey(Schema.String),
  driver: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalDatabricksSparkConnection = Schema.Schema.Type<
  typeof OptionalDatabricksSparkConnectionSchema
>

export const OptionalTrinoConnectionSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalTrinoConnection = Schema.Schema.Type<typeof OptionalTrinoConnectionSchema>

export const OptionalFabricConnectionSchema = Schema.Struct({
  server: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  driver: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  login_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  query_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalFabricConnection = Schema.Schema.Type<typeof OptionalFabricConnectionSchema>

export const OptionalSynapseConnectionSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  driver: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  login_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  query_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalSynapseConnection = Schema.Schema.Type<typeof OptionalSynapseConnectionSchema>

export const OptionalApacheSparkConnectionSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(ConnectionMethodSchema),
  connect_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  connect_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  organization: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
  auth: Schema.optionalKey(Schema.String),
  kerberos_service_name: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalApacheSparkConnection = Schema.Schema.Type<
  typeof OptionalApacheSparkConnectionSchema
>

export const OptionalAthenaConnectionSchema = Schema.Struct({
  region_name: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  work_group: Schema.optionalKey(Schema.String),
  spark_work_group: Schema.optionalKey(Schema.String),
  s3_staging_dir: Schema.optionalKey(Schema.String),
  s3_data_dir: Schema.optionalKey(Schema.String),
  s3_data_naming: Schema.optionalKey(Schema.String),
  s3_tmp_table_dir: Schema.optionalKey(Schema.String),
  poll_interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_boto3_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_iceberg_retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalAthenaConnection = Schema.Schema.Type<typeof OptionalAthenaConnectionSchema>

export const OptionalSalesforceConnectionSchema = Schema.Struct({
  login_url: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  data_transform_run_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  auth_type: Schema.optionalKey(SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalSalesforceConnection = Schema.Schema.Type<
  typeof OptionalSalesforceConnectionSchema
>

export const OptionalTeradataConnectionSchema = Schema.Struct({
  port: Schema.optionalKey(Schema.String),
  tmode: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(Schema.String),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  request_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type OptionalTeradataConnection = Schema.Schema.Type<typeof OptionalTeradataConnectionSchema>

export const AccountConnectionUpdateBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The account the connection is associated with' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the connection' })),
    private_link_endpoint_id: Schema.optionalKey(Schema.String),
    is_ssh_tunnel_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    oauth_configuration_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    config: Schema.optionalKey(
      Schema.Union([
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
      ]).annotate({ description: 'The adapter-specific configuration for the connection' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_id',
          'name',
          'private_link_endpoint_id',
          'is_ssh_tunnel_enabled',
          'oauth_configuration_id',
          'config',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type AccountConnectionUpdateBodyRequest = Schema.Schema.Type<
  typeof AccountConnectionUpdateBodyRequestSchema
>

export const PlanEnumSchema = Schema.Literals([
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
]).annotate({
  description:
    '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
})

export type PlanEnum = Schema.Schema.Type<typeof PlanEnumSchema>

export const LockCauseEnumSchema = Schema.Literals([
  'trial_expired',
  'cancelled',
  'unpaid',
  'provisioned_team_annual',
  'other',
  'migrated',
  'workshop',
  'frozen',
]).annotate({
  description:
    '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
})

export type LockCauseEnum = Schema.Schema.Type<typeof LockCauseEnumSchema>

export const DefaultLicenseTypeEnumSchema = Schema.Literals([
  'developer',
  'read_only',
  'analyst',
  'it',
]).annotate({
  description:
    '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
})

export type DefaultLicenseTypeEnum = Schema.Schema.Type<typeof DefaultLicenseTypeEnumSchema>

export const GroupSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  assign_by_default: Schema.Boolean,
  sso_mapping_groups: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const AccountResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the account' })),
  plan: PlanEnumSchema.annotate({
    description:
      'The active plan type for the account\n\n* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
    readOnly: true,
  }),
  run_slots: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The total number of run slots the account may use', readOnly: true }),
  developer_seats: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The total number of developer seats the account may use',
      readOnly: true,
    }),
  it_seats: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'The total number of IT seats the account may use', readOnly: true }),
  explorer_seats: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The total number of explorer seats the account may use',
      readOnly: true,
    }),
  analyst_seats: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The total number of pre-purchased analyst seats for the account',
      readOnly: true,
    }),
  read_only_seats: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The total number of Read Only seats the account may use',
      readOnly: true,
    }),
  locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the account is currently locked',
    readOnly: true,
  }),
  lock_reason: Schema.String.annotate({ description: 'Why the account is locked', readOnly: true }),
  lock_cause: LockCauseEnumSchema.annotate({
    description:
      'Why the account is locked\n\n* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
    readOnly: true,
  }),
  unlocked_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  pending_cancel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the account is pending cancellation',
    readOnly: true,
  }),
  billing_email_address: Schema.String.annotate({
    description: 'The email address to send billing notifications to',
    readOnly: true,
  }),
  pod_memory_request_mebibytes: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
    .annotate({
      description: 'The amount of memory (in MiB) to request for run pods',
      readOnly: true,
    }),
  develop_pod_memory_request_mebibytes: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The amount of memory (in MiB) to request for develop pods',
      readOnly: true,
    }),
  run_duration_limit_seconds: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(86400)))
    .annotate({
      description:
        'The maximum duration that a run may is permitted to execute for before it is terminated',
      readOnly: true,
    }),
  queue_limit: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
    .annotate({
      description: 'The maximum number of runs that may be queued at once',
      readOnly: true,
    }),
  enterprise_login_slug: Schema.String.annotate({
    description: 'The enterprise login URL, if available',
    readOnly: true,
  }),
  business_critical: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Whether this account is on a Business Critical plan',
    readOnly: true,
  }),
  default_license_type: DefaultLicenseTypeEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('read_only')),
  ).annotate({
    description:
      "The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type.\n\n* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT",
  }),
  starter_repo_url: Schema.String.annotate({
    description: 'If defined, the URL used to initialize new dbt projects',
    readOnly: true,
  }),
  git_auth_level: Schema.String.annotate({ readOnly: true }),
  identifier: Schema.String.annotate({
    description: 'A globally unique (cross-cell) identifier',
    readOnly: true,
  }),
  trial_end_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  static_subdomain: Schema.String.annotate({ readOnly: true }),
  vanity_subdomain: Schema.String.annotate({ readOnly: true }),
  run_locked_until: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  docs_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '(Deprecated)' }),
  ),
  freshness_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '(Deprecated)' }),
  ),
  copilot_locked_until: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When copilot will be enabled again for the account', readOnly: true }),
  agent_credit_locked: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
    readOnly: true,
  }),
  account_migration_events: Schema.Array(Schema.Unknown).annotate({
    description: '(Deprecated)',
    readOnly: true,
  }),
  groups: Schema.Array(GroupSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'The user groups in the account', readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const CustomPaginationSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of items in the current page',
  }),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of items',
  }),
})

export type CustomPagination = Schema.Schema.Type<typeof CustomPaginationSchema>

export const ExtraSchema = Schema.Struct({
  filters: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'Filters applied to the request',
  }),
  order_by: Schema.String.annotate({ description: 'Ordering applied to the request' }),
  pagination: CustomPaginationSchema,
})

export type Extra = Schema.Schema.Type<typeof ExtraSchema>

export const ResponseStatusSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(200)))
    .annotate({ description: 'HTTP status code' }),
  is_success: Schema.Boolean.annotate({ description: 'Whether the request was successful or not' }),
  user_message: Schema.String.annotate({
    description: 'End-user friendly success or error message',
  }),
  developer_message: Schema.String.annotate({
    description: 'Developer friendly success or error message',
  }),
})

export type ResponseStatus = Schema.Schema.Type<typeof ResponseStatusSchema>

export const AccountListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(AccountResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type AccountListEnveloped = Schema.Schema.Type<typeof AccountListEnvelopedSchema>

export const UserSchema = Schema.Struct({ first_name: Schema.String, last_name: Schema.String })

export type User = Schema.Schema.Type<typeof UserSchema>

export const Type34eEnumSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description: '* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM',
})

export type Type34eEnum = Schema.Schema.Type<typeof Type34eEnumSchema>

export const PermissionSetEnumSchema = Schema.Literals([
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
]).annotate({
  description:
    '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
})

export type PermissionSetEnum = Schema.Schema.Type<typeof PermissionSetEnumSchema>

export const ServiceTokenPermissionSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  service_token_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all_projects: Schema.Boolean,
  permission_set: PermissionSetEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  writable_environment_categories: Schema.Array(Schema.String).annotate({
    description:
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  }),
})

export type ServiceTokenPermission = Schema.Schema.Type<typeof ServiceTokenPermissionSchema>

export const AccountScopedPATResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  uid: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  token_string: Schema.String.annotate({ readOnly: true }),
  last_used: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  last_identify: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  user: Schema.optionalKey(UserSchema),
  type: Schema.optionalKey(Type34eEnumSchema),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  webhooks_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  service_token_permissions: Schema.Array(ServiceTokenPermissionSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ readOnly: true }),
})

export type AccountScopedPATResponse = Schema.Schema.Type<typeof AccountScopedPATResponseSchema>

export const AccountScopedPATResponseEnvelopedSchema = Schema.Struct({
  data: AccountScopedPATResponseSchema,
  status: ResponseStatusSchema,
})

export type AccountScopedPATResponseEnveloped = Schema.Schema.Type<
  typeof AccountScopedPATResponseEnvelopedSchema
>

export const AccountScopedPATRotateRequestRequestSchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type AccountScopedPATRotateRequestRequest = Schema.Schema.Type<
  typeof AccountScopedPATRotateRequestRequestSchema
>

export const LicenseTypeSchema = Schema.Literals([
  'developer',
  'read_only',
  'analyst',
  'it',
]).annotate({ description: 'An enumeration.' })

export type LicenseType = Schema.Schema.Type<typeof LicenseTypeSchema>

export const AccountUserLicenseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  license_type: LicenseTypeSchema,
})

export type AccountUserLicense = Schema.Schema.Type<typeof AccountUserLicenseSchema>

export const AccountUserSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: Schema.String.annotate({ description: 'The email address of the user' }),
  first_name: Schema.String.annotate({ description: 'The first name of the user' }),
  last_name: Schema.String.annotate({ description: 'The last name of the user' }),
  fullname: Schema.String.annotate({ description: 'The full name of the user' }),
  email_verified: Schema.Boolean.annotate({
    description: 'Whether the user has verified their email',
  }),
  license: AccountUserLicenseSchema.annotate({
    description: 'The license assigned to the user for the account',
  }),
  is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'A boolean indicating if this user is active',
  }),
  is_staff: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  scim_managed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is managed via SCIM' }),
  ),
})

export type AccountUser = Schema.Schema.Type<typeof AccountUserSchema>

export const ConnectionTypeEnumSchema = Schema.Literals([
  'postgres',
  'redshift',
  'snowflake',
  'bigquery',
  'adapter',
]).annotate({
  description:
    '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
})

export type ConnectionTypeEnum = Schema.Schema.Type<typeof ConnectionTypeEnumSchema>

export const AdapterPrivateLinkPropertiesSchema = Schema.Struct({
  endpoint_type: ConnectionTypeEnumSchema.annotate({
    description:
      'The type of private link endpoint eligible. Typically ["adapter"]\n\n* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  }),
  hostname_field: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('host'))).annotate({
    description: 'The field in the connection schema that contains the hostname',
  }),
  strip_suffix: Schema.String.annotate({
    description:
      'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
  }),
})

export type AdapterPrivateLinkProperties = Schema.Schema.Type<
  typeof AdapterPrivateLinkPropertiesSchema
>

export const AdapterMetadataSchema = Schema.Struct({
  title: Schema.String.annotate({ description: 'Brief human-facing name for the adapter' }),
  docs_link: Schema.String.annotate({ description: 'Link to the dbt core docs for this adapter' }),
  image_link: Schema.String,
  private_link: Schema.optionalKey(
    AdapterPrivateLinkPropertiesSchema.annotate({
      description: 'Private link properties of the adapter; None means PrivateLink is unsupported',
    }),
  ),
})

export type AdapterMetadata = Schema.Schema.Type<typeof AdapterMetadataSchema>

export const FieldGroupSchema = Schema.Struct({
  name: Schema.String,
  members: Schema.Array(Schema.String),
})

export type FieldGroup = Schema.Schema.Type<typeof FieldGroupSchema>

export const SchemaSchema = Schema.Struct({
  field_order: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The field order for display in the UI' }),
  ),
  field_groups: Schema.optionalKey(
    Schema.Array(FieldGroupSchema).annotate({
      description: 'Specification of how certain fields should be grouped',
    }),
  ),
})

export type SchemaType = Schema.Schema.Type<typeof SchemaSchema>

export const AdapterSchema = Schema.Struct({
  metadata: AdapterMetadataSchema.annotate({
    description: 'High level information about the adapter',
  }),
  connection: Schema.optionalKey(
    SchemaSchema.annotate({ description: 'The set of connection-level fields for this adapter' }),
  ),
  credential: Schema.optionalKey(
    SchemaSchema.annotate({ description: 'The set of credential-level fields for this adapter' }),
  ),
  platform_metadata_credentials: Schema.optionalKey(
    SchemaSchema.annotate({
      description: 'The set of platform metadata credential-level fields for this adapter',
    }),
  ),
  analytics_credentials: Schema.optionalKey(
    SchemaSchema.annotate({
      description: 'The set of analytics credentials fields for this adapter',
    }),
  ),
  semantic_layer_credentials: Schema.optionalKey(
    SchemaSchema.annotate({
      description: 'The set of semantic layer credential-level fields for this adapter',
    }),
  ),
  cost_insights_config: Schema.optionalKey(
    SchemaSchema.annotate({
      description: 'The set of cost insights configuration fields for this adapter',
    }),
  ),
})

export type Adapter = Schema.Schema.Type<typeof AdapterSchema>

export const AdapterConfigSchemaSchema = Schema.Struct({})

export type AdapterConfigSchema = Schema.Schema.Type<typeof AdapterConfigSchemaSchema>

export const AdapterSchemaResponseSchema = Schema.Struct({
  adapter: Schema.optionalKey(AdapterSchema),
})

export type AdapterSchemaResponse = Schema.Schema.Type<typeof AdapterSchemaResponseSchema>

export const AdapterSchemaResponseEnvelopedSchema = Schema.Struct({
  data: AdapterSchemaResponseSchema,
  status: ResponseStatusSchema,
})

export type AdapterSchemaResponseEnveloped = Schema.Schema.Type<
  typeof AdapterSchemaResponseEnvelopedSchema
>

export const AdapterVersionEnumSchema = Schema.Literals([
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
]).annotate({
  description:
    '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
})

export type AdapterVersionEnum = Schema.Schema.Type<typeof AdapterVersionEnumSchema>

export const All597EnumSchema = Schema.Literal(false)

export type All597Enum = Schema.Schema.Type<typeof All597EnumSchema>

export const All61dEnumSchema = Schema.Literal(true)

export type All61dEnum = Schema.Schema.Type<typeof All61dEnumSchema>

export const SelectionEnumSchema = Schema.Literal('all')

export type SelectionEnum = Schema.Schema.Type<typeof SelectionEnumSchema>

export const StatusEnumSchema = Schema.Literals(['complete', 'partial'])

export type StatusEnum = Schema.Schema.Type<typeof StatusEnumSchema>

export const StopReasonEnumSchema = Schema.Literal('request_limit')

export type StopReasonEnum = Schema.Schema.Type<typeof StopReasonEnumSchema>

export const AllEnvironmentOverridesResourceSchema = Schema.Struct({
  selection: SelectionEnumSchema,
  status: StatusEnumSchema,
  processed_environment_count: Schema.Number.check(Schema.isInt()),
  changed_environment_count: Schema.Number.check(Schema.isInt()),
  unchanged_environment_count: Schema.Number.check(Schema.isInt()),
  skipped_environment_count: Schema.Number.check(Schema.isInt()),
  remaining_environment_count: Schema.Number.check(Schema.isInt()).annotate({
    description: "Matching environments still after this request's slice when it committed.",
  }),
  stop_reason: Schema.NullOr(StopReasonEnumSchema).annotate({
    description: 'request_limit when more environments remain; null when complete.',
  }),
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description: 'Resume with the identical all-mode selection and action.',
  }),
})

export type AllEnvironmentOverridesResource = Schema.Schema.Type<
  typeof AllEnvironmentOverridesResourceSchema
>

export const AnalyticsCredentialsDeleteSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The id of the deleted credentials' }),
})

export type AnalyticsCredentialsDelete = Schema.Schema.Type<typeof AnalyticsCredentialsDeleteSchema>

export const AnalyticsCredentialsDeleteResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: AnalyticsCredentialsDeleteSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AnalyticsCredentialsDeleteResponse = Schema.Schema.Type<
  typeof AnalyticsCredentialsDeleteResponseSchema
>

export const AnalyticsCredentialsDetailSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID for the credential' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the associated account' }),
  connection_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The Connection ID' }),
  adapter_version: Schema.String.annotate({ description: 'The adapter version' }),
  config: AdapterConfigSchemaSchema.annotate({
    description: 'The adapter-specific configuration for the credentials',
  }),
})

export type AnalyticsCredentialsDetail = Schema.Schema.Type<typeof AnalyticsCredentialsDetailSchema>

export const AnalyticsCredentialsDetailResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: AnalyticsCredentialsDetailSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AnalyticsCredentialsDetailResponse = Schema.Schema.Type<
  typeof AnalyticsCredentialsDetailResponseSchema
>

export const AnalyticsCredentialsListSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID for the credential' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the associated account' }),
  connection_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The Connection ID' }),
  adapter_version: Schema.String.annotate({ description: 'The adapter version' }),
})

export type AnalyticsCredentialsList = Schema.Schema.Type<typeof AnalyticsCredentialsListSchema>

export const V3RequestParamsSchema = Schema.Struct({}).annotate({
  description:
    'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
})

export type V3RequestParams = Schema.Schema.Type<typeof V3RequestParamsSchema>

export const V3ResponsePaginationSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()),
  total_count: Schema.Number.check(Schema.isInt()),
})

export type V3ResponsePagination = Schema.Schema.Type<typeof V3ResponsePaginationSchema>

export const V3ResponseExtraDataSchema = Schema.Struct({
  filters: Schema.optionalKey(V3RequestParamsSchema),
  order_by: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
  pagination: V3ResponsePaginationSchema,
})

export type V3ResponseExtraData = Schema.Schema.Type<typeof V3ResponseExtraDataSchema>

export const AnalyticsCredentialsListResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(AnalyticsCredentialsListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AnalyticsCredentialsListResponse = Schema.Schema.Type<
  typeof AnalyticsCredentialsListResponseSchema
>

export const AssignGroupsRequestRequestSchema = Schema.Struct({
  user_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  desired_group_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  add_group_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  remove_group_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type AssignGroupsRequestRequest = Schema.Schema.Type<typeof AssignGroupsRequestRequestSchema>

export const AuditLogBulkExportDownloadResponseSchema = Schema.Struct({
  download_url: Schema.optionalKey(Schema.String),
})

export type AuditLogBulkExportDownloadResponse = Schema.Schema.Type<
  typeof AuditLogBulkExportDownloadResponseSchema
>

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = Schema.Struct({
  data: AuditLogBulkExportDownloadResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportDownloadResponseEnveloped = Schema.Schema.Type<
  typeof AuditLogBulkExportDownloadResponseEnvelopedSchema
>

export const AuditLogBulkExportStatusResponseSchema = Schema.Struct({
  is_running: Schema.optionalKey(Schema.Boolean),
})

export type AuditLogBulkExportStatusResponse = Schema.Schema.Type<
  typeof AuditLogBulkExportStatusResponseSchema
>

export const AuditLogBulkExportStatusResponseEnvelopedSchema = Schema.Struct({
  data: AuditLogBulkExportStatusResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportStatusResponseEnveloped = Schema.Schema.Type<
  typeof AuditLogBulkExportStatusResponseEnvelopedSchema
>

export const AuditLogStartBulkExportResponseSchema = Schema.Struct({
  job_id: Schema.optionalKey(Schema.String),
})

export type AuditLogStartBulkExportResponse = Schema.Schema.Type<
  typeof AuditLogStartBulkExportResponseSchema
>

export const AuditLogStartBulkExportResponseEnvelopedSchema = Schema.Struct({
  data: AuditLogStartBulkExportResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogStartBulkExportResponseEnveloped = Schema.Schema.Type<
  typeof AuditLogStartBulkExportResponseEnvelopedSchema
>

export const AvailabilityEnumSchema = Schema.Literals(['available', 'empty', 'unavailable'])

export type AvailabilityEnum = Schema.Schema.Type<typeof AvailabilityEnumSchema>

export const BaseConnectionV3Schema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the connection is associated with' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The project the connection is associated with' }),
  name: Schema.String.annotate({ description: 'The name of the connection' }),
  type: ConnectionTypeEnumSchema,
  adapter_version: Schema.optionalKey(AdapterVersionEnumSchema),
  created_by_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  private_link_endpoint_id: Schema.optionalKey(Schema.String),
  oauth_configuration_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
  ),
})

export type BaseConnectionV3 = Schema.Schema.Type<typeof BaseConnectionV3Schema>

export const BaseConnectionV3ResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the connection is associated with' }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The project the connection is associated with' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the connection' })),
  type: Schema.optionalKey(ConnectionTypeEnumSchema),
  adapter_version: Schema.optionalKey(AdapterVersionEnumSchema),
  created_by_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  private_link_endpoint_id: Schema.optionalKey(Schema.String),
  oauth_redirect_uri: Schema.String.annotate({
    description:
      'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
    readOnly: true,
  }),
  oauth_configuration_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type BaseConnectionV3Response = Schema.Schema.Type<typeof BaseConnectionV3ResponseSchema>

export const BaseConnectionV3EnvelopedSchema = Schema.Struct({
  data: BaseConnectionV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3Enveloped = Schema.Schema.Type<typeof BaseConnectionV3EnvelopedSchema>

export const BaseConnectionV3ListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(BaseConnectionV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3ListEnveloped = Schema.Schema.Type<
  typeof BaseConnectionV3ListEnvelopedSchema
>

export const BaseConnectionV3RequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the connection is associated with' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The project the connection is associated with' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the connection' }),
  type: ConnectionTypeEnumSchema,
  adapter_version: Schema.optionalKey(AdapterVersionEnumSchema),
  created_by_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  private_link_endpoint_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  oauth_configuration_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
  ),
})

export type BaseConnectionV3Request = Schema.Schema.Type<typeof BaseConnectionV3RequestSchema>

export const BasisEnumSchema = Schema.Literal('effective')

export type BasisEnum = Schema.Schema.Type<typeof BasisEnumSchema>

export const BigqueryCredentialsSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  schema: Schema.String,
  target_name: Schema.String,
  _refresh_token: Schema.optionalKey(Schema.String),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type BigqueryCredentials = Schema.Schema.Type<typeof BigqueryCredentialsSchema>

export const BigqueryCredentialsRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  schema: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  target_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  _refresh_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type BigqueryCredentialsRequest = Schema.Schema.Type<typeof BigqueryCredentialsRequestSchema>

export const BlockedReasonEnumSchema = Schema.Literals([
  'not_legacy',
  'no_develop_access',
  'unavailable',
])

export type BlockedReasonEnum = Schema.Schema.Type<typeof BlockedReasonEnumSchema>

export const BulkPutErrorResponseSchema = Schema.Struct({
  reason: Schema.optionalKey(Schema.String),
})

export type BulkPutErrorResponse = Schema.Schema.Type<typeof BulkPutErrorResponseSchema>

export const BulkPutErrorResponseEnvelopedSchema = Schema.Struct({
  data: BulkPutErrorResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutErrorResponseEnveloped = Schema.Schema.Type<
  typeof BulkPutErrorResponseEnvelopedSchema
>

export const BulkPutSuccessResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  new_var_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  deleted_var_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  failures: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Map of environment name to failure reason.' }),
  ),
})

export type BulkPutSuccessResponse = Schema.Schema.Type<typeof BulkPutSuccessResponseSchema>

export const BulkPutSuccessResponseEnvelopedSchema = Schema.Struct({
  data: BulkPutSuccessResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutSuccessResponseEnveloped = Schema.Schema.Type<
  typeof BulkPutSuccessResponseEnvelopedSchema
>

export const CohortEnumSchema = Schema.Literal('baseline_legacy')

export type CohortEnum = Schema.Schema.Type<typeof CohortEnumSchema>

export const ComplianceCountsResourceSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()),
  compliant: Schema.Number.check(Schema.isInt()),
  non_compliant: Schema.Number.check(Schema.isInt()),
})

export type ComplianceCountsResource = Schema.Schema.Type<typeof ComplianceCountsResourceSchema>

export const ScopeEnumSchema = Schema.Literals(['account', 'project'])

export type ScopeEnum = Schema.Schema.Type<typeof ScopeEnumSchema>

export const ComplianceSummaryResourceSchema = Schema.Struct({
  basis: BasisEnumSchema.annotate({
    description: 'Compliance uses effective execution versions after overrides.',
  }),
  scope: ScopeEnumSchema.annotate({
    description: 'Scope of readable resources included in these counts.',
  }),
  projects: ComplianceCountsResourceSchema,
  environments: ComplianceCountsResourceSchema,
  jobs: ComplianceCountsResourceSchema,
})

export type ComplianceSummaryResource = Schema.Schema.Type<typeof ComplianceSummaryResourceSchema>

export const ServiceTokenTypeSchema = Schema.Literals([1, 2, 3, 4]).annotate({
  description: 'An enumeration.',
})

export type ServiceTokenType = Schema.Schema.Type<typeof ServiceTokenTypeSchema>

export const CreateAccountScopedPATSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the service token is associated with' }),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: Schema.optionalKey(ServiceTokenTypeSchema),
  uid: Schema.String.annotate({ description: 'The unique identifier for the service token' }),
  name: Schema.String.annotate({ description: 'The name of the service token' }),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  token: Schema.optionalKey(Schema.String.annotate({ description: 'The hashed token secret' })),
  token_string: Schema.String.annotate({
    description: 'The full token string used to authenticate clients',
  }),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the token stops authenticating. Null means it never expires.',
    }),
  ),
  last_used: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Deprecated.' }),
  ),
  last_identify: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Deprecated.' }),
  ),
  user: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Deprecated.' })),
  service_token_permissions: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'Deprecated.' }),
  ),
  semantic_layer_credentials: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'Deprecated.' }),
  ),
  metadata_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Deprecated.',
  }),
  webhooks_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Deprecated.',
  }),
})

export type CreateAccountScopedPAT = Schema.Schema.Type<typeof CreateAccountScopedPATSchema>

export const CreateAccountScopedPATBodyTypeEnumSchema = Schema.Literals([1, 2])

export type CreateAccountScopedPATBodyTypeEnum = Schema.Schema.Type<
  typeof CreateAccountScopedPATBodyTypeEnumSchema
>

export const CreateAccountScopedPATBodyRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  type: Schema.optionalKey(CreateAccountScopedPATBodyTypeEnumSchema),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
    }),
  ),
}).annotate({ description: 'Request body for creating an account-scoped personal access token.' })

export type CreateAccountScopedPATBodyRequest = Schema.Schema.Type<
  typeof CreateAccountScopedPATBodyRequestSchema
>

export const CreateAnalyticsCredentialBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    connection_id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The Connection ID' }),
    config: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The adapter-specific configuration for the credentials',
      }),
    ),
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['connection_id', 'config', 'account_id'].includes(key)),
    ),
  )
  .annotate({ description: 'Analytics credentials for a connection.' })

export type CreateAnalyticsCredentialBodyRequest = Schema.Schema.Type<
  typeof CreateAnalyticsCredentialBodyRequestSchema
>

export const CreateEnvironmentVariableValuesBodySchema = Schema.StructWithRest(
  Schema.Struct({
    new_name: Schema.String.annotate({ description: 'Name of the variable to create.' }),
    project: Schema.optionalKey(
      Schema.String.annotate({ description: 'The project-wide default value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['new_name', 'project'].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
              }),
            ),
          )(value),
      ),
    ),
  )
  .annotate({
    description: 'A new variable, keyed by `new_name`, and its value per environment name.',
  })

export type CreateEnvironmentVariableValuesBody = Schema.Schema.Type<
  typeof CreateEnvironmentVariableValuesBodySchema
>

export const CreateEnvironmentVariablesBulkBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    env_var: Schema.Union([
      Schema.Array(CreateEnvironmentVariableValuesBodySchema),
      CreateEnvironmentVariableValuesBodySchema,
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['env_var'].includes(key))))
  .annotate({ description: 'One variable, or a list of variables, to create.' })

export type CreateEnvironmentVariablesBulkBodyRequest = Schema.Schema.Type<
  typeof CreateEnvironmentVariablesBulkBodyRequestSchema
>

export const CreateGroupBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String,
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Defaults to the account in the path.' }),
    ),
    state: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({ description: '1 is active, 2 deletes the group.' }),
    assign_by_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    sso_mapping_groups: Schema.optionalKey(Schema.Array(Schema.String)),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Read-only, ignored.' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Read-only, ignored.' }),
    ),
    group_permissions: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({ description: 'Read-only, ignored.' }),
    ),
    member_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Read-only, ignored.' }),
    ),
    scim_managed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'account_id',
          'state',
          'assign_by_default',
          'sso_mapping_groups',
          'id',
          'created_at',
          'updated_at',
          'group_permissions',
          'member_count',
          'scim_managed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A permission group.' })

export type CreateGroupBodyRequest = Schema.Schema.Type<typeof CreateGroupBodyRequestSchema>

export const IPRestrictionTypeSchema = Schema.Literals([1, 2]).annotate({
  description: 'An enumeration.',
})

export type IPRestrictionType = Schema.Schema.Type<typeof IPRestrictionTypeSchema>

export const IPRestrictionCidrBodySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    cidr: Schema.String,
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    state: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '1 keeps the range, 2 deletes it.',
      }),
    ),
    ip_restriction_rule_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    cidr_ipv6: Schema.optionalKey(Schema.String.annotate({ description: 'Read-only, ignored.' })),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Read-only, ignored.' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'cidr',
          'enabled',
          'state',
          'ip_restriction_rule_id',
          'cidr_ipv6',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
  })

export type IPRestrictionCidrBody = Schema.Schema.Type<typeof IPRestrictionCidrBodySchema>

export const CreateIPRestrictionBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    type: IPRestrictionTypeSchema.annotate({ description: '1 allows the ranges, 2 denies them.' }),
    description: Schema.optionalKey(Schema.String),
    rule_set_enabled: Schema.optionalKey(Schema.Boolean),
    cidrs: Schema.Array(IPRestrictionCidrBodySchema).pipe(
      Schema.withDecodingDefault(Effect.succeed([])),
    ),
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    ip_restriction_rule_set_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    state: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Read-only, ignored.' }),
    ),
    created_by_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    enabled_for_service_tokens: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'description',
          'rule_set_enabled',
          'cidrs',
          'account_id',
          'ip_restriction_rule_set_id',
          'state',
          'created_by_id',
          'enabled_for_service_tokens',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An IP restriction rule and its CIDR ranges.' })

export type CreateIPRestrictionBodyRequest = Schema.Schema.Type<
  typeof CreateIPRestrictionBodyRequestSchema
>

export const CreateManagedRepositoryRequestRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type CreateManagedRepositoryRequestRequest = Schema.Schema.Type<
  typeof CreateManagedRepositoryRequestRequestSchema
>

export const GroupMemberComponentSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'The ID of the member' }),
  display: Schema.String.annotate({ description: 'The display name of the member' }),
})

export type GroupMemberComponent = Schema.Schema.Type<typeof GroupMemberComponentSchema>

export const CreateOrReplaceGroupSCIMRequestRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({ description: 'The SCIM schema of the request' }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external ID of the group',
      jsonSchemaExamples: ['12uhdfs0'],
    }),
  ),
  displayName: Schema.String.annotate({ description: 'The display name of the group' }),
  members: Schema.optionalKey(
    Schema.Array(GroupMemberComponentSchema).annotate({ description: 'The members of the group' }),
  ),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type CreateOrReplaceGroupSCIMRequestRequest = Schema.Schema.Type<
  typeof CreateOrReplaceGroupSCIMRequestRequestSchema
>

export const CreateProfileBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String.annotate({
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
    connection_id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the connection' }),
    credentials_id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the credentials' }),
    extended_attributes_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the extended attributes' }),
    ),
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    project_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'key',
          'connection_id',
          'credentials_id',
          'extended_attributes_id',
          'account_id',
          'project_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A profile: a connection, credentials and optional extended attributes.',
  })

export type CreateProfileBodyRequest = Schema.Schema.Type<typeof CreateProfileBodyRequestSchema>

export const CreateSCIMConfigurationRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean,
    manual_updates_allowed: Schema.Boolean,
    scim_controlled_license_type: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['enabled', 'manual_updates_allowed', 'scim_controlled_license_type'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateSCIMConfigurationRequestRequest = Schema.Schema.Type<
  typeof CreateSCIMConfigurationRequestRequestSchema
>

export const CreateSCIMTokenSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  token_string: Schema.String,
})

export type CreateSCIMToken = Schema.Schema.Type<typeof CreateSCIMTokenSchema>

export const CreateSCIMTokenRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateSCIMTokenRequestRequest = Schema.Schema.Type<
  typeof CreateSCIMTokenRequestRequestSchema
>

export const PredefinedPermissionSetSchema = Schema.Literals([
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
]).annotate({ description: 'An enumeration.' })

export type PredefinedPermissionSet = Schema.Schema.Type<typeof PredefinedPermissionSetSchema>

export const ServiceTokenPermissionGrantSchema = Schema.Struct({
  permission_set: PredefinedPermissionSetSchema,
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
      }),
  ),
  writable_environment_categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
  ),
})

export type ServiceTokenPermissionGrant = Schema.Schema.Type<
  typeof ServiceTokenPermissionGrantSchema
>

export const CreateServiceTokenSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the service token is associated with' }),
  uid: Schema.String.annotate({ description: 'The unique identifier for the service token' }),
  name: Schema.String.annotate({ description: 'The name of the service token' }),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  permission_grants: Schema.optionalKey(
    Schema.Array(ServiceTokenPermissionGrantSchema).annotate({
      description: 'The permissions to be assigned to the service token',
    }),
  ),
  last_used: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the service token was last used' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the token stops authenticating. Null means it never expires.',
    }),
  ),
  semantic_layer_credentials: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  metadata_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Deprecated. Use the metadata_only permission set instead.',
  }),
  webhooks_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  service_principal_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The service principal the token acts as, if any.' }),
  ),
  is_expired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  token: Schema.optionalKey(Schema.String.annotate({ description: 'The hashed token secret' })),
  token_string: Schema.String.annotate({
    description: 'The full token string used to authenticate clients',
  }),
  last_identify: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  user: Schema.optionalKey(Schema.Struct({})),
  type: Schema.optionalKey(ServiceTokenTypeSchema),
  service_token_permissions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
})

export type CreateServiceToken = Schema.Schema.Type<typeof CreateServiceTokenSchema>

export const CreateServiceTokenRequestRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the service token' }),
  permission_grants: Schema.optionalKey(
    Schema.Array(ServiceTokenPermissionGrantSchema).annotate({
      description: 'Permissions to assign to the service token',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
    }),
  ),
  service_principal_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
      }),
  ),
  metadata_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Deprecated. Use the metadata_only permission set instead.',
  }),
  webhooks_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type CreateServiceTokenRequestRequest = Schema.Schema.Type<
  typeof CreateServiceTokenRequestRequestSchema
>

export const SubscriptionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.String.annotate({ description: 'Webhook name' }),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Webhook description' })),
  event_types: Schema.Array(Schema.Unknown).annotate({
    description: 'Event types that trigger this webhook. Must not be empty.',
  }),
  job_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
    }),
  ),
  client_url: Schema.String.annotate({ description: 'Endpoint where events are sent' }),
  active: Schema.Boolean.annotate({
    description: 'Whether or not this Webhook is currently active',
  }),
  http_status_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
    }),
  ),
  dispatched_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of when the webhook was last dispatched.' }),
  ),
  deactivate_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for deactivation' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  account_identifier: Schema.optionalKey(Schema.String),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const WebhookResponseStatusSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()),
})

export type WebhookResponseStatus = Schema.Schema.Type<typeof WebhookResponseStatusSchema>

export const CreateSubscriptionResponseEnvelopeSchema = Schema.Struct({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type CreateSubscriptionResponseEnvelope = Schema.Schema.Type<
  typeof CreateSubscriptionResponseEnvelopeSchema
>

export const UserNameComponentSchema = Schema.Struct({
  givenName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'The given name of the user',
  }),
  familyName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'The family name of the user',
  }),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type UserNameComponent = Schema.Schema.Type<typeof UserNameComponentSchema>

export const UserEmailComponentSchema = Schema.Struct({
  value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'The email address of the user',
  }),
  primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the email address is the primary email address of the user',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('work'))).annotate({
    description: 'The type of the email address',
  }),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type UserEmailComponent = Schema.Schema.Type<typeof UserEmailComponentSchema>

export const CustomAttributesComponentSchema = Schema.Struct({
  licenseType: LicenseTypeSchema.annotate({
    description: 'The license type of the user',
    jsonSchemaExamples: ['developer'],
  }),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type CustomAttributesComponent = Schema.Schema.Type<typeof CustomAttributesComponentSchema>

export const CreateUserSCIMRequestRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'The user schemas supported by the SCIM provider',
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The external ID of the user (user's scim id)",
      jsonSchemaExamples: ['12uhdfs0'],
    }),
  ),
  userName: Schema.String.annotate({
    description: 'The username for the user which is their email address',
  }),
  active: Schema.Boolean.annotate({ description: 'Whether the user is active' }),
  name: UserNameComponentSchema.annotate({
    description: "The user's name components",
    jsonSchemaExamples: [{ givenName: 'John', familyName: 'Smith' }],
  }),
  emails: Schema.Array(UserEmailComponentSchema).annotate({
    description: "The user's email addresses",
    jsonSchemaExamples: [[{ value: 'john.smith@example.com', primary: true }]],
  }),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': Schema.optionalKey(
    CustomAttributesComponentSchema.annotate({
      description:
        "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
      jsonSchemaExamples: [{ licenseType: 'developer' }],
    }),
  ),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type CreateUserSCIMRequestRequest = Schema.Schema.Type<
  typeof CreateUserSCIMRequestRequestSchema
>

export const PostgresCredentialsRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  default_schema: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  target_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ writeOnly: true }),
  ),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type PostgresCredentialsRequest = Schema.Schema.Type<typeof PostgresCredentialsRequestSchema>

export const RedshiftCredentialsAuthTypeEnumSchema = Schema.Literals([
  'password',
  'external_oauth',
]).annotate({ description: '* `password` - PASSWORD\n* `external_oauth` - OAUTH' })

export type RedshiftCredentialsAuthTypeEnum = Schema.Schema.Type<
  typeof RedshiftCredentialsAuthTypeEnumSchema
>

export const RedshiftCredentialsRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  default_schema: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  target_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ writeOnly: true }),
  ),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type RedshiftCredentialsRequest = Schema.Schema.Type<typeof RedshiftCredentialsRequestSchema>

export const SnowflakeCredentialsAuthTypeEnumSchema = Schema.Literals([
  'password',
  'keypair',
  'sso',
  'external_oauth',
]).annotate({
  description:
    '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
})

export type SnowflakeCredentialsAuthTypeEnum = Schema.Schema.Type<
  typeof SnowflakeCredentialsAuthTypeEnumSchema
>

export const SnowflakeCredentialsRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  target_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  database: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  warehouse: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  _refresh_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ writeOnly: true }),
  ),
  private_key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ writeOnly: true }),
  ),
  private_key_passphrase: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ writeOnly: true }),
  ),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type SnowflakeCredentialsRequest = Schema.Schema.Type<
  typeof SnowflakeCredentialsRequestSchema
>

export const EncryptedJSONValueRequestSchema = Schema.Struct({
  _ciphertext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NOT_SET'))),
})

export type EncryptedJSONValueRequest = Schema.Schema.Type<typeof EncryptedJSONValueRequestSchema>

export const DbtAdapterCredentialsRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  credential_details: Schema.optionalKey(
    EncryptedJSONValueRequestSchema.annotate({ writeOnly: true }),
  ),
  target_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type DbtAdapterCredentialsRequest = Schema.Schema.Type<
  typeof DbtAdapterCredentialsRequestSchema
>

export const CredentialsRequestRequestSchema = Schema.Union([
  (() => {
    const M0 = PostgresCredentialsRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('postgres') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RedshiftCredentialsRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('redshift') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SnowflakeCredentialsRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('snowflake') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = BigqueryCredentialsRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('bigquery') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DbtAdapterCredentialsRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('adapter') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type CredentialsRequestRequest = Schema.Schema.Type<typeof CredentialsRequestRequestSchema>

export const PostgresCredentialsSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  username: Schema.String,
  default_schema: Schema.String,
  target_name: Schema.String,
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type PostgresCredentials = Schema.Schema.Type<typeof PostgresCredentialsSchema>

export const RedshiftCredentialsSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  default_schema: Schema.String,
  target_name: Schema.String,
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type RedshiftCredentials = Schema.Schema.Type<typeof RedshiftCredentialsSchema>

export const SnowflakeCredentialsSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: Schema.String,
  user: Schema.optionalKey(Schema.String),
  target_name: Schema.String,
  role: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  warehouse: Schema.optionalKey(Schema.String),
  _refresh_token: Schema.optionalKey(Schema.String),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type SnowflakeCredentials = Schema.Schema.Type<typeof SnowflakeCredentialsSchema>

export const DbtAdapterCredentialsSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: ConnectionTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  threads: Schema.Number.check(Schema.isInt()),
  adapter_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  target_name: Schema.String,
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
    }),
  ),
})

export type DbtAdapterCredentials = Schema.Schema.Type<typeof DbtAdapterCredentialsSchema>

export const CredentialsResponseSchema = Schema.Union([
  (() => {
    const M0 = PostgresCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('postgres') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RedshiftCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('redshift') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SnowflakeCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('snowflake') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = BigqueryCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('bigquery') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DbtAdapterCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('adapter') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type CredentialsResponse = Schema.Schema.Type<typeof CredentialsResponseSchema>

export const CredentialsResponseEnvelopedSchema = Schema.Struct({
  data: CredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseEnveloped = Schema.Schema.Type<
  typeof CredentialsResponseEnvelopedSchema
>

export const CredentialsResponseListSchema = Schema.Union([
  (() => {
    const M0 = PostgresCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('postgres') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RedshiftCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('redshift') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SnowflakeCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('snowflake') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = BigqueryCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('bigquery') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DbtAdapterCredentialsSchema
    const M1 = Schema.Struct({ type: Schema.Literal('adapter') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type CredentialsResponseList = Schema.Schema.Type<typeof CredentialsResponseListSchema>

export const CredentialsResponseListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(CredentialsResponseListSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseListEnveloped = Schema.Schema.Type<
  typeof CredentialsResponseListEnvelopedSchema
>

export const ResponseDataSchema = Schema.Struct({
  message: Schema.String,
  new_var_ids: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  failures: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'This field will detail specific failures within a single environment variable you are attempting to create.',
    }),
  ),
})

export type ResponseData = Schema.Schema.Type<typeof ResponseDataSchema>

export const CustomEnvironmentVariableBulkResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String),
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  key_name: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(ResponseDataSchema),
})

export type CustomEnvironmentVariableBulkResponse = Schema.Schema.Type<
  typeof CustomEnvironmentVariableBulkResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String),
  status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  key_name: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
})

export type CustomEnvironmentVariableBulkResponseFailResponse = Schema.Schema.Type<
  typeof CustomEnvironmentVariableBulkResponseFailResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(CustomEnvironmentVariableBulkResponseFailResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseFailListEnveloped = Schema.Schema.Type<
  typeof CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema
>

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(CustomEnvironmentVariableBulkResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseListEnveloped = Schema.Schema.Type<
  typeof CustomEnvironmentVariableBulkResponseListEnvelopedSchema
>

export const CustomEnvironmentVariableTypeEnumSchema = Schema.Literals([
  'project',
  'environment',
  'job',
  'user',
]).annotate({
  description:
    '* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user',
})

export type CustomEnvironmentVariableTypeEnum = Schema.Schema.Type<
  typeof CustomEnvironmentVariableTypeEnumSchema
>

export const Type76eEnumSchema = Schema.Literals(['development', 'deployment']).annotate({
  description: '* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT',
})

export type Type76eEnum = Schema.Schema.Type<typeof Type76eEnumSchema>

export const DeploymentTypeEnumSchema = Schema.Literals(['production', 'staging']).annotate({
  description: '* `production` - production\n* `staging` - staging',
})

export type DeploymentTypeEnum = Schema.Schema.Type<typeof DeploymentTypeEnumSchema>

export const EnvironmentV3Schema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the environment is associated with' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The project the environment is associated with' }),
  credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      }),
  ),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      }),
  ),
  extended_attributes_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.String.annotate({ description: 'The name of the environment' }),
  dbt_version: Schema.String.annotate({
    description: 'The default dbt Version to use for this environment',
  }),
  type: Type76eEnumSchema,
  use_custom_branch: Schema.Boolean,
  custom_branch: Schema.optionalKey(Schema.String),
  supports_docs: Schema.Boolean,
  deployment_type: Schema.optionalKey(DeploymentTypeEnumSchema),
  enable_model_query_history: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  enable_dbt_state: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  enable_dbt_state_model_lock: Schema.Boolean,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  primary_profile_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The id of the primary profile for this environment' }),
  ),
})

export type EnvironmentV3 = Schema.Schema.Type<typeof EnvironmentV3Schema>

export const CustomEnvironmentVariableResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(CustomEnvironmentVariableTypeEnumSchema),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  environment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  job_definition_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  display_value: Schema.optionalKey(Schema.String),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  environment: EnvironmentV3Schema.annotate({ readOnly: true }),
})

export type CustomEnvironmentVariableResponse = Schema.Schema.Type<
  typeof CustomEnvironmentVariableResponseSchema
>

export const CustomEnvironmentVariableEnvelopedSchema = Schema.Struct({
  data: CustomEnvironmentVariableResponseSchema,
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableEnveloped = Schema.Schema.Type<
  typeof CustomEnvironmentVariableEnvelopedSchema
>

export const CustomEnvironmentVariableRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  type: CustomEnvironmentVariableTypeEnumSchema,
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  environment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  job_definition_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  raw_value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ writeOnly: true }),
  ),
  display_value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
})

export type CustomEnvironmentVariableRequest = Schema.Schema.Type<
  typeof CustomEnvironmentVariableRequestSchema
>

export const DbtAdapterResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  adapter_version: Schema.optionalKey(AdapterVersionEnumSchema),
  metadata_json: Schema.optionalKey(Schema.Unknown),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type DbtAdapterResponse = Schema.Schema.Type<typeof DbtAdapterResponseSchema>

export const DbtAdapterEnvelopedSchema = Schema.Struct({
  data: DbtAdapterResponseSchema,
  status: ResponseStatusSchema,
})

export type DbtAdapterEnveloped = Schema.Schema.Type<typeof DbtAdapterEnvelopedSchema>

export const DbtAdapterRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_by_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  adapter_version: AdapterVersionEnumSchema,
  metadata_json: Schema.Unknown,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
})

export type DbtAdapterRequest = Schema.Schema.Type<typeof DbtAdapterRequestSchema>

export const DeleteSubscriptionResponseDataSchema = Schema.Struct({ id: Schema.String })

export type DeleteSubscriptionResponseData = Schema.Schema.Type<
  typeof DeleteSubscriptionResponseDataSchema
>

export const DeleteSubscriptionResponseStatusSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()),
  is_success: Schema.Boolean,
})

export type DeleteSubscriptionResponseStatus = Schema.Schema.Type<
  typeof DeleteSubscriptionResponseStatusSchema
>

export const DeleteSubscriptionResponseEnvelopeSchema = Schema.Struct({
  data: DeleteSubscriptionResponseDataSchema,
  status: DeleteSubscriptionResponseStatusSchema,
})

export type DeleteSubscriptionResponseEnvelope = Schema.Schema.Type<
  typeof DeleteSubscriptionResponseEnvelopeSchema
>

export const DeployKeySchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  public_key: Schema.String,
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: '(Deprecated)', jsonSchemaExamples: [1] }),
})

export type DeployKey = Schema.Schema.Type<typeof DeployKeySchema>

export const DetailAccountUserResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: AccountUserSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailAccountUserResponse = Schema.Schema.Type<typeof DetailAccountUserResponseSchema>

export const DetailCreateAccountScopedPATResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: CreateAccountScopedPATSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailCreateAccountScopedPATResponse = Schema.Schema.Type<
  typeof DetailCreateAccountScopedPATResponseSchema
>

export const DetailCreateSCIMTokenResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: CreateSCIMTokenSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailCreateSCIMTokenResponse = Schema.Schema.Type<
  typeof DetailCreateSCIMTokenResponseSchema
>

export const DetailCreateServiceTokenResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: CreateServiceTokenSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailCreateServiceTokenResponse = Schema.Schema.Type<
  typeof DetailCreateServiceTokenResponseSchema
>

export const FavoriteAssetSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
      }),
  ),
  environment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The environment ID the favorited asset is associated with' }),
  ),
  asset_id: Schema.String.annotate({ description: 'The asset ID of the favorited asset' }),
  name: Schema.String.annotate({ description: 'The name of the favorited asset' }),
  platform: Schema.String.annotate({ description: 'The platform of the favorited asset' }),
  asset_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource type of the favorited asset' }),
  ),
})

export type FavoriteAsset = Schema.Schema.Type<typeof FavoriteAssetSchema>

export const DetailFavoriteAssetResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: FavoriteAssetSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailFavoriteAssetResponse = Schema.Schema.Type<
  typeof DetailFavoriteAssetResponseSchema
>

export const GithubApplicationSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  app_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  github_base_url: Schema.String,
  github_api_url: Schema.String,
  install_url: Schema.optionalKey(Schema.String),
  client_id: Schema.String,
  oauth_redirect_uri: Schema.String,
  private_link_endpoint_id: Schema.optionalKey(Schema.String),
})

export type GithubApplication = Schema.Schema.Type<typeof GithubApplicationSchema>

export const DetailGithubApplicationResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: GithubApplicationSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailGithubApplicationResponse = Schema.Schema.Type<
  typeof DetailGithubApplicationResponseSchema
>

export const MetaComponentSchema = Schema.Struct({
  resourceType: Schema.String.annotate({ description: 'The resource type of the metadata' }),
  location: Schema.String.annotate({ description: 'The location of the resource' }),
  created: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time the resource was created' }),
  ),
  lastModified: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time the resource was last modified' }),
  ),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type MetaComponent = Schema.Schema.Type<typeof MetaComponentSchema>

export const GroupSCIMSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the group' }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The external ID of the group' }),
  ),
  displayName: Schema.String.annotate({ description: 'The display name of the group' }),
  members: Schema.optionalKey(
    Schema.Array(GroupMemberComponentSchema).annotate({ description: 'The members of the group' }),
  ),
  meta: MetaComponentSchema.annotate({ description: 'The metadata of the group' }),
  schemas: Schema.Array(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(['urn:ietf:params:scim:schemas:core:2.0:Group'])),
  ),
})

export type GroupSCIM = Schema.Schema.Type<typeof GroupSCIMSchema>

export const DetailGroupSCIMResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: GroupSCIMSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailGroupSCIMResponse = Schema.Schema.Type<typeof DetailGroupSCIMResponseSchema>

export const LineageIntegrationSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: "The integration's ID" }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the integration is associated with' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The project the integration is associated with' }),
  name: Schema.String.annotate({ description: 'The name of the integration' }),
})

export type LineageIntegration = Schema.Schema.Type<typeof LineageIntegrationSchema>

export const DetailLineageIntegrationResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: LineageIntegrationSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailLineageIntegrationResponse = Schema.Schema.Type<
  typeof DetailLineageIntegrationResponseSchema
>

export const SCIMConfigSchema = Schema.Struct({
  enabled: Schema.Boolean,
  manual_updates_allowed: Schema.Boolean,
  scim_controlled_license_type: Schema.Boolean,
})

export type SCIMConfig = Schema.Schema.Type<typeof SCIMConfigSchema>

export const DetailSCIMConfigResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: SCIMConfigSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailSCIMConfigResponse = Schema.Schema.Type<typeof DetailSCIMConfigResponseSchema>

export const SCIMListSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String)
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed(['urn:ietf:params:scim:api:messages:2.0:ListResponse']),
      ),
    )
    .annotate({ description: 'The SCIM schema of the response' }),
  totalResults: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  startIndex: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The start index of the results',
  }),
  itemsPerPage: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of results per page',
  }),
  Resources: Schema.Array(Schema.Unknown).annotate({ description: 'The list of resources' }),
})

export type SCIMList = Schema.Schema.Type<typeof SCIMListSchema>

export const DetailSCIMListResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: SCIMListSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailSCIMListResponse = Schema.Schema.Type<typeof DetailSCIMListResponseSchema>

export const SCIMSchemaExtensionSchema = Schema.Struct({
  schema: Schema.String.annotate({
    description: 'The URI of an extension schema supported by the resource type',
  }),
  required: Schema.Boolean.annotate({
    description: 'Whether the extension schema is required for the resource type',
  }),
})

export type SCIMSchemaExtension = Schema.Schema.Type<typeof SCIMSchemaExtensionSchema>

export const SCIMResourceTypeSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String)
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed(['urn:ietf:params:scim:schemas:core:2.0:ResourceType']),
      ),
    )
    .annotate({ description: 'The SCIM schema of the resource type' }),
  id: Schema.String.annotate({ description: 'The ID of the resource type' }),
  name: Schema.String.annotate({ description: 'The name of the resource type' }),
  endpoint: Schema.String.annotate({ description: 'The endpoint to access the resource type' }),
  description: Schema.String.annotate({ description: 'The description of the resource type' }),
  schema: Schema.String.annotate({ description: 'The schema of the resource type' }),
  schemaExtensions: Schema.optionalKey(
    Schema.Array(SCIMSchemaExtensionSchema).annotate({
      description: 'The extension schemas supported by the resource type',
    }),
  ),
  meta: MetaComponentSchema.annotate({ description: 'The metadata of the resource type' }),
})

export type SCIMResourceType = Schema.Schema.Type<typeof SCIMResourceTypeSchema>

export const DetailSCIMResourceTypeResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: SCIMResourceTypeSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailSCIMResourceTypeResponse = Schema.Schema.Type<
  typeof DetailSCIMResourceTypeResponseSchema
>

export const SCIMTokenSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type SCIMToken = Schema.Schema.Type<typeof SCIMTokenSchema>

export const DetailSCIMTokenResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: SCIMTokenSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailSCIMTokenResponse = Schema.Schema.Type<typeof DetailSCIMTokenResponseSchema>

export const ServiceTokenSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the service token is associated with' }),
  uid: Schema.String.annotate({ description: 'The unique identifier for the service token' }),
  name: Schema.String.annotate({ description: 'The name of the service token' }),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  }),
  permission_grants: Schema.optionalKey(
    Schema.Array(ServiceTokenPermissionGrantSchema).annotate({
      description: 'The permissions to be assigned to the service token',
    }),
  ),
  last_used: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the service token was last used' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the token stops authenticating. Null means it never expires.',
    }),
  ),
  semantic_layer_credentials: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The semantic layer credentials associated with the service token',
    }),
  ),
  metadata_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Deprecated. Use the metadata_only permission set instead.',
  }),
  webhooks_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  service_principal_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The service principal the token acts as, if any.' }),
  ),
  is_expired: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type ServiceToken = Schema.Schema.Type<typeof ServiceTokenSchema>

export const DetailServiceTokenResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: ServiceTokenSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailServiceTokenResponse = Schema.Schema.Type<typeof DetailServiceTokenResponseSchema>

export const UserGroupComponentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the group' }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The external ID of the group' }),
  ),
  displayName: Schema.String.annotate({ description: 'The display name of the group' }),
  members: Schema.optionalKey(
    Schema.Array(GroupMemberComponentSchema).annotate({ description: 'The members of the group' }),
  ),
  meta: MetaComponentSchema.annotate({ description: 'The metadata of the group' }),
  schemas: Schema.Array(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(['urn:ietf:params:scim:schemas:core:2.0:Group'])),
  ),
  value: Schema.String.annotate({ description: 'The ID of the group' }),
  display: Schema.String.annotate({ description: 'The display name of the group' }),
})

export type UserGroupComponent = Schema.Schema.Type<typeof UserGroupComponentSchema>

export const UserSCIMSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the user' }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The external ID of the user (user's scim id)",
      jsonSchemaExamples: ['12uhdfs0'],
    }),
  ),
  userName: Schema.String.annotate({
    description: 'The username for the user which is their email address',
  }),
  active: Schema.Boolean.annotate({ description: 'Whether the user is active' }),
  schemas: Schema.Array(Schema.String)
    .pipe(
      Schema.withDecodingDefault(
        Effect.succeed([
          'urn:ietf:params:scim:schemas:core:2.0:User',
          'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User',
        ]),
      ),
    )
    .annotate({ description: 'The schemas supported by the SCIM provider' }),
  name: UserNameComponentSchema.annotate({
    description: "The user's name components",
    jsonSchemaExamples: [{ givenName: 'John', familyName: 'Smith' }],
  }),
  emails: Schema.Array(UserEmailComponentSchema).annotate({
    description: "The user's email addresses",
    jsonSchemaExamples: [[{ value: 'john.smith@example.com', primary: 'True' }]],
  }),
  groups: Schema.optionalKey(
    Schema.Array(UserGroupComponentSchema).annotate({
      description: 'The groups the user belongs to',
      jsonSchemaExamples: [[{ value: '1234', externalId: 'group-1234', display: 'Example Group' }]],
    }),
  ),
  meta: MetaComponentSchema.annotate({
    description: 'The metadata for the user',
    jsonSchemaExamples: [
      {
        resourceType: 'User',
        created: '2024-01-01T00:00:00+00:00',
        lastModified: '2024-01-01T00:00:00+00:00',
        location: '/scim/v2/Users/1111',
      },
    ],
  }),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': Schema.optionalKey(
    CustomAttributesComponentSchema.annotate({
      description: 'Custom attributes for the user. This is where licenseType will be stored',
      jsonSchemaExamples: [{ licenseType: 'developer' }],
    }),
  ),
})

export type UserSCIM = Schema.Schema.Type<typeof UserSCIMSchema>

export const DetailUserSCIMResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: UserSCIMSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DetailUserSCIMResponse = Schema.Schema.Type<typeof DetailUserSCIMResponseSchema>

export const ViewEnumSchema = Schema.Literals(['all', 'enabled'])

export type ViewEnum = Schema.Schema.Type<typeof ViewEnumSchema>

export const DisableEnvironmentOverridesBodyRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type DisableEnvironmentOverridesBodyRequest = Schema.Schema.Type<
  typeof DisableEnvironmentOverridesBodyRequestSchema
>

export const TargetDbtVersionEnumSchema = Schema.Literal('latest')

export type TargetDbtVersionEnum = Schema.Schema.Type<typeof TargetDbtVersionEnumSchema>

export const EnableEnvironmentOverridesBodyRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type EnableEnvironmentOverridesBodyRequest = Schema.Schema.Type<
  typeof EnableEnvironmentOverridesBodyRequestSchema
>

export const EnableIPRestrictionsBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean,
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    state: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'account_id', 'state'].includes(key)),
    ),
  )
  .annotate({ description: 'Turns IP restrictions on or off for the account.' })

export type EnableIPRestrictionsBodyRequest = Schema.Schema.Type<
  typeof EnableIPRestrictionsBodyRequestSchema
>

export const EncryptedJSONValueSchema = Schema.Struct({
  _ciphertext: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('NOT_SET'))),
})

export type EncryptedJSONValue = Schema.Schema.Type<typeof EncryptedJSONValueSchema>

export const EntraExtraDataSchema = Schema.Struct({ application_id_uri: Schema.String })

export type EntraExtraData = Schema.Schema.Type<typeof EntraExtraDataSchema>

export const EntraExtraDataRequestSchema = Schema.Struct({
  application_id_uri: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
})

export type EntraExtraDataRequest = Schema.Schema.Type<typeof EntraExtraDataRequestSchema>

export const EnvVarValueSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'A single environment variable override: its database ID and display value.',
})

export type EnvVarValue = Schema.Schema.Type<typeof EnvVarValueSchema>

export const EnvVarEnvironmentDataSchema = Schema.Struct({
  environments: Schema.Array(Schema.String).annotate({
    description: "Ordered list of environment names (includes 'project' as the first entry).",
  }),
  variables: Schema.Record(Schema.String, Schema.Record(Schema.String, EnvVarValueSchema)).annotate(
    {
      description:
        "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
    },
  ),
})

export type EnvVarEnvironmentData = Schema.Schema.Type<typeof EnvVarEnvironmentDataSchema>

export const EnvVarEnvironmentResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: EnvVarEnvironmentDataSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description: 'Response envelope for the environment/ environment-variable endpoint.',
})

export type EnvVarEnvironmentResponse = Schema.Schema.Type<typeof EnvVarEnvironmentResponseSchema>

export const EnvVarJobScopeMapSchema = Schema.Struct({
  project: Schema.optionalKey(EnvVarValueSchema),
  environment: Schema.optionalKey(EnvVarValueSchema),
  job: Schema.optionalKey(EnvVarValueSchema),
}).annotate({
  description:
    'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
})

export type EnvVarJobScopeMap = Schema.Schema.Type<typeof EnvVarJobScopeMapSchema>

export const EnvVarJobResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Record(Schema.String, EnvVarJobScopeMapSchema),
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
})

export type EnvVarJobResponse = Schema.Schema.Type<typeof EnvVarJobResponseSchema>

export const EnvVarUserScopeMapSchema = Schema.Struct({
  project: Schema.optionalKey(EnvVarValueSchema),
  environment: Schema.optionalKey(EnvVarValueSchema),
  user: Schema.optionalKey(EnvVarValueSchema),
}).annotate({
  description:
    'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
})

export type EnvVarUserScopeMap = Schema.Schema.Type<typeof EnvVarUserScopeMapSchema>

export const EnvVarUserResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Record(Schema.String, EnvVarUserScopeMapSchema),
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
})

export type EnvVarUserResponse = Schema.Schema.Type<typeof EnvVarUserResponseSchema>

export const EnvironmentOverrideResultResourceSchema = Schema.Struct({
  migration_target: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Current override target; null when disabled.',
    }),
  ),
  migration_enabled: Schema.Boolean.annotate({ description: 'Whether an override target is set.' }),
  migration_change_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    }),
  ),
  migration_changed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the current change was made; null when the environment has never been upgraded.',
    }),
  ),
  environment_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  changed: Schema.Boolean,
})

export type EnvironmentOverrideResultResource = Schema.Schema.Type<
  typeof EnvironmentOverrideResultResourceSchema
>

export const EnvironmentOverridesResourceSchema = Schema.Struct({
  results: Schema.Array(EnvironmentOverrideResultResourceSchema),
  changed_environment_count: Schema.Number.check(Schema.isInt()),
})

export type EnvironmentOverridesResource = Schema.Schema.Type<
  typeof EnvironmentOverridesResourceSchema
>

export const EnvironmentOverridesResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Union([EnvironmentOverridesResourceSchema, AllEnvironmentOverridesResourceSchema]),
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type EnvironmentOverridesResponse = Schema.Schema.Type<
  typeof EnvironmentOverridesResponseSchema
>

export const Type24eEnumSchema = Schema.Literals([0, 1]).annotate({
  description: '* `0` - DEFAULT\n* `1` - HYBRID',
})

export type Type24eEnum = Schema.Schema.Type<typeof Type24eEnumSchema>

export const ProjectSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the project' }),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the project is associated with' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the project' }),
  ),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active connection' }),
  ),
  repository_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active repository' }),
  ),
  semantic_layer_config_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active semantic layer configuration' }),
  ),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  dbt_project_subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path in the associated repository where a dbt project can be found',
    }),
  ),
  docs_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The job used for docs generation' }),
  ),
  freshness_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The job used for source freshness generation' }),
  ),
  type: Type24eEnumSchema.annotate({
    description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
  }),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const EnvironmentV3ResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the environment is associated with' }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The project the environment is associated with' }),
  ),
  credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      }),
  ),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      }),
  ),
  extended_attributes_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('New Environment'))).annotate({
    description: 'The name of the environment',
  }),
  dbt_version: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('latest'))).annotate({
    description: 'The default dbt Version to use for this environment',
  }),
  raw_dbt_version: Schema.String.annotate({ readOnly: true }),
  type: Type76eEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed('deployment'))),
  use_custom_branch: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  custom_branch: Schema.optionalKey(Schema.String),
  supports_docs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  deployment_type: Schema.optionalKey(DeploymentTypeEnumSchema),
  is_deferrable: Schema.Boolean.annotate({ readOnly: true }),
  enable_model_query_history: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  enable_dbt_state: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  enable_dbt_state_model_lock: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  project: ProjectSchema.annotate({ readOnly: true }),
  primary_profile_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The id of the primary profile for this environment' }),
  ),
  credentials: PostgresCredentialsSchema.annotate({ readOnly: true }),
  fusion_readiness: Schema.Unknown.annotate({ readOnly: true }),
})

export type EnvironmentV3Response = Schema.Schema.Type<typeof EnvironmentV3ResponseSchema>

export const EnvironmentV3EnvelopedSchema = Schema.Struct({
  data: EnvironmentV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3Enveloped = Schema.Schema.Type<typeof EnvironmentV3EnvelopedSchema>

export const EnvironmentV3ListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(EnvironmentV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3ListEnveloped = Schema.Schema.Type<typeof EnvironmentV3ListEnvelopedSchema>

export const EnvironmentV3RequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the environment is associated with' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The project the environment is associated with' }),
  credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      }),
  ),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      }),
  ),
  extended_attributes_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the environment' }),
  dbt_version: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The default dbt Version to use for this environment' }),
  type: Type76eEnumSchema,
  use_custom_branch: Schema.Boolean,
  custom_branch: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  supports_docs: Schema.Boolean,
  deployment_type: Schema.optionalKey(DeploymentTypeEnumSchema),
  enable_model_query_history: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  enable_dbt_state: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  enable_dbt_state_model_lock: Schema.Boolean,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  primary_profile_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The id of the primary profile for this environment' }),
  ),
})

export type EnvironmentV3Request = Schema.Schema.Type<typeof EnvironmentV3RequestSchema>

export const EventSchema = Schema.Struct({
  id: Schema.String,
  subscription_id: Schema.String,
  account_identifier: Schema.String,
  job_id: Schema.String,
  trigger_event_type: Schema.String,
  payload: Schema.String,
  http_status_code: Schema.String,
  account_id: Schema.String,
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventResponseEnvelopeSchema = Schema.Struct({
  data: EventSchema,
  status: WebhookResponseStatusSchema,
})

export type EventResponseEnvelope = Schema.Schema.Type<typeof EventResponseEnvelopeSchema>

export const ExtendedAttributesSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the extended attributes record' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the parent account' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the parent project' }),
  extended_attributes: Schema.Struct({}).annotate({
    description: 'The key-value pairs stored as extended attributes',
  }),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
})

export type ExtendedAttributes = Schema.Schema.Type<typeof ExtendedAttributesSchema>

export const ExtendedAttributesCreateBodyRequestSchema = Schema.Struct({
  extended_attributes: Schema.Struct({}).annotate({
    description:
      'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
  }),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type ExtendedAttributesCreateBodyRequest = Schema.Schema.Type<
  typeof ExtendedAttributesCreateBodyRequestSchema
>

export const ExtendedAttributesResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: ExtendedAttributesSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ExtendedAttributesResponse = Schema.Schema.Type<typeof ExtendedAttributesResponseSchema>

export const ExtendedAttributesUpdateBodyRequestSchema = Schema.Struct({
  extended_attributes: Schema.Struct({}).annotate({
    description:
      'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
  }),
  state: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type ExtendedAttributesUpdateBodyRequest = Schema.Schema.Type<
  typeof ExtendedAttributesUpdateBodyRequestSchema
>

export const FiltersSchema = Schema.Struct({
  offset: Schema.Number.check(Schema.isInt()),
  limit: Schema.Number.check(Schema.isInt()),
})

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

export const GetLineageIntegrationWatchSelectionResponseSchema = Schema.Struct({
  added: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of collections additionally being watched',
  }),
  removed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of collections no longer being watched',
  }),
})

export type GetLineageIntegrationWatchSelectionResponse = Schema.Schema.Type<
  typeof GetLineageIntegrationWatchSelectionResponseSchema
>

export const ReceiptSchema = Schema.Struct({
  id: Schema.String,
  event_id: Schema.String,
  subscription_id: Schema.String,
  dispatched_at: Schema.String,
  http_status_code: Schema.String,
  error_info: Schema.String,
  request_body: Schema.String,
  request_headers: Schema.String,
  response_body: Schema.String,
})

export type Receipt = Schema.Schema.Type<typeof ReceiptSchema>

export const GetWebhooksReceiptResponseEnvelopeSchema = Schema.Struct({
  data: ReceiptSchema,
  status: WebhookResponseStatusSchema,
})

export type GetWebhooksReceiptResponseEnvelope = Schema.Schema.Type<
  typeof GetWebhooksReceiptResponseEnvelopeSchema
>

export const GitCloneStrategyEnumSchema = Schema.Literals([
  'azure_active_directory_app',
  'deploy_key',
  'deploy_token',
  'github_app',
  'git_token',
]).annotate({
  description:
    '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
})

export type GitCloneStrategyEnum = Schema.Schema.Type<typeof GitCloneStrategyEnumSchema>

export const GroupPermissionSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  group_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all_projects: Schema.Boolean,
  permission_set: PermissionSetEnumSchema,
  permission_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  writable_environment_categories: Schema.Array(Schema.String).annotate({
    description:
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  }),
})

export type GroupPermission = Schema.Schema.Type<typeof GroupPermissionSchema>

export const GroupResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  assign_by_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  sso_mapping_groups: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  group_permissions: Schema.Array(GroupPermissionSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ readOnly: true }),
  member_count: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  scim_managed: Schema.Boolean.annotate({ readOnly: true }),
})

export type GroupResponse = Schema.Schema.Type<typeof GroupResponseSchema>

export const GroupEnvelopedSchema = Schema.Struct({
  data: GroupResponseSchema,
  status: ResponseStatusSchema,
})

export type GroupEnveloped = Schema.Schema.Type<typeof GroupEnvelopedSchema>

export const GroupListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(GroupResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupListEnveloped = Schema.Schema.Type<typeof GroupListEnvelopedSchema>

export const GroupPermissionResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  group_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all_projects: Schema.optionalKey(Schema.Boolean),
  permission_set: Schema.optionalKey(PermissionSetEnumSchema),
  permission_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  writable_environment_categories: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type GroupPermissionResponse = Schema.Schema.Type<typeof GroupPermissionResponseSchema>

export const GroupPermissionListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(GroupPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupPermissionListEnveloped = Schema.Schema.Type<
  typeof GroupPermissionListEnvelopedSchema
>

export const GroupPermissionRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  group_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all_projects: Schema.Boolean,
  permission_set: PermissionSetEnumSchema,
  permission_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  writable_environment_categories: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description:
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  }),
})

export type GroupPermissionRequest = Schema.Schema.Type<typeof GroupPermissionRequestSchema>

export const GroupPermissionListRequestSchema = Schema.Struct({
  '': Schema.Array(GroupPermissionRequestSchema),
})

export type GroupPermissionListRequest = Schema.Schema.Type<typeof GroupPermissionListRequestSchema>

export const GroupRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  assign_by_default: Schema.Boolean,
  sso_mapping_groups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type GroupRequest = Schema.Schema.Type<typeof GroupRequestSchema>

export const HumanReadableDateStrategyTypeEnumSchema = Schema.Literals([
  'every_day',
  'days_of_week',
  'custom_cron',
  'interval_cron',
]).annotate({
  description:
    '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
})

export type HumanReadableDateStrategyTypeEnum = Schema.Schema.Type<
  typeof HumanReadableDateStrategyTypeEnumSchema
>

export const HumanReadableTimeStrategTypeEnumSchema = Schema.Literals([
  'every_hour',
  'at_exact_hours',
]).annotate({ description: '* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours' })

export type HumanReadableTimeStrategTypeEnum = Schema.Schema.Type<
  typeof HumanReadableTimeStrategTypeEnumSchema
>

export const IPRestrictionCidrSchema = Schema.Struct({
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  ip_restriction_rule_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  enabled: Schema.Boolean,
  cidr: Schema.String,
  cidr_ipv6: Schema.optionalKey(Schema.String),
})

export type IPRestrictionCidr = Schema.Schema.Type<typeof IPRestrictionCidrSchema>

export const IPRestrictionRuleSchema = Schema.Struct({
  name: Schema.String,
  type: Schema.Number.check(Schema.isInt()),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  ip_restriction_rule_set_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  rule_set_enabled: Schema.Boolean,
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  cidrs: Schema.optionalKey(Schema.Array(IPRestrictionCidrSchema)),
  created_by_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  description: Schema.optionalKey(Schema.String),
})

export type IPRestrictionRule = Schema.Schema.Type<typeof IPRestrictionRuleSchema>

export const IPRestrictionRuleResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  ip_restriction_rule_set_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  rule_set_enabled: Schema.optionalKey(Schema.Boolean),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  cidrs: Schema.optionalKey(Schema.Array(IPRestrictionCidrSchema)),
  created_by_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_by_service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  enabled_for_service_tokens: Schema.Boolean.annotate({ readOnly: true }),
  description: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type IPRestrictionRuleResponse = Schema.Schema.Type<typeof IPRestrictionRuleResponseSchema>

export const IPRestrictionRuleEnvelopedSchema = Schema.Struct({
  data: IPRestrictionRuleResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleEnveloped = Schema.Schema.Type<typeof IPRestrictionRuleEnvelopedSchema>

export const IPRestrictionRuleListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(IPRestrictionRuleResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleListEnveloped = Schema.Schema.Type<
  typeof IPRestrictionRuleListEnvelopedSchema
>

export const IPRestrictionRuleSetResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  enabled_for_service_tokens: Schema.Boolean.annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type IPRestrictionRuleSetResponse = Schema.Schema.Type<
  typeof IPRestrictionRuleSetResponseSchema
>

export const IPRestrictionRuleSetEnvelopedSchema = Schema.Struct({
  data: IPRestrictionRuleSetResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleSetEnveloped = Schema.Schema.Type<
  typeof IPRestrictionRuleSetEnvelopedSchema
>

export const IPRestrictionSetValidateSchema = Schema.Struct({ is_valid_for_admin: Schema.Boolean })

export type IPRestrictionSetValidate = Schema.Schema.Type<typeof IPRestrictionSetValidateSchema>

export const TargetCapabilityResourceSchema = Schema.Struct({
  target: Schema.String.annotate({
    description: 'Supported migration target. Currently only latest is offered.',
  }),
  display_name: Schema.String,
  can_enable: Schema.Boolean,
  blocked_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Why enabling is blocked: insufficient_permissions or no_legacy_workloads.',
    }),
  ),
})

export type TargetCapabilityResource = Schema.Schema.Type<typeof TargetCapabilityResourceSchema>

export const UnavailableReasonEnumSchema = Schema.Literals(['runs_read_denied', 'no_change'])

export type UnavailableReasonEnum = Schema.Schema.Type<typeof UnavailableReasonEnumSchema>

export const NullEnumSchema = Schema.Null

export type NullEnum = Schema.Schema.Type<typeof NullEnumSchema>

export const MigrationRunCountsResourceSchema = Schema.NullOr(
  Schema.Struct({
    succeeded: Schema.Number.check(Schema.isInt()),
    failed: Schema.Number.check(Schema.isInt()),
    queued: Schema.Number.check(Schema.isInt()),
    starting: Schema.Number.check(Schema.isInt()),
    running: Schema.Number.check(Schema.isInt()),
    cancelled: Schema.Number.check(Schema.isInt()),
    unknown: Schema.Number.check(Schema.isInt()),
    no_qualifying_run: Schema.Number.check(Schema.isInt()),
  }),
)

export type MigrationRunCountsResource = Schema.Schema.Type<typeof MigrationRunCountsResourceSchema>

export const MigrationRunSummaryResourceSchema = Schema.NullOr(
  Schema.Struct({
    cohort: CohortEnumSchema,
    job_count: Schema.Number.check(Schema.isInt()),
    change_id: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description: 'Migration change whose attributed runs are counted; null when there is none.',
      }),
    ),
    window_started_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'When that change was made. Display only: runs are selected by change, not by time.',
      }),
    ),
    availability: AvailabilityEnumSchema,
    unavailable_reason: Schema.optionalKey(
      Schema.NullOr(Schema.Union([UnavailableReasonEnumSchema, NullEnumSchema])).annotate({
        description: 'no_change when the environment has never been upgraded.',
      }),
    ),
    counts: Schema.optionalKey(Schema.NullOr(MigrationRunCountsResourceSchema)),
  }),
)

export type MigrationRunSummaryResource = Schema.Schema.Type<
  typeof MigrationRunSummaryResourceSchema
>

export const InventoryEnvironmentSchema = Schema.Struct({
  migration_target: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Current override target; null when disabled.',
    }),
  ),
  migration_enabled: Schema.Boolean.annotate({ description: 'Whether an override target is set.' }),
  migration_change_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    }),
  ),
  migration_changed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the current change was made; null when the environment has never been upgraded.',
    }),
  ),
  environment_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  environment_name: Schema.String,
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_name: Schema.String,
  environment_type: Schema.String,
  deployment_type: Schema.optionalKey(Schema.String),
  configured_dbt_version: Schema.optionalKey(Schema.String),
  baseline_dbt_version: Schema.String.annotate({
    description: 'Resolved version before applying the migration override.',
  }),
  effective_dbt_version: Schema.String.annotate({
    description: 'Resolved version after applying a supported migration override.',
  }),
  is_legacy: Schema.Boolean,
  job_count: Schema.Number.check(Schema.isInt()),
  legacy_job_count: Schema.Number.check(Schema.isInt()),
  effective_legacy_job_count: Schema.Number.check(Schema.isInt()),
  overridden_job_count: Schema.Number.check(Schema.isInt()),
  can_enable: Schema.Boolean.annotate({
    description: 'Whether this actor may enable or replace the override.',
  }),
  can_disable: Schema.Boolean.annotate({
    description: 'Whether this actor may disable the override.',
  }),
  enable_blocked_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
    }),
  ),
  disable_blocked_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'insufficient_permissions when the actor cannot disable; null otherwise.',
    }),
  ),
  can_read_runs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Omitted when include_run_summary is false.',
  }),
  last_run_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
    }),
  ),
  resolved_execution_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Execution version; currently always equal to effective_dbt_version.',
    }),
  ),
  execution_blocked_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Currently always null.' }),
  ),
  target_capabilities: Schema.Array(TargetCapabilityResourceSchema),
  migration_run_summary: Schema.NullOr(MigrationRunSummaryResourceSchema).annotate({
    description:
      "Outcomes of each baseline legacy job's newest run attributed to the current migration change; null unless include_run_summary is true.",
  }),
})

export type InventoryEnvironment = Schema.Schema.Type<typeof InventoryEnvironmentSchema>

export const OverrideActionCountsResourceSchema = Schema.Struct({
  eligible_environment_count: Schema.Number.check(Schema.isInt()),
  legacy_job_count: Schema.Number.check(Schema.isInt()),
  excluded_environment_count: Schema.Number.check(Schema.isInt()),
})

export type OverrideActionCountsResource = Schema.Schema.Type<
  typeof OverrideActionCountsResourceSchema
>

export const OverrideActionPreviewsResourceSchema = Schema.NullOr(
  Schema.Struct({
    enable_latest: OverrideActionCountsResourceSchema,
    disable: OverrideActionCountsResourceSchema,
  }),
)

export type OverrideActionPreviewsResource = Schema.Schema.Type<
  typeof OverrideActionPreviewsResourceSchema
>

export const InventorySummaryResourceSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Environment count in the selected worklist, before pagination.',
  }),
  supported_targets: Schema.Array(Schema.String).annotate({
    description: 'Targets offered for new overrides; currently only latest.',
  }),
  actions: Schema.optionalKey(
    Schema.NullOr(OverrideActionPreviewsResourceSchema).annotate({
      description: 'Action preview when include_action_counts=true; null otherwise.',
    }),
  ),
})

export type InventorySummaryResource = Schema.Schema.Type<typeof InventorySummaryResourceSchema>

export const InventoryEnvironmentExtraDataSchema = Schema.Struct({
  filters: Schema.optionalKey(V3RequestParamsSchema),
  order_by: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
  pagination: V3ResponsePaginationSchema,
  migration_summary: Schema.optionalKey(
    Schema.NullOr(InventorySummaryResourceSchema).annotate({
      description: 'Scoped inventory summary when include_summary=true; null otherwise.',
    }),
  ),
})

export type InventoryEnvironmentExtraData = Schema.Schema.Type<
  typeof InventoryEnvironmentExtraDataSchema
>

export const InventoryEnvironmentResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(InventoryEnvironmentSchema),
  extra: InventoryEnvironmentExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type InventoryEnvironmentResponse = Schema.Schema.Type<
  typeof InventoryEnvironmentResponseSchema
>

export const VersionGroupEnumSchema = Schema.Literals(['compliant', 'legacy'])

export type VersionGroupEnum = Schema.Schema.Type<typeof VersionGroupEnumSchema>

export const LatestJobRunResourceSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    status: Schema.Number.check(Schema.isInt()),
    status_humanized: Schema.String,
    status_message: Schema.NullOr(Schema.String),
  }),
)

export type LatestJobRunResource = Schema.Schema.Type<typeof LatestJobRunResourceSchema>

export const LastJobRunResourceSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    status: Schema.Number.check(Schema.isInt()),
    status_humanized: Schema.String,
    status_message: Schema.NullOr(Schema.String),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dbt_version: Schema.NullOr(Schema.String).annotate({
      description:
        'Version saved on this run; null when execution has not started or the version is unknown.',
    }),
  }),
)

export type LastJobRunResource = Schema.Schema.Type<typeof LastJobRunResourceSchema>

export const InventoryJobResourceSchema = Schema.Struct({
  migration_target: Schema.NullOr(Schema.String),
  migration_enabled: Schema.Boolean.annotate({ description: 'Whether an override target is set.' }),
  migration_change_id: Schema.NullOr(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  migration_changed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  job_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  job_name: Schema.String,
  environment_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  configured_dbt_version: Schema.NullOr(Schema.String),
  baseline_dbt_version: Schema.String,
  effective_dbt_version: Schema.String,
  version_source: Schema.String,
  is_legacy: Schema.Boolean,
  is_effectively_legacy: Schema.Boolean,
  is_overridden: Schema.Boolean,
  is_deactivated: Schema.Boolean,
  version_group: VersionGroupEnumSchema,
  can_read_runs: Schema.Boolean,
  latest_run: Schema.NullOr(LatestJobRunResourceSchema).annotate({
    description: 'Newest run attributed to the current migration change; null when there is none.',
  }),
  last_run: Schema.NullOr(LastJobRunResourceSchema).annotate({
    description:
      'Most recently finished run of any kind, including explicit-version runs and runs before the trial.',
  }),
  resolved_execution_version: Schema.NullOr(Schema.String),
  execution_blocked_reason: Schema.NullOr(Schema.String),
})

export type InventoryJobResource = Schema.Schema.Type<typeof InventoryJobResourceSchema>

export const InventoryJobPaginationResourceSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()),
  total_count: Schema.Number.check(Schema.isInt()),
  limit: Schema.Number.check(Schema.isInt()),
  offset: Schema.Number.check(Schema.isInt()),
})

export type InventoryJobPaginationResource = Schema.Schema.Type<
  typeof InventoryJobPaginationResourceSchema
>

export const InventoryJobGroupPageResourceSchema = Schema.Struct({
  jobs: Schema.Array(InventoryJobResourceSchema),
  pagination: InventoryJobPaginationResourceSchema,
})

export type InventoryJobGroupPageResource = Schema.Schema.Type<
  typeof InventoryJobGroupPageResourceSchema
>

export const InventoryJobGroupsSchema = Schema.Struct({
  environment_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  compliant: InventoryJobGroupPageResourceSchema,
  legacy: InventoryJobGroupPageResourceSchema,
})

export type InventoryJobGroups = Schema.Schema.Type<typeof InventoryJobGroupsSchema>

export const InventoryJobGroupsResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: InventoryJobGroupsSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type InventoryJobGroupsResponse = Schema.Schema.Type<typeof InventoryJobGroupsResponseSchema>

export const InventorySummarySchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Environment count in the selected worklist, before pagination.',
  }),
  supported_targets: Schema.Array(Schema.String).annotate({
    description: 'Targets offered for new overrides; currently only latest.',
  }),
  actions: Schema.optionalKey(
    Schema.NullOr(OverrideActionPreviewsResourceSchema).annotate({
      description: 'Action preview when include_action_counts=true; null otherwise.',
    }),
  ),
})

export type InventorySummary = Schema.Schema.Type<typeof InventorySummarySchema>

export const InventorySummaryResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: InventorySummarySchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type InventorySummaryResponse = Schema.Schema.Type<typeof InventorySummaryResponseSchema>

export const LicenseTypeEnumSchema = Schema.Literals([
  'developer',
  'read_only',
  'analyst',
  'it',
]).annotate({
  description:
    '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
})

export type LicenseTypeEnum = Schema.Schema.Type<typeof LicenseTypeEnumSchema>

export const InviteUsersRequestRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  email_addresses: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  license_type: LicenseTypeEnumSchema,
  group_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type InviteUsersRequestRequest = Schema.Schema.Type<typeof InviteUsersRequestRequestSchema>

export const InviteUsersResponseSchema = Schema.Struct({
  sent: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type InviteUsersResponse = Schema.Schema.Type<typeof InviteUsersResponseSchema>

export const InviteUsersResponseEnvelopedSchema = Schema.Struct({
  data: InviteUsersResponseSchema,
  status: ResponseStatusSchema,
})

export type InviteUsersResponseEnveloped = Schema.Schema.Type<
  typeof InviteUsersResponseEnvelopedSchema
>

export const JobDefinitionExecutionSchema = Schema.Struct({
  timeout_seconds: Schema.Number.check(Schema.isInt()),
})

export type JobDefinitionExecution = Schema.Schema.Type<typeof JobDefinitionExecutionSchema>

export const JobDefinitionScheduleSchema = Schema.Struct({
  cron: Schema.String.annotate({ description: 'Cron syntax schedule for the job string' }),
  date: HumanReadableDateStrategyTypeEnumSchema,
  time: HumanReadableTimeStrategTypeEnumSchema,
})

export type JobDefinitionSchedule = Schema.Schema.Type<typeof JobDefinitionScheduleSchema>

export const JobDefinitionSettingsSchema = Schema.Struct({
  threads: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of models to run in parallel in a single dbt run',
  }),
  target_name: Schema.String.annotate({
    description:
      'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
  }),
})

export type JobDefinitionSettings = Schema.Schema.Type<typeof JobDefinitionSettingsSchema>

export const JobDefinitionTriggersSchema = Schema.Struct({
  github_webhook: Schema.Boolean,
  schedule: Schema.Boolean,
  git_provider_webhook: Schema.optionalKey(Schema.Boolean),
  on_merge: Schema.optionalKey(Schema.Boolean),
  custom_branch_only: Schema.optionalKey(Schema.Boolean.annotate({ description: '(Deprecated)' })),
})

export type JobDefinitionTriggers = Schema.Schema.Type<typeof JobDefinitionTriggersSchema>

export const JobTypeEnumSchema = Schema.Literals([
  'ci',
  'scheduled',
  'other',
  'merge',
  'exposure_sync',
  'adaptive',
  'hybrid',
]).annotate({
  description:
    '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
})

export type JobTypeEnum = Schema.Schema.Type<typeof JobTypeEnumSchema>

export const JobDefinitionV2Schema = Schema.Struct({
  environment_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String.annotate({ description: 'The name of the job' }),
  description: Schema.optionalKey(Schema.String),
  generate_docs: Schema.Boolean.annotate({
    description: 'When true, `dbt docs generate` will be run at the end of all runs for this Job',
  }),
  run_generate_sources: Schema.Boolean,
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  dbt_version: Schema.optionalKey(
    Schema.String.annotate({
      description: "When set, overrides the dbt_version specified in the Job's Environment",
    }),
  ),
  triggers: Schema.optionalKey(JobDefinitionTriggersSchema),
  settings: JobDefinitionSettingsSchema,
  execution: JobDefinitionExecutionSchema,
  schedule: Schema.optionalKey(JobDefinitionScheduleSchema),
  execute_steps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of dbt commands to run' }),
  ),
  job_type: Schema.optionalKey(JobTypeEnumSchema),
  triggers_on_draft_pr: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  run_compare_changes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  compare_changes_flags: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('--select state:modified')),
  ).annotate({ description: 'dbt syntax flags to be used for compare changes' }),
  run_lint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  errors_on_lint_failure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  deferring_environment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  deferring_job_definition_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  cost_optimization_features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
    }),
  ),
})

export type JobDefinitionV2 = Schema.Schema.Type<typeof JobDefinitionV2Schema>

export const JobTimezonesSchema = Schema.Struct({
  timezones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Sorted IANA timezone names a job schedule may use, including UTC.',
      readOnly: true,
    }),
  ),
})

export type JobTimezones = Schema.Schema.Type<typeof JobTimezonesSchema>

export const JobTimezonesResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: JobTimezonesSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type JobTimezonesResponse = Schema.Schema.Type<typeof JobTimezonesResponseSchema>

export const LicenseMapResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  license_type: Schema.optionalKey(LicenseTypeEnumSchema),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  sso_license_mapping_groups: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type LicenseMapResponse = Schema.Schema.Type<typeof LicenseMapResponseSchema>

export const LicenseMapEnvelopedSchema = Schema.Struct({
  data: LicenseMapResponseSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapEnveloped = Schema.Schema.Type<typeof LicenseMapEnvelopedSchema>

export const LicenseMapListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(LicenseMapResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapListEnveloped = Schema.Schema.Type<typeof LicenseMapListEnvelopedSchema>

export const LicenseMapRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  license_type: LicenseTypeEnumSchema,
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  sso_license_mapping_groups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type LicenseMapRequest = Schema.Schema.Type<typeof LicenseMapRequestSchema>

export const WatchSelectionTypeSchema = Schema.Literals(['folder', 'dashboard']).annotate({
  description: 'An enumeration.',
})

export type WatchSelectionType = Schema.Schema.Type<typeof WatchSelectionTypeSchema>

export const WatchSelectionItemSchema = Schema.Struct({
  identifier: Schema.String,
  name: Schema.String,
  type: WatchSelectionTypeSchema,
  watching: Schema.optionalKey(Schema.Boolean),
})

export type WatchSelectionItem = Schema.Schema.Type<typeof WatchSelectionItemSchema>

export const LineageIntegrationCollectionSchema = Schema.Struct({
  collections: Schema.Array(WatchSelectionItemSchema).annotate({
    description: 'List of collections',
  }),
})

export type LineageIntegrationCollection = Schema.Schema.Type<
  typeof LineageIntegrationCollectionSchema
>

export const LineageIntegrationConfigSchemaSchema = Schema.Struct({})

export type LineageIntegrationConfigSchema = Schema.Schema.Type<
  typeof LineageIntegrationConfigSchemaSchema
>

export const LineageIntegrationTypeSchema = Schema.Literals(['tableau', 'powerbi']).annotate({
  description: 'An enumeration.',
})

export type LineageIntegrationType = Schema.Schema.Type<typeof LineageIntegrationTypeSchema>

export const ListGithubApplicationResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(GithubApplicationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListGithubApplicationResponse = Schema.Schema.Type<
  typeof ListGithubApplicationResponseSchema
>

export const ListGroupSCIMResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(GroupSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListGroupSCIMResponse = Schema.Schema.Type<typeof ListGroupSCIMResponseSchema>

export const ListLineageIntegrationCollectionResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(LineageIntegrationCollectionSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListLineageIntegrationCollectionResponse = Schema.Schema.Type<
  typeof ListLineageIntegrationCollectionResponseSchema
>

export const ListLineageIntegrationResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(LineageIntegrationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListLineageIntegrationResponse = Schema.Schema.Type<
  typeof ListLineageIntegrationResponseSchema
>

export const ListSCIMTokenResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(SCIMTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListSCIMTokenResponse = Schema.Schema.Type<typeof ListSCIMTokenResponseSchema>

export const ListServiceTokenResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(ServiceTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListServiceTokenResponse = Schema.Schema.Type<typeof ListServiceTokenResponseSchema>

export const ListUserSCIMResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(UserSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ListUserSCIMResponse = Schema.Schema.Type<typeof ListUserSCIMResponseSchema>

export const ListWebhooksReceiptsResponseEnvelopeSchema = Schema.Struct({
  data: Schema.Array(ReceiptSchema),
  status: WebhookResponseStatusSchema,
})

export type ListWebhooksReceiptsResponseEnvelope = Schema.Schema.Type<
  typeof ListWebhooksReceiptsResponseEnvelopeSchema
>

export const MantleStatusResourceSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  is_legacy: Schema.Boolean.annotate({
    description: 'Whether any environment or job resolves to a pre-1.8 dbt Core version',
  }),
  oldest_legacy_version: Schema.NullOr(Schema.String).annotate({
    description: 'Oldest legacy version as "major.minor"',
  }),
  legacy_job_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Jobs with an effective legacy version, pinned or inherited',
  }),
  target_dbt_version: Schema.String.annotate({
    description: 'Migration target release track, currently "latest"',
  }),
})

export type MantleStatusResource = Schema.Schema.Type<typeof MantleStatusResourceSchema>

export const MantleEligibilitySchema = Schema.Struct({
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  eligible: Schema.Boolean,
  blocked_reason: Schema.NullOr(BlockedReasonEnumSchema),
  status: Schema.NullOr(MantleStatusResourceSchema),
})

export type MantleEligibility = Schema.Schema.Type<typeof MantleEligibilitySchema>

export const MantleEligibilityResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(MantleEligibilitySchema),
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MantleEligibilityResponse = Schema.Schema.Type<typeof MantleEligibilityResponseSchema>

export const NotFoundStatusSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(404))),
  is_success: Schema.Boolean.annotate({ description: 'Whether the request was successful or not' }),
  user_message: Schema.String.annotate({
    description: 'End-user friendly success or error message',
  }),
  developer_message: Schema.String.annotate({
    description: 'Developer friendly success or error message',
  }),
})

export type NotFoundStatus = Schema.Schema.Type<typeof NotFoundStatusSchema>

export const NotFoundSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown))),
  status: NotFoundStatusSchema,
})

export type NotFound = Schema.Schema.Type<typeof NotFoundSchema>

export const OAuthConfigurationResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  extra_data: Schema.optionalKey(EntraExtraDataSchema),
  client_id: Schema.optionalKey(Schema.String),
  authorize_url: Schema.optionalKey(Schema.String),
  token_url: Schema.optionalKey(Schema.String),
  redirect_uri: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type OAuthConfigurationResponse = Schema.Schema.Type<typeof OAuthConfigurationResponseSchema>

export const OAuthConfigurationEnvelopedSchema = Schema.Struct({
  data: OAuthConfigurationResponseSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationEnveloped = Schema.Schema.Type<
  typeof OAuthConfigurationEnvelopedSchema
>

export const OAuthConfigurationListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(OAuthConfigurationResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationListEnveloped = Schema.Schema.Type<
  typeof OAuthConfigurationListEnvelopedSchema
>

export const OAuthConfigurationRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  extra_data: Schema.optionalKey(EntraExtraDataRequestSchema),
  client_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ writeOnly: true }),
  ),
  authorize_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  token_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  redirect_uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type OAuthConfigurationRequest = Schema.Schema.Type<typeof OAuthConfigurationRequestSchema>

export const OptionalLineageIntegrationConfigSchemaSchema = Schema.Struct({})

export type OptionalLineageIntegrationConfigSchema = Schema.Schema.Type<
  typeof OptionalLineageIntegrationConfigSchemaSchema
>

export const PaginationSchema = Schema.Struct({
  total_count: Schema.Number.check(Schema.isInt()),
  count: Schema.Number.check(Schema.isInt()),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const PaginationExtraSchema = Schema.Struct({
  pagination: PaginationSchema,
  filters: FiltersSchema,
})

export type PaginationExtra = Schema.Schema.Type<typeof PaginationExtraSchema>

export const PaginatedWebhooksEventsSchema = Schema.Struct({
  data: Schema.Array(EventSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksEvents = Schema.Schema.Type<typeof PaginatedWebhooksEventsSchema>

export const PaginatedWebhooksSubscriptionsSchema = Schema.Struct({
  data: Schema.Array(SubscriptionSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksSubscriptions = Schema.Schema.Type<
  typeof PaginatedWebhooksSubscriptionsSchema
>

export const PatchGithubApplicationRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    app_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: "The GitHub App's ID" }),
    ),
    github_base_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'The base URL of the GitHub instance' }),
    ),
    install_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL used to install the GitHub App' }),
    ),
    client_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The OAuth client ID for the GitHub App' }),
    ),
    client_secret: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The OAuth client secret for the GitHub App',
        writeOnly: true,
      }),
    ),
    private_key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The private key for the GitHub App',
        writeOnly: true,
      }),
    ),
    private_link_endpoint_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'app_id',
          'github_base_url',
          'install_url',
          'client_id',
          'client_secret',
          'private_key',
          'private_link_endpoint_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PatchGithubApplicationRequestRequest = Schema.Schema.Type<
  typeof PatchGithubApplicationRequestRequestSchema
>

export const PatchOpSchema = Schema.Literals(['add', 'remove', 'replace']).annotate({
  description: 'An enumeration.',
})

export type PatchOp = Schema.Schema.Type<typeof PatchOpSchema>

export const PatchOperationSchema = Schema.Struct({
  op: PatchOpSchema.annotate({ description: 'The operation type' }),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The target [sub]attribute of the operation' }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The value used by the operation' }),
  ),
})

export type PatchOperation = Schema.Schema.Type<typeof PatchOperationSchema>

export const PatchGroupSCIMRequestRequestSchema = Schema.Struct({
  Operations: Schema.Array(PatchOperationSchema).annotate({
    description: 'The operations to perform',
  }),
  schemas: Schema.Array(Schema.Unknown).pipe(
    Schema.withDecodingDefault(Effect.succeed(['urn:ietf:params:scim:api:messages:2.0:PatchOp'])),
  ),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type PatchGroupSCIMRequestRequest = Schema.Schema.Type<
  typeof PatchGroupSCIMRequestRequestSchema
>

export const PatchLineageIntegrationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      LineageIntegrationTypeSchema.annotate({ description: 'The name of the integration' }),
    ),
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The account the integration is associated with' }),
    ),
    project_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The project the integration is associated with' }),
    ),
    config: Schema.optionalKey(
      OptionalLineageIntegrationConfigSchemaSchema.annotate({
        description: 'The integration configuration for this type of integration',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'account_id', 'project_id', 'config'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PatchLineageIntegrationRequest = Schema.Schema.Type<
  typeof PatchLineageIntegrationRequestSchema
>

export const PostGithubApplicationRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    github_base_url: Schema.String,
    app_id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    client_id: Schema.String,
    private_key: Schema.String.annotate({ writeOnly: true }),
    client_secret: Schema.String.annotate({ writeOnly: true }),
    install_url: Schema.optionalKey(Schema.String),
    private_link_endpoint_id: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'github_base_url',
          'app_id',
          'client_id',
          'private_key',
          'client_secret',
          'install_url',
          'private_link_endpoint_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostGithubApplicationRequestRequest = Schema.Schema.Type<
  typeof PostGithubApplicationRequestRequestSchema
>

export const PostLineageIntegrationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: LineageIntegrationTypeSchema.annotate({ description: 'The name of the integration' }),
    account_id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the integration is associated with' }),
    project_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The project the integration is associated with' }),
    ),
    config: Schema.optionalKey(
      LineageIntegrationConfigSchemaSchema.annotate({
        description: 'The integration configuration for this type of integration',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'account_id', 'project_id', 'config'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostLineageIntegrationRequest = Schema.Schema.Type<
  typeof PostLineageIntegrationRequestSchema
>

export const PostLineageIntegrationWatchSelectionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    to_add: Schema.optionalKey(
      Schema.Array(WatchSelectionItemSchema).annotate({
        description: 'Collections to start watching',
      }),
    ),
    to_remove: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Identifiers of collections to stop watching',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['to_add', 'to_remove'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostLineageIntegrationWatchSelectionRequest = Schema.Schema.Type<
  typeof PostLineageIntegrationWatchSelectionRequestSchema
>

export const PrivateEndpointDetailSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of the Private Endpoint.' }),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account' }),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The soft-deletion state of the private endpoint record',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Private Endpoint.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the Private Endpoint.' }),
  ),
  private_link_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
    }),
  ),
  cidr_range: Schema.optionalKey(
    Schema.String.annotate({ description: 'The CIDR range associated with the Private Endpoint.' }),
  ),
  egress_cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
    }),
  ),
  endpoint_identifier: Schema.optionalKey(
    Schema.String.annotate({ description: "The cloud provider's PrivateLink endpoint ID." }),
  ),
  endpoint_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current state of the Private Endpoint.' }),
  ),
  connectivity_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connectivity status of the Private Endpoint.' }),
  ),
  connection_count: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'The number of active connections using this Private Endpoint.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the Private Endpoint was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the Private Endpoint was last updated.' }),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The network port associated with the Private Endpoint.',
    }),
  ),
  provisioning_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Current provisioning status of the Private Endpoint, when known.',
    }),
  ),
  provisioning_status_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customer-facing message describing the current provisioning status, when one is available.',
    }),
  ),
})

export type PrivateEndpointDetail = Schema.Schema.Type<typeof PrivateEndpointDetailSchema>

export const PrivateEndpointDetailResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: PrivateEndpointDetailSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PrivateEndpointDetailResponse = Schema.Schema.Type<
  typeof PrivateEndpointDetailResponseSchema
>

export const PrivateEndpointListSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier of the Private Endpoint.' }),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account' }),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The soft-deletion state of the private endpoint record',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Private Endpoint.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the Private Endpoint.' }),
  ),
  private_link_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
    }),
  ),
  cidr_range: Schema.optionalKey(
    Schema.String.annotate({ description: 'The CIDR range associated with the Private Endpoint.' }),
  ),
  egress_cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
    }),
  ),
  endpoint_identifier: Schema.optionalKey(
    Schema.String.annotate({ description: "The cloud provider's PrivateLink endpoint ID." }),
  ),
  endpoint_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current state of the Private Endpoint.' }),
  ),
  connectivity_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connectivity status of the Private Endpoint.' }),
  ),
  connection_count: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'The number of active connections using this Private Endpoint.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the Private Endpoint was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the Private Endpoint was last updated.' }),
})

export type PrivateEndpointList = Schema.Schema.Type<typeof PrivateEndpointListSchema>

export const PrivateEndpointListResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: Schema.Array(PrivateEndpointListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PrivateEndpointListResponse = Schema.Schema.Type<
  typeof PrivateEndpointListResponseSchema
>

export const ProfileEnvironmentBindingSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the environment binding' }),
  name: Schema.String.annotate({ description: 'The name of the environment binding' }),
  type: Schema.String.annotate({ description: 'The type of the environment binding' }),
  deployment_type: Schema.String.annotate({
    description: 'The deployment type of the environment binding',
  }),
})

export type ProfileEnvironmentBinding = Schema.Schema.Type<typeof ProfileEnvironmentBindingSchema>

export const ProfileDetailSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the profile' }),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the project' }),
  key: Schema.String.annotate({
    description:
      'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  }),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the connection. Null for profiles that have not been assigned a connection.',
      }),
  ),
  credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      }),
  ),
  extended_attributes_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the extended attributes' }),
  ),
  primary_bindings: Schema.Array(ProfileEnvironmentBindingSchema).annotate({
    description: 'The primary bindings for the profile',
  }),
  catalog_bindings: Schema.Array(ProfileEnvironmentBindingSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'The catalog bindings for the profile (deprecated)' }),
})

export type ProfileDetail = Schema.Schema.Type<typeof ProfileDetailSchema>

export const ProfileDetailResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: ProfileDetailSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ProfileDetailResponse = Schema.Schema.Type<typeof ProfileDetailResponseSchema>

export const ProfileListSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the profile' }),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the account' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the project' }),
  key: Schema.String.annotate({
    description:
      'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  }),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the connection. Null for profiles that have not been assigned a connection.',
      }),
  ),
  credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      }),
  ),
  extended_attributes_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the extended attributes' }),
  ),
  primary_bindings: Schema.Array(ProfileEnvironmentBindingSchema).annotate({
    description: 'The primary bindings for the profile',
  }),
  catalog_bindings: Schema.Array(ProfileEnvironmentBindingSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'The catalog bindings for the profile (deprecated)' }),
})

export type ProfileList = Schema.Schema.Type<typeof ProfileListSchema>

export const ProfileListResponseSchema = Schema.Struct({
  status: Schema.optionalKey(StatusSchema),
  data: ProfileListSchema,
  extra: Schema.optionalKey(Schema.Struct({})),
  error_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ProfileListResponse = Schema.Schema.Type<typeof ProfileListResponseSchema>

export const RemoteBackendEnumSchema = Schema.Literals([
  'ado',
  'github',
  'managed',
  'gitlab',
  'manual_config',
]).annotate({
  description:
    '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
})

export type RemoteBackendEnum = Schema.Schema.Type<typeof RemoteBackendEnumSchema>

export const RepositoryV3Schema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the repo is associated with' }),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The project the repo is associated with' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
    }),
  ),
  remote_backend: Schema.optionalKey(
    RemoteBackendEnumSchema.annotate({
      description:
        'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
    }),
  ),
  git_clone_strategy: Schema.optionalKey(
    GitCloneStrategyEnumSchema.annotate({
      description:
        'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
    }),
  ),
  deploy_key_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  repository_credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  github_installation_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  github_webhook_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  private_link_endpoint_id: Schema.optionalKey(Schema.String),
  git_provider_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type RepositoryV3 = Schema.Schema.Type<typeof RepositoryV3Schema>

export const ProjectResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the project' })),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the project is associated with' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the project' }),
  ),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active connection' }),
  ),
  repository_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active repository' }),
  ),
  semantic_layer_config_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active semantic layer configuration' }),
  ),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  dbt_project_subdirectory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path in the associated repository where a dbt project can be found',
    }),
  ),
  docs_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The job used for docs generation' }),
  ),
  freshness_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The job used for source freshness generation' }),
  ),
  type: Type24eEnumSchema.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  connection: BaseConnectionV3Schema.annotate({ readOnly: true }),
  environments: Schema.Array(EnvironmentV3Schema).annotate({ readOnly: true }),
  repository: RepositoryV3Schema.annotate({ readOnly: true }),
  group_permissions: Schema.Array(GroupPermissionSchema).annotate({ readOnly: true }),
  docs_job: JobDefinitionV2Schema.annotate({ readOnly: true }),
  freshness_job: JobDefinitionV2Schema.annotate({ readOnly: true }),
  fusion_readiness: Schema.Unknown.annotate({ readOnly: true }),
  default_version: Schema.String.annotate({
    description:
      'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
    readOnly: true,
  }),
})

export type ProjectResponse = Schema.Schema.Type<typeof ProjectResponseSchema>

export const ProjectEnvelopedSchema = Schema.Struct({
  data: ProjectResponseSchema,
  status: ResponseStatusSchema,
})

export type ProjectEnveloped = Schema.Schema.Type<typeof ProjectEnvelopedSchema>

export const ProjectListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(ProjectResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ProjectListEnveloped = Schema.Schema.Type<typeof ProjectListEnvelopedSchema>

export const ProjectRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the project' }),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the project is associated with' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The description of the project' }),
  ),
  connection_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active connection' }),
  ),
  repository_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active repository' }),
  ),
  semantic_layer_config_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The active semantic layer configuration' }),
  ),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  dbt_project_subdirectory: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The path in the associated repository where a dbt project can be found',
    }),
  ),
  docs_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The job used for docs generation' }),
  ),
  freshness_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The job used for source freshness generation' }),
  ),
  type: Type24eEnumSchema.annotate({
    description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
  }),
})

export type ProjectRequest = Schema.Schema.Type<typeof ProjectRequestSchema>

export const PublicAuditLogResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  source: Schema.optionalKey(Schema.String),
  service: Schema.optionalKey(Schema.String),
  actor: Schema.optionalKey(Schema.Unknown),
  event_type: Schema.optionalKey(Schema.String),
  event_label: Schema.optionalKey(Schema.String),
  event_context: Schema.optionalKey(Schema.Unknown),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type PublicAuditLogResponse = Schema.Schema.Type<typeof PublicAuditLogResponseSchema>

export const PublicAuditLogListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(PublicAuditLogResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type PublicAuditLogListEnveloped = Schema.Schema.Type<
  typeof PublicAuditLogListEnvelopedSchema
>

export const ReplaceUserSCIMRequestRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'The user schemas supported by the SCIM provider',
  }),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The external ID of the user (user's scim id)",
      jsonSchemaExamples: ['12uhdfs0'],
    }),
  ),
  userName: Schema.String.annotate({
    description: 'The username for the user which is their email address',
  }),
  active: Schema.Boolean.annotate({ description: 'Whether the user is active' }),
  name: UserNameComponentSchema.annotate({
    description: "The user's name components",
    jsonSchemaExamples: [{ givenName: 'John', familyName: 'Smith' }],
  }),
  emails: Schema.Array(UserEmailComponentSchema).annotate({
    description: "The user's email addresses",
    jsonSchemaExamples: [[{ value: 'john.smith@example.com', primary: true }]],
  }),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': Schema.optionalKey(
    CustomAttributesComponentSchema.annotate({
      description: 'Custom attributes for the user. This is where licenseType will be stored',
      jsonSchemaExamples: [{ licenseType: 'developer' }],
    }),
  ),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type ReplaceUserSCIMRequestRequest = Schema.Schema.Type<
  typeof ReplaceUserSCIMRequestRequestSchema
>

export const RepositoryGitlabSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  repository_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  gitlab_project_id: Schema.Number.check(Schema.isInt()),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  project_access_token_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type RepositoryGitlab = Schema.Schema.Type<typeof RepositoryGitlabSchema>

export const RepositoryV3ResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the repo is associated with' }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The project the repo is associated with' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
    }),
  ),
  remote_backend: Schema.optionalKey(
    RemoteBackendEnumSchema.annotate({
      description:
        'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
    }),
  ),
  git_clone_strategy: Schema.optionalKey(
    GitCloneStrategyEnumSchema.annotate({
      description:
        'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
    }),
  ),
  deploy_key_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  repository_credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  github_installation_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  github_webhook_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  private_link_endpoint_id: Schema.optionalKey(Schema.String),
  git_provider_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  github_repo: Schema.String.annotate({ readOnly: true }),
  name: Schema.String.annotate({ readOnly: true }),
  web_url: Schema.String.annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  deploy_key: DeployKeySchema.annotate({ readOnly: true }),
  git_provider: Schema.Unknown.annotate({ readOnly: true }),
  gitlab: RepositoryGitlabSchema.annotate({ readOnly: true }),
  is_private_link_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Whether the repository is using a private link endpoint',
    readOnly: true,
  }),
})

export type RepositoryV3Response = Schema.Schema.Type<typeof RepositoryV3ResponseSchema>

export const RepositoryV3EnvelopedSchema = Schema.Struct({
  data: RepositoryV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3Enveloped = Schema.Schema.Type<typeof RepositoryV3EnvelopedSchema>

export const RepositoryV3ListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(RepositoryV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3ListEnveloped = Schema.Schema.Type<typeof RepositoryV3ListEnvelopedSchema>

export const RepositoryV3RequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the repo is associated with' }),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The project the repo is associated with' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
    }),
  ),
  remote_backend: Schema.optionalKey(
    RemoteBackendEnumSchema.annotate({
      description:
        'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
    }),
  ),
  git_clone_strategy: Schema.optionalKey(
    GitCloneStrategyEnumSchema.annotate({
      description:
        'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
    }),
  ),
  deploy_key_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  repository_credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  github_installation_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  github_webhook_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
  private_link_endpoint_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  git_provider_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type RepositoryV3Request = Schema.Schema.Type<typeof RepositoryV3RequestSchema>

export const SchemaTypeEnumSchema = Schema.Literal('semantic_layer_credentials').annotate({
  description: '* `semantic_layer_credentials` - semantic_layer_credentials',
})

export type SchemaTypeEnum = Schema.Schema.Type<typeof SchemaTypeEnumSchema>

export const ServiceTokenLiteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  uid: Schema.String,
  name: Schema.String,
})

export type ServiceTokenLite = Schema.Schema.Type<typeof ServiceTokenLiteSchema>

export const SemanticLayerCredentialsResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the credentials are associated with' }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The project the credentials are associated with' }),
  ),
  adapter_version: Schema.optionalKey(
    AdapterVersionEnumSchema.annotate({
      description:
        "The adapter version. Should match the associated project's adapter version.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0",
    }),
  ),
  schema_type: SchemaTypeEnumSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('semantic_layer_credentials')),
  ).annotate({
    description:
      "The adapter schema type. Always is 'semantic_layer_credentials'\n\n* `semantic_layer_credentials` - semantic_layer_credentials",
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-facing name to identify these credentials.' }),
  ),
  values: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Key/val pairs of creds values. When returned via API, encrypted values will be excluded.',
    }),
  ),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  service_tokens: Schema.Array(ServiceTokenLiteSchema).annotate({ readOnly: true }),
})

export type SemanticLayerCredentialsResponse = Schema.Schema.Type<
  typeof SemanticLayerCredentialsResponseSchema
>

export const SemanticLayerCredentialsListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(SemanticLayerCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type SemanticLayerCredentialsListEnveloped = Schema.Schema.Type<
  typeof SemanticLayerCredentialsListEnvelopedSchema
>

export const ServiceTokenResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  uid: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  token: Schema.optionalKey(Schema.String),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  token_string: Schema.String.annotate({ readOnly: true }),
  last_used: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  last_identify: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  user: Schema.optionalKey(UserSchema),
  type: Schema.optionalKey(Type34eEnumSchema),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  webhooks_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  service_token_permissions: Schema.Array(ServiceTokenPermissionSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ readOnly: true }),
})

export type ServiceTokenResponse = Schema.Schema.Type<typeof ServiceTokenResponseSchema>

export const ServiceTokenListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(ServiceTokenResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenListEnveloped = Schema.Schema.Type<typeof ServiceTokenListEnvelopedSchema>

export const ServiceTokenPermissionResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  service_token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  all_projects: Schema.optionalKey(Schema.Boolean),
  permission_set: Schema.optionalKey(PermissionSetEnumSchema),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  writable_environment_categories: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type ServiceTokenPermissionResponse = Schema.Schema.Type<
  typeof ServiceTokenPermissionResponseSchema
>

export const ServiceTokenPermissionListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(ServiceTokenPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenPermissionListEnveloped = Schema.Schema.Type<
  typeof ServiceTokenPermissionListEnvelopedSchema
>

export const SubscriptionRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Webhook name' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Webhook description' }),
  ),
  event_types: Schema.Array(Schema.Unknown).annotate({
    description: 'Event types that trigger this webhook. Must not be empty.',
  }),
  job_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
    }),
  ),
  client_url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Endpoint where events are sent' }),
  active: Schema.Boolean.annotate({
    description: 'Whether or not this Webhook is currently active',
  }),
  http_status_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
    }),
  ),
  dispatched_at: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Timestamp of when the webhook was last dispatched.' }),
  ),
  deactivate_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Reason for deactivation' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  account_identifier: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
})

export type SubscriptionRequest = Schema.Schema.Type<typeof SubscriptionRequestSchema>

export const SubscriptionResponseEnvelopeSchema = Schema.Struct({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type SubscriptionResponseEnvelope = Schema.Schema.Type<
  typeof SubscriptionResponseEnvelopeSchema
>

export const TestSubscriptionResponseDataSchema = Schema.Struct({ event_id: Schema.String })

export type TestSubscriptionResponseData = Schema.Schema.Type<
  typeof TestSubscriptionResponseDataSchema
>

export const TestSubscriptionResponseEnvelopeSchema = Schema.Struct({
  data: TestSubscriptionResponseDataSchema,
  status: WebhookResponseStatusSchema,
})

export type TestSubscriptionResponseEnvelope = Schema.Schema.Type<
  typeof TestSubscriptionResponseEnvelopeSchema
>

export const UpdateAnalyticsCredentialBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The adapter-specific configuration for the credentials',
      }),
    ),
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['config', 'account_id'].includes(key)),
    ),
  )
  .annotate({ description: 'New values for analytics credentials.' })

export type UpdateAnalyticsCredentialBodyRequest = Schema.Schema.Type<
  typeof UpdateAnalyticsCredentialBodyRequestSchema
>

export const UpdateEnvironmentVariableValuesBodySchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'Current name of the environment variable.' }),
    new_name: Schema.optionalKey(
      Schema.String.annotate({
        description: "New name for the environment variable. Requires 'name' to also be set.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['name', 'new_name'].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
              }),
            ),
          )(value),
      ),
    ),
  )
  .annotate({
    description: 'A variable, keyed by its current `name`, and its new name and values.',
  })

export type UpdateEnvironmentVariableValuesBody = Schema.Schema.Type<
  typeof UpdateEnvironmentVariableValuesBodySchema
>

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({ env_vars: UpdateEnvironmentVariableValuesBodySchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['env_vars'].includes(key))),
  )
  .annotate({ description: 'The environment variable to update.' })

export type UpdateEnvironmentVariablesBulkBodyRequest = Schema.Schema.Type<
  typeof UpdateEnvironmentVariablesBulkBodyRequestSchema
>

export const UpdateIPRestrictionBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    type: IPRestrictionTypeSchema.annotate({ description: '1 allows the ranges, 2 denies them.' }),
    description: Schema.optionalKey(Schema.String),
    rule_set_enabled: Schema.optionalKey(Schema.Boolean),
    cidrs: Schema.Array(IPRestrictionCidrBodySchema).pipe(
      Schema.withDecodingDefault(Effect.succeed([])),
    ),
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    ip_restriction_rule_set_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    state: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Read-only, ignored.' }),
    ),
    created_by_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    enabled_for_service_tokens: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Read-only, ignored.' }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'description',
          'rule_set_enabled',
          'cidrs',
          'account_id',
          'ip_restriction_rule_set_id',
          'state',
          'created_by_id',
          'enabled_for_service_tokens',
          'id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'New values for an IP restriction rule and its CIDR ranges.' })

export type UpdateIPRestrictionBodyRequest = Schema.Schema.Type<
  typeof UpdateIPRestrictionBodyRequestSchema
>

export const UpdateProfileBodyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
      }),
    ),
    connection_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
        }),
    ),
    credentials_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
        }),
    ),
    extended_attributes_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The ID of the extended attributes. Set to null to unset.' }),
    ),
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    account_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
    project_id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Read-only, ignored.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'key',
          'connection_id',
          'credentials_id',
          'extended_attributes_id',
          'id',
          'account_id',
          'project_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'New values for a profile.' })

export type UpdateProfileBodyRequest = Schema.Schema.Type<typeof UpdateProfileBodyRequestSchema>

export const UpdateServiceTokenRequestRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the service token' }),
}).annotate({ description: 'Request body for updating a service token name.' })

export type UpdateServiceTokenRequestRequest = Schema.Schema.Type<
  typeof UpdateServiceTokenRequestRequestSchema
>

export const UpdateSubscriptionResponseEnvelopeSchema = Schema.Struct({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type UpdateSubscriptionResponseEnvelope = Schema.Schema.Type<
  typeof UpdateSubscriptionResponseEnvelopeSchema
>

export const UserValueComponentSchema = Schema.Struct({
  active: Schema.Boolean.annotate({ description: 'The active status of the user' }),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type UserValueComponent = Schema.Schema.Type<typeof UserValueComponentSchema>

export const UserOperationComponentSchema = Schema.Struct({
  op: PatchOpSchema.annotate({ description: 'The operation to perform on the user' }),
  value: Schema.Union([UserValueComponentSchema, Schema.String]).annotate({
    description: 'The value to perform the operation on',
  }),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the value to perform the operation on' }),
  ),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type UserOperationComponent = Schema.Schema.Type<typeof UserOperationComponentSchema>

export const UpdateUserSCIMRequestRequestSchema = Schema.Struct({
  schemas: Schema.Array(Schema.String).annotate({
    description: 'The user schemas supported by the SCIM provider',
  }),
  Operations: Schema.Array(UserOperationComponentSchema).annotate({
    description: 'The operations to perform on the user',
  }),
}).annotate({
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type UpdateUserSCIMRequestRequest = Schema.Schema.Type<
  typeof UpdateUserSCIMRequestRequestSchema
>

export const UserCredentialsResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  account_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The account the user credentials are associated with' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The user the user credentials are associated with' }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The project the user credentials are associated with' }),
  ),
  credentials_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The credentials the user is associated with' }),
  ),
  state: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      jsonSchemaExamples: [1],
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  credentials: PostgresCredentialsSchema.annotate({ readOnly: true }),
  project: ProjectSchema.annotate({ readOnly: true }),
})

export type UserCredentialsResponse = Schema.Schema.Type<typeof UserCredentialsResponseSchema>

export const UserCredentialsEnvelopedSchema = Schema.Struct({
  data: UserCredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsEnveloped = Schema.Schema.Type<typeof UserCredentialsEnvelopedSchema>

export const UserCredentialsListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(UserCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsListEnveloped = Schema.Schema.Type<
  typeof UserCredentialsListEnvelopedSchema
>

export const UserCredentialsRequestSchema = Schema.Struct({
  account_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The account the user credentials are associated with' }),
  user_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The user the user credentials are associated with' }),
  project_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The project the user credentials are associated with' }),
  credentials_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The credentials the user is associated with' }),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
})

export type UserCredentialsRequest = Schema.Schema.Type<typeof UserCredentialsRequestSchema>

export const UserLicenseSchema = Schema.Struct({
  license_type: Schema.String.annotate({
    description: 'The type of license, e.g. `developer` or `read_only`',
  }),
  state: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    jsonSchemaExamples: [1],
  }),
})

export type UserLicense = Schema.Schema.Type<typeof UserLicenseSchema>

export const UserResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ readOnly: true }),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  email: Schema.String.annotate({ readOnly: true }),
  apitoken_last_used: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  azure_active_directory_connected: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ readOnly: true }),
  azure_active_directory_token_retrieval_failure: Schema.Boolean.annotate({ readOnly: true }),
  azure_active_directory_username: Schema.String.annotate({ readOnly: true }),
  email_connected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    readOnly: true,
  }),
  email_verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    readOnly: true,
  }),
  enterprise_connected: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ readOnly: true }),
  enterprise_authentication_method: Schema.String.annotate({ readOnly: true }),
  github_connected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { readOnly: true },
  ),
  github_username: Schema.String.annotate({ readOnly: true }),
  gitlab_connected: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { readOnly: true },
  ),
  gitlab_username: Schema.String.annotate({ readOnly: true }),
  is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    readOnly: true,
  }),
  is_staff: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    readOnly: true,
  }),
  last_login: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  show_existing_user_email_verification: Schema.Boolean.annotate({ readOnly: true }),
  sso_only_user: Schema.Boolean.annotate({ readOnly: true }),
  github_token_retrieval_failure: Schema.Boolean.annotate({ readOnly: true }),
  gitlab_token_retrieval_failure: Schema.Boolean.annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  permissions: Schema.Array(UserLicenseSchema).annotate({ readOnly: true }),
  auth_provider_infos: Schema.Unknown.annotate({ readOnly: true }),
  licenses: Schema.Unknown.annotate({ readOnly: true }),
})

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const UserListEnvelopedSchema = Schema.Struct({
  data: Schema.Array(UserResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserListEnveloped = Schema.Schema.Type<typeof UserListEnvelopedSchema>

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = Schema.Literal(
  'token',
).annotate({ description: 'An enumeration.' })

export type SchemasAdaptersLakeComputeConnectionSchemaAuthType = Schema.Schema.Type<
  typeof SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema
>

export const BearerAuthenticationSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Bearer',
}

export const getApiV3AccountsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AccountListEnvelopedSchema),
})

export const getApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      adapter_version: Schema.optionalKey(Schema.String),
      connection_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      include_related: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalyticsCredentialsListResponseSchema),
})

export const postApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        connection_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The Connection ID' }),
        config: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The adapter-specific configuration for the credentials',
          }),
        ),
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['connection_id', 'config', 'account_id'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Analytics credentials for a connection.' }),
  ),
  json: Schema.toStandardSchemaV1(CreateAnalyticsCredentialBodyRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsCredentialsDetailResponseSchema),
})

export const getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AnalyticsCredentialsDetailResponseSchema),
})

export const deleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalyticsCredentialsDeleteResponseSchema),
})

export const patchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        config: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The adapter-specific configuration for the credentials',
          }),
        ),
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['config', 'account_id'].includes(key)),
        ),
      )
      .annotate({ description: 'New values for analytics credentials.' }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAnalyticsCredentialBodyRequestSchema),
  response: Schema.toStandardSchemaV1(AnalyticsCredentialsDetailResponseSchema),
})

export const postApiV3AccountsAccountIdAssignGroupsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      desired_group_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      add_group_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      remove_group_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AssignGroupsRequestRequestSchema),
  response: Schema.toStandardSchemaV1(GroupListEnvelopedSchema),
})

export const getApiV3AccountsAccountIdAuditLogsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PublicAuditLogListEnvelopedSchema),
})

export const getApiV3AccountsAccountIdAuditLogsDownloadIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiV3AccountsAccountIdAuditLogsExportIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AuditLogBulkExportStatusResponseEnvelopedSchema),
})

export const postApiV3AccountsAccountIdAuditLogsExportIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuditLogStartBulkExportResponseEnvelopedSchema),
})

export const getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        job_identifier: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(AuditLogBulkExportDownloadResponseEnvelopedSchema),
  })

export const getApiV3AccountsAccountIdConnectionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      adapter_version: Schema.optionalKey(
        Schema.Literals([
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
      ),
      has_analytics_credentials: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      has_catalog_ingestion_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      has_cost_insights_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      has_cost_management_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      has_platform_metadata_credentials: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      name__icontains: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      private_endpoint_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountConnectionListResponseSchema),
})

export const postApiV3AccountsAccountIdConnectionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The account the connection is associated with' }),
        name: Schema.String.annotate({ description: 'The name of the connection' }),
        adapter_version: DbtAdapterVersionSchema.annotate({
          description:
            'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
        }),
        private_link_endpoint_id: Schema.optionalKey(Schema.String),
        is_ssh_tunnel_enabled: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        oauth_configuration_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        config: Schema.Union([
          Schema.Struct({
            account: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            database: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            warehouse: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            client_session_keep_alive: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            role: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
            allow_sso: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
            oauth_client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            oauth_client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
          }),
          Schema.Struct({
            hostname: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
            dbname: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(65535))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(5432))),
            retries: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(10),
                ),
            ),
          }),
          Schema.Struct({
            hostname: Schema.String,
            dbname: Schema.String,
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(65535))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(5439))),
            retries: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(10),
                ),
            ),
          }),
          Schema.Struct({
            project_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            timeout_seconds: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(86400)),
            private_key_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            private_key: Schema.String.annotate({ writeOnly: true }),
            client_email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
            client_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            auth_uri: Schema.String,
            token_uri: Schema.String,
            auth_provider_x509_cert_url: Schema.String,
            client_x509_cert_url: Schema.String,
            priority: Schema.optionalKey(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
            scopes: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
            location: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
            maximum_bytes_billed: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            execution_project: Schema.optionalKey(Schema.String),
            impersonate_service_account: Schema.optionalKey(Schema.String),
            retries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(60),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
            job_retry_deadline_seconds: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            job_creation_timeout_seconds: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            gcs_bucket: Schema.optionalKey(Schema.String),
            dataproc_region: Schema.optionalKey(Schema.String),
            dataproc_cluster_name: Schema.optionalKey(Schema.String),
            api_endpoint: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            deployment_env_auth_type: DeploymentEnvironmentAuthTypeSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('service-account-json')),
            ),
            project_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            private_key_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
            private_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            client_email: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ),
            client_id: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
            auth_uri: Schema.optionalKey(Schema.String),
            token_uri: Schema.optionalKey(Schema.String),
            auth_provider_x509_cert_url: Schema.optionalKey(Schema.String),
            client_x509_cert_url: Schema.optionalKey(Schema.String),
            job_execution_timeout_seconds: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(86400)),
            ),
            priority: Schema.optionalKey(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
            scopes: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
            location: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ),
            maximum_bytes_billed: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            execution_project: Schema.optionalKey(Schema.String),
            impersonate_service_account: Schema.optionalKey(Schema.String),
            retries: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(60),
                ),
            ),
            job_retry_deadline_seconds: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            job_creation_timeout_seconds: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            gcs_bucket: Schema.optionalKey(Schema.String),
            dataproc_region: Schema.optionalKey(Schema.String),
            dataproc_cluster_name: Schema.optionalKey(Schema.String),
            api_endpoint: Schema.optionalKey(Schema.String),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use credentials.adapter_version' }),
            ),
          }),
          Schema.Struct({
            host: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(65535))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(8443))),
            database: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use credentials.adapter_version' }),
            ),
          }),
          Schema.Struct({
            host: Schema.String.check(Schema.isPattern(/.*databricks.*/)),
            http_path: Schema.String.check(Schema.isPattern(/^(\/sql\/|sql\/)/)),
            catalog: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            scopes: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            host: Schema.String,
            method: MethodSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('odbc'))),
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(443))),
            cluster: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            endpoint: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            driver: Schema.String.pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('/opt/simba/spark/lib/64/libsparkodbc_sb64.so'),
              ),
            ),
            organization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            user: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            host: Schema.String,
            method: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ldap'))),
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(65535))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(443))),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            server: Schema.String,
            database: Schema.String,
            driver: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('ODBC Driver 18 for SQL Server')),
            ),
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(1433))),
            retries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
            login_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
            query_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            host: Schema.String,
            database: Schema.String,
            driver: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('ODBC Driver 18 for SQL Server')),
            ),
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(65535))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(1433))),
            retries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
            login_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
            query_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            host: Schema.String,
            cluster: Schema.String,
            method: ConnectionMethodSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('http')),
            ),
            connect_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
            connect_retries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
            organization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            user: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            auth: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
            kerberos_service_name: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('')),
            ),
            port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(65535),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(443))),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            region_name: Schema.String,
            database: Schema.String,
            work_group: Schema.optionalKey(Schema.String),
            spark_work_group: Schema.optionalKey(Schema.String),
            s3_staging_dir: Schema.String,
            s3_data_dir: Schema.optionalKey(Schema.String),
            s3_data_naming: Schema.optionalKey(Schema.String),
            s3_tmp_table_dir: Schema.optionalKey(Schema.String),
            poll_interval: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            num_retries: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            num_boto3_retries: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            num_iceberg_retries: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            login_url: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
            database: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))),
            data_transform_run_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(180000))),
            auth_type: SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('jwt_bearer')),
            ),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
          Schema.Struct({
            port: Schema.optionalKey(Schema.String),
            tmode: Schema.Literal('ANSI').pipe(
              Schema.withDecodingDefaultType(Effect.succeed('ANSI')),
            ),
            host: Schema.String,
            retries: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            request_timeout: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
            adapter_id: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ).annotate({ description: 'Deprecated, use connection_details.adapter_version' }),
            ),
          }),
        ]).annotate({ description: 'The adapter-specific configuration for the connection' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'account_id',
              'name',
              'adapter_version',
              'private_link_endpoint_id',
              'is_ssh_tunnel_enabled',
              'oauth_configuration_id',
              'config',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      }),
  ),
  json: Schema.toStandardSchemaV1(AccountConnectionCreateBodyRequestSchema),
  response: Schema.toStandardSchemaV1(AccountConnectionDetailResponseSchema),
})

export const getApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AccountConnectionDetailResponseSchema),
})

export const deleteApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The account the connection is associated with' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the connection' }),
        ),
        private_link_endpoint_id: Schema.optionalKey(Schema.String),
        is_ssh_tunnel_enabled: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        oauth_configuration_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        config: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              account: Schema.optionalKey(Schema.String),
              database: Schema.optionalKey(Schema.String),
              warehouse: Schema.optionalKey(Schema.String),
              client_session_keep_alive: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              role: Schema.optionalKey(Schema.String),
              allow_sso: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              oauth_client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              oauth_client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
            }),
            Schema.Struct({
              hostname: Schema.optionalKey(Schema.String),
              dbname: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
            }),
            Schema.Struct({
              hostname: Schema.optionalKey(Schema.String),
              dbname: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
            }),
            Schema.Struct({
              project_id: Schema.optionalKey(Schema.String),
              timeout_seconds: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              private_key_id: Schema.optionalKey(Schema.String),
              private_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              client_email: Schema.optionalKey(Schema.String),
              client_id: Schema.optionalKey(Schema.String),
              auth_uri: Schema.optionalKey(Schema.String),
              token_uri: Schema.optionalKey(Schema.String),
              auth_provider_x509_cert_url: Schema.optionalKey(Schema.String),
              client_x509_cert_url: Schema.optionalKey(Schema.String),
              priority: Schema.optionalKey(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
              scopes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
              ),
              location: Schema.optionalKey(Schema.String),
              maximum_bytes_billed: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              execution_project: Schema.optionalKey(Schema.String),
              impersonate_service_account: Schema.optionalKey(Schema.String),
              retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              job_retry_deadline_seconds: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              job_creation_timeout_seconds: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              gcs_bucket: Schema.optionalKey(Schema.String),
              dataproc_region: Schema.optionalKey(Schema.String),
              dataproc_cluster_name: Schema.optionalKey(Schema.String),
              api_endpoint: Schema.optionalKey(Schema.String),
            }),
            Schema.Struct({
              deployment_env_auth_type: Schema.optionalKey(DeploymentEnvironmentAuthTypeSchema),
              project_id: Schema.optionalKey(Schema.String),
              private_key_id: Schema.optionalKey(Schema.String),
              private_key: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              client_email: Schema.optionalKey(Schema.String),
              client_id: Schema.optionalKey(Schema.String),
              auth_uri: Schema.optionalKey(Schema.String),
              token_uri: Schema.optionalKey(Schema.String),
              auth_provider_x509_cert_url: Schema.optionalKey(Schema.String),
              client_x509_cert_url: Schema.optionalKey(Schema.String),
              job_execution_timeout_seconds: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              priority: Schema.optionalKey(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
              scopes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
              ),
              location: Schema.optionalKey(Schema.String),
              maximum_bytes_billed: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              execution_project: Schema.optionalKey(Schema.String),
              impersonate_service_account: Schema.optionalKey(Schema.String),
              retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              job_retry_deadline_seconds: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              job_creation_timeout_seconds: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              application_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              application_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              gcs_bucket: Schema.optionalKey(Schema.String),
              dataproc_region: Schema.optionalKey(Schema.String),
              dataproc_cluster_name: Schema.optionalKey(Schema.String),
              api_endpoint: Schema.optionalKey(Schema.String),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              host: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              database: Schema.optionalKey(Schema.String),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              host: Schema.optionalKey(Schema.String),
              http_path: Schema.optionalKey(Schema.String),
              catalog: Schema.optionalKey(Schema.String),
              client_id: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              client_secret: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
              scopes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              host: Schema.optionalKey(Schema.String),
              method: Schema.optionalKey(MethodSchema),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              cluster: Schema.optionalKey(Schema.String),
              endpoint: Schema.optionalKey(Schema.String),
              driver: Schema.optionalKey(Schema.String),
              organization: Schema.optionalKey(Schema.String),
              user: Schema.optionalKey(Schema.String),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              host: Schema.optionalKey(Schema.String),
              method: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              server: Schema.optionalKey(Schema.String),
              database: Schema.optionalKey(Schema.String),
              driver: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              login_timeout: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              query_timeout: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              host: Schema.optionalKey(Schema.String),
              database: Schema.optionalKey(Schema.String),
              driver: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              login_timeout: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              query_timeout: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              host: Schema.optionalKey(Schema.String),
              cluster: Schema.optionalKey(Schema.String),
              method: Schema.optionalKey(ConnectionMethodSchema),
              connect_timeout: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              connect_retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              organization: Schema.optionalKey(Schema.String),
              user: Schema.optionalKey(Schema.String),
              auth: Schema.optionalKey(Schema.String),
              kerberos_service_name: Schema.optionalKey(Schema.String),
              port: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              region_name: Schema.optionalKey(Schema.String),
              database: Schema.optionalKey(Schema.String),
              work_group: Schema.optionalKey(Schema.String),
              spark_work_group: Schema.optionalKey(Schema.String),
              s3_staging_dir: Schema.optionalKey(Schema.String),
              s3_data_dir: Schema.optionalKey(Schema.String),
              s3_data_naming: Schema.optionalKey(Schema.String),
              s3_tmp_table_dir: Schema.optionalKey(Schema.String),
              poll_interval: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              num_retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              num_boto3_retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              num_iceberg_retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              login_url: Schema.optionalKey(Schema.String),
              database: Schema.optionalKey(Schema.String),
              data_transform_run_timeout: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              auth_type: Schema.optionalKey(
                SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
            Schema.Struct({
              port: Schema.optionalKey(Schema.String),
              tmode: Schema.optionalKey(Schema.String),
              host: Schema.optionalKey(Schema.String),
              retries: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              request_timeout: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              adapter_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
          ]).annotate({ description: 'The adapter-specific configuration for the connection' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'account_id',
              'name',
              'private_link_endpoint_id',
              'is_ssh_tunnel_enabled',
              'oauth_configuration_id',
              'config',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      }),
  ),
  json: Schema.toStandardSchemaV1(AccountConnectionUpdateBodyRequestSchema),
  response: Schema.toStandardSchemaV1(AccountConnectionDetailResponseSchema),
})

export const deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        environment_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  })

export const getApiV3AccountsAccountIdFavoriteAssetsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      user_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DetailFavoriteAssetResponseSchema),
})

export const getApiV3AccountsAccountIdGithubApplicationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      github_base_url: Schema.optionalKey(Schema.String),
      include_related: Schema.optionalKey(Schema.String),
      install_url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGithubApplicationResponseSchema),
})

export const postApiV3AccountsAccountIdGithubApplicationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        github_base_url: Schema.String,
        app_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        client_id: Schema.String,
        private_key: Schema.String.annotate({ writeOnly: true }),
        client_secret: Schema.String.annotate({ writeOnly: true }),
        install_url: Schema.optionalKey(Schema.String),
        private_link_endpoint_id: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'github_base_url',
              'app_id',
              'client_id',
              'private_key',
              'client_secret',
              'install_url',
              'private_link_endpoint_id',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      }),
  ),
  json: Schema.toStandardSchemaV1(PostGithubApplicationRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailGithubApplicationResponseSchema),
})

export const getApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailGithubApplicationResponseSchema),
})

export const deleteApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        app_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: "The GitHub App's ID" }),
        ),
        github_base_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'The base URL of the GitHub instance' }),
        ),
        install_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'The URL used to install the GitHub App' }),
        ),
        client_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The OAuth client ID for the GitHub App' }),
        ),
        client_secret: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The OAuth client secret for the GitHub App',
            writeOnly: true,
          }),
        ),
        private_key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The private key for the GitHub App',
            writeOnly: true,
          }),
        ),
        private_link_endpoint_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'app_id',
              'github_base_url',
              'install_url',
              'client_id',
              'client_secret',
              'private_key',
              'private_link_endpoint_id',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      }),
  ),
  json: Schema.toStandardSchemaV1(PatchGithubApplicationRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailGithubApplicationResponseSchema),
})

export const postApiV3AccountsAccountIdGroupPermissionsGroupIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      group_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      '': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              account_id: Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
              group_id: Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
              project_id: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
              all_projects: Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
              permission_set: PermissionSetEnumSchema,
              permission_level: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
              state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt())
                .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
                .annotate({
                  description:
                    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
                  jsonSchemaExamples: [1],
                }),
              writable_environment_categories: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  ),
                ),
              ).annotate({
                description:
                  'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
              }),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupPermissionListRequestSchema),
  response: Schema.toStandardSchemaV1(GroupPermissionListEnvelopedSchema),
})

export const getApiV3AccountsAccountIdGroupsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      name: Schema.optionalKey(Schema.String),
      name__icontains: Schema.optionalKey(Schema.String),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      pk__in: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdGroupsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String,
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Defaults to the account in the path.' }),
        ),
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({ description: '1 is active, 2 deletes the group.' }),
        assign_by_default: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        sso_mapping_groups: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        updated_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        group_permissions: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Struct({}))),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        member_count: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Read-only, ignored.' }),
        ),
        scim_managed: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'account_id',
              'state',
              'assign_by_default',
              'sso_mapping_groups',
              'id',
              'created_at',
              'updated_at',
              'group_permissions',
              'member_count',
              'scim_managed',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'A permission group.' }),
  ),
  json: Schema.toStandardSchemaV1(CreateGroupBodyRequestSchema),
  response: Schema.toStandardSchemaV1(GroupEnvelopedSchema),
})

export const getApiV3AccountsAccountIdGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GroupEnvelopedSchema),
})

export const postApiV3AccountsAccountIdGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      assign_by_default: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      sso_mapping_groups: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupRequestSchema),
  response: Schema.toStandardSchemaV1(GroupEnvelopedSchema),
})

export const postApiV3AccountsAccountIdInvitesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      email_addresses: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        ),
      ),
      license_type: LicenseTypeEnumSchema,
      group_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(InviteUsersRequestRequestSchema),
  response: Schema.toStandardSchemaV1(InviteUsersResponseEnvelopedSchema),
})

export const getApiV3AccountsAccountIdIpRestrictionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(IPRestrictionRuleListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdIpRestrictionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
          .annotate({ description: 'An enumeration.' })
          .annotate({ description: '1 allows the ranges, 2 denies them.' }),
        description: Schema.optionalKey(Schema.String),
        rule_set_enabled: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        cidrs: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  ),
                  cidr: Schema.String,
                  enabled: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
                  state: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ description: '1 keeps the range, 2 deletes it.' }),
                  ),
                  ip_restriction_rule_id: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: 'Read-only, ignored.' }),
                  ),
                  cidr_ipv6: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Read-only, ignored.' }),
                  ),
                  created_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Read-only, ignored.' }),
                  ),
                  updated_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Read-only, ignored.' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'cidr',
                        'enabled',
                        'state',
                        'ip_restriction_rule_id',
                        'cidr_ipv6',
                        'created_at',
                        'updated_at',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
                }),
            ),
          ),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        ip_restriction_rule_set_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        state: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Read-only, ignored.' }),
        ),
        created_by_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        enabled_for_service_tokens: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'type',
              'description',
              'rule_set_enabled',
              'cidrs',
              'account_id',
              'ip_restriction_rule_set_id',
              'state',
              'created_by_id',
              'enabled_for_service_tokens',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'An IP restriction rule and its CIDR ranges.' }),
  ),
  json: Schema.toStandardSchemaV1(CreateIPRestrictionBodyRequestSchema),
  response: Schema.toStandardSchemaV1(IPRestrictionRuleEnvelopedSchema),
})

export const postApiV3AccountsAccountIdIpRestrictionsSetIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        state: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['enabled', 'account_id', 'state'].includes(key)),
        ),
      )
      .annotate({ description: 'Turns IP restrictions on or off for the account.' }),
  ),
  json: Schema.toStandardSchemaV1(EnableIPRestrictionsBodyRequestSchema),
  response: Schema.toStandardSchemaV1(IPRestrictionRuleSetEnvelopedSchema),
})

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(IPRestrictionSetValidateSchema),
})

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      rule_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(IPRestrictionSetValidateSchema),
})

export const getApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(IPRestrictionRuleEnvelopedSchema),
})

export const putApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
          .annotate({ description: 'An enumeration.' })
          .annotate({ description: '1 allows the ranges, 2 denies them.' }),
        description: Schema.optionalKey(Schema.String),
        rule_set_enabled: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        cidrs: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  ),
                  cidr: Schema.String,
                  enabled: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
                  state: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ description: '1 keeps the range, 2 deletes it.' }),
                  ),
                  ip_restriction_rule_id: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: 'Read-only, ignored.' }),
                  ),
                  cidr_ipv6: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Read-only, ignored.' }),
                  ),
                  created_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Read-only, ignored.' }),
                  ),
                  updated_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Read-only, ignored.' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'cidr',
                        'enabled',
                        'state',
                        'ip_restriction_rule_id',
                        'cidr_ipv6',
                        'created_at',
                        'updated_at',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description:
                    'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
                }),
            ),
          ),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        ip_restriction_rule_set_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        state: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Read-only, ignored.' }),
        ),
        created_by_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        enabled_for_service_tokens: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Read-only, ignored.' }),
        ),
        id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'type',
              'description',
              'rule_set_enabled',
              'cidrs',
              'account_id',
              'ip_restriction_rule_set_id',
              'state',
              'created_by_id',
              'enabled_for_service_tokens',
              'id',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'New values for an IP restriction rule and its CIDR ranges.' }),
  ),
  json: Schema.toStandardSchemaV1(UpdateIPRestrictionBodyRequestSchema),
  response: Schema.toStandardSchemaV1(IPRestrictionRuleSchema),
})

export const deleteApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdJobsTimezonesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(JobTimezonesResponseSchema),
})

export const getApiV3AccountsAccountIdLicenseMapsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LicenseMapListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdLicenseMapsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      license_type: LicenseTypeEnumSchema,
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      sso_license_mapping_groups: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LicenseMapRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseMapEnvelopedSchema),
})

export const getApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LicenseMapEnvelopedSchema),
})

export const postApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      license_type: LicenseTypeEnumSchema,
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      sso_license_mapping_groups: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LicenseMapRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseMapEnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdMantleMigrationStatusIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      project_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MantleEligibilityResponseSchema),
})

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(DisableEnvironmentOverridesBodyRequestSchema),
    json: Schema.toStandardSchemaV1(DisableEnvironmentOverridesBodyRequestSchema),
    response: Schema.toStandardSchemaV1(EnvironmentOverridesResponseSchema),
  })

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(EnableEnvironmentOverridesBodyRequestSchema),
    json: Schema.toStandardSchemaV1(EnableEnvironmentOverridesBodyRequestSchema),
    response: Schema.toStandardSchemaV1(EnvironmentOverridesResponseSchema),
  })

export const getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_run_summary: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_summary: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      project_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      view: Schema.optionalKey(Schema.Literals(['all', 'enabled'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventoryEnvironmentResponseSchema),
})

export const getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        environment_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        compliant_limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        compliant_offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        include_related: Schema.optionalKey(Schema.String),
        legacy_limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        legacy_offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(InventoryJobGroupsResponseSchema),
  })

export const getApiV3AccountsAccountIdMigrationInventorySummaryIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      excluded_environment_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              ),
            ).check(Schema.isMaxLength(100), Schema.isUnique()),
          ),
        ),
      ),
      include_action_counts: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      project_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      view: Schema.optionalKey(Schema.Literals(['all', 'enabled'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(InventorySummaryResponseSchema),
})

export const getApiV3AccountsAccountIdOauthConfigurationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(Schema.String),
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthConfigurationListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdOauthConfigurationsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      extra_data: Schema.optionalKey(EntraExtraDataRequestSchema),
      client_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ writeOnly: true }),
      ),
      authorize_url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      token_url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      redirect_uri: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OAuthConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(OAuthConfigurationEnvelopedSchema),
})

export const getApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OAuthConfigurationEnvelopedSchema),
})

export const postApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      type: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      extra_data: Schema.optionalKey(EntraExtraDataRequestSchema),
      client_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ writeOnly: true }),
      ),
      authorize_url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      token_url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      redirect_uri: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OAuthConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(OAuthConfigurationEnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdPrivateEndpointsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrivateEndpointListResponseSchema),
})

export const postApiV3AccountsAccountIdPrivateEndpointsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      pl_endpoint_ksuid: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PrivateEndpointDetailResponseSchema),
})

export const deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        pl_endpoint_ksuid: Schema.String,
      }),
    ),
  })

export const patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        pl_endpoint_ksuid: Schema.String,
      }),
    ),
  },
)

export const getApiV3AccountsAccountIdProjectsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      name__icontains: Schema.optionalKey(Schema.String),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      pk__gt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      pk__in: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The name of the project' }),
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the project is associated with' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'The description of the project' }),
      ),
      connection_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The active connection' }),
      ),
      repository_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The active repository' }),
      ),
      semantic_layer_config_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The active semantic layer configuration' }),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      dbt_project_subdirectory: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The path in the associated repository where a dbt project can be found',
        }),
      ),
      docs_job_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The job used for docs generation' }),
      ),
      freshness_job_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The job used for source freshness generation' }),
      ),
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .annotate({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })
        .annotate({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectRequestSchema),
  response: Schema.toStandardSchemaV1(ProjectEnvelopedSchema),
})

export const getApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The name of the project' }),
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the project is associated with' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'The description of the project' }),
      ),
      connection_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The active connection' }),
      ),
      repository_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The active repository' }),
      ),
      semantic_layer_config_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The active semantic layer configuration' }),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      dbt_project_subdirectory: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The path in the associated repository where a dbt project can be found',
        }),
      ),
      docs_job_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The job used for docs generation' }),
      ),
      freshness_job_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The job used for source freshness generation' }),
      ),
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .annotate({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })
        .annotate({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectRequestSchema),
  response: Schema.toStandardSchemaV1(ProjectEnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      created_by_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      created_by_service_token_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      adapter_version: AdapterVersionEnumSchema,
      metadata_json: Schema.Unknown,
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DbtAdapterRequestSchema),
  response: Schema.toStandardSchemaV1(DbtAdapterEnvelopedSchema),
})

export const getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DbtAdapterEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      created_by_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      created_by_service_token_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      adapter_version: AdapterVersionEnumSchema,
      metadata_json: Schema.Unknown,
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DbtAdapterRequestSchema),
  response: Schema.toStandardSchemaV1(DbtAdapterEnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      adapter_version: Schema.optionalKey(
        Schema.Literals([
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
      has_catalog_ingestion_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      has_cost_insights_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      has_cost_management_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      has_platform_metadata_credentials: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseConnectionV3ListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the connection is associated with' }),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The project the connection is associated with' }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The name of the connection' }),
      type: ConnectionTypeEnumSchema,
      adapter_version: Schema.optionalKey(AdapterVersionEnumSchema),
      created_by_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      created_by_service_token_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      private_link_endpoint_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      oauth_configuration_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BaseConnectionV3RequestSchema),
  response: Schema.toStandardSchemaV1(BaseConnectionV3EnvelopedSchema),
})

export const getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BaseConnectionV3EnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the connection is associated with' }),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The project the connection is associated with' }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The name of the connection' }),
      type: ConnectionTypeEnumSchema,
      adapter_version: Schema.optionalKey(AdapterVersionEnumSchema),
      created_by_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      created_by_service_token_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      private_link_endpoint_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      oauth_configuration_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BaseConnectionV3RequestSchema),
  response: Schema.toStandardSchemaV1(BaseConnectionV3EnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  },
)

export const getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CredentialsResponseListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        default_schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        auth_type: RedshiftCredentialsAuthTypeEnumSchema,
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        default_schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
        schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        user: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        role: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        database: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        warehouse: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        _refresh_token: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        private_key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        private_key_passphrase: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        _refresh_token: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        adapter_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        credential_details: Schema.Struct({
          _ciphertext: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('NOT_SET'))),
        }).annotate({ writeOnly: true }),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
    ]),
  ),
  json: Schema.toStandardSchemaV1(CredentialsRequestRequestSchema),
  response: Schema.toStandardSchemaV1(CredentialsResponseEnvelopedSchema),
})

export const getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CredentialsResponseEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        default_schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        auth_type: RedshiftCredentialsAuthTypeEnumSchema,
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        default_schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
        schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        user: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        role: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        database: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        warehouse: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        _refresh_token: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        private_key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        private_key_passphrase: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        _refresh_token: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        adapter_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        credential_details: Schema.Struct({
          _ciphertext: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('NOT_SET'))),
        }).annotate({ writeOnly: true }),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
    ]),
  ),
  json: Schema.toStandardSchemaV1(CredentialsRequestRequestSchema),
  response: Schema.toStandardSchemaV1(CredentialsResponseEnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  },
)

export const patchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        default_schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        auth_type: RedshiftCredentialsAuthTypeEnumSchema,
        username: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        default_schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
        schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        user: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        role: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        database: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        warehouse: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        _refresh_token: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        password: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        private_key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        private_key_passphrase: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        schema: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        _refresh_token: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        type: ConnectionTypeEnumSchema,
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
        threads: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        adapter_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        credential_details: Schema.Struct({
          _ciphertext: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('NOT_SET'))),
        }).annotate({ writeOnly: true }),
        target_name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        adapter_version: Schema.optionalKey(
          AdapterVersionEnumSchema.annotate({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }),
        ),
      }),
    ]),
  ),
  json: Schema.toStandardSchemaV1(CredentialsRequestRequestSchema),
  response: Schema.toStandardSchemaV1(CredentialsResponseEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        type: CustomEnvironmentVariableTypeEnumSchema,
        user_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        environment_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        job_definition_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        raw_value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        display_value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomEnvironmentVariableRequestSchema),
    response: Schema.toStandardSchemaV1(CustomEnvironmentVariableEnvelopedSchema),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
        type: CustomEnvironmentVariableTypeEnumSchema,
        user_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        environment_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        job_definition_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        ),
        raw_value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
        ),
        display_value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ),
        state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            jsonSchemaExamples: [1],
          }),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomEnvironmentVariableRequestSchema),
    response: Schema.toStandardSchemaV1(CustomEnvironmentVariableEnvelopedSchema),
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  })

export const putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(UpdateEnvironmentVariablesBulkBodyRequestSchema),
    json: Schema.toStandardSchemaV1(UpdateEnvironmentVariablesBulkBodyRequestSchema),
    response: Schema.toStandardSchemaV1(BulkPutSuccessResponseEnvelopedSchema),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          env_var: Schema.Union([
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CreateEnvironmentVariableValuesBodySchema)),
            ),
            CreateEnvironmentVariableValuesBodySchema,
          ]),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['env_var'].includes(key)),
          ),
        )
        .annotate({ description: 'One variable, or a list of variables, to create.' }),
    ),
    json: Schema.toStandardSchemaV1(CreateEnvironmentVariablesBulkBodyRequestSchema),
    response: Schema.toStandardSchemaV1(CustomEnvironmentVariableBulkResponseListEnvelopedSchema),
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(EnvVarEnvironmentResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        include_related: Schema.optionalKey(Schema.String),
        job_definition_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EnvVarJobResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        include_related: Schema.optionalKey(Schema.String),
        user_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EnvVarUserResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      credentials_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      dbt_version: Schema.optionalKey(Schema.String),
      dbt_version__in: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      deployment_type: Schema.optionalKey(Schema.Literals(['production', 'staging'])),
      deployment_type__in: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['production', 'staging']))),
        ),
      ),
      id__gt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      name: Schema.optionalKey(Schema.String),
      name__icontains: Schema.optionalKey(Schema.String),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      pk__in: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      project_id__in: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnvironmentV3ListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the environment is associated with' }),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The project the environment is associated with' }),
      credentials_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
        }),
      ),
      connection_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
        }),
      ),
      extended_attributes_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The name of the environment' }),
      dbt_version: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The default dbt Version to use for this environment' }),
      type: Type76eEnumSchema,
      use_custom_branch: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      custom_branch: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      supports_docs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      deployment_type: Schema.optionalKey(DeploymentTypeEnumSchema),
      enable_model_query_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      enable_dbt_state: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      enable_dbt_state_model_lock: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      primary_profile_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The id of the primary profile for this environment' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnvironmentV3RequestSchema),
  response: Schema.toStandardSchemaV1(EnvironmentV3EnvelopedSchema),
})

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EnvironmentV3EnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the environment is associated with' }),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The project the environment is associated with' }),
      credentials_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
        }),
      ),
      connection_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
        }),
      ),
      extended_attributes_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The name of the environment' }),
      dbt_version: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The default dbt Version to use for this environment' }),
      type: Type76eEnumSchema,
      use_custom_branch: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      custom_branch: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      supports_docs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      deployment_type: Schema.optionalKey(DeploymentTypeEnumSchema),
      enable_model_query_history: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      enable_dbt_state: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      enable_dbt_state_model_lock: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      primary_profile_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The id of the primary profile for this environment' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnvironmentV3RequestSchema),
  response: Schema.toStandardSchemaV1(EnvironmentV3EnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(ExtendedAttributesCreateBodyRequestSchema),
    json: Schema.toStandardSchemaV1(ExtendedAttributesCreateBodyRequestSchema),
    response: Schema.toStandardSchemaV1(ExtendedAttributesResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(ExtendedAttributesResponseSchema),
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  })

export const patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.Struct({
        extended_attributes: Schema.Struct({}).annotate({
          description:
            'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
        }),
        state: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
      }).annotate({
        description:
          'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      }),
    ),
    json: Schema.toStandardSchemaV1(ExtendedAttributesUpdateBodyRequestSchema),
    response: Schema.toStandardSchemaV1(ExtendedAttributesResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(ListLineageIntegrationResponseSchema),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          name: LineageIntegrationTypeSchema.annotate({
            description: 'The name of the integration',
          }),
          account_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The account the integration is associated with' }),
          project_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The project the integration is associated with' }),
          ),
          config: Schema.optionalKey(
            LineageIntegrationConfigSchemaSchema.annotate({
              description: 'The integration configuration for this type of integration',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'account_id', 'project_id', 'config'].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    json: Schema.toStandardSchemaV1(PostLineageIntegrationRequestSchema),
    response: Schema.toStandardSchemaV1(DetailLineageIntegrationResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(DetailLineageIntegrationResponseSchema),
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  })

export const patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.optionalKey(
            LineageIntegrationTypeSchema.annotate({ description: 'The name of the integration' }),
          ),
          account_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The account the integration is associated with' }),
          ),
          project_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The project the integration is associated with' }),
          ),
          config: Schema.optionalKey(
            OptionalLineageIntegrationConfigSchemaSchema.annotate({
              description: 'The integration configuration for this type of integration',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'account_id', 'project_id', 'config'].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    json: Schema.toStandardSchemaV1(PatchLineageIntegrationRequestSchema),
    response: Schema.toStandardSchemaV1(DetailLineageIntegrationResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        collection_id: Schema.optionalKey(Schema.String),
        include_related: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ListLineageIntegrationCollectionResponseSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        collection_id: Schema.String,
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(ListLineageIntegrationCollectionResponseSchema),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          to_add: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    identifier: Schema.String,
                    name: Schema.String,
                    type: WatchSelectionTypeSchema,
                    watching: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Collections to start watching' }),
          ),
          to_remove: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'Identifiers of collections to stop watching' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['to_add', 'to_remove'].includes(key)),
          ),
        )
        .annotate({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    json: Schema.toStandardSchemaV1(PostLineageIntegrationWatchSelectionRequestSchema),
    response: Schema.toStandardSchemaV1(GetLineageIntegrationWatchSelectionResponseSchema),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    form: Schema.toStandardSchemaV1(CreateManagedRepositoryRequestRequestSchema),
    json: Schema.toStandardSchemaV1(CreateManagedRepositoryRequestRequestSchema),
    response: Schema.toStandardSchemaV1(RepositoryV3EnvelopedSchema),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        repository_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      include_related: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      profile_ids: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileListResponseSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        key: Schema.String.annotate({
          description:
            'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
        }),
        connection_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The ID of the connection' }),
        credentials_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The ID of the credentials' }),
        extended_attributes_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ID of the extended attributes' }),
        ),
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'key',
              'connection_id',
              'credentials_id',
              'extended_attributes_id',
              'account_id',
              'project_id',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description: 'A profile: a connection, credentials and optional extended attributes.',
      }),
  ),
  json: Schema.toStandardSchemaV1(CreateProfileBodyRequestSchema),
  response: Schema.toStandardSchemaV1(ProfileDetailResponseSchema),
})

export const getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProfileDetailResponseSchema),
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
          }),
        ),
        connection_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
          }),
        ),
        credentials_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
          }),
        ),
        extended_attributes_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ID of the extended attributes. Set to null to unset.' }),
        ),
        id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        account_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
        project_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Read-only, ignored.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'key',
              'connection_id',
              'credentials_id',
              'extended_attributes_id',
              'id',
              'account_id',
              'project_id',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'New values for a profile.' }),
  ),
  json: Schema.toStandardSchemaV1(UpdateProfileBodyRequestSchema),
  response: Schema.toStandardSchemaV1(ProfileDetailResponseSchema),
})

export const getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      project_id__in: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      remote_url: Schema.optionalKey(Schema.String),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RepositoryV3ListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the repo is associated with' }),
      project_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The project the repo is associated with' }),
      ),
      full_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
        }),
      ),
      remote_backend: Schema.optionalKey(
        RemoteBackendEnumSchema.annotate({
          description:
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        }),
      ),
      git_clone_strategy: Schema.optionalKey(
        GitCloneStrategyEnumSchema.annotate({
          description:
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        }),
      ),
      deploy_key_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      repository_credentials_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      github_installation_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      github_webhook_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      private_link_endpoint_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      git_provider_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepositoryV3RequestSchema),
  response: Schema.toStandardSchemaV1(RepositoryV3EnvelopedSchema),
})

export const getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RepositoryV3EnvelopedSchema),
})

export const postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the repo is associated with' }),
      project_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The project the repo is associated with' }),
      ),
      full_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
        }),
      ),
      remote_backend: Schema.optionalKey(
        RemoteBackendEnumSchema.annotate({
          description:
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        }),
      ),
      git_clone_strategy: Schema.optionalKey(
        GitCloneStrategyEnumSchema.annotate({
          description:
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        }),
      ),
      deploy_key_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      repository_credentials_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      github_installation_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      github_webhook_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
      private_link_endpoint_id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      git_provider_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepositoryV3RequestSchema),
  response: Schema.toStandardSchemaV1(RepositoryV3EnvelopedSchema),
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        project_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  })

export const getApiV3AccountsAccountIdScimConfigIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailSCIMConfigResponseSchema),
})

export const postApiV3AccountsAccountIdScimConfigIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
        manual_updates_allowed: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
        scim_controlled_license_type: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['enabled', 'manual_updates_allowed', 'scim_controlled_license_type'].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      }),
  ),
  json: Schema.toStandardSchemaV1(CreateSCIMConfigurationRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailSCIMConfigResponseSchema),
})

export const getApiV3AccountsAccountIdScimConfigTokensIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListSCIMTokenResponseSchema),
})

export const postApiV3AccountsAccountIdScimConfigTokensIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(CreateSCIMTokenRequestRequestSchema),
  json: Schema.toStandardSchemaV1(CreateSCIMTokenRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailCreateSCIMTokenResponseSchema),
})

export const getApiV3AccountsAccountIdScimConfigTokensIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailSCIMTokenResponseSchema),
})

export const deleteApiV3AccountsAccountIdScimConfigTokensIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdScimV2GroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListGroupSCIMResponseSchema),
})

export const postApiV3AccountsAccountIdScimV2GroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrReplaceGroupSCIMRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailGroupSCIMResponseSchema),
})

export const getApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      group_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailGroupSCIMResponseSchema),
})

export const putApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      group_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrReplaceGroupSCIMRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailGroupSCIMResponseSchema),
})

export const deleteApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      group_id: Schema.String,
    }),
  ),
})

export const patchApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      group_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchGroupSCIMRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailGroupSCIMResponseSchema),
})

export const getApiV3AccountsAccountIdScimV2ResourceTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailSCIMListResponseSchema),
})

export const getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      resource_type: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailSCIMResourceTypeResponseSchema),
})

export const getApiV3AccountsAccountIdScimV2SchemasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailSCIMListResponseSchema),
})

export const getApiV3AccountsAccountIdScimV2SchemasSchemaUriHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      schema_uri: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailSCIMResourceTypeResponseSchema),
})

export const getApiV3AccountsAccountIdScimV2ServiceProviderConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiV3AccountsAccountIdScimV2UsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListUserSCIMResponseSchema),
})

export const postApiV3AccountsAccountIdScimV2UsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateUserSCIMRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailUserSCIMResponseSchema),
})

export const getApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailUserSCIMResponseSchema),
})

export const putApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(ReplaceUserSCIMRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailUserSCIMResponseSchema),
})

export const deleteApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.String,
    }),
  ),
})

export const patchApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserSCIMRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailUserSCIMResponseSchema),
})

export const getApiV3AccountsAccountIdSemanticLayerCredentialsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      project_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      state: Schema.Union([
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        Schema.Literals(['active', 'deleted', 'all']),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('active'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SemanticLayerCredentialsListEnvelopedSchema),
})

export const getApiV3AccountsAccountIdServiceTokensIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListServiceTokenResponseSchema),
})

export const postApiV3AccountsAccountIdServiceTokensIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the service token' }),
      permission_grants: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                permission_set: PredefinedPermissionSetSchema,
                project_id: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({
                    description:
                      'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
                  }),
                ),
                writable_environment_categories: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description:
                      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
                  }),
                ),
              }),
            ),
          ),
        ).annotate({ description: 'Permissions to assign to the service token' }),
      ),
      expires_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
        }),
      ),
      service_principal_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
        }),
      ),
      metadata_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Deprecated. Use the metadata_only permission set instead.' }),
      webhooks_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }).annotate({
      description:
        'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateServiceTokenRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailCreateServiceTokenResponseSchema),
})

export const getApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailServiceTokenResponseSchema),
})

export const putApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(UpdateServiceTokenRequestRequestSchema),
  json: Schema.toStandardSchemaV1(UpdateServiceTokenRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailServiceTokenResponseSchema),
})

export const deleteApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        service_token_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(ServiceTokenPermissionListEnvelopedSchema),
  })

export const getApiV3AccountsAccountIdUsersIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      include_related: Schema.optionalKey(Schema.String),
      license_type: Schema.optionalKey(
        Schema.Literals(['analyst', 'developer', 'it', 'read_only']),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      omit_permissions: Schema.optionalKey(Schema.Literals(['0', '1'])),
      order_by: Schema.optionalKey(
        Schema.Literals([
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
      ),
      pk: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      pk__in: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListEnvelopedSchema),
})

export const getApiV3AccountsAccountIdUsersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DetailAccountUserResponseSchema),
})

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceTokenListEnvelopedSchema),
})

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
      ),
      expires_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
        }),
      ),
    }).annotate({
      description: 'Request body for creating an account-scoped personal access token.',
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAccountScopedPATBodyRequestSchema),
  response: Schema.toStandardSchemaV1(DetailCreateAccountScopedPATResponseSchema),
})

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AccountScopedPATResponseEnvelopedSchema),
})

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(AccountScopedPATRotateRequestRequestSchema),
  json: Schema.toStandardSchemaV1(AccountScopedPATRotateRequestRequestSchema),
  response: Schema.toStandardSchemaV1(DetailCreateAccountScopedPATResponseSchema),
})

export const deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdWebhooksEventEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      event_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventResponseEnvelopeSchema),
})

export const getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      event_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhooksReceiptsResponseEnvelopeSchema),
})

export const getApiV3AccountsAccountIdWebhooksReceiptReceiptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      receipt_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GetWebhooksReceiptResponseEnvelopeSchema),
})

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      subscription_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionResponseEnvelopeSchema),
})

export const putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      subscription_id: Schema.String,
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Webhook name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Webhook description' }),
      ),
      event_types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Unknown)),
      ).annotate({ description: 'Event types that trigger this webhook. Must not be empty.' }),
      job_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ).annotate({
          description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
        }),
      ),
      client_url: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Endpoint where events are sent' }),
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ description: 'Whether or not this Webhook is currently active' }),
      http_status_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
        }),
      ),
      dispatched_at: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Timestamp of when the webhook was last dispatched.' }),
      ),
      deactivate_reason: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Reason for deactivation' }),
      ),
      account_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      account_identifier: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateSubscriptionResponseEnvelopeSchema),
})

export const deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      subscription_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteSubscriptionResponseEnvelopeSchema),
})

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        event_id: Schema.String,
        subscription_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(ListWebhooksReceiptsResponseEnvelopeSchema),
  })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        subscription_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(PaginatedWebhooksEventsSchema),
  })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        subscription_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(TestSubscriptionResponseEnvelopeSchema),
  },
)

export const getApiV3AccountsAccountIdWebhooksSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_related: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedWebhooksSubscriptionsSchema),
})

export const postApiV3AccountsAccountIdWebhooksSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Webhook name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Webhook description' }),
      ),
      event_types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Unknown)),
      ).annotate({ description: 'Event types that trigger this webhook. Must not be empty.' }),
      job_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ).annotate({
          description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
        }),
      ),
      client_url: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Endpoint where events are sent' }),
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ description: 'Whether or not this Webhook is currently active' }),
      http_status_code: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
        }),
      ),
      dispatched_at: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Timestamp of when the webhook was last dispatched.' }),
      ),
      deactivate_reason: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Reason for deactivation' }),
      ),
      account_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      account_identifier: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionRequestSchema),
  response: Schema.toStandardSchemaV1(CreateSubscriptionResponseEnvelopeSchema),
})

export const getApiV3AdapterSchemaIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      adapter_version: Schema.Literals([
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
      include_related: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdapterSchemaResponseEnvelopedSchema),
})

export const getApiV3UsersUserIdCredentialsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserCredentialsListEnvelopedSchema),
})

export const postApiV3UsersUserIdCredentialsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the user credentials are associated with' }),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The user the user credentials are associated with' }),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The project the user credentials are associated with' }),
      credentials_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The credentials the user is associated with' }),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserCredentialsRequestSchema),
  response: Schema.toStandardSchemaV1(UserCredentialsEnvelopedSchema),
})

export const getApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include_related: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserCredentialsListEnvelopedSchema),
})

export const postApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The account the user credentials are associated with' }),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The user the user credentials are associated with' }),
      project_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The project the user credentials are associated with' }),
      credentials_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The credentials the user is associated with' }),
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          jsonSchemaExamples: [1],
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserCredentialsRequestSchema),
  response: Schema.toStandardSchemaV1(UserCredentialsEnvelopedSchema),
})

export const deleteApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})
