import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AvroFileFormatSchema = v.pipe(
  v.partial(v.object({})),
  v.description('AVRO file format configuration.'),
)

export type AvroFileFormat = v.InferOutput<typeof AvroFileFormatSchema>

export const MysqlColumnSchema = v.pipe(
  v.partial(
    v.object({
      collation: v.pipe(v.string(), v.description('Column collation.')),
      column: v.pipe(v.string(), v.description('Column name.')),
      dataType: v.pipe(
        v.string(),
        v.description(
          'The MySQL data type. Full data types list can be found here: https://dev.mysql.com/doc/refman/8.0/en/data-types.html',
        ),
      ),
      length: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column length.'),
      ),
      nullable: v.pipe(
        v.boolean(),
        v.description('Whether or not the column can accept a null value.'),
      ),
      ordinalPosition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ordinal position of the column in the table.'),
      ),
      primaryKey: v.pipe(
        v.boolean(),
        v.description('Whether or not the column represents a primary key.'),
      ),
    }),
  ),
  v.description('MySQL Column.'),
)

export type MysqlColumn = v.InferOutput<typeof MysqlColumnSchema>

export const MysqlTableSchema = v.pipe(
  v.partial(
    v.object({
      mysqlColumns: v.pipe(
        v.array(MysqlColumnSchema),
        v.description(
          'MySQL columns in the database. When unspecified as part of include/exclude objects, includes/excludes everything.',
        ),
      ),
      table: v.pipe(v.string(), v.description('Table name.')),
    }),
  ),
  v.description('MySQL table.'),
)

export type MysqlTable = v.InferOutput<typeof MysqlTableSchema>

export const MysqlDatabaseSchema = v.pipe(
  v.partial(
    v.object({
      database: v.pipe(v.string(), v.description('Database name.')),
      mysqlTables: v.pipe(v.array(MysqlTableSchema), v.description('Tables in the database.')),
    }),
  ),
  v.description('MySQL database.'),
)

export type MysqlDatabase = v.InferOutput<typeof MysqlDatabaseSchema>

export const MysqlRdbmsSchema = v.pipe(
  v.partial(
    v.object({
      mysqlDatabases: v.pipe(
        v.array(MysqlDatabaseSchema),
        v.description('Mysql databases on the server'),
      ),
    }),
  ),
  v.description('MySQL database structure'),
)

export type MysqlRdbms = v.InferOutput<typeof MysqlRdbmsSchema>

export const OracleColumnSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(v.string(), v.description('Column name.')),
      dataType: v.pipe(v.string(), v.description('The Oracle data type.')),
      encoding: v.pipe(v.string(), v.description('Column encoding.')),
      length: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column length.'),
      ),
      nullable: v.pipe(
        v.boolean(),
        v.description('Whether or not the column can accept a null value.'),
      ),
      ordinalPosition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ordinal position of the column in the table.'),
      ),
      precision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column precision.'),
      ),
      primaryKey: v.pipe(
        v.boolean(),
        v.description('Whether or not the column represents a primary key.'),
      ),
      scale: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column scale.'),
      ),
    }),
  ),
  v.description('Oracle Column.'),
)

export type OracleColumn = v.InferOutput<typeof OracleColumnSchema>

export const OracleTableSchema = v.pipe(
  v.partial(
    v.object({
      oracleColumns: v.pipe(
        v.array(OracleColumnSchema),
        v.description(
          'Oracle columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
        ),
      ),
      table: v.pipe(v.string(), v.description('Table name.')),
    }),
  ),
  v.description('Oracle table.'),
)

export type OracleTable = v.InferOutput<typeof OracleTableSchema>

export const OracleSchemaSchema = v.pipe(
  v.partial(
    v.object({
      oracleTables: v.pipe(v.array(OracleTableSchema), v.description('Tables in the schema.')),
      schema: v.pipe(v.string(), v.description('Schema name.')),
    }),
  ),
  v.description('Oracle schema.'),
)

export type OracleSchema = v.InferOutput<typeof OracleSchemaSchema>

export const OracleRdbmsSchema = v.pipe(
  v.partial(
    v.object({
      oracleSchemas: v.pipe(
        v.array(OracleSchemaSchema),
        v.description('Oracle schemas/databases in the database server.'),
      ),
    }),
  ),
  v.description('Oracle database structure.'),
)

export type OracleRdbms = v.InferOutput<typeof OracleRdbmsSchema>

export const PostgresqlColumnSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(v.string(), v.description('Column name.')),
      dataType: v.pipe(v.string(), v.description('The PostgreSQL data type.')),
      length: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column length.'),
      ),
      nullable: v.pipe(
        v.boolean(),
        v.description('Whether or not the column can accept a null value.'),
      ),
      ordinalPosition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ordinal position of the column in the table.'),
      ),
      precision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column precision.'),
      ),
      primaryKey: v.pipe(
        v.boolean(),
        v.description('Whether or not the column represents a primary key.'),
      ),
      scale: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column scale.'),
      ),
    }),
  ),
  v.description('PostgreSQL Column.'),
)

