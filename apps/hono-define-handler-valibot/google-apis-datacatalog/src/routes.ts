import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GetPolicyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      requestedPolicyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description('Encapsulates settings provided to GetIamPolicy.'),
)

export type GetPolicyOptions = v.InferOutput<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        GetPolicyOptionsSchema,
        v.description(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      ),
    }),
  ),
  v.description('Request message for `GetIamPolicy` method.'),
)

export type GetIamPolicyRequest = v.InferOutput<typeof GetIamPolicyRequestSchema>

export const GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema = v.pipe(
  v.partial(
    v.object({
      database: v.pipe(v.string(), v.description('Database name.')),
      instanceId: v.pipe(
        v.string(),
        v.description('Cloud SQL instance ID in the format of `project:location:instance`.'),
      ),
      type: v.pipe(
        v.picklist(['DATABASE_TYPE_UNSPECIFIED', 'POSTGRES', 'MYSQL']),
        v.description('Type of the Cloud SQL database.'),
      ),
    }),
  ),
  v.description('Specification for the BigQuery connection to a Cloud SQL instance.'),
)

export type GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema = v.pipe(
  v.partial(
    v.object({
      cloudSql: v.pipe(
        GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema,
        v.description('Specification for the BigQuery connection to a Cloud SQL instance.'),
      ),
      connectionType: v.pipe(
        v.picklist(['CONNECTION_TYPE_UNSPECIFIED', 'CLOUD_SQL']),
        v.description('The type of the BigQuery connection.'),
      ),
      hasCredential: v.pipe(
        v.boolean(),
        v.description(
          'True if there are credentials attached to the BigQuery connection; false otherwise.',
        ),
      ),
    }),
  ),
  v.description('Specification for the BigQuery connection.'),
)

export type GoogleCloudDatacatalogV1BigQueryConnectionSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema = v.pipe(
  v.partial(
    v.object({
      dataset: v.pipe(
        v.string(),
        v.description(
          'Output only. The Data Catalog resource name of the dataset entry the current table belongs to. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      latestShardResource: v.pipe(
        v.string(),
        v.description('Output only. BigQuery resource name of the latest shard.'),
        v.metadata({ readOnly: true }),
      ),
      shardCount: v.pipe(
        v.string(),
        v.description('Output only. Total number of shards.'),
        v.metadata({ readOnly: true }),
      ),
      tablePrefix: v.pipe(
        v.string(),
        v.description(
          'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`. For example, for the `MyTable20180101` shard, the `table_prefix` is `MyTable`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
  ),
)

export type GoogleCloudDatacatalogV1BigQueryDateShardedSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema = v.pipe(
  v.partial(
    v.object({
      importedLibraries: v.pipe(
        v.array(v.string()),
        v.description('Paths of the imported libraries.'),
      ),
    }),
  ),
  v.description('Fields specific for BigQuery routines.'),
)

export type GoogleCloudDatacatalogV1BigQueryRoutineSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema
>

export const GoogleCloudDatacatalogV1TableSpecSchema = v.pipe(
  v.partial(
    v.object({
      groupedEntry: v.pipe(
        v.string(),
        v.description(
          'Output only. If the table is date-sharded, that is, it matches the `[prefix]YYYYMMDD` name pattern, this field is the Data Catalog resource name of the date-sharded grouped entry. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`. Otherwise, `grouped_entry` is empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Normal BigQuery table specification.'),
)

export type GoogleCloudDatacatalogV1TableSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1TableSpecSchema
>

export const GoogleCloudDatacatalogV1ViewSpecSchema = v.pipe(
  v.partial(
    v.object({
      viewQuery: v.pipe(
        v.string(),
        v.description('Output only. The query that defines the table view.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Table view specification.'),
)

export type GoogleCloudDatacatalogV1ViewSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ViewSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryTableSpecSchema = v.pipe(
  v.partial(
    v.object({
      tableSourceType: v.pipe(
        v.picklist([
          'TABLE_SOURCE_TYPE_UNSPECIFIED',
          'BIGQUERY_VIEW',
          'BIGQUERY_TABLE',
          'BIGQUERY_MATERIALIZED_VIEW',
        ]),
        v.description('Output only. The table source type.'),
        v.metadata({ readOnly: true }),
      ),
      tableSpec: v.pipe(
        GoogleCloudDatacatalogV1TableSpecSchema,
        v.description(
          'Specification of a BigQuery table. Populated only if the `table_source_type` is `BIGQUERY_TABLE`.',
        ),
      ),
      viewSpec: v.pipe(
        GoogleCloudDatacatalogV1ViewSpecSchema,
        v.description(
          'Table view specification. Populated only if the `table_source_type` is `BIGQUERY_VIEW`.',
        ),
      ),
    }),
  ),
  v.description('Describes a BigQuery table.'),
)

export type GoogleCloudDatacatalogV1BigQueryTableSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1BigQueryTableSpecSchema
>

export const GoogleCloudDatacatalogV1ContactsPersonSchema = v.pipe(
  v.partial(
    v.object({
      designation: v.pipe(
        v.string(),
        v.description('Designation of the person, for example, Data Steward.'),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email of the person in the format of `john.doe@xyz`, ``, or `John Doe`.'),
      ),
    }),
  ),
  v.description('A contact person for the entry.'),
)

export type GoogleCloudDatacatalogV1ContactsPerson = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ContactsPersonSchema
>

export const GoogleCloudDatacatalogV1ContactsSchema = v.pipe(
  v.partial(
    v.object({
      people: v.pipe(
        v.array(GoogleCloudDatacatalogV1ContactsPersonSchema),
        v.description('The list of contact people for the entry.'),
      ),
    }),
  ),
  v.description('Contact people for the entry.'),
)

export type GoogleCloudDatacatalogV1Contacts = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ContactsSchema
>

export const GoogleCloudDatacatalogV1EntryOverviewSchema = v.pipe(
  v.partial(
    v.object({
      overview: v.pipe(
        v.string(),
        v.description(
          'Entry overview with support for rich text. The overview must only contain Unicode characters, and should be formatted using HTML. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
        ),
      ),
    }),
  ),
  v.description('Entry overview fields for rich text descriptions of entries.'),
)

export type GoogleCloudDatacatalogV1EntryOverview = v.InferOutput<
  typeof GoogleCloudDatacatalogV1EntryOverviewSchema
>

export const GoogleCloudDatacatalogV1BusinessContextSchema = v.pipe(
  v.partial(
    v.object({
      contacts: v.pipe(
        GoogleCloudDatacatalogV1ContactsSchema,
        v.description('Contact people for the entry.'),
      ),
      entryOverview: v.pipe(
        GoogleCloudDatacatalogV1EntryOverviewSchema,
        v.description('Entry overview fields for rich text descriptions of entries.'),
      ),
    }),
  ),
  v.description('Business Context of the entry.'),
)

export type GoogleCloudDatacatalogV1BusinessContext = v.InferOutput<
  typeof GoogleCloudDatacatalogV1BusinessContextSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema =
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('Name of the cluster.')),
        linkedResource: v.pipe(
          v.string(),
          v.description('A link back to the parent resource, in this case Instance.'),
        ),
        location: v.pipe(
          v.string(),
          v.description('Location of the cluster, typically a Cloud zone.'),
        ),
        type: v.pipe(
          v.string(),
          v.description('Type of the resource. For a cluster this would be "CLUSTER".'),
        ),
      }),
    ),
    v.description('Spec that applies to clusters of an Instance of Cloud Bigtable.'),
  )

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpec =
  v.InferOutput<
    typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema
  >

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema = v.pipe(
  v.partial(
    v.object({
      cloudBigtableClusterSpecs: v.pipe(
        v.array(GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema),
        v.description('The list of clusters for the Instance.'),
      ),
    }),
  ),
  v.description(
    'Specification that applies to Instance entries that are part of `CLOUD_BIGTABLE` system. (user_specified_type)',
  ),
)

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema = v.pipe(
  v.partial(
    v.object({
      instanceDisplayName: v.pipe(
        v.string(),
        v.description(
          'Display name of the Instance. This is user specified and different from the resource name.',
        ),
      ),
    }),
  ),
  v.description(
    'Specification that applies to all entries that are part of `CLOUD_BIGTABLE` system (user_specified_type)',
  ),
)

export type GoogleCloudDatacatalogV1CloudBigtableSystemSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema
>

export const GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist([
          'LOOKER_COLUMN_TYPE_UNSPECIFIED',
          'DIMENSION',
          'DIMENSION_GROUP',
          'FILTER',
          'MEASURE',
          'PARAMETER',
        ]),
        v.description('Looker specific column type of this column.'),
      ),
    }),
  ),
  v.description('Column info specific to Looker System.'),
)

export type GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema
>

type GoogleCloudDatacatalogV1ColumnSchemaType = {
  column?: string | undefined
  defaultValue?: string | undefined
  description?: string | undefined
  gcRule?: string | undefined
  highestIndexingType?:
    | 'INDEXING_TYPE_UNSPECIFIED'
    | 'INDEXING_TYPE_NONE'
    | 'INDEXING_TYPE_NON_UNIQUE'
    | 'INDEXING_TYPE_UNIQUE'
    | 'INDEXING_TYPE_PRIMARY_KEY'
    | undefined
  lookerColumnSpec?:
    | v.InferOutput<typeof GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema>
    | undefined
  mode?: string | undefined
  ordinalPosition?: number | undefined
  subcolumns?: GoogleCloudDatacatalogV1ColumnSchemaType[] | undefined
  type?: string | undefined
}

export const GoogleCloudDatacatalogV1ColumnSchemaSchema: v.GenericSchema<GoogleCloudDatacatalogV1ColumnSchemaType> =
  v.pipe(
    v.partial(
      v.object({
        column: v.pipe(
          v.string(),
          v.description(
            'Required. Name of the column. Must be a UTF-8 string without dots (.). The maximum size is 64 bytes.',
          ),
        ),
        defaultValue: v.pipe(v.string(), v.description('Optional. Default value for the column.')),
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. Description of the column. Default value is an empty string. The description must be a UTF-8 string with the maximum size of 2000 bytes.',
          ),
        ),
        gcRule: v.pipe(
          v.string(),
          v.description(
            'Optional. Garbage collection policy for the column or column family. Applies to systems like Cloud Bigtable.',
          ),
        ),
        highestIndexingType: v.pipe(
          v.picklist([
            'INDEXING_TYPE_UNSPECIFIED',
            'INDEXING_TYPE_NONE',
            'INDEXING_TYPE_NON_UNIQUE',
            'INDEXING_TYPE_UNIQUE',
            'INDEXING_TYPE_PRIMARY_KEY',
          ]),
          v.description('Optional. Most important inclusion of this column.'),
        ),
        lookerColumnSpec: v.pipe(
          GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema,
          v.description('Looker specific column info of this column.'),
        ),
        mode: v.pipe(
          v.string(),
          v.description(
            "Optional. A column's mode indicates whether values in this column are required, nullable, or repeated. Only `NULLABLE`, `REQUIRED`, and `REPEATED` values are supported. Default mode is `NULLABLE`.",
          ),
        ),
        ordinalPosition: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Optional. Ordinal position'),
        ),
        subcolumns: v.pipe(
          v.array(v.lazy(() => GoogleCloudDatacatalogV1ColumnSchemaSchema)),
          v.description(
            'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Required. Type of the column. Must be a UTF-8 string with the maximum size of 128 bytes.',
          ),
        ),
      }),
    ),
    v.description('A column within a schema. Columns can be nested inside other columns.'),
  )

