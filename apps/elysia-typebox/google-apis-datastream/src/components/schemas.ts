import { t } from 'elysia'

export const AvroFileFormatSchema = t.Object({}, { description: 'AVRO file format configuration.' })

export const MysqlColumnSchema = t.Object(
  {
    collation: t.Optional(t.String({ description: 'Column collation.' })),
    column: t.Optional(t.String({ description: 'Column name.' })),
    dataType: t.Optional(
      t.String({
        description:
          'The MySQL data type. Full data types list can be found here: https://dev.mysql.com/doc/refman/8.0/en/data-types.html',
      }),
    ),
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column length.',
      }),
    ),
    nullable: t.Optional(
      t.Boolean({ description: 'Whether or not the column can accept a null value.' }),
    ),
    ordinalPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ordinal position of the column in the table.',
      }),
    ),
    primaryKey: t.Optional(
      t.Boolean({ description: 'Whether or not the column represents a primary key.' }),
    ),
  },
  { description: 'MySQL Column.' },
)

export const MysqlTableSchema = t.Object(
  {
    mysqlColumns: t.Optional(
      t.Array(MysqlColumnSchema, {
        description:
          'MySQL columns in the database. When unspecified as part of include/exclude objects, includes/excludes everything.',
      }),
    ),
    table: t.Optional(t.String({ description: 'Table name.' })),
  },
  { description: 'MySQL table.' },
)

export const MysqlDatabaseSchema = t.Object(
  {
    database: t.Optional(t.String({ description: 'Database name.' })),
    mysqlTables: t.Optional(t.Array(MysqlTableSchema, { description: 'Tables in the database.' })),
  },
  { description: 'MySQL database.' },
)

export const MysqlRdbmsSchema = t.Object(
  {
    mysqlDatabases: t.Optional(
      t.Array(MysqlDatabaseSchema, { description: 'Mysql databases on the server' }),
    ),
  },
  { description: 'MySQL database structure' },
)

export const OracleColumnSchema = t.Object(
  {
    column: t.Optional(t.String({ description: 'Column name.' })),
    dataType: t.Optional(t.String({ description: 'The Oracle data type.' })),
    encoding: t.Optional(t.String({ description: 'Column encoding.' })),
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column length.',
      }),
    ),
    nullable: t.Optional(
      t.Boolean({ description: 'Whether or not the column can accept a null value.' }),
    ),
    ordinalPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ordinal position of the column in the table.',
      }),
    ),
    precision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column precision.',
      }),
    ),
    primaryKey: t.Optional(
      t.Boolean({ description: 'Whether or not the column represents a primary key.' }),
    ),
    scale: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column scale.',
      }),
    ),
  },
  { description: 'Oracle Column.' },
)

export const OracleTableSchema = t.Object(
  {
    oracleColumns: t.Optional(
      t.Array(OracleColumnSchema, {
        description:
          'Oracle columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
      }),
    ),
    table: t.Optional(t.String({ description: 'Table name.' })),
  },
  { description: 'Oracle table.' },
)

export const OracleSchemaSchema = t.Object(
  {
    oracleTables: t.Optional(t.Array(OracleTableSchema, { description: 'Tables in the schema.' })),
    schema: t.Optional(t.String({ description: 'Schema name.' })),
  },
  { description: 'Oracle schema.' },
)

export const OracleRdbmsSchema = t.Object(
  {
    oracleSchemas: t.Optional(
      t.Array(OracleSchemaSchema, {
        description: 'Oracle schemas/databases in the database server.',
      }),
    ),
  },
  { description: 'Oracle database structure.' },
)

export const PostgresqlColumnSchema = t.Object(
  {
    column: t.Optional(t.String({ description: 'Column name.' })),
    dataType: t.Optional(t.String({ description: 'The PostgreSQL data type.' })),
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column length.',
      }),
    ),
    nullable: t.Optional(
      t.Boolean({ description: 'Whether or not the column can accept a null value.' }),
    ),
    ordinalPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ordinal position of the column in the table.',
      }),
    ),
    precision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column precision.',
      }),
    ),
    primaryKey: t.Optional(
      t.Boolean({ description: 'Whether or not the column represents a primary key.' }),
    ),
    scale: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column scale.',
      }),
    ),
  },
  { description: 'PostgreSQL Column.' },
)

