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

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for `GetIamPolicy` method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema = Type.Object(
  {
    database: Type.Optional(Type.String({ description: 'Database name.' })),
    instanceId: Type.Optional(
      Type.String({
        description: 'Cloud SQL instance ID in the format of `project:location:instance`.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATABASE_TYPE_UNSPECIFIED'),
          Type.Literal('POSTGRES'),
          Type.Literal('MYSQL'),
        ],
        { description: 'Type of the Cloud SQL database.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpec',
    description: 'Specification for the BigQuery connection to a Cloud SQL instance.',
  },
)

export type GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpec = Static<
  typeof GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema = Type.Object(
  {
    cloudSql: Type.Optional(GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema),
    connectionType: Type.Optional(
      Type.Union([Type.Literal('CONNECTION_TYPE_UNSPECIFIED'), Type.Literal('CLOUD_SQL')], {
        description: 'The type of the BigQuery connection.',
      }),
    ),
    hasCredential: Type.Optional(
      Type.Boolean({
        description:
          'True if there are credentials attached to the BigQuery connection; false otherwise.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1BigQueryConnectionSpec',
    description: 'Specification for the BigQuery connection.',
  },
)

export type GoogleCloudDatacatalogV1BigQueryConnectionSpec = Static<
  typeof GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({
        description:
          'Output only. The Data Catalog resource name of the dataset entry the current table belongs to. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`.',
        readOnly: true,
      }),
    ),
    latestShardResource: Type.Optional(
      Type.String({
        description: 'Output only. BigQuery resource name of the latest shard.',
        readOnly: true,
      }),
    ),
    shardCount: Type.Optional(
      Type.String({ description: 'Output only. Total number of shards.', readOnly: true }),
    ),
    tablePrefix: Type.Optional(
      Type.String({
        description:
          'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`. For example, for the `MyTable20180101` shard, the `table_prefix` is `MyTable`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1BigQueryDateShardedSpec',
    description:
      'Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
  },
)

export type GoogleCloudDatacatalogV1BigQueryDateShardedSpec = Static<
  typeof GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema = Type.Object(
  {
    importedLibraries: Type.Optional(
      Type.Array(Type.String(), { description: 'Paths of the imported libraries.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1BigQueryRoutineSpec',
    description: 'Fields specific for BigQuery routines.',
  },
)

export type GoogleCloudDatacatalogV1BigQueryRoutineSpec = Static<
  typeof GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema
>

export const GoogleCloudDatacatalogV1TableSpecSchema = Type.Object(
  {
    groupedEntry: Type.Optional(
      Type.String({
        description:
          'Output only. If the table is date-sharded, that is, it matches the `[prefix]YYYYMMDD` name pattern, this field is the Data Catalog resource name of the date-sharded grouped entry. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`. Otherwise, `grouped_entry` is empty.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1TableSpec', description: 'Normal BigQuery table specification.' },
)

export type GoogleCloudDatacatalogV1TableSpec = Static<
  typeof GoogleCloudDatacatalogV1TableSpecSchema
>

export const GoogleCloudDatacatalogV1ViewSpecSchema = Type.Object(
  {
    viewQuery: Type.Optional(
      Type.String({
        description: 'Output only. The query that defines the table view.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1ViewSpec', description: 'Table view specification.' },
)

export type GoogleCloudDatacatalogV1ViewSpec = Static<typeof GoogleCloudDatacatalogV1ViewSpecSchema>

export const GoogleCloudDatacatalogV1BigQueryTableSpecSchema = Type.Object(
  {
    tableSourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TABLE_SOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('BIGQUERY_VIEW'),
          Type.Literal('BIGQUERY_TABLE'),
          Type.Literal('BIGQUERY_MATERIALIZED_VIEW'),
        ],
        { description: 'Output only. The table source type.', readOnly: true },
      ),
    ),
    tableSpec: Type.Optional(GoogleCloudDatacatalogV1TableSpecSchema),
    viewSpec: Type.Optional(GoogleCloudDatacatalogV1ViewSpecSchema),
  },
  { ref: 'GoogleCloudDatacatalogV1BigQueryTableSpec', description: 'Describes a BigQuery table.' },
)

export type GoogleCloudDatacatalogV1BigQueryTableSpec = Static<
  typeof GoogleCloudDatacatalogV1BigQueryTableSpecSchema
>

export const GoogleCloudDatacatalogV1ContactsPersonSchema = Type.Object(
  {
    designation: Type.Optional(
      Type.String({ description: 'Designation of the person, for example, Data Steward.' }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email of the person in the format of `john.doe@xyz`, ``, or `John Doe`.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1ContactsPerson', description: 'A contact person for the entry.' },
)

export type GoogleCloudDatacatalogV1ContactsPerson = Static<
  typeof GoogleCloudDatacatalogV1ContactsPersonSchema
>

export const GoogleCloudDatacatalogV1ContactsSchema = Type.Object(
  {
    people: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1ContactsPersonSchema, {
        description: 'The list of contact people for the entry.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1Contacts', description: 'Contact people for the entry.' },
)

export type GoogleCloudDatacatalogV1Contacts = Static<typeof GoogleCloudDatacatalogV1ContactsSchema>

export const GoogleCloudDatacatalogV1EntryOverviewSchema = Type.Object(
  {
    overview: Type.Optional(
      Type.String({
        description:
          'Entry overview with support for rich text. The overview must only contain Unicode characters, and should be formatted using HTML. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1EntryOverview',
    description: 'Entry overview fields for rich text descriptions of entries.',
  },
)

export type GoogleCloudDatacatalogV1EntryOverview = Static<
  typeof GoogleCloudDatacatalogV1EntryOverviewSchema
>

export const GoogleCloudDatacatalogV1BusinessContextSchema = Type.Object(
  {
    contacts: Type.Optional(GoogleCloudDatacatalogV1ContactsSchema),
    entryOverview: Type.Optional(GoogleCloudDatacatalogV1EntryOverviewSchema),
  },
  { ref: 'GoogleCloudDatacatalogV1BusinessContext', description: 'Business Context of the entry.' },
)

export type GoogleCloudDatacatalogV1BusinessContext = Static<
  typeof GoogleCloudDatacatalogV1BusinessContextSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema =
  Type.Object(
    {
      displayName: Type.Optional(Type.String({ description: 'Name of the cluster.' })),
      linkedResource: Type.Optional(
        Type.String({ description: 'A link back to the parent resource, in this case Instance.' }),
      ),
      location: Type.Optional(
        Type.String({ description: 'Location of the cluster, typically a Cloud zone.' }),
      ),
      type: Type.Optional(
        Type.String({
          description: 'Type of the resource. For a cluster this would be "CLUSTER".',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpec',
      description: 'Spec that applies to clusters of an Instance of Cloud Bigtable.',
    },
  )

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpec = Static<
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema = Type.Object(
  {
    cloudBigtableClusterSpecs: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema, {
        description: 'The list of clusters for the Instance.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1CloudBigtableInstanceSpec',
    description:
      'Specification that applies to Instance entries that are part of `CLOUD_BIGTABLE` system. (user_specified_type)',
  },
)

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpec = Static<
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema = Type.Object(
  {
    instanceDisplayName: Type.Optional(
      Type.String({
        description:
          'Display name of the Instance. This is user specified and different from the resource name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1CloudBigtableSystemSpec',
    description:
      'Specification that applies to all entries that are part of `CLOUD_BIGTABLE` system (user_specified_type)',
  },
)

export type GoogleCloudDatacatalogV1CloudBigtableSystemSpec = Static<
  typeof GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema
>

export const GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOOKER_COLUMN_TYPE_UNSPECIFIED'),
          Type.Literal('DIMENSION'),
          Type.Literal('DIMENSION_GROUP'),
          Type.Literal('FILTER'),
          Type.Literal('MEASURE'),
          Type.Literal('PARAMETER'),
        ],
        { description: 'Looker specific column type of this column.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpec',
    description: 'Column info specific to Looker System.',
  },
)

export type GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpec = Static<
  typeof GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema
>

export const GoogleCloudDatacatalogV1ColumnSchemaSchema = Type.Cyclic(
  {
    GoogleCloudDatacatalogV1ColumnSchemaSchema: Type.Object(
      {
        column: Type.Optional(
          Type.String({
            description:
              'Required. Name of the column. Must be a UTF-8 string without dots (.). The maximum size is 64 bytes.',
          }),
        ),
        defaultValue: Type.Optional(
          Type.String({ description: 'Optional. Default value for the column.' }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'Optional. Description of the column. Default value is an empty string. The description must be a UTF-8 string with the maximum size of 2000 bytes.',
          }),
        ),
        gcRule: Type.Optional(
          Type.String({
            description:
              'Optional. Garbage collection policy for the column or column family. Applies to systems like Cloud Bigtable.',
          }),
        ),
        highestIndexingType: Type.Optional(
          Type.Union(
            [
              Type.Literal('INDEXING_TYPE_UNSPECIFIED'),
              Type.Literal('INDEXING_TYPE_NONE'),
              Type.Literal('INDEXING_TYPE_NON_UNIQUE'),
              Type.Literal('INDEXING_TYPE_UNIQUE'),
              Type.Literal('INDEXING_TYPE_PRIMARY_KEY'),
            ],
            { description: 'Optional. Most important inclusion of this column.' },
          ),
        ),
        lookerColumnSpec: Type.Optional(GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema),
        mode: Type.Optional(
          Type.String({
            description:
              "Optional. A column's mode indicates whether values in this column are required, nullable, or repeated. Only `NULLABLE`, `REQUIRED`, and `REPEATED` values are supported. Default mode is `NULLABLE`.",
          }),
        ),
        ordinalPosition: Type.Optional(Type.Integer({ description: 'Optional. Ordinal position' })),
        subcolumns: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDatacatalogV1ColumnSchemaSchema'), {
            description:
              'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'Required. Type of the column. Must be a UTF-8 string with the maximum size of 128 bytes.',
          }),
        ),
      },
      { description: 'A column within a schema. Columns can be nested inside other columns.' },
    ),
  },
  'GoogleCloudDatacatalogV1ColumnSchemaSchema',
  { ref: 'GoogleCloudDatacatalogV1ColumnSchema' },
)

export type GoogleCloudDatacatalogV1ColumnSchema = Static<
  typeof GoogleCloudDatacatalogV1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1CommonUsageStatsSchema = Type.Object(
  { viewCount: Type.Optional(Type.String({ description: 'View count in source system.' })) },
  {
    ref: 'GoogleCloudDatacatalogV1CommonUsageStats',
    description: "Common statistics on the entry's usage. They can be set on any system.",
  },
)

export type GoogleCloudDatacatalogV1CommonUsageStats = Static<
  typeof GoogleCloudDatacatalogV1CommonUsageStatsSchema
>

export const GoogleCloudDatacatalogV1StoragePropertiesSchema = Type.Object(
  {
    filePattern: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Patterns to identify a set of files for this fileset. Examples of a valid `file_pattern`: * `gs://bucket_name/dir/*`: matches all files in the `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in the `bucket_name/dir` and all subdirectories recursively * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt`',
      }),
    ),
    fileType: Type.Optional(
      Type.String({ description: 'File type in MIME format, for example, `text/plain`.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1StorageProperties',
    description: 'Details the properties of the underlying storage.',
  },
)

export type GoogleCloudDatacatalogV1StorageProperties = Static<
  typeof GoogleCloudDatacatalogV1StoragePropertiesSchema
>

export const GoogleCloudDatacatalogV1DataSourceSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Full name of a resource as defined by the service. For example: `//bigquery.googleapis.com/projects/{PROJECT_ID}/locations/{LOCATION}/datasets/{DATASET_ID}/tables/{TABLE_ID}`',
      }),
    ),
    service: Type.Optional(
      Type.Union(
        [
          Type.Literal('SERVICE_UNSPECIFIED'),
          Type.Literal('CLOUD_STORAGE'),
          Type.Literal('BIGQUERY'),
        ],
        { description: 'Service that physically stores the data.' },
      ),
    ),
    sourceEntry: Type.Optional(
      Type.String({
        description: 'Output only. Data Catalog entry name, if applicable.',
        readOnly: true,
      }),
    ),
    storageProperties: Type.Optional(GoogleCloudDatacatalogV1StoragePropertiesSchema),
  },
  { ref: 'GoogleCloudDatacatalogV1DataSource', description: 'Physical location of an entry.' },
)

export type GoogleCloudDatacatalogV1DataSource = Static<
  typeof GoogleCloudDatacatalogV1DataSourceSchema
>

export const GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema = Type.Object(
  { bigqueryConnectionSpec: Type.Optional(GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema) },
  {
    ref: 'GoogleCloudDatacatalogV1DataSourceConnectionSpec',
    description:
      'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type. Only one of internal specs can be set at the time, and cannot be changed later.',
  },
)

export type GoogleCloudDatacatalogV1DataSourceConnectionSpec = Static<
  typeof GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema = Type.Object(
  {
    baseTable: Type.Optional(
      Type.String({ description: 'Name of a singular table this view reflects one to one.' }),
    ),
    sqlQuery: Type.Optional(Type.String({ description: 'SQL query used to generate this view.' })),
    viewType: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_TYPE_UNSPECIFIED'),
          Type.Literal('STANDARD_VIEW'),
          Type.Literal('MATERIALIZED_VIEW'),
        ],
        { description: 'Type of this view.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpec',
    description: 'Specification that applies to database view.',
  },
)

export type GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpec = Static<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'JSON source of the Avro schema.' })) },
  {
    ref: 'GoogleCloudDatacatalogV1PhysicalSchemaAvroSchema',
    description: 'Schema in Avro JSON format.',
  },
)

export type GoogleCloudDatacatalogV1PhysicalSchemaAvroSchema = Static<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatacatalogV1PhysicalSchemaCsvSchema',
    description: 'Marks a CSV-encoded data source.',
  },
)

export type GoogleCloudDatacatalogV1PhysicalSchemaCsvSchema = Static<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatacatalogV1PhysicalSchemaOrcSchema',
    description: 'Marks an ORC-encoded data source.',
  },
)

export type GoogleCloudDatacatalogV1PhysicalSchemaOrcSchema = Static<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudDatacatalogV1PhysicalSchemaParquetSchema',
    description: 'Marks a Parquet-encoded data source.',
  },
)

export type GoogleCloudDatacatalogV1PhysicalSchemaParquetSchema = Static<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'Protocol buffer source of the schema.' })) },
  {
    ref: 'GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchema',
    description: 'Schema in protocol buffer format.',
  },
)