export type GoogleCloudDatacatalogV1ColumnSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1CommonUsageStatsSchema = v.pipe(
  v.partial(
    v.object({ viewCount: v.pipe(v.string(), v.description('View count in source system.')) }),
  ),
  v.description("Common statistics on the entry's usage. They can be set on any system."),
)

export type GoogleCloudDatacatalogV1CommonUsageStats = v.InferOutput<
  typeof GoogleCloudDatacatalogV1CommonUsageStatsSchema
>

export const GoogleCloudDatacatalogV1StoragePropertiesSchema = v.pipe(
  v.partial(
    v.object({
      filePattern: v.pipe(
        v.array(v.string()),
        v.description(
          'Patterns to identify a set of files for this fileset. Examples of a valid `file_pattern`: * `gs://bucket_name/dir/*`: matches all files in the `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in the `bucket_name/dir` and all subdirectories recursively * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt`',
        ),
      ),
      fileType: v.pipe(
        v.string(),
        v.description('File type in MIME format, for example, `text/plain`.'),
      ),
    }),
  ),
  v.description('Details the properties of the underlying storage.'),
)

export type GoogleCloudDatacatalogV1StorageProperties = v.InferOutput<
  typeof GoogleCloudDatacatalogV1StoragePropertiesSchema
>

export const GoogleCloudDatacatalogV1DataSourceSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.pipe(
        v.string(),
        v.description(
          'Full name of a resource as defined by the service. For example: `//bigquery.googleapis.com/projects/{PROJECT_ID}/locations/{LOCATION}/datasets/{DATASET_ID}/tables/{TABLE_ID}`',
        ),
      ),
      service: v.pipe(
        v.picklist(['SERVICE_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY']),
        v.description('Service that physically stores the data.'),
      ),
      sourceEntry: v.pipe(
        v.string(),
        v.description('Output only. Data Catalog entry name, if applicable.'),
        v.metadata({ readOnly: true }),
      ),
      storageProperties: v.pipe(
        GoogleCloudDatacatalogV1StoragePropertiesSchema,
        v.description('Detailed properties of the underlying storage.'),
      ),
    }),
  ),
  v.description('Physical location of an entry.'),
)

export type GoogleCloudDatacatalogV1DataSource = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DataSourceSchema
>

export const GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryConnectionSpec: v.pipe(
        GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema,
        v.description('Output only. Fields specific to BigQuery connections.'),
      ),
    }),
  ),
  v.description(
    'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type. Only one of internal specs can be set at the time, and cannot be changed later.',
  ),
)

export type GoogleCloudDatacatalogV1DataSourceConnectionSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema = v.pipe(
  v.partial(
    v.object({
      baseTable: v.pipe(
        v.string(),
        v.description('Name of a singular table this view reflects one to one.'),
      ),
      sqlQuery: v.pipe(v.string(), v.description('SQL query used to generate this view.')),
      viewType: v.pipe(
        v.picklist(['VIEW_TYPE_UNSPECIFIED', 'STANDARD_VIEW', 'MATERIALIZED_VIEW']),
        v.description('Type of this view.'),
      ),
    }),
  ),
  v.description('Specification that applies to database view.'),
)

export type GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('JSON source of the Avro schema.')) }),
  ),
  v.description('Schema in Avro JSON format.'),
)

export type GoogleCloudDatacatalogV1PhysicalSchemaAvroSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Marks a CSV-encoded data source.'),
)

export type GoogleCloudDatacatalogV1PhysicalSchemaCsvSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Marks an ORC-encoded data source.'),
)

export type GoogleCloudDatacatalogV1PhysicalSchemaOrcSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Marks a Parquet-encoded data source.'),
)

export type GoogleCloudDatacatalogV1PhysicalSchemaParquetSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('Protocol buffer source of the schema.')) }),
  ),
  v.description('Schema in protocol buffer format.'),
)

export type GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('Thrift IDL source of the schema.')) }),
  ),
  v.description('Schema in Thrift format.'),
)

export type GoogleCloudDatacatalogV1PhysicalSchemaThriftSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaSchema = v.pipe(
  v.partial(
    v.object({
      avro: v.pipe(
        GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema,
        v.description('Schema in Avro JSON format.'),
      ),
      csv: v.pipe(
        GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema,
        v.description('Marks a CSV-encoded data source.'),
      ),
      orc: v.pipe(
        GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema,
        v.description('Marks an ORC-encoded data source.'),
      ),
      parquet: v.pipe(
        GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema,
        v.description('Marks a Parquet-encoded data source.'),
      ),
      protobuf: v.pipe(
        GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema,
        v.description('Schema in protocol buffer format.'),
      ),
      thrift: v.pipe(
        GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema,
        v.description('Schema in Thrift format.'),
      ),
    }),
  ),
  v.description(
    'Native schema used by a resource represented as an entry. Used by query engines for deserializing and parsing source data.',
  ),
)

export type GoogleCloudDatacatalogV1PhysicalSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaSchema
>

export const GoogleCloudDatacatalogV1DataplexSpecSchema = v.pipe(
  v.partial(
    v.object({
      asset: v.pipe(
        v.string(),
        v.description(
          'Fully qualified resource name of an asset in Dataplex, to which the underlying data source (Cloud Storage bucket or BigQuery dataset) of the entity is attached.',
        ),
      ),
      compressionFormat: v.pipe(
        v.string(),
        v.description('Compression format of the data, e.g., zip, gzip etc.'),
      ),
      dataFormat: v.pipe(
        GoogleCloudDatacatalogV1PhysicalSchemaSchema,
        v.description('Format of the data.'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'Project ID of the underlying Cloud Storage or BigQuery data. Note that this may not be the same project as the correspondingly Dataplex lake / zone / asset.',
        ),
      ),
    }),
  ),
  v.description('Common Dataplex fields.'),
)

export type GoogleCloudDatacatalogV1DataplexSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DataplexSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexExternalTableSchema = v.pipe(
  v.partial(
    v.object({
      dataCatalogEntry: v.pipe(
        v.string(),
        v.description('Name of the Data Catalog entry representing the external table.'),
      ),
      fullyQualifiedName: v.pipe(
        v.string(),
        v.description('Fully qualified name (FQN) of the external table.'),
      ),
      googleCloudResource: v.pipe(
        v.string(),
        v.description('Google Cloud resource name of the external table.'),
      ),
      system: v.pipe(
        v.picklist([
          'INTEGRATED_SYSTEM_UNSPECIFIED',
          'BIGQUERY',
          'CLOUD_PUBSUB',
          'DATAPROC_METASTORE',
          'DATAPLEX',
          'CLOUD_SPANNER',
          'CLOUD_BIGTABLE',
          'CLOUD_SQL',
          'LOOKER',
        ]),
        v.description('Service in which the external table is registered.'),
      ),
    }),
  ),
  v.description(
    'External table registered by Dataplex. Dataplex publishes data discovered from an asset into multiple other systems (BigQuery, DPMS) in form of tables. We call them "external tables". External tables are also synced into the Data Catalog. This message contains pointers to those external tables (fully qualified name, resource name et cetera) within the Data Catalog.',
  ),
)

export type GoogleCloudDatacatalogV1DataplexExternalTable = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DataplexExternalTableSchema
>