export type PostgresqlColumn = v.InferOutput<typeof PostgresqlColumnSchema>

export const PostgresqlTableSchema = v.pipe(
  v.partial(
    v.object({
      postgresqlColumns: v.pipe(
        v.array(PostgresqlColumnSchema),
        v.description(
          'PostgreSQL columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
        ),
      ),
      table: v.pipe(v.string(), v.description('Table name.')),
    }),
  ),
  v.description('PostgreSQL table.'),
)

export type PostgresqlTable = v.InferOutput<typeof PostgresqlTableSchema>

export const PostgresqlSchemaSchema = v.pipe(
  v.partial(
    v.object({
      postgresqlTables: v.pipe(
        v.array(PostgresqlTableSchema),
        v.description('Tables in the schema.'),
      ),
      schema: v.pipe(v.string(), v.description('Schema name.')),
    }),
  ),
  v.description('PostgreSQL schema.'),
)

export type PostgresqlSchema = v.InferOutput<typeof PostgresqlSchemaSchema>

export const PostgresqlRdbmsSchema = v.pipe(
  v.partial(
    v.object({
      postgresqlSchemas: v.pipe(
        v.array(PostgresqlSchemaSchema),
        v.description('PostgreSQL schemas in the database server.'),
      ),
    }),
  ),
  v.description('PostgreSQL database structure.'),
)

export type PostgresqlRdbms = v.InferOutput<typeof PostgresqlRdbmsSchema>

export const BackfillAllStrategySchema = v.pipe(
  v.partial(
    v.object({
      mysqlExcludedObjects: v.pipe(
        MysqlRdbmsSchema,
        v.description('MySQL data source objects to avoid backfilling.'),
      ),
      oracleExcludedObjects: v.pipe(
        OracleRdbmsSchema,
        v.description('Oracle data source objects to avoid backfilling.'),
      ),
      postgresqlExcludedObjects: v.pipe(
        PostgresqlRdbmsSchema,
        v.description('PostgreSQL data source objects to avoid backfilling.'),
      ),
    }),
  ),
  v.description(
    "Backfill strategy to automatically backfill the Stream's objects. Specific objects can be excluded.",
  ),
)

export type BackfillAllStrategy = v.InferOutput<typeof BackfillAllStrategySchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Additional information about the error.'),
      ),
      errorTime: v.pipe(v.string(), v.description('The time when the error occurred.')),
      errorUuid: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this specific error, allowing it to be traced throughout the system in logs and API responses.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('A message containing more information about the error that occurred.'),
      ),
      reason: v.pipe(v.string(), v.description('A title that explains the reason for the error.')),
    }),
  ),
  v.description('Represent a user-facing Error.'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const BackfillJobSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Output only. Errors which caused the backfill job to fail.'),
        v.metadata({ readOnly: true }),
      ),
      lastEndTime: v.pipe(
        v.string(),
        v.description("Output only. Backfill job's end time."),
        v.metadata({ readOnly: true }),
      ),
      lastStartTime: v.pipe(
        v.string(),
        v.description("Output only. Backfill job's start time."),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'NOT_STARTED',
          'PENDING',
          'ACTIVE',
          'STOPPED',
          'FAILED',
          'COMPLETED',
          'UNSUPPORTED',
        ]),
        v.description('Backfill job state.'),
      ),
      trigger: v.pipe(
        v.picklist(['TRIGGER_UNSPECIFIED', 'AUTOMATIC', 'MANUAL']),
        v.description("Backfill job's triggering reason."),
      ),
    }),
  ),
  v.description('Represents a backfill job on a specific stream object.'),
)

export type BackfillJob = v.InferOutput<typeof BackfillJobSchema>

export const BackfillNoneStrategySchema = v.pipe(
  v.partial(v.object({})),
  v.description("Backfill strategy to disable automatic backfill for the Stream's objects."),
)

export type BackfillNoneStrategy = v.InferOutput<typeof BackfillNoneStrategySchema>

export const SingleTargetDatasetSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.pipe(v.string(), v.description('The dataset ID of the target dataset.')),
    }),
  ),
  v.description('A single target dataset to which all data will be streamed.'),
)

export type SingleTargetDataset = v.InferOutput<typeof SingleTargetDatasetSchema>