export type GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchema = Static<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'Thrift IDL source of the schema.' })) },
  {
    ref: 'GoogleCloudDatacatalogV1PhysicalSchemaThriftSchema',
    description: 'Schema in Thrift format.',
  },
)

export type GoogleCloudDatacatalogV1PhysicalSchemaThriftSchema = Static<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaSchema = Type.Object(
  {
    avro: Type.Optional(GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema),
    csv: Type.Optional(GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema),
    orc: Type.Optional(GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema),
    parquet: Type.Optional(GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema),
    protobuf: Type.Optional(GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema),
    thrift: Type.Optional(GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogV1PhysicalSchema',
    description:
      'Native schema used by a resource represented as an entry. Used by query engines for deserializing and parsing source data.',
  },
)

export type GoogleCloudDatacatalogV1PhysicalSchema = Static<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaSchema
>

export const GoogleCloudDatacatalogV1DataplexSpecSchema = Type.Object(
  {
    asset: Type.Optional(
      Type.String({
        description:
          'Fully qualified resource name of an asset in Dataplex, to which the underlying data source (Cloud Storage bucket or BigQuery dataset) of the entity is attached.',
      }),
    ),
    compressionFormat: Type.Optional(
      Type.String({ description: 'Compression format of the data, e.g., zip, gzip etc.' }),
    ),
    dataFormat: Type.Optional(GoogleCloudDatacatalogV1PhysicalSchemaSchema),
    projectId: Type.Optional(
      Type.String({
        description:
          'Project ID of the underlying Cloud Storage or BigQuery data. Note that this may not be the same project as the correspondingly Dataplex lake / zone / asset.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1DataplexSpec', description: 'Common Dataplex fields.' },
)

export type GoogleCloudDatacatalogV1DataplexSpec = Static<
  typeof GoogleCloudDatacatalogV1DataplexSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexExternalTableSchema = Type.Object(
  {
    dataCatalogEntry: Type.Optional(
      Type.String({
        description: 'Name of the Data Catalog entry representing the external table.',
      }),
    ),
    fullyQualifiedName: Type.Optional(
      Type.String({ description: 'Fully qualified name (FQN) of the external table.' }),
    ),
    googleCloudResource: Type.Optional(
      Type.String({ description: 'Google Cloud resource name of the external table.' }),
    ),
    system: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATED_SYSTEM_UNSPECIFIED'),
          Type.Literal('BIGQUERY'),
          Type.Literal('CLOUD_PUBSUB'),
          Type.Literal('DATAPROC_METASTORE'),
          Type.Literal('DATAPLEX'),
          Type.Literal('CLOUD_SPANNER'),
          Type.Literal('CLOUD_BIGTABLE'),
          Type.Literal('CLOUD_SQL'),
          Type.Literal('LOOKER'),
        ],
        { description: 'Service in which the external table is registered.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1DataplexExternalTable',
    description:
      'External table registered by Dataplex. Dataplex publishes data discovered from an asset into multiple other systems (BigQuery, DPMS) in form of tables. We call them "external tables". External tables are also synced into the Data Catalog. This message contains pointers to those external tables (fully qualified name, resource name et cetera) within the Data Catalog.',
  },
)

export type GoogleCloudDatacatalogV1DataplexExternalTable = Static<
  typeof GoogleCloudDatacatalogV1DataplexExternalTableSchema
>

export const GoogleCloudDatacatalogV1DataplexTableSpecSchema = Type.Object(
  {
    dataplexSpec: Type.Optional(GoogleCloudDatacatalogV1DataplexSpecSchema),
    externalTables: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1DataplexExternalTableSchema, {
        description:
          'List of external tables registered by Dataplex in other systems based on the same underlying data. External tables allow to query this data in those systems.',
      }),
    ),
    userManaged: Type.Optional(
      Type.Boolean({ description: 'Indicates if the table schema is managed by the user or not.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1DataplexTableSpec',
    description: 'Entry specification for a Dataplex table.',
  },
)

export type GoogleCloudDatacatalogV1DataplexTableSpec = Static<
  typeof GoogleCloudDatacatalogV1DataplexTableSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecSchema = Type.Object(
  {
    databaseViewSpec: Type.Optional(
      GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema,
    ),
    dataplexTable: Type.Optional(GoogleCloudDatacatalogV1DataplexTableSpecSchema),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TABLE_TYPE_UNSPECIFIED'), Type.Literal('NATIVE'), Type.Literal('EXTERNAL')],
        { description: 'Type of this table.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1DatabaseTableSpec',
    description:
      'Specification that applies to a table resource. Valid only for entries with the `TABLE` type.',
  },
)

export type GoogleCloudDatacatalogV1DatabaseTableSpec = Static<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexFilesetSpecSchema = Type.Object(
  { dataplexSpec: Type.Optional(GoogleCloudDatacatalogV1DataplexSpecSchema) },
  {
    ref: 'GoogleCloudDatacatalogV1DataplexFilesetSpec',
    description: 'Entry specyfication for a Dataplex fileset.',
  },
)

export type GoogleCloudDatacatalogV1DataplexFilesetSpec = Static<
  typeof GoogleCloudDatacatalogV1DataplexFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1TagFieldEnumValueSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the enum value.' })),
  },
  { ref: 'GoogleCloudDatacatalogV1TagFieldEnumValue', description: 'An enum value.' },
)

export type GoogleCloudDatacatalogV1TagFieldEnumValue = Static<
  typeof GoogleCloudDatacatalogV1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1TagFieldSchema = Type.Object(
  {
    boolValue: Type.Optional(
      Type.Boolean({ description: 'The value of a tag field with a boolean type.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Output only. The display name of this field.', readOnly: true }),
    ),
    doubleValue: Type.Optional(
      Type.Number({ description: 'The value of a tag field with a double type.' }),
    ),
    enumValue: Type.Optional(GoogleCloudDatacatalogV1TagFieldEnumValueSchema),
    order: Type.Optional(
      Type.Integer({
        description:
          "Output only. The order of this field with respect to other fields in this tag. Can be set by Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag don't have to be sequential.",
        readOnly: true,
      }),
    ),
    richtextValue: Type.Optional(
      Type.String({
        description:
          'The value of a tag field with a rich text type. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
      }),
    ),
    stringValue: Type.Optional(
      Type.String({
        description:
          'The value of a tag field with a string type. The maximum length is 2000 UTF-8 characters.',
      }),
    ),
    timestampValue: Type.Optional(
      Type.String({ description: 'The value of a tag field with a timestamp type.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1TagField',
    description: 'Contains the value and additional information on a field within a Tag.',
  },
)

export type GoogleCloudDatacatalogV1TagField = Static<typeof GoogleCloudDatacatalogV1TagFieldSchema>

export const GoogleCloudDatacatalogV1TagSchema = Type.Object(
  {
    column: Type.Optional(
      Type.String({
        description:
          'Resources like entry can have schemas associated with them. This scope allows you to attach tags to an individual column based on that schema. To attach a tag to a nested column, separate column names with a dot (`.`). Example: `column.nested_column`.',
      }),
    ),
    fields: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDatacatalogV1TagFieldSchema, {
        description:
          'Required. Maps the ID of a tag field to its value and additional information about that field. Tag template defines valid field IDs. A tag must have at least 1 field and at most 500 fields.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the tag in URL format where tag ID is a system-generated identifier. Note: The tag itself might not be stored in the location specified in its name.',
      }),
    ),
    template: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the tag template this tag uses. Example: `projects/{PROJECT_ID}/locations/{LOCATION}/tagTemplates/{TAG_TEMPLATE_ID}` This field cannot be modified after creation.',
      }),
    ),
    templateDisplayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the tag template.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1Tag',
    description:
      'Tags contain custom metadata and are attached to Data Catalog resources. Tags conform with the specification of their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
  },
)

export type GoogleCloudDatacatalogV1Tag = Static<typeof GoogleCloudDatacatalogV1TagSchema>

export const GoogleCloudDatacatalogV1FilesetSpecSchema = Type.Object(
  { dataplexFileset: Type.Optional(GoogleCloudDatacatalogV1DataplexFilesetSpecSchema) },
  {
    ref: 'GoogleCloudDatacatalogV1FilesetSpec',
    description:
      "Specification that applies to a fileset. Valid only for entries with the 'FILESET' type.",
  },
)

export type GoogleCloudDatacatalogV1FilesetSpec = Static<
  typeof GoogleCloudDatacatalogV1FilesetSpecSchema
>

export const GoogleCloudDatacatalogV1SystemTimestampsSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Creation timestamp of the resource within the given system.' }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Expiration timestamp of the resource within the given system. Currently only applicable to BigQuery resources.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of the last modification of the resource or its metadata within a given system. Note: Depending on the source system, not every modification updates this timestamp. For example, BigQuery timestamps every metadata modification but not data or permission changes.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1SystemTimestamps',
    description: 'Timestamps associated with this resource in a particular system.',
  },
)