export const PostgresqlTableSchema = t.Object(
  {
    postgresqlColumns: t.Optional(
      t.Array(PostgresqlColumnSchema, {
        description:
          'PostgreSQL columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
      }),
    ),
    table: t.Optional(t.String({ description: 'Table name.' })),
  },
  { description: 'PostgreSQL table.' },
)

export const PostgresqlSchemaSchema = t.Object(
  {
    postgresqlTables: t.Optional(
      t.Array(PostgresqlTableSchema, { description: 'Tables in the schema.' }),
    ),
    schema: t.Optional(t.String({ description: 'Schema name.' })),
  },
  { description: 'PostgreSQL schema.' },
)

export const PostgresqlRdbmsSchema = t.Object(
  {
    postgresqlSchemas: t.Optional(
      t.Array(PostgresqlSchemaSchema, {
        description: 'PostgreSQL schemas in the database server.',
      }),
    ),
  },
  { description: 'PostgreSQL database structure.' },
)

export const BackfillAllStrategySchema = t.Object(
  {
    mysqlExcludedObjects: t.Optional(MysqlRdbmsSchema),
    oracleExcludedObjects: t.Optional(OracleRdbmsSchema),
    postgresqlExcludedObjects: t.Optional(PostgresqlRdbmsSchema),
  },
  {
    description:
      "Backfill strategy to automatically backfill the Stream's objects. Specific objects can be excluded.",
  },
)

export const ErrorSchema = t.Object(
  {
    details: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Additional information about the error.' }),
    ),
    errorTime: t.Optional(t.String({ description: 'The time when the error occurred.' })),
    errorUuid: t.Optional(
      t.String({
        description:
          'A unique identifier for this specific error, allowing it to be traced throughout the system in logs and API responses.',
      }),
    ),
    message: t.Optional(
      t.String({
        description: 'A message containing more information about the error that occurred.',
      }),
    ),
    reason: t.Optional(
      t.String({ description: 'A title that explains the reason for the error.' }),
    ),
  },
  { description: 'Represent a user-facing Error.' },
)

