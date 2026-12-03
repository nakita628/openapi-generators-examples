import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type Expr = typeof ExprSchema.infer

export const BindingSchema = type({
  'condition?': ExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type Binding = typeof BindingSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GetPolicyOptionsSchema = type({
  'requestedPolicyVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe('Encapsulates settings provided to GetIamPolicy.')

export type GetPolicyOptions = typeof GetPolicyOptionsSchema.infer

export const GetIamPolicyRequestSchema = type({
  'options?': GetPolicyOptionsSchema.describe(
    'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
  ),
}).describe('Request message for `GetIamPolicy` method.')

export type GetIamPolicyRequest = typeof GetIamPolicyRequestSchema.infer

export const GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema = type({
  'database?': type('string').describe('Database name.'),
  'instanceId?': type('string').describe(
    'Cloud SQL instance ID in the format of `project:location:instance`.',
  ),
  'type?': type("'DATABASE_TYPE_UNSPECIFIED' | 'POSTGRES' | 'MYSQL'").describe(
    'Type of the Cloud SQL database.',
  ),
}).describe('Specification for the BigQuery connection to a Cloud SQL instance.')

export type GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpec =
  typeof GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema.infer

export const GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema = type({
  'cloudSql?': GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema.describe(
    'Specification for the BigQuery connection to a Cloud SQL instance.',
  ),
  'connectionType?': type("'CONNECTION_TYPE_UNSPECIFIED' | 'CLOUD_SQL'").describe(
    'The type of the BigQuery connection.',
  ),
  'hasCredential?': type('boolean').describe(
    'True if there are credentials attached to the BigQuery connection; false otherwise.',
  ),
}).describe('Specification for the BigQuery connection.')

export type GoogleCloudDatacatalogV1BigQueryConnectionSpec =
  typeof GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema.infer

export const GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema = type({
  'dataset?': type('string').describe(
    'Output only. The Data Catalog resource name of the dataset entry the current table belongs to. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`.',
  ),
  'latestShardResource?': type('string').describe(
    'Output only. BigQuery resource name of the latest shard.',
  ),
  'shardCount?': type('string').describe('Output only. Total number of shards.'),
  'tablePrefix?': type('string').describe(
    'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`. For example, for the `MyTable20180101` shard, the `table_prefix` is `MyTable`.',
  ),
}).describe(
  'Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
)

export type GoogleCloudDatacatalogV1BigQueryDateShardedSpec =
  typeof GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema.infer

export const GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema = type({
  'importedLibraries?': type('string[]').describe('Paths of the imported libraries.'),
}).describe('Fields specific for BigQuery routines.')

export type GoogleCloudDatacatalogV1BigQueryRoutineSpec =
  typeof GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema.infer

export const GoogleCloudDatacatalogV1TableSpecSchema = type({
  'groupedEntry?': type('string').describe(
    'Output only. If the table is date-sharded, that is, it matches the `[prefix]YYYYMMDD` name pattern, this field is the Data Catalog resource name of the date-sharded grouped entry. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`. Otherwise, `grouped_entry` is empty.',
  ),
}).describe('Normal BigQuery table specification.')

export type GoogleCloudDatacatalogV1TableSpec = typeof GoogleCloudDatacatalogV1TableSpecSchema.infer

export const GoogleCloudDatacatalogV1ViewSpecSchema = type({
  'viewQuery?': type('string').describe('Output only. The query that defines the table view.'),
}).describe('Table view specification.')

export type GoogleCloudDatacatalogV1ViewSpec = typeof GoogleCloudDatacatalogV1ViewSpecSchema.infer

export const GoogleCloudDatacatalogV1BigQueryTableSpecSchema = type({
  'tableSourceType?': type(
    "'TABLE_SOURCE_TYPE_UNSPECIFIED' | 'BIGQUERY_VIEW' | 'BIGQUERY_TABLE' | 'BIGQUERY_MATERIALIZED_VIEW'",
  ).describe('Output only. The table source type.'),
  'tableSpec?': GoogleCloudDatacatalogV1TableSpecSchema.describe(
    'Specification of a BigQuery table. Populated only if the `table_source_type` is `BIGQUERY_TABLE`.',
  ),
  'viewSpec?': GoogleCloudDatacatalogV1ViewSpecSchema.describe(
    'Table view specification. Populated only if the `table_source_type` is `BIGQUERY_VIEW`.',
  ),
}).describe('Describes a BigQuery table.')

export type GoogleCloudDatacatalogV1BigQueryTableSpec =
  typeof GoogleCloudDatacatalogV1BigQueryTableSpecSchema.infer

export const GoogleCloudDatacatalogV1ContactsPersonSchema = type({
  'designation?': type('string').describe('Designation of the person, for example, Data Steward.'),
  'email?': type('string').describe(
    'Email of the person in the format of `john.doe@xyz`, ``, or `John Doe`.',
  ),
}).describe('A contact person for the entry.')

export type GoogleCloudDatacatalogV1ContactsPerson =
  typeof GoogleCloudDatacatalogV1ContactsPersonSchema.infer

export const GoogleCloudDatacatalogV1ContactsSchema = type({
  'people?': type(GoogleCloudDatacatalogV1ContactsPersonSchema)
    .array()
    .describe('The list of contact people for the entry.'),
}).describe('Contact people for the entry.')

export type GoogleCloudDatacatalogV1Contacts = typeof GoogleCloudDatacatalogV1ContactsSchema.infer

export const GoogleCloudDatacatalogV1EntryOverviewSchema = type({
  'overview?': type('string').describe(
    'Entry overview with support for rich text. The overview must only contain Unicode characters, and should be formatted using HTML. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
  ),
}).describe('Entry overview fields for rich text descriptions of entries.')

export type GoogleCloudDatacatalogV1EntryOverview =
  typeof GoogleCloudDatacatalogV1EntryOverviewSchema.infer

export const GoogleCloudDatacatalogV1BusinessContextSchema = type({
  'contacts?': GoogleCloudDatacatalogV1ContactsSchema.describe('Contact people for the entry.'),
  'entryOverview?': GoogleCloudDatacatalogV1EntryOverviewSchema.describe(
    'Entry overview fields for rich text descriptions of entries.',
  ),
}).describe('Business Context of the entry.')

export type GoogleCloudDatacatalogV1BusinessContext =
  typeof GoogleCloudDatacatalogV1BusinessContextSchema.infer

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema = type(
  {
    'displayName?': type('string').describe('Name of the cluster.'),
    'linkedResource?': type('string').describe(
      'A link back to the parent resource, in this case Instance.',
    ),
    'location?': type('string').describe('Location of the cluster, typically a Cloud zone.'),
    'type?': type('string').describe(
      'Type of the resource. For a cluster this would be "CLUSTER".',
    ),
  },
).describe('Spec that applies to clusters of an Instance of Cloud Bigtable.')

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpec =
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema.infer

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema = type({
  'cloudBigtableClusterSpecs?': type(
    GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema,
  )
    .array()
    .describe('The list of clusters for the Instance.'),
}).describe(
  'Specification that applies to Instance entries that are part of `CLOUD_BIGTABLE` system. (user_specified_type)',
)

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpec =
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema.infer

export const GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema = type({
  'instanceDisplayName?': type('string').describe(
    'Display name of the Instance. This is user specified and different from the resource name.',
  ),
}).describe(
  'Specification that applies to all entries that are part of `CLOUD_BIGTABLE` system (user_specified_type)',
)

export type GoogleCloudDatacatalogV1CloudBigtableSystemSpec =
  typeof GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema.infer

export const GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema = type({
  'type?': type(
    "'LOOKER_COLUMN_TYPE_UNSPECIFIED' | 'DIMENSION' | 'DIMENSION_GROUP' | 'FILTER' | 'MEASURE' | 'PARAMETER'",
  ).describe('Looker specific column type of this column.'),
}).describe('Column info specific to Looker System.')

export type GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpec =
  typeof GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema.infer

export const GoogleCloudDatacatalogV1ColumnSchemaSchema = scope({
  GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema:
    GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema,
  GoogleCloudDatacatalogV1ColumnSchemaSchema: [
    {
      'column?': [
        'string',
        '@',
        'Required. Name of the column. Must be a UTF-8 string without dots (.). The maximum size is 64 bytes.',
      ],
      'defaultValue?': ['string', '@', 'Optional. Default value for the column.'],
      'description?': [
        'string',
        '@',
        'Optional. Description of the column. Default value is an empty string. The description must be a UTF-8 string with the maximum size of 2000 bytes.',
      ],
      'gcRule?': [
        'string',
        '@',
        'Optional. Garbage collection policy for the column or column family. Applies to systems like Cloud Bigtable.',
      ],
      'highestIndexingType?': [
        "'INDEXING_TYPE_UNSPECIFIED' | 'INDEXING_TYPE_NONE' | 'INDEXING_TYPE_NON_UNIQUE' | 'INDEXING_TYPE_UNIQUE' | 'INDEXING_TYPE_PRIMARY_KEY'",
        '@',
        'Optional. Most important inclusion of this column.',
      ],
      'lookerColumnSpec?': [
        'GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema',
        '@',
        'Looker specific column info of this column.',
      ],
      'mode?': [
        'string',
        '@',
        "Optional. A column's mode indicates whether values in this column are required, nullable, or repeated. Only `NULLABLE`, `REQUIRED`, and `REPEATED` values are supported. Default mode is `NULLABLE`.",
      ],
      'ordinalPosition?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'Optional. Ordinal position',
      ],
      'subcolumns?': [
        'GoogleCloudDatacatalogV1ColumnSchemaSchema[]',
        '@',
        'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
      ],
      'type?': [
        'string',
        '@',
        'Required. Type of the column. Must be a UTF-8 string with the maximum size of 128 bytes.',
      ],
    },
    '@',
    'A column within a schema. Columns can be nested inside other columns.',
  ],
}).export().GoogleCloudDatacatalogV1ColumnSchemaSchema

export type GoogleCloudDatacatalogV1ColumnSchema =
  typeof GoogleCloudDatacatalogV1ColumnSchemaSchema.infer

export const GoogleCloudDatacatalogV1CommonUsageStatsSchema = type({
  'viewCount?': type('string').describe('View count in source system.'),
}).describe("Common statistics on the entry's usage. They can be set on any system.")

export type GoogleCloudDatacatalogV1CommonUsageStats =
  typeof GoogleCloudDatacatalogV1CommonUsageStatsSchema.infer

export const GoogleCloudDatacatalogV1StoragePropertiesSchema = type({
  'filePattern?': type('string[]').describe(
    'Patterns to identify a set of files for this fileset. Examples of a valid `file_pattern`: * `gs://bucket_name/dir/*`: matches all files in the `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in the `bucket_name/dir` and all subdirectories recursively * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt`',
  ),
  'fileType?': type('string').describe('File type in MIME format, for example, `text/plain`.'),
}).describe('Details the properties of the underlying storage.')

export type GoogleCloudDatacatalogV1StorageProperties =
  typeof GoogleCloudDatacatalogV1StoragePropertiesSchema.infer

export const GoogleCloudDatacatalogV1DataSourceSchema = type({
  'resource?': type('string').describe(
    'Full name of a resource as defined by the service. For example: `//bigquery.googleapis.com/projects/{PROJECT_ID}/locations/{LOCATION}/datasets/{DATASET_ID}/tables/{TABLE_ID}`',
  ),
  'service?': type("'SERVICE_UNSPECIFIED' | 'CLOUD_STORAGE' | 'BIGQUERY'").describe(
    'Service that physically stores the data.',
  ),
  'sourceEntry?': type('string').describe('Output only. Data Catalog entry name, if applicable.'),
  'storageProperties?': GoogleCloudDatacatalogV1StoragePropertiesSchema.describe(
    'Detailed properties of the underlying storage.',
  ),
}).describe('Physical location of an entry.')

export type GoogleCloudDatacatalogV1DataSource =
  typeof GoogleCloudDatacatalogV1DataSourceSchema.infer

export const GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema = type({
  'bigqueryConnectionSpec?': GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema.describe(
    'Output only. Fields specific to BigQuery connections.',
  ),
}).describe(
  'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type. Only one of internal specs can be set at the time, and cannot be changed later.',
)

export type GoogleCloudDatacatalogV1DataSourceConnectionSpec =
  typeof GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema.infer

export const GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema = type({
  'baseTable?': type('string').describe('Name of a singular table this view reflects one to one.'),
  'sqlQuery?': type('string').describe('SQL query used to generate this view.'),
  'viewType?': type("'VIEW_TYPE_UNSPECIFIED' | 'STANDARD_VIEW' | 'MATERIALIZED_VIEW'").describe(
    'Type of this view.',
  ),
}).describe('Specification that applies to database view.')

export type GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpec =
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema.infer

export const GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema = type({
  'text?': type('string').describe('JSON source of the Avro schema.'),
}).describe('Schema in Avro JSON format.')

export type GoogleCloudDatacatalogV1PhysicalSchemaAvroSchema =
  typeof GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema.infer

export const GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema = type({}).describe(
  'Marks a CSV-encoded data source.',
)

export type GoogleCloudDatacatalogV1PhysicalSchemaCsvSchema =
  typeof GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema.infer

export const GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema = type({}).describe(
  'Marks an ORC-encoded data source.',
)

export type GoogleCloudDatacatalogV1PhysicalSchemaOrcSchema =
  typeof GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema.infer

export const GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema = type({}).describe(
  'Marks a Parquet-encoded data source.',
)

export type GoogleCloudDatacatalogV1PhysicalSchemaParquetSchema =
  typeof GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema.infer

export const GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema = type({
  'text?': type('string').describe('Protocol buffer source of the schema.'),
}).describe('Schema in protocol buffer format.')

export type GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchema =
  typeof GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema.infer

export const GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema = type({
  'text?': type('string').describe('Thrift IDL source of the schema.'),
}).describe('Schema in Thrift format.')

export type GoogleCloudDatacatalogV1PhysicalSchemaThriftSchema =
  typeof GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema.infer

export const GoogleCloudDatacatalogV1PhysicalSchemaSchema = type({
  'avro?': GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema.describe(
    'Schema in Avro JSON format.',
  ),
  'csv?': GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema.describe(
    'Marks a CSV-encoded data source.',
  ),
  'orc?': GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema.describe(
    'Marks an ORC-encoded data source.',
  ),
  'parquet?': GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema.describe(
    'Marks a Parquet-encoded data source.',
  ),
  'protobuf?': GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema.describe(
    'Schema in protocol buffer format.',
  ),
  'thrift?': GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema.describe(
    'Schema in Thrift format.',
  ),
}).describe(
  'Native schema used by a resource represented as an entry. Used by query engines for deserializing and parsing source data.',
)

export type GoogleCloudDatacatalogV1PhysicalSchema =
  typeof GoogleCloudDatacatalogV1PhysicalSchemaSchema.infer

export const GoogleCloudDatacatalogV1DataplexSpecSchema = type({
  'asset?': type('string').describe(
    'Fully qualified resource name of an asset in Dataplex, to which the underlying data source (Cloud Storage bucket or BigQuery dataset) of the entity is attached.',
  ),
  'compressionFormat?': type('string').describe(
    'Compression format of the data, e.g., zip, gzip etc.',
  ),
  'dataFormat?': GoogleCloudDatacatalogV1PhysicalSchemaSchema.describe('Format of the data.'),
  'projectId?': type('string').describe(
    'Project ID of the underlying Cloud Storage or BigQuery data. Note that this may not be the same project as the correspondingly Dataplex lake / zone / asset.',
  ),
}).describe('Common Dataplex fields.')

export type GoogleCloudDatacatalogV1DataplexSpec =
  typeof GoogleCloudDatacatalogV1DataplexSpecSchema.infer

export const GoogleCloudDatacatalogV1DataplexExternalTableSchema = type({
  'dataCatalogEntry?': type('string').describe(
    'Name of the Data Catalog entry representing the external table.',
  ),
  'fullyQualifiedName?': type('string').describe(
    'Fully qualified name (FQN) of the external table.',
  ),
  'googleCloudResource?': type('string').describe(
    'Google Cloud resource name of the external table.',
  ),
  'system?': type(
    "'INTEGRATED_SYSTEM_UNSPECIFIED' | 'BIGQUERY' | 'CLOUD_PUBSUB' | 'DATAPROC_METASTORE' | 'DATAPLEX' | 'CLOUD_SPANNER' | 'CLOUD_BIGTABLE' | 'CLOUD_SQL' | 'LOOKER'",
  ).describe('Service in which the external table is registered.'),
}).describe(
  'External table registered by Dataplex. Dataplex publishes data discovered from an asset into multiple other systems (BigQuery, DPMS) in form of tables. We call them "external tables". External tables are also synced into the Data Catalog. This message contains pointers to those external tables (fully qualified name, resource name et cetera) within the Data Catalog.',
)

export type GoogleCloudDatacatalogV1DataplexExternalTable =
  typeof GoogleCloudDatacatalogV1DataplexExternalTableSchema.infer

export const GoogleCloudDatacatalogV1DataplexTableSpecSchema = type({
  'dataplexSpec?': GoogleCloudDatacatalogV1DataplexSpecSchema.describe('Common Dataplex fields.'),
  'externalTables?': type(GoogleCloudDatacatalogV1DataplexExternalTableSchema)
    .array()
    .describe(
      'List of external tables registered by Dataplex in other systems based on the same underlying data. External tables allow to query this data in those systems.',
    ),
  'userManaged?': type('boolean').describe(
    'Indicates if the table schema is managed by the user or not.',
  ),
}).describe('Entry specification for a Dataplex table.')

export type GoogleCloudDatacatalogV1DataplexTableSpec =
  typeof GoogleCloudDatacatalogV1DataplexTableSpecSchema.infer

export const GoogleCloudDatacatalogV1DatabaseTableSpecSchema = type({
  'databaseViewSpec?': GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema.describe(
    'Spec what aplies to tables that are actually views. Not set for "real" tables.',
  ),
  'dataplexTable?': GoogleCloudDatacatalogV1DataplexTableSpecSchema.describe(
    'Output only. Fields specific to a Dataplex table and present only in the Dataplex table entries.',
  ),
  'type?': type("'TABLE_TYPE_UNSPECIFIED' | 'NATIVE' | 'EXTERNAL'").describe('Type of this table.'),
}).describe(
  'Specification that applies to a table resource. Valid only for entries with the `TABLE` type.',
)

export type GoogleCloudDatacatalogV1DatabaseTableSpec =
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecSchema.infer

export const GoogleCloudDatacatalogV1DataplexFilesetSpecSchema = type({
  'dataplexSpec?': GoogleCloudDatacatalogV1DataplexSpecSchema.describe('Common Dataplex fields.'),
}).describe('Entry specyfication for a Dataplex fileset.')

export type GoogleCloudDatacatalogV1DataplexFilesetSpec =
  typeof GoogleCloudDatacatalogV1DataplexFilesetSpecSchema.infer

export const GoogleCloudDatacatalogV1TagFieldEnumValueSchema = type({
  'displayName?': type('string').describe('The display name of the enum value.'),
}).describe('An enum value.')

export type GoogleCloudDatacatalogV1TagFieldEnumValue =
  typeof GoogleCloudDatacatalogV1TagFieldEnumValueSchema.infer

export const GoogleCloudDatacatalogV1TagFieldSchema = type({
  'boolValue?': type('boolean').describe('The value of a tag field with a boolean type.'),
  'displayName?': type('string').describe('Output only. The display name of this field.'),
  'doubleValue?': type('number').describe('The value of a tag field with a double type.'),
  'enumValue?': GoogleCloudDatacatalogV1TagFieldEnumValueSchema.describe(
    'The value of a tag field with an enum type. This value must be one of the allowed values listed in this enum.',
  ),
  'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Output only. The order of this field with respect to other fields in this tag. Can be set by Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag don't have to be sequential.",
  ),
  'richtextValue?': type('string').describe(
    'The value of a tag field with a rich text type. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
  ),
  'stringValue?': type('string').describe(
    'The value of a tag field with a string type. The maximum length is 2000 UTF-8 characters.',
  ),
  'timestampValue?': type('string').describe('The value of a tag field with a timestamp type.'),
}).describe('Contains the value and additional information on a field within a Tag.')

export type GoogleCloudDatacatalogV1TagField = typeof GoogleCloudDatacatalogV1TagFieldSchema.infer

export const GoogleCloudDatacatalogV1TagSchema = type({
  'column?': type('string').describe(
    'Resources like entry can have schemas associated with them. This scope allows you to attach tags to an individual column based on that schema. To attach a tag to a nested column, separate column names with a dot (`.`). Example: `column.nested_column`.',
  ),
  'fields?': type({ '[string]': GoogleCloudDatacatalogV1TagFieldSchema }).describe(
    'Required. Maps the ID of a tag field to its value and additional information about that field. Tag template defines valid field IDs. A tag must have at least 1 field and at most 500 fields.',
  ),
  'name?': type('string').describe(
    'The resource name of the tag in URL format where tag ID is a system-generated identifier. Note: The tag itself might not be stored in the location specified in its name.',
  ),
  'template?': type('string').describe(
    'Required. The resource name of the tag template this tag uses. Example: `projects/{PROJECT_ID}/locations/{LOCATION}/tagTemplates/{TAG_TEMPLATE_ID}` This field cannot be modified after creation.',
  ),
  'templateDisplayName?': type('string').describe(
    'Output only. The display name of the tag template.',
  ),
}).describe(
  'Tags contain custom metadata and are attached to Data Catalog resources. Tags conform with the specification of their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
)

export type GoogleCloudDatacatalogV1Tag = typeof GoogleCloudDatacatalogV1TagSchema.infer

export const GoogleCloudDatacatalogV1FilesetSpecSchema = type({
  'dataplexFileset?': GoogleCloudDatacatalogV1DataplexFilesetSpecSchema.describe(
    'Fields specific to a Dataplex fileset and present only in the Dataplex fileset entries.',
  ),
}).describe(
  "Specification that applies to a fileset. Valid only for entries with the 'FILESET' type.",
)

export type GoogleCloudDatacatalogV1FilesetSpec =
  typeof GoogleCloudDatacatalogV1FilesetSpecSchema.infer

export const GoogleCloudDatacatalogV1SystemTimestampsSchema = type({
  'createTime?': type('string').describe(
    'Creation timestamp of the resource within the given system.',
  ),
  'expireTime?': type('string').describe(
    'Output only. Expiration timestamp of the resource within the given system. Currently only applicable to BigQuery resources.',
  ),
  'updateTime?': type('string').describe(
    'Timestamp of the last modification of the resource or its metadata within a given system. Note: Depending on the source system, not every modification updates this timestamp. For example, BigQuery timestamps every metadata modification but not data or permission changes.',
  ),
}).describe('Timestamps associated with this resource in a particular system.')

export type GoogleCloudDatacatalogV1SystemTimestamps =
  typeof GoogleCloudDatacatalogV1SystemTimestampsSchema.infer

export const GoogleCloudDatacatalogV1GcsFileSpecSchema = type({
  'filePath?': type('string').describe(
    'Required. Full file path. Example: `gs://bucket_name/a/b.txt`.',
  ),
  'gcsTimestamps?': GoogleCloudDatacatalogV1SystemTimestampsSchema.describe(
    'Output only. Creation, modification, and expiration timestamps of a Cloud Storage file.',
  ),
  'sizeBytes?': type('string').describe('Output only. File size in bytes.'),
}).describe('Specification of a single file in Cloud Storage.')

export type GoogleCloudDatacatalogV1GcsFileSpec =
  typeof GoogleCloudDatacatalogV1GcsFileSpecSchema.infer

export const GoogleCloudDatacatalogV1GcsFilesetSpecSchema = type({
  'filePatterns?': type('string[]').describe(
    'Required. Patterns to identify a set of files in Google Cloud Storage. For more information, see [Wildcard Names] (https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames). Note: Currently, bucket wildcards are not supported. Examples of valid `file_patterns`: * `gs://bucket_name/dir/*`: matches all files in `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` and all subdirectories * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to match complex sets of files, for example: `gs://bucket_name/[a-m]??.j*g`',
  ),
  'sampleGcsFileSpecs?': type(GoogleCloudDatacatalogV1GcsFileSpecSchema)
    .array()
    .describe(
      'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
    ),
}).describe('Describes a Cloud Storage fileset entry.')

export type GoogleCloudDatacatalogV1GcsFilesetSpec =
  typeof GoogleCloudDatacatalogV1GcsFilesetSpecSchema.infer

export const GoogleCloudDatacatalogV1LookerSystemSpecSchema = type({
  'parentInstanceDisplayName?': type('string').describe(
    'Name of the parent Looker Instance. Empty if it does not exist.',
  ),
  'parentInstanceId?': type('string').describe(
    'ID of the parent Looker Instance. Empty if it does not exist. Example value: `someinstance.looker.com`',
  ),
  'parentModelDisplayName?': type('string').describe(
    'Name of the parent Model. Empty if it does not exist.',
  ),
  'parentModelId?': type('string').describe('ID of the parent Model. Empty if it does not exist.'),
  'parentViewDisplayName?': type('string').describe(
    'Name of the parent View. Empty if it does not exist.',
  ),
  'parentViewId?': type('string').describe('ID of the parent View. Empty if it does not exist.'),
}).describe(
  'Specification that applies to entries that are part `LOOKER` system (user_specified_type)',
)

export type GoogleCloudDatacatalogV1LookerSystemSpec =
  typeof GoogleCloudDatacatalogV1LookerSystemSpecSchema.infer

export const GoogleCloudDatacatalogV1PersonalDetailsSchema = type({
  'starTime?': type('string').describe('Set if the entry is starred; unset otherwise.'),
  'starred?': type('boolean').describe(
    'True if the entry is starred by the user; false otherwise.',
  ),
}).describe('Entry metadata relevant only to the user and private to them.')

export type GoogleCloudDatacatalogV1PersonalDetails =
  typeof GoogleCloudDatacatalogV1PersonalDetailsSchema.infer

export const GoogleCloudDatacatalogV1RoutineSpecArgumentSchema = type({
  'mode?': type("'MODE_UNSPECIFIED' | 'IN' | 'OUT' | 'INOUT'").describe(
    'Specifies whether the argument is input or output.',
  ),
  'name?': type('string').describe(
    'The name of the argument. A return argument of a function might not have a name.',
  ),
  'type?': type('string').describe(
    'Type of the argument. The exact value depends on the source system and the language.',
  ),
}).describe('Input or output argument of a function or stored procedure.')

export type GoogleCloudDatacatalogV1RoutineSpecArgument =
  typeof GoogleCloudDatacatalogV1RoutineSpecArgumentSchema.infer

export const GoogleCloudDatacatalogV1RoutineSpecSchema = type({
  'bigqueryRoutineSpec?': GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema.describe(
    'Fields specific for BigQuery routines.',
  ),
  'definitionBody?': type('string').describe('The body of the routine.'),
  'language?': type('string').describe(
    'The language the routine is written in. The exact value depends on the source system. For BigQuery routines, possible values are: * `SQL` * `JAVASCRIPT`',
  ),
  'returnType?': type('string').describe(
    'Return type of the argument. The exact value depends on the source system and the language.',
  ),
  'routineArguments?': type(GoogleCloudDatacatalogV1RoutineSpecArgumentSchema)
    .array()
    .describe('Arguments of the routine.'),
  'routineType?': type("'ROUTINE_TYPE_UNSPECIFIED' | 'SCALAR_FUNCTION' | 'PROCEDURE'").describe(
    'The type of the routine.',
  ),
}).describe(
  'Specification that applies to a routine. Valid only for entries with the `ROUTINE` type.',
)

export type GoogleCloudDatacatalogV1RoutineSpec =
  typeof GoogleCloudDatacatalogV1RoutineSpecSchema.infer

export const GoogleCloudDatacatalogV1SchemaSchema = type({
  'columns?': type(GoogleCloudDatacatalogV1ColumnSchemaSchema)
    .array()
    .describe(
      'The unified GoogleSQL-like schema of columns. The overall maximum number of columns and nested columns is 10,000. The maximum nested depth is 15 levels.',
    ),
}).describe('Represents a schema, for example, a BigQuery, GoogleSQL, or Avro schema.')

export type GoogleCloudDatacatalogV1Schema = typeof GoogleCloudDatacatalogV1SchemaSchema.infer

export const GoogleCloudDatacatalogV1ServiceSpecSchema = type({
  'cloudBigtableInstanceSpec?': GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema.describe(
    'Specification that applies to Instance entries of `CLOUD_BIGTABLE` system.',
  ),
}).describe(
  'Specification that applies to a Service resource. Valid only for entries with the `SERVICE` type.',
)

export type GoogleCloudDatacatalogV1ServiceSpec =
  typeof GoogleCloudDatacatalogV1ServiceSpecSchema.infer

export const GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema = type({
  'databaseVersion?': type('string').describe('Version of the database engine.'),
  'instanceHost?': type('string').describe(
    'Host of the SQL database enum InstanceHost { UNDEFINED = 0; SELF_HOSTED = 1; CLOUD_SQL = 2; AMAZON_RDS = 3; AZURE_SQL = 4; } Host of the enclousing database instance.',
  ),
  'sqlEngine?': type('string').describe(
    'SQL Database Engine. enum SqlEngine { UNDEFINED = 0; MY_SQL = 1; POSTGRE_SQL = 2; SQL_SERVER = 3; } Engine of the enclosing database instance.',
  ),
}).describe(
  'Specification that applies to entries that are part `SQL_DATABASE` system (user_specified_type)',
)

export type GoogleCloudDatacatalogV1SqlDatabaseSystemSpec =
  typeof GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema.infer

export const GoogleCloudDatacatalogV1UsageStatsSchema = type({
  'totalCancellations?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of cancelled attempts to use the underlying entry.'),
  'totalCompletions?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of successful uses of the underlying entry.'),
  'totalExecutionTimeForCompletionsMillis?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Total time spent only on successful uses, in milliseconds.'),
  'totalFailures?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of failed attempts to use the underlying entry.'),
}).describe(
  "Detailed statistics on the entry's usage. Usage statistics have the following limitations: - Only BigQuery tables have them. - They only include BigQuery query jobs. - They might be underestimated because wildcard table references are not yet counted. For more information, see [Querying multiple tables using a wildcard table] (https://cloud.google.com/bigquery/docs/querying-wildcard-tables)",
)