export type GoogleCloudDatacatalogV1SystemTimestamps = Static<
  typeof GoogleCloudDatacatalogV1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1GcsFileSpecSchema = Type.Object(
  {
    filePath: Type.Optional(
      Type.String({
        description: 'Required. Full file path. Example: `gs://bucket_name/a/b.txt`.',
      }),
    ),
    gcsTimestamps: Type.Optional(GoogleCloudDatacatalogV1SystemTimestampsSchema),
    sizeBytes: Type.Optional(
      Type.String({ description: 'Output only. File size in bytes.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1GcsFileSpec',
    description: 'Specification of a single file in Cloud Storage.',
  },
)

export type GoogleCloudDatacatalogV1GcsFileSpec = Static<
  typeof GoogleCloudDatacatalogV1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1GcsFilesetSpecSchema = Type.Object(
  {
    filePatterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Patterns to identify a set of files in Google Cloud Storage. For more information, see [Wildcard Names] (https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames). Note: Currently, bucket wildcards are not supported. Examples of valid `file_patterns`: * `gs://bucket_name/dir/*`: matches all files in `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` and all subdirectories * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to match complex sets of files, for example: `gs://bucket_name/[a-m]??.j*g`',
      }),
    ),
    sampleGcsFileSpecs: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1GcsFileSpecSchema, {
        description:
          'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1GcsFilesetSpec',
    description: 'Describes a Cloud Storage fileset entry.',
  },
)

export type GoogleCloudDatacatalogV1GcsFilesetSpec = Static<
  typeof GoogleCloudDatacatalogV1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1LookerSystemSpecSchema = Type.Object(
  {
    parentInstanceDisplayName: Type.Optional(
      Type.String({
        description: 'Name of the parent Looker Instance. Empty if it does not exist.',
      }),
    ),
    parentInstanceId: Type.Optional(
      Type.String({
        description:
          'ID of the parent Looker Instance. Empty if it does not exist. Example value: `someinstance.looker.com`',
      }),
    ),
    parentModelDisplayName: Type.Optional(
      Type.String({ description: 'Name of the parent Model. Empty if it does not exist.' }),
    ),
    parentModelId: Type.Optional(
      Type.String({ description: 'ID of the parent Model. Empty if it does not exist.' }),
    ),
    parentViewDisplayName: Type.Optional(
      Type.String({ description: 'Name of the parent View. Empty if it does not exist.' }),
    ),
    parentViewId: Type.Optional(
      Type.String({ description: 'ID of the parent View. Empty if it does not exist.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1LookerSystemSpec',
    description:
      'Specification that applies to entries that are part `LOOKER` system (user_specified_type)',
  },
)

export type GoogleCloudDatacatalogV1LookerSystemSpec = Static<
  typeof GoogleCloudDatacatalogV1LookerSystemSpecSchema
>

export const GoogleCloudDatacatalogV1PersonalDetailsSchema = Type.Object(
  {
    starTime: Type.Optional(
      Type.String({ description: 'Set if the entry is starred; unset otherwise.' }),
    ),
    starred: Type.Optional(
      Type.Boolean({ description: 'True if the entry is starred by the user; false otherwise.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1PersonalDetails',
    description: 'Entry metadata relevant only to the user and private to them.',
  },
)

export type GoogleCloudDatacatalogV1PersonalDetails = Static<
  typeof GoogleCloudDatacatalogV1PersonalDetailsSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecArgumentSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODE_UNSPECIFIED'),
          Type.Literal('IN'),
          Type.Literal('OUT'),
          Type.Literal('INOUT'),
        ],
        { description: 'Specifies whether the argument is input or output.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the argument. A return argument of a function might not have a name.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of the argument. The exact value depends on the source system and the language.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1RoutineSpecArgument',
    description: 'Input or output argument of a function or stored procedure.',
  },
)

export type GoogleCloudDatacatalogV1RoutineSpecArgument = Static<
  typeof GoogleCloudDatacatalogV1RoutineSpecArgumentSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecSchema = Type.Object(
  {
    bigqueryRoutineSpec: Type.Optional(GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema),
    definitionBody: Type.Optional(Type.String({ description: 'The body of the routine.' })),
    language: Type.Optional(
      Type.String({
        description:
          'The language the routine is written in. The exact value depends on the source system. For BigQuery routines, possible values are: * `SQL` * `JAVASCRIPT`',
      }),
    ),
    returnType: Type.Optional(
      Type.String({
        description:
          'Return type of the argument. The exact value depends on the source system and the language.',
      }),
    ),
    routineArguments: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1RoutineSpecArgumentSchema, {
        description: 'Arguments of the routine.',
      }),
    ),
    routineType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROUTINE_TYPE_UNSPECIFIED'),
          Type.Literal('SCALAR_FUNCTION'),
          Type.Literal('PROCEDURE'),
        ],
        { description: 'The type of the routine.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1RoutineSpec',
    description:
      'Specification that applies to a routine. Valid only for entries with the `ROUTINE` type.',
  },
)

export type GoogleCloudDatacatalogV1RoutineSpec = Static<
  typeof GoogleCloudDatacatalogV1RoutineSpecSchema
>

export const GoogleCloudDatacatalogV1SchemaSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1ColumnSchemaSchema, {
        description:
          'The unified GoogleSQL-like schema of columns. The overall maximum number of columns and nested columns is 10,000. The maximum nested depth is 15 levels.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1Schema',
    description: 'Represents a schema, for example, a BigQuery, GoogleSQL, or Avro schema.',
  },
)

export type GoogleCloudDatacatalogV1Schema = Static<typeof GoogleCloudDatacatalogV1SchemaSchema>

export const GoogleCloudDatacatalogV1ServiceSpecSchema = Type.Object(
  {
    cloudBigtableInstanceSpec: Type.Optional(
      GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema,
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1ServiceSpec',
    description:
      'Specification that applies to a Service resource. Valid only for entries with the `SERVICE` type.',
  },
)

export type GoogleCloudDatacatalogV1ServiceSpec = Static<
  typeof GoogleCloudDatacatalogV1ServiceSpecSchema
>

export const GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema = Type.Object(
  {
    databaseVersion: Type.Optional(Type.String({ description: 'Version of the database engine.' })),
    instanceHost: Type.Optional(
      Type.String({
        description:
          'Host of the SQL database enum InstanceHost { UNDEFINED = 0; SELF_HOSTED = 1; CLOUD_SQL = 2; AMAZON_RDS = 3; AZURE_SQL = 4; } Host of the enclousing database instance.',
      }),
    ),
    sqlEngine: Type.Optional(
      Type.String({
        description:
          'SQL Database Engine. enum SqlEngine { UNDEFINED = 0; MY_SQL = 1; POSTGRE_SQL = 2; SQL_SERVER = 3; } Engine of the enclosing database instance.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1SqlDatabaseSystemSpec',
    description:
      'Specification that applies to entries that are part `SQL_DATABASE` system (user_specified_type)',
  },
)

export type GoogleCloudDatacatalogV1SqlDatabaseSystemSpec = Static<
  typeof GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema
>

export const GoogleCloudDatacatalogV1UsageStatsSchema = Type.Object(
  {
    totalCancellations: Type.Optional(
      Type.Number({ description: 'The number of cancelled attempts to use the underlying entry.' }),
    ),
    totalCompletions: Type.Optional(
      Type.Number({ description: 'The number of successful uses of the underlying entry.' }),
    ),
    totalExecutionTimeForCompletionsMillis: Type.Optional(
      Type.Number({ description: 'Total time spent only on successful uses, in milliseconds.' }),
    ),
    totalFailures: Type.Optional(
      Type.Number({ description: 'The number of failed attempts to use the underlying entry.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1UsageStats',
    description:
      "Detailed statistics on the entry's usage. Usage statistics have the following limitations: - Only BigQuery tables have them. - They only include BigQuery query jobs. - They might be underestimated because wildcard table references are not yet counted. For more information, see [Querying multiple tables using a wildcard table] (https://cloud.google.com/bigquery/docs/querying-wildcard-tables)",
  },
)

export type GoogleCloudDatacatalogV1UsageStats = Static<
  typeof GoogleCloudDatacatalogV1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1UsageSignalSchema = Type.Object(
  {
    commonUsageWithinTimeRange: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDatacatalogV1CommonUsageStatsSchema, {
        description:
          'Common usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D", "Lifetime"}`.',
      }),
    ),
    favoriteCount: Type.Optional(
      Type.String({ description: 'Favorite count in the source system.' }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The end timestamp of the duration of usage statistics.' }),
    ),
    usageWithinTimeRange: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDatacatalogV1UsageStatsSchema, {
        description:
          'Output only. BigQuery usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D"}`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1UsageSignal',
    description:
      'The set of all usage signals that Data Catalog stores. Note: Usually, these signals are updated daily. In rare cases, an update may fail but will be performed again on the next day.',
  },
)

export type GoogleCloudDatacatalogV1UsageSignal = Static<
  typeof GoogleCloudDatacatalogV1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1EntrySchema = Type.Object(
  {
    bigqueryDateShardedSpec: Type.Optional(GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema),
    bigqueryTableSpec: Type.Optional(GoogleCloudDatacatalogV1BigQueryTableSpecSchema),
    businessContext: Type.Optional(GoogleCloudDatacatalogV1BusinessContextSchema),
    cloudBigtableSystemSpec: Type.Optional(GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema),
    dataSource: Type.Optional(GoogleCloudDatacatalogV1DataSourceSchema),
    dataSourceConnectionSpec: Type.Optional(GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema),
    databaseTableSpec: Type.Optional(GoogleCloudDatacatalogV1DatabaseTableSpecSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Entry description that can consist of several sentences or paragraphs that describe entry contents. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). The maximum size is 2000 bytes when encoded in UTF-8. Default value is an empty string.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Display name of an entry. The maximum size is 500 bytes when encoded in UTF-8. Default value is an empty string.',
      }),
    ),
    filesetSpec: Type.Optional(GoogleCloudDatacatalogV1FilesetSpecSchema),
    fullyQualifiedName: Type.Optional(
      Type.String({
        description:
          '[Fully Qualified Name (FQN)](https://cloud.google.com//data-catalog/docs/fully-qualified-names) of the resource. Set automatically for entries representing resources from synced systems. Settable only during creation, and read-only later. Can be used for search and lookup of the entries. ',
      }),
    ),
    gcsFilesetSpec: Type.Optional(GoogleCloudDatacatalogV1GcsFilesetSpecSchema),
    integratedSystem: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATED_SYSTEM_UNSPECIFIED'),
          Type.Literal('BIGQUERY'),
          Type.Literal('CLOUD_PUBSUB'),
          Type.Literal('DATAPROC_METASTORE'),
          Type.Literal('DATAPLEX'),
          Type.Literal('CLOUD_SPANNER'),
          Type.Literal('CLOUD_BIGTABLE'),
          Type.Literal('CLOUD_SQL'),
          Type.Literal('LOOKER'),
        ],
        {
          description:
            "Output only. Indicates the entry's source system that Data Catalog integrates with, such as BigQuery, Pub/Sub, or Dataproc Metastore.",
          readOnly: true,
        },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cloud labels attached to the entry. In Data Catalog, you can create and modify labels attached only to custom entries. Synced entries have unmodifiable labels that come from the source system.',
      }),
    ),
    linkedResource: Type.Optional(
      Type.String({
        description:
          'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [Full Resource Name] (https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: `//bigquery.googleapis.com/projects/{PROJECT_ID}/datasets/{DATASET_ID}/tables/{TABLE_ID}` Output only when the entry is one of the types in the `EntryType` enum. For entries with a `user_specified_type`, this field is optional and defaults to an empty string. The resource string must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), periods (.), colons (:), slashes (/), dashes (-), and hashes (#). The maximum size is 200 bytes when encoded in UTF-8.',
      }),
    ),
    lookerSystemSpec: Type.Optional(GoogleCloudDatacatalogV1LookerSystemSpecSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of an entry in URL format. Note: The entry itself and its child resources might not be stored in the location specified in its name.',
        readOnly: true,
      }),
    ),
    personalDetails: Type.Optional(GoogleCloudDatacatalogV1PersonalDetailsSchema),
    routineSpec: Type.Optional(GoogleCloudDatacatalogV1RoutineSpecSchema),
    schema: Type.Optional(GoogleCloudDatacatalogV1SchemaSchema),
    serviceSpec: Type.Optional(GoogleCloudDatacatalogV1ServiceSpecSchema),
    sourceSystemTimestamps: Type.Optional(GoogleCloudDatacatalogV1SystemTimestampsSchema),
    sqlDatabaseSystemSpec: Type.Optional(GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTRY_TYPE_UNSPECIFIED'),
          Type.Literal('TABLE'),
          Type.Literal('MODEL'),
          Type.Literal('DATA_STREAM'),
          Type.Literal('FILESET'),
          Type.Literal('CLUSTER'),
          Type.Literal('DATABASE'),
          Type.Literal('DATA_SOURCE_CONNECTION'),
          Type.Literal('ROUTINE'),
          Type.Literal('LAKE'),
          Type.Literal('ZONE'),
          Type.Literal('SERVICE'),
          Type.Literal('DATABASE_SCHEMA'),
          Type.Literal('DASHBOARD'),
          Type.Literal('EXPLORE'),
          Type.Literal('LOOK'),
        ],
        {
          description:
            'The type of the entry. Only used for entries with types listed in the `EntryType` enum. Currently, only `FILESET` enum value is allowed. All other entries created in Data Catalog must use the `user_specified_type`.',
        },
      ),
    ),
    usageSignal: Type.Optional(GoogleCloudDatacatalogV1UsageSignalSchema),
    userSpecifiedSystem: Type.Optional(
      Type.String({
        description:
          "Indicates the entry's source system that Data Catalog doesn't automatically integrate with. The `user_specified_system` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
      }),
    ),
    userSpecifiedType: Type.Optional(
      Type.String({
        description:
          "Custom entry type that doesn't match any of the values allowed for input and listed in the `EntryType` enum. When creating an entry, first check the type values in the enum. If there are no appropriate types for the new entry, provide a custom value, for example, `my_special_type`. The `user_specified_type` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1Entry',
    description:
      'Entry metadata. A Data Catalog entry represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic) or outside of it. You can use the `linked_resource` field in the entry resource to refer to the original resource ID of the source system. An entry resource contains resource details, for example, its schema. Additionally, you can attach flexible metadata to an entry in the form of a Tag.',
  },
)

export type GoogleCloudDatacatalogV1Entry = Static<typeof GoogleCloudDatacatalogV1EntrySchema>

export const GoogleCloudDatacatalogV1TaggedEntrySchema = Type.Object(
  {
    absentTags: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1TagSchema, {
        description:
          'Optional. Tags that should be deleted from the Data Catalog. Caller should populate template name and column only.',
      }),
    ),
    presentTags: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1TagSchema, {
        description:
          'Optional. Tags that should be ingested into the Data Catalog. Caller should populate template name, column and fields.',
      }),
    ),
    v1Entry: Type.Optional(GoogleCloudDatacatalogV1EntrySchema),
  },
  {
    ref: 'GoogleCloudDatacatalogV1TaggedEntry',
    description:
      'Wrapper containing Entry and information about Tags that should and should not be attached to it.',
  },
)

