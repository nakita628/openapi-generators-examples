import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AvroFileFormatSchema = Schema.Struct({}).annotate({
  description: 'AVRO file format configuration.',
})

export type AvroFileFormat = Schema.Schema.Type<typeof AvroFileFormatSchema>

export const MysqlColumnSchema = Schema.Struct({
  collation: Schema.optionalKey(Schema.String.annotate({ description: 'Column collation.' })),
  column: Schema.optionalKey(Schema.String.annotate({ description: 'Column name.' })),
  dataType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MySQL data type. Full data types list can be found here: https://dev.mysql.com/doc/refman/8.0/en/data-types.html',
    }),
  ),
  length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column length.' }),
  ),
  nullable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the column can accept a null value.' }),
  ),
  ordinalPosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ordinal position of the column in the table.',
    }),
  ),
  primaryKey: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the column represents a primary key.' }),
  ),
}).annotate({ description: 'MySQL Column.' })

export type MysqlColumn = Schema.Schema.Type<typeof MysqlColumnSchema>

export const MysqlTableSchema = Schema.Struct({
  mysqlColumns: Schema.optionalKey(
    Schema.Array(MysqlColumnSchema).annotate({
      description:
        'MySQL columns in the database. When unspecified as part of include/exclude objects, includes/excludes everything.',
    }),
  ),
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Table name.' })),
}).annotate({ description: 'MySQL table.' })

export type MysqlTable = Schema.Schema.Type<typeof MysqlTableSchema>

export const MysqlDatabaseSchema = Schema.Struct({
  database: Schema.optionalKey(Schema.String.annotate({ description: 'Database name.' })),
  mysqlTables: Schema.optionalKey(
    Schema.Array(MysqlTableSchema).annotate({ description: 'Tables in the database.' }),
  ),
}).annotate({ description: 'MySQL database.' })

export type MysqlDatabase = Schema.Schema.Type<typeof MysqlDatabaseSchema>

export const MysqlRdbmsSchema = Schema.Struct({
  mysqlDatabases: Schema.optionalKey(
    Schema.Array(MysqlDatabaseSchema).annotate({ description: 'Mysql databases on the server' }),
  ),
}).annotate({ description: 'MySQL database structure' })

export type MysqlRdbms = Schema.Schema.Type<typeof MysqlRdbmsSchema>

export const OracleColumnSchema = Schema.Struct({
  column: Schema.optionalKey(Schema.String.annotate({ description: 'Column name.' })),
  dataType: Schema.optionalKey(Schema.String.annotate({ description: 'The Oracle data type.' })),
  encoding: Schema.optionalKey(Schema.String.annotate({ description: 'Column encoding.' })),
  length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column length.' }),
  ),
  nullable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the column can accept a null value.' }),
  ),
  ordinalPosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ordinal position of the column in the table.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column precision.' }),
  ),
  primaryKey: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the column represents a primary key.' }),
  ),
  scale: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column scale.' }),
  ),
}).annotate({ description: 'Oracle Column.' })

export type OracleColumn = Schema.Schema.Type<typeof OracleColumnSchema>

export const OracleTableSchema = Schema.Struct({
  oracleColumns: Schema.optionalKey(
    Schema.Array(OracleColumnSchema).annotate({
      description:
        'Oracle columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
    }),
  ),
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Table name.' })),
}).annotate({ description: 'Oracle table.' })

export type OracleTable = Schema.Schema.Type<typeof OracleTableSchema>

export const OracleSchemaSchema = Schema.Struct({
  oracleTables: Schema.optionalKey(
    Schema.Array(OracleTableSchema).annotate({ description: 'Tables in the schema.' }),
  ),
  schema: Schema.optionalKey(Schema.String.annotate({ description: 'Schema name.' })),
}).annotate({ description: 'Oracle schema.' })

export type OracleSchema = Schema.Schema.Type<typeof OracleSchemaSchema>

export const OracleRdbmsSchema = Schema.Struct({
  oracleSchemas: Schema.optionalKey(
    Schema.Array(OracleSchemaSchema).annotate({
      description: 'Oracle schemas/databases in the database server.',
    }),
  ),
}).annotate({ description: 'Oracle database structure.' })

export type OracleRdbms = Schema.Schema.Type<typeof OracleRdbmsSchema>

export const PostgresqlColumnSchema = Schema.Struct({
  column: Schema.optionalKey(Schema.String.annotate({ description: 'Column name.' })),
  dataType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The PostgreSQL data type.' }),
  ),
  length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column length.' }),
  ),
  nullable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the column can accept a null value.' }),
  ),
  ordinalPosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ordinal position of the column in the table.',
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column precision.' }),
  ),
  primaryKey: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the column represents a primary key.' }),
  ),
  scale: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Column scale.' }),
  ),
}).annotate({ description: 'PostgreSQL Column.' })