export type GoogleCloudDatacatalogV1UsageStats =
  typeof GoogleCloudDatacatalogV1UsageStatsSchema.infer

export const GoogleCloudDatacatalogV1UsageSignalSchema = type({
  'commonUsageWithinTimeRange?': type({
    '[string]': GoogleCloudDatacatalogV1CommonUsageStatsSchema,
  }).describe(
    'Common usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D", "Lifetime"}`.',
  ),
  'favoriteCount?': type('string').describe('Favorite count in the source system.'),
  'updateTime?': type('string').describe('The end timestamp of the duration of usage statistics.'),
  'usageWithinTimeRange?': type({ '[string]': GoogleCloudDatacatalogV1UsageStatsSchema }).describe(
    'Output only. BigQuery usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D"}`.',
  ),
}).describe(
  'The set of all usage signals that Data Catalog stores. Note: Usually, these signals are updated daily. In rare cases, an update may fail but will be performed again on the next day.',
)

export type GoogleCloudDatacatalogV1UsageSignal =
  typeof GoogleCloudDatacatalogV1UsageSignalSchema.infer

export const GoogleCloudDatacatalogV1EntrySchema = type({
  'bigqueryDateShardedSpec?': GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema.describe(
    'Output only. Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
  ),
  'bigqueryTableSpec?': GoogleCloudDatacatalogV1BigQueryTableSpecSchema.describe(
    'Output only. Specification that applies to a BigQuery table. Valid only for entries with the `TABLE` type.',
  ),
  'businessContext?': GoogleCloudDatacatalogV1BusinessContextSchema.describe(
    'Business Context of the entry. Not supported for BigQuery datasets',
  ),
  'cloudBigtableSystemSpec?': GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema.describe(
    'Specification that applies to Cloud Bigtable system. Only settable when `integrated_system` is equal to `CLOUD_BIGTABLE`',
  ),
  'dataSource?': GoogleCloudDatacatalogV1DataSourceSchema.describe(
    'Output only. Physical location of the entry.',
  ),
  'dataSourceConnectionSpec?': GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema.describe(
    'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type.',
  ),
  'databaseTableSpec?': GoogleCloudDatacatalogV1DatabaseTableSpecSchema.describe(
    'Specification that applies to a table resource. Valid only for entries with the `TABLE` or `EXPLORE` type.',
  ),
  'description?': type('string').describe(
    'Entry description that can consist of several sentences or paragraphs that describe entry contents. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). The maximum size is 2000 bytes when encoded in UTF-8. Default value is an empty string.',
  ),
  'displayName?': type('string').describe(
    'Display name of an entry. The maximum size is 500 bytes when encoded in UTF-8. Default value is an empty string.',
  ),
  'filesetSpec?': GoogleCloudDatacatalogV1FilesetSpecSchema.describe(
    'Specification that applies to a fileset resource. Valid only for entries with the `FILESET` type.',
  ),
  'fullyQualifiedName?': type('string').describe(
    '[Fully Qualified Name (FQN)](https://cloud.google.com//data-catalog/docs/fully-qualified-names) of the resource. Set automatically for entries representing resources from synced systems. Settable only during creation, and read-only later. Can be used for search and lookup of the entries. ',
  ),
  'gcsFilesetSpec?': GoogleCloudDatacatalogV1GcsFilesetSpecSchema.describe(
    'Specification that applies to a Cloud Storage fileset. Valid only for entries with the `FILESET` type.',
  ),
  'integratedSystem?': type(
    "'INTEGRATED_SYSTEM_UNSPECIFIED' | 'BIGQUERY' | 'CLOUD_PUBSUB' | 'DATAPROC_METASTORE' | 'DATAPLEX' | 'CLOUD_SPANNER' | 'CLOUD_BIGTABLE' | 'CLOUD_SQL' | 'LOOKER'",
  ).describe(
    "Output only. Indicates the entry's source system that Data Catalog integrates with, such as BigQuery, Pub/Sub, or Dataproc Metastore.",
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cloud labels attached to the entry. In Data Catalog, you can create and modify labels attached only to custom entries. Synced entries have unmodifiable labels that come from the source system.',
  ),
  'linkedResource?': type('string').describe(
    'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [Full Resource Name] (https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: `//bigquery.googleapis.com/projects/{PROJECT_ID}/datasets/{DATASET_ID}/tables/{TABLE_ID}` Output only when the entry is one of the types in the `EntryType` enum. For entries with a `user_specified_type`, this field is optional and defaults to an empty string. The resource string must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), periods (.), colons (:), slashes (/), dashes (-), and hashes (#). The maximum size is 200 bytes when encoded in UTF-8.',
  ),
  'lookerSystemSpec?': GoogleCloudDatacatalogV1LookerSystemSpecSchema.describe(
    'Specification that applies to Looker sysstem. Only settable when `user_specified_system` is equal to `LOOKER`',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of an entry in URL format. Note: The entry itself and its child resources might not be stored in the location specified in its name.',
  ),
  'personalDetails?': GoogleCloudDatacatalogV1PersonalDetailsSchema.describe(
    'Output only. Additional information related to the entry. Private to the current user.',
  ),
  'routineSpec?': GoogleCloudDatacatalogV1RoutineSpecSchema.describe(
    'Specification that applies to a user-defined function or procedure. Valid only for entries with the `ROUTINE` type.',
  ),
  'schema?': GoogleCloudDatacatalogV1SchemaSchema.describe(
    'Schema of the entry. An entry might not have any schema attached to it.',
  ),
  'serviceSpec?': GoogleCloudDatacatalogV1ServiceSpecSchema.describe(
    'Specification that applies to a Service resource.',
  ),
  'sourceSystemTimestamps?': GoogleCloudDatacatalogV1SystemTimestampsSchema.describe(
    'Timestamps from the underlying resource, not from the Data Catalog entry. Output only when the entry has a system listed in the `IntegratedSystem` enum. For entries with `user_specified_system`, this field is optional and defaults to an empty timestamp.',
  ),
  'sqlDatabaseSystemSpec?': GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema.describe(
    'Specification that applies to a relational database system. Only settable when `user_specified_system` is equal to `SQL_DATABASE`',
  ),
  'type?': type(
    "'ENTRY_TYPE_UNSPECIFIED' | 'TABLE' | 'MODEL' | 'DATA_STREAM' | 'FILESET' | 'CLUSTER' | 'DATABASE' | 'DATA_SOURCE_CONNECTION' | 'ROUTINE' | 'LAKE' | 'ZONE' | 'SERVICE' | 'DATABASE_SCHEMA' | 'DASHBOARD' | 'EXPLORE' | 'LOOK'",
  ).describe(
    'The type of the entry. Only used for entries with types listed in the `EntryType` enum. Currently, only `FILESET` enum value is allowed. All other entries created in Data Catalog must use the `user_specified_type`.',
  ),
  'usageSignal?': GoogleCloudDatacatalogV1UsageSignalSchema.describe('Resource usage statistics.'),
  'userSpecifiedSystem?': type('string').describe(
    "Indicates the entry's source system that Data Catalog doesn't automatically integrate with. The `user_specified_system` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
  ),
  'userSpecifiedType?': type('string').describe(
    "Custom entry type that doesn't match any of the values allowed for input and listed in the `EntryType` enum. When creating an entry, first check the type values in the enum. If there are no appropriate types for the new entry, provide a custom value, for example, `my_special_type`. The `user_specified_type` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
  ),
}).describe(
  'Entry metadata. A Data Catalog entry represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic) or outside of it. You can use the `linked_resource` field in the entry resource to refer to the original resource ID of the source system. An entry resource contains resource details, for example, its schema. Additionally, you can attach flexible metadata to an entry in the form of a Tag.',
)