export type GoogleCloudDatacatalogV1TaggedEntry = Static<
  typeof GoogleCloudDatacatalogV1TaggedEntrySchema
>

export const GoogleCloudDatacatalogV1DumpItemSchema = Type.Object(
  { taggedEntry: Type.Optional(GoogleCloudDatacatalogV1TaggedEntrySchema) },
  {
    ref: 'GoogleCloudDatacatalogV1DumpItem',
    description: 'Wrapper for any item that can be contained in the dump.',
  },
)

export type GoogleCloudDatacatalogV1DumpItem = Static<typeof GoogleCloudDatacatalogV1DumpItemSchema>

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

export const GoogleCloudDatacatalogV1ImportEntriesMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(StatusSchema, {
        description:
          'Partial errors that are encountered during the ImportEntries operation. There is no guarantee that all the encountered errors are reported. However, if no errors are reported, it means that no errors were encountered.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPORT_STATE_UNSPECIFIED'),
          Type.Literal('IMPORT_QUEUED'),
          Type.Literal('IMPORT_IN_PROGRESS'),
          Type.Literal('IMPORT_DONE'),
          Type.Literal('IMPORT_OBSOLETE'),
        ],
        { description: 'State of the import operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1ImportEntriesMetadata',
    description: 'Metadata message for long-running operation returned by the ImportEntries.',
  },
)