export const GoogleCloudDatacatalogV1DataplexTableSpecSchema = v.pipe(
  v.partial(
    v.object({
      dataplexSpec: v.pipe(
        GoogleCloudDatacatalogV1DataplexSpecSchema,
        v.description('Common Dataplex fields.'),
      ),
      externalTables: v.pipe(
        v.array(GoogleCloudDatacatalogV1DataplexExternalTableSchema),
        v.description(
          'List of external tables registered by Dataplex in other systems based on the same underlying data. External tables allow to query this data in those systems.',
        ),
      ),
      userManaged: v.pipe(
        v.boolean(),
        v.description('Indicates if the table schema is managed by the user or not.'),
      ),
    }),
  ),
  v.description('Entry specification for a Dataplex table.'),
)

export type GoogleCloudDatacatalogV1DataplexTableSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DataplexTableSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecSchema = v.pipe(
  v.partial(
    v.object({
      databaseViewSpec: v.pipe(
        GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema,
        v.description(
          'Spec what aplies to tables that are actually views. Not set for "real" tables.',
        ),
      ),
      dataplexTable: v.pipe(
        GoogleCloudDatacatalogV1DataplexTableSpecSchema,
        v.description(
          'Output only. Fields specific to a Dataplex table and present only in the Dataplex table entries.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['TABLE_TYPE_UNSPECIFIED', 'NATIVE', 'EXTERNAL']),
        v.description('Type of this table.'),
      ),
    }),
  ),
  v.description(
    'Specification that applies to a table resource. Valid only for entries with the `TABLE` type.',
  ),
)

export type GoogleCloudDatacatalogV1DatabaseTableSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexFilesetSpecSchema = v.pipe(
  v.partial(
    v.object({
      dataplexSpec: v.pipe(
        GoogleCloudDatacatalogV1DataplexSpecSchema,
        v.description('Common Dataplex fields.'),
      ),
    }),
  ),
  v.description('Entry specyfication for a Dataplex fileset.'),
)

export type GoogleCloudDatacatalogV1DataplexFilesetSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DataplexFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1TagFieldEnumValueSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the enum value.')),
    }),
  ),
  v.description('An enum value.'),
)

export type GoogleCloudDatacatalogV1TagFieldEnumValue = v.InferOutput<
  typeof GoogleCloudDatacatalogV1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1TagFieldSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(
        v.boolean(),
        v.description('The value of a tag field with a boolean type.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of this field.'),
        v.metadata({ readOnly: true }),
      ),
      doubleValue: v.pipe(
        v.number(),
        v.description('The value of a tag field with a double type.'),
      ),
      enumValue: v.pipe(
        GoogleCloudDatacatalogV1TagFieldEnumValueSchema,
        v.description(
          'The value of a tag field with an enum type. This value must be one of the allowed values listed in this enum.',
        ),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Output only. The order of this field with respect to other fields in this tag. Can be set by Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag don't have to be sequential.",
        ),
        v.metadata({ readOnly: true }),
      ),
      richtextValue: v.pipe(
        v.string(),
        v.description(
          'The value of a tag field with a rich text type. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
        ),
      ),
      stringValue: v.pipe(
        v.string(),
        v.description(
          'The value of a tag field with a string type. The maximum length is 2000 UTF-8 characters.',
        ),
      ),
      timestampValue: v.pipe(
        v.string(),
        v.description('The value of a tag field with a timestamp type.'),
      ),
    }),
  ),
  v.description('Contains the value and additional information on a field within a Tag.'),
)

export type GoogleCloudDatacatalogV1TagField = v.InferOutput<
  typeof GoogleCloudDatacatalogV1TagFieldSchema
>

export const GoogleCloudDatacatalogV1TagSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(
        v.string(),
        v.description(
          'Resources like entry can have schemas associated with them. This scope allows you to attach tags to an individual column based on that schema. To attach a tag to a nested column, separate column names with a dot (`.`). Example: `column.nested_column`.',
        ),
      ),
      fields: v.pipe(
        v.record(v.string(), GoogleCloudDatacatalogV1TagFieldSchema),
        v.description(
          'Required. Maps the ID of a tag field to its value and additional information about that field. Tag template defines valid field IDs. A tag must have at least 1 field and at most 500 fields.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the tag in URL format where tag ID is a system-generated identifier. Note: The tag itself might not be stored in the location specified in its name.',
        ),
      ),
      template: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the tag template this tag uses. Example: `projects/{PROJECT_ID}/locations/{LOCATION}/tagTemplates/{TAG_TEMPLATE_ID}` This field cannot be modified after creation.',
        ),
      ),
      templateDisplayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the tag template.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Tags contain custom metadata and are attached to Data Catalog resources. Tags conform with the specification of their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
  ),
)

export type GoogleCloudDatacatalogV1Tag = v.InferOutput<typeof GoogleCloudDatacatalogV1TagSchema>

export const GoogleCloudDatacatalogV1FilesetSpecSchema = v.pipe(
  v.partial(
    v.object({
      dataplexFileset: v.pipe(
        GoogleCloudDatacatalogV1DataplexFilesetSpecSchema,
        v.description(
          'Fields specific to a Dataplex fileset and present only in the Dataplex fileset entries.',
        ),
      ),
    }),
  ),
  v.description(
    "Specification that applies to a fileset. Valid only for entries with the 'FILESET' type.",
  ),
)

export type GoogleCloudDatacatalogV1FilesetSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1FilesetSpecSchema
>

export const GoogleCloudDatacatalogV1SystemTimestampsSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Creation timestamp of the resource within the given system.'),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Expiration timestamp of the resource within the given system. Currently only applicable to BigQuery resources.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Timestamp of the last modification of the resource or its metadata within a given system. Note: Depending on the source system, not every modification updates this timestamp. For example, BigQuery timestamps every metadata modification but not data or permission changes.',
        ),
      ),
    }),
  ),
  v.description('Timestamps associated with this resource in a particular system.'),
)

export type GoogleCloudDatacatalogV1SystemTimestamps = v.InferOutput<
  typeof GoogleCloudDatacatalogV1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1GcsFileSpecSchema = v.pipe(
  v.partial(
    v.object({
      filePath: v.pipe(
        v.string(),
        v.description('Required. Full file path. Example: `gs://bucket_name/a/b.txt`.'),
      ),
      gcsTimestamps: v.pipe(
        GoogleCloudDatacatalogV1SystemTimestampsSchema,
        v.description(
          'Output only. Creation, modification, and expiration timestamps of a Cloud Storage file.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description('Output only. File size in bytes.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Specification of a single file in Cloud Storage.'),
)

export type GoogleCloudDatacatalogV1GcsFileSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1GcsFilesetSpecSchema = v.pipe(
  v.partial(
    v.object({
      filePatterns: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Patterns to identify a set of files in Google Cloud Storage. For more information, see [Wildcard Names] (https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames). Note: Currently, bucket wildcards are not supported. Examples of valid `file_patterns`: * `gs://bucket_name/dir/*`: matches all files in `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` and all subdirectories * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to match complex sets of files, for example: `gs://bucket_name/[a-m]??.j*g`',
        ),
      ),
      sampleGcsFileSpecs: v.pipe(
        v.array(GoogleCloudDatacatalogV1GcsFileSpecSchema),
        v.description(
          'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes a Cloud Storage fileset entry.'),
)

export type GoogleCloudDatacatalogV1GcsFilesetSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1LookerSystemSpecSchema = v.pipe(
  v.partial(
    v.object({
      parentInstanceDisplayName: v.pipe(
        v.string(),
        v.description('Name of the parent Looker Instance. Empty if it does not exist.'),
      ),
      parentInstanceId: v.pipe(
        v.string(),
        v.description(
          'ID of the parent Looker Instance. Empty if it does not exist. Example value: `someinstance.looker.com`',
        ),
      ),
      parentModelDisplayName: v.pipe(
        v.string(),
        v.description('Name of the parent Model. Empty if it does not exist.'),
      ),
      parentModelId: v.pipe(
        v.string(),
        v.description('ID of the parent Model. Empty if it does not exist.'),
      ),
      parentViewDisplayName: v.pipe(
        v.string(),
        v.description('Name of the parent View. Empty if it does not exist.'),
      ),
      parentViewId: v.pipe(
        v.string(),
        v.description('ID of the parent View. Empty if it does not exist.'),
      ),
    }),
  ),
  v.description(
    'Specification that applies to entries that are part `LOOKER` system (user_specified_type)',
  ),
)

export type GoogleCloudDatacatalogV1LookerSystemSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1LookerSystemSpecSchema
>

export const GoogleCloudDatacatalogV1PersonalDetailsSchema = v.pipe(
  v.partial(
    v.object({
      starTime: v.pipe(v.string(), v.description('Set if the entry is starred; unset otherwise.')),
      starred: v.pipe(
        v.boolean(),
        v.description('True if the entry is starred by the user; false otherwise.'),
      ),
    }),
  ),
  v.description('Entry metadata relevant only to the user and private to them.'),
)

export type GoogleCloudDatacatalogV1PersonalDetails = v.InferOutput<
  typeof GoogleCloudDatacatalogV1PersonalDetailsSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecArgumentSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'IN', 'OUT', 'INOUT']),
        v.description('Specifies whether the argument is input or output.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the argument. A return argument of a function might not have a name.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type of the argument. The exact value depends on the source system and the language.',
        ),
      ),
    }),
  ),
  v.description('Input or output argument of a function or stored procedure.'),
)

