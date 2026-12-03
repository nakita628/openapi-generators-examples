import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AvroFileFormatSchema = z
  .object({})
  .meta({ description: 'AVRO file format configuration.' })

export type AvroFileFormat = z.infer<typeof AvroFileFormatSchema>

export const MysqlColumnSchema = z
  .object({
    collation: z.string().meta({ description: 'Column collation.' }).exactOptional(),
    column: z.string().meta({ description: 'Column name.' }).exactOptional(),
    dataType: z
      .string()
      .meta({
        description:
          'The MySQL data type. Full data types list can be found here: https://dev.mysql.com/doc/refman/8.0/en/data-types.html',
      })
      .exactOptional(),
    length: z.int32().meta({ description: 'Column length.' }).exactOptional(),
    nullable: z
      .boolean()
      .meta({ description: 'Whether or not the column can accept a null value.' })
      .exactOptional(),
    ordinalPosition: z
      .int32()
      .meta({ description: 'The ordinal position of the column in the table.' })
      .exactOptional(),
    primaryKey: z
      .boolean()
      .meta({ description: 'Whether or not the column represents a primary key.' })
      .exactOptional(),
  })
  .meta({ description: 'MySQL Column.' })

export type MysqlColumn = z.infer<typeof MysqlColumnSchema>

export const MysqlTableSchema = z
  .object({
    mysqlColumns: z
      .array(MysqlColumnSchema)
      .meta({
        description:
          'MySQL columns in the database. When unspecified as part of include/exclude objects, includes/excludes everything.',
      })
      .exactOptional(),
    table: z.string().meta({ description: 'Table name.' }).exactOptional(),
  })
  .meta({ description: 'MySQL table.' })

export type MysqlTable = z.infer<typeof MysqlTableSchema>

export const MysqlDatabaseSchema = z
  .object({
    database: z.string().meta({ description: 'Database name.' }).exactOptional(),
    mysqlTables: z
      .array(MysqlTableSchema)
      .meta({ description: 'Tables in the database.' })
      .exactOptional(),
  })
  .meta({ description: 'MySQL database.' })

export type MysqlDatabase = z.infer<typeof MysqlDatabaseSchema>

export const MysqlRdbmsSchema = z
  .object({
    mysqlDatabases: z
      .array(MysqlDatabaseSchema)
      .meta({ description: 'Mysql databases on the server' })
      .exactOptional(),
  })
  .meta({ description: 'MySQL database structure' })

export type MysqlRdbms = z.infer<typeof MysqlRdbmsSchema>

export const OracleColumnSchema = z
  .object({
    column: z.string().meta({ description: 'Column name.' }).exactOptional(),
    dataType: z.string().meta({ description: 'The Oracle data type.' }).exactOptional(),
    encoding: z.string().meta({ description: 'Column encoding.' }).exactOptional(),
    length: z.int32().meta({ description: 'Column length.' }).exactOptional(),
    nullable: z
      .boolean()
      .meta({ description: 'Whether or not the column can accept a null value.' })
      .exactOptional(),
    ordinalPosition: z
      .int32()
      .meta({ description: 'The ordinal position of the column in the table.' })
      .exactOptional(),
    precision: z.int32().meta({ description: 'Column precision.' }).exactOptional(),
    primaryKey: z
      .boolean()
      .meta({ description: 'Whether or not the column represents a primary key.' })
      .exactOptional(),
    scale: z.int32().meta({ description: 'Column scale.' }).exactOptional(),
  })
  .meta({ description: 'Oracle Column.' })

export type OracleColumn = z.infer<typeof OracleColumnSchema>

export const OracleTableSchema = z
  .object({
    oracleColumns: z
      .array(OracleColumnSchema)
      .meta({
        description:
          'Oracle columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
      })
      .exactOptional(),
    table: z.string().meta({ description: 'Table name.' }).exactOptional(),
  })
  .meta({ description: 'Oracle table.' })

export type OracleTable = z.infer<typeof OracleTableSchema>

export const OracleSchemaSchema = z
  .object({
    oracleTables: z
      .array(OracleTableSchema)
      .meta({ description: 'Tables in the schema.' })
      .exactOptional(),
    schema: z.string().meta({ description: 'Schema name.' }).exactOptional(),
  })
  .meta({ description: 'Oracle schema.' })

export type OracleSchema = z.infer<typeof OracleSchemaSchema>

export const OracleRdbmsSchema = z
  .object({
    oracleSchemas: z
      .array(OracleSchemaSchema)
      .meta({ description: 'Oracle schemas/databases in the database server.' })
      .exactOptional(),
  })
  .meta({ description: 'Oracle database structure.' })

export type OracleRdbms = z.infer<typeof OracleRdbmsSchema>