export const DatasetTemplateSchema = v.pipe(
  v.partial(
    v.object({
      datasetIdPrefix: v.pipe(
        v.string(),
        v.description(
          'If supplied, every created dataset will have its name prefixed by the provided value. The prefix and name will be separated by an underscore. i.e. _.',
        ),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key. i.e. projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{cryptoKey}. See https://cloud.google.com/bigquery/docs/customer-managed-encryption for more information.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Required. The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
        ),
      ),
    }),
  ),
  v.description('Dataset template used for dynamic dataset creation.'),
)

export type DatasetTemplate = v.InferOutput<typeof DatasetTemplateSchema>

export const SourceHierarchyDatasetsSchema = v.pipe(
  v.partial(
    v.object({
      datasetTemplate: v.pipe(
        DatasetTemplateSchema,
        v.description('The dataset template to use for dynamic dataset creation.'),
      ),
    }),
  ),
  v.description(
    'Destination datasets are created so that hierarchy of the destination data objects matches the source hierarchy.',
  ),
)

export type SourceHierarchyDatasets = v.InferOutput<typeof SourceHierarchyDatasetsSchema>

export const BigQueryDestinationConfigSchema = v.pipe(
  v.partial(
    v.object({
      dataFreshness: v.pipe(
        v.string(),
        v.description(
          'The guaranteed data freshness (in seconds) when querying tables created by the stream. Editing this field will only affect new tables created in the future, but existing tables will not be impacted. Lower values mean that queries will return fresher data, but may result in higher cost.',
        ),
      ),
      singleTargetDataset: v.pipe(
        SingleTargetDatasetSchema,
        v.description('Single destination dataset.'),
      ),
      sourceHierarchyDatasets: v.pipe(
        SourceHierarchyDatasetsSchema,
        v.description('Source hierarchy datasets.'),
      ),
    }),
  ),
  v.description('BigQuery destination configuration'),
)

export type BigQueryDestinationConfig = v.InferOutput<typeof BigQueryDestinationConfigSchema>

export const BigQueryProfileSchema = v.pipe(
  v.partial(v.object({})),
  v.description('BigQuery warehouse profile.'),
)

export type BigQueryProfile = v.InferOutput<typeof BigQueryProfileSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const ForwardSshTunnelConnectivitySchema = v.pipe(
  v.partial(
    v.object({
      hostname: v.pipe(v.string(), v.description('Required. Hostname for the SSH tunnel.')),
      password: v.pipe(v.string(), v.description('Input only. SSH password.')),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Port for the SSH tunnel, default value is 22.'),
      ),
      privateKey: v.pipe(v.string(), v.description('Input only. SSH private key.')),
      username: v.pipe(v.string(), v.description('Required. Username for the SSH tunnel.')),
    }),
  ),
  v.description('Forward SSH Tunnel connectivity.'),
)

export type ForwardSshTunnelConnectivity = v.InferOutput<typeof ForwardSshTunnelConnectivitySchema>

export const GcsProfileSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(v.string(), v.description('Required. The Cloud Storage bucket name.')),
      rootPath: v.pipe(v.string(), v.description('The root path inside the Cloud Storage bucket.')),
    }),
  ),
  v.description('Cloud Storage bucket profile.'),
)

export type GcsProfile = v.InferOutput<typeof GcsProfileSchema>

export const MysqlSslConfigSchema = v.pipe(
  v.partial(
    v.object({
      caCertificate: v.pipe(
        v.string(),
        v.description(
          "Input only. PEM-encoded certificate of the CA that signed the source database server's certificate.",
        ),
      ),
      caCertificateSet: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the ca_certificate field is set.'),
        v.metadata({ readOnly: true }),
      ),
      clientCertificate: v.pipe(
        v.string(),
        v.description(
          "Input only. PEM-encoded certificate that will be used by the replica to authenticate against the source database server. If this field is used then the 'client_key' and the 'ca_certificate' fields are mandatory.",
        ),
      ),
      clientCertificateSet: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the client_certificate field is set.'),
        v.metadata({ readOnly: true }),
      ),
      clientKey: v.pipe(
        v.string(),
        v.description(
          "Input only. PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' and the 'ca_certificate' fields are mandatory.",
        ),
      ),
      clientKeySet: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates whether the client_key field is set.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('MySQL SSL configuration information.'),
)

export type MysqlSslConfig = v.InferOutput<typeof MysqlSslConfigSchema>

export const MysqlProfileSchema = v.pipe(
  v.partial(
    v.object({
      hostname: v.pipe(v.string(), v.description('Required. Hostname for the MySQL connection.')),
      password: v.pipe(
        v.string(),
        v.description('Required. Input only. Password for the MySQL connection.'),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Port for the MySQL connection, default value is 3306.'),
      ),
      sslConfig: v.pipe(
        MysqlSslConfigSchema,
        v.description('SSL configuration for the MySQL connection.'),
      ),
      username: v.pipe(v.string(), v.description('Required. Username for the MySQL connection.')),
    }),
  ),
  v.description('MySQL database profile.'),
)

export type MysqlProfile = v.InferOutput<typeof MysqlProfileSchema>

export const OracleProfileSchema = v.pipe(
  v.partial(
    v.object({
      connectionAttributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Connection string attributes'),
      ),
      databaseService: v.pipe(
        v.string(),
        v.description('Required. Database for the Oracle connection.'),
      ),
      hostname: v.pipe(v.string(), v.description('Required. Hostname for the Oracle connection.')),
      password: v.pipe(v.string(), v.description('Required. Password for the Oracle connection.')),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Port for the Oracle connection, default value is 1521.'),
      ),
      username: v.pipe(v.string(), v.description('Required. Username for the Oracle connection.')),
    }),
  ),
  v.description('Oracle database profile.'),
)