export type GoogleCloudDatacatalogV1Entry = typeof GoogleCloudDatacatalogV1EntrySchema.infer

export const GoogleCloudDatacatalogV1TaggedEntrySchema = type({
  'absentTags?': type(GoogleCloudDatacatalogV1TagSchema)
    .array()
    .describe(
      'Optional. Tags that should be deleted from the Data Catalog. Caller should populate template name and column only.',
    ),
  'presentTags?': type(GoogleCloudDatacatalogV1TagSchema)
    .array()
    .describe(
      'Optional. Tags that should be ingested into the Data Catalog. Caller should populate template name, column and fields.',
    ),
  'v1Entry?': GoogleCloudDatacatalogV1EntrySchema.describe('Non-encrypted Data Catalog v1 Entry.'),
}).describe(
  'Wrapper containing Entry and information about Tags that should and should not be attached to it.',
)

export type GoogleCloudDatacatalogV1TaggedEntry =
  typeof GoogleCloudDatacatalogV1TaggedEntrySchema.infer

export const GoogleCloudDatacatalogV1DumpItemSchema = type({
  'taggedEntry?': GoogleCloudDatacatalogV1TaggedEntrySchema.describe('Entry and its tags.'),
}).describe('Wrapper for any item that can be contained in the dump.')

export type GoogleCloudDatacatalogV1DumpItem = typeof GoogleCloudDatacatalogV1DumpItemSchema.infer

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