export const BackfillJobSchema = t.Object(
  {
    errors: t.ReadonlyOptional(
      t.Array(ErrorSchema, {
        description: 'Output only. Errors which caused the backfill job to fail.',
        readOnly: true,
      }),
    ),
    lastEndTime: t.ReadonlyOptional(
      t.String({ description: "Output only. Backfill job's end time.", readOnly: true }),
    ),
    lastStartTime: t.ReadonlyOptional(
      t.String({ description: "Output only. Backfill job's start time.", readOnly: true }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'NOT_STARTED',
          'PENDING',
          'ACTIVE',
          'STOPPED',
          'FAILED',
          'COMPLETED',
          'UNSUPPORTED',
        ],
        { description: 'Backfill job state.', default: undefined },
      ),
    ),
    trigger: t.Optional(
      t.UnionEnum(['TRIGGER_UNSPECIFIED', 'AUTOMATIC', 'MANUAL'], {
        description: "Backfill job's triggering reason.",
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a backfill job on a specific stream object.' },
)

export const BackfillNoneStrategySchema = t.Object(
  {},
  { description: "Backfill strategy to disable automatic backfill for the Stream's objects." },
)

export const SingleTargetDatasetSchema = t.Object(
  { datasetId: t.Optional(t.String({ description: 'The dataset ID of the target dataset.' })) },
  { description: 'A single target dataset to which all data will be streamed.' },
)

export const DatasetTemplateSchema = t.Object(
  {
    datasetIdPrefix: t.Optional(
      t.String({
        description:
          'If supplied, every created dataset will have its name prefixed by the provided value. The prefix and name will be separated by an underscore. i.e. _.',
      }),
    ),
    kmsKeyName: t.Optional(
      t.String({
        description:
          'Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key. i.e. projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{cryptoKey}. See https://cloud.google.com/bigquery/docs/customer-managed-encryption for more information.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Required. The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
      }),
    ),
  },
  { description: 'Dataset template used for dynamic dataset creation.' },
)

export const SourceHierarchyDatasetsSchema = t.Object(
  { datasetTemplate: t.Optional(DatasetTemplateSchema) },
  {
    description:
      'Destination datasets are created so that hierarchy of the destination data objects matches the source hierarchy.',
  },
)

export const BigQueryDestinationConfigSchema = t.Object(
  {
    dataFreshness: t.Optional(
      t.String({
        description:
          'The guaranteed data freshness (in seconds) when querying tables created by the stream. Editing this field will only affect new tables created in the future, but existing tables will not be impacted. Lower values mean that queries will return fresher data, but may result in higher cost.',
      }),
    ),
    singleTargetDataset: t.Optional(SingleTargetDatasetSchema),
    sourceHierarchyDatasets: t.Optional(SourceHierarchyDatasetsSchema),
  },
  { description: 'BigQuery destination configuration' },
)

export const BigQueryProfileSchema = t.Object({}, { description: 'BigQuery warehouse profile.' })

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const ForwardSshTunnelConnectivitySchema = t.Object(
  {
    hostname: t.Optional(t.String({ description: 'Required. Hostname for the SSH tunnel.' })),
    password: t.Optional(t.String({ description: 'Input only. SSH password.' })),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Port for the SSH tunnel, default value is 22.',
      }),
    ),
    privateKey: t.Optional(t.String({ description: 'Input only. SSH private key.' })),
    username: t.Optional(t.String({ description: 'Required. Username for the SSH tunnel.' })),
  },
  { description: 'Forward SSH Tunnel connectivity.' },
)

export const GcsProfileSchema = t.Object(
  {
    bucket: t.Optional(t.String({ description: 'Required. The Cloud Storage bucket name.' })),
    rootPath: t.Optional(
      t.String({ description: 'The root path inside the Cloud Storage bucket.' }),
    ),
  },
  { description: 'Cloud Storage bucket profile.' },
)

export const MysqlSslConfigSchema = t.Object(
  {
    caCertificate: t.Optional(
      t.String({
        description:
          "Input only. PEM-encoded certificate of the CA that signed the source database server's certificate.",
      }),
    ),
    caCertificateSet: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the ca_certificate field is set.',
        readOnly: true,
      }),
    ),
    clientCertificate: t.Optional(
      t.String({
        description:
          "Input only. PEM-encoded certificate that will be used by the replica to authenticate against the source database server. If this field is used then the 'client_key' and the 'ca_certificate' fields are mandatory.",
      }),
    ),
    clientCertificateSet: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the client_certificate field is set.',
        readOnly: true,
      }),
    ),
    clientKey: t.Optional(
      t.String({
        description:
          "Input only. PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' and the 'ca_certificate' fields are mandatory.",
      }),
    ),
    clientKeySet: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates whether the client_key field is set.',
        readOnly: true,
      }),
    ),
  },
  { description: 'MySQL SSL configuration information.' },
)

export const MysqlProfileSchema = t.Object(
  {
    hostname: t.Optional(t.String({ description: 'Required. Hostname for the MySQL connection.' })),
    password: t.Optional(
      t.String({ description: 'Required. Input only. Password for the MySQL connection.' }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Port for the MySQL connection, default value is 3306.',
      }),
    ),
    sslConfig: t.Optional(MysqlSslConfigSchema),
    username: t.Optional(t.String({ description: 'Required. Username for the MySQL connection.' })),
  },
  { description: 'MySQL database profile.' },
)

export const OracleProfileSchema = t.Object(
  {
    connectionAttributes: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Connection string attributes' }),
    ),
    databaseService: t.Optional(
      t.String({ description: 'Required. Database for the Oracle connection.' }),
    ),
    hostname: t.Optional(
      t.String({ description: 'Required. Hostname for the Oracle connection.' }),
    ),
    password: t.Optional(
      t.String({ description: 'Required. Password for the Oracle connection.' }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Port for the Oracle connection, default value is 1521.',
      }),
    ),
    username: t.Optional(
      t.String({ description: 'Required. Username for the Oracle connection.' }),
    ),
  },
  { description: 'Oracle database profile.' },
)