export type GoogleCloudDatacatalogV1ImportEntriesMetadata = Static<
  typeof GoogleCloudDatacatalogV1ImportEntriesMetadataSchema
>

export const GoogleCloudDatacatalogV1ImportEntriesResponseSchema = Type.Object(
  {
    deletedEntriesCount: Type.Optional(
      Type.String({ description: 'Number of entries deleted as a result of import operation.' }),
    ),
    upsertedEntriesCount: Type.Optional(
      Type.String({
        description:
          'Cumulative number of entries created and entries updated as a result of import operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1ImportEntriesResponse',
    description: 'Response message for long-running operation returned by the ImportEntries.',
  },
)

export type GoogleCloudDatacatalogV1ImportEntriesResponse = Static<
  typeof GoogleCloudDatacatalogV1ImportEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Record(Type.String(), StatusSchema, {
        description:
          'Maps the name of each tagged column (or empty string for a sole entry) to tagging operation status.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECONCILIATION_STATE_UNSPECIFIED'),
          Type.Literal('RECONCILIATION_QUEUED'),
          Type.Literal('RECONCILIATION_IN_PROGRESS'),
          Type.Literal('RECONCILIATION_DONE'),
        ],
        { description: 'State of the reconciliation operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1ReconcileTagsMetadata',
    description: 'Long-running operation metadata message returned by the ReconcileTags.',
  },
)

export type GoogleCloudDatacatalogV1ReconcileTagsMetadata = Static<
  typeof GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsResponseSchema = Type.Object(
  {
    createdTagsCount: Type.Optional(
      Type.String({ description: 'Number of tags created in the request.' }),
    ),
    deletedTagsCount: Type.Optional(
      Type.String({ description: 'Number of tags deleted in the request.' }),
    ),
    updatedTagsCount: Type.Optional(
      Type.String({ description: 'Number of tags updated in the request.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1ReconcileTagsResponse',
    description: 'Long-running operation response message returned by ReconcileTags.',
  },
)

export type GoogleCloudDatacatalogV1ReconcileTagsResponse = Static<
  typeof GoogleCloudDatacatalogV1ReconcileTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.String({
        description:
          'Output only. The Data Catalog resource name of the dataset entry the current table belongs to, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`.',
        readOnly: true,
      }),
    ),
    shardCount: Type.Optional(
      Type.String({ description: 'Output only. Total number of shards.', readOnly: true }),
    ),
    tablePrefix: Type.Optional(
      Type.String({
        description:
          'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`, for example, for shard `MyTable20180101`, the `table_prefix` is `MyTable`.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpec',
    description:
      'Spec for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding',
  },
)

export type GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpec = Static<
  typeof GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1beta1TableSpecSchema = Type.Object(
  {
    groupedEntry: Type.Optional(
      Type.String({
        description:
          'Output only. If the table is a dated shard, i.e., with name pattern `[prefix]YYYYMMDD`, `grouped_entry` is the Data Catalog resource name of the date sharded grouped entry, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`. Otherwise, `grouped_entry` is empty.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1beta1TableSpec', description: 'Normal BigQuery table spec.' },
)

export type GoogleCloudDatacatalogV1beta1TableSpec = Static<
  typeof GoogleCloudDatacatalogV1beta1TableSpecSchema
>

export const GoogleCloudDatacatalogV1beta1ViewSpecSchema = Type.Object(
  {
    viewQuery: Type.Optional(
      Type.String({
        description: 'Output only. The query that defines the table view.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1beta1ViewSpec', description: 'Table view specification.' },
)

export type GoogleCloudDatacatalogV1beta1ViewSpec = Static<
  typeof GoogleCloudDatacatalogV1beta1ViewSpecSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema = Type.Object(
  {
    tableSourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TABLE_SOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('BIGQUERY_VIEW'),
          Type.Literal('BIGQUERY_TABLE'),
          Type.Literal('BIGQUERY_MATERIALIZED_VIEW'),
        ],
        { description: 'Output only. The table source type.', readOnly: true },
      ),
    ),
    tableSpec: Type.Optional(GoogleCloudDatacatalogV1beta1TableSpecSchema),
    viewSpec: Type.Optional(GoogleCloudDatacatalogV1beta1ViewSpecSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1BigQueryTableSpec',
    description: 'Describes a BigQuery table.',
  },
)

export type GoogleCloudDatacatalogV1beta1BigQueryTableSpec = Static<
  typeof GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema
>

export const GoogleCloudDatacatalogV1beta1ColumnSchemaSchema = Type.Cyclic(
  {
    GoogleCloudDatacatalogV1beta1ColumnSchemaSchema: Type.Object(
      {
        column: Type.Optional(Type.String({ description: 'Required. Name of the column.' })),
        description: Type.Optional(
          Type.String({
            description: 'Optional. Description of the column. Default value is an empty string.',
          }),
        ),
        mode: Type.Optional(
          Type.String({
            description:
              "Optional. A column's mode indicates whether the values in this column are required, nullable, etc. Only `NULLABLE`, `REQUIRED` and `REPEATED` are supported. Default mode is `NULLABLE`.",
          }),
        ),
        subcolumns: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDatacatalogV1beta1ColumnSchemaSchema'), {
            description:
              'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
          }),
        ),
        type: Type.Optional(Type.String({ description: 'Required. Type of the column.' })),
      },
      {
        description:
          'Representation of a column within a schema. Columns could be nested inside other columns.',
      },
    ),
  },
  'GoogleCloudDatacatalogV1beta1ColumnSchemaSchema',
  { ref: 'GoogleCloudDatacatalogV1beta1ColumnSchema' },
)

export type GoogleCloudDatacatalogV1beta1ColumnSchema = Static<
  typeof GoogleCloudDatacatalogV1beta1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1beta1SystemTimestampsSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The creation time of the resource within the given system.' }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. The expiration time of the resource within the given system. Currently only apllicable to BigQuery resources.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'The last-modified time of the resource within the given system.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1SystemTimestamps',
    description: 'Timestamps about this resource according to a particular system.',
  },
)

export type GoogleCloudDatacatalogV1beta1SystemTimestamps = Static<
  typeof GoogleCloudDatacatalogV1beta1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFileSpecSchema = Type.Object(
  {
    filePath: Type.Optional(
      Type.String({
        description: 'Required. The full file path. Example: `gs://bucket_name/a/b.txt`.',
      }),
    ),
    gcsTimestamps: Type.Optional(GoogleCloudDatacatalogV1beta1SystemTimestampsSchema),
    sizeBytes: Type.Optional(
      Type.String({ description: 'Output only. The size of the file, in bytes.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1GcsFileSpec',
    description: 'Specifications of a single file in Cloud Storage.',
  },
)

export type GoogleCloudDatacatalogV1beta1GcsFileSpec = Static<
  typeof GoogleCloudDatacatalogV1beta1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema = Type.Object(
  {
    filePatterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Patterns to identify a set of files in Google Cloud Storage. See [Cloud Storage documentation](https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames) for more information. Note that bucket wildcards are currently not supported. Examples of valid file_patterns: * `gs://bucket_name/dir/*`: matches all files within `bucket_name/dir` directory. * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` spanning all subdirectories. * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to provide more powerful matches, for example: * `gs://bucket_name/[a-m]??.j*g`',
      }),
    ),
    sampleGcsFileSpecs: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1GcsFileSpecSchema, {
        description:
          'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1GcsFilesetSpec',
    description: 'Describes a Cloud Storage fileset entry.',
  },
)

export type GoogleCloudDatacatalogV1beta1GcsFilesetSpec = Static<
  typeof GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1beta1SchemaSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1ColumnSchemaSchema, {
        description:
          'Required. Schema of columns. A maximum of 10,000 columns and sub-columns can be specified.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1Schema',
    description: 'Represents a schema (e.g. BigQuery, GoogleSQL, Avro schema).',
  },
)

export type GoogleCloudDatacatalogV1beta1Schema = Static<
  typeof GoogleCloudDatacatalogV1beta1SchemaSchema
>

export const GoogleCloudDatacatalogV1beta1UsageStatsSchema = Type.Object(
  {
    totalCancellations: Type.Optional(
      Type.Number({
        description:
          'The number of times that the underlying entry was attempted to be used but was cancelled by the user.',
      }),
    ),
    totalCompletions: Type.Optional(
      Type.Number({
        description: 'The number of times that the underlying entry was successfully used.',
      }),
    ),
    totalExecutionTimeForCompletionsMillis: Type.Optional(
      Type.Number({
        description: 'Total time spent (in milliseconds) during uses the resulted in completions.',
      }),
    ),
    totalFailures: Type.Optional(
      Type.Number({
        description:
          'The number of times that the underlying entry was attempted to be used but failed.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1UsageStats',
    description:
      "Detailed counts on the entry's usage. Caveats: - Only BigQuery tables have usage stats - The usage stats only include BigQuery query jobs - The usage stats might be underestimated, e.g. wildcard table references are not yet counted in usage computation https://cloud.google.com/bigquery/docs/querying-wildcard-tables",
  },
)

export type GoogleCloudDatacatalogV1beta1UsageStats = Static<
  typeof GoogleCloudDatacatalogV1beta1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1beta1UsageSignalSchema = Type.Object(
  {
    updateTime: Type.Optional(
      Type.String({ description: 'The timestamp of the end of the usage statistics duration.' }),
    ),
    usageWithinTimeRange: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDatacatalogV1beta1UsageStatsSchema, {
        description:
          'Usage statistics over each of the pre-defined time ranges, supported strings for time ranges are {"24H", "7D", "30D"}.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1UsageSignal',
    description: 'The set of all usage signals that we store in Data Catalog.',
  },
)

export type GoogleCloudDatacatalogV1beta1UsageSignal = Static<
  typeof GoogleCloudDatacatalogV1beta1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1beta1EntrySchema = Type.Object(
  {
    bigqueryDateShardedSpec: Type.Optional(
      GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema,
    ),
    bigqueryTableSpec: Type.Optional(GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Entry description, which can consist of several sentences or paragraphs that describe entry contents. Default value is an empty string.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Display information such as title and description. A short name to identify the entry, for example, "Analytics Data - Jan 2011". Default value is an empty string.',
      }),
    ),
    gcsFilesetSpec: Type.Optional(GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema),
    integratedSystem: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTEGRATED_SYSTEM_UNSPECIFIED'),
          Type.Literal('BIGQUERY'),
          Type.Literal('CLOUD_PUBSUB'),
        ],
        {
          description:
            "Output only. This field indicates the entry's source system that Data Catalog integrates with, such as BigQuery or Pub/Sub.",
          readOnly: true,
        },
      ),
    ),
    linkedResource: Type.Optional(
      Type.String({
        description:
          'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [full name of the resource](https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: * //bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty string.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The Data Catalog resource name of the entry in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id}/entries/{entry_id} Note that this Entry and its child resources may not actually be stored in the location in this name.',
        readOnly: true,
      }),
    ),
    schema: Type.Optional(GoogleCloudDatacatalogV1beta1SchemaSchema),
    sourceSystemTimestamps: Type.Optional(GoogleCloudDatacatalogV1beta1SystemTimestampsSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENTRY_TYPE_UNSPECIFIED'),
          Type.Literal('TABLE'),
          Type.Literal('MODEL'),
          Type.Literal('DATA_STREAM'),
          Type.Literal('FILESET'),
        ],
        {
          description:
            'The type of the entry. Only used for Entries with types in the EntryType enum.',
        },
      ),
    ),
    usageSignal: Type.Optional(GoogleCloudDatacatalogV1beta1UsageSignalSchema),
    userSpecifiedSystem: Type.Optional(
      Type.String({
        description:
          "This field indicates the entry's source system that Data Catalog does not integrate with. `user_specified_system` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long.",
      }),
    ),
    userSpecifiedType: Type.Optional(
      Type.String({
        description:
          'Entry type if it does not fit any of the input-allowed values listed in `EntryType` enum above. When creating an entry, users should check the enum values first, if nothing matches the entry to be created, then provide a custom value, for example "my_special_type". `user_specified_type` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long. Currently, only FILESET enum value is allowed. All other entries created through Data Catalog must use `user_specified_type`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1Entry',
    description:
      'Entry Metadata. A Data Catalog Entry resource represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic), or outside of Google Cloud Platform. Clients can use the `linked_resource` field in the Entry resource to refer to the original resource ID of the source system. An Entry resource contains resource details, such as its schema. An Entry can also be used to attach flexible metadata, such as a Tag.',
  },
)

export type GoogleCloudDatacatalogV1beta1Entry = Static<
  typeof GoogleCloudDatacatalogV1beta1EntrySchema
>

export const GoogleCloudDatacatalogV1beta1EntryGroupSchema = Type.Object(
  {
    dataCatalogTimestamps: Type.Optional(GoogleCloudDatacatalogV1beta1SystemTimestampsSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Entry group description, which can consist of several sentences or paragraphs that describe entry group contents. Default value is an empty string.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'A short name to identify the entry group, for example, "analytics data - jan 2011". Default value is an empty string.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the entry group in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id} Note that this EntryGroup and its child resources may not actually be stored in the location in this name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1EntryGroup',
    description:
      'EntryGroup Metadata. An EntryGroup resource represents a logical grouping of zero or more Data Catalog Entry resources.',
  },
)

export type GoogleCloudDatacatalogV1beta1EntryGroup = Static<
  typeof GoogleCloudDatacatalogV1beta1EntryGroupSchema
>

export const GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema = Type.Cyclic(
  {
    GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema: Type.Object(
      {
        childPolicyTags: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema'), {
            description: 'Children of the policy tag if any.',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'Description of the serialized policy tag. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
          }),
        ),
        displayName: Type.Optional(
          Type.String({
            description:
              'Required. Display name of the policy tag. Max 200 bytes when encoded in UTF-8.',
          }),
        ),
        policyTag: Type.Optional(
          Type.String({
            description:
              'Resource name of the policy tag. This field will be ignored when calling ImportTaxonomies.',
          }),
        ),
      },
      { description: 'Message representing one policy tag when exported as a nested proto.' },
    ),
  },
  'GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema',
  { ref: 'GoogleCloudDatacatalogV1beta1SerializedPolicyTag' },
)

export type GoogleCloudDatacatalogV1beta1SerializedPolicyTag = Static<
  typeof GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema = Type.Object(
  {
    activatedPolicyTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('POLICY_TYPE_UNSPECIFIED'),
          Type.Literal('FINE_GRAINED_ACCESS_CONTROL'),
        ]),
        { description: 'A list of policy types that are activated for a taxonomy.' },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Description of the serialized taxonomy. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Required. Display name of the taxonomy. Max 200 bytes when encoded in UTF-8.',
      }),
    ),
    policyTags: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema, {
        description: 'Top level policy tags associated with the taxonomy if any.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1SerializedTaxonomy',
    description:
      'Message capturing a taxonomy and its policy tag hierarchy as a nested proto. Used for taxonomy import/export and mutation.',
  },
)

