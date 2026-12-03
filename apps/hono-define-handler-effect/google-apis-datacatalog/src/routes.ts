import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GetPolicyOptionsSchema = Schema.Struct({
  requestedPolicyVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = Schema.Schema.Type<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    GetPolicyOptionsSchema.annotate({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }),
  ),
}).annotate({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = Schema.Schema.Type<typeof GetIamPolicyRequestSchema>

export const GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema = Schema.Struct({
  database: Schema.optionalKey(Schema.String.annotate({ description: 'Database name.' })),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud SQL instance ID in the format of `project:location:instance`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['DATABASE_TYPE_UNSPECIFIED', 'POSTGRES', 'MYSQL']).annotate({
      description: 'Type of the Cloud SQL database.',
    }),
  ),
}).annotate({ description: 'Specification for the BigQuery connection to a Cloud SQL instance.' })

export type GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema = Schema.Struct({
  cloudSql: Schema.optionalKey(
    GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema.annotate({
      description: 'Specification for the BigQuery connection to a Cloud SQL instance.',
    }),
  ),
  connectionType: Schema.optionalKey(
    Schema.Literals(['CONNECTION_TYPE_UNSPECIFIED', 'CLOUD_SQL']).annotate({
      description: 'The type of the BigQuery connection.',
    }),
  ),
  hasCredential: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if there are credentials attached to the BigQuery connection; false otherwise.',
    }),
  ),
}).annotate({ description: 'Specification for the BigQuery connection.' })

export type GoogleCloudDatacatalogV1BigQueryConnectionSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The Data Catalog resource name of the dataset entry the current table belongs to. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`.',
      readOnly: true,
    }),
  ),
  latestShardResource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. BigQuery resource name of the latest shard.',
      readOnly: true,
    }),
  ),
  shardCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Total number of shards.', readOnly: true }),
  ),
  tablePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`. For example, for the `MyTable20180101` shard, the `table_prefix` is `MyTable`.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
})

export type GoogleCloudDatacatalogV1BigQueryDateShardedSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema = Schema.Struct({
  importedLibraries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Paths of the imported libraries.' }),
  ),
}).annotate({ description: 'Fields specific for BigQuery routines.' })

export type GoogleCloudDatacatalogV1BigQueryRoutineSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema
>

export const GoogleCloudDatacatalogV1TableSpecSchema = Schema.Struct({
  groupedEntry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If the table is date-sharded, that is, it matches the `[prefix]YYYYMMDD` name pattern, this field is the Data Catalog resource name of the date-sharded grouped entry. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`. Otherwise, `grouped_entry` is empty.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Normal BigQuery table specification.' })

export type GoogleCloudDatacatalogV1TableSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1TableSpecSchema
>

export const GoogleCloudDatacatalogV1ViewSpecSchema = Schema.Struct({
  viewQuery: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The query that defines the table view.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Table view specification.' })

export type GoogleCloudDatacatalogV1ViewSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ViewSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryTableSpecSchema = Schema.Struct({
  tableSourceType: Schema.optionalKey(
    Schema.Literals([
      'TABLE_SOURCE_TYPE_UNSPECIFIED',
      'BIGQUERY_VIEW',
      'BIGQUERY_TABLE',
      'BIGQUERY_MATERIALIZED_VIEW',
    ]).annotate({ description: 'Output only. The table source type.', readOnly: true }),
  ),
  tableSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1TableSpecSchema.annotate({
      description:
        'Specification of a BigQuery table. Populated only if the `table_source_type` is `BIGQUERY_TABLE`.',
    }),
  ),
  viewSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1ViewSpecSchema.annotate({
      description:
        'Table view specification. Populated only if the `table_source_type` is `BIGQUERY_VIEW`.',
    }),
  ),
}).annotate({ description: 'Describes a BigQuery table.' })

export type GoogleCloudDatacatalogV1BigQueryTableSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1BigQueryTableSpecSchema
>

export const GoogleCloudDatacatalogV1ContactsPersonSchema = Schema.Struct({
  designation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Designation of the person, for example, Data Steward.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email of the person in the format of `john.doe@xyz`, ``, or `John Doe`.',
    }),
  ),
}).annotate({ description: 'A contact person for the entry.' })

export type GoogleCloudDatacatalogV1ContactsPerson = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ContactsPersonSchema
>

export const GoogleCloudDatacatalogV1ContactsSchema = Schema.Struct({
  people: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1ContactsPersonSchema).annotate({
      description: 'The list of contact people for the entry.',
    }),
  ),
}).annotate({ description: 'Contact people for the entry.' })

export type GoogleCloudDatacatalogV1Contacts = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ContactsSchema
>

export const GoogleCloudDatacatalogV1EntryOverviewSchema = Schema.Struct({
  overview: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Entry overview with support for rich text. The overview must only contain Unicode characters, and should be formatted using HTML. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
    }),
  ),
}).annotate({ description: 'Entry overview fields for rich text descriptions of entries.' })

export type GoogleCloudDatacatalogV1EntryOverview = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1EntryOverviewSchema
>

export const GoogleCloudDatacatalogV1BusinessContextSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    GoogleCloudDatacatalogV1ContactsSchema.annotate({
      description: 'Contact people for the entry.',
    }),
  ),
  entryOverview: Schema.optionalKey(
    GoogleCloudDatacatalogV1EntryOverviewSchema.annotate({
      description: 'Entry overview fields for rich text descriptions of entries.',
    }),
  ),
}).annotate({ description: 'Business Context of the entry.' })

export type GoogleCloudDatacatalogV1BusinessContext = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1BusinessContextSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema =
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the cluster.' }),
    ),
    linkedResource: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A link back to the parent resource, in this case Instance.',
      }),
    ),
    location: Schema.optionalKey(
      Schema.String.annotate({ description: 'Location of the cluster, typically a Cloud zone.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type of the resource. For a cluster this would be "CLUSTER".',
      }),
    ),
  }).annotate({ description: 'Spec that applies to clusters of an Instance of Cloud Bigtable.' })

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpec =
  Schema.Schema.Type<
    typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema
  >

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema = Schema.Struct({
  cloudBigtableClusterSpecs: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema,
    ).annotate({ description: 'The list of clusters for the Instance.' }),
  ),
}).annotate({
  description:
    'Specification that applies to Instance entries that are part of `CLOUD_BIGTABLE` system. (user_specified_type)',
})

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema = Schema.Struct({
  instanceDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name of the Instance. This is user specified and different from the resource name.',
    }),
  ),
}).annotate({
  description:
    'Specification that applies to all entries that are part of `CLOUD_BIGTABLE` system (user_specified_type)',
})

export type GoogleCloudDatacatalogV1CloudBigtableSystemSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema
>

export const GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'LOOKER_COLUMN_TYPE_UNSPECIFIED',
      'DIMENSION',
      'DIMENSION_GROUP',
      'FILTER',
      'MEASURE',
      'PARAMETER',
    ]).annotate({ description: 'Looker specific column type of this column.' }),
  ),
}).annotate({ description: 'Column info specific to Looker System.' })

export type GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema
>

type GoogleCloudDatacatalogV1ColumnSchemaType = {
  column?: string
  defaultValue?: string
  description?: string
  gcRule?: string
  highestIndexingType?:
    | 'INDEXING_TYPE_UNSPECIFIED'
    | 'INDEXING_TYPE_NONE'
    | 'INDEXING_TYPE_NON_UNIQUE'
    | 'INDEXING_TYPE_UNIQUE'
    | 'INDEXING_TYPE_PRIMARY_KEY'
  lookerColumnSpec?: Schema.Schema.Type<
    typeof GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema
  >
  mode?: string
  ordinalPosition?: number
  subcolumns?: readonly GoogleCloudDatacatalogV1ColumnSchemaType[]
  type?: string
}

export const GoogleCloudDatacatalogV1ColumnSchemaSchema: Schema.Codec<
  GoogleCloudDatacatalogV1ColumnSchemaType,
  unknown
> = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the column. Must be a UTF-8 string without dots (.). The maximum size is 64 bytes.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Default value for the column.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the column. Default value is an empty string. The description must be a UTF-8 string with the maximum size of 2000 bytes.',
    }),
  ),
  gcRule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Garbage collection policy for the column or column family. Applies to systems like Cloud Bigtable.',
    }),
  ),
  highestIndexingType: Schema.optionalKey(
    Schema.Literals([
      'INDEXING_TYPE_UNSPECIFIED',
      'INDEXING_TYPE_NONE',
      'INDEXING_TYPE_NON_UNIQUE',
      'INDEXING_TYPE_UNIQUE',
      'INDEXING_TYPE_PRIMARY_KEY',
    ]).annotate({ description: 'Optional. Most important inclusion of this column.' }),
  ),
  lookerColumnSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema.annotate({
      description: 'Looker specific column info of this column.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A column's mode indicates whether values in this column are required, nullable, or repeated. Only `NULLABLE`, `REQUIRED`, and `REPEATED` values are supported. Default mode is `NULLABLE`.",
    }),
  ),
  ordinalPosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Optional. Ordinal position' }),
  ),
  subcolumns: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudDatacatalogV1ColumnSchemaSchema)).annotate({
      description: 'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Type of the column. Must be a UTF-8 string with the maximum size of 128 bytes.',
    }),
  ),
}).annotate({
  description: 'A column within a schema. Columns can be nested inside other columns.',
})

export type GoogleCloudDatacatalogV1ColumnSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1CommonUsageStatsSchema = Schema.Struct({
  viewCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'View count in source system.' }),
  ),
}).annotate({
  description: "Common statistics on the entry's usage. They can be set on any system.",
})

export type GoogleCloudDatacatalogV1CommonUsageStats = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1CommonUsageStatsSchema
>

export const GoogleCloudDatacatalogV1StoragePropertiesSchema = Schema.Struct({
  filePattern: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Patterns to identify a set of files for this fileset. Examples of a valid `file_pattern`: * `gs://bucket_name/dir/*`: matches all files in the `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in the `bucket_name/dir` and all subdirectories recursively * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt`',
    }),
  ),
  fileType: Schema.optionalKey(
    Schema.String.annotate({ description: 'File type in MIME format, for example, `text/plain`.' }),
  ),
}).annotate({ description: 'Details the properties of the underlying storage.' })