export const PostgresqlProfileSchema = t.Object(
  {
    database: t.Optional(
      t.String({ description: 'Required. Database for the PostgreSQL connection.' }),
    ),
    hostname: t.Optional(
      t.String({ description: 'Required. Hostname for the PostgreSQL connection.' }),
    ),
    password: t.Optional(
      t.String({ description: 'Required. Password for the PostgreSQL connection.' }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Port for the PostgreSQL connection, default value is 5432.',
      }),
    ),
    username: t.Optional(
      t.String({ description: 'Required. Username for the PostgreSQL connection.' }),
    ),
  },
  { description: 'PostgreSQL database profile.' },
)

export const PrivateConnectivitySchema = t.Object(
  {
    privateConnection: t.Optional(
      t.String({
        description:
          'Required. A reference to a private connection resource. Format: `projects/{project}/locations/{location}/privateConnections/{name}`',
      }),
    ),
  },
  { description: 'Private Connectivity' },
)

export const StaticServiceIpConnectivitySchema = t.Object(
  {},
  {
    description:
      'Static IP address connectivity. Used when the source database is configured to allow incoming connections from the Datastream public IP addresses for the region specified in the connection profile.',
  },
)

export const ConnectionProfileSchema = t.Object(
  {
    bigqueryProfile: t.Optional(BigQueryProfileSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The create time of the resource.', readOnly: true }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. Display name.' })),
    forwardSshConnectivity: t.Optional(ForwardSshTunnelConnectivitySchema),
    gcsProfile: t.Optional(GcsProfileSchema),
    labels: t.Optional(t.Record(t.String(), t.String(), { description: 'Labels.' })),
    mysqlProfile: t.Optional(MysqlProfileSchema),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The resource's name.", readOnly: true }),
    ),
    oracleProfile: t.Optional(OracleProfileSchema),
    postgresqlProfile: t.Optional(PostgresqlProfileSchema),
    privateConnectivity: t.Optional(PrivateConnectivitySchema),
    staticServiceIpConnectivity: t.Optional(StaticServiceIpConnectivitySchema),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The update time of the resource.', readOnly: true }),
    ),
  },
  {
    description:
      'A set of reusable connection configurations to be used as a source or destination for a stream.',
  },
)

export const JsonFileFormatSchema = t.Object(
  {
    compression: t.Optional(
      t.UnionEnum(['JSON_COMPRESSION_UNSPECIFIED', 'NO_COMPRESSION', 'GZIP'], {
        description: 'Compression of the loaded JSON file.',
        default: undefined,
      }),
    ),
    schemaFileFormat: t.Optional(
      t.UnionEnum(['SCHEMA_FILE_FORMAT_UNSPECIFIED', 'NO_SCHEMA_FILE', 'AVRO_SCHEMA_FILE'], {
        description: 'The schema file format along JSON data files.',
        default: undefined,
      }),
    ),
  },
  { description: 'JSON file format configuration.' },
)

export const GcsDestinationConfigSchema = t.Object(
  {
    avroFileFormat: t.Optional(AvroFileFormatSchema),
    fileRotationInterval: t.Optional(
      t.String({
        description:
          'The maximum duration for which new events are added before a file is closed and a new file is created.',
      }),
    ),
    fileRotationMb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum file size to be saved in the bucket.',
      }),
    ),
    jsonFileFormat: t.Optional(JsonFileFormatSchema),
    path: t.Optional(
      t.String({ description: 'Path inside the Cloud Storage bucket to write data to.' }),
    ),
  },
  { description: 'Google Cloud Storage destination configuration' },
)