export type GoogleCloudDatacatalogV1RoutineSpecArgument = v.InferOutput<
  typeof GoogleCloudDatacatalogV1RoutineSpecArgumentSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryRoutineSpec: v.pipe(
        GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema,
        v.description('Fields specific for BigQuery routines.'),
      ),
      definitionBody: v.pipe(v.string(), v.description('The body of the routine.')),
      language: v.pipe(
        v.string(),
        v.description(
          'The language the routine is written in. The exact value depends on the source system. For BigQuery routines, possible values are: * `SQL` * `JAVASCRIPT`',
        ),
      ),
      returnType: v.pipe(
        v.string(),
        v.description(
          'Return type of the argument. The exact value depends on the source system and the language.',
        ),
      ),
      routineArguments: v.pipe(
        v.array(GoogleCloudDatacatalogV1RoutineSpecArgumentSchema),
        v.description('Arguments of the routine.'),
      ),
      routineType: v.pipe(
        v.picklist(['ROUTINE_TYPE_UNSPECIFIED', 'SCALAR_FUNCTION', 'PROCEDURE']),
        v.description('The type of the routine.'),
      ),
    }),
  ),
  v.description(
    'Specification that applies to a routine. Valid only for entries with the `ROUTINE` type.',
  ),
)

export type GoogleCloudDatacatalogV1RoutineSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1RoutineSpecSchema
>

export const GoogleCloudDatacatalogV1SchemaSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(GoogleCloudDatacatalogV1ColumnSchemaSchema),
        v.description(
          'The unified GoogleSQL-like schema of columns. The overall maximum number of columns and nested columns is 10,000. The maximum nested depth is 15 levels.',
        ),
      ),
    }),
  ),
  v.description('Represents a schema, for example, a BigQuery, GoogleSQL, or Avro schema.'),
)

export type GoogleCloudDatacatalogV1Schema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1SchemaSchema
>

export const GoogleCloudDatacatalogV1ServiceSpecSchema = v.pipe(
  v.partial(
    v.object({
      cloudBigtableInstanceSpec: v.pipe(
        GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema,
        v.description('Specification that applies to Instance entries of `CLOUD_BIGTABLE` system.'),
      ),
    }),
  ),
  v.description(
    'Specification that applies to a Service resource. Valid only for entries with the `SERVICE` type.',
  ),
)

export type GoogleCloudDatacatalogV1ServiceSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ServiceSpecSchema
>

export const GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema = v.pipe(
  v.partial(
    v.object({
      databaseVersion: v.pipe(v.string(), v.description('Version of the database engine.')),
      instanceHost: v.pipe(
        v.string(),
        v.description(
          'Host of the SQL database enum InstanceHost { UNDEFINED = 0; SELF_HOSTED = 1; CLOUD_SQL = 2; AMAZON_RDS = 3; AZURE_SQL = 4; } Host of the enclousing database instance.',
        ),
      ),
      sqlEngine: v.pipe(
        v.string(),
        v.description(
          'SQL Database Engine. enum SqlEngine { UNDEFINED = 0; MY_SQL = 1; POSTGRE_SQL = 2; SQL_SERVER = 3; } Engine of the enclosing database instance.',
        ),
      ),
    }),
  ),
  v.description(
    'Specification that applies to entries that are part `SQL_DATABASE` system (user_specified_type)',
  ),
)

export type GoogleCloudDatacatalogV1SqlDatabaseSystemSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema
>

export const GoogleCloudDatacatalogV1UsageStatsSchema = v.pipe(
  v.partial(
    v.object({
      totalCancellations: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The number of cancelled attempts to use the underlying entry.'),
      ),
      totalCompletions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The number of successful uses of the underlying entry.'),
      ),
      totalExecutionTimeForCompletionsMillis: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Total time spent only on successful uses, in milliseconds.'),
      ),
      totalFailures: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The number of failed attempts to use the underlying entry.'),
      ),
    }),
  ),
  v.description(
    "Detailed statistics on the entry's usage. Usage statistics have the following limitations: - Only BigQuery tables have them. - They only include BigQuery query jobs. - They might be underestimated because wildcard table references are not yet counted. For more information, see [Querying multiple tables using a wildcard table] (https://cloud.google.com/bigquery/docs/querying-wildcard-tables)",
  ),
)

export type GoogleCloudDatacatalogV1UsageStats = v.InferOutput<
  typeof GoogleCloudDatacatalogV1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1UsageSignalSchema = v.pipe(
  v.partial(
    v.object({
      commonUsageWithinTimeRange: v.pipe(
        v.record(v.string(), GoogleCloudDatacatalogV1CommonUsageStatsSchema),
        v.description(
          'Common usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D", "Lifetime"}`.',
        ),
      ),
      favoriteCount: v.pipe(v.string(), v.description('Favorite count in the source system.')),
      updateTime: v.pipe(
        v.string(),
        v.description('The end timestamp of the duration of usage statistics.'),
      ),
      usageWithinTimeRange: v.pipe(
        v.record(v.string(), GoogleCloudDatacatalogV1UsageStatsSchema),
        v.description(
          'Output only. BigQuery usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D"}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'The set of all usage signals that Data Catalog stores. Note: Usually, these signals are updated daily. In rare cases, an update may fail but will be performed again on the next day.',
  ),
)

export type GoogleCloudDatacatalogV1UsageSignal = v.InferOutput<
  typeof GoogleCloudDatacatalogV1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1EntrySchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDateShardedSpec: v.pipe(
        GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema,
        v.description(
          'Output only. Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
        ),
        v.metadata({ readOnly: true }),
      ),
      bigqueryTableSpec: v.pipe(
        GoogleCloudDatacatalogV1BigQueryTableSpecSchema,
        v.description(
          'Output only. Specification that applies to a BigQuery table. Valid only for entries with the `TABLE` type.',
        ),
        v.metadata({ readOnly: true }),
      ),
      businessContext: v.pipe(
        GoogleCloudDatacatalogV1BusinessContextSchema,
        v.description('Business Context of the entry. Not supported for BigQuery datasets'),
      ),
      cloudBigtableSystemSpec: v.pipe(
        GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema,
        v.description(
          'Specification that applies to Cloud Bigtable system. Only settable when `integrated_system` is equal to `CLOUD_BIGTABLE`',
        ),
      ),
      dataSource: v.pipe(
        GoogleCloudDatacatalogV1DataSourceSchema,
        v.description('Output only. Physical location of the entry.'),
        v.metadata({ readOnly: true }),
      ),
      dataSourceConnectionSpec: v.pipe(
        GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema,
        v.description(
          'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type.',
        ),
      ),
      databaseTableSpec: v.pipe(
        GoogleCloudDatacatalogV1DatabaseTableSpecSchema,
        v.description(
          'Specification that applies to a table resource. Valid only for entries with the `TABLE` or `EXPLORE` type.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Entry description that can consist of several sentences or paragraphs that describe entry contents. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). The maximum size is 2000 bytes when encoded in UTF-8. Default value is an empty string.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Display name of an entry. The maximum size is 500 bytes when encoded in UTF-8. Default value is an empty string.',
        ),
      ),
      filesetSpec: v.pipe(
        GoogleCloudDatacatalogV1FilesetSpecSchema,
        v.description(
          'Specification that applies to a fileset resource. Valid only for entries with the `FILESET` type.',
        ),
      ),
      fullyQualifiedName: v.pipe(
        v.string(),
        v.description(
          '[Fully Qualified Name (FQN)](https://cloud.google.com//data-catalog/docs/fully-qualified-names) of the resource. Set automatically for entries representing resources from synced systems. Settable only during creation, and read-only later. Can be used for search and lookup of the entries. ',
        ),
      ),
      gcsFilesetSpec: v.pipe(
        GoogleCloudDatacatalogV1GcsFilesetSpecSchema,
        v.description(
          'Specification that applies to a Cloud Storage fileset. Valid only for entries with the `FILESET` type.',
        ),
      ),
      integratedSystem: v.pipe(
        v.picklist([
          'INTEGRATED_SYSTEM_UNSPECIFIED',
          'BIGQUERY',
          'CLOUD_PUBSUB',
          'DATAPROC_METASTORE',
          'DATAPLEX',
          'CLOUD_SPANNER',
          'CLOUD_BIGTABLE',
          'CLOUD_SQL',
          'LOOKER',
        ]),
        v.description(
          "Output only. Indicates the entry's source system that Data Catalog integrates with, such as BigQuery, Pub/Sub, or Dataproc Metastore.",
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cloud labels attached to the entry. In Data Catalog, you can create and modify labels attached only to custom entries. Synced entries have unmodifiable labels that come from the source system.',
        ),
      ),
      linkedResource: v.pipe(
        v.string(),
        v.description(
          'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [Full Resource Name] (https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: `//bigquery.googleapis.com/projects/{PROJECT_ID}/datasets/{DATASET_ID}/tables/{TABLE_ID}` Output only when the entry is one of the types in the `EntryType` enum. For entries with a `user_specified_type`, this field is optional and defaults to an empty string. The resource string must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), periods (.), colons (:), slashes (/), dashes (-), and hashes (#). The maximum size is 200 bytes when encoded in UTF-8.',
        ),
      ),
      lookerSystemSpec: v.pipe(
        GoogleCloudDatacatalogV1LookerSystemSpecSchema,
        v.description(
          'Specification that applies to Looker sysstem. Only settable when `user_specified_system` is equal to `LOOKER`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of an entry in URL format. Note: The entry itself and its child resources might not be stored in the location specified in its name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      personalDetails: v.pipe(
        GoogleCloudDatacatalogV1PersonalDetailsSchema,
        v.description(
          'Output only. Additional information related to the entry. Private to the current user.',
        ),
        v.metadata({ readOnly: true }),
      ),
      routineSpec: v.pipe(
        GoogleCloudDatacatalogV1RoutineSpecSchema,
        v.description(
          'Specification that applies to a user-defined function or procedure. Valid only for entries with the `ROUTINE` type.',
        ),
      ),
      schema: v.pipe(
        GoogleCloudDatacatalogV1SchemaSchema,
        v.description('Schema of the entry. An entry might not have any schema attached to it.'),
      ),
      serviceSpec: v.pipe(
        GoogleCloudDatacatalogV1ServiceSpecSchema,
        v.description('Specification that applies to a Service resource.'),
      ),
      sourceSystemTimestamps: v.pipe(
        GoogleCloudDatacatalogV1SystemTimestampsSchema,
        v.description(
          'Timestamps from the underlying resource, not from the Data Catalog entry. Output only when the entry has a system listed in the `IntegratedSystem` enum. For entries with `user_specified_system`, this field is optional and defaults to an empty timestamp.',
        ),
      ),
      sqlDatabaseSystemSpec: v.pipe(
        GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema,
        v.description(
          'Specification that applies to a relational database system. Only settable when `user_specified_system` is equal to `SQL_DATABASE`',
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of the entry. Only used for entries with types listed in the `EntryType` enum. Currently, only `FILESET` enum value is allowed. All other entries created in Data Catalog must use the `user_specified_type`.',
        ),
      ),
      usageSignal: v.pipe(
        GoogleCloudDatacatalogV1UsageSignalSchema,
        v.description('Resource usage statistics.'),
      ),
      userSpecifiedSystem: v.pipe(
        v.string(),
        v.description(
          "Indicates the entry's source system that Data Catalog doesn't automatically integrate with. The `user_specified_system` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
        ),
      ),
      userSpecifiedType: v.pipe(
        v.string(),
        v.description(
          "Custom entry type that doesn't match any of the values allowed for input and listed in the `EntryType` enum. When creating an entry, first check the type values in the enum. If there are no appropriate types for the new entry, provide a custom value, for example, `my_special_type`. The `user_specified_type` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
        ),
      ),
    }),
  ),
  v.description(
    'Entry metadata. A Data Catalog entry represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic) or outside of it. You can use the `linked_resource` field in the entry resource to refer to the original resource ID of the source system. An entry resource contains resource details, for example, its schema. Additionally, you can attach flexible metadata to an entry in the form of a Tag.',
  ),
)

export type GoogleCloudDatacatalogV1Entry = v.InferOutput<
  typeof GoogleCloudDatacatalogV1EntrySchema
>

export const GoogleCloudDatacatalogV1TaggedEntrySchema = v.pipe(
  v.partial(
    v.object({
      absentTags: v.pipe(
        v.array(GoogleCloudDatacatalogV1TagSchema),
        v.description(
          'Optional. Tags that should be deleted from the Data Catalog. Caller should populate template name and column only.',
        ),
      ),
      presentTags: v.pipe(
        v.array(GoogleCloudDatacatalogV1TagSchema),
        v.description(
          'Optional. Tags that should be ingested into the Data Catalog. Caller should populate template name, column and fields.',
        ),
      ),
      v1Entry: v.pipe(
        GoogleCloudDatacatalogV1EntrySchema,
        v.description('Non-encrypted Data Catalog v1 Entry.'),
      ),
    }),
  ),
  v.description(
    'Wrapper containing Entry and information about Tags that should and should not be attached to it.',
  ),
)

export type GoogleCloudDatacatalogV1TaggedEntry = v.InferOutput<
  typeof GoogleCloudDatacatalogV1TaggedEntrySchema
>

export const GoogleCloudDatacatalogV1DumpItemSchema = v.pipe(
  v.partial(
    v.object({
      taggedEntry: v.pipe(
        GoogleCloudDatacatalogV1TaggedEntrySchema,
        v.description('Entry and its tags.'),
      ),
    }),
  ),
  v.description('Wrapper for any item that can be contained in the dump.'),
)

export type GoogleCloudDatacatalogV1DumpItem = v.InferOutput<
  typeof GoogleCloudDatacatalogV1DumpItemSchema
>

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

export const GoogleCloudDatacatalogV1ImportEntriesMetadataSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(StatusSchema),
        v.description(
          'Partial errors that are encountered during the ImportEntries operation. There is no guarantee that all the encountered errors are reported. However, if no errors are reported, it means that no errors were encountered.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'IMPORT_STATE_UNSPECIFIED',
          'IMPORT_QUEUED',
          'IMPORT_IN_PROGRESS',
          'IMPORT_DONE',
          'IMPORT_OBSOLETE',
        ]),
        v.description('State of the import operation.'),
      ),
    }),
  ),
  v.description('Metadata message for long-running operation returned by the ImportEntries.'),
)