export type GoogleCloudDatacatalogV1beta1SerializedTaxonomy = Static<
  typeof GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema = Type.Object(
  {
    taxonomies: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema, {
        description: 'List of taxonomies and policy tags in a tree structure.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse',
    description: 'Response message for ExportTaxonomies.',
  },
)

export type GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Required. The display name of the enum value. Must not be an empty string.',
      }),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValue' },
)

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValue = Static<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1beta1FieldTypeEnumType' },
)

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumType = Static<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeSchema = Type.Object(
  {
    enumType: Type.Optional(GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema),
    primitiveType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIMITIVE_TYPE_UNSPECIFIED'),
          Type.Literal('DOUBLE'),
          Type.Literal('STRING'),
          Type.Literal('BOOL'),
          Type.Literal('TIMESTAMP'),
        ],
        { description: 'Represents primitive types - string, bool etc.' },
      ),
    ),
  },
  { ref: 'GoogleCloudDatacatalogV1beta1FieldType' },
)

export type GoogleCloudDatacatalogV1beta1FieldType = Static<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeSchema
>

export const GoogleCloudDatacatalogV1beta1InlineSourceSchema = Type.Object(
  {
    taxonomies: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema, {
        description: 'Required. Taxonomies to be imported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1InlineSource',
    description: 'Inline source used for taxonomies import.',
  },
)

export type GoogleCloudDatacatalogV1beta1InlineSource = Static<
  typeof GoogleCloudDatacatalogV1beta1InlineSourceSchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema = Type.Object(
  { inlineSource: Type.Optional(GoogleCloudDatacatalogV1beta1InlineSourceSchema) },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest',
    description: 'Request message for ImportTaxonomies.',
  },
)

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest = Static<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema = Type.Object(
  {
    identity: Type.Optional(Type.String({ description: 'P4SA Identity of the service.' })),
    name: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGING_SYSTEM_UNSPECIFIED'),
          Type.Literal('MANAGING_SYSTEM_DATAPLEX'),
          Type.Literal('MANAGING_SYSTEM_OTHER'),
        ],
        { description: 'The Google Cloud service name.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1TaxonomyService',
    description: 'The source system of the Taxonomy.',
  },
)

