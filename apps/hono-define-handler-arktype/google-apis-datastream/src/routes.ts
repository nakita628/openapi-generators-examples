import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AvroFileFormatSchema = type({}).describe('AVRO file format configuration.')

export type AvroFileFormat = typeof AvroFileFormatSchema.infer

export const MysqlColumnSchema = type({
  'collation?': type('string').describe('Column collation.'),
  'column?': type('string').describe('Column name.'),
  'dataType?': type('string').describe(
    'The MySQL data type. Full data types list can be found here: https://dev.mysql.com/doc/refman/8.0/en/data-types.html',
  ),
  'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column length.',
  ),
  'nullable?': type('boolean').describe('Whether or not the column can accept a null value.'),
  'ordinalPosition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ordinal position of the column in the table.',
  ),
  'primaryKey?': type('boolean').describe('Whether or not the column represents a primary key.'),
}).describe('MySQL Column.')

export type MysqlColumn = typeof MysqlColumnSchema.infer

export const MysqlTableSchema = type({
  'mysqlColumns?': type(MysqlColumnSchema)
    .array()
    .describe(
      'MySQL columns in the database. When unspecified as part of include/exclude objects, includes/excludes everything.',
    ),
  'table?': type('string').describe('Table name.'),
}).describe('MySQL table.')

export type MysqlTable = typeof MysqlTableSchema.infer

export const MysqlDatabaseSchema = type({
  'database?': type('string').describe('Database name.'),
  'mysqlTables?': type(MysqlTableSchema).array().describe('Tables in the database.'),
}).describe('MySQL database.')

export type MysqlDatabase = typeof MysqlDatabaseSchema.infer

export const MysqlRdbmsSchema = type({
  'mysqlDatabases?': type(MysqlDatabaseSchema).array().describe('Mysql databases on the server'),
}).describe('MySQL database structure')

export type MysqlRdbms = typeof MysqlRdbmsSchema.infer

export const OracleColumnSchema = type({
  'column?': type('string').describe('Column name.'),
  'dataType?': type('string').describe('The Oracle data type.'),
  'encoding?': type('string').describe('Column encoding.'),
  'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column length.',
  ),
  'nullable?': type('boolean').describe('Whether or not the column can accept a null value.'),
  'ordinalPosition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ordinal position of the column in the table.',
  ),
  'precision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column precision.',
  ),
  'primaryKey?': type('boolean').describe('Whether or not the column represents a primary key.'),
  'scale?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column scale.',
  ),
}).describe('Oracle Column.')

export type OracleColumn = typeof OracleColumnSchema.infer

export const OracleTableSchema = type({
  'oracleColumns?': type(OracleColumnSchema)
    .array()
    .describe(
      'Oracle columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
    ),
  'table?': type('string').describe('Table name.'),
}).describe('Oracle table.')

export type OracleTable = typeof OracleTableSchema.infer

export const OracleSchemaSchema = type({
  'oracleTables?': type(OracleTableSchema).array().describe('Tables in the schema.'),
  'schema?': type('string').describe('Schema name.'),
}).describe('Oracle schema.')

export type OracleSchema = typeof OracleSchemaSchema.infer

export const OracleRdbmsSchema = type({
  'oracleSchemas?': type(OracleSchemaSchema)
    .array()
    .describe('Oracle schemas/databases in the database server.'),
}).describe('Oracle database structure.')

export type OracleRdbms = typeof OracleRdbmsSchema.infer

export const PostgresqlColumnSchema = type({
  'column?': type('string').describe('Column name.'),
  'dataType?': type('string').describe('The PostgreSQL data type.'),
  'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column length.',
  ),
  'nullable?': type('boolean').describe('Whether or not the column can accept a null value.'),
  'ordinalPosition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ordinal position of the column in the table.',
  ),
  'precision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column precision.',
  ),
  'primaryKey?': type('boolean').describe('Whether or not the column represents a primary key.'),
  'scale?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column scale.',
  ),
}).describe('PostgreSQL Column.')

export type PostgresqlColumn = typeof PostgresqlColumnSchema.infer

export const PostgresqlTableSchema = type({
  'postgresqlColumns?': type(PostgresqlColumnSchema)
    .array()
    .describe(
      'PostgreSQL columns in the schema. When unspecified as part of include/exclude objects, includes/excludes everything.',
    ),
  'table?': type('string').describe('Table name.'),
}).describe('PostgreSQL table.')