export const DestinationConfigSchema = t.Object(
  {
    bigqueryDestinationConfig: t.Optional(BigQueryDestinationConfigSchema),
    destinationConnectionProfile: t.Optional(
      t.String({
        description:
          'Required. Destination connection profile resource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
      }),
    ),
    gcsDestinationConfig: t.Optional(GcsDestinationConfigSchema),
  },
  { description: 'The configuration of the stream destination.' },
)

export const DiscoverConnectionProfileRequestSchema = t.Object(
  {
    connectionProfile: t.Optional(ConnectionProfileSchema),
    connectionProfileName: t.Optional(
      t.String({ description: 'A reference to an existing connection profile.' }),
    ),
    fullHierarchy: t.Optional(
      t.Boolean({
        description:
          'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
      }),
    ),
    hierarchyDepth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of hierarchy levels below the current level to be retrieved.',
      }),
    ),
    mysqlRdbms: t.Optional(MysqlRdbmsSchema),
    oracleRdbms: t.Optional(OracleRdbmsSchema),
    postgresqlRdbms: t.Optional(PostgresqlRdbmsSchema),
  },
  { description: "Request message for 'discover' ConnectionProfile request." },
)

export const DiscoverConnectionProfileResponseSchema = t.Object(
  {
    mysqlRdbms: t.Optional(MysqlRdbmsSchema),
    oracleRdbms: t.Optional(OracleRdbmsSchema),
    postgresqlRdbms: t.Optional(PostgresqlRdbmsSchema),
  },
  { description: 'Response from a discover request.' },
)

export const DropLargeObjectsSchema = t.Object(
  {},
  { description: 'Configuration to drop large object values.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FetchStaticIpsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    staticIps: t.Optional(t.Array(t.String(), { description: 'list of static ips by account' })),
  },
  { description: "Response message for a 'FetchStaticIps' response." },
)

export const ListConnectionProfilesResponseSchema = t.Object(
  {
    connectionProfiles: t.Optional(
      t.Array(ConnectionProfileSchema, { description: 'List of connection profiles.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for listing connection profiles.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const VpcPeeringConfigSchema = t.Object(
  {
    subnet: t.Optional(
      t.String({ description: 'Required. A free subnet for peering. (CIDR of /29)' }),
    ),
    vpc: t.Optional(
      t.String({
        description:
          'Required. Fully qualified name of the VPC that Datastream will peer to. Format: `projects/{project}/global/{networks}/{name}`',
      }),
    ),
  },
  {
    description:
      "The VPC Peering configuration is used to create VPC peering between Datastream and the consumer's VPC.",
  },
)

export const PrivateConnectionSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The create time of the resource.', readOnly: true }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. Display name.' })),
    error: t.ReadonlyOptional(ErrorSchema),
    labels: t.Optional(t.Record(t.String(), t.String(), { description: 'Labels.' })),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The resource's name.", readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        ['STATE_UNSPECIFIED', 'CREATING', 'CREATED', 'FAILED', 'DELETING', 'FAILED_TO_DELETE'],
        {
          description: 'Output only. The state of the Private Connection.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The update time of the resource.', readOnly: true }),
    ),
    vpcPeeringConfig: t.Optional(VpcPeeringConfigSchema),
  },
  {
    description:
      "The PrivateConnection resource is used to establish private connectivity between Datastream and a customer's network.",
  },
)

export const ListPrivateConnectionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    privateConnections: t.Optional(
      t.Array(PrivateConnectionSchema, {
        description: 'List of private connectivity configurations.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response containing a list of private connection configurations.' },
)

export const RouteSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The create time of the resource.', readOnly: true }),
    ),
    destinationAddress: t.Optional(
      t.String({ description: 'Required. Destination address for connection' }),
    ),
    destinationPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Destination port for connection',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. Display name.' })),
    labels: t.Optional(t.Record(t.String(), t.String(), { description: 'Labels.' })),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The resource's name.", readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The update time of the resource.', readOnly: true }),
    ),
  },
  {
    description:
      'The route resource is the child of the private connection resource, used for defining a route for a private connection.',
  },
)