export type GoogleCloudDatacatalogV1ImportEntriesMetadata = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ImportEntriesMetadataSchema
>

export const GoogleCloudDatacatalogV1ImportEntriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      deletedEntriesCount: v.pipe(
        v.string(),
        v.description('Number of entries deleted as a result of import operation.'),
      ),
      upsertedEntriesCount: v.pipe(
        v.string(),
        v.description(
          'Cumulative number of entries created and entries updated as a result of import operation.',
        ),
      ),
    }),
  ),
  v.description('Response message for long-running operation returned by the ImportEntries.'),
)

export type GoogleCloudDatacatalogV1ImportEntriesResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ImportEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.record(v.string(), StatusSchema),
        v.description(
          'Maps the name of each tagged column (or empty string for a sole entry) to tagging operation status.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'RECONCILIATION_STATE_UNSPECIFIED',
          'RECONCILIATION_QUEUED',
          'RECONCILIATION_IN_PROGRESS',
          'RECONCILIATION_DONE',
        ]),
        v.description('State of the reconciliation operation.'),
      ),
    }),
  ),
  v.description('Long-running operation metadata message returned by the ReconcileTags.'),
)

export type GoogleCloudDatacatalogV1ReconcileTagsMetadata = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      createdTagsCount: v.pipe(v.string(), v.description('Number of tags created in the request.')),
      deletedTagsCount: v.pipe(v.string(), v.description('Number of tags deleted in the request.')),
      updatedTagsCount: v.pipe(v.string(), v.description('Number of tags updated in the request.')),
    }),
  ),
  v.description('Long-running operation response message returned by ReconcileTags.'),
)