export type PostgresqlTable = typeof PostgresqlTableSchema.infer

export const PostgresqlSchemaSchema = type({
  'postgresqlTables?': type(PostgresqlTableSchema).array().describe('Tables in the schema.'),
  'schema?': type('string').describe('Schema name.'),
}).describe('PostgreSQL schema.')

export type PostgresqlSchema = typeof PostgresqlSchemaSchema.infer

export const PostgresqlRdbmsSchema = type({
  'postgresqlSchemas?': type(PostgresqlSchemaSchema)
    .array()
    .describe('PostgreSQL schemas in the database server.'),
}).describe('PostgreSQL database structure.')

export type PostgresqlRdbms = typeof PostgresqlRdbmsSchema.infer

export const BackfillAllStrategySchema = type({
  'mysqlExcludedObjects?': MysqlRdbmsSchema.describe(
    'MySQL data source objects to avoid backfilling.',
  ),
  'oracleExcludedObjects?': OracleRdbmsSchema.describe(
    'Oracle data source objects to avoid backfilling.',
  ),
  'postgresqlExcludedObjects?': PostgresqlRdbmsSchema.describe(
    'PostgreSQL data source objects to avoid backfilling.',
  ),
}).describe(
  "Backfill strategy to automatically backfill the Stream's objects. Specific objects can be excluded.",
)

export type BackfillAllStrategy = typeof BackfillAllStrategySchema.infer

export const ErrorSchema = type({
  'details?': type({ '[string]': 'string' }).describe('Additional information about the error.'),
  'errorTime?': type('string').describe('The time when the error occurred.'),
  'errorUuid?': type('string').describe(
    'A unique identifier for this specific error, allowing it to be traced throughout the system in logs and API responses.',
  ),
  'message?': type('string').describe(
    'A message containing more information about the error that occurred.',
  ),
  'reason?': type('string').describe('A title that explains the reason for the error.'),
}).describe('Represent a user-facing Error.')

export type Error = typeof ErrorSchema.infer

export const BackfillJobSchema = type({
  'errors?': type(ErrorSchema)
    .array()
    .describe('Output only. Errors which caused the backfill job to fail.'),
  'lastEndTime?': type('string').describe("Output only. Backfill job's end time."),
  'lastStartTime?': type('string').describe("Output only. Backfill job's start time."),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'NOT_STARTED' | 'PENDING' | 'ACTIVE' | 'STOPPED' | 'FAILED' | 'COMPLETED' | 'UNSUPPORTED'",
  ).describe('Backfill job state.'),
  'trigger?': type("'TRIGGER_UNSPECIFIED' | 'AUTOMATIC' | 'MANUAL'").describe(
    "Backfill job's triggering reason.",
  ),
}).describe('Represents a backfill job on a specific stream object.')

export type BackfillJob = typeof BackfillJobSchema.infer

export const BackfillNoneStrategySchema = type({}).describe(
  "Backfill strategy to disable automatic backfill for the Stream's objects.",
)

export type BackfillNoneStrategy = typeof BackfillNoneStrategySchema.infer

export const SingleTargetDatasetSchema = type({
  'datasetId?': type('string').describe('The dataset ID of the target dataset.'),
}).describe('A single target dataset to which all data will be streamed.')

export type SingleTargetDataset = typeof SingleTargetDatasetSchema.infer

export const DatasetTemplateSchema = type({
  'datasetIdPrefix?': type('string').describe(
    'If supplied, every created dataset will have its name prefixed by the provided value. The prefix and name will be separated by an underscore. i.e. _.',
  ),
  'kmsKeyName?': type('string').describe(
    'Describes the Cloud KMS encryption key that will be used to protect destination BigQuery table. The BigQuery Service Account associated with your project requires access to this encryption key. i.e. projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{cryptoKey}. See https://cloud.google.com/bigquery/docs/customer-managed-encryption for more information.',
  ),
  'location?': type('string').describe(
    'Required. The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.',
  ),
}).describe('Dataset template used for dynamic dataset creation.')

export type DatasetTemplate = typeof DatasetTemplateSchema.infer