export type GoogleCloudDatacatalogV1beta1TaxonomyService = Static<
  typeof GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomySchema = Type.Object(
  {
    activatedPolicyTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('POLICY_TYPE_UNSPECIFIED'),
          Type.Literal('FINE_GRAINED_ACCESS_CONTROL'),
        ]),
        {
          description:
            'Optional. A list of policy types that are activated for this taxonomy. If not set, defaults to an empty list.',
        },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of this taxonomy. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. User defined name of this taxonomy. It must: contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8. The taxonomy display name must be unique within an organization.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of this taxonomy, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{id}".',
        readOnly: true,
      }),
    ),
    policyTagCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of policy tags contained in this taxonomy.',
        readOnly: true,
      }),
    ),
    service: Type.Optional(GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema),
    taxonomyTimestamps: Type.Optional(GoogleCloudDatacatalogV1beta1SystemTimestampsSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1Taxonomy',
    description:
      'A taxonomy is a collection of policy tags that classify data along a common axis. For instance a data *sensitivity* taxonomy could contain policy tags denoting PII such as age, zipcode, and SSN. A data *origin* taxonomy could contain policy tags to distinguish user data, employee data, partner data, public data.',
  },
)

export type GoogleCloudDatacatalogV1beta1Taxonomy = Static<
  typeof GoogleCloudDatacatalogV1beta1TaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema = Type.Object(
  {
    taxonomies: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1TaxonomySchema, {
        description: 'Taxonomies that were imported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse',
    description: 'Response message for ImportTaxonomies.',
  },
)

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1EntrySchema, { description: 'Entry details.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ListEntriesResponse',
    description: 'Response message for ListEntries.',
  },
)

export type GoogleCloudDatacatalogV1beta1ListEntriesResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema = Type.Object(
  {
    entryGroups: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1EntryGroupSchema, {
        description: 'EntryGroup details.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse',
    description: 'Response message for ListEntryGroups.',
  },
)

export type GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1PolicyTagSchema = Type.Object(
  {
    childPolicyTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Resource names of child policy tags of this policy tag.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of this policy tag, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{taxonomy_id}/policyTags/{id}".',
        readOnly: true,
      }),
    ),
    parentPolicyTag: Type.Optional(
      Type.String({
        description:
          'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1PolicyTag',
    description:
      'Denotes one policy tag in a taxonomy (e.g. ssn). Policy Tags can be defined in a hierarchy. For example, consider the following hierarchy: Geolocation -> (LatLong, City, ZipCode). PolicyTag "Geolocation" contains three child policy tags: "LatLong", "City", and "ZipCode".',
  },
)

export type GoogleCloudDatacatalogV1beta1PolicyTag = Static<
  typeof GoogleCloudDatacatalogV1beta1PolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    policyTags: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1PolicyTagSchema, {
        description: 'The policy tags that are in the requested taxonomy.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse',
    description: 'Response message for ListPolicyTags.',
  },
)

export type GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the enum value.' })),
  },
  { ref: 'GoogleCloudDatacatalogV1beta1TagFieldEnumValue', description: 'Holds an enum value.' },
)