export type PostgresqlColumn = Schema.Schema.Type<typeof PostgresqlColumnSchema>

export const PostgresqlTableSchema = Schema.Struct({
  postgresqlColumns: Schema.optionalKey(
    Schema.Array(PostgresqlColumnSchema).annotate({
      description:
        'PostgreSQL columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
    }),
  ),
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Table name.' })),
}).annotate({ description: 'PostgreSQL table.' })

export type PostgresqlTable = Schema.Schema.Type<typeof PostgresqlTableSchema>

export const PostgresqlSchemaSchema = Schema.Struct({
  postgresqlTables: Schema.optionalKey(
    Schema.Array(PostgresqlTableSchema).annotate({ description: 'Tables in the schema.' }),
  ),
  schema: Schema.optionalKey(Schema.String.annotate({ description: 'Schema name.' })),
}).annotate({ description: 'PostgreSQL schema.' })

export type PostgresqlSchema = Schema.Schema.Type<typeof PostgresqlSchemaSchema>

export const PostgresqlRdbmsSchema = Schema.Struct({
  postgresqlSchemas: Schema.optionalKey(
    Schema.Array(PostgresqlSchemaSchema).annotate({
      description: 'PostgreSQL schemas in the database server.',
    }),
  ),
}).annotate({ description: 'PostgreSQL database structure.' })

export type PostgresqlRdbms = Schema.Schema.Type<typeof PostgresqlRdbmsSchema>

export const BackfillAllStrategySchema = Schema.Struct({
  mysqlExcludedObjects: Schema.optionalKey(
    MysqlRdbmsSchema.annotate({ description: 'MySQL data source objects to avoid backfilling.' }),
  ),
  oracleExcludedObjects: Schema.optionalKey(
    OracleRdbmsSchema.annotate({ description: 'Oracle data source objects to avoid backfilling.' }),
  ),
  postgresqlExcludedObjects: Schema.optionalKey(
    PostgresqlRdbmsSchema.annotate({
      description: 'PostgreSQL data source objects to avoid backfilling.',
    }),
  ),
}).annotate({
  description:
    "Backfill strategy to automatically backfill the Stream's objects. Specific objects can be excluded.",
})

export type BackfillAllStrategy = Schema.Schema.Type<typeof BackfillAllStrategySchema>

export const ErrorSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional information about the error.',
    }),
  ),
  errorTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when the error occurred.' }),
  ),
  errorUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this specific error, allowing it to be traced throughout the system in logs and API responses.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message containing more information about the error that occurred.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'A title that explains the reason for the error.' }),
  ),
}).annotate({ description: 'Represent a user-facing Error.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const BackfillJobSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Output only. Errors which caused the backfill job to fail.',
      readOnly: true,
    }),
  ),
  lastEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Backfill job's end time.",
      readOnly: true,
    }),
  ),
  lastStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Backfill job's start time.",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'NOT_STARTED',
      'PENDING',
      'ACTIVE',
      'STOPPED',
      'FAILED',
      'COMPLETED',
      'UNSUPPORTED',
    ]).annotate({ description: 'Backfill job state.' }),
  ),
  trigger: Schema.optionalKey(
    Schema.Literals(['TRIGGER_UNSPECIFIED', 'AUTOMATIC', 'MANUAL']).annotate({
      description: "Backfill job's triggering reason.",
    }),
  ),
}).annotate({ description: 'Represents a backfill job on a specific stream object.' })

export type BackfillJob = Schema.Schema.Type<typeof BackfillJobSchema>

export const BackfillNoneStrategySchema = Schema.Struct({}).annotate({
  description: "Backfill strategy to disable automatic backfill for the Stream's objects.",
})

export type BackfillNoneStrategy = Schema.Schema.Type<typeof BackfillNoneStrategySchema>

export const SingleTargetDatasetSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dataset ID of the target dataset.' }),
  ),
}).annotate({ description: 'A single target dataset to which all data will be streamed.' })

export type SingleTargetDataset = Schema.Schema.Type<typeof SingleTargetDatasetSchema>

export const DatasetTemplateSchema = Schema.Struct({
  datasetIdPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If supplied, every created dataset will have its name prefixed by the provided value. The prefix and name will be separated by an underscore. i.e. _.',
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key. i.e. projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{cryptoKey}. See https://cloud.google.com/bigquery/docs/customer-managed-encryption for more information.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
    }),
  ),
}).annotate({ description: 'Dataset template used for dynamic dataset creation.' })