export const SourceHierarchyDatasetsSchema = type({
  'datasetTemplate?': DatasetTemplateSchema.describe(
    'The dataset template to use for dynamic dataset creation.',
  ),
}).describe(
  'Destination datasets are created so that hierarchy of the destination data objects matches the source hierarchy.',
)

export type SourceHierarchyDatasets = typeof SourceHierarchyDatasetsSchema.infer

export const BigQueryDestinationConfigSchema = type({
  'dataFreshness?': type('string').describe(
    'The guaranteed data freshness (in seconds) when querying tables created by the stream. Editing this field will only affect new tables created in the future, but existing tables will not be impacted. Lower values mean that queries will return fresher data, but may result in higher cost.',
  ),
  'singleTargetDataset?': SingleTargetDatasetSchema.describe('Single destination dataset.'),
  'sourceHierarchyDatasets?': SourceHierarchyDatasetsSchema.describe('Source hierarchy datasets.'),
}).describe('BigQuery destination configuration')

export type BigQueryDestinationConfig = typeof BigQueryDestinationConfigSchema.infer

export const BigQueryProfileSchema = type({}).describe('BigQuery warehouse profile.')

export type BigQueryProfile = typeof BigQueryProfileSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const ForwardSshTunnelConnectivitySchema = type({
  'hostname?': type('string').describe('Required. Hostname for the SSH tunnel.'),
  'password?': type('string').describe('Input only. SSH password.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port for the SSH tunnel, default value is 22.',
  ),
  'privateKey?': type('string').describe('Input only. SSH private key.'),
  'username?': type('string').describe('Required. Username for the SSH tunnel.'),
}).describe('Forward SSH Tunnel connectivity.')

export type ForwardSshTunnelConnectivity = typeof ForwardSshTunnelConnectivitySchema.infer

export const GcsProfileSchema = type({
  'bucket?': type('string').describe('Required. The Cloud Storage bucket name.'),
  'rootPath?': type('string').describe('The root path inside the Cloud Storage bucket.'),
}).describe('Cloud Storage bucket profile.')

export type GcsProfile = typeof GcsProfileSchema.infer

export const MysqlSslConfigSchema = type({
  'caCertificate?': type('string').describe(
    "Input only. PEM-encoded certificate of the CA that signed the source database server's certificate.",
  ),
  'caCertificateSet?': type('boolean').describe(
    'Output only. Indicates whether the ca_certificate field is set.',
  ),
  'clientCertificate?': type('string').describe(
    "Input only. PEM-encoded certificate that will be used by the replica to authenticate against the source database server. If this field is used then the 'client_key' and the 'ca_certificate' fields are mandatory.",
  ),
  'clientCertificateSet?': type('boolean').describe(
    'Output only. Indicates whether the client_certificate field is set.',
  ),
  'clientKey?': type('string').describe(
    "Input only. PEM-encoded private key associated with the Client Certificate. If this field is used then the 'client_certificate' and the 'ca_certificate' fields are mandatory.",
  ),
  'clientKeySet?': type('boolean').describe(
    'Output only. Indicates whether the client_key field is set.',
  ),
}).describe('MySQL SSL configuration information.')

export type MysqlSslConfig = typeof MysqlSslConfigSchema.infer

export const MysqlProfileSchema = type({
  'hostname?': type('string').describe('Required. Hostname for the MySQL connection.'),
  'password?': type('string').describe('Required. Input only. Password for the MySQL connection.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port for the MySQL connection, default value is 3306.',
  ),
  'sslConfig?': MysqlSslConfigSchema.describe('SSL configuration for the MySQL connection.'),
  'username?': type('string').describe('Required. Username for the MySQL connection.'),
}).describe('MySQL database profile.')

export type MysqlProfile = typeof MysqlProfileSchema.infer

export const OracleProfileSchema = type({
  'connectionAttributes?': type({ '[string]': 'string' }).describe('Connection string attributes'),
  'databaseService?': type('string').describe('Required. Database for the Oracle connection.'),
  'hostname?': type('string').describe('Required. Hostname for the Oracle connection.'),
  'password?': type('string').describe('Required. Password for the Oracle connection.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port for the Oracle connection, default value is 1521.',
  ),
  'username?': type('string').describe('Required. Username for the Oracle connection.'),
}).describe('Oracle database profile.')

export type OracleProfile = typeof OracleProfileSchema.infer

