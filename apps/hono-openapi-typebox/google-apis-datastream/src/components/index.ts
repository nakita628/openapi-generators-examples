import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AvroFileFormatSchema = Type.Object(
  {},
  { ref: 'AvroFileFormat', description: 'AVRO file format configuration.' },
)

export type AvroFileFormat = Static<typeof AvroFileFormatSchema>

export const MysqlColumnSchema = Type.Object(
  {
    collation: Type.Optional(Type.String({ description: 'Column collation.' })),
    column: Type.Optional(Type.String({ description: 'Column name.' })),
    dataType: Type.Optional(
      Type.String({
        description:
          'The MySQL data type. Full data types list can be found here: https://dev.mysql.com/doc/refman/8.0/en/data-types.html',
      }),
    ),
    length: Type.Optional(Type.Integer({ description: 'Column length.' })),
    nullable: Type.Optional(
      Type.Boolean({ description: 'Whether or not the column can accept a null value.' }),
    ),
    ordinalPosition: Type.Optional(
      Type.Integer({ description: 'The ordinal position of the column in the table.' }),
    ),
    primaryKey: Type.Optional(
      Type.Boolean({ description: 'Whether or not the column represents a primary key.' }),
    ),
  },
  { ref: 'MysqlColumn', description: 'MySQL Column.' },
)

export type MysqlColumn = Static<typeof MysqlColumnSchema>

export const MysqlTableSchema = Type.Object(
  {
    mysqlColumns: Type.Optional(
      Type.Array(MysqlColumnSchema, {
        description:
          'MySQL columns in the database. When unspecified as part of include/exclude objects, includes/excludes everything.',
      }),
    ),
    table: Type.Optional(Type.String({ description: 'Table name.' })),
  },
  { ref: 'MysqlTable', description: 'MySQL table.' },
)

export type MysqlTable = Static<typeof MysqlTableSchema>

export const MysqlDatabaseSchema = Type.Object(
  {
    database: Type.Optional(Type.String({ description: 'Database name.' })),
    mysqlTables: Type.Optional(
      Type.Array(MysqlTableSchema, { description: 'Tables in the database.' }),
    ),
  },
  { ref: 'MysqlDatabase', description: 'MySQL database.' },
)

export type MysqlDatabase = Static<typeof MysqlDatabaseSchema>

export const MysqlRdbmsSchema = Type.Object(
  {
    mysqlDatabases: Type.Optional(
      Type.Array(MysqlDatabaseSchema, { description: 'Mysql databases on the server' }),
    ),
  },
  { ref: 'MysqlRdbms', description: 'MySQL database structure' },
)

export type MysqlRdbms = Static<typeof MysqlRdbmsSchema>

export const OracleColumnSchema = Type.Object(
  {
    column: Type.Optional(Type.String({ description: 'Column name.' })),
    dataType: Type.Optional(Type.String({ description: 'The Oracle data type.' })),
    encoding: Type.Optional(Type.String({ description: 'Column encoding.' })),
    length: Type.Optional(Type.Integer({ description: 'Column length.' })),
    nullable: Type.Optional(
      Type.Boolean({ description: 'Whether or not the column can accept a null value.' }),
    ),
    ordinalPosition: Type.Optional(
      Type.Integer({ description: 'The ordinal position of the column in the table.' }),
    ),
    precision: Type.Optional(Type.Integer({ description: 'Column precision.' })),
    primaryKey: Type.Optional(
      Type.Boolean({ description: 'Whether or not the column represents a primary key.' }),
    ),
    scale: Type.Optional(Type.Integer({ description: 'Column scale.' })),
  },
  { ref: 'OracleColumn', description: 'Oracle Column.' },
)

export type OracleColumn = Static<typeof OracleColumnSchema>

export const OracleTableSchema = Type.Object(
  {
    oracleColumns: Type.Optional(
      Type.Array(OracleColumnSchema, {
        description:
          'Oracle columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
      }),
    ),
    table: Type.Optional(Type.String({ description: 'Table name.' })),
  },
  { ref: 'OracleTable', description: 'Oracle table.' },
)

export type OracleTable = Static<typeof OracleTableSchema>

export const OracleSchemaSchema = Type.Object(
  {
    oracleTables: Type.Optional(
      Type.Array(OracleTableSchema, { description: 'Tables in the schema.' }),
    ),
    schema: Type.Optional(Type.String({ description: 'Schema name.' })),
  },
  { ref: 'OracleSchema', description: 'Oracle schema.' },
)

export type OracleSchema = Static<typeof OracleSchemaSchema>