export type OracleProfile = v.InferOutput<typeof OracleProfileSchema>

export const PostgresqlProfileSchema = v.pipe(
  v.partial(
    v.object({
      database: v.pipe(
        v.string(),
        v.description('Required. Database for the PostgreSQL connection.'),
      ),
      hostname: v.pipe(
        v.string(),
        v.description('Required. Hostname for the PostgreSQL connection.'),
      ),
      password: v.pipe(
        v.string(),
        v.description('Required. Password for the PostgreSQL connection.'),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Port for the PostgreSQL connection, default value is 5432.'),
      ),
      username: v.pipe(
        v.string(),
        v.description('Required. Username for the PostgreSQL connection.'),
      ),
    }),
  ),
  v.description('PostgreSQL database profile.'),
)

export type PostgresqlProfile = v.InferOutput<typeof PostgresqlProfileSchema>

export const PrivateConnectivitySchema = v.pipe(
  v.partial(
    v.object({
      privateConnection: v.pipe(
        v.string(),
        v.description(
          'Required. A reference to a private connection resource. Format: `projects/{project}/locations/{location}/privateConnections/{name}`',
        ),
      ),
    }),
  ),
  v.description('Private Connectivity'),
)

export type PrivateConnectivity = v.InferOutput<typeof PrivateConnectivitySchema>

export const StaticServiceIpConnectivitySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Static IP address connectivity. Used when the source database is configured to allow incoming connections from the Datastream public IP addresses for the region specified in the connection profile.',
  ),
)

export type StaticServiceIpConnectivity = v.InferOutput<typeof StaticServiceIpConnectivitySchema>

export const ConnectionProfileSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryProfile: v.pipe(
        BigQueryProfileSchema,
        v.description('BigQuery Connection Profile configuration.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The create time of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Required. Display name.')),
      forwardSshConnectivity: v.pipe(
        ForwardSshTunnelConnectivitySchema,
        v.description('Forward SSH tunnel connectivity.'),
      ),
      gcsProfile: v.pipe(
        GcsProfileSchema,
        v.description('Cloud Storage ConnectionProfile configuration.'),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels.')),
      mysqlProfile: v.pipe(
        MysqlProfileSchema,
        v.description('MySQL ConnectionProfile configuration.'),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The resource's name."),
        v.metadata({ readOnly: true }),
      ),
      oracleProfile: v.pipe(
        OracleProfileSchema,
        v.description('Oracle ConnectionProfile configuration.'),
      ),
      postgresqlProfile: v.pipe(
        PostgresqlProfileSchema,
        v.description('PostgreSQL Connection Profile configuration.'),
      ),
      privateConnectivity: v.pipe(
        PrivateConnectivitySchema,
        v.description('Private connectivity.'),
      ),
      staticServiceIpConnectivity: v.pipe(
        StaticServiceIpConnectivitySchema,
        v.description('Static Service IP connectivity.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The update time of the resource.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A set of reusable connection configurations to be used as a source or destination for a stream.',
  ),
)

export type ConnectionProfile = v.InferOutput<typeof ConnectionProfileSchema>

export const JsonFileFormatSchema = v.pipe(
  v.partial(
    v.object({
      compression: v.pipe(
        v.picklist(['JSON_COMPRESSION_UNSPECIFIED', 'NO_COMPRESSION', 'GZIP']),
        v.description('Compression of the loaded JSON file.'),
      ),
      schemaFileFormat: v.pipe(
        v.picklist(['SCHEMA_FILE_FORMAT_UNSPECIFIED', 'NO_SCHEMA_FILE', 'AVRO_SCHEMA_FILE']),
        v.description('The schema file format along JSON data files.'),
      ),
    }),
  ),
  v.description('JSON file format configuration.'),
)

export type JsonFileFormat = v.InferOutput<typeof JsonFileFormatSchema>

export const GcsDestinationConfigSchema = v.pipe(
  v.partial(
    v.object({
      avroFileFormat: v.pipe(
        AvroFileFormatSchema,
        v.description('AVRO file format configuration.'),
      ),
      fileRotationInterval: v.pipe(
        v.string(),
        v.description(
          'The maximum duration for which new events are added before a file is closed and a new file is created.',
        ),
      ),
      fileRotationMb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum file size to be saved in the bucket.'),
      ),
      jsonFileFormat: v.pipe(
        JsonFileFormatSchema,
        v.description('JSON file format configuration.'),
      ),
      path: v.pipe(
        v.string(),
        v.description('Path inside the Cloud Storage bucket to write data to.'),
      ),
    }),
  ),
  v.description('Google Cloud Storage destination configuration'),
)