export const PostgresqlProfileSchema = type({
  'database?': type('string').describe('Required. Database for the PostgreSQL connection.'),
  'hostname?': type('string').describe('Required. Hostname for the PostgreSQL connection.'),
  'password?': type('string').describe('Required. Password for the PostgreSQL connection.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port for the PostgreSQL connection, default value is 5432.',
  ),
  'username?': type('string').describe('Required. Username for the PostgreSQL connection.'),
}).describe('PostgreSQL database profile.')

export type PostgresqlProfile = typeof PostgresqlProfileSchema.infer

export const PrivateConnectivitySchema = type({
  'privateConnection?': type('string').describe(
    'Required. A reference to a private connection resource. Format: `projects/{project}/locations/{location}/privateConnections/{name}`',
  ),
}).describe('Private Connectivity')

export type PrivateConnectivity = typeof PrivateConnectivitySchema.infer

export const StaticServiceIpConnectivitySchema = type({}).describe(
  'Static IP address connectivity. Used when the source database is configured to allow incoming connections from the Datastream public IP addresses for the region specified in the connection profile.',
)

export type StaticServiceIpConnectivity = typeof StaticServiceIpConnectivitySchema.infer

export const ConnectionProfileSchema = type({
  'bigqueryProfile?': BigQueryProfileSchema.describe('BigQuery Connection Profile configuration.'),
  'createTime?': type('string').describe('Output only. The create time of the resource.'),
  'displayName?': type('string').describe('Required. Display name.'),
  'forwardSshConnectivity?': ForwardSshTunnelConnectivitySchema.describe(
    'Forward SSH tunnel connectivity.',
  ),
  'gcsProfile?': GcsProfileSchema.describe('Cloud Storage ConnectionProfile configuration.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels.'),
  'mysqlProfile?': MysqlProfileSchema.describe('MySQL ConnectionProfile configuration.'),
  'name?': type('string').describe("Output only. The resource's name."),
  'oracleProfile?': OracleProfileSchema.describe('Oracle ConnectionProfile configuration.'),
  'postgresqlProfile?': PostgresqlProfileSchema.describe(
    'PostgreSQL Connection Profile configuration.',
  ),
  'privateConnectivity?': PrivateConnectivitySchema.describe('Private connectivity.'),
  'staticServiceIpConnectivity?': StaticServiceIpConnectivitySchema.describe(
    'Static Service IP connectivity.',
  ),
  'updateTime?': type('string').describe('Output only. The update time of the resource.'),
}).describe(
  'A set of reusable connection configurations to be used as a source or destination for a stream.',
)

export type ConnectionProfile = typeof ConnectionProfileSchema.infer

export const JsonFileFormatSchema = type({
  'compression?': type("'JSON_COMPRESSION_UNSPECIFIED' | 'NO_COMPRESSION' | 'GZIP'").describe(
    'Compression of the loaded JSON file.',
  ),
  'schemaFileFormat?': type(
    "'SCHEMA_FILE_FORMAT_UNSPECIFIED' | 'NO_SCHEMA_FILE' | 'AVRO_SCHEMA_FILE'",
  ).describe('The schema file format along JSON data files.'),
}).describe('JSON file format configuration.')

export type JsonFileFormat = typeof JsonFileFormatSchema.infer

export const GcsDestinationConfigSchema = type({
  'avroFileFormat?': AvroFileFormatSchema.describe('AVRO file format configuration.'),
  'fileRotationInterval?': type('string').describe(
    'The maximum duration for which new events are added before a file is closed and a new file is created.',
  ),
  'fileRotationMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum file size to be saved in the bucket.',
  ),
  'jsonFileFormat?': JsonFileFormatSchema.describe('JSON file format configuration.'),
  'path?': type('string').describe('Path inside the Cloud Storage bucket to write data to.'),
}).describe('Google Cloud Storage destination configuration')

export type GcsDestinationConfig = typeof GcsDestinationConfigSchema.infer

export const DestinationConfigSchema = type({
  'bigqueryDestinationConfig?': BigQueryDestinationConfigSchema.describe(
    'BigQuery destination configuration.',
  ),
  'destinationConnectionProfile?': type('string').describe(
    'Required. Destination connection profile resource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
  ),
  'gcsDestinationConfig?': GcsDestinationConfigSchema.describe(
    'A configuration for how data should be loaded to Cloud Storage.',
  ),
}).describe('The configuration of the stream destination.')