export const OracleRdbmsSchema = Type.Object(
  {
    oracleSchemas: Type.Optional(
      Type.Array(OracleSchemaSchema, {
        description: 'Oracle schemas/databases in the database server.',
      }),
    ),
  },
  { ref: 'OracleRdbms', description: 'Oracle database structure.' },
)

export type OracleRdbms = Static<typeof OracleRdbmsSchema>

export const PostgresqlColumnSchema = Type.Object(
  {
    column: Type.Optional(Type.String({ description: 'Column name.' })),
    dataType: Type.Optional(Type.String({ description: 'The PostgreSQL data type.' })),
    length: Type.Optional(Type.Integer({ description: 'Column length.' })),
    nullable: Type.Optional(
      Type.Boolean({ description: 'Whether or not the column can accept a null value.' }),
    ),
    ordinalPosition: Type.Optional(
      Type.Integer({ description: 'The ordinal position of the column in the table.' }),
    ),
    precision: Type.Optional(Type.Integer({ description: 'Column precision.' })),
    primaryKey: Type.Optional(
      Type.Boolean({ description: 'Whether or not the column represents a primary key.' }),
    ),
    scale: Type.Optional(Type.Integer({ description: 'Column scale.' })),
  },
  { ref: 'PostgresqlColumn', description: 'PostgreSQL Column.' },
)

export type PostgresqlColumn = Static<typeof PostgresqlColumnSchema>

export const PostgresqlTableSchema = Type.Object(
  {
    postgresqlColumns: Type.Optional(
      Type.Array(PostgresqlColumnSchema, {
        description:
          'PostgreSQL columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
      }),
    ),
    table: Type.Optional(Type.String({ description: 'Table name.' })),
  },
  { ref: 'PostgresqlTable', description: 'PostgreSQL table.' },
)

export type PostgresqlTable = Static<typeof PostgresqlTableSchema>

export const PostgresqlSchemaSchema = Type.Object(
  {
    postgresqlTables: Type.Optional(
      Type.Array(PostgresqlTableSchema, { description: 'Tables in the schema.' }),
    ),
    schema: Type.Optional(Type.String({ description: 'Schema name.' })),
  },
  { ref: 'PostgresqlSchema', description: 'PostgreSQL schema.' },
)

export type PostgresqlSchema = Static<typeof PostgresqlSchemaSchema>

export const PostgresqlRdbmsSchema = Type.Object(
  {
    postgresqlSchemas: Type.Optional(
      Type.Array(PostgresqlSchemaSchema, {
        description: 'PostgreSQL schemas in the database server.',
      }),
    ),
  },
  { ref: 'PostgresqlRdbms', description: 'PostgreSQL database structure.' },
)

export type PostgresqlRdbms = Static<typeof PostgresqlRdbmsSchema>

export const BackfillAllStrategySchema = Type.Object(
  {
    mysqlExcludedObjects: Type.Optional(MysqlRdbmsSchema),
    oracleExcludedObjects: Type.Optional(OracleRdbmsSchema),
    postgresqlExcludedObjects: Type.Optional(PostgresqlRdbmsSchema),
  },
  {
    ref: 'BackfillAllStrategy',
    description:
      "Backfill strategy to automatically backfill the Stream's objects. Specific objects can be excluded.",
  },
)

export type BackfillAllStrategy = Static<typeof BackfillAllStrategySchema>

export const ErrorSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional information about the error.',
      }),
    ),
    errorTime: Type.Optional(Type.String({ description: 'The time when the error occurred.' })),
    errorUuid: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this specific error, allowing it to be traced throughout the system in logs and API responses.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A message containing more information about the error that occurred.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'A title that explains the reason for the error.' }),
    ),
  },
  { ref: 'Error', description: 'Represent a user-facing Error.' },
)

export type Error = Static<typeof ErrorSchema>

export const BackfillJobSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'Output only. Errors which caused the backfill job to fail.',
        readOnly: true,
      }),
    ),
    lastEndTime: Type.Optional(
      Type.String({ description: "Output only. Backfill job's end time.", readOnly: true }),
    ),
    lastStartTime: Type.Optional(
      Type.String({ description: "Output only. Backfill job's start time.", readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('STOPPED'),
          Type.Literal('FAILED'),
          Type.Literal('COMPLETED'),
          Type.Literal('UNSUPPORTED'),
        ],
        { description: 'Backfill job state.' },
      ),
    ),
    trigger: Type.Optional(
      Type.Union(
        [Type.Literal('TRIGGER_UNSPECIFIED'), Type.Literal('AUTOMATIC'), Type.Literal('MANUAL')],
        { description: "Backfill job's triggering reason." },
      ),
    ),
  },
  { ref: 'BackfillJob', description: 'Represents a backfill job on a specific stream object.' },
)