export type GcsDestinationConfig = v.InferOutput<typeof GcsDestinationConfigSchema>

export const DestinationConfigSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDestinationConfig: v.pipe(
        BigQueryDestinationConfigSchema,
        v.description('BigQuery destination configuration.'),
      ),
      destinationConnectionProfile: v.pipe(
        v.string(),
        v.description(
          'Required. Destination connection profile resource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
        ),
      ),
      gcsDestinationConfig: v.pipe(
        GcsDestinationConfigSchema,
        v.description('A configuration for how data should be loaded to Cloud Storage.'),
      ),
    }),
  ),
  v.description('The configuration of the stream destination.'),
)

export type DestinationConfig = v.InferOutput<typeof DestinationConfigSchema>

export const DiscoverConnectionProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectionProfile: v.pipe(
        ConnectionProfileSchema,
        v.description('An ad-hoc connection profile configuration.'),
      ),
      connectionProfileName: v.pipe(
        v.string(),
        v.description('A reference to an existing connection profile.'),
      ),
      fullHierarchy: v.pipe(
        v.boolean(),
        v.description(
          'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
        ),
      ),
      hierarchyDepth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of hierarchy levels below the current level to be retrieved.'),
      ),
      mysqlRdbms: v.pipe(
        MysqlRdbmsSchema,
        v.description('MySQL RDBMS to enrich with child data objects and metadata.'),
      ),
      oracleRdbms: v.pipe(
        OracleRdbmsSchema,
        v.description('Oracle RDBMS to enrich with child data objects and metadata.'),
      ),
      postgresqlRdbms: v.pipe(
        PostgresqlRdbmsSchema,
        v.description('PostgreSQL RDBMS to enrich with child data objects and metadata.'),
      ),
    }),
  ),
  v.description("Request message for 'discover' ConnectionProfile request."),
)

export type DiscoverConnectionProfileRequest = v.InferOutput<
  typeof DiscoverConnectionProfileRequestSchema
>

export const DiscoverConnectionProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      mysqlRdbms: v.pipe(MysqlRdbmsSchema, v.description('Enriched MySQL RDBMS object.')),
      oracleRdbms: v.pipe(OracleRdbmsSchema, v.description('Enriched Oracle RDBMS object.')),
      postgresqlRdbms: v.pipe(
        PostgresqlRdbmsSchema,
        v.description('Enriched PostgreSQL RDBMS object.'),
      ),
    }),
  ),
  v.description('Response from a discover request.'),
)

export type DiscoverConnectionProfileResponse = v.InferOutput<
  typeof DiscoverConnectionProfileResponseSchema
>

export const DropLargeObjectsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Configuration to drop large object values.'),
)

export type DropLargeObjects = v.InferOutput<typeof DropLargeObjectsSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FetchStaticIpsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      staticIps: v.pipe(v.array(v.string()), v.description('list of static ips by account')),
    }),
  ),
  v.description("Response message for a 'FetchStaticIps' response."),
)

export type FetchStaticIpsResponse = v.InferOutput<typeof FetchStaticIpsResponseSchema>

export const ListConnectionProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      connectionProfiles: v.pipe(
        v.array(ConnectionProfileSchema),
        v.description('List of connection profiles.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for listing connection profiles.'),
)

export type ListConnectionProfilesResponse = v.InferOutput<
  typeof ListConnectionProfilesResponseSchema
>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const VpcPeeringConfigSchema = v.pipe(
  v.partial(
    v.object({
      subnet: v.pipe(
        v.string(),
        v.description('Required. A free subnet for peering. (CIDR of /29)'),
      ),
      vpc: v.pipe(
        v.string(),
        v.description(
          'Required. Fully qualified name of the VPC that Datastream will peer to. Format: `projects/{project}/global/{networks}/{name}`',
        ),
      ),
    }),
  ),
  v.description(
    "The VPC Peering configuration is used to create VPC peering between Datastream and the consumer's VPC.",
  ),
)

export type VpcPeeringConfig = v.InferOutput<typeof VpcPeeringConfigSchema>