export const GoogleCloudDatacatalogV1ImportEntriesMetadataSchema = type({
  'errors?': type(StatusSchema)
    .array()
    .describe(
      'Partial errors that are encountered during the ImportEntries operation. There is no guarantee that all the encountered errors are reported. However, if no errors are reported, it means that no errors were encountered.',
    ),
  'state?': type(
    "'IMPORT_STATE_UNSPECIFIED' | 'IMPORT_QUEUED' | 'IMPORT_IN_PROGRESS' | 'IMPORT_DONE' | 'IMPORT_OBSOLETE'",
  ).describe('State of the import operation.'),
}).describe('Metadata message for long-running operation returned by the ImportEntries.')

export type GoogleCloudDatacatalogV1ImportEntriesMetadata =
  typeof GoogleCloudDatacatalogV1ImportEntriesMetadataSchema.infer

export const GoogleCloudDatacatalogV1ImportEntriesResponseSchema = type({
  'deletedEntriesCount?': type('string').describe(
    'Number of entries deleted as a result of import operation.',
  ),
  'upsertedEntriesCount?': type('string').describe(
    'Cumulative number of entries created and entries updated as a result of import operation.',
  ),
}).describe('Response message for long-running operation returned by the ImportEntries.')

export type GoogleCloudDatacatalogV1ImportEntriesResponse =
  typeof GoogleCloudDatacatalogV1ImportEntriesResponseSchema.infer