export type BackfillJob = Static<typeof BackfillJobSchema>

export const BackfillNoneStrategySchema = Type.Object(
  {},
  {
    ref: 'BackfillNoneStrategy',
    description: "Backfill strategy to disable automatic backfill for the Stream's objects.",
  },
)

export type BackfillNoneStrategy = Static<typeof BackfillNoneStrategySchema>

export const SingleTargetDatasetSchema = Type.Object(
  {
    datasetId: Type.Optional(Type.String({ description: 'The dataset ID of the target dataset.' })),
  },
  {
    ref: 'SingleTargetDataset',
    description: 'A single target dataset to which all data will be streamed.',
  },
)

export type SingleTargetDataset = Static<typeof SingleTargetDatasetSchema>

export const DatasetTemplateSchema = Type.Object(
  {
    datasetIdPrefix: Type.Optional(
      Type.String({
        description:
          'If supplied, every created dataset will have its name prefixed by the provided value. The prefix and name will be separated by an underscore. i.e. _.',
      }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key. i.e. projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{cryptoKey}. See https://cloud.google.com/bigquery/docs/customer-managed-encryption for more information.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Required. The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
      }),
    ),
  },
  { ref: 'DatasetTemplate', description: 'Dataset template used for dynamic dataset creation.' },
)

export type DatasetTemplate = Static<typeof DatasetTemplateSchema>

export const SourceHierarchyDatasetsSchema = Type.Object(
  { datasetTemplate: Type.Optional(DatasetTemplateSchema) },
  {
    ref: 'SourceHierarchyDatasets',
    description:
      'Destination datasets are created so that hierarchy of the destination data objects matches the source hierarchy.',
  },
)

export type SourceHierarchyDatasets = Static<typeof SourceHierarchyDatasetsSchema>

export const BigQueryDestinationConfigSchema = Type.Object(
  {
    dataFreshness: Type.Optional(
      Type.String({
        description:
          'The guaranteed data freshness (in seconds) when querying tables created by the stream. Editing this field will only affect new tables created in the future, but existing tables will not be impacted. Lower values mean that queries will return fresher data, but may result in higher cost.',
      }),
    ),
    singleTargetDataset: Type.Optional(SingleTargetDatasetSchema),
    sourceHierarchyDatasets: Type.Optional(SourceHierarchyDatasetsSchema),
  },
  { ref: 'BigQueryDestinationConfig', description: 'BigQuery destination configuration' },
)

export type BigQueryDestinationConfig = Static<typeof BigQueryDestinationConfigSchema>

export const BigQueryProfileSchema = Type.Object(
  {},
  { ref: 'BigQueryProfile', description: 'BigQuery warehouse profile.' },
)

export type BigQueryProfile = Static<typeof BigQueryProfileSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const ForwardSshTunnelConnectivitySchema = Type.Object(
  {
    hostname: Type.Optional(Type.String({ description: 'Required. Hostname for the SSH tunnel.' })),
    password: Type.Optional(Type.String({ description: 'Input only. SSH password.' })),
    port: Type.Optional(
      Type.Integer({ description: 'Port for the SSH tunnel, default value is 22.' }),
    ),
    privateKey: Type.Optional(Type.String({ description: 'Input only. SSH private key.' })),
    username: Type.Optional(Type.String({ description: 'Required. Username for the SSH tunnel.' })),
  },
  { ref: 'ForwardSshTunnelConnectivity', description: 'Forward SSH Tunnel connectivity.' },
)

export type ForwardSshTunnelConnectivity = Static<typeof ForwardSshTunnelConnectivitySchema>

export const GcsProfileSchema = Type.Object(
  {
    bucket: Type.Optional(Type.String({ description: 'Required. The Cloud Storage bucket name.' })),
    rootPath: Type.Optional(
      Type.String({ description: 'The root path inside the Cloud Storage bucket.' }),
    ),
  },
  { ref: 'GcsProfile', description: 'Cloud Storage bucket profile.' },
)

export type GcsProfile = Static<typeof GcsProfileSchema>

export const MysqlSslConfigSchema = Type.Object(
  {
    caCertificate: Type.Optional(
      Type.String({
        description:
          "Input only. PEM-encoded certificate of the CA that signed the source database server's certificate.",
      }),
    ),
    caCertificateSet: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the ca_certificate field is set.',
        readOnly: true,
      }),
    ),
    clientCertificate: Type.Optional(
      Type.String({
        description:
          "Input only. PEM-encoded certificate that will be used by the replica to authenticate against the source database server. If this field is used then the 'client_key' and the 'ca_certificate' fields are mandatory.",
      }),
    ),
    clientCertificateSet: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the client_certificate field is set.',
        readOnly: true,
      }),
    ),
    clientKey: Type.Optional(
      Type.String({
        description:
          "Input only. PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' and the 'ca_certificate' fields are mandatory.",
      }),
    ),
    clientKeySet: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates whether the client_key field is set.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'MysqlSslConfig', description: 'MySQL SSL configuration information.' },
)