export const PostgresqlColumnSchema = z
  .object({
    column: z.string().meta({ description: 'Column name.' }).exactOptional(),
    dataType: z.string().meta({ description: 'The PostgreSQL data type.' }).exactOptional(),
    length: z.int32().meta({ description: 'Column length.' }).exactOptional(),
    nullable: z
      .boolean()
      .meta({ description: 'Whether or not the column can accept a null value.' })
      .exactOptional(),
    ordinalPosition: z
      .int32()
      .meta({ description: 'The ordinal position of the column in the table.' })
      .exactOptional(),
    precision: z.int32().meta({ description: 'Column precision.' }).exactOptional(),
    primaryKey: z
      .boolean()
      .meta({ description: 'Whether or not the column represents a primary key.' })
      .exactOptional(),
    scale: z.int32().meta({ description: 'Column scale.' }).exactOptional(),
  })
  .meta({ description: 'PostgreSQL Column.' })

export type PostgresqlColumn = z.infer<typeof PostgresqlColumnSchema>

export const PostgresqlTableSchema = z
  .object({
    postgresqlColumns: z
      .array(PostgresqlColumnSchema)
      .meta({
        description:
          'PostgreSQL columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
      })
      .exactOptional(),
    table: z.string().meta({ description: 'Table name.' }).exactOptional(),
  })
  .meta({ description: 'PostgreSQL table.' })

export type PostgresqlTable = z.infer<typeof PostgresqlTableSchema>

export const PostgresqlSchemaSchema = z
  .object({
    postgresqlTables: z
      .array(PostgresqlTableSchema)
      .meta({ description: 'Tables in the schema.' })
      .exactOptional(),
    schema: z.string().meta({ description: 'Schema name.' }).exactOptional(),
  })
  .meta({ description: 'PostgreSQL schema.' })

export type PostgresqlSchema = z.infer<typeof PostgresqlSchemaSchema>

export const PostgresqlRdbmsSchema = z
  .object({
    postgresqlSchemas: z
      .array(PostgresqlSchemaSchema)
      .meta({ description: 'PostgreSQL schemas in the database server.' })
      .exactOptional(),
  })
  .meta({ description: 'PostgreSQL database structure.' })

export type PostgresqlRdbms = z.infer<typeof PostgresqlRdbmsSchema>