export type GoogleCloudDatacatalogV1beta1TagFieldEnumValue = Static<
  typeof GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldSchema = Type.Object(
  {
    boolValue: Type.Optional(
      Type.Boolean({ description: 'Holds the value for a tag field with boolean type.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Output only. The display name of this field.', readOnly: true }),
    ),
    doubleValue: Type.Optional(
      Type.Number({ description: 'Holds the value for a tag field with double type.' }),
    ),
    enumValue: Type.Optional(GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema),
    order: Type.Optional(
      Type.Integer({
        description:
          'Output only. The order of this field with respect to other fields in this tag. It can be set in Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
        readOnly: true,
      }),
    ),
    stringValue: Type.Optional(
      Type.String({ description: 'Holds the value for a tag field with string type.' }),
    ),
    timestampValue: Type.Optional(
      Type.String({ description: 'Holds the value for a tag field with timestamp type.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1TagField',
    description: 'Contains the value and supporting information for a field within a Tag.',
  },
)

export type GoogleCloudDatacatalogV1beta1TagField = Static<
  typeof GoogleCloudDatacatalogV1beta1TagFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagSchema = Type.Object(
  {
    column: Type.Optional(
      Type.String({
        description:
          'Resources like Entry can have schemas associated with them. This scope allows users to attach tags to an individual column based on that schema. For attaching a tag to a nested column, use `.` to separate the column names. Example: * `outer_column.inner_column`',
      }),
    ),
    fields: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDatacatalogV1beta1TagFieldSchema, {
        description:
          "Required. This maps the ID of a tag field to the value of and additional information about that field. Valid field IDs are defined by the tag's template. A tag must have at least 1 field and at most 500 fields.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the tag in URL format. Example: * projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}/tags/{tag_id} where `tag_id` is a system-generated identifier. Note that this Tag may not actually be stored in the location in this name.',
      }),
    ),
    template: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the tag template that this tag uses. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} This field cannot be modified after creation.',
      }),
    ),
    templateDisplayName: Type.Optional(
      Type.String({
        description: 'Output only. The display name of the tag template.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1Tag',
    description:
      'Tags are used to attach custom metadata to Data Catalog resources. Tags conform to the specifications within their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
  },
)

export type GoogleCloudDatacatalogV1beta1Tag = Static<typeof GoogleCloudDatacatalogV1beta1TagSchema>

export const GoogleCloudDatacatalogV1beta1ListTagsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1TagSchema, { description: 'Tag details.' }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ListTagsResponse',
    description: 'Response message for ListTags.',
  },
)

export type GoogleCloudDatacatalogV1beta1ListTagsResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1ListTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    taxonomies: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1TaxonomySchema, {
        description: 'Taxonomies that the project contains.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse',
    description: 'Response message for ListTaxonomies.',
  },
)

export type GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema =
  Type.Object(
    {
      newEnumValueDisplayName: Type.Optional(
        Type.String({
          description:
            'Required. The new display name of the enum value. For example, `my_new_enum_value`.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequest',
      description: 'Request message for RenameTagTemplateFieldEnumValue.',
    },
  )

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequest = Static<
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema
>

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema = Type.Object(
  {
    newTagTemplateFieldId: Type.Optional(
      Type.String({
        description:
          'Required. The new ID of this tag template field. For example, `my_new_field`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequest',
    description: 'Request message for RenameTagTemplateField.',
  },
)

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequest = Static<
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema = Type.Object(
  {
    includeGcpPublicDatasets: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, include Google Cloud public datasets in the search results. Info on Google Cloud public datasets is available at https://cloud.google.com/public-datasets/. By default, Google Cloud public datasets are excluded.',
      }),
    ),
    includeOrgIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of organization IDs to search within. To find your organization ID, follow instructions in https://cloud.google.com/resource-manager/docs/creating-managing-organization.',
      }),
    ),
    includeProjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of project IDs to search within. To learn more about the distinction between project names/IDs/numbers, go to https://cloud.google.com/docs/overview/#projects.',
      }),
    ),
    restrictedLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of locations to search within. 1. If empty, search will be performed in all locations; 2. If any of the locations are NOT in the valid locations list, error will be returned; 3. Otherwise, search only the given locations for matching results. Typical usage is to leave this field empty. When a location is unreachable as returned in the `SearchCatalogResponse.unreachable` field, users can repeat the search request with this parameter set to get additional information on the error. Valid locations: * asia-east1 * asia-east2 * asia-northeast1 * asia-northeast2 * asia-northeast3 * asia-south1 * asia-southeast1 * australia-southeast1 * eu * europe-north1 * europe-west1 * europe-west2 * europe-west3 * europe-west4 * europe-west6 * global * northamerica-northeast1 * southamerica-east1 * us * us-central1 * us-east1 * us-east4 * us-west1 * us-west2',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1SearchCatalogRequestScope',
    description: 'The criteria that select the subspace used for query matching.',
  },
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequestScope = Static<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema = Type.Object(
  {
    orderBy: Type.Optional(
      Type.String({
        description:
          'Specifies the ordering of results, currently supported case-sensitive choices are: * `relevance`, only supports descending * `last_modified_timestamp [asc|desc]`, defaults to descending if not specified * `default` that can only be descending If not specified, defaults to `relevance` descending.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Number of results in the search page. If <=0 then defaults to 10. Max limit for page_size is 1000. Throws an invalid argument for page_size > 1000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Optional. Pagination token returned in an earlier SearchCatalogResponse.next_page_token, which indicates that this is a continuation of a prior SearchCatalogRequest call, and that the system should return the next page of data. If empty, the first page is returned.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'Optional. The query string in search query syntax. An empty query string will result in all data assets (in the specified scope) that the user has access to. Query strings can be simple as "x" or more qualified as: * name:x * column:x * description:y Note: Query tokens need to have a minimum of 3 characters for substring matching to work correctly. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
      }),
    ),
    scope: Type.Optional(GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1SearchCatalogRequest',
    description: 'Request message for SearchCatalog.',
  },
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequest = Static<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema = Type.Object(
  {
    linkedResource: Type.Optional(
      Type.String({
        description:
          'The full name of the cloud resource the entry belongs to. See: https://cloud.google.com/apis/design/resource_names#full_resource_name. Example: * `//bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId`',
      }),
    ),
    modifyTime: Type.Optional(
      Type.String({
        description: 'Last-modified timestamp of the entry from the managing system.',
      }),
    ),
    relativeResourceName: Type.Optional(
      Type.String({
        description:
          'The relative resource name of the resource in URL format. Examples: * `projects/{project_id}/locations/{location_id}/entryGroups/{entry_group_id}/entries/{entry_id}` * `projects/{project_id}/tagTemplates/{tag_template_id}`',
      }),
    ),
    searchResultSubtype: Type.Optional(
      Type.String({
        description:
          'Sub-type of the search result. This is a dot-delimited description of the resource\'s full type, and is the same as the value callers would provide in the "type" search facet. Examples: `entry.table`, `entry.dataStream`, `tagTemplate`.',
      }),
    ),
    searchResultType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEARCH_RESULT_TYPE_UNSPECIFIED'),
          Type.Literal('ENTRY'),
          Type.Literal('TAG_TEMPLATE'),
          Type.Literal('ENTRY_GROUP'),
        ],
        {
          description:
            'Type of the search result. This field can be used to determine which Get method to call to fetch the full resource.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1SearchCatalogResult',
    description:
      'A result that appears in the response of a search request. Each result captures details of one entry that matches the search.',
  },
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogResult = Static<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'The token that can be used to retrieve the next page of results.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema, {
        description: 'Search results.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The approximate total number of entries matched by the query.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Unreachable locations. Search result does not include data from those locations. Users can get additional information on the error by repeating the search request with a more restrictive parameter -- setting the value for `SearchDataCatalogRequest.scope.restricted_locations`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1SearchCatalogResponse',
    description: 'Response message for SearchCatalog.',
  },
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogResponse = Static<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description for this field. Defaults to an empty string.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The display name for this field. Defaults to an empty string.' }),
    ),
    isRequired: Type.Optional(
      Type.Boolean({ description: 'Whether this is a required field. Defaults to false.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the tag template field in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template}/fields/{field} Note that this TagTemplateField may not actually be stored in the location in this name.',
        readOnly: true,
      }),
    ),
    order: Type.Optional(
      Type.Integer({
        description:
          'The order of this field with respect to other fields in this tag template. A higher value indicates a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
      }),
    ),
    type: Type.Optional(GoogleCloudDatacatalogV1beta1FieldTypeSchema),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1TagTemplateField',
    description: 'The template for an individual field within a tag template.',
  },
)

export type GoogleCloudDatacatalogV1beta1TagTemplateField = Static<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'The display name for this template. Defaults to an empty string.',
      }),
    ),
    fields: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema, {
        description:
          'Required. Map of tag template field IDs to the settings for the field. This map is an exhaustive list of the allowed fields. This map must contain at least one field and at most 500 fields. The keys to this map are tag template field IDs. Field IDs can contain letters (both uppercase and lowercase), numbers (0-9) and underscores (_). Field IDs must be at least 1 character long and at most 64 characters long. Field IDs must start with a letter or underscore.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the tag template in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} Note that this TagTemplate and its child resources may not actually be stored in the location in this name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDatacatalogV1beta1TagTemplate',
    description:
      'A tag template defines a tag, which can have one or more typed fields. The template is used to create and attach the tag to Google Cloud resources. [Tag template roles](https://cloud.google.com/iam/docs/understanding-roles#data-catalog-roles) provide permissions to create, edit, and use the template. See, for example, the [TagTemplate User](https://cloud.google.com/data-catalog/docs/how-to/template-user) role, which includes permission to use the tag template to tag resources.',
  },
)

export type GoogleCloudDatacatalogV1beta1TagTemplate = Static<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateSchema
>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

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