export const PrivateConnectionSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The create time of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Required. Display name.')),
      error: v.pipe(
        ErrorSchema,
        v.description(
          'Output only. In case of error, the details of the error in a user-friendly format.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels.')),
      name: v.pipe(
        v.string(),
        v.description("Output only. The resource's name."),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'CREATING',
          'CREATED',
          'FAILED',
          'DELETING',
          'FAILED_TO_DELETE',
        ]),
        v.description('Output only. The state of the Private Connection.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The update time of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      vpcPeeringConfig: v.pipe(VpcPeeringConfigSchema, v.description('VPC Peering Config.')),
    }),
  ),
  v.description(
    "The PrivateConnection resource is used to establish private connectivity between Datastream and a customer's network.",
  ),
)

export type PrivateConnection = v.InferOutput<typeof PrivateConnectionSchema>

export const ListPrivateConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      privateConnections: v.pipe(
        v.array(PrivateConnectionSchema),
        v.description('List of private connectivity configurations.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response containing a list of private connection configurations.'),
)

export type ListPrivateConnectionsResponse = v.InferOutput<
  typeof ListPrivateConnectionsResponseSchema
>

export const RouteSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The create time of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      destinationAddress: v.pipe(
        v.string(),
        v.description('Required. Destination address for connection'),
      ),
      destinationPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Destination port for connection'),
      ),
      displayName: v.pipe(v.string(), v.description('Required. Display name.')),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels.')),
      name: v.pipe(
        v.string(),
        v.description("Output only. The resource's name."),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The update time of the resource.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'The route resource is the child of the private connection resource, used for defining a route for a private connection.',
  ),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const ListRoutesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      routes: v.pipe(v.array(RouteSchema), v.description('List of Routes.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Route list response.'),
)

export type ListRoutesResponse = v.InferOutput<typeof ListRoutesResponseSchema>

export const MysqlObjectIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      database: v.pipe(v.string(), v.description('Required. The database name.')),
      table: v.pipe(v.string(), v.description('Required. The table name.')),
    }),
  ),
  v.description('Mysql data source object identifier.'),
)

export type MysqlObjectIdentifier = v.InferOutput<typeof MysqlObjectIdentifierSchema>

export const OracleObjectIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      schema: v.pipe(v.string(), v.description('Required. The schema name.')),
      table: v.pipe(v.string(), v.description('Required. The table name.')),
    }),
  ),
  v.description('Oracle data source object identifier.'),
)

export type OracleObjectIdentifier = v.InferOutput<typeof OracleObjectIdentifierSchema>

export const PostgresqlObjectIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      schema: v.pipe(v.string(), v.description('Required. The schema name.')),
      table: v.pipe(v.string(), v.description('Required. The table name.')),
    }),
  ),
  v.description('PostgreSQL data source object identifier.'),
)

export type PostgresqlObjectIdentifier = v.InferOutput<typeof PostgresqlObjectIdentifierSchema>

export const SourceObjectIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      mysqlIdentifier: v.pipe(
        MysqlObjectIdentifierSchema,
        v.description('Mysql data source object identifier.'),
      ),
      oracleIdentifier: v.pipe(
        OracleObjectIdentifierSchema,
        v.description('Oracle data source object identifier.'),
      ),
      postgresqlIdentifier: v.pipe(
        PostgresqlObjectIdentifierSchema,
        v.description('PostgreSQL data source object identifier.'),
      ),
    }),
  ),
  v.description('Represents an identifier of an object in the data source.'),
)

export type SourceObjectIdentifier = v.InferOutput<typeof SourceObjectIdentifierSchema>

export const StreamObjectSchema = v.pipe(
  v.partial(
    v.object({
      backfillJob: v.pipe(
        BackfillJobSchema,
        v.description('The latest backfill job that was initiated for the stream object.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation time of the object.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Required. Display name.')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Output only. Active errors on the object.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The object resource's name."),
        v.metadata({ readOnly: true }),
      ),
      sourceObject: v.pipe(
        SourceObjectIdentifierSchema,
        v.description('The object identifier in the data source.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update time of the object.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A specific stream object (e.g a specific DB table).'),
)

export type StreamObject = v.InferOutput<typeof StreamObjectSchema>

export const ListStreamObjectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token, which can be sent as `page_token` to retrieve the next page.'),
      ),
      streamObjects: v.pipe(v.array(StreamObjectSchema), v.description('List of stream objects.')),
    }),
  ),
  v.description('Response containing the objects for a stream.'),
)

export type ListStreamObjectsResponse = v.InferOutput<typeof ListStreamObjectsResponseSchema>

export const MysqlSourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      excludeObjects: v.pipe(
        MysqlRdbmsSchema,
        v.description('MySQL objects to exclude from the stream.'),
      ),
      includeObjects: v.pipe(
        MysqlRdbmsSchema,
        v.description('MySQL objects to retrieve from the source.'),
      ),
      maxConcurrentBackfillTasks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
        ),
      ),
      maxConcurrentCdcTasks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Maximum number of concurrent CDC tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
        ),
      ),
    }),
  ),
  v.description('MySQL source configuration'),
)