export type DestinationConfig = typeof DestinationConfigSchema.infer

export const DiscoverConnectionProfileRequestSchema = type({
  'connectionProfile?': ConnectionProfileSchema.describe(
    'An ad-hoc connection profile configuration.',
  ),
  'connectionProfileName?': type('string').describe(
    'A reference to an existing connection profile.',
  ),
  'fullHierarchy?': type('boolean').describe(
    'Whether to retrieve the full hierarchy of data objects (TRUE) or only the current level (FALSE).',
  ),
  'hierarchyDepth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of hierarchy levels below the current level to be retrieved.',
  ),
  'mysqlRdbms?': MysqlRdbmsSchema.describe(
    'MySQL RDBMS to enrich with child data objects and metadata.',
  ),
  'oracleRdbms?': OracleRdbmsSchema.describe(
    'Oracle RDBMS to enrich with child data objects and metadata.',
  ),
  'postgresqlRdbms?': PostgresqlRdbmsSchema.describe(
    'PostgreSQL RDBMS to enrich with child data objects and metadata.',
  ),
}).describe("Request message for 'discover' ConnectionProfile request.")

export type DiscoverConnectionProfileRequest = typeof DiscoverConnectionProfileRequestSchema.infer

export const DiscoverConnectionProfileResponseSchema = type({
  'mysqlRdbms?': MysqlRdbmsSchema.describe('Enriched MySQL RDBMS object.'),
  'oracleRdbms?': OracleRdbmsSchema.describe('Enriched Oracle RDBMS object.'),
  'postgresqlRdbms?': PostgresqlRdbmsSchema.describe('Enriched PostgreSQL RDBMS object.'),
}).describe('Response from a discover request.')

export type DiscoverConnectionProfileResponse = typeof DiscoverConnectionProfileResponseSchema.infer

export const DropLargeObjectsSchema = type({}).describe(
  'Configuration to drop large object values.',
)

export type DropLargeObjects = typeof DropLargeObjectsSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FetchStaticIpsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'staticIps?': type('string[]').describe('list of static ips by account'),
}).describe("Response message for a 'FetchStaticIps' response.")

export type FetchStaticIpsResponse = typeof FetchStaticIpsResponseSchema.infer

export const ListConnectionProfilesResponseSchema = type({
  'connectionProfiles?': type(ConnectionProfileSchema)
    .array()
    .describe('List of connection profiles.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for listing connection profiles.')

export type ListConnectionProfilesResponse = typeof ListConnectionProfilesResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const VpcPeeringConfigSchema = type({
  'subnet?': type('string').describe('Required. A free subnet for peering. (CIDR of /29)'),
  'vpc?': type('string').describe(
    'Required. Fully qualified name of the VPC that Datastream will peer to. Format: `projects/{project}/global/{networks}/{name}`',
  ),
}).describe(
  "The VPC Peering configuration is used to create VPC peering between Datastream and the consumer's VPC.",
)

export type VpcPeeringConfig = typeof VpcPeeringConfigSchema.infer

export const PrivateConnectionSchema = type({
  'createTime?': type('string').describe('Output only. The create time of the resource.'),
  'displayName?': type('string').describe('Required. Display name.'),
  'error?': ErrorSchema.describe(
    'Output only. In case of error, the details of the error in a user-friendly format.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels.'),
  'name?': type('string').describe("Output only. The resource's name."),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'FAILED' | 'DELETING' | 'FAILED_TO_DELETE'",
  ).describe('Output only. The state of the Private Connection.'),
  'updateTime?': type('string').describe('Output only. The update time of the resource.'),
  'vpcPeeringConfig?': VpcPeeringConfigSchema.describe('VPC Peering Config.'),
}).describe(
  "The PrivateConnection resource is used to establish private connectivity between Datastream and a customer's network.",
)

export type PrivateConnection = typeof PrivateConnectionSchema.infer

export const ListPrivateConnectionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'privateConnections?': type(PrivateConnectionSchema)
    .array()
    .describe('List of private connectivity configurations.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response containing a list of private connection configurations.')

export type ListPrivateConnectionsResponse = typeof ListPrivateConnectionsResponseSchema.infer

export const RouteSchema = type({
  'createTime?': type('string').describe('Output only. The create time of the resource.'),
  'destinationAddress?': type('string').describe('Required. Destination address for connection'),
  'destinationPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Destination port for connection',
  ),
  'displayName?': type('string').describe('Required. Display name.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels.'),
  'name?': type('string').describe("Output only. The resource's name."),
  'updateTime?': type('string').describe('Output only. The update time of the resource.'),
}).describe(
  'The route resource is the child of the private connection resource, used for defining a route for a private connection.',
)