export type GoogleCloudDatacatalogV1StorageProperties = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1StoragePropertiesSchema
>

export const GoogleCloudDatacatalogV1DataSourceSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full name of a resource as defined by the service. For example: `//bigquery.googleapis.com/projects/{PROJECT_ID}/locations/{LOCATION}/datasets/{DATASET_ID}/tables/{TABLE_ID}`',
    }),
  ),
  service: Schema.optionalKey(
    Schema.Literals(['SERVICE_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY']).annotate({
      description: 'Service that physically stores the data.',
    }),
  ),
  sourceEntry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Data Catalog entry name, if applicable.',
      readOnly: true,
    }),
  ),
  storageProperties: Schema.optionalKey(
    GoogleCloudDatacatalogV1StoragePropertiesSchema.annotate({
      description: 'Detailed properties of the underlying storage.',
    }),
  ),
}).annotate({ description: 'Physical location of an entry.' })

export type GoogleCloudDatacatalogV1DataSource = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DataSourceSchema
>

export const GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema = Schema.Struct({
  bigqueryConnectionSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema.annotate({
      description: 'Output only. Fields specific to BigQuery connections.',
    }),
  ),
}).annotate({
  description:
    'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type. Only one of internal specs can be set at the time, and cannot be changed later.',
})

export type GoogleCloudDatacatalogV1DataSourceConnectionSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema = Schema.Struct({
  baseTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of a singular table this view reflects one to one.',
    }),
  ),
  sqlQuery: Schema.optionalKey(
    Schema.String.annotate({ description: 'SQL query used to generate this view.' }),
  ),
  viewType: Schema.optionalKey(
    Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'STANDARD_VIEW', 'MATERIALIZED_VIEW']).annotate({
      description: 'Type of this view.',
    }),
  ),
}).annotate({ description: 'Specification that applies to database view.' })

export type GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'JSON source of the Avro schema.' }),
  ),
}).annotate({ description: 'Schema in Avro JSON format.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaAvroSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema = Schema.Struct({}).annotate({
  description: 'Marks a CSV-encoded data source.',
})

export type GoogleCloudDatacatalogV1PhysicalSchemaCsvSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema = Schema.Struct({}).annotate({
  description: 'Marks an ORC-encoded data source.',
})

export type GoogleCloudDatacatalogV1PhysicalSchemaOrcSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema = Schema.Struct({}).annotate(
  { description: 'Marks a Parquet-encoded data source.' },
)

export type GoogleCloudDatacatalogV1PhysicalSchemaParquetSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Protocol buffer source of the schema.' }),
  ),
}).annotate({ description: 'Schema in protocol buffer format.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Thrift IDL source of the schema.' }),
  ),
}).annotate({ description: 'Schema in Thrift format.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaThriftSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaSchema = Schema.Struct({
  avro: Schema.optionalKey(
    GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema.annotate({
      description: 'Schema in Avro JSON format.',
    }),
  ),
  csv: Schema.optionalKey(
    GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema.annotate({
      description: 'Marks a CSV-encoded data source.',
    }),
  ),
  orc: Schema.optionalKey(
    GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema.annotate({
      description: 'Marks an ORC-encoded data source.',
    }),
  ),
  parquet: Schema.optionalKey(
    GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema.annotate({
      description: 'Marks a Parquet-encoded data source.',
    }),
  ),
  protobuf: Schema.optionalKey(
    GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema.annotate({
      description: 'Schema in protocol buffer format.',
    }),
  ),
  thrift: Schema.optionalKey(
    GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema.annotate({
      description: 'Schema in Thrift format.',
    }),
  ),
}).annotate({
  description:
    'Native schema used by a resource represented as an entry. Used by query engines for deserializing and parsing source data.',
})

export type GoogleCloudDatacatalogV1PhysicalSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaSchema
>

export const GoogleCloudDatacatalogV1DataplexSpecSchema = Schema.Struct({
  asset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fully qualified resource name of an asset in Dataplex, to which the underlying data source (Cloud Storage bucket or BigQuery dataset) of the entity is attached.',
    }),
  ),
  compressionFormat: Schema.optionalKey(
    Schema.String.annotate({ description: 'Compression format of the data, e.g., zip, gzip etc.' }),
  ),
  dataFormat: Schema.optionalKey(
    GoogleCloudDatacatalogV1PhysicalSchemaSchema.annotate({ description: 'Format of the data.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Project ID of the underlying Cloud Storage or BigQuery data. Note that this may not be the same project as the correspondingly Dataplex lake / zone / asset.',
    }),
  ),
}).annotate({ description: 'Common Dataplex fields.' })

export type GoogleCloudDatacatalogV1DataplexSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DataplexSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexExternalTableSchema = Schema.Struct({
  dataCatalogEntry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Data Catalog entry representing the external table.',
    }),
  ),
  fullyQualifiedName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fully qualified name (FQN) of the external table.' }),
  ),
  googleCloudResource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Google Cloud resource name of the external table.' }),
  ),
  system: Schema.optionalKey(
    Schema.Literals([
      'INTEGRATED_SYSTEM_UNSPECIFIED',
      'BIGQUERY',
      'CLOUD_PUBSUB',
      'DATAPROC_METASTORE',
      'DATAPLEX',
      'CLOUD_SPANNER',
      'CLOUD_BIGTABLE',
      'CLOUD_SQL',
      'LOOKER',
    ]).annotate({ description: 'Service in which the external table is registered.' }),
  ),
}).annotate({
  description:
    'External table registered by Dataplex. Dataplex publishes data discovered from an asset into multiple other systems (BigQuery, DPMS) in form of tables. We call them "external tables". External tables are also synced into the Data Catalog. This message contains pointers to those external tables (fully qualified name, resource name et cetera) within the Data Catalog.',
})

export type GoogleCloudDatacatalogV1DataplexExternalTable = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DataplexExternalTableSchema
>