export type MysqlSourceConfig = v.InferOutput<typeof MysqlSourceConfigSchema>

export const StreamLargeObjectsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Configuration to stream large object values.'),
)

export type StreamLargeObjects = v.InferOutput<typeof StreamLargeObjectsSchema>

export const OracleSourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      dropLargeObjects: v.pipe(DropLargeObjectsSchema, v.description('Drop large object values.')),
      excludeObjects: v.pipe(
        OracleRdbmsSchema,
        v.description('Oracle objects to exclude from the stream.'),
      ),
      includeObjects: v.pipe(
        OracleRdbmsSchema,
        v.description('Oracle objects to include in the stream.'),
      ),
      maxConcurrentBackfillTasks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Maximum number of concurrent backfill tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
        ),
      ),
      maxConcurrentCdcTasks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Maximum number of concurrent CDC tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
        ),
      ),
      streamLargeObjects: v.pipe(
        StreamLargeObjectsSchema,
        v.description('Stream large object values. NOTE: This feature is currently experimental.'),
      ),
    }),
  ),
  v.description('Oracle data source configuration'),
)

export type OracleSourceConfig = v.InferOutput<typeof OracleSourceConfigSchema>

export const PostgresqlSourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      excludeObjects: v.pipe(
        PostgresqlRdbmsSchema,
        v.description('PostgreSQL objects to exclude from the stream.'),
      ),
      includeObjects: v.pipe(
        PostgresqlRdbmsSchema,
        v.description('PostgreSQL objects to include in the stream.'),
      ),
      maxConcurrentBackfillTasks: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
        ),
      ),
      publication: v.pipe(
        v.string(),
        v.description(
          "Required. The name of the publication that includes the set of all tables that are defined in the stream's include_objects.",
        ),
      ),
      replicationSlot: v.pipe(
        v.string(),
        v.description(
          "Required. Immutable. The name of the logical replication slot that's configured with the pgoutput plugin.",
        ),
      ),
    }),
  ),
  v.description('PostgreSQL data source configuration'),
)

export type PostgresqlSourceConfig = v.InferOutput<typeof PostgresqlSourceConfigSchema>

export const SourceConfigSchema = v.pipe(
  v.partial(
    v.object({
      mysqlSourceConfig: v.pipe(
        MysqlSourceConfigSchema,
        v.description('MySQL data source configuration.'),
      ),
      oracleSourceConfig: v.pipe(
        OracleSourceConfigSchema,
        v.description('Oracle data source configuration.'),
      ),
      postgresqlSourceConfig: v.pipe(
        PostgresqlSourceConfigSchema,
        v.description('PostgreSQL data source configuration.'),
      ),
      sourceConnectionProfile: v.pipe(
        v.string(),
        v.description(
          'Required. Source connection profile resoource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
        ),
      ),
    }),
  ),
  v.description('The configuration of the stream source.'),
)

export type SourceConfig = v.InferOutput<typeof SourceConfigSchema>

export const StreamSchema = v.pipe(
  v.partial(
    v.object({
      backfillAll: v.pipe(
        BackfillAllStrategySchema,
        v.description(
          'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
        ),
      ),
      backfillNone: v.pipe(
        BackfillNoneStrategySchema,
        v.description('Do not automatically backfill any objects.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation time of the stream.'),
        v.metadata({ readOnly: true }),
      ),
      customerManagedEncryptionKey: v.pipe(
        v.string(),
        v.description(
          'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
        ),
      ),
      destinationConfig: v.pipe(
        DestinationConfigSchema,
        v.description('Required. Destination connection profile configuration.'),
      ),
      displayName: v.pipe(v.string(), v.description('Required. Display name.')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Output only. Errors on the Stream.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels.')),
      name: v.pipe(
        v.string(),
        v.description("Output only. The stream's name."),
        v.metadata({ readOnly: true }),
      ),
      sourceConfig: v.pipe(
        SourceConfigSchema,
        v.description('Required. Source connection profile configuration.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'NOT_STARTED',
          'RUNNING',
          'PAUSED',
          'MAINTENANCE',
          'FAILED',
          'FAILED_PERMANENTLY',
          'STARTING',
          'DRAINING',
        ]),
        v.description('The state of the stream.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update time of the stream.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A resource representing streaming data from a source to a destination.'),
)

export type Stream = v.InferOutput<typeof StreamSchema>

export const ListStreamsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      streams: v.pipe(v.array(StreamSchema), v.description('List of streams')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response message for listing streams.'),
)

export type ListStreamsResponse = v.InferOutput<typeof ListStreamsResponseSchema>

export const LookupStreamObjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      sourceObjectIdentifier: v.pipe(
        SourceObjectIdentifierSchema,
        v.description('Required. The source object identifier which maps to the stream object.'),
      ),
    }),
  ),
  v.description('Request for looking up a specific stream object by its source object identifier.'),
)