export type MysqlSslConfig = Static<typeof MysqlSslConfigSchema>

export const MysqlProfileSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.String({ description: 'Required. Hostname for the MySQL connection.' }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Required. Input only. Password for the MySQL connection.' }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'Port for the MySQL connection, default value is 3306.' }),
    ),
    sslConfig: Type.Optional(MysqlSslConfigSchema),
    username: Type.Optional(
      Type.String({ description: 'Required. Username for the MySQL connection.' }),
    ),
  },
  { ref: 'MysqlProfile', description: 'MySQL database profile.' },
)

export type MysqlProfile = Static<typeof MysqlProfileSchema>

export const OracleProfileSchema = Type.Object(
  {
    connectionAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Connection string attributes' }),
    ),
    databaseService: Type.Optional(
      Type.String({ description: 'Required. Database for the Oracle connection.' }),
    ),
    hostname: Type.Optional(
      Type.String({ description: 'Required. Hostname for the Oracle connection.' }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Required. Password for the Oracle connection.' }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'Port for the Oracle connection, default value is 1521.' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'Required. Username for the Oracle connection.' }),
    ),
  },
  { ref: 'OracleProfile', description: 'Oracle database profile.' },
)

export type OracleProfile = Static<typeof OracleProfileSchema>

export const PostgresqlProfileSchema = Type.Object(
  {
    database: Type.Optional(
      Type.String({ description: 'Required. Database for the PostgreSQL connection.' }),
    ),
    hostname: Type.Optional(
      Type.String({ description: 'Required. Hostname for the PostgreSQL connection.' }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Required. Password for the PostgreSQL connection.' }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'Port for the PostgreSQL connection, default value is 5432.' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'Required. Username for the PostgreSQL connection.' }),
    ),
  },
  { ref: 'PostgresqlProfile', description: 'PostgreSQL database profile.' },
)

export type PostgresqlProfile = Static<typeof PostgresqlProfileSchema>

export const PrivateConnectivitySchema = Type.Object(
  {
    privateConnection: Type.Optional(
      Type.String({
        description:
          'Required. A reference to a private connection resource. Format: `projects/{project}/locations/{location}/privateConnections/{name}`',
      }),
    ),
  },
  { ref: 'PrivateConnectivity', description: 'Private Connectivity' },
)

export type PrivateConnectivity = Static<typeof PrivateConnectivitySchema>

export const StaticServiceIpConnectivitySchema = Type.Object(
  {},
  {
    ref: 'StaticServiceIpConnectivity',
    description:
      'Static IP address connectivity. Used when the source database is configured to allow incoming connections from the Datastream public IP addresses for the region specified in the connection profile.',
  },
)

export type StaticServiceIpConnectivity = Static<typeof StaticServiceIpConnectivitySchema>

export const ConnectionProfileSchema = Type.Object(
  {
    bigqueryProfile: Type.Optional(BigQueryProfileSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The create time of the resource.', readOnly: true }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Required. Display name.' })),
    forwardSshConnectivity: Type.Optional(ForwardSshTunnelConnectivitySchema),
    gcsProfile: Type.Optional(GcsProfileSchema),
    labels: Type.Optional(Type.Record(Type.String(), Type.String(), { description: 'Labels.' })),
    mysqlProfile: Type.Optional(MysqlProfileSchema),
    name: Type.Optional(
      Type.String({ description: "Output only. The resource's name.", readOnly: true }),
    ),
    oracleProfile: Type.Optional(OracleProfileSchema),
    postgresqlProfile: Type.Optional(PostgresqlProfileSchema),
    privateConnectivity: Type.Optional(PrivateConnectivitySchema),
    staticServiceIpConnectivity: Type.Optional(StaticServiceIpConnectivitySchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The update time of the resource.', readOnly: true }),
    ),
  },
  {
    ref: 'ConnectionProfile',
    description:
      'A set of reusable connection configurations to be used as a source or destination for a stream.',
  },
)

export type ConnectionProfile = Static<typeof ConnectionProfileSchema>