export const GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema = type({
  'errors?': type({ '[string]': StatusSchema }).describe(
    'Maps the name of each tagged column (or empty string for a sole entry) to tagging operation status.',
  ),
  'state?': type(
    "'RECONCILIATION_STATE_UNSPECIFIED' | 'RECONCILIATION_QUEUED' | 'RECONCILIATION_IN_PROGRESS' | 'RECONCILIATION_DONE'",
  ).describe('State of the reconciliation operation.'),
}).describe('Long-running operation metadata message returned by the ReconcileTags.')

export type GoogleCloudDatacatalogV1ReconcileTagsMetadata =
  typeof GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema.infer

export const GoogleCloudDatacatalogV1ReconcileTagsResponseSchema = type({
  'createdTagsCount?': type('string').describe('Number of tags created in the request.'),
  'deletedTagsCount?': type('string').describe('Number of tags deleted in the request.'),
  'updatedTagsCount?': type('string').describe('Number of tags updated in the request.'),
}).describe('Long-running operation response message returned by ReconcileTags.')

export type GoogleCloudDatacatalogV1ReconcileTagsResponse =
  typeof GoogleCloudDatacatalogV1ReconcileTagsResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema = type({
  'dataset?': type('string').describe(
    'Output only. The Data Catalog resource name of the dataset entry the current table belongs to, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`.',
  ),
  'shardCount?': type('string').describe('Output only. Total number of shards.'),
  'tablePrefix?': type('string').describe(
    'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`, for example, for shard `MyTable20180101`, the `table_prefix` is `MyTable`.',
  ),
}).describe(
  'Spec for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding',
)

export type GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpec =
  typeof GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema.infer

export const GoogleCloudDatacatalogV1beta1TableSpecSchema = type({
  'groupedEntry?': type('string').describe(
    'Output only. If the table is a dated shard, i.e., with name pattern `[prefix]YYYYMMDD`, `grouped_entry` is the Data Catalog resource name of the date sharded grouped entry, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`. Otherwise, `grouped_entry` is empty.',
  ),
}).describe('Normal BigQuery table spec.')

export type GoogleCloudDatacatalogV1beta1TableSpec =
  typeof GoogleCloudDatacatalogV1beta1TableSpecSchema.infer

export const GoogleCloudDatacatalogV1beta1ViewSpecSchema = type({
  'viewQuery?': type('string').describe('Output only. The query that defines the table view.'),
}).describe('Table view specification.')

export type GoogleCloudDatacatalogV1beta1ViewSpec =
  typeof GoogleCloudDatacatalogV1beta1ViewSpecSchema.infer

export const GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema = type({
  'tableSourceType?': type(
    "'TABLE_SOURCE_TYPE_UNSPECIFIED' | 'BIGQUERY_VIEW' | 'BIGQUERY_TABLE' | 'BIGQUERY_MATERIALIZED_VIEW'",
  ).describe('Output only. The table source type.'),
  'tableSpec?': GoogleCloudDatacatalogV1beta1TableSpecSchema.describe(
    'Spec of a BigQuery table. This field should only be populated if `table_source_type` is `BIGQUERY_TABLE`.',
  ),
  'viewSpec?': GoogleCloudDatacatalogV1beta1ViewSpecSchema.describe(
    'Table view specification. This field should only be populated if `table_source_type` is `BIGQUERY_VIEW`.',
  ),
}).describe('Describes a BigQuery table.')

export type GoogleCloudDatacatalogV1beta1BigQueryTableSpec =
  typeof GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema.infer

export const GoogleCloudDatacatalogV1beta1ColumnSchemaSchema = scope({
  GoogleCloudDatacatalogV1beta1ColumnSchemaSchema: [
    {
      'column?': ['string', '@', 'Required. Name of the column.'],
      'description?': [
        'string',
        '@',
        'Optional. Description of the column. Default value is an empty string.',
      ],
      'mode?': [
        'string',
        '@',
        "Optional. A column's mode indicates whether the values in this column are required, nullable, etc. Only `NULLABLE`, `REQUIRED` and `REPEATED` are supported. Default mode is `NULLABLE`.",
      ],
      'subcolumns?': [
        'GoogleCloudDatacatalogV1beta1ColumnSchemaSchema[]',
        '@',
        'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
      ],
      'type?': ['string', '@', 'Required. Type of the column.'],
    },
    '@',
    'Representation of a column within a schema. Columns could be nested inside other columns.',
  ],
}).export().GoogleCloudDatacatalogV1beta1ColumnSchemaSchema

export type GoogleCloudDatacatalogV1beta1ColumnSchema =
  typeof GoogleCloudDatacatalogV1beta1ColumnSchemaSchema.infer

export const GoogleCloudDatacatalogV1beta1SystemTimestampsSchema = type({
  'createTime?': type('string').describe(
    'The creation time of the resource within the given system.',
  ),
  'expireTime?': type('string').describe(
    'Output only. The expiration time of the resource within the given system. Currently only apllicable to BigQuery resources.',
  ),
  'updateTime?': type('string').describe(
    'The last-modified time of the resource within the given system.',
  ),
}).describe('Timestamps about this resource according to a particular system.')

export type GoogleCloudDatacatalogV1beta1SystemTimestamps =
  typeof GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.infer

export const GoogleCloudDatacatalogV1beta1GcsFileSpecSchema = type({
  'filePath?': type('string').describe(
    'Required. The full file path. Example: `gs://bucket_name/a/b.txt`.',
  ),
  'gcsTimestamps?': GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.describe(
    'Output only. Timestamps about the Cloud Storage file.',
  ),
  'sizeBytes?': type('string').describe('Output only. The size of the file, in bytes.'),
}).describe('Specifications of a single file in Cloud Storage.')

export type GoogleCloudDatacatalogV1beta1GcsFileSpec =
  typeof GoogleCloudDatacatalogV1beta1GcsFileSpecSchema.infer