export type LookupStreamObjectRequest = v.InferOutput<typeof LookupStreamObjectRequestSchema>

export const ValidationMessageSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('A custom code identifying this specific message.')),
      level: v.pipe(
        v.picklist(['LEVEL_UNSPECIFIED', 'WARNING', 'ERROR']),
        v.description('Message severity level (warning or error).'),
      ),
      message: v.pipe(v.string(), v.description('The result of the validation.')),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Additional metadata related to the result.'),
      ),
    }),
  ),
  v.description('Represent user-facing validation result message.'),
)

export type ValidationMessage = v.InferOutput<typeof ValidationMessageSchema>

export const ValidationSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('A custom code identifying this validation.')),
      description: v.pipe(v.string(), v.description('A short description of the validation.')),
      message: v.pipe(
        v.array(ValidationMessageSchema),
        v.description('Messages reflecting the validation results.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NOT_EXECUTED', 'FAILED', 'PASSED']),
        v.description('Validation execution status.'),
      ),
    }),
  ),
  v.description('A validation to perform on a stream.'),
)

export type Validation = v.InferOutput<typeof ValidationSchema>

export const ValidationResultSchema = v.pipe(
  v.partial(
    v.object({
      validations: v.pipe(
        v.array(ValidationSchema),
        v.description(
          'A list of validations (includes both executed as well as not executed validations).',
        ),
      ),
    }),
  ),
  v.description('Contains the current validation results.'),
)

export type ValidationResult = v.InferOutput<typeof ValidationResultSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      validationResult: v.pipe(
        ValidationResultSchema,
        v.description('Output only. Results of executed validations if there are any.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const StartBackfillJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for manually initiating a backfill job for a specific stream object.'),
)

export type StartBackfillJobRequest = v.InferOutput<typeof StartBackfillJobRequestSchema>

export const StartBackfillJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        StreamObjectSchema,
        v.description('The stream object resource a backfill job was started for.'),
      ),
    }),
  ),
  v.description('Response for manually initiating a backfill job for a specific stream object.'),
)

export type StartBackfillJobResponse = v.InferOutput<typeof StartBackfillJobResponseSchema>

export const StopBackfillJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Request for manually stopping a running backfill job for a specific stream object.',
  ),
)

export type StopBackfillJobRequest = v.InferOutput<typeof StopBackfillJobRequestSchema>

export const StopBackfillJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        StreamObjectSchema,
        v.description('The stream object resource the backfill job was stopped for.'),
      ),
    }),
  ),
  v.description('Response for manually stop a backfill job for a specific stream object.'),
)

export type StopBackfillJobResponse = v.InferOutput<typeof StopBackfillJobResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: StreamObjectSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestId: v.string(),
      updateMask: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: StreamSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1NameFetchStaticIpsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: FetchStaticIpsResponseSchema,
})

export const postV1ObjectStartBackfillJobHandler = defineHandler({
  param: v.object({ object: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StartBackfillJobRequestSchema,
  response: StartBackfillJobResponseSchema,
})

export const postV1ObjectStopBackfillJobHandler = defineHandler({
  param: v.object({ object: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StopBackfillJobRequestSchema,
  response: StopBackfillJobResponseSchema,
})

export const getV1ParentConnectionProfilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListConnectionProfilesResponseSchema,
})

export const postV1ParentConnectionProfilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      connectionProfileId: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ConnectionProfileSchema,
  response: OperationSchema,
})

export const postV1ParentConnectionProfilesDiscoverHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DiscoverConnectionProfileRequestSchema,
  response: DiscoverConnectionProfileResponseSchema,
})

export const getV1ParentObjectsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListStreamObjectsResponseSchema,
})

export const postV1ParentObjectsLookupHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LookupStreamObjectRequestSchema,
  response: StreamObjectSchema,
})

export const getV1ParentPrivateConnectionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPrivateConnectionsResponseSchema,
})

export const postV1ParentPrivateConnectionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      privateConnectionId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: PrivateConnectionSchema,
  response: OperationSchema,
})

export const getV1ParentRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRoutesResponseSchema,
})

export const postV1ParentRoutesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      routeId: v.string(),
    }),
  ),
  json: RouteSchema,
  response: OperationSchema,
})

export const getV1ParentStreamsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListStreamsResponseSchema,
})

export const postV1ParentStreamsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestId: v.string(),
      streamId: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: StreamSchema,
  response: OperationSchema,
})