export type DatasetTemplate = Schema.Schema.Type<typeof DatasetTemplateSchema>

export const SourceHierarchyDatasetsSchema = Schema.Struct({
  datasetTemplate: Schema.optionalKey(
    DatasetTemplateSchema.annotate({
      description: 'The dataset template to use for dynamic dataset creation.',
    }),
  ),
}).annotate({
  description:
    'Destination datasets are created so that hierarchy of the destination data objects matches the source hierarchy.',
})

export type SourceHierarchyDatasets = Schema.Schema.Type<typeof SourceHierarchyDatasetsSchema>

export const BigQueryDestinationConfigSchema = Schema.Struct({
  dataFreshness: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The guaranteed data freshness (in seconds) when querying tables created by the stream. Editing this field will only affect new tables created in the future, but existing tables will not be impacted. Lower values mean that queries will return fresher data, but may result in higher cost.',
    }),
  ),
  singleTargetDataset: Schema.optionalKey(
    SingleTargetDatasetSchema.annotate({ description: 'Single destination dataset.' }),
  ),
  sourceHierarchyDatasets: Schema.optionalKey(
    SourceHierarchyDatasetsSchema.annotate({ description: 'Source hierarchy datasets.' }),
  ),
}).annotate({ description: 'BigQuery destination configuration' })

export type BigQueryDestinationConfig = Schema.Schema.Type<typeof BigQueryDestinationConfigSchema>

export const BigQueryProfileSchema = Schema.Struct({}).annotate({
  description: 'BigQuery warehouse profile.',
})

export type BigQueryProfile = Schema.Schema.Type<typeof BigQueryProfileSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const ForwardSshTunnelConnectivitySchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Hostname for the SSH tunnel.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Input only. SSH password.' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Port for the SSH tunnel, default value is 22.',
    }),
  ),
  privateKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Input only. SSH private key.' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Username for the SSH tunnel.' }),
  ),
}).annotate({ description: 'Forward SSH Tunnel connectivity.' })

export type ForwardSshTunnelConnectivity = Schema.Schema.Type<
  typeof ForwardSshTunnelConnectivitySchema
>

export const GcsProfileSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The Cloud Storage bucket name.' }),
  ),
  rootPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The root path inside the Cloud Storage bucket.' }),
  ),
}).annotate({ description: 'Cloud Storage bucket profile.' })

export type GcsProfile = Schema.Schema.Type<typeof GcsProfileSchema>

export const MysqlSslConfigSchema = Schema.Struct({
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input only. PEM-encoded certificate of the CA that signed the source database server's certificate.",
    }),
  ),
  caCertificateSet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the ca_certificate field is set.',
      readOnly: true,
    }),
  ),
  clientCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input only. PEM-encoded certificate that will be used by the replica to authenticate against the source database server. If this field is used then the 'client_key' and the 'ca_certificate' fields are mandatory.",
    }),
  ),
  clientCertificateSet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the client_certificate field is set.',
      readOnly: true,
    }),
  ),
  clientKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input only. PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' and the 'ca_certificate' fields are mandatory.",
    }),
  ),
  clientKeySet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates whether the client_key field is set.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'MySQL SSL configuration information.' })

export type MysqlSslConfig = Schema.Schema.Type<typeof MysqlSslConfigSchema>

export const MysqlProfileSchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Hostname for the MySQL connection.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Input only. Password for the MySQL connection.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Port for the MySQL connection, default value is 3306.',
    }),
  ),
  sslConfig: Schema.optionalKey(
    MysqlSslConfigSchema.annotate({ description: 'SSL configuration for the MySQL connection.' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Username for the MySQL connection.' }),
  ),
}).annotate({ description: 'MySQL database profile.' })

export type MysqlProfile = Schema.Schema.Type<typeof MysqlProfileSchema>

export const OracleProfileSchema = Schema.Struct({
  connectionAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Connection string attributes',
    }),
  ),
  databaseService: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Database for the Oracle connection.' }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Hostname for the Oracle connection.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Password for the Oracle connection.' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Port for the Oracle connection, default value is 1521.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Username for the Oracle connection.' }),
  ),
}).annotate({ description: 'Oracle database profile.' })

export type OracleProfile = Schema.Schema.Type<typeof OracleProfileSchema>

export const PostgresqlProfileSchema = Schema.Struct({
  database: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Database for the PostgreSQL connection.' }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Hostname for the PostgreSQL connection.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Password for the PostgreSQL connection.' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Port for the PostgreSQL connection, default value is 5432.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Username for the PostgreSQL connection.' }),
  ),
}).annotate({ description: 'PostgreSQL database profile.' })