export const GoogleCloudDatacatalogV1DataplexTableSpecSchema = Schema.Struct({
  dataplexSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1DataplexSpecSchema.annotate({ description: 'Common Dataplex fields.' }),
  ),
  externalTables: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1DataplexExternalTableSchema).annotate({
      description:
        'List of external tables registered by Dataplex in other systems based on the same underlying data. External tables allow to query this data in those systems.',
    }),
  ),
  userManaged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the table schema is managed by the user or not.',
    }),
  ),
}).annotate({ description: 'Entry specification for a Dataplex table.' })

export type GoogleCloudDatacatalogV1DataplexTableSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DataplexTableSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecSchema = Schema.Struct({
  databaseViewSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema.annotate({
      description: 'Spec what aplies to tables that are actually views. Not set for "real" tables.',
    }),
  ),
  dataplexTable: Schema.optionalKey(
    GoogleCloudDatacatalogV1DataplexTableSpecSchema.annotate({
      description:
        'Output only. Fields specific to a Dataplex table and present only in the Dataplex table entries.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TABLE_TYPE_UNSPECIFIED', 'NATIVE', 'EXTERNAL']).annotate({
      description: 'Type of this table.',
    }),
  ),
}).annotate({
  description:
    'Specification that applies to a table resource. Valid only for entries with the `TABLE` type.',
})

export type GoogleCloudDatacatalogV1DatabaseTableSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexFilesetSpecSchema = Schema.Struct({
  dataplexSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1DataplexSpecSchema.annotate({ description: 'Common Dataplex fields.' }),
  ),
}).annotate({ description: 'Entry specyfication for a Dataplex fileset.' })

export type GoogleCloudDatacatalogV1DataplexFilesetSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DataplexFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1TagFieldEnumValueSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the enum value.' }),
  ),
}).annotate({ description: 'An enum value.' })

export type GoogleCloudDatacatalogV1TagFieldEnumValue = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1TagFieldSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The value of a tag field with a boolean type.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of this field.',
      readOnly: true,
    }),
  ),
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The value of a tag field with a double type.' }),
  ),
  enumValue: Schema.optionalKey(
    GoogleCloudDatacatalogV1TagFieldEnumValueSchema.annotate({
      description:
        'The value of a tag field with an enum type. This value must be one of the allowed values listed in this enum.',
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Output only. The order of this field with respect to other fields in this tag. Can be set by Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag don't have to be sequential.",
      readOnly: true,
    }),
  ),
  richtextValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of a tag field with a rich text type. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
    }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of a tag field with a string type. The maximum length is 2000 UTF-8 characters.',
    }),
  ),
  timestampValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of a tag field with a timestamp type.' }),
  ),
}).annotate({
  description: 'Contains the value and additional information on a field within a Tag.',
})

export type GoogleCloudDatacatalogV1TagField = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1TagFieldSchema
>

export const GoogleCloudDatacatalogV1TagSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resources like entry can have schemas associated with them. This scope allows you to attach tags to an individual column based on that schema. To attach a tag to a nested column, separate column names with a dot (`.`). Example: `column.nested_column`.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDatacatalogV1TagFieldSchema).annotate({
      description:
        'Required. Maps the ID of a tag field to its value and additional information about that field. Tag template defines valid field IDs. A tag must have at least 1 field and at most 500 fields.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the tag in URL format where tag ID is a system-generated identifier. Note: The tag itself might not be stored in the location specified in its name.',
    }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the tag template this tag uses. Example: `projects/{PROJECT_ID}/locations/{LOCATION}/tagTemplates/{TAG_TEMPLATE_ID}` This field cannot be modified after creation.',
    }),
  ),
  templateDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the tag template.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Tags contain custom metadata and are attached to Data Catalog resources. Tags conform with the specification of their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
})

export type GoogleCloudDatacatalogV1Tag = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1TagSchema
>

export const GoogleCloudDatacatalogV1FilesetSpecSchema = Schema.Struct({
  dataplexFileset: Schema.optionalKey(
    GoogleCloudDatacatalogV1DataplexFilesetSpecSchema.annotate({
      description:
        'Fields specific to a Dataplex fileset and present only in the Dataplex fileset entries.',
    }),
  ),
}).annotate({
  description:
    "Specification that applies to a fileset. Valid only for entries with the 'FILESET' type.",
})

export type GoogleCloudDatacatalogV1FilesetSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1FilesetSpecSchema
>

export const GoogleCloudDatacatalogV1SystemTimestampsSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Creation timestamp of the resource within the given system.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Expiration timestamp of the resource within the given system. Currently only applicable to BigQuery resources.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of the last modification of the resource or its metadata within a given system. Note: Depending on the source system, not every modification updates this timestamp. For example, BigQuery timestamps every metadata modification but not data or permission changes.',
    }),
  ),
}).annotate({ description: 'Timestamps associated with this resource in a particular system.' })

export type GoogleCloudDatacatalogV1SystemTimestamps = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1GcsFileSpecSchema = Schema.Struct({
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Full file path. Example: `gs://bucket_name/a/b.txt`.',
    }),
  ),
  gcsTimestamps: Schema.optionalKey(
    GoogleCloudDatacatalogV1SystemTimestampsSchema.annotate({
      description:
        'Output only. Creation, modification, and expiration timestamps of a Cloud Storage file.',
      readOnly: true,
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. File size in bytes.', readOnly: true }),
  ),
}).annotate({ description: 'Specification of a single file in Cloud Storage.' })

export type GoogleCloudDatacatalogV1GcsFileSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1GcsFilesetSpecSchema = Schema.Struct({
  filePatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Patterns to identify a set of files in Google Cloud Storage. For more information, see [Wildcard Names] (https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames). Note: Currently, bucket wildcards are not supported. Examples of valid `file_patterns`: * `gs://bucket_name/dir/*`: matches all files in `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` and all subdirectories * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to match complex sets of files, for example: `gs://bucket_name/[a-m]??.j*g`',
    }),
  ),
  sampleGcsFileSpecs: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1GcsFileSpecSchema).annotate({
      description:
        'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a Cloud Storage fileset entry.' })

export type GoogleCloudDatacatalogV1GcsFilesetSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1LookerSystemSpecSchema = Schema.Struct({
  parentInstanceDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the parent Looker Instance. Empty if it does not exist.',
    }),
  ),
  parentInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the parent Looker Instance. Empty if it does not exist. Example value: `someinstance.looker.com`',
    }),
  ),
  parentModelDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the parent Model. Empty if it does not exist.',
    }),
  ),
  parentModelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the parent Model. Empty if it does not exist.' }),
  ),
  parentViewDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the parent View. Empty if it does not exist.' }),
  ),
  parentViewId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the parent View. Empty if it does not exist.' }),
  ),
}).annotate({
  description:
    'Specification that applies to entries that are part `LOOKER` system (user_specified_type)',
})

export type GoogleCloudDatacatalogV1LookerSystemSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1LookerSystemSpecSchema
>

export const GoogleCloudDatacatalogV1PersonalDetailsSchema = Schema.Struct({
  starTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Set if the entry is starred; unset otherwise.' }),
  ),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the entry is starred by the user; false otherwise.',
    }),
  ),
}).annotate({ description: 'Entry metadata relevant only to the user and private to them.' })

export type GoogleCloudDatacatalogV1PersonalDetails = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1PersonalDetailsSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecArgumentSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'IN', 'OUT', 'INOUT']).annotate({
      description: 'Specifies whether the argument is input or output.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the argument. A return argument of a function might not have a name.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the argument. The exact value depends on the source system and the language.',
    }),
  ),
}).annotate({ description: 'Input or output argument of a function or stored procedure.' })

export type GoogleCloudDatacatalogV1RoutineSpecArgument = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1RoutineSpecArgumentSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecSchema = Schema.Struct({
  bigqueryRoutineSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema.annotate({
      description: 'Fields specific for BigQuery routines.',
    }),
  ),
  definitionBody: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body of the routine.' }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language the routine is written in. The exact value depends on the source system. For BigQuery routines, possible values are: * `SQL` * `JAVASCRIPT`',
    }),
  ),
  returnType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Return type of the argument. The exact value depends on the source system and the language.',
    }),
  ),
  routineArguments: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1RoutineSpecArgumentSchema).annotate({
      description: 'Arguments of the routine.',
    }),
  ),
  routineType: Schema.optionalKey(
    Schema.Literals(['ROUTINE_TYPE_UNSPECIFIED', 'SCALAR_FUNCTION', 'PROCEDURE']).annotate({
      description: 'The type of the routine.',
    }),
  ),
}).annotate({
  description:
    'Specification that applies to a routine. Valid only for entries with the `ROUTINE` type.',
})