export const GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema = type({
  'filePatterns?': type('string[]').describe(
    'Required. Patterns to identify a set of files in Google Cloud Storage. See [Cloud Storage documentation](https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames) for more information. Note that bucket wildcards are currently not supported. Examples of valid file_patterns: * `gs://bucket_name/dir/*`: matches all files within `bucket_name/dir` directory. * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` spanning all subdirectories. * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to provide more powerful matches, for example: * `gs://bucket_name/[a-m]??.j*g`',
  ),
  'sampleGcsFileSpecs?': type(GoogleCloudDatacatalogV1beta1GcsFileSpecSchema)
    .array()
    .describe(
      'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
    ),
}).describe('Describes a Cloud Storage fileset entry.')

export type GoogleCloudDatacatalogV1beta1GcsFilesetSpec =
  typeof GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema.infer

export const GoogleCloudDatacatalogV1beta1SchemaSchema = type({
  'columns?': type(GoogleCloudDatacatalogV1beta1ColumnSchemaSchema)
    .array()
    .describe(
      'Required. Schema of columns. A maximum of 10,000 columns and sub-columns can be specified.',
    ),
}).describe('Represents a schema (e.g. BigQuery, GoogleSQL, Avro schema).')

export type GoogleCloudDatacatalogV1beta1Schema =
  typeof GoogleCloudDatacatalogV1beta1SchemaSchema.infer

export const GoogleCloudDatacatalogV1beta1UsageStatsSchema = type({
  'totalCancellations?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The number of times that the underlying entry was attempted to be used but was cancelled by the user.',
    ),
  'totalCompletions?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of times that the underlying entry was successfully used.'),
  'totalExecutionTimeForCompletionsMillis?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Total time spent (in milliseconds) during uses the resulted in completions.'),
  'totalFailures?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The number of times that the underlying entry was attempted to be used but failed.'),
}).describe(
  "Detailed counts on the entry's usage. Caveats: - Only BigQuery tables have usage stats - The usage stats only include BigQuery query jobs - The usage stats might be underestimated, e.g. wildcard table references are not yet counted in usage computation https://cloud.google.com/bigquery/docs/querying-wildcard-tables",
)

export type GoogleCloudDatacatalogV1beta1UsageStats =
  typeof GoogleCloudDatacatalogV1beta1UsageStatsSchema.infer

export const GoogleCloudDatacatalogV1beta1UsageSignalSchema = type({
  'updateTime?': type('string').describe(
    'The timestamp of the end of the usage statistics duration.',
  ),
  'usageWithinTimeRange?': type({
    '[string]': GoogleCloudDatacatalogV1beta1UsageStatsSchema,
  }).describe(
    'Usage statistics over each of the pre-defined time ranges, supported strings for time ranges are {"24H", "7D", "30D"}.',
  ),
}).describe('The set of all usage signals that we store in Data Catalog.')

export type GoogleCloudDatacatalogV1beta1UsageSignal =
  typeof GoogleCloudDatacatalogV1beta1UsageSignalSchema.infer

export const GoogleCloudDatacatalogV1beta1EntrySchema = type({
  'bigqueryDateShardedSpec?': GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema.describe(
    'Specification for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding.',
  ),
  'bigqueryTableSpec?': GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema.describe(
    'Specification that applies to a BigQuery table. This is only valid on entries of type `TABLE`.',
  ),
  'description?': type('string').describe(
    'Entry description, which can consist of several sentences or paragraphs that describe entry contents. Default value is an empty string.',
  ),
  'displayName?': type('string').describe(
    'Display information such as title and description. A short name to identify the entry, for example, "Analytics Data - Jan 2011". Default value is an empty string.',
  ),
  'gcsFilesetSpec?': GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema.describe(
    'Specification that applies to a Cloud Storage fileset. This is only valid on entries of type FILESET.',
  ),
  'integratedSystem?': type(
    "'INTEGRATED_SYSTEM_UNSPECIFIED' | 'BIGQUERY' | 'CLOUD_PUBSUB'",
  ).describe(
    "Output only. This field indicates the entry's source system that Data Catalog integrates with, such as BigQuery or Pub/Sub.",
  ),
  'linkedResource?': type('string').describe(
    'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [full name of the resource](https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: * //bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty string.',
  ),
  'name?': type('string').describe(
    'Output only. The Data Catalog resource name of the entry in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id}/entries/{entry_id} Note that this Entry and its child resources may not actually be stored in the location in this name.',
  ),
  'schema?': GoogleCloudDatacatalogV1beta1SchemaSchema.describe(
    'Schema of the entry. An entry might not have any schema attached to it.',
  ),
  'sourceSystemTimestamps?': GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.describe(
    'Output only. Timestamps about the underlying resource, not about this Data Catalog entry. Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty timestamp.',
  ),
  'type?': type(
    "'ENTRY_TYPE_UNSPECIFIED' | 'TABLE' | 'MODEL' | 'DATA_STREAM' | 'FILESET'",
  ).describe('The type of the entry. Only used for Entries with types in the EntryType enum.'),
  'usageSignal?': GoogleCloudDatacatalogV1beta1UsageSignalSchema.describe(
    'Output only. Statistics on the usage level of the resource.',
  ),
  'userSpecifiedSystem?': type('string').describe(
    "This field indicates the entry's source system that Data Catalog does not integrate with. `user_specified_system` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long.",
  ),
  'userSpecifiedType?': type('string').describe(
    'Entry type if it does not fit any of the input-allowed values listed in `EntryType` enum above. When creating an entry, users should check the enum values first, if nothing matches the entry to be created, then provide a custom value, for example "my_special_type". `user_specified_type` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long. Currently, only FILESET enum value is allowed. All other entries created through Data Catalog must use `user_specified_type`.',
  ),
}).describe(
  'Entry Metadata. A Data Catalog Entry resource represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic), or outside of Google Cloud Platform. Clients can use the `linked_resource` field in the Entry resource to refer to the original resource ID of the source system. An Entry resource contains resource details, such as its schema. An Entry can also be used to attach flexible metadata, such as a Tag.',
)

export type GoogleCloudDatacatalogV1beta1Entry =
  typeof GoogleCloudDatacatalogV1beta1EntrySchema.infer

export const GoogleCloudDatacatalogV1beta1EntryGroupSchema = type({
  'dataCatalogTimestamps?': GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.describe(
    'Output only. Timestamps about this EntryGroup. Default value is empty timestamps.',
  ),
  'description?': type('string').describe(
    'Entry group description, which can consist of several sentences or paragraphs that describe entry group contents. Default value is an empty string.',
  ),
  'displayName?': type('string').describe(
    'A short name to identify the entry group, for example, "analytics data - jan 2011". Default value is an empty string.',
  ),
  'name?': type('string').describe(
    'The resource name of the entry group in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id} Note that this EntryGroup and its child resources may not actually be stored in the location in this name.',
  ),
}).describe(
  'EntryGroup Metadata. An EntryGroup resource represents a logical grouping of zero or more Data Catalog Entry resources.',
)

export type GoogleCloudDatacatalogV1beta1EntryGroup =
  typeof GoogleCloudDatacatalogV1beta1EntryGroupSchema.infer

export const GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema = scope({
  GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema: [
    {
      'childPolicyTags?': [
        'GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema[]',
        '@',
        'Children of the policy tag if any.',
      ],
      'description?': [
        'string',
        '@',
        'Description of the serialized policy tag. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
      ],
      'displayName?': [
        'string',
        '@',
        'Required. Display name of the policy tag. Max 200 bytes when encoded in UTF-8.',
      ],
      'policyTag?': [
        'string',
        '@',
        'Resource name of the policy tag. This field will be ignored when calling ImportTaxonomies.',
      ],
    },
    '@',
    'Message representing one policy tag when exported as a nested proto.',
  ],
}).export().GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema

export type GoogleCloudDatacatalogV1beta1SerializedPolicyTag =
  typeof GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema.infer

export const GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema = type({
  'activatedPolicyTypes?': type("'POLICY_TYPE_UNSPECIFIED' | 'FINE_GRAINED_ACCESS_CONTROL'")
    .array()
    .describe('A list of policy types that are activated for a taxonomy.'),
  'description?': type('string').describe(
    'Description of the serialized taxonomy. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
  ),
  'displayName?': type('string').describe(
    'Required. Display name of the taxonomy. Max 200 bytes when encoded in UTF-8.',
  ),
  'policyTags?': type(GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema)
    .array()
    .describe('Top level policy tags associated with the taxonomy if any.'),
}).describe(
  'Message capturing a taxonomy and its policy tag hierarchy as a nested proto. Used for taxonomy import/export and mutation.',
)

export type GoogleCloudDatacatalogV1beta1SerializedTaxonomy =
  typeof GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema.infer

export const GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema = type({
  'taxonomies?': type(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema)
    .array()
    .describe('List of taxonomies and policy tags in a tree structure.'),
}).describe('Response message for ExportTaxonomies.')

export type GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse =
  typeof GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema = type({
  'displayName?': type('string').describe(
    'Required. The display name of the enum value. Must not be an empty string.',
  ),
})

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValue =
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema.infer

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema = type({
  'allowedValues?': type(GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema).array(),
})

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumType =
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema.infer

export const GoogleCloudDatacatalogV1beta1FieldTypeSchema = type({
  'enumType?': GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema.describe(
    'Represents an enum type.',
  ),
  'primitiveType?': type(
    "'PRIMITIVE_TYPE_UNSPECIFIED' | 'DOUBLE' | 'STRING' | 'BOOL' | 'TIMESTAMP'",
  ).describe('Represents primitive types - string, bool etc.'),
})