export type PostgresqlProfile = Schema.Schema.Type<typeof PostgresqlProfileSchema>

export const PrivateConnectivitySchema = Schema.Struct({
  privateConnection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A reference to a private connection resource. Format: `projects/{project}/locations/{location}/privateConnections/{name}`',
    }),
  ),
}).annotate({ description: 'Private Connectivity' })

export type PrivateConnectivity = Schema.Schema.Type<typeof PrivateConnectivitySchema>

export const StaticServiceIpConnectivitySchema = Schema.Struct({}).annotate({
  description:
    'Static IP address connectivity. Used when the source database is configured to allow incoming connections from the Datastream public IP addresses for the region specified in the connection profile.',
})

export type StaticServiceIpConnectivity = Schema.Schema.Type<
  typeof StaticServiceIpConnectivitySchema
>

export const ConnectionProfileSchema = Schema.Struct({
  bigqueryProfile: Schema.optionalKey(
    BigQueryProfileSchema.annotate({ description: 'BigQuery Connection Profile configuration.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The create time of the resource.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name.' }),
  ),
  forwardSshConnectivity: Schema.optionalKey(
    ForwardSshTunnelConnectivitySchema.annotate({
      description: 'Forward SSH tunnel connectivity.',
    }),
  ),
  gcsProfile: Schema.optionalKey(
    GcsProfileSchema.annotate({ description: 'Cloud Storage ConnectionProfile configuration.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'Labels.' }),
  ),
  mysqlProfile: Schema.optionalKey(
    MysqlProfileSchema.annotate({ description: 'MySQL ConnectionProfile configuration.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. The resource's name.", readOnly: true }),
  ),
  oracleProfile: Schema.optionalKey(
    OracleProfileSchema.annotate({ description: 'Oracle ConnectionProfile configuration.' }),
  ),
  postgresqlProfile: Schema.optionalKey(
    PostgresqlProfileSchema.annotate({
      description: 'PostgreSQL Connection Profile configuration.',
    }),
  ),
  privateConnectivity: Schema.optionalKey(
    PrivateConnectivitySchema.annotate({ description: 'Private connectivity.' }),
  ),
  staticServiceIpConnectivity: Schema.optionalKey(
    StaticServiceIpConnectivitySchema.annotate({ description: 'Static Service IP connectivity.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The update time of the resource.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A set of reusable connection configurations to be used as a source or destination for a stream.',
})

export type ConnectionProfile = Schema.Schema.Type<typeof ConnectionProfileSchema>

export const JsonFileFormatSchema = Schema.Struct({
  compression: Schema.optionalKey(
    Schema.Literals(['JSON_COMPRESSION_UNSPECIFIED', 'NO_COMPRESSION', 'GZIP']).annotate({
      description: 'Compression of the loaded JSON file.',
    }),
  ),
  schemaFileFormat: Schema.optionalKey(
    Schema.Literals([
      'SCHEMA_FILE_FORMAT_UNSPECIFIED',
      'NO_SCHEMA_FILE',
      'AVRO_SCHEMA_FILE',
    ]).annotate({ description: 'The schema file format along JSON data files.' }),
  ),
}).annotate({ description: 'JSON file format configuration.' })

export type JsonFileFormat = Schema.Schema.Type<typeof JsonFileFormatSchema>

export const GcsDestinationConfigSchema = Schema.Struct({
  avroFileFormat: Schema.optionalKey(
    AvroFileFormatSchema.annotate({ description: 'AVRO file format configuration.' }),
  ),
  fileRotationInterval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum duration for which new events are added before a file is closed and a new file is created.',
    }),
  ),
  fileRotationMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum file size to be saved in the bucket.',
    }),
  ),
  jsonFileFormat: Schema.optionalKey(
    JsonFileFormatSchema.annotate({ description: 'JSON file format configuration.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path inside the Cloud Storage bucket to write data to.',
    }),
  ),
}).annotate({ description: 'Google Cloud Storage destination configuration' })

export type GcsDestinationConfig = Schema.Schema.Type<typeof GcsDestinationConfigSchema>

export const DestinationConfigSchema = Schema.Struct({
  bigqueryDestinationConfig: Schema.optionalKey(
    BigQueryDestinationConfigSchema.annotate({
      description: 'BigQuery destination configuration.',
    }),
  ),
  destinationConnectionProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Destination connection profile resource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
    }),
  ),
  gcsDestinationConfig: Schema.optionalKey(
    GcsDestinationConfigSchema.annotate({
      description: 'A configuration for how data should be loaded to Cloud Storage.',
    }),
  ),
}).annotate({ description: 'The configuration of the stream destination.' })