export type GoogleCloudDatacatalogV1ReconcileTagsResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1ReconcileTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema = v.pipe(
  v.partial(
    v.object({
      dataset: v.pipe(
        v.string(),
        v.description(
          'Output only. The Data Catalog resource name of the dataset entry the current table belongs to, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      shardCount: v.pipe(
        v.string(),
        v.description('Output only. Total number of shards.'),
        v.metadata({ readOnly: true }),
      ),
      tablePrefix: v.pipe(
        v.string(),
        v.description(
          'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`, for example, for shard `MyTable20180101`, the `table_prefix` is `MyTable`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Spec for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding',
  ),
)

export type GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1beta1TableSpecSchema = v.pipe(
  v.partial(
    v.object({
      groupedEntry: v.pipe(
        v.string(),
        v.description(
          'Output only. If the table is a dated shard, i.e., with name pattern `[prefix]YYYYMMDD`, `grouped_entry` is the Data Catalog resource name of the date sharded grouped entry, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`. Otherwise, `grouped_entry` is empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Normal BigQuery table spec.'),
)

export type GoogleCloudDatacatalogV1beta1TableSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TableSpecSchema
>

export const GoogleCloudDatacatalogV1beta1ViewSpecSchema = v.pipe(
  v.partial(
    v.object({
      viewQuery: v.pipe(
        v.string(),
        v.description('Output only. The query that defines the table view.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Table view specification.'),
)

export type GoogleCloudDatacatalogV1beta1ViewSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ViewSpecSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema = v.pipe(
  v.partial(
    v.object({
      tableSourceType: v.pipe(
        v.picklist([
          'TABLE_SOURCE_TYPE_UNSPECIFIED',
          'BIGQUERY_VIEW',
          'BIGQUERY_TABLE',
          'BIGQUERY_MATERIALIZED_VIEW',
        ]),
        v.description('Output only. The table source type.'),
        v.metadata({ readOnly: true }),
      ),
      tableSpec: v.pipe(
        GoogleCloudDatacatalogV1beta1TableSpecSchema,
        v.description(
          'Spec of a BigQuery table. This field should only be populated if `table_source_type` is `BIGQUERY_TABLE`.',
        ),
      ),
      viewSpec: v.pipe(
        GoogleCloudDatacatalogV1beta1ViewSpecSchema,
        v.description(
          'Table view specification. This field should only be populated if `table_source_type` is `BIGQUERY_VIEW`.',
        ),
      ),
    }),
  ),
  v.description('Describes a BigQuery table.'),
)

export type GoogleCloudDatacatalogV1beta1BigQueryTableSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema
>

type GoogleCloudDatacatalogV1beta1ColumnSchemaType = {
  column?: string | undefined
  description?: string | undefined
  mode?: string | undefined
  subcolumns?: GoogleCloudDatacatalogV1beta1ColumnSchemaType[] | undefined
  type?: string | undefined
}

export const GoogleCloudDatacatalogV1beta1ColumnSchemaSchema: v.GenericSchema<GoogleCloudDatacatalogV1beta1ColumnSchemaType> =
  v.pipe(
    v.partial(
      v.object({
        column: v.pipe(v.string(), v.description('Required. Name of the column.')),
        description: v.pipe(
          v.string(),
          v.description('Optional. Description of the column. Default value is an empty string.'),
        ),
        mode: v.pipe(
          v.string(),
          v.description(
            "Optional. A column's mode indicates whether the values in this column are required, nullable, etc. Only `NULLABLE`, `REQUIRED` and `REPEATED` are supported. Default mode is `NULLABLE`.",
          ),
        ),
        subcolumns: v.pipe(
          v.array(v.lazy(() => GoogleCloudDatacatalogV1beta1ColumnSchemaSchema)),
          v.description(
            'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
          ),
        ),
        type: v.pipe(v.string(), v.description('Required. Type of the column.')),
      }),
    ),
    v.description(
      'Representation of a column within a schema. Columns could be nested inside other columns.',
    ),
  )

export type GoogleCloudDatacatalogV1beta1ColumnSchema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1beta1SystemTimestampsSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('The creation time of the resource within the given system.'),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The expiration time of the resource within the given system. Currently only apllicable to BigQuery resources.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('The last-modified time of the resource within the given system.'),
      ),
    }),
  ),
  v.description('Timestamps about this resource according to a particular system.'),
)

export type GoogleCloudDatacatalogV1beta1SystemTimestamps = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFileSpecSchema = v.pipe(
  v.partial(
    v.object({
      filePath: v.pipe(
        v.string(),
        v.description('Required. The full file path. Example: `gs://bucket_name/a/b.txt`.'),
      ),
      gcsTimestamps: v.pipe(
        GoogleCloudDatacatalogV1beta1SystemTimestampsSchema,
        v.description('Output only. Timestamps about the Cloud Storage file.'),
        v.metadata({ readOnly: true }),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description('Output only. The size of the file, in bytes.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Specifications of a single file in Cloud Storage.'),
)

export type GoogleCloudDatacatalogV1beta1GcsFileSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema = v.pipe(
  v.partial(
    v.object({
      filePatterns: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Patterns to identify a set of files in Google Cloud Storage. See [Cloud Storage documentation](https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames) for more information. Note that bucket wildcards are currently not supported. Examples of valid file_patterns: * `gs://bucket_name/dir/*`: matches all files within `bucket_name/dir` directory. * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` spanning all subdirectories. * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to provide more powerful matches, for example: * `gs://bucket_name/[a-m]??.j*g`',
        ),
      ),
      sampleGcsFileSpecs: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1GcsFileSpecSchema),
        v.description(
          'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes a Cloud Storage fileset entry.'),
)

export type GoogleCloudDatacatalogV1beta1GcsFilesetSpec = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1beta1SchemaSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1ColumnSchemaSchema),
        v.description(
          'Required. Schema of columns. A maximum of 10,000 columns and sub-columns can be specified.',
        ),
      ),
    }),
  ),
  v.description('Represents a schema (e.g. BigQuery, GoogleSQL, Avro schema).'),
)

export type GoogleCloudDatacatalogV1beta1Schema = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SchemaSchema
>

export const GoogleCloudDatacatalogV1beta1UsageStatsSchema = v.pipe(
  v.partial(
    v.object({
      totalCancellations: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The number of times that the underlying entry was attempted to be used but was cancelled by the user.',
        ),
      ),
      totalCompletions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The number of times that the underlying entry was successfully used.'),
      ),
      totalExecutionTimeForCompletionsMillis: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Total time spent (in milliseconds) during uses the resulted in completions.',
        ),
      ),
      totalFailures: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The number of times that the underlying entry was attempted to be used but failed.',
        ),
      ),
    }),
  ),
  v.description(
    "Detailed counts on the entry's usage. Caveats: - Only BigQuery tables have usage stats - The usage stats only include BigQuery query jobs - The usage stats might be underestimated, e.g. wildcard table references are not yet counted in usage computation https://cloud.google.com/bigquery/docs/querying-wildcard-tables",
  ),
)

export type GoogleCloudDatacatalogV1beta1UsageStats = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1beta1UsageSignalSchema = v.pipe(
  v.partial(
    v.object({
      updateTime: v.pipe(
        v.string(),
        v.description('The timestamp of the end of the usage statistics duration.'),
      ),
      usageWithinTimeRange: v.pipe(
        v.record(v.string(), GoogleCloudDatacatalogV1beta1UsageStatsSchema),
        v.description(
          'Usage statistics over each of the pre-defined time ranges, supported strings for time ranges are {"24H", "7D", "30D"}.',
        ),
      ),
    }),
  ),
  v.description('The set of all usage signals that we store in Data Catalog.'),
)

export type GoogleCloudDatacatalogV1beta1UsageSignal = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1beta1EntrySchema = v.pipe(
  v.partial(
    v.object({
      bigqueryDateShardedSpec: v.pipe(
        GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema,
        v.description(
          'Specification for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding.',
        ),
      ),
      bigqueryTableSpec: v.pipe(
        GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema,
        v.description(
          'Specification that applies to a BigQuery table. This is only valid on entries of type `TABLE`.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Entry description, which can consist of several sentences or paragraphs that describe entry contents. Default value is an empty string.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Display information such as title and description. A short name to identify the entry, for example, "Analytics Data - Jan 2011". Default value is an empty string.',
        ),
      ),
      gcsFilesetSpec: v.pipe(
        GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema,
        v.description(
          'Specification that applies to a Cloud Storage fileset. This is only valid on entries of type FILESET.',
        ),
      ),
      integratedSystem: v.pipe(
        v.picklist(['INTEGRATED_SYSTEM_UNSPECIFIED', 'BIGQUERY', 'CLOUD_PUBSUB']),
        v.description(
          "Output only. This field indicates the entry's source system that Data Catalog integrates with, such as BigQuery or Pub/Sub.",
        ),
        v.metadata({ readOnly: true }),
      ),
      linkedResource: v.pipe(
        v.string(),
        v.description(
          'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [full name of the resource](https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: * //bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty string.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The Data Catalog resource name of the entry in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id}/entries/{entry_id} Note that this Entry and its child resources may not actually be stored in the location in this name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      schema: v.pipe(
        GoogleCloudDatacatalogV1beta1SchemaSchema,
        v.description('Schema of the entry. An entry might not have any schema attached to it.'),
      ),
      sourceSystemTimestamps: v.pipe(
        GoogleCloudDatacatalogV1beta1SystemTimestampsSchema,
        v.description(
          'Output only. Timestamps about the underlying resource, not about this Data Catalog entry. Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty timestamp.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['ENTRY_TYPE_UNSPECIFIED', 'TABLE', 'MODEL', 'DATA_STREAM', 'FILESET']),
        v.description(
          'The type of the entry. Only used for Entries with types in the EntryType enum.',
        ),
      ),
      usageSignal: v.pipe(
        GoogleCloudDatacatalogV1beta1UsageSignalSchema,
        v.description('Output only. Statistics on the usage level of the resource.'),
        v.metadata({ readOnly: true }),
      ),
      userSpecifiedSystem: v.pipe(
        v.string(),
        v.description(
          "This field indicates the entry's source system that Data Catalog does not integrate with. `user_specified_system` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long.",
        ),
      ),
      userSpecifiedType: v.pipe(
        v.string(),
        v.description(
          'Entry type if it does not fit any of the input-allowed values listed in `EntryType` enum above. When creating an entry, users should check the enum values first, if nothing matches the entry to be created, then provide a custom value, for example "my_special_type". `user_specified_type` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long. Currently, only FILESET enum value is allowed. All other entries created through Data Catalog must use `user_specified_type`.',
        ),
      ),
    }),
  ),
  v.description(
    'Entry Metadata. A Data Catalog Entry resource represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic), or outside of Google Cloud Platform. Clients can use the `linked_resource` field in the Entry resource to refer to the original resource ID of the source system. An Entry resource contains resource details, such as its schema. An Entry can also be used to attach flexible metadata, such as a Tag.',
  ),
)

export type GoogleCloudDatacatalogV1beta1Entry = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1EntrySchema
>

export const GoogleCloudDatacatalogV1beta1EntryGroupSchema = v.pipe(
  v.partial(
    v.object({
      dataCatalogTimestamps: v.pipe(
        GoogleCloudDatacatalogV1beta1SystemTimestampsSchema,
        v.description(
          'Output only. Timestamps about this EntryGroup. Default value is empty timestamps.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Entry group description, which can consist of several sentences or paragraphs that describe entry group contents. Default value is an empty string.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'A short name to identify the entry group, for example, "analytics data - jan 2011". Default value is an empty string.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the entry group in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id} Note that this EntryGroup and its child resources may not actually be stored in the location in this name.',
        ),
      ),
    }),
  ),
  v.description(
    'EntryGroup Metadata. An EntryGroup resource represents a logical grouping of zero or more Data Catalog Entry resources.',
  ),
)

export type GoogleCloudDatacatalogV1beta1EntryGroup = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1EntryGroupSchema
>

type GoogleCloudDatacatalogV1beta1SerializedPolicyTagType = {
  childPolicyTags?: GoogleCloudDatacatalogV1beta1SerializedPolicyTagType[] | undefined
  description?: string | undefined
  displayName?: string | undefined
  policyTag?: string | undefined
}

export const GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema: v.GenericSchema<GoogleCloudDatacatalogV1beta1SerializedPolicyTagType> =
  v.pipe(
    v.partial(
      v.object({
        childPolicyTags: v.pipe(
          v.array(v.lazy(() => GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema)),
          v.description('Children of the policy tag if any.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Description of the serialized policy tag. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. Display name of the policy tag. Max 200 bytes when encoded in UTF-8.',
          ),
        ),
        policyTag: v.pipe(
          v.string(),
          v.description(
            'Resource name of the policy tag. This field will be ignored when calling ImportTaxonomies.',
          ),
        ),
      }),
    ),
    v.description('Message representing one policy tag when exported as a nested proto.'),
  )

export type GoogleCloudDatacatalogV1beta1SerializedPolicyTag = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema = v.pipe(
  v.partial(
    v.object({
      activatedPolicyTypes: v.pipe(
        v.array(v.picklist(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL'])),
        v.description('A list of policy types that are activated for a taxonomy.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the serialized taxonomy. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. Display name of the taxonomy. Max 200 bytes when encoded in UTF-8.',
        ),
      ),
      policyTags: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema),
        v.description('Top level policy tags associated with the taxonomy if any.'),
      ),
    }),
  ),
  v.description(
    'Message capturing a taxonomy and its policy tag hierarchy as a nested proto. Used for taxonomy import/export and mutation.',
  ),
)

export type GoogleCloudDatacatalogV1beta1SerializedTaxonomy = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      taxonomies: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema),
        v.description('List of taxonomies and policy tags in a tree structure.'),
      ),
    }),
  ),
  v.description('Response message for ExportTaxonomies.'),
)