export const JsonFileFormatSchema = Type.Object(
  {
    compression: Type.Optional(
      Type.Union(
        [
          Type.Literal('JSON_COMPRESSION_UNSPECIFIED'),
          Type.Literal('NO_COMPRESSION'),
          Type.Literal('GZIP'),
        ],
        { description: 'Compression of the loaded JSON file.' },
      ),
    ),
    schemaFileFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCHEMA_FILE_FORMAT_UNSPECIFIED'),
          Type.Literal('NO_SCHEMA_FILE'),
          Type.Literal('AVRO_SCHEMA_FILE'),
        ],
        { description: 'The schema file format along JSON data files.' },
      ),
    ),
  },
  { ref: 'JsonFileFormat', description: 'JSON file format configuration.' },
)

export type JsonFileFormat = Static<typeof JsonFileFormatSchema>

export const GcsDestinationConfigSchema = Type.Object(
  {
    avroFileFormat: Type.Optional(AvroFileFormatSchema),
    fileRotationInterval: Type.Optional(
      Type.String({
        description:
          'The maximum duration for which new events are added before a file is closed and a new file is created.',
      }),
    ),
    fileRotationMb: Type.Optional(
      Type.Integer({ description: 'The maximum file size to be saved in the bucket.' }),
    ),
    jsonFileFormat: Type.Optional(JsonFileFormatSchema),
    path: Type.Optional(
      Type.String({ description: 'Path inside the Cloud Storage bucket to write data to.' }),
    ),
  },
  { ref: 'GcsDestinationConfig', description: 'Google Cloud Storage destination configuration' },
)

export type GcsDestinationConfig = Static<typeof GcsDestinationConfigSchema>

export const DestinationConfigSchema = Type.Object(
  {
    bigqueryDestinationConfig: Type.Optional(BigQueryDestinationConfigSchema),
    destinationConnectionProfile: Type.Optional(
      Type.String({
        description:
          'Required. Destination connection profile resource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
      }),
    ),
    gcsDestinationConfig: Type.Optional(GcsDestinationConfigSchema),
  },
  { ref: 'DestinationConfig', description: 'The configuration of the stream destination.' },
)

export type DestinationConfig = Static<typeof DestinationConfigSchema>

export const DiscoverConnectionProfileRequestSchema = Type.Object(
  {
    connectionProfile: Type.Optional(ConnectionProfileSchema),
    connectionProfileName: Type.Optional(
      Type.String({ description: 'A reference to an existing connection profile.' }),
    ),
    fullHierarchy: Type.Optional(
      Type.Boolean({
        description:
          'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
      }),
    ),
    hierarchyDepth: Type.Optional(
      Type.Integer({
        description: 'The number of hierarchy levels below the current level to be retrieved.',
      }),
    ),
    mysqlRdbms: Type.Optional(MysqlRdbmsSchema),
    oracleRdbms: Type.Optional(OracleRdbmsSchema),
    postgresqlRdbms: Type.Optional(PostgresqlRdbmsSchema),
  },
  {
    ref: 'DiscoverConnectionProfileRequest',
    description: "Request message for 'discover' ConnectionProfile request.",
  },
)

export type DiscoverConnectionProfileRequest = Static<typeof DiscoverConnectionProfileRequestSchema>

export const DiscoverConnectionProfileResponseSchema = Type.Object(
  {
    mysqlRdbms: Type.Optional(MysqlRdbmsSchema),
    oracleRdbms: Type.Optional(OracleRdbmsSchema),
    postgresqlRdbms: Type.Optional(PostgresqlRdbmsSchema),
  },
  { ref: 'DiscoverConnectionProfileResponse', description: 'Response from a discover request.' },
)

export type DiscoverConnectionProfileResponse = Static<
  typeof DiscoverConnectionProfileResponseSchema
>

export const DropLargeObjectsSchema = Type.Object(
  {},
  { ref: 'DropLargeObjects', description: 'Configuration to drop large object values.' },
)

export type DropLargeObjects = Static<typeof DropLargeObjectsSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FetchStaticIpsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    staticIps: Type.Optional(
      Type.Array(Type.String(), { description: 'list of static ips by account' }),
    ),
  },
  {
    ref: 'FetchStaticIpsResponse',
    description: "Response message for a 'FetchStaticIps' response.",
  },
)

export type FetchStaticIpsResponse = Static<typeof FetchStaticIpsResponseSchema>