export type GoogleCloudDatacatalogV1beta1FieldType =
  typeof GoogleCloudDatacatalogV1beta1FieldTypeSchema.infer

export const GoogleCloudDatacatalogV1beta1InlineSourceSchema = type({
  'taxonomies?': type(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema)
    .array()
    .describe('Required. Taxonomies to be imported.'),
}).describe('Inline source used for taxonomies import.')

export type GoogleCloudDatacatalogV1beta1InlineSource =
  typeof GoogleCloudDatacatalogV1beta1InlineSourceSchema.infer

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema = type({
  'inlineSource?': GoogleCloudDatacatalogV1beta1InlineSourceSchema.describe(
    'Inline source used for taxonomies to be imported.',
  ),
}).describe('Request message for ImportTaxonomies.')

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest =
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema.infer

export const GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema = type({
  'identity?': type('string').describe('P4SA Identity of the service.'),
  'name?': type(
    "'MANAGING_SYSTEM_UNSPECIFIED' | 'MANAGING_SYSTEM_DATAPLEX' | 'MANAGING_SYSTEM_OTHER'",
  ).describe('The Google Cloud service name.'),
}).describe('The source system of the Taxonomy.')

export type GoogleCloudDatacatalogV1beta1TaxonomyService =
  typeof GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema.infer

export const GoogleCloudDatacatalogV1beta1TaxonomySchema = type({
  'activatedPolicyTypes?': type("'POLICY_TYPE_UNSPECIFIED' | 'FINE_GRAINED_ACCESS_CONTROL'")
    .array()
    .describe(
      'Optional. A list of policy types that are activated for this taxonomy. If not set, defaults to an empty list.',
    ),
  'description?': type('string').describe(
    'Optional. Description of this taxonomy. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description.',
  ),
  'displayName?': type('string').describe(
    'Required. User defined name of this taxonomy. It must: contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8. The taxonomy display name must be unique within an organization.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of this taxonomy, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{id}".',
  ),
  'policyTagCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of policy tags contained in this taxonomy.',
  ),
  'service?': GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema.describe(
    "Output only. Identity of the service which owns the Taxonomy. This field is only populated when the taxonomy is created by a Google Cloud service. Currently only 'DATAPLEX' is supported.",
  ),
  'taxonomyTimestamps?': GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.describe(
    'Output only. Timestamps about this taxonomy. Only create_time and update_time are used.',
  ),
}).describe(
  'A taxonomy is a collection of policy tags that classify data along a common axis. For instance a data *sensitivity* taxonomy could contain policy tags denoting PII such as age, zipcode, and SSN. A data *origin* taxonomy could contain policy tags to distinguish user data, employee data, partner data, public data.',
)

export type GoogleCloudDatacatalogV1beta1Taxonomy =
  typeof GoogleCloudDatacatalogV1beta1TaxonomySchema.infer

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema = type({
  'taxonomies?': type(GoogleCloudDatacatalogV1beta1TaxonomySchema)
    .array()
    .describe('Taxonomies that were imported.'),
}).describe('Response message for ImportTaxonomies.')

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse =
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema = type({
  'entries?': type(GoogleCloudDatacatalogV1beta1EntrySchema).array().describe('Entry details.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
  ),
}).describe('Response message for ListEntries.')

export type GoogleCloudDatacatalogV1beta1ListEntriesResponse =
  typeof GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema = type({
  'entryGroups?': type(GoogleCloudDatacatalogV1beta1EntryGroupSchema)
    .array()
    .describe('EntryGroup details.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
  ),
}).describe('Response message for ListEntryGroups.')

export type GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse =
  typeof GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1PolicyTagSchema = type({
  'childPolicyTags?': type('string[]').describe(
    'Output only. Resource names of child policy tags of this policy tag.',
  ),
  'description?': type('string').describe(
    'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
  ),
  'displayName?': type('string').describe(
    'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of this policy tag, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{taxonomy_id}/policyTags/{id}".',
  ),
  'parentPolicyTag?': type('string').describe(
    'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
  ),
}).describe(
  'Denotes one policy tag in a taxonomy (e.g. ssn). Policy Tags can be defined in a hierarchy. For example, consider the following hierarchy: Geolocation -> (LatLong, City, ZipCode). PolicyTag "Geolocation" contains three child policy tags: "LatLong", "City", and "ZipCode".',
)

export type GoogleCloudDatacatalogV1beta1PolicyTag =
  typeof GoogleCloudDatacatalogV1beta1PolicyTagSchema.infer

export const GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'policyTags?': type(GoogleCloudDatacatalogV1beta1PolicyTagSchema)
    .array()
    .describe('The policy tags that are in the requested taxonomy.'),
}).describe('Response message for ListPolicyTags.')

export type GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse =
  typeof GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema = type({
  'displayName?': type('string').describe('The display name of the enum value.'),
}).describe('Holds an enum value.')

export type GoogleCloudDatacatalogV1beta1TagFieldEnumValue =
  typeof GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema.infer

export const GoogleCloudDatacatalogV1beta1TagFieldSchema = type({
  'boolValue?': type('boolean').describe('Holds the value for a tag field with boolean type.'),
  'displayName?': type('string').describe('Output only. The display name of this field.'),
  'doubleValue?': type('number').describe('Holds the value for a tag field with double type.'),
  'enumValue?': GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema.describe(
    'Holds the value for a tag field with enum type. This value must be one of the allowed values in the definition of this enum.',
  ),
  'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The order of this field with respect to other fields in this tag. It can be set in Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
  ),
  'stringValue?': type('string').describe('Holds the value for a tag field with string type.'),
  'timestampValue?': type('string').describe(
    'Holds the value for a tag field with timestamp type.',
  ),
}).describe('Contains the value and supporting information for a field within a Tag.')

export type GoogleCloudDatacatalogV1beta1TagField =
  typeof GoogleCloudDatacatalogV1beta1TagFieldSchema.infer

export const GoogleCloudDatacatalogV1beta1TagSchema = type({
  'column?': type('string').describe(
    'Resources like Entry can have schemas associated with them. This scope allows users to attach tags to an individual column based on that schema. For attaching a tag to a nested column, use `.` to separate the column names. Example: * `outer_column.inner_column`',
  ),
  'fields?': type({ '[string]': GoogleCloudDatacatalogV1beta1TagFieldSchema }).describe(
    "Required. This maps the ID of a tag field to the value of and additional information about that field. Valid field IDs are defined by the tag's template. A tag must have at least 1 field and at most 500 fields.",
  ),
  'name?': type('string').describe(
    'The resource name of the tag in URL format. Example: * projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}/tags/{tag_id} where `tag_id` is a system-generated identifier. Note that this Tag may not actually be stored in the location in this name.',
  ),
  'template?': type('string').describe(
    'Required. The resource name of the tag template that this tag uses. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} This field cannot be modified after creation.',
  ),
  'templateDisplayName?': type('string').describe(
    'Output only. The display name of the tag template.',
  ),
}).describe(
  'Tags are used to attach custom metadata to Data Catalog resources. Tags conform to the specifications within their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
)

export type GoogleCloudDatacatalogV1beta1Tag = typeof GoogleCloudDatacatalogV1beta1TagSchema.infer

export const GoogleCloudDatacatalogV1beta1ListTagsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
  ),
  'tags?': type(GoogleCloudDatacatalogV1beta1TagSchema).array().describe('Tag details.'),
}).describe('Response message for ListTags.')

export type GoogleCloudDatacatalogV1beta1ListTagsResponse =
  typeof GoogleCloudDatacatalogV1beta1ListTagsResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'taxonomies?': type(GoogleCloudDatacatalogV1beta1TaxonomySchema)
    .array()
    .describe('Taxonomies that the project contains.'),
}).describe('Response message for ListTaxonomies.')