export type GoogleCloudDatacatalogV1RoutineSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1RoutineSpecSchema
>

export const GoogleCloudDatacatalogV1SchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1ColumnSchemaSchema).annotate({
      description:
        'The unified GoogleSQL-like schema of columns. The overall maximum number of columns and nested columns is 10,000. The maximum nested depth is 15 levels.',
    }),
  ),
}).annotate({
  description: 'Represents a schema, for example, a BigQuery, GoogleSQL, or Avro schema.',
})

export type GoogleCloudDatacatalogV1Schema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1SchemaSchema
>

export const GoogleCloudDatacatalogV1ServiceSpecSchema = Schema.Struct({
  cloudBigtableInstanceSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema.annotate({
      description: 'Specification that applies to Instance entries of `CLOUD_BIGTABLE` system.',
    }),
  ),
}).annotate({
  description:
    'Specification that applies to a Service resource. Valid only for entries with the `SERVICE` type.',
})

export type GoogleCloudDatacatalogV1ServiceSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ServiceSpecSchema
>

export const GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema = Schema.Struct({
  databaseVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the database engine.' }),
  ),
  instanceHost: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Host of the SQL database enum InstanceHost { UNDEFINED = 0; SELF_HOSTED = 1; CLOUD_SQL = 2; AMAZON_RDS = 3; AZURE_SQL = 4; } Host of the enclousing database instance.',
    }),
  ),
  sqlEngine: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SQL Database Engine. enum SqlEngine { UNDEFINED = 0; MY_SQL = 1; POSTGRE_SQL = 2; SQL_SERVER = 3; } Engine of the enclosing database instance.',
    }),
  ),
}).annotate({
  description:
    'Specification that applies to entries that are part `SQL_DATABASE` system (user_specified_type)',
})

export type GoogleCloudDatacatalogV1SqlDatabaseSystemSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema
>

export const GoogleCloudDatacatalogV1UsageStatsSchema = Schema.Struct({
  totalCancellations: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The number of cancelled attempts to use the underlying entry.' }),
  ),
  totalCompletions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The number of successful uses of the underlying entry.' }),
  ),
  totalExecutionTimeForCompletionsMillis: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Total time spent only on successful uses, in milliseconds.' }),
  ),
  totalFailures: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The number of failed attempts to use the underlying entry.' }),
  ),
}).annotate({
  description:
    "Detailed statistics on the entry's usage. Usage statistics have the following limitations: - Only BigQuery tables have them. - They only include BigQuery query jobs. - They might be underestimated because wildcard table references are not yet counted. For more information, see [Querying multiple tables using a wildcard table] (https://cloud.google.com/bigquery/docs/querying-wildcard-tables)",
})

export type GoogleCloudDatacatalogV1UsageStats = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1UsageSignalSchema = Schema.Struct({
  commonUsageWithinTimeRange: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDatacatalogV1CommonUsageStatsSchema).annotate({
      description:
        'Common usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D", "Lifetime"}`.',
    }),
  ),
  favoriteCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Favorite count in the source system.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end timestamp of the duration of usage statistics.',
    }),
  ),
  usageWithinTimeRange: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDatacatalogV1UsageStatsSchema).annotate({
      description:
        'Output only. BigQuery usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D"}`.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The set of all usage signals that Data Catalog stores. Note: Usually, these signals are updated daily. In rare cases, an update may fail but will be performed again on the next day.',
})

export type GoogleCloudDatacatalogV1UsageSignal = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1EntrySchema = Schema.Struct({
  bigqueryDateShardedSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema.annotate({
      description:
        'Output only. Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
      readOnly: true,
    }),
  ),
  bigqueryTableSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1BigQueryTableSpecSchema.annotate({
      description:
        'Output only. Specification that applies to a BigQuery table. Valid only for entries with the `TABLE` type.',
      readOnly: true,
    }),
  ),
  businessContext: Schema.optionalKey(
    GoogleCloudDatacatalogV1BusinessContextSchema.annotate({
      description: 'Business Context of the entry. Not supported for BigQuery datasets',
    }),
  ),
  cloudBigtableSystemSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema.annotate({
      description:
        'Specification that applies to Cloud Bigtable system. Only settable when `integrated_system` is equal to `CLOUD_BIGTABLE`',
    }),
  ),
  dataSource: Schema.optionalKey(
    GoogleCloudDatacatalogV1DataSourceSchema.annotate({
      description: 'Output only. Physical location of the entry.',
      readOnly: true,
    }),
  ),
  dataSourceConnectionSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema.annotate({
      description:
        'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type.',
    }),
  ),
  databaseTableSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1DatabaseTableSpecSchema.annotate({
      description:
        'Specification that applies to a table resource. Valid only for entries with the `TABLE` or `EXPLORE` type.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Entry description that can consist of several sentences or paragraphs that describe entry contents. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). The maximum size is 2000 bytes when encoded in UTF-8. Default value is an empty string.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name of an entry. The maximum size is 500 bytes when encoded in UTF-8. Default value is an empty string.',
    }),
  ),
  filesetSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1FilesetSpecSchema.annotate({
      description:
        'Specification that applies to a fileset resource. Valid only for entries with the `FILESET` type.',
    }),
  ),
  fullyQualifiedName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Fully Qualified Name (FQN)](https://cloud.google.com//data-catalog/docs/fully-qualified-names) of the resource. Set automatically for entries representing resources from synced systems. Settable only during creation, and read-only later. Can be used for search and lookup of the entries. ',
    }),
  ),
  gcsFilesetSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1GcsFilesetSpecSchema.annotate({
      description:
        'Specification that applies to a Cloud Storage fileset. Valid only for entries with the `FILESET` type.',
    }),
  ),
  integratedSystem: Schema.optionalKey(
    Schema.Literals([
      'INTEGRATED_SYSTEM_UNSPECIFIED',
      'BIGQUERY',
      'CLOUD_PUBSUB',
      'DATAPROC_METASTORE',
      'DATAPLEX',
      'CLOUD_SPANNER',
      'CLOUD_BIGTABLE',
      'CLOUD_SQL',
      'LOOKER',
    ]).annotate({
      description:
        "Output only. Indicates the entry's source system that Data Catalog integrates with, such as BigQuery, Pub/Sub, or Dataproc Metastore.",
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cloud labels attached to the entry. In Data Catalog, you can create and modify labels attached only to custom entries. Synced entries have unmodifiable labels that come from the source system.',
    }),
  ),
  linkedResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [Full Resource Name] (https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: `//bigquery.googleapis.com/projects/{PROJECT_ID}/datasets/{DATASET_ID}/tables/{TABLE_ID}` Output only when the entry is one of the types in the `EntryType` enum. For entries with a `user_specified_type`, this field is optional and defaults to an empty string. The resource string must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), periods (.), colons (:), slashes (/), dashes (-), and hashes (#). The maximum size is 200 bytes when encoded in UTF-8.',
    }),
  ),
  lookerSystemSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1LookerSystemSpecSchema.annotate({
      description:
        'Specification that applies to Looker sysstem. Only settable when `user_specified_system` is equal to `LOOKER`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of an entry in URL format. Note: The entry itself and its child resources might not be stored in the location specified in its name.',
      readOnly: true,
    }),
  ),
  personalDetails: Schema.optionalKey(
    GoogleCloudDatacatalogV1PersonalDetailsSchema.annotate({
      description:
        'Output only. Additional information related to the entry. Private to the current user.',
      readOnly: true,
    }),
  ),
  routineSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1RoutineSpecSchema.annotate({
      description:
        'Specification that applies to a user-defined function or procedure. Valid only for entries with the `ROUTINE` type.',
    }),
  ),
  schema: Schema.optionalKey(
    GoogleCloudDatacatalogV1SchemaSchema.annotate({
      description: 'Schema of the entry. An entry might not have any schema attached to it.',
    }),
  ),
  serviceSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1ServiceSpecSchema.annotate({
      description: 'Specification that applies to a Service resource.',
    }),
  ),
  sourceSystemTimestamps: Schema.optionalKey(
    GoogleCloudDatacatalogV1SystemTimestampsSchema.annotate({
      description:
        'Timestamps from the underlying resource, not from the Data Catalog entry. Output only when the entry has a system listed in the `IntegratedSystem` enum. For entries with `user_specified_system`, this field is optional and defaults to an empty timestamp.',
    }),
  ),
  sqlDatabaseSystemSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema.annotate({
      description:
        'Specification that applies to a relational database system. Only settable when `user_specified_system` is equal to `SQL_DATABASE`',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'ENTRY_TYPE_UNSPECIFIED',
      'TABLE',
      'MODEL',
      'DATA_STREAM',
      'FILESET',
      'CLUSTER',
      'DATABASE',
      'DATA_SOURCE_CONNECTION',
      'ROUTINE',
      'LAKE',
      'ZONE',
      'SERVICE',
      'DATABASE_SCHEMA',
      'DASHBOARD',
      'EXPLORE',
      'LOOK',
    ]).annotate({
      description:
        'The type of the entry. Only used for entries with types listed in the `EntryType` enum. Currently, only `FILESET` enum value is allowed. All other entries created in Data Catalog must use the `user_specified_type`.',
    }),
  ),
  usageSignal: Schema.optionalKey(
    GoogleCloudDatacatalogV1UsageSignalSchema.annotate({
      description: 'Resource usage statistics.',
    }),
  ),
  userSpecifiedSystem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates the entry's source system that Data Catalog doesn't automatically integrate with. The `user_specified_system` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
    }),
  ),
  userSpecifiedType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Custom entry type that doesn't match any of the values allowed for input and listed in the `EntryType` enum. When creating an entry, first check the type values in the enum. If there are no appropriate types for the new entry, provide a custom value, for example, `my_special_type`. The `user_specified_type` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
    }),
  ),
}).annotate({
  description:
    'Entry metadata. A Data Catalog entry represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic) or outside of it. You can use the `linked_resource` field in the entry resource to refer to the original resource ID of the source system. An entry resource contains resource details, for example, its schema. Additionally, you can attach flexible metadata to an entry in the form of a Tag.',
})