export type DestinationConfig = Schema.Schema.Type<typeof DestinationConfigSchema>

export const DiscoverConnectionProfileRequestSchema = Schema.Struct({
  connectionProfile: Schema.optionalKey(
    ConnectionProfileSchema.annotate({
      description: 'An ad-hoc connection profile configuration.',
    }),
  ),
  connectionProfileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A reference to an existing connection profile.' }),
  ),
  fullHierarchy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
    }),
  ),
  hierarchyDepth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of hierarchy levels below the current level to be retrieved.',
    }),
  ),
  mysqlRdbms: Schema.optionalKey(
    MysqlRdbmsSchema.annotate({
      description: 'MySQL RDBMS to enrich with child data objects and metadata.',
    }),
  ),
  oracleRdbms: Schema.optionalKey(
    OracleRdbmsSchema.annotate({
      description: 'Oracle RDBMS to enrich with child data objects and metadata.',
    }),
  ),
  postgresqlRdbms: Schema.optionalKey(
    PostgresqlRdbmsSchema.annotate({
      description: 'PostgreSQL RDBMS to enrich with child data objects and metadata.',
    }),
  ),
}).annotate({ description: "Request message for 'discover' ConnectionProfile request." })

export type DiscoverConnectionProfileRequest = Schema.Schema.Type<
  typeof DiscoverConnectionProfileRequestSchema
>

export const DiscoverConnectionProfileResponseSchema = Schema.Struct({
  mysqlRdbms: Schema.optionalKey(
    MysqlRdbmsSchema.annotate({ description: 'Enriched MySQL RDBMS object.' }),
  ),
  oracleRdbms: Schema.optionalKey(
    OracleRdbmsSchema.annotate({ description: 'Enriched Oracle RDBMS object.' }),
  ),
  postgresqlRdbms: Schema.optionalKey(
    PostgresqlRdbmsSchema.annotate({ description: 'Enriched PostgreSQL RDBMS object.' }),
  ),
}).annotate({ description: 'Response from a discover request.' })

export type DiscoverConnectionProfileResponse = Schema.Schema.Type<
  typeof DiscoverConnectionProfileResponseSchema
>

export const DropLargeObjectsSchema = Schema.Struct({}).annotate({
  description: 'Configuration to drop large object values.',
})

export type DropLargeObjects = Schema.Schema.Type<typeof DropLargeObjectsSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FetchStaticIpsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  staticIps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of static ips by account' }),
  ),
}).annotate({ description: "Response message for a 'FetchStaticIps' response." })

export type FetchStaticIpsResponse = Schema.Schema.Type<typeof FetchStaticIpsResponseSchema>

export const ListConnectionProfilesResponseSchema = Schema.Struct({
  connectionProfiles: Schema.optionalKey(
    Schema.Array(ConnectionProfileSchema).annotate({ description: 'List of connection profiles.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for listing connection profiles.' })

export type ListConnectionProfilesResponse = Schema.Schema.Type<
  typeof ListConnectionProfilesResponseSchema
>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const VpcPeeringConfigSchema = Schema.Struct({
  subnet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A free subnet for peering. (CIDR of /29)' }),
  ),
  vpc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Fully qualified name of the VPC that Datastream will peer to. Format: `projects/{project}/global/{networks}/{name}`',
    }),
  ),
}).annotate({
  description:
    "The VPC Peering configuration is used to create VPC peering between Datastream and the consumer's VPC.",
})

export type VpcPeeringConfig = Schema.Schema.Type<typeof VpcPeeringConfigSchema>

export const PrivateConnectionSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The create time of the resource.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name.' }),
  ),
  error: Schema.optionalKey(
    ErrorSchema.annotate({
      description:
        'Output only. In case of error, the details of the error in a user-friendly format.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'Labels.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. The resource's name.", readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'CREATED',
      'FAILED',
      'DELETING',
      'FAILED_TO_DELETE',
    ]).annotate({
      description: 'Output only. The state of the Private Connection.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The update time of the resource.',
      readOnly: true,
    }),
  ),
  vpcPeeringConfig: Schema.optionalKey(
    VpcPeeringConfigSchema.annotate({ description: 'VPC Peering Config.' }),
  ),
}).annotate({
  description:
    "The PrivateConnection resource is used to establish private connectivity between Datastream and a customer's network.",
})

export type PrivateConnection = Schema.Schema.Type<typeof PrivateConnectionSchema>