export type GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema = v.partial(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description('Required. The display name of the enum value. Must not be an empty string.'),
    ),
  }),
)

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValue = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema = v.partial(
  v.object({
    allowedValues: v.array(GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema),
  }),
)

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumType = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeSchema = v.partial(
  v.object({
    enumType: v.pipe(
      GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema,
      v.description('Represents an enum type.'),
    ),
    primitiveType: v.pipe(
      v.picklist(['PRIMITIVE_TYPE_UNSPECIFIED', 'DOUBLE', 'STRING', 'BOOL', 'TIMESTAMP']),
      v.description('Represents primitive types - string, bool etc.'),
    ),
  }),
)

export type GoogleCloudDatacatalogV1beta1FieldType = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeSchema
>

export const GoogleCloudDatacatalogV1beta1InlineSourceSchema = v.pipe(
  v.partial(
    v.object({
      taxonomies: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema),
        v.description('Required. Taxonomies to be imported.'),
      ),
    }),
  ),
  v.description('Inline source used for taxonomies import.'),
)

export type GoogleCloudDatacatalogV1beta1InlineSource = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1InlineSourceSchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema = v.pipe(
  v.partial(
    v.object({
      inlineSource: v.pipe(
        GoogleCloudDatacatalogV1beta1InlineSourceSchema,
        v.description('Inline source used for taxonomies to be imported.'),
      ),
    }),
  ),
  v.description('Request message for ImportTaxonomies.'),
)

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(v.string(), v.description('P4SA Identity of the service.')),
      name: v.pipe(
        v.picklist([
          'MANAGING_SYSTEM_UNSPECIFIED',
          'MANAGING_SYSTEM_DATAPLEX',
          'MANAGING_SYSTEM_OTHER',
        ]),
        v.description('The Google Cloud service name.'),
      ),
    }),
  ),
  v.description('The source system of the Taxonomy.'),
)

export type GoogleCloudDatacatalogV1beta1TaxonomyService = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomySchema = v.pipe(
  v.partial(
    v.object({
      activatedPolicyTypes: v.pipe(
        v.array(v.picklist(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL'])),
        v.description(
          'Optional. A list of policy types that are activated for this taxonomy. If not set, defaults to an empty list.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of this taxonomy. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. User defined name of this taxonomy. It must: contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8. The taxonomy display name must be unique within an organization.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of this taxonomy, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{id}".',
        ),
        v.metadata({ readOnly: true }),
      ),
      policyTagCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of policy tags contained in this taxonomy.'),
        v.metadata({ readOnly: true }),
      ),
      service: v.pipe(
        GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema,
        v.description(
          "Output only. Identity of the service which owns the Taxonomy. This field is only populated when the taxonomy is created by a Google Cloud service. Currently only 'DATAPLEX' is supported.",
        ),
        v.metadata({ readOnly: true }),
      ),
      taxonomyTimestamps: v.pipe(
        GoogleCloudDatacatalogV1beta1SystemTimestampsSchema,
        v.description(
          'Output only. Timestamps about this taxonomy. Only create_time and update_time are used.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A taxonomy is a collection of policy tags that classify data along a common axis. For instance a data *sensitivity* taxonomy could contain policy tags denoting PII such as age, zipcode, and SSN. A data *origin* taxonomy could contain policy tags to distinguish user data, employee data, partner data, public data.',
  ),
)

export type GoogleCloudDatacatalogV1beta1Taxonomy = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      taxonomies: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1TaxonomySchema),
        v.description('Taxonomies that were imported.'),
      ),
    }),
  ),
  v.description('Response message for ImportTaxonomies.'),
)

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1EntrySchema),
        v.description('Entry details.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListEntries.'),
)

export type GoogleCloudDatacatalogV1beta1ListEntriesResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      entryGroups: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1EntryGroupSchema),
        v.description('EntryGroup details.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListEntryGroups.'),
)

export type GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1PolicyTagSchema = v.pipe(
  v.partial(
    v.object({
      childPolicyTags: v.pipe(
        v.array(v.string()),
        v.description('Output only. Resource names of child policy tags of this policy tag.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of this policy tag, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{taxonomy_id}/policyTags/{id}".',
        ),
        v.metadata({ readOnly: true }),
      ),
      parentPolicyTag: v.pipe(
        v.string(),
        v.description(
          'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
        ),
      ),
    }),
  ),
  v.description(
    'Denotes one policy tag in a taxonomy (e.g. ssn). Policy Tags can be defined in a hierarchy. For example, consider the following hierarchy: Geolocation -> (LatLong, City, ZipCode). PolicyTag "Geolocation" contains three child policy tags: "LatLong", "City", and "ZipCode".',
  ),
)

export type GoogleCloudDatacatalogV1beta1PolicyTag = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1PolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      policyTags: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1PolicyTagSchema),
        v.description('The policy tags that are in the requested taxonomy.'),
      ),
    }),
  ),
  v.description('Response message for ListPolicyTags.'),
)

export type GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the enum value.')),
    }),
  ),
  v.description('Holds an enum value.'),
)

export type GoogleCloudDatacatalogV1beta1TagFieldEnumValue = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(
        v.boolean(),
        v.description('Holds the value for a tag field with boolean type.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of this field.'),
        v.metadata({ readOnly: true }),
      ),
      doubleValue: v.pipe(
        v.number(),
        v.description('Holds the value for a tag field with double type.'),
      ),
      enumValue: v.pipe(
        GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema,
        v.description(
          'Holds the value for a tag field with enum type. This value must be one of the allowed values in the definition of this enum.',
        ),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. The order of this field with respect to other fields in this tag. It can be set in Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
        ),
        v.metadata({ readOnly: true }),
      ),
      stringValue: v.pipe(
        v.string(),
        v.description('Holds the value for a tag field with string type.'),
      ),
      timestampValue: v.pipe(
        v.string(),
        v.description('Holds the value for a tag field with timestamp type.'),
      ),
    }),
  ),
  v.description('Contains the value and supporting information for a field within a Tag.'),
)

export type GoogleCloudDatacatalogV1beta1TagField = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TagFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(
        v.string(),
        v.description(
          'Resources like Entry can have schemas associated with them. This scope allows users to attach tags to an individual column based on that schema. For attaching a tag to a nested column, use `.` to separate the column names. Example: * `outer_column.inner_column`',
        ),
      ),
      fields: v.pipe(
        v.record(v.string(), GoogleCloudDatacatalogV1beta1TagFieldSchema),
        v.description(
          "Required. This maps the ID of a tag field to the value of and additional information about that field. Valid field IDs are defined by the tag's template. A tag must have at least 1 field and at most 500 fields.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the tag in URL format. Example: * projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}/tags/{tag_id} where `tag_id` is a system-generated identifier. Note that this Tag may not actually be stored in the location in this name.',
        ),
      ),
      template: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the tag template that this tag uses. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} This field cannot be modified after creation.',
        ),
      ),
      templateDisplayName: v.pipe(
        v.string(),
        v.description('Output only. The display name of the tag template.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Tags are used to attach custom metadata to Data Catalog resources. Tags conform to the specifications within their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
  ),
)

export type GoogleCloudDatacatalogV1beta1Tag = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TagSchema
>

export const GoogleCloudDatacatalogV1beta1ListTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
        ),
      ),
      tags: v.pipe(v.array(GoogleCloudDatacatalogV1beta1TagSchema), v.description('Tag details.')),
    }),
  ),
  v.description('Response message for ListTags.'),
)

export type GoogleCloudDatacatalogV1beta1ListTagsResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ListTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      taxonomies: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1TaxonomySchema),
        v.description('Taxonomies that the project contains.'),
      ),
    }),
  ),
  v.description('Response message for ListTaxonomies.'),
)