export type GoogleCloudDatacatalogV1Entry = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1EntrySchema
>

export const GoogleCloudDatacatalogV1TaggedEntrySchema = Schema.Struct({
  absentTags: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1TagSchema).annotate({
      description:
        'Optional. Tags that should be deleted from the Data Catalog. Caller should populate template name and column only.',
    }),
  ),
  presentTags: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1TagSchema).annotate({
      description:
        'Optional. Tags that should be ingested into the Data Catalog. Caller should populate template name, column and fields.',
    }),
  ),
  v1Entry: Schema.optionalKey(
    GoogleCloudDatacatalogV1EntrySchema.annotate({
      description: 'Non-encrypted Data Catalog v1 Entry.',
    }),
  ),
}).annotate({
  description:
    'Wrapper containing Entry and information about Tags that should and should not be attached to it.',
})

export type GoogleCloudDatacatalogV1TaggedEntry = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1TaggedEntrySchema
>

export const GoogleCloudDatacatalogV1DumpItemSchema = Schema.Struct({
  taggedEntry: Schema.optionalKey(
    GoogleCloudDatacatalogV1TaggedEntrySchema.annotate({ description: 'Entry and its tags.' }),
  ),
}).annotate({ description: 'Wrapper for any item that can be contained in the dump.' })

export type GoogleCloudDatacatalogV1DumpItem = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1DumpItemSchema
>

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

export const GoogleCloudDatacatalogV1ImportEntriesMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        'Partial errors that are encountered during the ImportEntries operation. There is no guarantee that all the encountered errors are reported. However, if no errors are reported, it means that no errors were encountered.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'IMPORT_STATE_UNSPECIFIED',
      'IMPORT_QUEUED',
      'IMPORT_IN_PROGRESS',
      'IMPORT_DONE',
      'IMPORT_OBSOLETE',
    ]).annotate({ description: 'State of the import operation.' }),
  ),
}).annotate({
  description: 'Metadata message for long-running operation returned by the ImportEntries.',
})

export type GoogleCloudDatacatalogV1ImportEntriesMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ImportEntriesMetadataSchema
>

export const GoogleCloudDatacatalogV1ImportEntriesResponseSchema = Schema.Struct({
  deletedEntriesCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of entries deleted as a result of import operation.',
    }),
  ),
  upsertedEntriesCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cumulative number of entries created and entries updated as a result of import operation.',
    }),
  ),
}).annotate({
  description: 'Response message for long-running operation returned by the ImportEntries.',
})

export type GoogleCloudDatacatalogV1ImportEntriesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ImportEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Record(Schema.String, StatusSchema).annotate({
      description:
        'Maps the name of each tagged column (or empty string for a sole entry) to tagging operation status.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'RECONCILIATION_STATE_UNSPECIFIED',
      'RECONCILIATION_QUEUED',
      'RECONCILIATION_IN_PROGRESS',
      'RECONCILIATION_DONE',
    ]).annotate({ description: 'State of the reconciliation operation.' }),
  ),
}).annotate({
  description: 'Long-running operation metadata message returned by the ReconcileTags.',
})

export type GoogleCloudDatacatalogV1ReconcileTagsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsResponseSchema = Schema.Struct({
  createdTagsCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of tags created in the request.' }),
  ),
  deletedTagsCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of tags deleted in the request.' }),
  ),
  updatedTagsCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of tags updated in the request.' }),
  ),
}).annotate({ description: 'Long-running operation response message returned by ReconcileTags.' })

export type GoogleCloudDatacatalogV1ReconcileTagsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1ReconcileTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The Data Catalog resource name of the dataset entry the current table belongs to, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`.',
      readOnly: true,
    }),
  ),
  shardCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Total number of shards.', readOnly: true }),
  ),
  tablePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`, for example, for shard `MyTable20180101`, the `table_prefix` is `MyTable`.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Spec for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding',
})

export type GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1beta1TableSpecSchema = Schema.Struct({
  groupedEntry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If the table is a dated shard, i.e., with name pattern `[prefix]YYYYMMDD`, `grouped_entry` is the Data Catalog resource name of the date sharded grouped entry, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`. Otherwise, `grouped_entry` is empty.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Normal BigQuery table spec.' })

export type GoogleCloudDatacatalogV1beta1TableSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TableSpecSchema
>

export const GoogleCloudDatacatalogV1beta1ViewSpecSchema = Schema.Struct({
  viewQuery: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The query that defines the table view.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Table view specification.' })

export type GoogleCloudDatacatalogV1beta1ViewSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ViewSpecSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema = Schema.Struct({
  tableSourceType: Schema.optionalKey(
    Schema.Literals([
      'TABLE_SOURCE_TYPE_UNSPECIFIED',
      'BIGQUERY_VIEW',
      'BIGQUERY_TABLE',
      'BIGQUERY_MATERIALIZED_VIEW',
    ]).annotate({ description: 'Output only. The table source type.', readOnly: true }),
  ),
  tableSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1TableSpecSchema.annotate({
      description:
        'Spec of a BigQuery table. This field should only be populated if `table_source_type` is `BIGQUERY_TABLE`.',
    }),
  ),
  viewSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1ViewSpecSchema.annotate({
      description:
        'Table view specification. This field should only be populated if `table_source_type` is `BIGQUERY_VIEW`.',
    }),
  ),
}).annotate({ description: 'Describes a BigQuery table.' })

export type GoogleCloudDatacatalogV1beta1BigQueryTableSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema
>

type GoogleCloudDatacatalogV1beta1ColumnSchemaType = {
  column?: string
  description?: string
  mode?: string
  subcolumns?: readonly GoogleCloudDatacatalogV1beta1ColumnSchemaType[]
  type?: string
}

export const GoogleCloudDatacatalogV1beta1ColumnSchemaSchema: Schema.Codec<
  GoogleCloudDatacatalogV1beta1ColumnSchemaType,
  unknown
> = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the column.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Description of the column. Default value is an empty string.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A column's mode indicates whether the values in this column are required, nullable, etc. Only `NULLABLE`, `REQUIRED` and `REPEATED` are supported. Default mode is `NULLABLE`.",
    }),
  ),
  subcolumns: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GoogleCloudDatacatalogV1beta1ColumnSchemaSchema)).annotate({
      description: 'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Type of the column.' }),
  ),
}).annotate({
  description:
    'Representation of a column within a schema. Columns could be nested inside other columns.',
})

export type GoogleCloudDatacatalogV1beta1ColumnSchema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1beta1SystemTimestampsSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creation time of the resource within the given system.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The expiration time of the resource within the given system. Currently only apllicable to BigQuery resources.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last-modified time of the resource within the given system.',
    }),
  ),
}).annotate({ description: 'Timestamps about this resource according to a particular system.' })

export type GoogleCloudDatacatalogV1beta1SystemTimestamps = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFileSpecSchema = Schema.Struct({
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The full file path. Example: `gs://bucket_name/a/b.txt`.',
    }),
  ),
  gcsTimestamps: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.annotate({
      description: 'Output only. Timestamps about the Cloud Storage file.',
      readOnly: true,
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The size of the file, in bytes.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Specifications of a single file in Cloud Storage.' })

export type GoogleCloudDatacatalogV1beta1GcsFileSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema = Schema.Struct({
  filePatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Patterns to identify a set of files in Google Cloud Storage. See [Cloud Storage documentation](https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames) for more information. Note that bucket wildcards are currently not supported. Examples of valid file_patterns: * `gs://bucket_name/dir/*`: matches all files within `bucket_name/dir` directory. * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` spanning all subdirectories. * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to provide more powerful matches, for example: * `gs://bucket_name/[a-m]??.j*g`',
    }),
  ),
  sampleGcsFileSpecs: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1GcsFileSpecSchema).annotate({
      description:
        'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a Cloud Storage fileset entry.' })