export const ListPrivateConnectionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  privateConnections: Schema.optionalKey(
    Schema.Array(PrivateConnectionSchema).annotate({
      description: 'List of private connectivity configurations.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response containing a list of private connection configurations.' })

export type ListPrivateConnectionsResponse = Schema.Schema.Type<
  typeof ListPrivateConnectionsResponseSchema
>

export const RouteSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The create time of the resource.',
      readOnly: true,
    }),
  ),
  destinationAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Destination address for connection' }),
  ),
  destinationPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Destination port for connection',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'Labels.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. The resource's name.", readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The update time of the resource.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The route resource is the child of the private connection resource, used for defining a route for a private connection.',
})

export type Route = Schema.Schema.Type<typeof RouteSchema>

export const ListRoutesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  routes: Schema.optionalKey(
    Schema.Array(RouteSchema).annotate({ description: 'List of Routes.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Route list response.' })

export type ListRoutesResponse = Schema.Schema.Type<typeof ListRoutesResponseSchema>

export const MysqlObjectIdentifierSchema = Schema.Struct({
  database: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The database name.' }),
  ),
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The table name.' })),
}).annotate({ description: 'Mysql data source object identifier.' })

export type MysqlObjectIdentifier = Schema.Schema.Type<typeof MysqlObjectIdentifierSchema>

export const OracleObjectIdentifierSchema = Schema.Struct({
  schema: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The schema name.' })),
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The table name.' })),
}).annotate({ description: 'Oracle data source object identifier.' })

export type OracleObjectIdentifier = Schema.Schema.Type<typeof OracleObjectIdentifierSchema>

export const PostgresqlObjectIdentifierSchema = Schema.Struct({
  schema: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The schema name.' })),
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The table name.' })),
}).annotate({ description: 'PostgreSQL data source object identifier.' })

export type PostgresqlObjectIdentifier = Schema.Schema.Type<typeof PostgresqlObjectIdentifierSchema>

export const SourceObjectIdentifierSchema = Schema.Struct({
  mysqlIdentifier: Schema.optionalKey(
    MysqlObjectIdentifierSchema.annotate({ description: 'Mysql data source object identifier.' }),
  ),
  oracleIdentifier: Schema.optionalKey(
    OracleObjectIdentifierSchema.annotate({ description: 'Oracle data source object identifier.' }),
  ),
  postgresqlIdentifier: Schema.optionalKey(
    PostgresqlObjectIdentifierSchema.annotate({
      description: 'PostgreSQL data source object identifier.',
    }),
  ),
}).annotate({ description: 'Represents an identifier of an object in the data source.' })

export type SourceObjectIdentifier = Schema.Schema.Type<typeof SourceObjectIdentifierSchema>

export const StreamObjectSchema = Schema.Struct({
  backfillJob: Schema.optionalKey(
    BackfillJobSchema.annotate({
      description: 'The latest backfill job that was initiated for the stream object.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation time of the object.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Output only. Active errors on the object.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The object resource's name.",
      readOnly: true,
    }),
  ),
  sourceObject: Schema.optionalKey(
    SourceObjectIdentifierSchema.annotate({
      description: 'The object identifier in the data source.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update time of the object.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A specific stream object (e.g a specific DB table).' })

export type StreamObject = Schema.Schema.Type<typeof StreamObjectSchema>

export const ListStreamObjectsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A token, which can be sent as `page_token` to retrieve the next page.',
    }),
  ),
  streamObjects: Schema.optionalKey(
    Schema.Array(StreamObjectSchema).annotate({ description: 'List of stream objects.' }),
  ),
}).annotate({ description: 'Response containing the objects for a stream.' })

export type ListStreamObjectsResponse = Schema.Schema.Type<typeof ListStreamObjectsResponseSchema>

export const MysqlSourceConfigSchema = Schema.Struct({
  excludeObjects: Schema.optionalKey(
    MysqlRdbmsSchema.annotate({ description: 'MySQL objects to exclude from the stream.' }),
  ),
  includeObjects: Schema.optionalKey(
    MysqlRdbmsSchema.annotate({ description: 'MySQL objects to retrieve from the source.' }),
  ),
  maxConcurrentBackfillTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
    }),
  ),
  maxConcurrentCdcTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Maximum number of concurrent CDC tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
    }),
  ),
}).annotate({ description: 'MySQL source configuration' })

export type MysqlSourceConfig = Schema.Schema.Type<typeof MysqlSourceConfigSchema>

export const StreamLargeObjectsSchema = Schema.Struct({}).annotate({
  description: 'Configuration to stream large object values.',
})