export const ListConnectionProfilesResponseSchema = Type.Object(
  {
    connectionProfiles: Type.Optional(
      Type.Array(ConnectionProfileSchema, { description: 'List of connection profiles.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListConnectionProfilesResponse',
    description: 'Response message for listing connection profiles.',
  },
)

export type ListConnectionProfilesResponse = Static<typeof ListConnectionProfilesResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const VpcPeeringConfigSchema = Type.Object(
  {
    subnet: Type.Optional(
      Type.String({ description: 'Required. A free subnet for peering. (CIDR of /29)' }),
    ),
    vpc: Type.Optional(
      Type.String({
        description:
          'Required. Fully qualified name of the VPC that Datastream will peer to. Format: `projects/{project}/global/{networks}/{name}`',
      }),
    ),
  },
  {
    ref: 'VpcPeeringConfig',
    description:
      "The VPC Peering configuration is used to create VPC peering between Datastream and the consumer's VPC.",
  },
)

export type VpcPeeringConfig = Static<typeof VpcPeeringConfigSchema>

export const PrivateConnectionSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The create time of the resource.', readOnly: true }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Required. Display name.' })),
    error: Type.Optional(ErrorSchema),
    labels: Type.Optional(Type.Record(Type.String(), Type.String(), { description: 'Labels.' })),
    name: Type.Optional(
      Type.String({ description: "Output only. The resource's name.", readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('CREATED'),
          Type.Literal('FAILED'),
          Type.Literal('DELETING'),
          Type.Literal('FAILED_TO_DELETE'),
        ],
        { description: 'Output only. The state of the Private Connection.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The update time of the resource.', readOnly: true }),
    ),
    vpcPeeringConfig: Type.Optional(VpcPeeringConfigSchema),
  },
  {
    ref: 'PrivateConnection',
    description:
      "The PrivateConnection resource is used to establish private connectivity between Datastream and a customer's network.",
  },
)

export type PrivateConnection = Static<typeof PrivateConnectionSchema>

export const ListPrivateConnectionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    privateConnections: Type.Optional(
      Type.Array(PrivateConnectionSchema, {
        description: 'List of private connectivity configurations.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListPrivateConnectionsResponse',
    description: 'Response containing a list of private connection configurations.',
  },
)

export type ListPrivateConnectionsResponse = Static<typeof ListPrivateConnectionsResponseSchema>

export const RouteSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The create time of the resource.', readOnly: true }),
    ),
    destinationAddress: Type.Optional(
      Type.String({ description: 'Required. Destination address for connection' }),
    ),
    destinationPort: Type.Optional(
      Type.Integer({ description: 'Destination port for connection' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Required. Display name.' })),
    labels: Type.Optional(Type.Record(Type.String(), Type.String(), { description: 'Labels.' })),
    name: Type.Optional(
      Type.String({ description: "Output only. The resource's name.", readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The update time of the resource.', readOnly: true }),
    ),
  },
  {
    ref: 'Route',
    description:
      'The route resource is the child of the private connection resource, used for defining a route for a private connection.',
  },
)

export type Route = Static<typeof RouteSchema>

export const ListRoutesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    routes: Type.Optional(Type.Array(RouteSchema, { description: 'List of Routes.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListRoutesResponse', description: 'Route list response.' },
)

export type ListRoutesResponse = Static<typeof ListRoutesResponseSchema>

export const MysqlObjectIdentifierSchema = Type.Object(
  {
    database: Type.Optional(Type.String({ description: 'Required. The database name.' })),
    table: Type.Optional(Type.String({ description: 'Required. The table name.' })),
  },
  { ref: 'MysqlObjectIdentifier', description: 'Mysql data source object identifier.' },
)

export type MysqlObjectIdentifier = Static<typeof MysqlObjectIdentifierSchema>

export const OracleObjectIdentifierSchema = Type.Object(
  {
    schema: Type.Optional(Type.String({ description: 'Required. The schema name.' })),
    table: Type.Optional(Type.String({ description: 'Required. The table name.' })),
  },
  { ref: 'OracleObjectIdentifier', description: 'Oracle data source object identifier.' },
)

export type OracleObjectIdentifier = Static<typeof OracleObjectIdentifierSchema>

export const PostgresqlObjectIdentifierSchema = Type.Object(
  {
    schema: Type.Optional(Type.String({ description: 'Required. The schema name.' })),
    table: Type.Optional(Type.String({ description: 'Required. The table name.' })),
  },
  { ref: 'PostgresqlObjectIdentifier', description: 'PostgreSQL data source object identifier.' },
)

export type PostgresqlObjectIdentifier = Static<typeof PostgresqlObjectIdentifierSchema>

export const SourceObjectIdentifierSchema = Type.Object(
  {
    mysqlIdentifier: Type.Optional(MysqlObjectIdentifierSchema),
    oracleIdentifier: Type.Optional(OracleObjectIdentifierSchema),
    postgresqlIdentifier: Type.Optional(PostgresqlObjectIdentifierSchema),
  },
  {
    ref: 'SourceObjectIdentifier',
    description: 'Represents an identifier of an object in the data source.',
  },
)

export type SourceObjectIdentifier = Static<typeof SourceObjectIdentifierSchema>

export const StreamObjectSchema = Type.Object(
  {
    backfillJob: Type.Optional(BackfillJobSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The creation time of the object.', readOnly: true }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Required. Display name.' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'Output only. Active errors on the object.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: "Output only. The object resource's name.", readOnly: true }),
    ),
    sourceObject: Type.Optional(SourceObjectIdentifierSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update time of the object.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'StreamObject', description: 'A specific stream object (e.g a specific DB table).' },
)

export type StreamObject = Static<typeof StreamObjectSchema>

export const ListStreamObjectsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token, which can be sent as `page_token` to retrieve the next page.',
      }),
    ),
    streamObjects: Type.Optional(
      Type.Array(StreamObjectSchema, { description: 'List of stream objects.' }),
    ),
  },
  {
    ref: 'ListStreamObjectsResponse',
    description: 'Response containing the objects for a stream.',
  },
)