export type GoogleCloudDatacatalogV1beta1GcsFilesetSpec = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1beta1SchemaSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1ColumnSchemaSchema).annotate({
      description:
        'Required. Schema of columns. A maximum of 10,000 columns and sub-columns can be specified.',
    }),
  ),
}).annotate({ description: 'Represents a schema (e.g. BigQuery, GoogleSQL, Avro schema).' })

export type GoogleCloudDatacatalogV1beta1Schema = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SchemaSchema
>

export const GoogleCloudDatacatalogV1beta1UsageStatsSchema = Schema.Struct({
  totalCancellations: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The number of times that the underlying entry was attempted to be used but was cancelled by the user.',
    }),
  ),
  totalCompletions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The number of times that the underlying entry was successfully used.',
    }),
  ),
  totalExecutionTimeForCompletionsMillis: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Total time spent (in milliseconds) during uses the resulted in completions.',
    }),
  ),
  totalFailures: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The number of times that the underlying entry was attempted to be used but failed.',
    }),
  ),
}).annotate({
  description:
    "Detailed counts on the entry's usage. Caveats: - Only BigQuery tables have usage stats - The usage stats only include BigQuery query jobs - The usage stats might be underestimated, e.g. wildcard table references are not yet counted in usage computation https://cloud.google.com/bigquery/docs/querying-wildcard-tables",
})

export type GoogleCloudDatacatalogV1beta1UsageStats = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1beta1UsageSignalSchema = Schema.Struct({
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the end of the usage statistics duration.',
    }),
  ),
  usageWithinTimeRange: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDatacatalogV1beta1UsageStatsSchema).annotate({
      description:
        'Usage statistics over each of the pre-defined time ranges, supported strings for time ranges are {"24H", "7D", "30D"}.',
    }),
  ),
}).annotate({ description: 'The set of all usage signals that we store in Data Catalog.' })

export type GoogleCloudDatacatalogV1beta1UsageSignal = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1beta1EntrySchema = Schema.Struct({
  bigqueryDateShardedSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema.annotate({
      description:
        'Specification for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding.',
    }),
  ),
  bigqueryTableSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema.annotate({
      description:
        'Specification that applies to a BigQuery table. This is only valid on entries of type `TABLE`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Entry description, which can consist of several sentences or paragraphs that describe entry contents. Default value is an empty string.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display information such as title and description. A short name to identify the entry, for example, "Analytics Data - Jan 2011". Default value is an empty string.',
    }),
  ),
  gcsFilesetSpec: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema.annotate({
      description:
        'Specification that applies to a Cloud Storage fileset. This is only valid on entries of type FILESET.',
    }),
  ),
  integratedSystem: Schema.optionalKey(
    Schema.Literals(['INTEGRATED_SYSTEM_UNSPECIFIED', 'BIGQUERY', 'CLOUD_PUBSUB']).annotate({
      description:
        "Output only. This field indicates the entry's source system that Data Catalog integrates with, such as BigQuery or Pub/Sub.",
      readOnly: true,
    }),
  ),
  linkedResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [full name of the resource](https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: * //bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty string.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The Data Catalog resource name of the entry in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id}/entries/{entry_id} Note that this Entry and its child resources may not actually be stored in the location in this name.',
      readOnly: true,
    }),
  ),
  schema: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1SchemaSchema.annotate({
      description: 'Schema of the entry. An entry might not have any schema attached to it.',
    }),
  ),
  sourceSystemTimestamps: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.annotate({
      description:
        'Output only. Timestamps about the underlying resource, not about this Data Catalog entry. Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty timestamp.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'ENTRY_TYPE_UNSPECIFIED',
      'TABLE',
      'MODEL',
      'DATA_STREAM',
      'FILESET',
    ]).annotate({
      description: 'The type of the entry. Only used for Entries with types in the EntryType enum.',
    }),
  ),
  usageSignal: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1UsageSignalSchema.annotate({
      description: 'Output only. Statistics on the usage level of the resource.',
      readOnly: true,
    }),
  ),
  userSpecifiedSystem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field indicates the entry's source system that Data Catalog does not integrate with. `user_specified_system` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long.",
    }),
  ),
  userSpecifiedType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Entry type if it does not fit any of the input-allowed values listed in `EntryType` enum above. When creating an entry, users should check the enum values first, if nothing matches the entry to be created, then provide a custom value, for example "my_special_type". `user_specified_type` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long. Currently, only FILESET enum value is allowed. All other entries created through Data Catalog must use `user_specified_type`.',
    }),
  ),
}).annotate({
  description:
    'Entry Metadata. A Data Catalog Entry resource represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic), or outside of Google Cloud Platform. Clients can use the `linked_resource` field in the Entry resource to refer to the original resource ID of the source system. An Entry resource contains resource details, such as its schema. An Entry can also be used to attach flexible metadata, such as a Tag.',
})

export type GoogleCloudDatacatalogV1beta1Entry = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1EntrySchema
>

export const GoogleCloudDatacatalogV1beta1EntryGroupSchema = Schema.Struct({
  dataCatalogTimestamps: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.annotate({
      description:
        'Output only. Timestamps about this EntryGroup. Default value is empty timestamps.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Entry group description, which can consist of several sentences or paragraphs that describe entry group contents. Default value is an empty string.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short name to identify the entry group, for example, "analytics data - jan 2011". Default value is an empty string.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the entry group in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id} Note that this EntryGroup and its child resources may not actually be stored in the location in this name.',
    }),
  ),
}).annotate({
  description:
    'EntryGroup Metadata. An EntryGroup resource represents a logical grouping of zero or more Data Catalog Entry resources.',
})

export type GoogleCloudDatacatalogV1beta1EntryGroup = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1EntryGroupSchema
>

type GoogleCloudDatacatalogV1beta1SerializedPolicyTagType = {
  childPolicyTags?: readonly GoogleCloudDatacatalogV1beta1SerializedPolicyTagType[]
  description?: string
  displayName?: string
  policyTag?: string
}

export const GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema: Schema.Codec<
  GoogleCloudDatacatalogV1beta1SerializedPolicyTagType,
  unknown
> = Schema.Struct({
  childPolicyTags: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(() => GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema),
    ).annotate({ description: 'Children of the policy tag if any.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the serialized policy tag. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Display name of the policy tag. Max 200 bytes when encoded in UTF-8.',
    }),
  ),
  policyTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the policy tag. This field will be ignored when calling ImportTaxonomies.',
    }),
  ),
}).annotate({ description: 'Message representing one policy tag when exported as a nested proto.' })