export type GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema = v.pipe(
  v.partial(
    v.object({
      newEnumValueDisplayName: v.pipe(
        v.string(),
        v.description(
          'Required. The new display name of the enum value. For example, `my_new_enum_value`.',
        ),
      ),
    }),
  ),
  v.description('Request message for RenameTagTemplateFieldEnumValue.'),
)

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequest = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema
>

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema = v.pipe(
  v.partial(
    v.object({
      newTagTemplateFieldId: v.pipe(
        v.string(),
        v.description(
          'Required. The new ID of this tag template field. For example, `my_new_field`.',
        ),
      ),
    }),
  ),
  v.description('Request message for RenameTagTemplateField.'),
)

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequest = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema = v.pipe(
  v.partial(
    v.object({
      includeGcpPublicDatasets: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, include Google Cloud public datasets in the search results. Info on Google Cloud public datasets is available at https://cloud.google.com/public-datasets/. By default, Google Cloud public datasets are excluded.',
        ),
      ),
      includeOrgIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of organization IDs to search within. To find your organization ID, follow instructions in https://cloud.google.com/resource-manager/docs/creating-managing-organization.',
        ),
      ),
      includeProjectIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of project IDs to search within. To learn more about the distinction between project names/IDs/numbers, go to https://cloud.google.com/docs/overview/#projects.',
        ),
      ),
      restrictedLocations: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The list of locations to search within. 1. If empty, search will be performed in all locations; 2. If any of the locations are NOT in the valid locations list, error will be returned; 3. Otherwise, search only the given locations for matching results. Typical usage is to leave this field empty. When a location is unreachable as returned in the `SearchCatalogResponse.unreachable` field, users can repeat the search request with this parameter set to get additional information on the error. Valid locations: * asia-east1 * asia-east2 * asia-northeast1 * asia-northeast2 * asia-northeast3 * asia-south1 * asia-southeast1 * australia-southeast1 * eu * europe-north1 * europe-west1 * europe-west2 * europe-west3 * europe-west4 * europe-west6 * global * northamerica-northeast1 * southamerica-east1 * us * us-central1 * us-east1 * us-east4 * us-west1 * us-west2',
        ),
      ),
    }),
  ),
  v.description('The criteria that select the subspace used for query matching.'),
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequestScope = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema = v.pipe(
  v.partial(
    v.object({
      orderBy: v.pipe(
        v.string(),
        v.description(
          'Specifies the ordering of results, currently supported case-sensitive choices are: * `relevance`, only supports descending * `last_modified_timestamp [asc|desc]`, defaults to descending if not specified * `default` that can only be descending If not specified, defaults to `relevance` descending.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of results in the search page. If <=0 then defaults to 10. Max limit for page_size is 1000. Throws an invalid argument for page_size > 1000.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. Pagination token returned in an earlier SearchCatalogResponse.next_page_token, which indicates that this is a continuation of a prior SearchCatalogRequest call, and that the system should return the next page of data. If empty, the first page is returned.',
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'Optional. The query string in search query syntax. An empty query string will result in all data assets (in the specified scope) that the user has access to. Query strings can be simple as "x" or more qualified as: * name:x * column:x * description:y Note: Query tokens need to have a minimum of 3 characters for substring matching to work correctly. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
        ),
      ),
      scope: v.pipe(
        GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema,
        v.description(
          'Required. The scope of this search request. A `scope` that has empty `include_org_ids`, `include_project_ids` AND false `include_gcp_public_datasets` is considered invalid. Data Catalog will return an error in such a case.',
        ),
      ),
    }),
  ),
  v.description('Request message for SearchCatalog.'),
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequest = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema = v.pipe(
  v.partial(
    v.object({
      linkedResource: v.pipe(
        v.string(),
        v.description(
          'The full name of the cloud resource the entry belongs to. See: https://cloud.google.com/apis/design/resource_names#full_resource_name. Example: * `//bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId`',
        ),
      ),
      modifyTime: v.pipe(
        v.string(),
        v.description('Last-modified timestamp of the entry from the managing system.'),
      ),
      relativeResourceName: v.pipe(
        v.string(),
        v.description(
          'The relative resource name of the resource in URL format. Examples: * `projects/{project_id}/locations/{location_id}/entryGroups/{entry_group_id}/entries/{entry_id}` * `projects/{project_id}/tagTemplates/{tag_template_id}`',
        ),
      ),
      searchResultSubtype: v.pipe(
        v.string(),
        v.description(
          'Sub-type of the search result. This is a dot-delimited description of the resource\'s full type, and is the same as the value callers would provide in the "type" search facet. Examples: `entry.table`, `entry.dataStream`, `tagTemplate`.',
        ),
      ),
      searchResultType: v.pipe(
        v.picklist(['SEARCH_RESULT_TYPE_UNSPECIFIED', 'ENTRY', 'TAG_TEMPLATE', 'ENTRY_GROUP']),
        v.description(
          'Type of the search result. This field can be used to determine which Get method to call to fetch the full resource.',
        ),
      ),
    }),
  ),
  v.description(
    'A result that appears in the response of a search request. Each result captures details of one entry that matches the search.',
  ),
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogResult = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('The token that can be used to retrieve the next page of results.'),
      ),
      results: v.pipe(
        v.array(GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema),
        v.description('Search results.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The approximate total number of entries matched by the query.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description(
          'Unreachable locations. Search result does not include data from those locations. Users can get additional information on the error by repeating the search request with a more restrictive parameter -- setting the value for `SearchDataCatalogRequest.scope.restricted_locations`.',
        ),
      ),
    }),
  ),
  v.description('Response message for SearchCatalog.'),
)

export type GoogleCloudDatacatalogV1beta1SearchCatalogResponse = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The description for this field. Defaults to an empty string.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display name for this field. Defaults to an empty string.'),
      ),
      isRequired: v.pipe(
        v.boolean(),
        v.description('Whether this is a required field. Defaults to false.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the tag template field in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template}/fields/{field} Note that this TagTemplateField may not actually be stored in the location in this name.',
        ),
        v.metadata({ readOnly: true }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The order of this field with respect to other fields in this tag template. A higher value indicates a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
        ),
      ),
      type: v.pipe(
        GoogleCloudDatacatalogV1beta1FieldTypeSchema,
        v.description('Required. The type of value this tag field can contain.'),
      ),
    }),
  ),
  v.description('The template for an individual field within a tag template.'),
)

export type GoogleCloudDatacatalogV1beta1TagTemplateField = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('The display name for this template. Defaults to an empty string.'),
      ),
      fields: v.pipe(
        v.record(v.string(), GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema),
        v.description(
          'Required. Map of tag template field IDs to the settings for the field. This map is an exhaustive list of the allowed fields. This map must contain at least one field and at most 500 fields. The keys to this map are tag template field IDs. Field IDs can contain letters (both uppercase and lowercase), numbers (0-9) and underscores (_). Field IDs must be at least 1 character long and at most 64 characters long. Field IDs must start with a letter or underscore.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the tag template in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} Note that this TagTemplate and its child resources may not actually be stored in the location in this name.',
        ),
      ),
    }),
  ),
  v.description(
    'A tag template defines a tag, which can have one or more typed fields. The template is used to create and attach the tag to Google Cloud resources. [Tag template roles](https://cloud.google.com/iam/docs/understanding-roles#data-catalog-roles) provide permissions to create, edit, and use the template. See, for example, the [TagTemplate User](https://cloud.google.com/data-catalog/docs/how-to/template-user) role, which includes permission to use the tag template to tag resources.',
  ),
)

export type GoogleCloudDatacatalogV1beta1TagTemplate = v.InferOutput<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateSchema
>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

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

export const postV1beta1CatalogSearchHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema,
  response: GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema,
})

export const getV1beta1EntriesLookupHandler = defineHandler({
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
      linkedResource: v.string(),
      sqlResource: v.string(),
    }),
  ),
  response: GoogleCloudDatacatalogV1beta1EntrySchema,
})

export const getV1beta1NameHandler = defineHandler({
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
      readMask: v.string(),
    }),
  ),
  response: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
    }),
  ),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
  response: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
})

export const postV1beta1NameRenameHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema,
  response: GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
})

export const getV1beta1ParentEntriesHandler = defineHandler({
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
      readMask: v.string(),
    }),
  ),
  response: GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema,
})

export const postV1beta1ParentEntriesHandler = defineHandler({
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
      entryId: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogV1beta1EntrySchema,
  response: GoogleCloudDatacatalogV1beta1EntrySchema,
})

export const getV1beta1ParentEntryGroupsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema,
})

export const postV1beta1ParentEntryGroupsHandler = defineHandler({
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
      entryGroupId: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogV1beta1EntryGroupSchema,
  response: GoogleCloudDatacatalogV1beta1EntryGroupSchema,
})

export const postV1beta1ParentFieldsHandler = defineHandler({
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
      tagTemplateFieldId: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
  response: GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
})

export const getV1beta1ParentPolicyTagsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema,
})

export const postV1beta1ParentPolicyTagsHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
  response: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
})

export const postV1beta1ParentTagTemplatesHandler = defineHandler({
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
      tagTemplateId: v.string(),
    }),
  ),
  json: GoogleCloudDatacatalogV1beta1TagTemplateSchema,
  response: GoogleCloudDatacatalogV1beta1TagTemplateSchema,
})

export const getV1beta1ParentTagsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogV1beta1ListTagsResponseSchema,
})

export const postV1beta1ParentTagsHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1TagSchema,
  response: GoogleCloudDatacatalogV1beta1TagSchema,
})

export const getV1beta1ParentTaxonomiesHandler = defineHandler({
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
  response: GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema,
})

export const postV1beta1ParentTaxonomiesHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1TaxonomySchema,
  response: GoogleCloudDatacatalogV1beta1TaxonomySchema,
})

export const getV1beta1ParentTaxonomiesExportHandler = defineHandler({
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
      serializedTaxonomies: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      taxonomies: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema,
})

export const postV1beta1ParentTaxonomiesImportHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema,
  response: GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema,
})

export const postV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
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
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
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
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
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
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