export type GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse =
  typeof GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema = type({
  'newEnumValueDisplayName?': type('string').describe(
    'Required. The new display name of the enum value. For example, `my_new_enum_value`.',
  ),
}).describe('Request message for RenameTagTemplateFieldEnumValue.')

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequest =
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema.infer

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema = type({
  'newTagTemplateFieldId?': type('string').describe(
    'Required. The new ID of this tag template field. For example, `my_new_field`.',
  ),
}).describe('Request message for RenameTagTemplateField.')

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequest =
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema.infer

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema = type({
  'includeGcpPublicDatasets?': type('boolean').describe(
    'If `true`, include Google Cloud public datasets in the search results. Info on Google Cloud public datasets is available at https://cloud.google.com/public-datasets/. By default, Google Cloud public datasets are excluded.',
  ),
  'includeOrgIds?': type('string[]').describe(
    'The list of organization IDs to search within. To find your organization ID, follow instructions in https://cloud.google.com/resource-manager/docs/creating-managing-organization.',
  ),
  'includeProjectIds?': type('string[]').describe(
    'The list of project IDs to search within. To learn more about the distinction between project names/IDs/numbers, go to https://cloud.google.com/docs/overview/#projects.',
  ),
  'restrictedLocations?': type('string[]').describe(
    'Optional. The list of locations to search within. 1. If empty, search will be performed in all locations; 2. If any of the locations are NOT in the valid locations list, error will be returned; 3. Otherwise, search only the given locations for matching results. Typical usage is to leave this field empty. When a location is unreachable as returned in the `SearchCatalogResponse.unreachable` field, users can repeat the search request with this parameter set to get additional information on the error. Valid locations: * asia-east1 * asia-east2 * asia-northeast1 * asia-northeast2 * asia-northeast3 * asia-south1 * asia-southeast1 * australia-southeast1 * eu * europe-north1 * europe-west1 * europe-west2 * europe-west3 * europe-west4 * europe-west6 * global * northamerica-northeast1 * southamerica-east1 * us * us-central1 * us-east1 * us-east4 * us-west1 * us-west2',
  ),
}).describe('The criteria that select the subspace used for query matching.')

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequestScope =
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema.infer

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema = type({
  'orderBy?': type('string').describe(
    'Specifies the ordering of results, currently supported case-sensitive choices are: * `relevance`, only supports descending * `last_modified_timestamp [asc|desc]`, defaults to descending if not specified * `default` that can only be descending If not specified, defaults to `relevance` descending.',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of results in the search page. If <=0 then defaults to 10. Max limit for page_size is 1000. Throws an invalid argument for page_size > 1000.',
  ),
  'pageToken?': type('string').describe(
    'Optional. Pagination token returned in an earlier SearchCatalogResponse.next_page_token, which indicates that this is a continuation of a prior SearchCatalogRequest call, and that the system should return the next page of data. If empty, the first page is returned.',
  ),
  'query?': type('string').describe(
    'Optional. The query string in search query syntax. An empty query string will result in all data assets (in the specified scope) that the user has access to. Query strings can be simple as "x" or more qualified as: * name:x * column:x * description:y Note: Query tokens need to have a minimum of 3 characters for substring matching to work correctly. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
  ),
  'scope?': GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema.describe(
    'Required. The scope of this search request. A `scope` that has empty `include_org_ids`, `include_project_ids` AND false `include_gcp_public_datasets` is considered invalid. Data Catalog will return an error in such a case.',
  ),
}).describe('Request message for SearchCatalog.')

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequest =
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema.infer

export const GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema = type({
  'linkedResource?': type('string').describe(
    'The full name of the cloud resource the entry belongs to. See: https://cloud.google.com/apis/design/resource_names#full_resource_name. Example: * `//bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId`',
  ),
  'modifyTime?': type('string').describe(
    'Last-modified timestamp of the entry from the managing system.',
  ),
  'relativeResourceName?': type('string').describe(
    'The relative resource name of the resource in URL format. Examples: * `projects/{project_id}/locations/{location_id}/entryGroups/{entry_group_id}/entries/{entry_id}` * `projects/{project_id}/tagTemplates/{tag_template_id}`',
  ),
  'searchResultSubtype?': type('string').describe(
    'Sub-type of the search result. This is a dot-delimited description of the resource\'s full type, and is the same as the value callers would provide in the "type" search facet. Examples: `entry.table`, `entry.dataStream`, `tagTemplate`.',
  ),
  'searchResultType?': type(
    "'SEARCH_RESULT_TYPE_UNSPECIFIED' | 'ENTRY' | 'TAG_TEMPLATE' | 'ENTRY_GROUP'",
  ).describe(
    'Type of the search result. This field can be used to determine which Get method to call to fetch the full resource.',
  ),
}).describe(
  'A result that appears in the response of a search request. Each result captures details of one entry that matches the search.',
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogResult =
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema.infer

export const GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The token that can be used to retrieve the next page of results.',
  ),
  'results?': type(GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema)
    .array()
    .describe('Search results.'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The approximate total number of entries matched by the query.',
  ),
  'unreachable?': type('string[]').describe(
    'Unreachable locations. Search result does not include data from those locations. Users can get additional information on the error by repeating the search request with a more restrictive parameter -- setting the value for `SearchDataCatalogRequest.scope.restricted_locations`.',
  ),
}).describe('Response message for SearchCatalog.')

export type GoogleCloudDatacatalogV1beta1SearchCatalogResponse =
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema.infer

export const GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema = type({
  'description?': type('string').describe(
    'The description for this field. Defaults to an empty string.',
  ),
  'displayName?': type('string').describe(
    'The display name for this field. Defaults to an empty string.',
  ),
  'isRequired?': type('boolean').describe('Whether this is a required field. Defaults to false.'),
  'name?': type('string').describe(
    'Output only. The resource name of the tag template field in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template}/fields/{field} Note that this TagTemplateField may not actually be stored in the location in this name.',
  ),
  'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order of this field with respect to other fields in this tag template. A higher value indicates a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
  ),
  'type?': GoogleCloudDatacatalogV1beta1FieldTypeSchema.describe(
    'Required. The type of value this tag field can contain.',
  ),
}).describe('The template for an individual field within a tag template.')

export type GoogleCloudDatacatalogV1beta1TagTemplateField =
  typeof GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema.infer

export const GoogleCloudDatacatalogV1beta1TagTemplateSchema = type({
  'displayName?': type('string').describe(
    'The display name for this template. Defaults to an empty string.',
  ),
  'fields?': type({ '[string]': GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema }).describe(
    'Required. Map of tag template field IDs to the settings for the field. This map is an exhaustive list of the allowed fields. This map must contain at least one field and at most 500 fields. The keys to this map are tag template field IDs. Field IDs can contain letters (both uppercase and lowercase), numbers (0-9) and underscores (_). Field IDs must be at least 1 character long and at most 64 characters long. Field IDs must start with a letter or underscore.',
  ),
  'name?': type('string').describe(
    'The resource name of the tag template in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} Note that this TagTemplate and its child resources may not actually be stored in the location in this name.',
  ),
}).describe(
  'A tag template defines a tag, which can have one or more typed fields. The template is used to create and attach the tag to Google Cloud resources. [Tag template roles](https://cloud.google.com/iam/docs/understanding-roles#data-catalog-roles) provide permissions to create, edit, and use the template. See, for example, the [TagTemplate User](https://cloud.google.com/data-catalog/docs/how-to/template-user) role, which includes permission to use the tag template to tag resources.',
)

export type GoogleCloudDatacatalogV1beta1TagTemplate =
  typeof GoogleCloudDatacatalogV1beta1TagTemplateSchema.infer

export const PolicySchema = type({
  'bindings?': type(BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type Policy = typeof PolicySchema.infer

export const SetIamPolicyRequestSchema = type({
  'policy?': PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type SetIamPolicyRequest = typeof SetIamPolicyRequestSchema.infer

export const TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type TestIamPermissionsRequest = typeof TestIamPermissionsRequestSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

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

export const postV1beta1CatalogSearchHandler = defineHandler({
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
  json: { '~standard': GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema['~standard'] },
})

export const getV1beta1EntriesLookupHandler = defineHandler({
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
      'linkedResource?': 'string',
      'sqlResource?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatacatalogV1beta1EntrySchema['~standard'] },
})

export const getV1beta1NameHandler = defineHandler({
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
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatacatalogV1beta1PolicyTagSchema['~standard'] },
})

export const deleteV1beta1NameHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1beta1NameHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatacatalogV1beta1PolicyTagSchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1PolicyTagSchema['~standard'] },
})

export const postV1beta1NameRenameHandler = defineHandler({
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
  json: {
    '~standard':
      GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema['~standard'],
  },
  response: { '~standard': GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema['~standard'] },
})

export const getV1beta1ParentEntriesHandler = defineHandler({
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
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema['~standard'] },
})

export const postV1beta1ParentEntriesHandler = defineHandler({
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
      'entryId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatacatalogV1beta1EntrySchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1EntrySchema['~standard'] },
})

export const getV1beta1ParentEntryGroupsHandler = defineHandler({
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
  response: {
    '~standard': GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema['~standard'],
  },
})

export const postV1beta1ParentEntryGroupsHandler = defineHandler({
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
      'entryGroupId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatacatalogV1beta1EntryGroupSchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1EntryGroupSchema['~standard'] },
})

export const postV1beta1ParentFieldsHandler = defineHandler({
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
      'tagTemplateFieldId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema['~standard'] },
})

export const getV1beta1ParentPolicyTagsHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema['~standard'] },
})

export const postV1beta1ParentPolicyTagsHandler = defineHandler({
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
  json: { '~standard': GoogleCloudDatacatalogV1beta1PolicyTagSchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1PolicyTagSchema['~standard'] },
})

export const postV1beta1ParentTagTemplatesHandler = defineHandler({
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
      'tagTemplateId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudDatacatalogV1beta1TagTemplateSchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1TagTemplateSchema['~standard'] },
})

export const getV1beta1ParentTagsHandler = defineHandler({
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
  response: { '~standard': GoogleCloudDatacatalogV1beta1ListTagsResponseSchema['~standard'] },
})

export const postV1beta1ParentTagsHandler = defineHandler({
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
  json: { '~standard': GoogleCloudDatacatalogV1beta1TagSchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1TagSchema['~standard'] },
})

export const getV1beta1ParentTaxonomiesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema['~standard'] },
})

export const postV1beta1ParentTaxonomiesHandler = defineHandler({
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
  json: { '~standard': GoogleCloudDatacatalogV1beta1TaxonomySchema['~standard'] },
  response: { '~standard': GoogleCloudDatacatalogV1beta1TaxonomySchema['~standard'] },
})

export const getV1beta1ParentTaxonomiesExportHandler = defineHandler({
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
      'serializedTaxonomies?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'taxonomies?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema['~standard'],
  },
})

export const postV1beta1ParentTaxonomiesImportHandler = defineHandler({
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
  json: { '~standard': GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema['~standard'] },
  response: {
    '~standard': GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema['~standard'],
  },
})

export const postV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': GetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})