export const ListRoutesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    routes: t.Optional(t.Array(RouteSchema, { description: 'List of Routes.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Route list response.' },
)

export const MysqlObjectIdentifierSchema = t.Object(
  {
    database: t.Optional(t.String({ description: 'Required. The database name.' })),
    table: t.Optional(t.String({ description: 'Required. The table name.' })),
  },
  { description: 'Mysql data source object identifier.' },
)

export const OracleObjectIdentifierSchema = t.Object(
  {
    schema: t.Optional(t.String({ description: 'Required. The schema name.' })),
    table: t.Optional(t.String({ description: 'Required. The table name.' })),
  },
  { description: 'Oracle data source object identifier.' },
)

export const PostgresqlObjectIdentifierSchema = t.Object(
  {
    schema: t.Optional(t.String({ description: 'Required. The schema name.' })),
    table: t.Optional(t.String({ description: 'Required. The table name.' })),
  },
  { description: 'PostgreSQL data source object identifier.' },
)

export const SourceObjectIdentifierSchema = t.Object(
  {
    mysqlIdentifier: t.Optional(MysqlObjectIdentifierSchema),
    oracleIdentifier: t.Optional(OracleObjectIdentifierSchema),
    postgresqlIdentifier: t.Optional(PostgresqlObjectIdentifierSchema),
  },
  { description: 'Represents an identifier of an object in the data source.' },
)

export const StreamObjectSchema = t.Object(
  {
    backfillJob: t.Optional(BackfillJobSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The creation time of the object.', readOnly: true }),
    ),
    displayName: t.Optional(t.String({ description: 'Required. Display name.' })),
    errors: t.ReadonlyOptional(
      t.Array(ErrorSchema, {
        description: 'Output only. Active errors on the object.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The object resource's name.", readOnly: true }),
    ),
    sourceObject: t.Optional(SourceObjectIdentifierSchema),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last update time of the object.', readOnly: true }),
    ),
  },
  { description: 'A specific stream object (e.g a specific DB table).' },
)

export const ListStreamObjectsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description: 'A token, which can be sent as `page_token` to retrieve the next page.',
      }),
    ),
    streamObjects: t.Optional(
      t.Array(StreamObjectSchema, { description: 'List of stream objects.' }),
    ),
  },
  { description: 'Response containing the objects for a stream.' },
)

export const MysqlSourceConfigSchema = t.Object(
  {
    excludeObjects: t.Optional(MysqlRdbmsSchema),
    includeObjects: t.Optional(MysqlRdbmsSchema),
    maxConcurrentBackfillTasks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      }),
    ),
    maxConcurrentCdcTasks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Maximum number of concurrent CDC tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      }),
    ),
  },
  { description: 'MySQL source configuration' },
)

export const StreamLargeObjectsSchema = t.Object(
  {},
  { description: 'Configuration to stream large object values.' },
)

export const OracleSourceConfigSchema = t.Object(
  {
    dropLargeObjects: t.Optional(DropLargeObjectsSchema),
    excludeObjects: t.Optional(OracleRdbmsSchema),
    includeObjects: t.Optional(OracleRdbmsSchema),
    maxConcurrentBackfillTasks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Maximum number of concurrent backfill tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
      }),
    ),
    maxConcurrentCdcTasks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Maximum number of concurrent CDC tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
      }),
    ),
    streamLargeObjects: t.Optional(StreamLargeObjectsSchema),
  },
  { description: 'Oracle data source configuration' },
)

export const PostgresqlSourceConfigSchema = t.Object(
  {
    excludeObjects: t.Optional(PostgresqlRdbmsSchema),
    includeObjects: t.Optional(PostgresqlRdbmsSchema),
    maxConcurrentBackfillTasks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
      }),
    ),
    publication: t.Optional(
      t.String({
        description:
          "Required. The name of the publication that includes the set of all tables that are defined in the stream's include_objects.",
      }),
    ),
    replicationSlot: t.Optional(
      t.String({
        description:
          "Required. Immutable. The name of the logical replication slot that's configured with the pgoutput plugin.",
      }),
    ),
  },
  { description: 'PostgreSQL data source configuration' },
)