export type ListStreamObjectsResponse = Static<typeof ListStreamObjectsResponseSchema>

export const MysqlSourceConfigSchema = Type.Object(
  {
    excludeObjects: Type.Optional(MysqlRdbmsSchema),
    includeObjects: Type.Optional(MysqlRdbmsSchema),
    maxConcurrentBackfillTasks: Type.Optional(
      Type.Integer({
        description:
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      }),
    ),
    maxConcurrentCdcTasks: Type.Optional(
      Type.Integer({
        description:
          "Maximum number of concurrent CDC tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      }),
    ),
  },
  { ref: 'MysqlSourceConfig', description: 'MySQL source configuration' },
)

export type MysqlSourceConfig = Static<typeof MysqlSourceConfigSchema>

export const StreamLargeObjectsSchema = Type.Object(
  {},
  { ref: 'StreamLargeObjects', description: 'Configuration to stream large object values.' },
)

export type StreamLargeObjects = Static<typeof StreamLargeObjectsSchema>

export const OracleSourceConfigSchema = Type.Object(
  {
    dropLargeObjects: Type.Optional(DropLargeObjectsSchema),
    excludeObjects: Type.Optional(OracleRdbmsSchema),
    includeObjects: Type.Optional(OracleRdbmsSchema),
    maxConcurrentBackfillTasks: Type.Optional(
      Type.Integer({
        description:
          "Maximum number of concurrent backfill tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
      }),
    ),
    maxConcurrentCdcTasks: Type.Optional(
      Type.Integer({
        description:
          "Maximum number of concurrent CDC tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
      }),
    ),
    streamLargeObjects: Type.Optional(StreamLargeObjectsSchema),
  },
  { ref: 'OracleSourceConfig', description: 'Oracle data source configuration' },
)

export type OracleSourceConfig = Static<typeof OracleSourceConfigSchema>

export const PostgresqlSourceConfigSchema = Type.Object(
  {
    excludeObjects: Type.Optional(PostgresqlRdbmsSchema),
    includeObjects: Type.Optional(PostgresqlRdbmsSchema),
    maxConcurrentBackfillTasks: Type.Optional(
      Type.Integer({
        description:
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      }),
    ),
    publication: Type.Optional(
      Type.String({
        description:
          "Required. The name of the publication that includes the set of all tables that are defined in the stream's include_objects.",
      }),
    ),
    replicationSlot: Type.Optional(
      Type.String({
        description:
          "Required. Immutable. The name of the logical replication slot that's configured with the pgoutput plugin.",
      }),
    ),
  },
  { ref: 'PostgresqlSourceConfig', description: 'PostgreSQL data source configuration' },
)

export type PostgresqlSourceConfig = Static<typeof PostgresqlSourceConfigSchema>

export const SourceConfigSchema = Type.Object(
  {
    mysqlSourceConfig: Type.Optional(MysqlSourceConfigSchema),
    oracleSourceConfig: Type.Optional(OracleSourceConfigSchema),
    postgresqlSourceConfig: Type.Optional(PostgresqlSourceConfigSchema),
    sourceConnectionProfile: Type.Optional(
      Type.String({
        description:
          'Required. Source connection profile resoource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
      }),
    ),
  },
  { ref: 'SourceConfig', description: 'The configuration of the stream source.' },
)

export type SourceConfig = Static<typeof SourceConfigSchema>

export const StreamSchema = Type.Object(
  {
    backfillAll: Type.Optional(BackfillAllStrategySchema),
    backfillNone: Type.Optional(BackfillNoneStrategySchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The creation time of the stream.', readOnly: true }),
    ),
    customerManagedEncryptionKey: Type.Optional(
      Type.String({
        description:
          'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
      }),
    ),
    destinationConfig: Type.Optional(DestinationConfigSchema),
    displayName: Type.Optional(Type.String({ description: 'Required. Display name.' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'Output only. Errors on the Stream.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(Type.Record(Type.String(), Type.String(), { description: 'Labels.' })),
    name: Type.Optional(
      Type.String({ description: "Output only. The stream's name.", readOnly: true }),
    ),
    sourceConfig: Type.Optional(SourceConfigSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('RUNNING'),
          Type.Literal('PAUSED'),
          Type.Literal('MAINTENANCE'),
          Type.Literal('FAILED'),
          Type.Literal('FAILED_PERMANENTLY'),
          Type.Literal('STARTING'),
          Type.Literal('DRAINING'),
        ],
        { description: 'The state of the stream.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update time of the stream.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Stream',
    description: 'A resource representing streaming data from a source to a destination.',
  },
)

export type Stream = Static<typeof StreamSchema>

export const ListStreamsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    streams: Type.Optional(Type.Array(StreamSchema, { description: 'List of streams' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListStreamsResponse', description: 'Response message for listing streams.' },
)

export type ListStreamsResponse = Static<typeof ListStreamsResponseSchema>

export const LookupStreamObjectRequestSchema = Type.Object(
  { sourceObjectIdentifier: Type.Optional(SourceObjectIdentifierSchema) },
  {
    ref: 'LookupStreamObjectRequest',
    description: 'Request for looking up a specific stream object by its source object identifier.',
  },
)

export type LookupStreamObjectRequest = Static<typeof LookupStreamObjectRequestSchema>

export const ValidationMessageSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'A custom code identifying this specific message.' }),
    ),
    level: Type.Optional(
      Type.Union(
        [Type.Literal('LEVEL_UNSPECIFIED'), Type.Literal('WARNING'), Type.Literal('ERROR')],
        { description: 'Message severity level (warning or error).' },
      ),
    ),
    message: Type.Optional(Type.String({ description: 'The result of the validation.' })),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional metadata related to the result.',
      }),
    ),
  },
  { ref: 'ValidationMessage', description: 'Represent user-facing validation result message.' },
)