export type StreamLargeObjects = Schema.Schema.Type<typeof StreamLargeObjectsSchema>

export const OracleSourceConfigSchema = Schema.Struct({
  dropLargeObjects: Schema.optionalKey(
    DropLargeObjectsSchema.annotate({ description: 'Drop large object values.' }),
  ),
  excludeObjects: Schema.optionalKey(
    OracleRdbmsSchema.annotate({ description: 'Oracle objects to exclude from the stream.' }),
  ),
  includeObjects: Schema.optionalKey(
    OracleRdbmsSchema.annotate({ description: 'Oracle objects to include in the stream.' }),
  ),
  maxConcurrentBackfillTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Maximum number of concurrent backfill tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
    }),
  ),
  maxConcurrentCdcTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Maximum number of concurrent CDC tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
    }),
  ),
  streamLargeObjects: Schema.optionalKey(
    StreamLargeObjectsSchema.annotate({
      description: 'Stream large object values. NOTE: This feature is currently experimental.',
    }),
  ),
}).annotate({ description: 'Oracle data source configuration' })

export type OracleSourceConfig = Schema.Schema.Type<typeof OracleSourceConfigSchema>

export const PostgresqlSourceConfigSchema = Schema.Struct({
  excludeObjects: Schema.optionalKey(
    PostgresqlRdbmsSchema.annotate({
      description: 'PostgreSQL objects to exclude from the stream.',
    }),
  ),
  includeObjects: Schema.optionalKey(
    PostgresqlRdbmsSchema.annotate({ description: 'PostgreSQL objects to include in the stream.' }),
  ),
  maxConcurrentBackfillTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
    }),
  ),
  publication: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The name of the publication that includes the set of all tables that are defined in the stream's include_objects.",
    }),
  ),
  replicationSlot: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Immutable. The name of the logical replication slot that's configured with the pgoutput plugin.",
    }),
  ),
}).annotate({ description: 'PostgreSQL data source configuration' })

export type PostgresqlSourceConfig = Schema.Schema.Type<typeof PostgresqlSourceConfigSchema>

export const SourceConfigSchema = Schema.Struct({
  mysqlSourceConfig: Schema.optionalKey(
    MysqlSourceConfigSchema.annotate({ description: 'MySQL data source configuration.' }),
  ),
  oracleSourceConfig: Schema.optionalKey(
    OracleSourceConfigSchema.annotate({ description: 'Oracle data source configuration.' }),
  ),
  postgresqlSourceConfig: Schema.optionalKey(
    PostgresqlSourceConfigSchema.annotate({ description: 'PostgreSQL data source configuration.' }),
  ),
  sourceConnectionProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Source connection profile resoource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
    }),
  ),
}).annotate({ description: 'The configuration of the stream source.' })

export type SourceConfig = Schema.Schema.Type<typeof SourceConfigSchema>

export const StreamSchema = Schema.Struct({
  backfillAll: Schema.optionalKey(
    BackfillAllStrategySchema.annotate({
      description:
        'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
    }),
  ),
  backfillNone: Schema.optionalKey(
    BackfillNoneStrategySchema.annotate({
      description: 'Do not automatically backfill any objects.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation time of the stream.',
      readOnly: true,
    }),
  ),
  customerManagedEncryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
    }),
  ),
  destinationConfig: Schema.optionalKey(
    DestinationConfigSchema.annotate({
      description: 'Required. Destination connection profile configuration.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Output only. Errors on the Stream.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'Labels.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. The stream's name.", readOnly: true }),
  ),
  sourceConfig: Schema.optionalKey(
    SourceConfigSchema.annotate({
      description: 'Required. Source connection profile configuration.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'NOT_STARTED',
      'RUNNING',
      'PAUSED',
      'MAINTENANCE',
      'FAILED',
      'FAILED_PERMANENTLY',
      'STARTING',
      'DRAINING',
    ]).annotate({ description: 'The state of the stream.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update time of the stream.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A resource representing streaming data from a source to a destination.',
})

export type Stream = Schema.Schema.Type<typeof StreamSchema>

export const ListStreamsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  streams: Schema.optionalKey(
    Schema.Array(StreamSchema).annotate({ description: 'List of streams' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response message for listing streams.' })

export type ListStreamsResponse = Schema.Schema.Type<typeof ListStreamsResponseSchema>

export const LookupStreamObjectRequestSchema = Schema.Struct({
  sourceObjectIdentifier: Schema.optionalKey(
    SourceObjectIdentifierSchema.annotate({
      description: 'Required. The source object identifier which maps to the stream object.',
    }),
  ),
}).annotate({
  description: 'Request for looking up a specific stream object by its source object identifier.',
})

export type LookupStreamObjectRequest = Schema.Schema.Type<typeof LookupStreamObjectRequestSchema>

export const ValidationMessageSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom code identifying this specific message.' }),
  ),
  level: Schema.optionalKey(
    Schema.Literals(['LEVEL_UNSPECIFIED', 'WARNING', 'ERROR']).annotate({
      description: 'Message severity level (warning or error).',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The result of the validation.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional metadata related to the result.',
    }),
  ),
}).annotate({ description: 'Represent user-facing validation result message.' })

export type ValidationMessage = Schema.Schema.Type<typeof ValidationMessageSchema>

export const ValidationSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'A custom code identifying this validation.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the validation.' }),
  ),
  message: Schema.optionalKey(
    Schema.Array(ValidationMessageSchema).annotate({
      description: 'Messages reflecting the validation results.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'NOT_EXECUTED', 'FAILED', 'PASSED']).annotate({
      description: 'Validation execution status.',
    }),
  ),
}).annotate({ description: 'A validation to perform on a stream.' })