export const SourceConfigSchema = t.Object(
  {
    mysqlSourceConfig: t.Optional(MysqlSourceConfigSchema),
    oracleSourceConfig: t.Optional(OracleSourceConfigSchema),
    postgresqlSourceConfig: t.Optional(PostgresqlSourceConfigSchema),
    sourceConnectionProfile: t.Optional(
      t.String({
        description:
          'Required. Source connection profile resoource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
      }),
    ),
  },
  { description: 'The configuration of the stream source.' },
)

export const StreamSchema = t.Object(
  {
    backfillAll: t.Optional(BackfillAllStrategySchema),
    backfillNone: t.Optional(BackfillNoneStrategySchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The creation time of the stream.', readOnly: true }),
    ),
    customerManagedEncryptionKey: t.Optional(
      t.String({
        description:
          'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
      }),
    ),
    destinationConfig: t.Optional(DestinationConfigSchema),
    displayName: t.Optional(t.String({ description: 'Required. Display name.' })),
    errors: t.ReadonlyOptional(
      t.Array(ErrorSchema, { description: 'Output only. Errors on the Stream.', readOnly: true }),
    ),
    labels: t.Optional(t.Record(t.String(), t.String(), { description: 'Labels.' })),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The stream's name.", readOnly: true }),
    ),
    sourceConfig: t.Optional(SourceConfigSchema),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'NOT_STARTED',
          'RUNNING',
          'PAUSED',
          'MAINTENANCE',
          'FAILED',
          'FAILED_PERMANENTLY',
          'STARTING',
          'DRAINING',
        ],
        { description: 'The state of the stream.', default: undefined },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last update time of the stream.', readOnly: true }),
    ),
  },
  { description: 'A resource representing streaming data from a source to a destination.' },
)

export const ListStreamsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    streams: t.Optional(t.Array(StreamSchema, { description: 'List of streams' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response message for listing streams.' },
)

export const LookupStreamObjectRequestSchema = t.Object(
  { sourceObjectIdentifier: t.Optional(SourceObjectIdentifierSchema) },
  {
    description: 'Request for looking up a specific stream object by its source object identifier.',
  },
)

export const ValidationMessageSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'A custom code identifying this specific message.' })),
    level: t.Optional(
      t.UnionEnum(['LEVEL_UNSPECIFIED', 'WARNING', 'ERROR'], {
        description: 'Message severity level (warning or error).',
        default: undefined,
      }),
    ),
    message: t.Optional(t.String({ description: 'The result of the validation.' })),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Additional metadata related to the result.',
      }),
    ),
  },
  { description: 'Represent user-facing validation result message.' },
)

export const ValidationSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'A custom code identifying this validation.' })),
    description: t.Optional(t.String({ description: 'A short description of the validation.' })),
    message: t.Optional(
      t.Array(ValidationMessageSchema, {
        description: 'Messages reflecting the validation results.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'NOT_EXECUTED', 'FAILED', 'PASSED'], {
        description: 'Validation execution status.',
        default: undefined,
      }),
    ),
  },
  { description: 'A validation to perform on a stream.' },
)

export const ValidationResultSchema = t.Object(
  {
    validations: t.Optional(
      t.Array(ValidationSchema, {
        description:
          'A list of validations (includes both executed as well as not executed validations).',
      }),
    ),
  },
  { description: 'Contains the current validation results.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    validationResult: t.ReadonlyOptional(ValidationResultSchema),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const StartBackfillJobRequestSchema = t.Object(
  {},
  { description: 'Request for manually initiating a backfill job for a specific stream object.' },
)

export const StartBackfillJobResponseSchema = t.Object(
  { object: t.Optional(StreamObjectSchema) },
  { description: 'Response for manually initiating a backfill job for a specific stream object.' },
)

export const StopBackfillJobRequestSchema = t.Object(
  {},
  {
    description:
      'Request for manually stopping a running backfill job for a specific stream object.',
  },
)

export const StopBackfillJobResponseSchema = t.Object(
  { object: t.Optional(StreamObjectSchema) },
  { description: 'Response for manually stop a backfill job for a specific stream object.' },
)