export type GoogleCloudDatacatalogV1beta1SerializedPolicyTag = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema = Schema.Struct({
  activatedPolicyTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL']),
    ).annotate({ description: 'A list of policy types that are activated for a taxonomy.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the serialized taxonomy. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Display name of the taxonomy. Max 200 bytes when encoded in UTF-8.',
    }),
  ),
  policyTags: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema).annotate({
      description: 'Top level policy tags associated with the taxonomy if any.',
    }),
  ),
}).annotate({
  description:
    'Message capturing a taxonomy and its policy tag hierarchy as a nested proto. Used for taxonomy import/export and mutation.',
})

export type GoogleCloudDatacatalogV1beta1SerializedTaxonomy = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema = Schema.Struct({
  taxonomies: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema).annotate({
      description: 'List of taxonomies and policy tags in a tree structure.',
    }),
  ),
}).annotate({ description: 'Response message for ExportTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The display name of the enum value. Must not be an empty string.',
    }),
  ),
})

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValue = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema = Schema.Struct({
  allowedValues: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema),
  ),
})

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumType = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeSchema = Schema.Struct({
  enumType: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema.annotate({
      description: 'Represents an enum type.',
    }),
  ),
  primitiveType: Schema.optionalKey(
    Schema.Literals([
      'PRIMITIVE_TYPE_UNSPECIFIED',
      'DOUBLE',
      'STRING',
      'BOOL',
      'TIMESTAMP',
    ]).annotate({ description: 'Represents primitive types - string, bool etc.' }),
  ),
})

export type GoogleCloudDatacatalogV1beta1FieldType = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeSchema
>

export const GoogleCloudDatacatalogV1beta1InlineSourceSchema = Schema.Struct({
  taxonomies: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema).annotate({
      description: 'Required. Taxonomies to be imported.',
    }),
  ),
}).annotate({ description: 'Inline source used for taxonomies import.' })

export type GoogleCloudDatacatalogV1beta1InlineSource = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1InlineSourceSchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema = Schema.Struct({
  inlineSource: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1InlineSourceSchema.annotate({
      description: 'Inline source used for taxonomies to be imported.',
    }),
  ),
}).annotate({ description: 'Request message for ImportTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'P4SA Identity of the service.' }),
  ),
  name: Schema.optionalKey(
    Schema.Literals([
      'MANAGING_SYSTEM_UNSPECIFIED',
      'MANAGING_SYSTEM_DATAPLEX',
      'MANAGING_SYSTEM_OTHER',
    ]).annotate({ description: 'The Google Cloud service name.' }),
  ),
}).annotate({ description: 'The source system of the Taxonomy.' })

export type GoogleCloudDatacatalogV1beta1TaxonomyService = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomySchema = Schema.Struct({
  activatedPolicyTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL']),
    ).annotate({
      description:
        'Optional. A list of policy types that are activated for this taxonomy. If not set, defaults to an empty list.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of this taxonomy. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. User defined name of this taxonomy. It must: contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8. The taxonomy display name must be unique within an organization.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of this taxonomy, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{id}".',
      readOnly: true,
    }),
  ),
  policyTagCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of policy tags contained in this taxonomy.',
      readOnly: true,
    }),
  ),
  service: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema.annotate({
      description:
        "Output only. Identity of the service which owns the Taxonomy. This field is only populated when the taxonomy is created by a Google Cloud service. Currently only 'DATAPLEX' is supported.",
      readOnly: true,
    }),
  ),
  taxonomyTimestamps: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.annotate({
      description:
        'Output only. Timestamps about this taxonomy. Only create_time and update_time are used.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A taxonomy is a collection of policy tags that classify data along a common axis. For instance a data *sensitivity* taxonomy could contain policy tags denoting PII such as age, zipcode, and SSN. A data *origin* taxonomy could contain policy tags to distinguish user data, employee data, partner data, public data.',
})

export type GoogleCloudDatacatalogV1beta1Taxonomy = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema = Schema.Struct({
  taxonomies: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1TaxonomySchema).annotate({
      description: 'Taxonomies that were imported.',
    }),
  ),
}).annotate({ description: 'Response message for ImportTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1EntrySchema).annotate({
      description: 'Entry details.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
    }),
  ),
}).annotate({ description: 'Response message for ListEntries.' })

export type GoogleCloudDatacatalogV1beta1ListEntriesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema = Schema.Struct({
  entryGroups: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1EntryGroupSchema).annotate({
      description: 'EntryGroup details.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
    }),
  ),
}).annotate({ description: 'Response message for ListEntryGroups.' })

export type GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1PolicyTagSchema = Schema.Struct({
  childPolicyTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Resource names of child policy tags of this policy tag.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of this policy tag, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{taxonomy_id}/policyTags/{id}".',
      readOnly: true,
    }),
  ),
  parentPolicyTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
    }),
  ),
}).annotate({
  description:
    'Denotes one policy tag in a taxonomy (e.g. ssn). Policy Tags can be defined in a hierarchy. For example, consider the following hierarchy: Geolocation -> (LatLong, City, ZipCode). PolicyTag "Geolocation" contains three child policy tags: "LatLong", "City", and "ZipCode".',
})

export type GoogleCloudDatacatalogV1beta1PolicyTag = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1PolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  policyTags: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1PolicyTagSchema).annotate({
      description: 'The policy tags that are in the requested taxonomy.',
    }),
  ),
}).annotate({ description: 'Response message for ListPolicyTags.' })

export type GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the enum value.' }),
  ),
}).annotate({ description: 'Holds an enum value.' })

export type GoogleCloudDatacatalogV1beta1TagFieldEnumValue = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Holds the value for a tag field with boolean type.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of this field.',
      readOnly: true,
    }),
  ),
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Holds the value for a tag field with double type.' }),
  ),
  enumValue: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema.annotate({
      description:
        'Holds the value for a tag field with enum type. This value must be one of the allowed values in the definition of this enum.',
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The order of this field with respect to other fields in this tag. It can be set in Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
      readOnly: true,
    }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Holds the value for a tag field with string type.' }),
  ),
  timestampValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Holds the value for a tag field with timestamp type.' }),
  ),
}).annotate({
  description: 'Contains the value and supporting information for a field within a Tag.',
})

export type GoogleCloudDatacatalogV1beta1TagField = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TagFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resources like Entry can have schemas associated with them. This scope allows users to attach tags to an individual column based on that schema. For attaching a tag to a nested column, use `.` to separate the column names. Example: * `outer_column.inner_column`',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDatacatalogV1beta1TagFieldSchema).annotate({
      description:
        "Required. This maps the ID of a tag field to the value of and additional information about that field. Valid field IDs are defined by the tag's template. A tag must have at least 1 field and at most 500 fields.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the tag in URL format. Example: * projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}/tags/{tag_id} where `tag_id` is a system-generated identifier. Note that this Tag may not actually be stored in the location in this name.',
    }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the tag template that this tag uses. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} This field cannot be modified after creation.',
    }),
  ),
  templateDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The display name of the tag template.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Tags are used to attach custom metadata to Data Catalog resources. Tags conform to the specifications within their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
})

export type GoogleCloudDatacatalogV1beta1Tag = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TagSchema
>

export const GoogleCloudDatacatalogV1beta1ListTagsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1TagSchema).annotate({ description: 'Tag details.' }),
  ),
}).annotate({ description: 'Response message for ListTags.' })