export type Validation = Schema.Schema.Type<typeof ValidationSchema>

export const ValidationResultSchema = Schema.Struct({
  validations: Schema.optionalKey(
    Schema.Array(ValidationSchema).annotate({
      description:
        'A list of validations (includes both executed as well as not executed validations).',
    }),
  ),
}).annotate({ description: 'Contains the current validation results.' })

export type ValidationResult = Schema.Schema.Type<typeof ValidationResultSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  validationResult: Schema.optionalKey(
    ValidationResultSchema.annotate({
      description: 'Output only. Results of executed validations if there are any.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const StartBackfillJobRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for manually initiating a backfill job for a specific stream object.',
})

export type StartBackfillJobRequest = Schema.Schema.Type<typeof StartBackfillJobRequestSchema>

export const StartBackfillJobResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    StreamObjectSchema.annotate({
      description: 'The stream object resource a backfill job was started for.',
    }),
  ),
}).annotate({
  description: 'Response for manually initiating a backfill job for a specific stream object.',
})

export type StartBackfillJobResponse = Schema.Schema.Type<typeof StartBackfillJobResponseSchema>

export const StopBackfillJobRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for manually stopping a running backfill job for a specific stream object.',
})

export type StopBackfillJobRequest = Schema.Schema.Type<typeof StopBackfillJobRequestSchema>

export const StopBackfillJobResponseSchema = Schema.Struct({
  object: Schema.optionalKey(
    StreamObjectSchema.annotate({
      description: 'The stream object resource the backfill job was stopped for.',
    }),
  ),
}).annotate({
  description: 'Response for manually stop a backfill job for a specific stream object.',
})

export type StopBackfillJobResponse = Schema.Schema.Type<typeof StopBackfillJobResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(StreamObjectSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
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
      requestId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
  ),
  json: Schema.toStandardSchemaV1(StreamSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1NameFetchStaticIpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FetchStaticIpsResponseSchema),
})

export const postV1ObjectStartBackfillJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StartBackfillJobRequestSchema),
  response: Schema.toStandardSchemaV1(StartBackfillJobResponseSchema),
})

export const postV1ObjectStopBackfillJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StopBackfillJobRequestSchema),
  response: Schema.toStandardSchemaV1(StopBackfillJobResponseSchema),
})

export const getV1ParentConnectionProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListConnectionProfilesResponseSchema),
})

export const postV1ParentConnectionProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      connectionProfileId: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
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
      requestId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
  ),
  json: Schema.toStandardSchemaV1(ConnectionProfileSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ParentConnectionProfilesDiscoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DiscoverConnectionProfileRequestSchema),
  response: Schema.toStandardSchemaV1(DiscoverConnectionProfileResponseSchema),
})

export const getV1ParentObjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStreamObjectsResponseSchema),
})

export const postV1ParentObjectsLookupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LookupStreamObjectRequestSchema),
  response: Schema.toStandardSchemaV1(StreamObjectSchema),
})

export const getV1ParentPrivateConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPrivateConnectionsResponseSchema),
})

export const postV1ParentPrivateConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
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
      privateConnectionId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PrivateConnectionSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRoutesResponseSchema),
})

export const postV1ParentRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      routeId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RouteSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentStreamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListStreamsResponseSchema),
})

export const postV1ParentStreamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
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
      requestId: Schema.optionalKey(Schema.String),
      streamId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
  ),
  json: Schema.toStandardSchemaV1(StreamSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