export type Route = typeof RouteSchema.infer

export const ListRoutesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'routes?': type(RouteSchema).array().describe('List of Routes.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Route list response.')

export type ListRoutesResponse = typeof ListRoutesResponseSchema.infer

export const MysqlObjectIdentifierSchema = type({
  'database?': type('string').describe('Required. The database name.'),
  'table?': type('string').describe('Required. The table name.'),
}).describe('Mysql data source object identifier.')

export type MysqlObjectIdentifier = typeof MysqlObjectIdentifierSchema.infer

export const OracleObjectIdentifierSchema = type({
  'schema?': type('string').describe('Required. The schema name.'),
  'table?': type('string').describe('Required. The table name.'),
}).describe('Oracle data source object identifier.')

export type OracleObjectIdentifier = typeof OracleObjectIdentifierSchema.infer

export const PostgresqlObjectIdentifierSchema = type({
  'schema?': type('string').describe('Required. The schema name.'),
  'table?': type('string').describe('Required. The table name.'),
}).describe('PostgreSQL data source object identifier.')

export type PostgresqlObjectIdentifier = typeof PostgresqlObjectIdentifierSchema.infer

export const SourceObjectIdentifierSchema = type({
  'mysqlIdentifier?': MysqlObjectIdentifierSchema.describe('Mysql data source object identifier.'),
  'oracleIdentifier?': OracleObjectIdentifierSchema.describe(
    'Oracle data source object identifier.',
  ),
  'postgresqlIdentifier?': PostgresqlObjectIdentifierSchema.describe(
    'PostgreSQL data source object identifier.',
  ),
}).describe('Represents an identifier of an object in the data source.')

export type SourceObjectIdentifier = typeof SourceObjectIdentifierSchema.infer

export const StreamObjectSchema = type({
  'backfillJob?': BackfillJobSchema.describe(
    'The latest backfill job that was initiated for the stream object.',
  ),
  'createTime?': type('string').describe('Output only. The creation time of the object.'),
  'displayName?': type('string').describe('Required. Display name.'),
  'errors?': type(ErrorSchema).array().describe('Output only. Active errors on the object.'),
  'name?': type('string').describe("Output only. The object resource's name."),
  'sourceObject?': SourceObjectIdentifierSchema.describe(
    'The object identifier in the data source.',
  ),
  'updateTime?': type('string').describe('Output only. The last update time of the object.'),
}).describe('A specific stream object (e.g a specific DB table).')

export type StreamObject = typeof StreamObjectSchema.infer

export const ListStreamObjectsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page.',
  ),
  'streamObjects?': type(StreamObjectSchema).array().describe('List of stream objects.'),
}).describe('Response containing the objects for a stream.')

export type ListStreamObjectsResponse = typeof ListStreamObjectsResponseSchema.infer

export const MysqlSourceConfigSchema = type({
  'excludeObjects?': MysqlRdbmsSchema.describe('MySQL objects to exclude from the stream.'),
  'includeObjects?': MysqlRdbmsSchema.describe('MySQL objects to retrieve from the source.'),
  'maxConcurrentBackfillTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
  ),
  'maxConcurrentCdcTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Maximum number of concurrent CDC tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
  ),
}).describe('MySQL source configuration')

export type MysqlSourceConfig = typeof MysqlSourceConfigSchema.infer

export const StreamLargeObjectsSchema = type({}).describe(
  'Configuration to stream large object values.',
)

export type StreamLargeObjects = typeof StreamLargeObjectsSchema.infer