export type GoogleCloudDatacatalogV1beta1ListTagsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ListTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  taxonomies: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1TaxonomySchema).annotate({
      description: 'Taxonomies that the project contains.',
    }),
  ),
}).annotate({ description: 'Response message for ListTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema =
  Schema.Struct({
    newEnumValueDisplayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Required. The new display name of the enum value. For example, `my_new_enum_value`.',
      }),
    ),
  }).annotate({ description: 'Request message for RenameTagTemplateFieldEnumValue.' })

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequest =
  Schema.Schema.Type<
    typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema
  >

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema = Schema.Struct({
  newTagTemplateFieldId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The new ID of this tag template field. For example, `my_new_field`.',
    }),
  ),
}).annotate({ description: 'Request message for RenameTagTemplateField.' })

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequest = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema = Schema.Struct({
  includeGcpPublicDatasets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true`, include Google Cloud public datasets in the search results. Info on Google Cloud public datasets is available at https://cloud.google.com/public-datasets/. By default, Google Cloud public datasets are excluded.',
    }),
  ),
  includeOrgIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of organization IDs to search within. To find your organization ID, follow instructions in https://cloud.google.com/resource-manager/docs/creating-managing-organization.',
    }),
  ),
  includeProjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of project IDs to search within. To learn more about the distinction between project names/IDs/numbers, go to https://cloud.google.com/docs/overview/#projects.',
    }),
  ),
  restrictedLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of locations to search within. 1. If empty, search will be performed in all locations; 2. If any of the locations are NOT in the valid locations list, error will be returned; 3. Otherwise, search only the given locations for matching results. Typical usage is to leave this field empty. When a location is unreachable as returned in the `SearchCatalogResponse.unreachable` field, users can repeat the search request with this parameter set to get additional information on the error. Valid locations: * asia-east1 * asia-east2 * asia-northeast1 * asia-northeast2 * asia-northeast3 * asia-south1 * asia-southeast1 * australia-southeast1 * eu * europe-north1 * europe-west1 * europe-west2 * europe-west3 * europe-west4 * europe-west6 * global * northamerica-northeast1 * southamerica-east1 * us * us-central1 * us-east1 * us-east4 * us-west1 * us-west2',
    }),
  ),
}).annotate({ description: 'The criteria that select the subspace used for query matching.' })

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequestScope = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema = Schema.Struct({
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the ordering of results, currently supported case-sensitive choices are: * `relevance`, only supports descending * `last_modified_timestamp [asc|desc]`, defaults to descending if not specified * `default` that can only be descending If not specified, defaults to `relevance` descending.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of results in the search page. If <=0 then defaults to 10. Max limit for page_size is 1000. Throws an invalid argument for page_size > 1000.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Pagination token returned in an earlier SearchCatalogResponse.next_page_token, which indicates that this is a continuation of a prior SearchCatalogRequest call, and that the system should return the next page of data. If empty, the first page is returned.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The query string in search query syntax. An empty query string will result in all data assets (in the specified scope) that the user has access to. Query strings can be simple as "x" or more qualified as: * name:x * column:x * description:y Note: Query tokens need to have a minimum of 3 characters for substring matching to work correctly. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
    }),
  ),
  scope: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema.annotate({
      description:
        'Required. The scope of this search request. A `scope` that has empty `include_org_ids`, `include_project_ids` AND false `include_gcp_public_datasets` is considered invalid. Data Catalog will return an error in such a case.',
    }),
  ),
}).annotate({ description: 'Request message for SearchCatalog.' })

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequest = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema = Schema.Struct({
  linkedResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full name of the cloud resource the entry belongs to. See: https://cloud.google.com/apis/design/resource_names#full_resource_name. Example: * `//bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId`',
    }),
  ),
  modifyTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last-modified timestamp of the entry from the managing system.',
    }),
  ),
  relativeResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of the resource in URL format. Examples: * `projects/{project_id}/locations/{location_id}/entryGroups/{entry_group_id}/entries/{entry_id}` * `projects/{project_id}/tagTemplates/{tag_template_id}`',
    }),
  ),
  searchResultSubtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sub-type of the search result. This is a dot-delimited description of the resource\'s full type, and is the same as the value callers would provide in the "type" search facet. Examples: `entry.table`, `entry.dataStream`, `tagTemplate`.',
    }),
  ),
  searchResultType: Schema.optionalKey(
    Schema.Literals([
      'SEARCH_RESULT_TYPE_UNSPECIFIED',
      'ENTRY',
      'TAG_TEMPLATE',
      'ENTRY_GROUP',
    ]).annotate({
      description:
        'Type of the search result. This field can be used to determine which Get method to call to fetch the full resource.',
    }),
  ),
}).annotate({
  description:
    'A result that appears in the response of a search request. Each result captures details of one entry that matches the search.',
})

export type GoogleCloudDatacatalogV1beta1SearchCatalogResult = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token that can be used to retrieve the next page of results.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema).annotate({
      description: 'Search results.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The approximate total number of entries matched by the query.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Unreachable locations. Search result does not include data from those locations. Users can get additional information on the error by repeating the search request with a more restrictive parameter -- setting the value for `SearchDataCatalogRequest.scope.restricted_locations`.',
    }),
  ),
}).annotate({ description: 'Response message for SearchCatalog.' })

export type GoogleCloudDatacatalogV1beta1SearchCatalogResponse = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for this field. Defaults to an empty string.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for this field. Defaults to an empty string.',
    }),
  ),
  isRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this is a required field. Defaults to false.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the tag template field in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template}/fields/{field} Note that this TagTemplateField may not actually be stored in the location in this name.',
      readOnly: true,
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The order of this field with respect to other fields in this tag template. A higher value indicates a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
    }),
  ),
  type: Schema.optionalKey(
    GoogleCloudDatacatalogV1beta1FieldTypeSchema.annotate({
      description: 'Required. The type of value this tag field can contain.',
    }),
  ),
}).annotate({ description: 'The template for an individual field within a tag template.' })

export type GoogleCloudDatacatalogV1beta1TagTemplateField = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for this template. Defaults to an empty string.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema).annotate({
      description:
        'Required. Map of tag template field IDs to the settings for the field. This map is an exhaustive list of the allowed fields. This map must contain at least one field and at most 500 fields. The keys to this map are tag template field IDs. Field IDs can contain letters (both uppercase and lowercase), numbers (0-9) and underscores (_). Field IDs must be at least 1 character long and at most 64 characters long. Field IDs must start with a letter or underscore.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the tag template in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} Note that this TagTemplate and its child resources may not actually be stored in the location in this name.',
    }),
  ),
}).annotate({
  description:
    'A tag template defines a tag, which can have one or more typed fields. The template is used to create and attach the tag to Google Cloud resources. [Tag template roles](https://cloud.google.com/iam/docs/understanding-roles#data-catalog-roles) provide permissions to create, edit, and use the template. See, for example, the [TagTemplate User](https://cloud.google.com/data-catalog/docs/how-to/template-user) role, which includes permission to use the tag template to tag resources.',
})

export type GoogleCloudDatacatalogV1beta1TagTemplate = Schema.Schema.Type<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateSchema
>

export const PolicySchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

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

export const postV1beta1CatalogSearchHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema),
})

export const getV1beta1EntriesLookupHandler = defineHandler({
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
      linkedResource: Schema.optionalKey(Schema.String),
      sqlResource: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1EntrySchema),
})

export const getV1beta1NameHandler = defineHandler({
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
})

export const postV1beta1NameRenameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema),
})

export const getV1beta1ParentEntriesHandler = defineHandler({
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
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema),
})

export const postV1beta1ParentEntriesHandler = defineHandler({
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
      entryId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1EntrySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1EntrySchema),
})

export const getV1beta1ParentEntryGroupsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema),
})

export const postV1beta1ParentEntryGroupsHandler = defineHandler({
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
      entryGroupId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1EntryGroupSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1EntryGroupSchema),
})

export const postV1beta1ParentFieldsHandler = defineHandler({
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
      tagTemplateFieldId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema),
})

export const getV1beta1ParentPolicyTagsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema),
})

export const postV1beta1ParentPolicyTagsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
})

export const postV1beta1ParentTagTemplatesHandler = defineHandler({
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
      tagTemplateId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TagTemplateSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TagTemplateSchema),
})

export const getV1beta1ParentTagsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ListTagsResponseSchema),
})

export const postV1beta1ParentTagsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TagSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TagSchema),
})

export const getV1beta1ParentTaxonomiesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema),
})

export const postV1beta1ParentTaxonomiesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TaxonomySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1TaxonomySchema),
})

export const getV1beta1ParentTaxonomiesExportHandler = defineHandler({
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
      serializedTaxonomies: Schema.optionalKey(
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
      taxonomies: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema),
})

export const postV1beta1ParentTaxonomiesImportHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema),
})

export const postV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})