export type ValidationMessage = Static<typeof ValidationMessageSchema>

export const ValidationSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'A custom code identifying this validation.' })),
    description: Type.Optional(
      Type.String({ description: 'A short description of the validation.' }),
    ),
    message: Type.Optional(
      Type.Array(ValidationMessageSchema, {
        description: 'Messages reflecting the validation results.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_EXECUTED'),
          Type.Literal('FAILED'),
          Type.Literal('PASSED'),
        ],
        { description: 'Validation execution status.' },
      ),
    ),
  },
  { ref: 'Validation', description: 'A validation to perform on a stream.' },
)

export type Validation = Static<typeof ValidationSchema>

export const ValidationResultSchema = Type.Object(
  {
    validations: Type.Optional(
      Type.Array(ValidationSchema, {
        description:
          'A list of validations (includes both executed as well as not executed validations).',
      }),
    ),
  },
  { ref: 'ValidationResult', description: 'Contains the current validation results.' },
)

export type ValidationResult = Static<typeof ValidationResultSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    validationResult: Type.Optional(ValidationResultSchema),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const StartBackfillJobRequestSchema = Type.Object(
  {},
  {
    ref: 'StartBackfillJobRequest',
    description: 'Request for manually initiating a backfill job for a specific stream object.',
  },
)

export type StartBackfillJobRequest = Static<typeof StartBackfillJobRequestSchema>

export const StartBackfillJobResponseSchema = Type.Object(
  { object: Type.Optional(StreamObjectSchema) },
  {
    ref: 'StartBackfillJobResponse',
    description: 'Response for manually initiating a backfill job for a specific stream object.',
  },
)

export type StartBackfillJobResponse = Static<typeof StartBackfillJobResponseSchema>

export const StopBackfillJobRequestSchema = Type.Object(
  {},
  {
    ref: 'StopBackfillJobRequest',
    description:
      'Request for manually stopping a running backfill job for a specific stream object.',
  },
)

export type StopBackfillJobRequest = Static<typeof StopBackfillJobRequestSchema>

export const StopBackfillJobResponseSchema = Type.Object(
  { object: Type.Optional(StreamObjectSchema) },
  {
    ref: 'StopBackfillJobResponse',
    description: 'Response for manually stop a backfill job for a specific stream object.',
  },
)

export type StopBackfillJobResponse = Static<typeof StopBackfillJobResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