export const BackfillAllStrategySchema = z
  .object({
    mysqlExcludedObjects: MysqlRdbmsSchema.meta({
      description: 'MySQL data source objects to avoid backfilling.',
    }).exactOptional(),
    oracleExcludedObjects: OracleRdbmsSchema.meta({
      description: 'Oracle data source objects to avoid backfilling.',
    }).exactOptional(),
    postgresqlExcludedObjects: PostgresqlRdbmsSchema.meta({
      description: 'PostgreSQL data source objects to avoid backfilling.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Backfill strategy to automatically backfill the Stream's objects. Specific objects can be excluded.",
  })

export type BackfillAllStrategy = z.infer<typeof BackfillAllStrategySchema>

export const ErrorSchema = z
  .object({
    details: z
      .record(z.string(), z.string())
      .meta({ description: 'Additional information about the error.' })
      .exactOptional(),
    errorTime: z
      .string()
      .meta({ description: 'The time when the error occurred.' })
      .exactOptional(),
    errorUuid: z
      .string()
      .meta({
        description:
          'A unique identifier for this specific error, allowing it to be traced throughout the system in logs and API responses.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'A message containing more information about the error that occurred.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'A title that explains the reason for the error.' })
      .exactOptional(),
  })
  .meta({ description: 'Represent a user-facing Error.' })

export type Error = z.infer<typeof ErrorSchema>

export const BackfillJobSchema = z
  .object({
    errors: z
      .array(ErrorSchema)
      .meta({
        description: 'Output only. Errors which caused the backfill job to fail.',
        readOnly: true,
      })
      .exactOptional(),
    lastEndTime: z
      .string()
      .meta({ description: "Output only. Backfill job's end time.", readOnly: true })
      .exactOptional(),
    lastStartTime: z
      .string()
      .meta({ description: "Output only. Backfill job's start time.", readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'NOT_STARTED',
        'PENDING',
        'ACTIVE',
        'STOPPED',
        'FAILED',
        'COMPLETED',
        'UNSUPPORTED',
      ])
      .meta({ description: 'Backfill job state.' })
      .exactOptional(),
    trigger: z
      .enum(['TRIGGER_UNSPECIFIED', 'AUTOMATIC', 'MANUAL'])
      .meta({ description: "Backfill job's triggering reason." })
      .exactOptional(),
  })
  .meta({ description: 'Represents a backfill job on a specific stream object.' })

export type BackfillJob = z.infer<typeof BackfillJobSchema>

export const BackfillNoneStrategySchema = z
  .object({})
  .meta({
    description: "Backfill strategy to disable automatic backfill for the Stream's objects.",
  })

export type BackfillNoneStrategy = z.infer<typeof BackfillNoneStrategySchema>

export const SingleTargetDatasetSchema = z
  .object({
    datasetId: z
      .string()
      .meta({ description: 'The dataset ID of the target dataset.' })
      .exactOptional(),
  })
  .meta({ description: 'A single target dataset to which all data will be streamed.' })

export type SingleTargetDataset = z.infer<typeof SingleTargetDatasetSchema>

export const DatasetTemplateSchema = z
  .object({
    datasetIdPrefix: z
      .string()
      .meta({
        description:
          'If supplied, every created dataset will have its name prefixed by the provided value. The prefix and name will be separated by an underscore. i.e. _.',
      })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key. i.e. projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{cryptoKey}. See https://cloud.google.com/bigquery/docs/customer-managed-encryption for more information.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Required. The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Dataset template used for dynamic dataset creation.' })

export type DatasetTemplate = z.infer<typeof DatasetTemplateSchema>

export const SourceHierarchyDatasetsSchema = z
  .object({
    datasetTemplate: DatasetTemplateSchema.meta({
      description: 'The dataset template to use for dynamic dataset creation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Destination datasets are created so that hierarchy of the destination data objects matches the source hierarchy.',
  })

export type SourceHierarchyDatasets = z.infer<typeof SourceHierarchyDatasetsSchema>

export const BigQueryDestinationConfigSchema = z
  .object({
    dataFreshness: z
      .string()
      .meta({
        description:
          'The guaranteed data freshness (in seconds) when querying tables created by the stream. Editing this field will only affect new tables created in the future, but existing tables will not be impacted. Lower values mean that queries will return fresher data, but may result in higher cost.',
      })
      .exactOptional(),
    singleTargetDataset: SingleTargetDatasetSchema.meta({
      description: 'Single destination dataset.',
    }).exactOptional(),
    sourceHierarchyDatasets: SourceHierarchyDatasetsSchema.meta({
      description: 'Source hierarchy datasets.',
    }).exactOptional(),
  })
  .meta({ description: 'BigQuery destination configuration' })

export type BigQueryDestinationConfig = z.infer<typeof BigQueryDestinationConfigSchema>

export const BigQueryProfileSchema = z
  .object({})
  .meta({ description: 'BigQuery warehouse profile.' })

export type BigQueryProfile = z.infer<typeof BigQueryProfileSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const ForwardSshTunnelConnectivitySchema = z
  .object({
    hostname: z
      .string()
      .meta({ description: 'Required. Hostname for the SSH tunnel.' })
      .exactOptional(),
    password: z.string().meta({ description: 'Input only. SSH password.' }).exactOptional(),
    port: z
      .int32()
      .meta({ description: 'Port for the SSH tunnel, default value is 22.' })
      .exactOptional(),
    privateKey: z.string().meta({ description: 'Input only. SSH private key.' }).exactOptional(),
    username: z
      .string()
      .meta({ description: 'Required. Username for the SSH tunnel.' })
      .exactOptional(),
  })
  .meta({ description: 'Forward SSH Tunnel connectivity.' })

export type ForwardSshTunnelConnectivity = z.infer<typeof ForwardSshTunnelConnectivitySchema>

export const GcsProfileSchema = z
  .object({
    bucket: z
      .string()
      .meta({ description: 'Required. The Cloud Storage bucket name.' })
      .exactOptional(),
    rootPath: z
      .string()
      .meta({ description: 'The root path inside the Cloud Storage bucket.' })
      .exactOptional(),
  })
  .meta({ description: 'Cloud Storage bucket profile.' })

export type GcsProfile = z.infer<typeof GcsProfileSchema>

export const MysqlSslConfigSchema = z
  .object({
    caCertificate: z
      .string()
      .meta({
        description:
          "Input only. PEM-encoded certificate of the CA that signed the source database server's certificate.",
      })
      .exactOptional(),
    caCertificateSet: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether the ca_certificate field is set.',
        readOnly: true,
      })
      .exactOptional(),
    clientCertificate: z
      .string()
      .meta({
        description:
          "Input only. PEM-encoded certificate that will be used by the replica to authenticate against the source database server. If this field is used then the 'client_key' and the 'ca_certificate' fields are mandatory.",
      })
      .exactOptional(),
    clientCertificateSet: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether the client_certificate field is set.',
        readOnly: true,
      })
      .exactOptional(),
    clientKey: z
      .string()
      .meta({
        description:
          "Input only. PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' and the 'ca_certificate' fields are mandatory.",
      })
      .exactOptional(),
    clientKeySet: z
      .boolean()
      .meta({
        description: 'Output only. Indicates whether the client_key field is set.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'MySQL SSL configuration information.' })

export type MysqlSslConfig = z.infer<typeof MysqlSslConfigSchema>

export const MysqlProfileSchema = z
  .object({
    hostname: z
      .string()
      .meta({ description: 'Required. Hostname for the MySQL connection.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Required. Input only. Password for the MySQL connection.' })
      .exactOptional(),
    port: z
      .int32()
      .meta({ description: 'Port for the MySQL connection, default value is 3306.' })
      .exactOptional(),
    sslConfig: MysqlSslConfigSchema.meta({
      description: 'SSL configuration for the MySQL connection.',
    }).exactOptional(),
    username: z
      .string()
      .meta({ description: 'Required. Username for the MySQL connection.' })
      .exactOptional(),
  })
  .meta({ description: 'MySQL database profile.' })

export type MysqlProfile = z.infer<typeof MysqlProfileSchema>

export const OracleProfileSchema = z
  .object({
    connectionAttributes: z
      .record(z.string(), z.string())
      .meta({ description: 'Connection string attributes' })
      .exactOptional(),
    databaseService: z
      .string()
      .meta({ description: 'Required. Database for the Oracle connection.' })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ description: 'Required. Hostname for the Oracle connection.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Required. Password for the Oracle connection.' })
      .exactOptional(),
    port: z
      .int32()
      .meta({ description: 'Port for the Oracle connection, default value is 1521.' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Required. Username for the Oracle connection.' })
      .exactOptional(),
  })
  .meta({ description: 'Oracle database profile.' })

export type OracleProfile = z.infer<typeof OracleProfileSchema>

export const PostgresqlProfileSchema = z
  .object({
    database: z
      .string()
      .meta({ description: 'Required. Database for the PostgreSQL connection.' })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ description: 'Required. Hostname for the PostgreSQL connection.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Required. Password for the PostgreSQL connection.' })
      .exactOptional(),
    port: z
      .int32()
      .meta({ description: 'Port for the PostgreSQL connection, default value is 5432.' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Required. Username for the PostgreSQL connection.' })
      .exactOptional(),
  })
  .meta({ description: 'PostgreSQL database profile.' })

export type PostgresqlProfile = z.infer<typeof PostgresqlProfileSchema>

export const PrivateConnectivitySchema = z
  .object({
    privateConnection: z
      .string()
      .meta({
        description:
          'Required. A reference to a private connection resource. Format: `projects/{project}/locations/{location}/privateConnections/{name}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Private Connectivity' })

export type PrivateConnectivity = z.infer<typeof PrivateConnectivitySchema>

export const StaticServiceIpConnectivitySchema = z
  .object({})
  .meta({
    description:
      'Static IP address connectivity. Used when the source database is configured to allow incoming connections from the Datastream public IP addresses for the region specified in the connection profile.',
  })

export type StaticServiceIpConnectivity = z.infer<typeof StaticServiceIpConnectivitySchema>

export const ConnectionProfileSchema = z
  .object({
    bigqueryProfile: BigQueryProfileSchema.meta({
      description: 'BigQuery Connection Profile configuration.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
    forwardSshConnectivity: ForwardSshTunnelConnectivitySchema.meta({
      description: 'Forward SSH tunnel connectivity.',
    }).exactOptional(),
    gcsProfile: GcsProfileSchema.meta({
      description: 'Cloud Storage ConnectionProfile configuration.',
    }).exactOptional(),
    labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
    mysqlProfile: MysqlProfileSchema.meta({
      description: 'MySQL ConnectionProfile configuration.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The resource's name.", readOnly: true })
      .exactOptional(),
    oracleProfile: OracleProfileSchema.meta({
      description: 'Oracle ConnectionProfile configuration.',
    }).exactOptional(),
    postgresqlProfile: PostgresqlProfileSchema.meta({
      description: 'PostgreSQL Connection Profile configuration.',
    }).exactOptional(),
    privateConnectivity: PrivateConnectivitySchema.meta({
      description: 'Private connectivity.',
    }).exactOptional(),
    staticServiceIpConnectivity: StaticServiceIpConnectivitySchema.meta({
      description: 'Static Service IP connectivity.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of reusable connection configurations to be used as a source or destination for a stream.',
  })

export type ConnectionProfile = z.infer<typeof ConnectionProfileSchema>

export const JsonFileFormatSchema = z
  .object({
    compression: z
      .enum(['JSON_COMPRESSION_UNSPECIFIED', 'NO_COMPRESSION', 'GZIP'])
      .meta({ description: 'Compression of the loaded JSON file.' })
      .exactOptional(),
    schemaFileFormat: z
      .enum(['SCHEMA_FILE_FORMAT_UNSPECIFIED', 'NO_SCHEMA_FILE', 'AVRO_SCHEMA_FILE'])
      .meta({ description: 'The schema file format along JSON data files.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON file format configuration.' })

export type JsonFileFormat = z.infer<typeof JsonFileFormatSchema>

export const GcsDestinationConfigSchema = z
  .object({
    avroFileFormat: AvroFileFormatSchema.meta({
      description: 'AVRO file format configuration.',
    }).exactOptional(),
    fileRotationInterval: z
      .string()
      .meta({
        description:
          'The maximum duration for which new events are added before a file is closed and a new file is created.',
      })
      .exactOptional(),
    fileRotationMb: z
      .int32()
      .meta({ description: 'The maximum file size to be saved in the bucket.' })
      .exactOptional(),
    jsonFileFormat: JsonFileFormatSchema.meta({
      description: 'JSON file format configuration.',
    }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path inside the Cloud Storage bucket to write data to.' })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage destination configuration' })

export type GcsDestinationConfig = z.infer<typeof GcsDestinationConfigSchema>

export const DestinationConfigSchema = z
  .object({
    bigqueryDestinationConfig: BigQueryDestinationConfigSchema.meta({
      description: 'BigQuery destination configuration.',
    }).exactOptional(),
    destinationConnectionProfile: z
      .string()
      .meta({
        description:
          'Required. Destination connection profile resource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
      })
      .exactOptional(),
    gcsDestinationConfig: GcsDestinationConfigSchema.meta({
      description: 'A configuration for how data should be loaded to Cloud Storage.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration of the stream destination.' })

export type DestinationConfig = z.infer<typeof DestinationConfigSchema>

export const DiscoverConnectionProfileRequestSchema = z
  .object({
    connectionProfile: ConnectionProfileSchema.meta({
      description: 'An ad-hoc connection profile configuration.',
    }).exactOptional(),
    connectionProfileName: z
      .string()
      .meta({ description: 'A reference to an existing connection profile.' })
      .exactOptional(),
    fullHierarchy: z
      .boolean()
      .meta({
        description:
          'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
      })
      .exactOptional(),
    hierarchyDepth: z
      .int32()
      .meta({
        description: 'The number of hierarchy levels below the current level to be retrieved.',
      })
      .exactOptional(),
    mysqlRdbms: MysqlRdbmsSchema.meta({
      description: 'MySQL RDBMS to enrich with child data objects and metadata.',
    }).exactOptional(),
    oracleRdbms: OracleRdbmsSchema.meta({
      description: 'Oracle RDBMS to enrich with child data objects and metadata.',
    }).exactOptional(),
    postgresqlRdbms: PostgresqlRdbmsSchema.meta({
      description: 'PostgreSQL RDBMS to enrich with child data objects and metadata.',
    }).exactOptional(),
  })
  .meta({ description: "Request message for 'discover' ConnectionProfile request." })

export type DiscoverConnectionProfileRequest = z.infer<
  typeof DiscoverConnectionProfileRequestSchema
>

export const DiscoverConnectionProfileResponseSchema = z
  .object({
    mysqlRdbms: MysqlRdbmsSchema.meta({
      description: 'Enriched MySQL RDBMS object.',
    }).exactOptional(),
    oracleRdbms: OracleRdbmsSchema.meta({
      description: 'Enriched Oracle RDBMS object.',
    }).exactOptional(),
    postgresqlRdbms: PostgresqlRdbmsSchema.meta({
      description: 'Enriched PostgreSQL RDBMS object.',
    }).exactOptional(),
  })
  .meta({ description: 'Response from a discover request.' })

export type DiscoverConnectionProfileResponse = z.infer<
  typeof DiscoverConnectionProfileResponseSchema
>

export const DropLargeObjectsSchema = z
  .object({})
  .meta({ description: 'Configuration to drop large object values.' })

export type DropLargeObjects = z.infer<typeof DropLargeObjectsSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FetchStaticIpsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    staticIps: z
      .array(z.string())
      .meta({ description: 'list of static ips by account' })
      .exactOptional(),
  })
  .meta({ description: "Response message for a 'FetchStaticIps' response." })

export type FetchStaticIpsResponse = z.infer<typeof FetchStaticIpsResponseSchema>

export const ListConnectionProfilesResponseSchema = z
  .object({
    connectionProfiles: z
      .array(ConnectionProfileSchema)
      .meta({ description: 'List of connection profiles.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing connection profiles.' })

export type ListConnectionProfilesResponse = z.infer<typeof ListConnectionProfilesResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const VpcPeeringConfigSchema = z
  .object({
    subnet: z
      .string()
      .meta({ description: 'Required. A free subnet for peering. (CIDR of /29)' })
      .exactOptional(),
    vpc: z
      .string()
      .meta({
        description:
          'Required. Fully qualified name of the VPC that Datastream will peer to. Format: `projects/{project}/global/{networks}/{name}`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The VPC Peering configuration is used to create VPC peering between Datastream and the consumer's VPC.",
  })

export type VpcPeeringConfig = z.infer<typeof VpcPeeringConfigSchema>

export const PrivateConnectionSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
    error: ErrorSchema.meta({
      description:
        'Output only. In case of error, the details of the error in a user-friendly format.',
      readOnly: true,
    }).exactOptional(),
    labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The resource's name.", readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'CREATED', 'FAILED', 'DELETING', 'FAILED_TO_DELETE'])
      .meta({ description: 'Output only. The state of the Private Connection.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
      .exactOptional(),
    vpcPeeringConfig: VpcPeeringConfigSchema.meta({
      description: 'VPC Peering Config.',
    }).exactOptional(),
  })
  .meta({
    description:
      "The PrivateConnection resource is used to establish private connectivity between Datastream and a customer's network.",
  })

export type PrivateConnection = z.infer<typeof PrivateConnectionSchema>

export const ListPrivateConnectionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    privateConnections: z
      .array(PrivateConnectionSchema)
      .meta({ description: 'List of private connectivity configurations.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing a list of private connection configurations.' })

export type ListPrivateConnectionsResponse = z.infer<typeof ListPrivateConnectionsResponseSchema>

export const RouteSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The create time of the resource.', readOnly: true })
      .exactOptional(),
    destinationAddress: z
      .string()
      .meta({ description: 'Required. Destination address for connection' })
      .exactOptional(),
    destinationPort: z
      .int32()
      .meta({ description: 'Destination port for connection' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
    labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The resource's name.", readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The update time of the resource.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'The route resource is the child of the private connection resource, used for defining a route for a private connection.',
  })

export type Route = z.infer<typeof RouteSchema>

export const ListRoutesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    routes: z.array(RouteSchema).meta({ description: 'List of Routes.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Route list response.' })

export type ListRoutesResponse = z.infer<typeof ListRoutesResponseSchema>

export const MysqlObjectIdentifierSchema = z
  .object({
    database: z.string().meta({ description: 'Required. The database name.' }).exactOptional(),
    table: z.string().meta({ description: 'Required. The table name.' }).exactOptional(),
  })
  .meta({ description: 'Mysql data source object identifier.' })

export type MysqlObjectIdentifier = z.infer<typeof MysqlObjectIdentifierSchema>

export const OracleObjectIdentifierSchema = z
  .object({
    schema: z.string().meta({ description: 'Required. The schema name.' }).exactOptional(),
    table: z.string().meta({ description: 'Required. The table name.' }).exactOptional(),
  })
  .meta({ description: 'Oracle data source object identifier.' })

export type OracleObjectIdentifier = z.infer<typeof OracleObjectIdentifierSchema>

export const PostgresqlObjectIdentifierSchema = z
  .object({
    schema: z.string().meta({ description: 'Required. The schema name.' }).exactOptional(),
    table: z.string().meta({ description: 'Required. The table name.' }).exactOptional(),
  })
  .meta({ description: 'PostgreSQL data source object identifier.' })

export type PostgresqlObjectIdentifier = z.infer<typeof PostgresqlObjectIdentifierSchema>

export const SourceObjectIdentifierSchema = z
  .object({
    mysqlIdentifier: MysqlObjectIdentifierSchema.meta({
      description: 'Mysql data source object identifier.',
    }).exactOptional(),
    oracleIdentifier: OracleObjectIdentifierSchema.meta({
      description: 'Oracle data source object identifier.',
    }).exactOptional(),
    postgresqlIdentifier: PostgresqlObjectIdentifierSchema.meta({
      description: 'PostgreSQL data source object identifier.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents an identifier of an object in the data source.' })

export type SourceObjectIdentifier = z.infer<typeof SourceObjectIdentifierSchema>

export const StreamObjectSchema = z
  .object({
    backfillJob: BackfillJobSchema.meta({
      description: 'The latest backfill job that was initiated for the stream object.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The creation time of the object.', readOnly: true })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Output only. Active errors on the object.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The object resource's name.", readOnly: true })
      .exactOptional(),
    sourceObject: SourceObjectIdentifierSchema.meta({
      description: 'The object identifier in the data source.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last update time of the object.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A specific stream object (e.g a specific DB table).' })

export type StreamObject = z.infer<typeof StreamObjectSchema>

export const ListStreamObjectsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description: 'A token, which can be sent as `page_token` to retrieve the next page.',
      })
      .exactOptional(),
    streamObjects: z
      .array(StreamObjectSchema)
      .meta({ description: 'List of stream objects.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing the objects for a stream.' })

export type ListStreamObjectsResponse = z.infer<typeof ListStreamObjectsResponseSchema>

export const MysqlSourceConfigSchema = z
  .object({
    excludeObjects: MysqlRdbmsSchema.meta({
      description: 'MySQL objects to exclude from the stream.',
    }).exactOptional(),
    includeObjects: MysqlRdbmsSchema.meta({
      description: 'MySQL objects to retrieve from the source.',
    }).exactOptional(),
    maxConcurrentBackfillTasks: z
      .int32()
      .meta({
        description:
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      })
      .exactOptional(),
    maxConcurrentCdcTasks: z
      .int32()
      .meta({
        description:
          "Maximum number of concurrent CDC tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      })
      .exactOptional(),
  })
  .meta({ description: 'MySQL source configuration' })

export type MysqlSourceConfig = z.infer<typeof MysqlSourceConfigSchema>

export const StreamLargeObjectsSchema = z
  .object({})
  .meta({ description: 'Configuration to stream large object values.' })

export type StreamLargeObjects = z.infer<typeof StreamLargeObjectsSchema>

export const OracleSourceConfigSchema = z
  .object({
    dropLargeObjects: DropLargeObjectsSchema.meta({
      description: 'Drop large object values.',
    }).exactOptional(),
    excludeObjects: OracleRdbmsSchema.meta({
      description: 'Oracle objects to exclude from the stream.',
    }).exactOptional(),
    includeObjects: OracleRdbmsSchema.meta({
      description: 'Oracle objects to include in the stream.',
    }).exactOptional(),
    maxConcurrentBackfillTasks: z
      .int32()
      .meta({
        description:
          "Maximum number of concurrent backfill tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
      })
      .exactOptional(),
    maxConcurrentCdcTasks: z
      .int32()
      .meta({
        description:
          "Maximum number of concurrent CDC tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
      })
      .exactOptional(),
    streamLargeObjects: StreamLargeObjectsSchema.meta({
      description: 'Stream large object values. NOTE: This feature is currently experimental.',
    }).exactOptional(),
  })
  .meta({ description: 'Oracle data source configuration' })

export type OracleSourceConfig = z.infer<typeof OracleSourceConfigSchema>

export const PostgresqlSourceConfigSchema = z
  .object({
    excludeObjects: PostgresqlRdbmsSchema.meta({
      description: 'PostgreSQL objects to exclude from the stream.',
    }).exactOptional(),
    includeObjects: PostgresqlRdbmsSchema.meta({
      description: 'PostgreSQL objects to include in the stream.',
    }).exactOptional(),
    maxConcurrentBackfillTasks: z
      .int32()
      .meta({
        description:
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      })
      .exactOptional(),
    publication: z
      .string()
      .meta({
        description:
          "Required. The name of the publication that includes the set of all tables that are defined in the stream's include_objects.",
      })
      .exactOptional(),
    replicationSlot: z
      .string()
      .meta({
        description:
          "Required. Immutable. The name of the logical replication slot that's configured with the pgoutput plugin.",
      })
      .exactOptional(),
  })
  .meta({ description: 'PostgreSQL data source configuration' })

export type PostgresqlSourceConfig = z.infer<typeof PostgresqlSourceConfigSchema>

export const SourceConfigSchema = z
  .object({
    mysqlSourceConfig: MysqlSourceConfigSchema.meta({
      description: 'MySQL data source configuration.',
    }).exactOptional(),
    oracleSourceConfig: OracleSourceConfigSchema.meta({
      description: 'Oracle data source configuration.',
    }).exactOptional(),
    postgresqlSourceConfig: PostgresqlSourceConfigSchema.meta({
      description: 'PostgreSQL data source configuration.',
    }).exactOptional(),
    sourceConnectionProfile: z
      .string()
      .meta({
        description:
          'Required. Source connection profile resoource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the stream source.' })

export type SourceConfig = z.infer<typeof SourceConfigSchema>

export const StreamSchema = z
  .object({
    backfillAll: BackfillAllStrategySchema.meta({
      description:
        'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
    }).exactOptional(),
    backfillNone: BackfillNoneStrategySchema.meta({
      description: 'Do not automatically backfill any objects.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The creation time of the stream.', readOnly: true })
      .exactOptional(),
    customerManagedEncryptionKey: z
      .string()
      .meta({
        description:
          'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
      })
      .exactOptional(),
    destinationConfig: DestinationConfigSchema.meta({
      description: 'Required. Destination connection profile configuration.',
    }).exactOptional(),
    displayName: z.string().meta({ description: 'Required. Display name.' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Output only. Errors on the Stream.', readOnly: true })
      .exactOptional(),
    labels: z.record(z.string(), z.string()).meta({ description: 'Labels.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The stream's name.", readOnly: true })
      .exactOptional(),
    sourceConfig: SourceConfigSchema.meta({
      description: 'Required. Source connection profile configuration.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'NOT_STARTED',
        'RUNNING',
        'PAUSED',
        'MAINTENANCE',
        'FAILED',
        'FAILED_PERMANENTLY',
        'STARTING',
        'DRAINING',
      ])
      .meta({ description: 'The state of the stream.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last update time of the stream.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A resource representing streaming data from a source to a destination.' })

export type Stream = z.infer<typeof StreamSchema>

export const ListStreamsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    streams: z.array(StreamSchema).meta({ description: 'List of streams' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing streams.' })

export type ListStreamsResponse = z.infer<typeof ListStreamsResponseSchema>

export const LookupStreamObjectRequestSchema = z
  .object({
    sourceObjectIdentifier: SourceObjectIdentifierSchema.meta({
      description: 'Required. The source object identifier which maps to the stream object.',
    }).exactOptional(),
  })
  .meta({
    description: 'Request for looking up a specific stream object by its source object identifier.',
  })

export type LookupStreamObjectRequest = z.infer<typeof LookupStreamObjectRequestSchema>

export const ValidationMessageSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'A custom code identifying this specific message.' })
      .exactOptional(),
    level: z
      .enum(['LEVEL_UNSPECIFIED', 'WARNING', 'ERROR'])
      .meta({ description: 'Message severity level (warning or error).' })
      .exactOptional(),
    message: z.string().meta({ description: 'The result of the validation.' }).exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Additional metadata related to the result.' })
      .exactOptional(),
  })
  .meta({ description: 'Represent user-facing validation result message.' })

export type ValidationMessage = z.infer<typeof ValidationMessageSchema>

export const ValidationSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'A custom code identifying this validation.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A short description of the validation.' })
      .exactOptional(),
    message: z
      .array(ValidationMessageSchema)
      .meta({ description: 'Messages reflecting the validation results.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NOT_EXECUTED', 'FAILED', 'PASSED'])
      .meta({ description: 'Validation execution status.' })
      .exactOptional(),
  })
  .meta({ description: 'A validation to perform on a stream.' })

export type Validation = z.infer<typeof ValidationSchema>

export const ValidationResultSchema = z
  .object({
    validations: z
      .array(ValidationSchema)
      .meta({
        description:
          'A list of validations (includes both executed as well as not executed validations).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains the current validation results.' })

export type ValidationResult = z.infer<typeof ValidationResultSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    validationResult: ValidationResultSchema.meta({
      description: 'Output only. Results of executed validations if there are any.',
      readOnly: true,
    }).exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const StartBackfillJobRequestSchema = z
  .object({})
  .meta({
    description: 'Request for manually initiating a backfill job for a specific stream object.',
  })

export type StartBackfillJobRequest = z.infer<typeof StartBackfillJobRequestSchema>

export const StartBackfillJobResponseSchema = z
  .object({
    object: StreamObjectSchema.meta({
      description: 'The stream object resource a backfill job was started for.',
    }).exactOptional(),
  })
  .meta({
    description: 'Response for manually initiating a backfill job for a specific stream object.',
  })

export type StartBackfillJobResponse = z.infer<typeof StartBackfillJobResponseSchema>

export const StopBackfillJobRequestSchema = z
  .object({})
  .meta({
    description:
      'Request for manually stopping a running backfill job for a specific stream object.',
  })

export type StopBackfillJobRequest = z.infer<typeof StopBackfillJobRequestSchema>

export const StopBackfillJobResponseSchema = z
  .object({
    object: StreamObjectSchema.meta({
      description: 'The stream object resource the backfill job was stopped for.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for manually stop a backfill job for a specific stream object.' })

export type StopBackfillJobResponse = z.infer<typeof StopBackfillJobResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: StreamObjectSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
    requestId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: StreamSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1NameFetchStaticIpsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: FetchStaticIpsResponseSchema,
})

export const postV1ObjectStartBackfillJobHandler = defineHandler({
  param: z.object({ object: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StartBackfillJobRequestSchema,
  response: StartBackfillJobResponseSchema,
})

export const postV1ObjectStopBackfillJobHandler = defineHandler({
  param: z.object({ object: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StopBackfillJobRequestSchema,
  response: StopBackfillJobResponseSchema,
})

export const getV1ParentConnectionProfilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListConnectionProfilesResponseSchema,
})

export const postV1ParentConnectionProfilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    connectionProfileId: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
    requestId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: ConnectionProfileSchema,
  response: OperationSchema,
})

export const postV1ParentConnectionProfilesDiscoverHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DiscoverConnectionProfileRequestSchema,
  response: DiscoverConnectionProfileResponseSchema,
})

export const getV1ParentObjectsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListStreamObjectsResponseSchema,
})

export const postV1ParentObjectsLookupHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LookupStreamObjectRequestSchema,
  response: StreamObjectSchema,
})

export const getV1ParentPrivateConnectionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPrivateConnectionsResponseSchema,
})

export const postV1ParentPrivateConnectionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
    privateConnectionId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: PrivateConnectionSchema,
  response: OperationSchema,
})

export const getV1ParentRoutesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRoutesResponseSchema,
})

export const postV1ParentRoutesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    routeId: z.string().exactOptional(),
  }),
  json: RouteSchema,
  response: OperationSchema,
})

export const getV1ParentStreamsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListStreamsResponseSchema,
})

export const postV1ParentStreamsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
    requestId: z.string().exactOptional(),
    streamId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: StreamSchema,
  response: OperationSchema,
})