export const OracleSourceConfigSchema = type({
  'dropLargeObjects?': DropLargeObjectsSchema.describe('Drop large object values.'),
  'excludeObjects?': OracleRdbmsSchema.describe('Oracle objects to exclude from the stream.'),
  'includeObjects?': OracleRdbmsSchema.describe('Oracle objects to include in the stream.'),
  'maxConcurrentBackfillTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Maximum number of concurrent backfill tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
  ),
  'maxConcurrentCdcTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Maximum number of concurrent CDC tasks. The number should be non-negative. If not set (or set to 0), the system's default value is used.",
  ),
  'streamLargeObjects?': StreamLargeObjectsSchema.describe(
    'Stream large object values. NOTE: This feature is currently experimental.',
  ),
}).describe('Oracle data source configuration')

export type OracleSourceConfig = typeof OracleSourceConfigSchema.infer

export const PostgresqlSourceConfigSchema = type({
  'excludeObjects?': PostgresqlRdbmsSchema.describe(
    'PostgreSQL objects to exclude from the stream.',
  ),
  'includeObjects?': PostgresqlRdbmsSchema.describe('PostgreSQL objects to include in the stream.'),
  'maxConcurrentBackfillTasks?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Maximum number of concurrent backfill tasks. The number should be non negative. If not set (or set to 0), the system's default value will be used.",
  ),
  'publication?': type('string').describe(
    "Required. The name of the publication that includes the set of all tables that are defined in the stream's include_objects.",
  ),
  'replicationSlot?': type('string').describe(
    "Required. Immutable. The name of the logical replication slot that's configured with the pgoutput plugin.",
  ),
}).describe('PostgreSQL data source configuration')

export type PostgresqlSourceConfig = typeof PostgresqlSourceConfigSchema.infer

export const SourceConfigSchema = type({
  'mysqlSourceConfig?': MysqlSourceConfigSchema.describe('MySQL data source configuration.'),
  'oracleSourceConfig?': OracleSourceConfigSchema.describe('Oracle data source configuration.'),
  'postgresqlSourceConfig?': PostgresqlSourceConfigSchema.describe(
    'PostgreSQL data source configuration.',
  ),
  'sourceConnectionProfile?': type('string').describe(
    'Required. Source connection profile resoource. Format: `projects/{project}/locations/{location}/connectionProfiles/{name}`',
  ),
}).describe('The configuration of the stream source.')

export type SourceConfig = typeof SourceConfigSchema.infer

export const StreamSchema = type({
  'backfillAll?': BackfillAllStrategySchema.describe(
    'Automatically backfill objects included in the stream source configuration. Specific objects can be excluded.',
  ),
  'backfillNone?': BackfillNoneStrategySchema.describe(
    'Do not automatically backfill any objects.',
  ),
  'createTime?': type('string').describe('Output only. The creation time of the stream.'),
  'customerManagedEncryptionKey?': type('string').describe(
    'Immutable. A reference to a KMS encryption key. If provided, it will be used to encrypt the data. If left blank, data will be encrypted using an internal Stream-specific encryption key provisioned through KMS.',
  ),
  'destinationConfig?': DestinationConfigSchema.describe(
    'Required. Destination connection profile configuration.',
  ),
  'displayName?': type('string').describe('Required. Display name.'),
  'errors?': type(ErrorSchema).array().describe('Output only. Errors on the Stream.'),
  'labels?': type({ '[string]': 'string' }).describe('Labels.'),
  'name?': type('string').describe("Output only. The stream's name."),
  'sourceConfig?': SourceConfigSchema.describe(
    'Required. Source connection profile configuration.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'NOT_STARTED' | 'RUNNING' | 'PAUSED' | 'MAINTENANCE' | 'FAILED' | 'FAILED_PERMANENTLY' | 'STARTING' | 'DRAINING'",
  ).describe('The state of the stream.'),
  'updateTime?': type('string').describe('Output only. The last update time of the stream.'),
}).describe('A resource representing streaming data from a source to a destination.')

export type Stream = typeof StreamSchema.infer

export const ListStreamsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'streams?': type(StreamSchema).array().describe('List of streams'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response message for listing streams.')

export type ListStreamsResponse = typeof ListStreamsResponseSchema.infer

export const LookupStreamObjectRequestSchema = type({
  'sourceObjectIdentifier?': SourceObjectIdentifierSchema.describe(
    'Required. The source object identifier which maps to the stream object.',
  ),
}).describe('Request for looking up a specific stream object by its source object identifier.')

export type LookupStreamObjectRequest = typeof LookupStreamObjectRequestSchema.infer

export const ValidationMessageSchema = type({
  'code?': type('string').describe('A custom code identifying this specific message.'),
  'level?': type("'LEVEL_UNSPECIFIED' | 'WARNING' | 'ERROR'").describe(
    'Message severity level (warning or error).',
  ),
  'message?': type('string').describe('The result of the validation.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Additional metadata related to the result.',
  ),
}).describe('Represent user-facing validation result message.')

export type ValidationMessage = typeof ValidationMessageSchema.infer

export const ValidationSchema = type({
  'code?': type('string').describe('A custom code identifying this validation.'),
  'description?': type('string').describe('A short description of the validation.'),
  'message?': type(ValidationMessageSchema)
    .array()
    .describe('Messages reflecting the validation results.'),
  'state?': type("'STATE_UNSPECIFIED' | 'NOT_EXECUTED' | 'FAILED' | 'PASSED'").describe(
    'Validation execution status.',
  ),
}).describe('A validation to perform on a stream.')

export type Validation = typeof ValidationSchema.infer

export const ValidationResultSchema = type({
  'validations?': type(ValidationSchema)
    .array()
    .describe(
      'A list of validations (includes both executed as well as not executed validations).',
    ),
}).describe('Contains the current validation results.')

export type ValidationResult = typeof ValidationResultSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'validationResult?': ValidationResultSchema.describe(
    'Output only. Results of executed validations if there are any.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const StartBackfillJobRequestSchema = type({}).describe(
  'Request for manually initiating a backfill job for a specific stream object.',
)

export type StartBackfillJobRequest = typeof StartBackfillJobRequestSchema.infer

export const StartBackfillJobResponseSchema = type({
  'object?': StreamObjectSchema.describe(
    'The stream object resource a backfill job was started for.',
  ),
}).describe('Response for manually initiating a backfill job for a specific stream object.')

export type StartBackfillJobResponse = typeof StartBackfillJobResponseSchema.infer

export const StopBackfillJobRequestSchema = type({}).describe(
  'Request for manually stopping a running backfill job for a specific stream object.',
)

export type StopBackfillJobRequest = typeof StopBackfillJobRequestSchema.infer

export const StopBackfillJobResponseSchema = type({
  'object?': StreamObjectSchema.describe(
    'The stream object resource the backfill job was stopped for.',
  ),
}).describe('Response for manually stop a backfill job for a specific stream object.')

export type StopBackfillJobResponse = typeof StopBackfillJobResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': StreamObjectSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestId?': 'string',
      'updateMask?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': StreamSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1NameFetchStaticIpsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': FetchStaticIpsResponseSchema['~standard'] },
})

export const postV1ObjectStartBackfillJobHandler = defineHandler({
  param: { '~standard': type({ object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StartBackfillJobRequestSchema['~standard'] },
  response: { '~standard': StartBackfillJobResponseSchema['~standard'] },
})

export const postV1ObjectStopBackfillJobHandler = defineHandler({
  param: { '~standard': type({ object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': StopBackfillJobRequestSchema['~standard'] },
  response: { '~standard': StopBackfillJobResponseSchema['~standard'] },
})

export const getV1ParentConnectionProfilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConnectionProfilesResponseSchema['~standard'] },
})

export const postV1ParentConnectionProfilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'connectionProfileId?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ConnectionProfileSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ParentConnectionProfilesDiscoverHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DiscoverConnectionProfileRequestSchema['~standard'] },
  response: { '~standard': DiscoverConnectionProfileResponseSchema['~standard'] },
})

export const getV1ParentObjectsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStreamObjectsResponseSchema['~standard'] },
})

export const postV1ParentObjectsLookupHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LookupStreamObjectRequestSchema['~standard'] },
  response: { '~standard': StreamObjectSchema['~standard'] },
})

export const getV1ParentPrivateConnectionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPrivateConnectionsResponseSchema['~standard'] },
})

export const postV1ParentPrivateConnectionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'privateConnectionId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': PrivateConnectionSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentRoutesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRoutesResponseSchema['~standard'] },
})

export const postV1ParentRoutesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'requestId?': 'string',
      'routeId?': 'string',
    })['~standard'],
  },
  json: { '~standard': RouteSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentStreamsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStreamsResponseSchema['~standard'] },
})

export const postV1ParentStreamsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestId?': 'string',
      'streamId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': StreamSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
