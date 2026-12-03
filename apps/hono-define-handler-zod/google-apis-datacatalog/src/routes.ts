import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = z.infer<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = z
  .object({
    options: GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = z.infer<typeof GetIamPolicyRequestSchema>

export const GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema = z
  .object({
    database: z.string().meta({ description: 'Database name.' }).exactOptional(),
    instanceId: z
      .string()
      .meta({ description: 'Cloud SQL instance ID in the format of `project:location:instance`.' })
      .exactOptional(),
    type: z
      .enum(['DATABASE_TYPE_UNSPECIFIED', 'POSTGRES', 'MYSQL'])
      .meta({ description: 'Type of the Cloud SQL database.' })
      .exactOptional(),
  })
  .meta({ description: 'Specification for the BigQuery connection to a Cloud SQL instance.' })

export type GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpec = z.infer<
  typeof GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema = z
  .object({
    cloudSql: GoogleCloudDatacatalogV1CloudSqlBigQueryConnectionSpecSchema.meta({
      description: 'Specification for the BigQuery connection to a Cloud SQL instance.',
    }).exactOptional(),
    connectionType: z
      .enum(['CONNECTION_TYPE_UNSPECIFIED', 'CLOUD_SQL'])
      .meta({ description: 'The type of the BigQuery connection.' })
      .exactOptional(),
    hasCredential: z
      .boolean()
      .meta({
        description:
          'True if there are credentials attached to the BigQuery connection; false otherwise.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specification for the BigQuery connection.' })

export type GoogleCloudDatacatalogV1BigQueryConnectionSpec = z.infer<
  typeof GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema = z
  .object({
    dataset: z
      .string()
      .meta({
        description:
          'Output only. The Data Catalog resource name of the dataset entry the current table belongs to. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`.',
        readOnly: true,
      })
      .exactOptional(),
    latestShardResource: z
      .string()
      .meta({
        description: 'Output only. BigQuery resource name of the latest shard.',
        readOnly: true,
      })
      .exactOptional(),
    shardCount: z
      .string()
      .meta({ description: 'Output only. Total number of shards.', readOnly: true })
      .exactOptional(),
    tablePrefix: z
      .string()
      .meta({
        description:
          'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`. For example, for the `MyTable20180101` shard, the `table_prefix` is `MyTable`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
  })

export type GoogleCloudDatacatalogV1BigQueryDateShardedSpec = z.infer<
  typeof GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema = z
  .object({
    importedLibraries: z
      .array(z.string())
      .meta({ description: 'Paths of the imported libraries.' })
      .exactOptional(),
  })
  .meta({ description: 'Fields specific for BigQuery routines.' })

export type GoogleCloudDatacatalogV1BigQueryRoutineSpec = z.infer<
  typeof GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema
>

export const GoogleCloudDatacatalogV1TableSpecSchema = z
  .object({
    groupedEntry: z
      .string()
      .meta({
        description:
          'Output only. If the table is date-sharded, that is, it matches the `[prefix]YYYYMMDD` name pattern, this field is the Data Catalog resource name of the date-sharded grouped entry. For example: `projects/{PROJECT_ID}/locations/{LOCATION}/entrygroups/{ENTRY_GROUP_ID}/entries/{ENTRY_ID}`. Otherwise, `grouped_entry` is empty.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Normal BigQuery table specification.' })

export type GoogleCloudDatacatalogV1TableSpec = z.infer<
  typeof GoogleCloudDatacatalogV1TableSpecSchema
>

export const GoogleCloudDatacatalogV1ViewSpecSchema = z
  .object({
    viewQuery: z
      .string()
      .meta({ description: 'Output only. The query that defines the table view.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Table view specification.' })

export type GoogleCloudDatacatalogV1ViewSpec = z.infer<
  typeof GoogleCloudDatacatalogV1ViewSpecSchema
>

export const GoogleCloudDatacatalogV1BigQueryTableSpecSchema = z
  .object({
    tableSourceType: z
      .enum([
        'TABLE_SOURCE_TYPE_UNSPECIFIED',
        'BIGQUERY_VIEW',
        'BIGQUERY_TABLE',
        'BIGQUERY_MATERIALIZED_VIEW',
      ])
      .meta({ description: 'Output only. The table source type.', readOnly: true })
      .exactOptional(),
    tableSpec: GoogleCloudDatacatalogV1TableSpecSchema.meta({
      description:
        'Specification of a BigQuery table. Populated only if the `table_source_type` is `BIGQUERY_TABLE`.',
    }).exactOptional(),
    viewSpec: GoogleCloudDatacatalogV1ViewSpecSchema.meta({
      description:
        'Table view specification. Populated only if the `table_source_type` is `BIGQUERY_VIEW`.',
    }).exactOptional(),
  })
  .meta({ description: 'Describes a BigQuery table.' })

export type GoogleCloudDatacatalogV1BigQueryTableSpec = z.infer<
  typeof GoogleCloudDatacatalogV1BigQueryTableSpecSchema
>

export const GoogleCloudDatacatalogV1ContactsPersonSchema = z
  .object({
    designation: z
      .string()
      .meta({ description: 'Designation of the person, for example, Data Steward.' })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'Email of the person in the format of `john.doe@xyz`, ``, or `John Doe`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A contact person for the entry.' })

export type GoogleCloudDatacatalogV1ContactsPerson = z.infer<
  typeof GoogleCloudDatacatalogV1ContactsPersonSchema
>

export const GoogleCloudDatacatalogV1ContactsSchema = z
  .object({
    people: z
      .array(GoogleCloudDatacatalogV1ContactsPersonSchema)
      .meta({ description: 'The list of contact people for the entry.' })
      .exactOptional(),
  })
  .meta({ description: 'Contact people for the entry.' })

export type GoogleCloudDatacatalogV1Contacts = z.infer<
  typeof GoogleCloudDatacatalogV1ContactsSchema
>

export const GoogleCloudDatacatalogV1EntryOverviewSchema = z
  .object({
    overview: z
      .string()
      .meta({
        description:
          'Entry overview with support for rich text. The overview must only contain Unicode characters, and should be formatted using HTML. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entry overview fields for rich text descriptions of entries.' })

export type GoogleCloudDatacatalogV1EntryOverview = z.infer<
  typeof GoogleCloudDatacatalogV1EntryOverviewSchema
>

export const GoogleCloudDatacatalogV1BusinessContextSchema = z
  .object({
    contacts: GoogleCloudDatacatalogV1ContactsSchema.meta({
      description: 'Contact people for the entry.',
    }).exactOptional(),
    entryOverview: GoogleCloudDatacatalogV1EntryOverviewSchema.meta({
      description: 'Entry overview fields for rich text descriptions of entries.',
    }).exactOptional(),
  })
  .meta({ description: 'Business Context of the entry.' })

export type GoogleCloudDatacatalogV1BusinessContext = z.infer<
  typeof GoogleCloudDatacatalogV1BusinessContextSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema = z
  .object({
    displayName: z.string().meta({ description: 'Name of the cluster.' }).exactOptional(),
    linkedResource: z
      .string()
      .meta({ description: 'A link back to the parent resource, in this case Instance.' })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'Location of the cluster, typically a Cloud zone.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type of the resource. For a cluster this would be "CLUSTER".' })
      .exactOptional(),
  })
  .meta({ description: 'Spec that applies to clusters of an Instance of Cloud Bigtable.' })

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpec = z.infer<
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema = z
  .object({
    cloudBigtableClusterSpecs: z
      .array(GoogleCloudDatacatalogV1CloudBigtableInstanceSpecCloudBigtableClusterSpecSchema)
      .meta({ description: 'The list of clusters for the Instance.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to Instance entries that are part of `CLOUD_BIGTABLE` system. (user_specified_type)',
  })

export type GoogleCloudDatacatalogV1CloudBigtableInstanceSpec = z.infer<
  typeof GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema
>

export const GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema = z
  .object({
    instanceDisplayName: z
      .string()
      .meta({
        description:
          'Display name of the Instance. This is user specified and different from the resource name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to all entries that are part of `CLOUD_BIGTABLE` system (user_specified_type)',
  })

export type GoogleCloudDatacatalogV1CloudBigtableSystemSpec = z.infer<
  typeof GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema
>

export const GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema = z
  .object({
    type: z
      .enum([
        'LOOKER_COLUMN_TYPE_UNSPECIFIED',
        'DIMENSION',
        'DIMENSION_GROUP',
        'FILTER',
        'MEASURE',
        'PARAMETER',
      ])
      .meta({ description: 'Looker specific column type of this column.' })
      .exactOptional(),
  })
  .meta({ description: 'Column info specific to Looker System.' })

export type GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpec = z.infer<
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
  lookerColumnSpec?: z.infer<typeof GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema>
  mode?: string
  ordinalPosition?: number
  subcolumns?: GoogleCloudDatacatalogV1ColumnSchemaType[]
  type?: string
}

export const GoogleCloudDatacatalogV1ColumnSchemaSchema: z.ZodType<GoogleCloudDatacatalogV1ColumnSchemaType> =
  z
    .object({
      column: z
        .string()
        .meta({
          description:
            'Required. Name of the column. Must be a UTF-8 string without dots (.). The maximum size is 64 bytes.',
        })
        .exactOptional(),
      defaultValue: z
        .string()
        .meta({ description: 'Optional. Default value for the column.' })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'Optional. Description of the column. Default value is an empty string. The description must be a UTF-8 string with the maximum size of 2000 bytes.',
        })
        .exactOptional(),
      gcRule: z
        .string()
        .meta({
          description:
            'Optional. Garbage collection policy for the column or column family. Applies to systems like Cloud Bigtable.',
        })
        .exactOptional(),
      highestIndexingType: z
        .enum([
          'INDEXING_TYPE_UNSPECIFIED',
          'INDEXING_TYPE_NONE',
          'INDEXING_TYPE_NON_UNIQUE',
          'INDEXING_TYPE_UNIQUE',
          'INDEXING_TYPE_PRIMARY_KEY',
        ])
        .meta({ description: 'Optional. Most important inclusion of this column.' })
        .exactOptional(),
      lookerColumnSpec: GoogleCloudDatacatalogV1ColumnSchemaLookerColumnSpecSchema.meta({
        description: 'Looker specific column info of this column.',
      }).exactOptional(),
      mode: z
        .string()
        .meta({
          description:
            "Optional. A column's mode indicates whether values in this column are required, nullable, or repeated. Only `NULLABLE`, `REQUIRED`, and `REPEATED` values are supported. Default mode is `NULLABLE`.",
        })
        .exactOptional(),
      ordinalPosition: z
        .int32()
        .meta({ description: 'Optional. Ordinal position' })
        .exactOptional(),
      subcolumns: z
        .array(z.lazy(() => GoogleCloudDatacatalogV1ColumnSchemaSchema))
        .meta({
          description:
            'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'Required. Type of the column. Must be a UTF-8 string with the maximum size of 128 bytes.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A column within a schema. Columns can be nested inside other columns.' })

export type GoogleCloudDatacatalogV1ColumnSchema = z.infer<
  typeof GoogleCloudDatacatalogV1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1CommonUsageStatsSchema = z
  .object({
    viewCount: z.string().meta({ description: 'View count in source system.' }).exactOptional(),
  })
  .meta({ description: "Common statistics on the entry's usage. They can be set on any system." })

export type GoogleCloudDatacatalogV1CommonUsageStats = z.infer<
  typeof GoogleCloudDatacatalogV1CommonUsageStatsSchema
>

export const GoogleCloudDatacatalogV1StoragePropertiesSchema = z
  .object({
    filePattern: z
      .array(z.string())
      .meta({
        description:
          'Patterns to identify a set of files for this fileset. Examples of a valid `file_pattern`: * `gs://bucket_name/dir/*`: matches all files in the `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in the `bucket_name/dir` and all subdirectories recursively * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt`',
      })
      .exactOptional(),
    fileType: z
      .string()
      .meta({ description: 'File type in MIME format, for example, `text/plain`.' })
      .exactOptional(),
  })
  .meta({ description: 'Details the properties of the underlying storage.' })

export type GoogleCloudDatacatalogV1StorageProperties = z.infer<
  typeof GoogleCloudDatacatalogV1StoragePropertiesSchema
>

export const GoogleCloudDatacatalogV1DataSourceSchema = z
  .object({
    resource: z
      .string()
      .meta({
        description:
          'Full name of a resource as defined by the service. For example: `//bigquery.googleapis.com/projects/{PROJECT_ID}/locations/{LOCATION}/datasets/{DATASET_ID}/tables/{TABLE_ID}`',
      })
      .exactOptional(),
    service: z
      .enum(['SERVICE_UNSPECIFIED', 'CLOUD_STORAGE', 'BIGQUERY'])
      .meta({ description: 'Service that physically stores the data.' })
      .exactOptional(),
    sourceEntry: z
      .string()
      .meta({ description: 'Output only. Data Catalog entry name, if applicable.', readOnly: true })
      .exactOptional(),
    storageProperties: GoogleCloudDatacatalogV1StoragePropertiesSchema.meta({
      description: 'Detailed properties of the underlying storage.',
    }).exactOptional(),
  })
  .meta({ description: 'Physical location of an entry.' })

export type GoogleCloudDatacatalogV1DataSource = z.infer<
  typeof GoogleCloudDatacatalogV1DataSourceSchema
>

export const GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema = z
  .object({
    bigqueryConnectionSpec: GoogleCloudDatacatalogV1BigQueryConnectionSpecSchema.meta({
      description: 'Output only. Fields specific to BigQuery connections.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type. Only one of internal specs can be set at the time, and cannot be changed later.',
  })

export type GoogleCloudDatacatalogV1DataSourceConnectionSpec = z.infer<
  typeof GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema = z
  .object({
    baseTable: z
      .string()
      .meta({ description: 'Name of a singular table this view reflects one to one.' })
      .exactOptional(),
    sqlQuery: z
      .string()
      .meta({ description: 'SQL query used to generate this view.' })
      .exactOptional(),
    viewType: z
      .enum(['VIEW_TYPE_UNSPECIFIED', 'STANDARD_VIEW', 'MATERIALIZED_VIEW'])
      .meta({ description: 'Type of this view.' })
      .exactOptional(),
  })
  .meta({ description: 'Specification that applies to database view.' })

export type GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpec = z.infer<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema = z
  .object({
    text: z.string().meta({ description: 'JSON source of the Avro schema.' }).exactOptional(),
  })
  .meta({ description: 'Schema in Avro JSON format.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaAvroSchema = z.infer<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema = z
  .object({})
  .meta({ description: 'Marks a CSV-encoded data source.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaCsvSchema = z.infer<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema = z
  .object({})
  .meta({ description: 'Marks an ORC-encoded data source.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaOrcSchema = z.infer<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema = z
  .object({})
  .meta({ description: 'Marks a Parquet-encoded data source.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaParquetSchema = z.infer<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema = z
  .object({
    text: z.string().meta({ description: 'Protocol buffer source of the schema.' }).exactOptional(),
  })
  .meta({ description: 'Schema in protocol buffer format.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchema = z.infer<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema = z
  .object({
    text: z.string().meta({ description: 'Thrift IDL source of the schema.' }).exactOptional(),
  })
  .meta({ description: 'Schema in Thrift format.' })

export type GoogleCloudDatacatalogV1PhysicalSchemaThriftSchema = z.infer<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema
>

export const GoogleCloudDatacatalogV1PhysicalSchemaSchema = z
  .object({
    avro: GoogleCloudDatacatalogV1PhysicalSchemaAvroSchemaSchema.meta({
      description: 'Schema in Avro JSON format.',
    }).exactOptional(),
    csv: GoogleCloudDatacatalogV1PhysicalSchemaCsvSchemaSchema.meta({
      description: 'Marks a CSV-encoded data source.',
    }).exactOptional(),
    orc: GoogleCloudDatacatalogV1PhysicalSchemaOrcSchemaSchema.meta({
      description: 'Marks an ORC-encoded data source.',
    }).exactOptional(),
    parquet: GoogleCloudDatacatalogV1PhysicalSchemaParquetSchemaSchema.meta({
      description: 'Marks a Parquet-encoded data source.',
    }).exactOptional(),
    protobuf: GoogleCloudDatacatalogV1PhysicalSchemaProtobufSchemaSchema.meta({
      description: 'Schema in protocol buffer format.',
    }).exactOptional(),
    thrift: GoogleCloudDatacatalogV1PhysicalSchemaThriftSchemaSchema.meta({
      description: 'Schema in Thrift format.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Native schema used by a resource represented as an entry. Used by query engines for deserializing and parsing source data.',
  })

export type GoogleCloudDatacatalogV1PhysicalSchema = z.infer<
  typeof GoogleCloudDatacatalogV1PhysicalSchemaSchema
>

export const GoogleCloudDatacatalogV1DataplexSpecSchema = z
  .object({
    asset: z
      .string()
      .meta({
        description:
          'Fully qualified resource name of an asset in Dataplex, to which the underlying data source (Cloud Storage bucket or BigQuery dataset) of the entity is attached.',
      })
      .exactOptional(),
    compressionFormat: z
      .string()
      .meta({ description: 'Compression format of the data, e.g., zip, gzip etc.' })
      .exactOptional(),
    dataFormat: GoogleCloudDatacatalogV1PhysicalSchemaSchema.meta({
      description: 'Format of the data.',
    }).exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Project ID of the underlying Cloud Storage or BigQuery data. Note that this may not be the same project as the correspondingly Dataplex lake / zone / asset.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Common Dataplex fields.' })

export type GoogleCloudDatacatalogV1DataplexSpec = z.infer<
  typeof GoogleCloudDatacatalogV1DataplexSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexExternalTableSchema = z
  .object({
    dataCatalogEntry: z
      .string()
      .meta({ description: 'Name of the Data Catalog entry representing the external table.' })
      .exactOptional(),
    fullyQualifiedName: z
      .string()
      .meta({ description: 'Fully qualified name (FQN) of the external table.' })
      .exactOptional(),
    googleCloudResource: z
      .string()
      .meta({ description: 'Google Cloud resource name of the external table.' })
      .exactOptional(),
    system: z
      .enum([
        'INTEGRATED_SYSTEM_UNSPECIFIED',
        'BIGQUERY',
        'CLOUD_PUBSUB',
        'DATAPROC_METASTORE',
        'DATAPLEX',
        'CLOUD_SPANNER',
        'CLOUD_BIGTABLE',
        'CLOUD_SQL',
        'LOOKER',
      ])
      .meta({ description: 'Service in which the external table is registered.' })
      .exactOptional(),
  })
  .meta({
    description:
      'External table registered by Dataplex. Dataplex publishes data discovered from an asset into multiple other systems (BigQuery, DPMS) in form of tables. We call them "external tables". External tables are also synced into the Data Catalog. This message contains pointers to those external tables (fully qualified name, resource name et cetera) within the Data Catalog.',
  })

export type GoogleCloudDatacatalogV1DataplexExternalTable = z.infer<
  typeof GoogleCloudDatacatalogV1DataplexExternalTableSchema
>

export const GoogleCloudDatacatalogV1DataplexTableSpecSchema = z
  .object({
    dataplexSpec: GoogleCloudDatacatalogV1DataplexSpecSchema.meta({
      description: 'Common Dataplex fields.',
    }).exactOptional(),
    externalTables: z
      .array(GoogleCloudDatacatalogV1DataplexExternalTableSchema)
      .meta({
        description:
          'List of external tables registered by Dataplex in other systems based on the same underlying data. External tables allow to query this data in those systems.',
      })
      .exactOptional(),
    userManaged: z
      .boolean()
      .meta({ description: 'Indicates if the table schema is managed by the user or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Entry specification for a Dataplex table.' })

export type GoogleCloudDatacatalogV1DataplexTableSpec = z.infer<
  typeof GoogleCloudDatacatalogV1DataplexTableSpecSchema
>

export const GoogleCloudDatacatalogV1DatabaseTableSpecSchema = z
  .object({
    databaseViewSpec: GoogleCloudDatacatalogV1DatabaseTableSpecDatabaseViewSpecSchema.meta({
      description: 'Spec what aplies to tables that are actually views. Not set for "real" tables.',
    }).exactOptional(),
    dataplexTable: GoogleCloudDatacatalogV1DataplexTableSpecSchema.meta({
      description:
        'Output only. Fields specific to a Dataplex table and present only in the Dataplex table entries.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .enum(['TABLE_TYPE_UNSPECIFIED', 'NATIVE', 'EXTERNAL'])
      .meta({ description: 'Type of this table.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to a table resource. Valid only for entries with the `TABLE` type.',
  })

export type GoogleCloudDatacatalogV1DatabaseTableSpec = z.infer<
  typeof GoogleCloudDatacatalogV1DatabaseTableSpecSchema
>

export const GoogleCloudDatacatalogV1DataplexFilesetSpecSchema = z
  .object({
    dataplexSpec: GoogleCloudDatacatalogV1DataplexSpecSchema.meta({
      description: 'Common Dataplex fields.',
    }).exactOptional(),
  })
  .meta({ description: 'Entry specyfication for a Dataplex fileset.' })

export type GoogleCloudDatacatalogV1DataplexFilesetSpec = z.infer<
  typeof GoogleCloudDatacatalogV1DataplexFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1TagFieldEnumValueSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display name of the enum value.' })
      .exactOptional(),
  })
  .meta({ description: 'An enum value.' })

export type GoogleCloudDatacatalogV1TagFieldEnumValue = z.infer<
  typeof GoogleCloudDatacatalogV1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1TagFieldSchema = z
  .object({
    boolValue: z
      .boolean()
      .meta({ description: 'The value of a tag field with a boolean type.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of this field.', readOnly: true })
      .exactOptional(),
    doubleValue: z
      .number()
      .meta({ description: 'The value of a tag field with a double type.' })
      .exactOptional(),
    enumValue: GoogleCloudDatacatalogV1TagFieldEnumValueSchema.meta({
      description:
        'The value of a tag field with an enum type. This value must be one of the allowed values listed in this enum.',
    }).exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          "Output only. The order of this field with respect to other fields in this tag. Can be set by Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag don't have to be sequential.",
        readOnly: true,
      })
      .exactOptional(),
    richtextValue: z
      .string()
      .meta({
        description:
          'The value of a tag field with a rich text type. The maximum length is 10 MiB as this value holds HTML descriptions including encoded images. The maximum length of the text without images is 100 KiB.',
      })
      .exactOptional(),
    stringValue: z
      .string()
      .meta({
        description:
          'The value of a tag field with a string type. The maximum length is 2000 UTF-8 characters.',
      })
      .exactOptional(),
    timestampValue: z
      .string()
      .meta({ description: 'The value of a tag field with a timestamp type.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains the value and additional information on a field within a Tag.' })

export type GoogleCloudDatacatalogV1TagField = z.infer<
  typeof GoogleCloudDatacatalogV1TagFieldSchema
>

export const GoogleCloudDatacatalogV1TagSchema = z
  .object({
    column: z
      .string()
      .meta({
        description:
          'Resources like entry can have schemas associated with them. This scope allows you to attach tags to an individual column based on that schema. To attach a tag to a nested column, separate column names with a dot (`.`). Example: `column.nested_column`.',
      })
      .exactOptional(),
    fields: z
      .record(z.string(), GoogleCloudDatacatalogV1TagFieldSchema)
      .meta({
        description:
          'Required. Maps the ID of a tag field to its value and additional information about that field. Tag template defines valid field IDs. A tag must have at least 1 field and at most 500 fields.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the tag in URL format where tag ID is a system-generated identifier. Note: The tag itself might not be stored in the location specified in its name.',
      })
      .exactOptional(),
    template: z
      .string()
      .meta({
        description:
          'Required. The resource name of the tag template this tag uses. Example: `projects/{PROJECT_ID}/locations/{LOCATION}/tagTemplates/{TAG_TEMPLATE_ID}` This field cannot be modified after creation.',
      })
      .exactOptional(),
    templateDisplayName: z
      .string()
      .meta({ description: 'Output only. The display name of the tag template.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Tags contain custom metadata and are attached to Data Catalog resources. Tags conform with the specification of their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
  })

export type GoogleCloudDatacatalogV1Tag = z.infer<typeof GoogleCloudDatacatalogV1TagSchema>

export const GoogleCloudDatacatalogV1FilesetSpecSchema = z
  .object({
    dataplexFileset: GoogleCloudDatacatalogV1DataplexFilesetSpecSchema.meta({
      description:
        'Fields specific to a Dataplex fileset and present only in the Dataplex fileset entries.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Specification that applies to a fileset. Valid only for entries with the 'FILESET' type.",
  })

export type GoogleCloudDatacatalogV1FilesetSpec = z.infer<
  typeof GoogleCloudDatacatalogV1FilesetSpecSchema
>

export const GoogleCloudDatacatalogV1SystemTimestampsSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Creation timestamp of the resource within the given system.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Expiration timestamp of the resource within the given system. Currently only applicable to BigQuery resources.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Timestamp of the last modification of the resource or its metadata within a given system. Note: Depending on the source system, not every modification updates this timestamp. For example, BigQuery timestamps every metadata modification but not data or permission changes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Timestamps associated with this resource in a particular system.' })

export type GoogleCloudDatacatalogV1SystemTimestamps = z.infer<
  typeof GoogleCloudDatacatalogV1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1GcsFileSpecSchema = z
  .object({
    filePath: z
      .string()
      .meta({ description: 'Required. Full file path. Example: `gs://bucket_name/a/b.txt`.' })
      .exactOptional(),
    gcsTimestamps: GoogleCloudDatacatalogV1SystemTimestampsSchema.meta({
      description:
        'Output only. Creation, modification, and expiration timestamps of a Cloud Storage file.',
      readOnly: true,
    }).exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'Output only. File size in bytes.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Specification of a single file in Cloud Storage.' })

export type GoogleCloudDatacatalogV1GcsFileSpec = z.infer<
  typeof GoogleCloudDatacatalogV1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1GcsFilesetSpecSchema = z
  .object({
    filePatterns: z
      .array(z.string())
      .meta({
        description:
          'Required. Patterns to identify a set of files in Google Cloud Storage. For more information, see [Wildcard Names] (https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames). Note: Currently, bucket wildcards are not supported. Examples of valid `file_patterns`: * `gs://bucket_name/dir/*`: matches all files in `bucket_name/dir` directory * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` and all subdirectories * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match the `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to match complex sets of files, for example: `gs://bucket_name/[a-m]??.j*g`',
      })
      .exactOptional(),
    sampleGcsFileSpecs: z
      .array(GoogleCloudDatacatalogV1GcsFileSpecSchema)
      .meta({
        description:
          'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a Cloud Storage fileset entry.' })

export type GoogleCloudDatacatalogV1GcsFilesetSpec = z.infer<
  typeof GoogleCloudDatacatalogV1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1LookerSystemSpecSchema = z
  .object({
    parentInstanceDisplayName: z
      .string()
      .meta({ description: 'Name of the parent Looker Instance. Empty if it does not exist.' })
      .exactOptional(),
    parentInstanceId: z
      .string()
      .meta({
        description:
          'ID of the parent Looker Instance. Empty if it does not exist. Example value: `someinstance.looker.com`',
      })
      .exactOptional(),
    parentModelDisplayName: z
      .string()
      .meta({ description: 'Name of the parent Model. Empty if it does not exist.' })
      .exactOptional(),
    parentModelId: z
      .string()
      .meta({ description: 'ID of the parent Model. Empty if it does not exist.' })
      .exactOptional(),
    parentViewDisplayName: z
      .string()
      .meta({ description: 'Name of the parent View. Empty if it does not exist.' })
      .exactOptional(),
    parentViewId: z
      .string()
      .meta({ description: 'ID of the parent View. Empty if it does not exist.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to entries that are part `LOOKER` system (user_specified_type)',
  })

export type GoogleCloudDatacatalogV1LookerSystemSpec = z.infer<
  typeof GoogleCloudDatacatalogV1LookerSystemSpecSchema
>

export const GoogleCloudDatacatalogV1PersonalDetailsSchema = z
  .object({
    starTime: z
      .string()
      .meta({ description: 'Set if the entry is starred; unset otherwise.' })
      .exactOptional(),
    starred: z
      .boolean()
      .meta({ description: 'True if the entry is starred by the user; false otherwise.' })
      .exactOptional(),
  })
  .meta({ description: 'Entry metadata relevant only to the user and private to them.' })

export type GoogleCloudDatacatalogV1PersonalDetails = z.infer<
  typeof GoogleCloudDatacatalogV1PersonalDetailsSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecArgumentSchema = z
  .object({
    mode: z
      .enum(['MODE_UNSPECIFIED', 'IN', 'OUT', 'INOUT'])
      .meta({ description: 'Specifies whether the argument is input or output.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the argument. A return argument of a function might not have a name.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of the argument. The exact value depends on the source system and the language.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input or output argument of a function or stored procedure.' })

export type GoogleCloudDatacatalogV1RoutineSpecArgument = z.infer<
  typeof GoogleCloudDatacatalogV1RoutineSpecArgumentSchema
>

export const GoogleCloudDatacatalogV1RoutineSpecSchema = z
  .object({
    bigqueryRoutineSpec: GoogleCloudDatacatalogV1BigQueryRoutineSpecSchema.meta({
      description: 'Fields specific for BigQuery routines.',
    }).exactOptional(),
    definitionBody: z.string().meta({ description: 'The body of the routine.' }).exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language the routine is written in. The exact value depends on the source system. For BigQuery routines, possible values are: * `SQL` * `JAVASCRIPT`',
      })
      .exactOptional(),
    returnType: z
      .string()
      .meta({
        description:
          'Return type of the argument. The exact value depends on the source system and the language.',
      })
      .exactOptional(),
    routineArguments: z
      .array(GoogleCloudDatacatalogV1RoutineSpecArgumentSchema)
      .meta({ description: 'Arguments of the routine.' })
      .exactOptional(),
    routineType: z
      .enum(['ROUTINE_TYPE_UNSPECIFIED', 'SCALAR_FUNCTION', 'PROCEDURE'])
      .meta({ description: 'The type of the routine.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to a routine. Valid only for entries with the `ROUTINE` type.',
  })

export type GoogleCloudDatacatalogV1RoutineSpec = z.infer<
  typeof GoogleCloudDatacatalogV1RoutineSpecSchema
>

export const GoogleCloudDatacatalogV1SchemaSchema = z
  .object({
    columns: z
      .array(GoogleCloudDatacatalogV1ColumnSchemaSchema)
      .meta({
        description:
          'The unified GoogleSQL-like schema of columns. The overall maximum number of columns and nested columns is 10,000. The maximum nested depth is 15 levels.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a schema, for example, a BigQuery, GoogleSQL, or Avro schema.' })

export type GoogleCloudDatacatalogV1Schema = z.infer<typeof GoogleCloudDatacatalogV1SchemaSchema>

export const GoogleCloudDatacatalogV1ServiceSpecSchema = z
  .object({
    cloudBigtableInstanceSpec: GoogleCloudDatacatalogV1CloudBigtableInstanceSpecSchema.meta({
      description: 'Specification that applies to Instance entries of `CLOUD_BIGTABLE` system.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to a Service resource. Valid only for entries with the `SERVICE` type.',
  })

export type GoogleCloudDatacatalogV1ServiceSpec = z.infer<
  typeof GoogleCloudDatacatalogV1ServiceSpecSchema
>

export const GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema = z
  .object({
    databaseVersion: z
      .string()
      .meta({ description: 'Version of the database engine.' })
      .exactOptional(),
    instanceHost: z
      .string()
      .meta({
        description:
          'Host of the SQL database enum InstanceHost { UNDEFINED = 0; SELF_HOSTED = 1; CLOUD_SQL = 2; AMAZON_RDS = 3; AZURE_SQL = 4; } Host of the enclousing database instance.',
      })
      .exactOptional(),
    sqlEngine: z
      .string()
      .meta({
        description:
          'SQL Database Engine. enum SqlEngine { UNDEFINED = 0; MY_SQL = 1; POSTGRE_SQL = 2; SQL_SERVER = 3; } Engine of the enclosing database instance.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specification that applies to entries that are part `SQL_DATABASE` system (user_specified_type)',
  })

export type GoogleCloudDatacatalogV1SqlDatabaseSystemSpec = z.infer<
  typeof GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema
>

export const GoogleCloudDatacatalogV1UsageStatsSchema = z
  .object({
    totalCancellations: z
      .float32()
      .meta({ description: 'The number of cancelled attempts to use the underlying entry.' })
      .exactOptional(),
    totalCompletions: z
      .float32()
      .meta({ description: 'The number of successful uses of the underlying entry.' })
      .exactOptional(),
    totalExecutionTimeForCompletionsMillis: z
      .float32()
      .meta({ description: 'Total time spent only on successful uses, in milliseconds.' })
      .exactOptional(),
    totalFailures: z
      .float32()
      .meta({ description: 'The number of failed attempts to use the underlying entry.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Detailed statistics on the entry's usage. Usage statistics have the following limitations: - Only BigQuery tables have them. - They only include BigQuery query jobs. - They might be underestimated because wildcard table references are not yet counted. For more information, see [Querying multiple tables using a wildcard table] (https://cloud.google.com/bigquery/docs/querying-wildcard-tables)",
  })

export type GoogleCloudDatacatalogV1UsageStats = z.infer<
  typeof GoogleCloudDatacatalogV1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1UsageSignalSchema = z
  .object({
    commonUsageWithinTimeRange: z
      .record(z.string(), GoogleCloudDatacatalogV1CommonUsageStatsSchema)
      .meta({
        description:
          'Common usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D", "Lifetime"}`.',
      })
      .exactOptional(),
    favoriteCount: z
      .string()
      .meta({ description: 'Favorite count in the source system.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The end timestamp of the duration of usage statistics.' })
      .exactOptional(),
    usageWithinTimeRange: z
      .record(z.string(), GoogleCloudDatacatalogV1UsageStatsSchema)
      .meta({
        description:
          'Output only. BigQuery usage statistics over each of the predefined time ranges. Supported time ranges are `{"24H", "7D", "30D"}`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The set of all usage signals that Data Catalog stores. Note: Usually, these signals are updated daily. In rare cases, an update may fail but will be performed again on the next day.',
  })

export type GoogleCloudDatacatalogV1UsageSignal = z.infer<
  typeof GoogleCloudDatacatalogV1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1EntrySchema = z
  .object({
    bigqueryDateShardedSpec: GoogleCloudDatacatalogV1BigQueryDateShardedSpecSchema.meta({
      description:
        'Output only. Specification for a group of BigQuery tables with the `[prefix]YYYYMMDD` name pattern. For more information, see [Introduction to partitioned tables] (https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding).',
      readOnly: true,
    }).exactOptional(),
    bigqueryTableSpec: GoogleCloudDatacatalogV1BigQueryTableSpecSchema.meta({
      description:
        'Output only. Specification that applies to a BigQuery table. Valid only for entries with the `TABLE` type.',
      readOnly: true,
    }).exactOptional(),
    businessContext: GoogleCloudDatacatalogV1BusinessContextSchema.meta({
      description: 'Business Context of the entry. Not supported for BigQuery datasets',
    }).exactOptional(),
    cloudBigtableSystemSpec: GoogleCloudDatacatalogV1CloudBigtableSystemSpecSchema.meta({
      description:
        'Specification that applies to Cloud Bigtable system. Only settable when `integrated_system` is equal to `CLOUD_BIGTABLE`',
    }).exactOptional(),
    dataSource: GoogleCloudDatacatalogV1DataSourceSchema.meta({
      description: 'Output only. Physical location of the entry.',
      readOnly: true,
    }).exactOptional(),
    dataSourceConnectionSpec: GoogleCloudDatacatalogV1DataSourceConnectionSpecSchema.meta({
      description:
        'Specification that applies to a data source connection. Valid only for entries with the `DATA_SOURCE_CONNECTION` type.',
    }).exactOptional(),
    databaseTableSpec: GoogleCloudDatacatalogV1DatabaseTableSpecSchema.meta({
      description:
        'Specification that applies to a table resource. Valid only for entries with the `TABLE` or `EXPLORE` type.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Entry description that can consist of several sentences or paragraphs that describe entry contents. The description must not contain Unicode non-characters as well as C0 and C1 control codes except tabs (HT), new lines (LF), carriage returns (CR), and page breaks (FF). The maximum size is 2000 bytes when encoded in UTF-8. Default value is an empty string.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Display name of an entry. The maximum size is 500 bytes when encoded in UTF-8. Default value is an empty string.',
      })
      .exactOptional(),
    filesetSpec: GoogleCloudDatacatalogV1FilesetSpecSchema.meta({
      description:
        'Specification that applies to a fileset resource. Valid only for entries with the `FILESET` type.',
    }).exactOptional(),
    fullyQualifiedName: z
      .string()
      .meta({
        description:
          '[Fully Qualified Name (FQN)](https://cloud.google.com//data-catalog/docs/fully-qualified-names) of the resource. Set automatically for entries representing resources from synced systems. Settable only during creation, and read-only later. Can be used for search and lookup of the entries. ',
      })
      .exactOptional(),
    gcsFilesetSpec: GoogleCloudDatacatalogV1GcsFilesetSpecSchema.meta({
      description:
        'Specification that applies to a Cloud Storage fileset. Valid only for entries with the `FILESET` type.',
    }).exactOptional(),
    integratedSystem: z
      .enum([
        'INTEGRATED_SYSTEM_UNSPECIFIED',
        'BIGQUERY',
        'CLOUD_PUBSUB',
        'DATAPROC_METASTORE',
        'DATAPLEX',
        'CLOUD_SPANNER',
        'CLOUD_BIGTABLE',
        'CLOUD_SQL',
        'LOOKER',
      ])
      .meta({
        description:
          "Output only. Indicates the entry's source system that Data Catalog integrates with, such as BigQuery, Pub/Sub, or Dataproc Metastore.",
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cloud labels attached to the entry. In Data Catalog, you can create and modify labels attached only to custom entries. Synced entries have unmodifiable labels that come from the source system.',
      })
      .exactOptional(),
    linkedResource: z
      .string()
      .meta({
        description:
          'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [Full Resource Name] (https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: `//bigquery.googleapis.com/projects/{PROJECT_ID}/datasets/{DATASET_ID}/tables/{TABLE_ID}` Output only when the entry is one of the types in the `EntryType` enum. For entries with a `user_specified_type`, this field is optional and defaults to an empty string. The resource string must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), periods (.), colons (:), slashes (/), dashes (-), and hashes (#). The maximum size is 200 bytes when encoded in UTF-8.',
      })
      .exactOptional(),
    lookerSystemSpec: GoogleCloudDatacatalogV1LookerSystemSpecSchema.meta({
      description:
        'Specification that applies to Looker sysstem. Only settable when `user_specified_system` is equal to `LOOKER`',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of an entry in URL format. Note: The entry itself and its child resources might not be stored in the location specified in its name.',
        readOnly: true,
      })
      .exactOptional(),
    personalDetails: GoogleCloudDatacatalogV1PersonalDetailsSchema.meta({
      description:
        'Output only. Additional information related to the entry. Private to the current user.',
      readOnly: true,
    }).exactOptional(),
    routineSpec: GoogleCloudDatacatalogV1RoutineSpecSchema.meta({
      description:
        'Specification that applies to a user-defined function or procedure. Valid only for entries with the `ROUTINE` type.',
    }).exactOptional(),
    schema: GoogleCloudDatacatalogV1SchemaSchema.meta({
      description: 'Schema of the entry. An entry might not have any schema attached to it.',
    }).exactOptional(),
    serviceSpec: GoogleCloudDatacatalogV1ServiceSpecSchema.meta({
      description: 'Specification that applies to a Service resource.',
    }).exactOptional(),
    sourceSystemTimestamps: GoogleCloudDatacatalogV1SystemTimestampsSchema.meta({
      description:
        'Timestamps from the underlying resource, not from the Data Catalog entry. Output only when the entry has a system listed in the `IntegratedSystem` enum. For entries with `user_specified_system`, this field is optional and defaults to an empty timestamp.',
    }).exactOptional(),
    sqlDatabaseSystemSpec: GoogleCloudDatacatalogV1SqlDatabaseSystemSpecSchema.meta({
      description:
        'Specification that applies to a relational database system. Only settable when `user_specified_system` is equal to `SQL_DATABASE`',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of the entry. Only used for entries with types listed in the `EntryType` enum. Currently, only `FILESET` enum value is allowed. All other entries created in Data Catalog must use the `user_specified_type`.',
      })
      .exactOptional(),
    usageSignal: GoogleCloudDatacatalogV1UsageSignalSchema.meta({
      description: 'Resource usage statistics.',
    }).exactOptional(),
    userSpecifiedSystem: z
      .string()
      .meta({
        description:
          "Indicates the entry's source system that Data Catalog doesn't automatically integrate with. The `user_specified_system` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
      })
      .exactOptional(),
    userSpecifiedType: z
      .string()
      .meta({
        description:
          "Custom entry type that doesn't match any of the values allowed for input and listed in the `EntryType` enum. When creating an entry, first check the type values in the enum. If there are no appropriate types for the new entry, provide a custom value, for example, `my_special_type`. The `user_specified_type` string has the following limitations: * Is case insensitive. * Must begin with a letter or underscore. * Can only contain letters, numbers, and underscores. * Must be at least 1 character and at most 64 characters long.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Entry metadata. A Data Catalog entry represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic) or outside of it. You can use the `linked_resource` field in the entry resource to refer to the original resource ID of the source system. An entry resource contains resource details, for example, its schema. Additionally, you can attach flexible metadata to an entry in the form of a Tag.',
  })

export type GoogleCloudDatacatalogV1Entry = z.infer<typeof GoogleCloudDatacatalogV1EntrySchema>

export const GoogleCloudDatacatalogV1TaggedEntrySchema = z
  .object({
    absentTags: z
      .array(GoogleCloudDatacatalogV1TagSchema)
      .meta({
        description:
          'Optional. Tags that should be deleted from the Data Catalog. Caller should populate template name and column only.',
      })
      .exactOptional(),
    presentTags: z
      .array(GoogleCloudDatacatalogV1TagSchema)
      .meta({
        description:
          'Optional. Tags that should be ingested into the Data Catalog. Caller should populate template name, column and fields.',
      })
      .exactOptional(),
    v1Entry: GoogleCloudDatacatalogV1EntrySchema.meta({
      description: 'Non-encrypted Data Catalog v1 Entry.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Wrapper containing Entry and information about Tags that should and should not be attached to it.',
  })

export type GoogleCloudDatacatalogV1TaggedEntry = z.infer<
  typeof GoogleCloudDatacatalogV1TaggedEntrySchema
>

export const GoogleCloudDatacatalogV1DumpItemSchema = z
  .object({
    taggedEntry: GoogleCloudDatacatalogV1TaggedEntrySchema.meta({
      description: 'Entry and its tags.',
    }).exactOptional(),
  })
  .meta({ description: 'Wrapper for any item that can be contained in the dump.' })

export type GoogleCloudDatacatalogV1DumpItem = z.infer<
  typeof GoogleCloudDatacatalogV1DumpItemSchema
>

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

export const GoogleCloudDatacatalogV1ImportEntriesMetadataSchema = z
  .object({
    errors: z
      .array(StatusSchema)
      .meta({
        description:
          'Partial errors that are encountered during the ImportEntries operation. There is no guarantee that all the encountered errors are reported. However, if no errors are reported, it means that no errors were encountered.',
      })
      .exactOptional(),
    state: z
      .enum([
        'IMPORT_STATE_UNSPECIFIED',
        'IMPORT_QUEUED',
        'IMPORT_IN_PROGRESS',
        'IMPORT_DONE',
        'IMPORT_OBSOLETE',
      ])
      .meta({ description: 'State of the import operation.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata message for long-running operation returned by the ImportEntries.',
  })

export type GoogleCloudDatacatalogV1ImportEntriesMetadata = z.infer<
  typeof GoogleCloudDatacatalogV1ImportEntriesMetadataSchema
>

export const GoogleCloudDatacatalogV1ImportEntriesResponseSchema = z
  .object({
    deletedEntriesCount: z
      .string()
      .meta({ description: 'Number of entries deleted as a result of import operation.' })
      .exactOptional(),
    upsertedEntriesCount: z
      .string()
      .meta({
        description:
          'Cumulative number of entries created and entries updated as a result of import operation.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for long-running operation returned by the ImportEntries.',
  })

export type GoogleCloudDatacatalogV1ImportEntriesResponse = z.infer<
  typeof GoogleCloudDatacatalogV1ImportEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema = z
  .object({
    errors: z
      .record(z.string(), StatusSchema)
      .meta({
        description:
          'Maps the name of each tagged column (or empty string for a sole entry) to tagging operation status.',
      })
      .exactOptional(),
    state: z
      .enum([
        'RECONCILIATION_STATE_UNSPECIFIED',
        'RECONCILIATION_QUEUED',
        'RECONCILIATION_IN_PROGRESS',
        'RECONCILIATION_DONE',
      ])
      .meta({ description: 'State of the reconciliation operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Long-running operation metadata message returned by the ReconcileTags.' })

export type GoogleCloudDatacatalogV1ReconcileTagsMetadata = z.infer<
  typeof GoogleCloudDatacatalogV1ReconcileTagsMetadataSchema
>

export const GoogleCloudDatacatalogV1ReconcileTagsResponseSchema = z
  .object({
    createdTagsCount: z
      .string()
      .meta({ description: 'Number of tags created in the request.' })
      .exactOptional(),
    deletedTagsCount: z
      .string()
      .meta({ description: 'Number of tags deleted in the request.' })
      .exactOptional(),
    updatedTagsCount: z
      .string()
      .meta({ description: 'Number of tags updated in the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Long-running operation response message returned by ReconcileTags.' })

export type GoogleCloudDatacatalogV1ReconcileTagsResponse = z.infer<
  typeof GoogleCloudDatacatalogV1ReconcileTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema = z
  .object({
    dataset: z
      .string()
      .meta({
        description:
          'Output only. The Data Catalog resource name of the dataset entry the current table belongs to, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`.',
        readOnly: true,
      })
      .exactOptional(),
    shardCount: z
      .string()
      .meta({ description: 'Output only. Total number of shards.', readOnly: true })
      .exactOptional(),
    tablePrefix: z
      .string()
      .meta({
        description:
          'Output only. The table name prefix of the shards. The name of any given shard is `[table_prefix]YYYYMMDD`, for example, for shard `MyTable20180101`, the `table_prefix` is `MyTable`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Spec for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding',
  })

export type GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpec = z.infer<
  typeof GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema
>

export const GoogleCloudDatacatalogV1beta1TableSpecSchema = z
  .object({
    groupedEntry: z
      .string()
      .meta({
        description:
          'Output only. If the table is a dated shard, i.e., with name pattern `[prefix]YYYYMMDD`, `grouped_entry` is the Data Catalog resource name of the date sharded grouped entry, for example, `projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}`. Otherwise, `grouped_entry` is empty.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Normal BigQuery table spec.' })

export type GoogleCloudDatacatalogV1beta1TableSpec = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TableSpecSchema
>

export const GoogleCloudDatacatalogV1beta1ViewSpecSchema = z
  .object({
    viewQuery: z
      .string()
      .meta({ description: 'Output only. The query that defines the table view.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Table view specification.' })

export type GoogleCloudDatacatalogV1beta1ViewSpec = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ViewSpecSchema
>

export const GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema = z
  .object({
    tableSourceType: z
      .enum([
        'TABLE_SOURCE_TYPE_UNSPECIFIED',
        'BIGQUERY_VIEW',
        'BIGQUERY_TABLE',
        'BIGQUERY_MATERIALIZED_VIEW',
      ])
      .meta({ description: 'Output only. The table source type.', readOnly: true })
      .exactOptional(),
    tableSpec: GoogleCloudDatacatalogV1beta1TableSpecSchema.meta({
      description:
        'Spec of a BigQuery table. This field should only be populated if `table_source_type` is `BIGQUERY_TABLE`.',
    }).exactOptional(),
    viewSpec: GoogleCloudDatacatalogV1beta1ViewSpecSchema.meta({
      description:
        'Table view specification. This field should only be populated if `table_source_type` is `BIGQUERY_VIEW`.',
    }).exactOptional(),
  })
  .meta({ description: 'Describes a BigQuery table.' })

export type GoogleCloudDatacatalogV1beta1BigQueryTableSpec = z.infer<
  typeof GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema
>

type GoogleCloudDatacatalogV1beta1ColumnSchemaType = {
  column?: string
  description?: string
  mode?: string
  subcolumns?: GoogleCloudDatacatalogV1beta1ColumnSchemaType[]
  type?: string
}

export const GoogleCloudDatacatalogV1beta1ColumnSchemaSchema: z.ZodType<GoogleCloudDatacatalogV1beta1ColumnSchemaType> =
  z
    .object({
      column: z.string().meta({ description: 'Required. Name of the column.' }).exactOptional(),
      description: z
        .string()
        .meta({
          description: 'Optional. Description of the column. Default value is an empty string.',
        })
        .exactOptional(),
      mode: z
        .string()
        .meta({
          description:
            "Optional. A column's mode indicates whether the values in this column are required, nullable, etc. Only `NULLABLE`, `REQUIRED` and `REPEATED` are supported. Default mode is `NULLABLE`.",
        })
        .exactOptional(),
      subcolumns: z
        .array(z.lazy(() => GoogleCloudDatacatalogV1beta1ColumnSchemaSchema))
        .meta({
          description:
            'Optional. Schema of sub-columns. A column can have zero or more sub-columns.',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'Required. Type of the column.' }).exactOptional(),
    })
    .meta({
      description:
        'Representation of a column within a schema. Columns could be nested inside other columns.',
    })

export type GoogleCloudDatacatalogV1beta1ColumnSchema = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ColumnSchemaSchema
>

export const GoogleCloudDatacatalogV1beta1SystemTimestampsSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the resource within the given system.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. The expiration time of the resource within the given system. Currently only apllicable to BigQuery resources.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The last-modified time of the resource within the given system.' })
      .exactOptional(),
  })
  .meta({ description: 'Timestamps about this resource according to a particular system.' })

export type GoogleCloudDatacatalogV1beta1SystemTimestamps = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SystemTimestampsSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFileSpecSchema = z
  .object({
    filePath: z
      .string()
      .meta({ description: 'Required. The full file path. Example: `gs://bucket_name/a/b.txt`.' })
      .exactOptional(),
    gcsTimestamps: GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.meta({
      description: 'Output only. Timestamps about the Cloud Storage file.',
      readOnly: true,
    }).exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'Output only. The size of the file, in bytes.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Specifications of a single file in Cloud Storage.' })

export type GoogleCloudDatacatalogV1beta1GcsFileSpec = z.infer<
  typeof GoogleCloudDatacatalogV1beta1GcsFileSpecSchema
>

export const GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema = z
  .object({
    filePatterns: z
      .array(z.string())
      .meta({
        description:
          'Required. Patterns to identify a set of files in Google Cloud Storage. See [Cloud Storage documentation](https://cloud.google.com/storage/docs/gsutil/addlhelp/WildcardNames) for more information. Note that bucket wildcards are currently not supported. Examples of valid file_patterns: * `gs://bucket_name/dir/*`: matches all files within `bucket_name/dir` directory. * `gs://bucket_name/dir/**`: matches all files in `bucket_name/dir` spanning all subdirectories. * `gs://bucket_name/file*`: matches files prefixed by `file` in `bucket_name` * `gs://bucket_name/??.txt`: matches files with two characters followed by `.txt` in `bucket_name` * `gs://bucket_name/[aeiou].txt`: matches files that contain a single vowel character followed by `.txt` in `bucket_name` * `gs://bucket_name/[a-m].txt`: matches files that contain `a`, `b`, ... or `m` followed by `.txt` in `bucket_name` * `gs://bucket_name/a/*/b`: matches all files in `bucket_name` that match `a/*/b` pattern, such as `a/c/b`, `a/d/b` * `gs://another_bucket/a.txt`: matches `gs://another_bucket/a.txt` You can combine wildcards to provide more powerful matches, for example: * `gs://bucket_name/[a-m]??.j*g`',
      })
      .exactOptional(),
    sampleGcsFileSpecs: z
      .array(GoogleCloudDatacatalogV1beta1GcsFileSpecSchema)
      .meta({
        description:
          'Output only. Sample files contained in this fileset, not all files contained in this fileset are represented here.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a Cloud Storage fileset entry.' })

export type GoogleCloudDatacatalogV1beta1GcsFilesetSpec = z.infer<
  typeof GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema
>

export const GoogleCloudDatacatalogV1beta1SchemaSchema = z
  .object({
    columns: z
      .array(GoogleCloudDatacatalogV1beta1ColumnSchemaSchema)
      .meta({
        description:
          'Required. Schema of columns. A maximum of 10,000 columns and sub-columns can be specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a schema (e.g. BigQuery, GoogleSQL, Avro schema).' })

export type GoogleCloudDatacatalogV1beta1Schema = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SchemaSchema
>

export const GoogleCloudDatacatalogV1beta1UsageStatsSchema = z
  .object({
    totalCancellations: z
      .float32()
      .meta({
        description:
          'The number of times that the underlying entry was attempted to be used but was cancelled by the user.',
      })
      .exactOptional(),
    totalCompletions: z
      .float32()
      .meta({ description: 'The number of times that the underlying entry was successfully used.' })
      .exactOptional(),
    totalExecutionTimeForCompletionsMillis: z
      .float32()
      .meta({
        description: 'Total time spent (in milliseconds) during uses the resulted in completions.',
      })
      .exactOptional(),
    totalFailures: z
      .float32()
      .meta({
        description:
          'The number of times that the underlying entry was attempted to be used but failed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Detailed counts on the entry's usage. Caveats: - Only BigQuery tables have usage stats - The usage stats only include BigQuery query jobs - The usage stats might be underestimated, e.g. wildcard table references are not yet counted in usage computation https://cloud.google.com/bigquery/docs/querying-wildcard-tables",
  })

export type GoogleCloudDatacatalogV1beta1UsageStats = z.infer<
  typeof GoogleCloudDatacatalogV1beta1UsageStatsSchema
>

export const GoogleCloudDatacatalogV1beta1UsageSignalSchema = z
  .object({
    updateTime: z
      .string()
      .meta({ description: 'The timestamp of the end of the usage statistics duration.' })
      .exactOptional(),
    usageWithinTimeRange: z
      .record(z.string(), GoogleCloudDatacatalogV1beta1UsageStatsSchema)
      .meta({
        description:
          'Usage statistics over each of the pre-defined time ranges, supported strings for time ranges are {"24H", "7D", "30D"}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The set of all usage signals that we store in Data Catalog.' })

export type GoogleCloudDatacatalogV1beta1UsageSignal = z.infer<
  typeof GoogleCloudDatacatalogV1beta1UsageSignalSchema
>

export const GoogleCloudDatacatalogV1beta1EntrySchema = z
  .object({
    bigqueryDateShardedSpec: GoogleCloudDatacatalogV1beta1BigQueryDateShardedSpecSchema.meta({
      description:
        'Specification for a group of BigQuery tables with name pattern `[prefix]YYYYMMDD`. Context: https://cloud.google.com/bigquery/docs/partitioned-tables#partitioning_versus_sharding.',
    }).exactOptional(),
    bigqueryTableSpec: GoogleCloudDatacatalogV1beta1BigQueryTableSpecSchema.meta({
      description:
        'Specification that applies to a BigQuery table. This is only valid on entries of type `TABLE`.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Entry description, which can consist of several sentences or paragraphs that describe entry contents. Default value is an empty string.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Display information such as title and description. A short name to identify the entry, for example, "Analytics Data - Jan 2011". Default value is an empty string.',
      })
      .exactOptional(),
    gcsFilesetSpec: GoogleCloudDatacatalogV1beta1GcsFilesetSpecSchema.meta({
      description:
        'Specification that applies to a Cloud Storage fileset. This is only valid on entries of type FILESET.',
    }).exactOptional(),
    integratedSystem: z
      .enum(['INTEGRATED_SYSTEM_UNSPECIFIED', 'BIGQUERY', 'CLOUD_PUBSUB'])
      .meta({
        description:
          "Output only. This field indicates the entry's source system that Data Catalog integrates with, such as BigQuery or Pub/Sub.",
        readOnly: true,
      })
      .exactOptional(),
    linkedResource: z
      .string()
      .meta({
        description:
          'The resource this metadata entry refers to. For Google Cloud Platform resources, `linked_resource` is the [full name of the resource](https://cloud.google.com/apis/design/resource_names#full_resource_name). For example, the `linked_resource` for a table resource from BigQuery is: * //bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty string.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The Data Catalog resource name of the entry in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id}/entries/{entry_id} Note that this Entry and its child resources may not actually be stored in the location in this name.',
        readOnly: true,
      })
      .exactOptional(),
    schema: GoogleCloudDatacatalogV1beta1SchemaSchema.meta({
      description: 'Schema of the entry. An entry might not have any schema attached to it.',
    }).exactOptional(),
    sourceSystemTimestamps: GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.meta({
      description:
        'Output only. Timestamps about the underlying resource, not about this Data Catalog entry. Output only when Entry is of type in the EntryType enum. For entries with user_specified_type, this field is optional and defaults to an empty timestamp.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .enum(['ENTRY_TYPE_UNSPECIFIED', 'TABLE', 'MODEL', 'DATA_STREAM', 'FILESET'])
      .meta({
        description:
          'The type of the entry. Only used for Entries with types in the EntryType enum.',
      })
      .exactOptional(),
    usageSignal: GoogleCloudDatacatalogV1beta1UsageSignalSchema.meta({
      description: 'Output only. Statistics on the usage level of the resource.',
      readOnly: true,
    }).exactOptional(),
    userSpecifiedSystem: z
      .string()
      .meta({
        description:
          "This field indicates the entry's source system that Data Catalog does not integrate with. `user_specified_system` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long.",
      })
      .exactOptional(),
    userSpecifiedType: z
      .string()
      .meta({
        description:
          'Entry type if it does not fit any of the input-allowed values listed in `EntryType` enum above. When creating an entry, users should check the enum values first, if nothing matches the entry to be created, then provide a custom value, for example "my_special_type". `user_specified_type` strings must begin with a letter or underscore and can only contain letters, numbers, and underscores; are case insensitive; must be at least 1 character and at most 64 characters long. Currently, only FILESET enum value is allowed. All other entries created through Data Catalog must use `user_specified_type`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Entry Metadata. A Data Catalog Entry resource represents another resource in Google Cloud Platform (such as a BigQuery dataset or a Pub/Sub topic), or outside of Google Cloud Platform. Clients can use the `linked_resource` field in the Entry resource to refer to the original resource ID of the source system. An Entry resource contains resource details, such as its schema. An Entry can also be used to attach flexible metadata, such as a Tag.',
  })

export type GoogleCloudDatacatalogV1beta1Entry = z.infer<
  typeof GoogleCloudDatacatalogV1beta1EntrySchema
>

export const GoogleCloudDatacatalogV1beta1EntryGroupSchema = z
  .object({
    dataCatalogTimestamps: GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.meta({
      description:
        'Output only. Timestamps about this EntryGroup. Default value is empty timestamps.',
      readOnly: true,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Entry group description, which can consist of several sentences or paragraphs that describe entry group contents. Default value is an empty string.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'A short name to identify the entry group, for example, "analytics data - jan 2011". Default value is an empty string.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the entry group in URL format. Example: * projects/{project_id}/locations/{location}/entryGroups/{entry_group_id} Note that this EntryGroup and its child resources may not actually be stored in the location in this name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EntryGroup Metadata. An EntryGroup resource represents a logical grouping of zero or more Data Catalog Entry resources.',
  })

export type GoogleCloudDatacatalogV1beta1EntryGroup = z.infer<
  typeof GoogleCloudDatacatalogV1beta1EntryGroupSchema
>

type GoogleCloudDatacatalogV1beta1SerializedPolicyTagType = {
  childPolicyTags?: GoogleCloudDatacatalogV1beta1SerializedPolicyTagType[]
  description?: string
  displayName?: string
  policyTag?: string
}

export const GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema: z.ZodType<GoogleCloudDatacatalogV1beta1SerializedPolicyTagType> =
  z
    .object({
      childPolicyTags: z
        .array(z.lazy(() => GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema))
        .meta({ description: 'Children of the policy tag if any.' })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'Description of the serialized policy tag. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
        })
        .exactOptional(),
      displayName: z
        .string()
        .meta({
          description:
            'Required. Display name of the policy tag. Max 200 bytes when encoded in UTF-8.',
        })
        .exactOptional(),
      policyTag: z
        .string()
        .meta({
          description:
            'Resource name of the policy tag. This field will be ignored when calling ImportTaxonomies.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Message representing one policy tag when exported as a nested proto.' })

export type GoogleCloudDatacatalogV1beta1SerializedPolicyTag = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema = z
  .object({
    activatedPolicyTypes: z
      .array(z.enum(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL']))
      .meta({ description: 'A list of policy types that are activated for a taxonomy.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of the serialized taxonomy. The length of the description is limited to 2000 bytes when encoded in UTF-8. If not set, defaults to an empty description.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. Display name of the taxonomy. Max 200 bytes when encoded in UTF-8.',
      })
      .exactOptional(),
    policyTags: z
      .array(GoogleCloudDatacatalogV1beta1SerializedPolicyTagSchema)
      .meta({ description: 'Top level policy tags associated with the taxonomy if any.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message capturing a taxonomy and its policy tag hierarchy as a nested proto. Used for taxonomy import/export and mutation.',
  })

export type GoogleCloudDatacatalogV1beta1SerializedTaxonomy = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema = z
  .object({
    taxonomies: z
      .array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema)
      .meta({ description: 'List of taxonomies and policy tags in a tree structure.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ExportTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema = z.object({
  displayName: z
    .string()
    .meta({
      description: 'Required. The display name of the enum value. Must not be an empty string.',
    })
    .exactOptional(),
})

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValue = z.infer<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema = z.object({
  allowedValues: z
    .array(GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeEnumValueSchema)
    .exactOptional(),
})

export type GoogleCloudDatacatalogV1beta1FieldTypeEnumType = z.infer<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema
>

export const GoogleCloudDatacatalogV1beta1FieldTypeSchema = z.object({
  enumType: GoogleCloudDatacatalogV1beta1FieldTypeEnumTypeSchema.meta({
    description: 'Represents an enum type.',
  }).exactOptional(),
  primitiveType: z
    .enum(['PRIMITIVE_TYPE_UNSPECIFIED', 'DOUBLE', 'STRING', 'BOOL', 'TIMESTAMP'])
    .meta({ description: 'Represents primitive types - string, bool etc.' })
    .exactOptional(),
})

export type GoogleCloudDatacatalogV1beta1FieldType = z.infer<
  typeof GoogleCloudDatacatalogV1beta1FieldTypeSchema
>

export const GoogleCloudDatacatalogV1beta1InlineSourceSchema = z
  .object({
    taxonomies: z
      .array(GoogleCloudDatacatalogV1beta1SerializedTaxonomySchema)
      .meta({ description: 'Required. Taxonomies to be imported.' })
      .exactOptional(),
  })
  .meta({ description: 'Inline source used for taxonomies import.' })

export type GoogleCloudDatacatalogV1beta1InlineSource = z.infer<
  typeof GoogleCloudDatacatalogV1beta1InlineSourceSchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema = z
  .object({
    inlineSource: GoogleCloudDatacatalogV1beta1InlineSourceSchema.meta({
      description: 'Inline source used for taxonomies to be imported.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for ImportTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequest = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema = z
  .object({
    identity: z.string().meta({ description: 'P4SA Identity of the service.' }).exactOptional(),
    name: z
      .enum(['MANAGING_SYSTEM_UNSPECIFIED', 'MANAGING_SYSTEM_DATAPLEX', 'MANAGING_SYSTEM_OTHER'])
      .meta({ description: 'The Google Cloud service name.' })
      .exactOptional(),
  })
  .meta({ description: 'The source system of the Taxonomy.' })

export type GoogleCloudDatacatalogV1beta1TaxonomyService = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema
>

export const GoogleCloudDatacatalogV1beta1TaxonomySchema = z
  .object({
    activatedPolicyTypes: z
      .array(z.enum(['POLICY_TYPE_UNSPECIFIED', 'FINE_GRAINED_ACCESS_CONTROL']))
      .meta({
        description:
          'Optional. A list of policy types that are activated for this taxonomy. If not set, defaults to an empty list.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of this taxonomy. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. User defined name of this taxonomy. It must: contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8. The taxonomy display name must be unique within an organization.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of this taxonomy, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{id}".',
        readOnly: true,
      })
      .exactOptional(),
    policyTagCount: z
      .int32()
      .meta({
        description: 'Output only. Number of policy tags contained in this taxonomy.',
        readOnly: true,
      })
      .exactOptional(),
    service: GoogleCloudDatacatalogV1beta1TaxonomyServiceSchema.meta({
      description:
        "Output only. Identity of the service which owns the Taxonomy. This field is only populated when the taxonomy is created by a Google Cloud service. Currently only 'DATAPLEX' is supported.",
      readOnly: true,
    }).exactOptional(),
    taxonomyTimestamps: GoogleCloudDatacatalogV1beta1SystemTimestampsSchema.meta({
      description:
        'Output only. Timestamps about this taxonomy. Only create_time and update_time are used.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'A taxonomy is a collection of policy tags that classify data along a common axis. For instance a data *sensitivity* taxonomy could contain policy tags denoting PII such as age, zipcode, and SSN. A data *origin* taxonomy could contain policy tags to distinguish user data, employee data, partner data, public data.',
  })

export type GoogleCloudDatacatalogV1beta1Taxonomy = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TaxonomySchema
>

export const GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema = z
  .object({
    taxonomies: z
      .array(GoogleCloudDatacatalogV1beta1TaxonomySchema)
      .meta({ description: 'Taxonomies that were imported.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ImportTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema = z
  .object({
    entries: z
      .array(GoogleCloudDatacatalogV1beta1EntrySchema)
      .meta({ description: 'Entry details.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListEntries.' })

export type GoogleCloudDatacatalogV1beta1ListEntriesResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema = z
  .object({
    entryGroups: z
      .array(GoogleCloudDatacatalogV1beta1EntryGroupSchema)
      .meta({ description: 'EntryGroup details.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListEntryGroups.' })

export type GoogleCloudDatacatalogV1beta1ListEntryGroupsResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1PolicyTagSchema = z
  .object({
    childPolicyTags: z
      .array(z.string())
      .meta({
        description: 'Output only. Resource names of child policy tags of this policy tag.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of this policy tag. It must: contain only unicode characters, tabs, newlines, carriage returns and page breaks; and be at most 2000 bytes long when encoded in UTF-8. If not set, defaults to an empty description. If not set, defaults to an empty description.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. User defined name of this policy tag. It must: be unique within the parent taxonomy; contain only unicode letters, numbers, underscores, dashes and spaces; not start or end with spaces; and be at most 200 bytes long when encoded in UTF-8.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of this policy tag, whose format is: "projects/{project_number}/locations/{location_id}/taxonomies/{taxonomy_id}/policyTags/{id}".',
        readOnly: true,
      })
      .exactOptional(),
    parentPolicyTag: z
      .string()
      .meta({
        description:
          'Resource name of this policy tag\'s parent policy tag (e.g. for the "LatLong" policy tag in the example above, this field contains the resource name of the "Geolocation" policy tag). If empty, it means this policy tag is a top level policy tag (e.g. this field is empty for the "Geolocation" policy tag in the example above). If not set, defaults to an empty string.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Denotes one policy tag in a taxonomy (e.g. ssn). Policy Tags can be defined in a hierarchy. For example, consider the following hierarchy: Geolocation -> (LatLong, City, ZipCode). PolicyTag "Geolocation" contains three child policy tags: "LatLong", "City", and "ZipCode".',
  })

export type GoogleCloudDatacatalogV1beta1PolicyTag = z.infer<
  typeof GoogleCloudDatacatalogV1beta1PolicyTagSchema
>

export const GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    policyTags: z
      .array(GoogleCloudDatacatalogV1beta1PolicyTagSchema)
      .meta({ description: 'The policy tags that are in the requested taxonomy.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListPolicyTags.' })

export type GoogleCloudDatacatalogV1beta1ListPolicyTagsResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display name of the enum value.' })
      .exactOptional(),
  })
  .meta({ description: 'Holds an enum value.' })

export type GoogleCloudDatacatalogV1beta1TagFieldEnumValue = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema
>

export const GoogleCloudDatacatalogV1beta1TagFieldSchema = z
  .object({
    boolValue: z
      .boolean()
      .meta({ description: 'Holds the value for a tag field with boolean type.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. The display name of this field.', readOnly: true })
      .exactOptional(),
    doubleValue: z
      .number()
      .meta({ description: 'Holds the value for a tag field with double type.' })
      .exactOptional(),
    enumValue: GoogleCloudDatacatalogV1beta1TagFieldEnumValueSchema.meta({
      description:
        'Holds the value for a tag field with enum type. This value must be one of the allowed values in the definition of this enum.',
    }).exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          'Output only. The order of this field with respect to other fields in this tag. It can be set in Tag. For example, a higher value can indicate a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
        readOnly: true,
      })
      .exactOptional(),
    stringValue: z
      .string()
      .meta({ description: 'Holds the value for a tag field with string type.' })
      .exactOptional(),
    timestampValue: z
      .string()
      .meta({ description: 'Holds the value for a tag field with timestamp type.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains the value and supporting information for a field within a Tag.' })

export type GoogleCloudDatacatalogV1beta1TagField = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TagFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagSchema = z
  .object({
    column: z
      .string()
      .meta({
        description:
          'Resources like Entry can have schemas associated with them. This scope allows users to attach tags to an individual column based on that schema. For attaching a tag to a nested column, use `.` to separate the column names. Example: * `outer_column.inner_column`',
      })
      .exactOptional(),
    fields: z
      .record(z.string(), GoogleCloudDatacatalogV1beta1TagFieldSchema)
      .meta({
        description:
          "Required. This maps the ID of a tag field to the value of and additional information about that field. Valid field IDs are defined by the tag's template. A tag must have at least 1 field and at most 500 fields.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the tag in URL format. Example: * projects/{project_id}/locations/{location}/entrygroups/{entry_group_id}/entries/{entry_id}/tags/{tag_id} where `tag_id` is a system-generated identifier. Note that this Tag may not actually be stored in the location in this name.',
      })
      .exactOptional(),
    template: z
      .string()
      .meta({
        description:
          'Required. The resource name of the tag template that this tag uses. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} This field cannot be modified after creation.',
      })
      .exactOptional(),
    templateDisplayName: z
      .string()
      .meta({ description: 'Output only. The display name of the tag template.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Tags are used to attach custom metadata to Data Catalog resources. Tags conform to the specifications within their tag template. See [Data Catalog IAM](https://cloud.google.com/data-catalog/docs/concepts/iam) for information on the permissions needed to create or view tags.',
  })

export type GoogleCloudDatacatalogV1beta1Tag = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TagSchema
>

export const GoogleCloudDatacatalogV1beta1ListTagsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results. It is set to empty if no items remain in results.',
      })
      .exactOptional(),
    tags: z
      .array(GoogleCloudDatacatalogV1beta1TagSchema)
      .meta({ description: 'Tag details.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListTags.' })

export type GoogleCloudDatacatalogV1beta1ListTagsResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ListTagsResponseSchema
>

export const GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token used to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    taxonomies: z
      .array(GoogleCloudDatacatalogV1beta1TaxonomySchema)
      .meta({ description: 'Taxonomies that the project contains.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListTaxonomies.' })

export type GoogleCloudDatacatalogV1beta1ListTaxonomiesResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema
>

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema = z
  .object({
    newEnumValueDisplayName: z
      .string()
      .meta({
        description:
          'Required. The new display name of the enum value. For example, `my_new_enum_value`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for RenameTagTemplateFieldEnumValue.' })

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequest = z.infer<
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema
>

export const GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema = z
  .object({
    newTagTemplateFieldId: z
      .string()
      .meta({
        description:
          'Required. The new ID of this tag template field. For example, `my_new_field`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for RenameTagTemplateField.' })

export type GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequest = z.infer<
  typeof GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema = z
  .object({
    includeGcpPublicDatasets: z
      .boolean()
      .meta({
        description:
          'If `true`, include Google Cloud public datasets in the search results. Info on Google Cloud public datasets is available at https://cloud.google.com/public-datasets/. By default, Google Cloud public datasets are excluded.',
      })
      .exactOptional(),
    includeOrgIds: z
      .array(z.string())
      .meta({
        description:
          'The list of organization IDs to search within. To find your organization ID, follow instructions in https://cloud.google.com/resource-manager/docs/creating-managing-organization.',
      })
      .exactOptional(),
    includeProjectIds: z
      .array(z.string())
      .meta({
        description:
          'The list of project IDs to search within. To learn more about the distinction between project names/IDs/numbers, go to https://cloud.google.com/docs/overview/#projects.',
      })
      .exactOptional(),
    restrictedLocations: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of locations to search within. 1. If empty, search will be performed in all locations; 2. If any of the locations are NOT in the valid locations list, error will be returned; 3. Otherwise, search only the given locations for matching results. Typical usage is to leave this field empty. When a location is unreachable as returned in the `SearchCatalogResponse.unreachable` field, users can repeat the search request with this parameter set to get additional information on the error. Valid locations: * asia-east1 * asia-east2 * asia-northeast1 * asia-northeast2 * asia-northeast3 * asia-south1 * asia-southeast1 * australia-southeast1 * eu * europe-north1 * europe-west1 * europe-west2 * europe-west3 * europe-west4 * europe-west6 * global * northamerica-northeast1 * southamerica-east1 * us * us-central1 * us-east1 * us-east4 * us-west1 * us-west2',
      })
      .exactOptional(),
  })
  .meta({ description: 'The criteria that select the subspace used for query matching.' })

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequestScope = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema = z
  .object({
    orderBy: z
      .string()
      .meta({
        description:
          'Specifies the ordering of results, currently supported case-sensitive choices are: * `relevance`, only supports descending * `last_modified_timestamp [asc|desc]`, defaults to descending if not specified * `default` that can only be descending If not specified, defaults to `relevance` descending.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Number of results in the search page. If <=0 then defaults to 10. Max limit for page_size is 1000. Throws an invalid argument for page_size > 1000.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Optional. Pagination token returned in an earlier SearchCatalogResponse.next_page_token, which indicates that this is a continuation of a prior SearchCatalogRequest call, and that the system should return the next page of data. If empty, the first page is returned.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Optional. The query string in search query syntax. An empty query string will result in all data assets (in the specified scope) that the user has access to. Query strings can be simple as "x" or more qualified as: * name:x * column:x * description:y Note: Query tokens need to have a minimum of 3 characters for substring matching to work correctly. See [Data Catalog Search Syntax](https://cloud.google.com/data-catalog/docs/how-to/search-reference) for more information.',
      })
      .exactOptional(),
    scope: GoogleCloudDatacatalogV1beta1SearchCatalogRequestScopeSchema.meta({
      description:
        'Required. The scope of this search request. A `scope` that has empty `include_org_ids`, `include_project_ids` AND false `include_gcp_public_datasets` is considered invalid. Data Catalog will return an error in such a case.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for SearchCatalog.' })

export type GoogleCloudDatacatalogV1beta1SearchCatalogRequest = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema = z
  .object({
    linkedResource: z
      .string()
      .meta({
        description:
          'The full name of the cloud resource the entry belongs to. See: https://cloud.google.com/apis/design/resource_names#full_resource_name. Example: * `//bigquery.googleapis.com/projects/projectId/datasets/datasetId/tables/tableId`',
      })
      .exactOptional(),
    modifyTime: z
      .string()
      .meta({ description: 'Last-modified timestamp of the entry from the managing system.' })
      .exactOptional(),
    relativeResourceName: z
      .string()
      .meta({
        description:
          'The relative resource name of the resource in URL format. Examples: * `projects/{project_id}/locations/{location_id}/entryGroups/{entry_group_id}/entries/{entry_id}` * `projects/{project_id}/tagTemplates/{tag_template_id}`',
      })
      .exactOptional(),
    searchResultSubtype: z
      .string()
      .meta({
        description:
          'Sub-type of the search result. This is a dot-delimited description of the resource\'s full type, and is the same as the value callers would provide in the "type" search facet. Examples: `entry.table`, `entry.dataStream`, `tagTemplate`.',
      })
      .exactOptional(),
    searchResultType: z
      .enum(['SEARCH_RESULT_TYPE_UNSPECIFIED', 'ENTRY', 'TAG_TEMPLATE', 'ENTRY_GROUP'])
      .meta({
        description:
          'Type of the search result. This field can be used to determine which Get method to call to fetch the full resource.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A result that appears in the response of a search request. Each result captures details of one entry that matches the search.',
  })

export type GoogleCloudDatacatalogV1beta1SearchCatalogResult = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema
>

export const GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The token that can be used to retrieve the next page of results.' })
      .exactOptional(),
    results: z
      .array(GoogleCloudDatacatalogV1beta1SearchCatalogResultSchema)
      .meta({ description: 'Search results.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The approximate total number of entries matched by the query.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({
        description:
          'Unreachable locations. Search result does not include data from those locations. Users can get additional information on the error by repeating the search request with a more restrictive parameter -- setting the value for `SearchDataCatalogRequest.scope.restricted_locations`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SearchCatalog.' })

export type GoogleCloudDatacatalogV1beta1SearchCatalogResponse = z.infer<
  typeof GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description for this field. Defaults to an empty string.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name for this field. Defaults to an empty string.' })
      .exactOptional(),
    isRequired: z
      .boolean()
      .meta({ description: 'Whether this is a required field. Defaults to false.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the tag template field in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template}/fields/{field} Note that this TagTemplateField may not actually be stored in the location in this name.',
        readOnly: true,
      })
      .exactOptional(),
    order: z
      .int32()
      .meta({
        description:
          'The order of this field with respect to other fields in this tag template. A higher value indicates a more important field. The value can be negative. Multiple fields can have the same order, and field orders within a tag do not have to be sequential.',
      })
      .exactOptional(),
    type: GoogleCloudDatacatalogV1beta1FieldTypeSchema.meta({
      description: 'Required. The type of value this tag field can contain.',
    }).exactOptional(),
  })
  .meta({ description: 'The template for an individual field within a tag template.' })

export type GoogleCloudDatacatalogV1beta1TagTemplateField = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema
>

export const GoogleCloudDatacatalogV1beta1TagTemplateSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display name for this template. Defaults to an empty string.' })
      .exactOptional(),
    fields: z
      .record(z.string(), GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema)
      .meta({
        description:
          'Required. Map of tag template field IDs to the settings for the field. This map is an exhaustive list of the allowed fields. This map must contain at least one field and at most 500 fields. The keys to this map are tag template field IDs. Field IDs can contain letters (both uppercase and lowercase), numbers (0-9) and underscores (_). Field IDs must be at least 1 character long and at most 64 characters long. Field IDs must start with a letter or underscore.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the tag template in URL format. Example: * projects/{project_id}/locations/{location}/tagTemplates/{tag_template_id} Note that this TagTemplate and its child resources may not actually be stored in the location in this name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A tag template defines a tag, which can have one or more typed fields. The template is used to create and attach the tag to Google Cloud resources. [Tag template roles](https://cloud.google.com/iam/docs/understanding-roles#data-catalog-roles) provide permissions to create, edit, and use the template. See, for example, the [TagTemplate User](https://cloud.google.com/data-catalog/docs/how-to/template-user) role, which includes permission to use the tag template to tag resources.',
  })

export type GoogleCloudDatacatalogV1beta1TagTemplate = z.infer<
  typeof GoogleCloudDatacatalogV1beta1TagTemplateSchema
>

export const PolicySchema = z
  .object({
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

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

export const postV1beta1CatalogSearchHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1SearchCatalogRequestSchema,
  response: GoogleCloudDatacatalogV1beta1SearchCatalogResponseSchema,
})

export const getV1beta1EntriesLookupHandler = defineHandler({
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
    linkedResource: z.string().exactOptional(),
    sqlResource: z.string().exactOptional(),
  }),
  response: GoogleCloudDatacatalogV1beta1EntrySchema,
})

export const getV1beta1NameHandler = defineHandler({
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
    readMask: z.string().exactOptional(),
  }),
  response: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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
  }),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
  response: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
})

export const postV1beta1NameRenameHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1RenameTagTemplateFieldEnumValueRequestSchema,
  response: GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
})

export const getV1beta1ParentEntriesHandler = defineHandler({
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
    readMask: z.string().exactOptional(),
  }),
  response: GoogleCloudDatacatalogV1beta1ListEntriesResponseSchema,
})

export const postV1beta1ParentEntriesHandler = defineHandler({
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
    entryId: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogV1beta1EntrySchema,
  response: GoogleCloudDatacatalogV1beta1EntrySchema,
})

export const getV1beta1ParentEntryGroupsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogV1beta1ListEntryGroupsResponseSchema,
})

export const postV1beta1ParentEntryGroupsHandler = defineHandler({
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
    entryGroupId: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogV1beta1EntryGroupSchema,
  response: GoogleCloudDatacatalogV1beta1EntryGroupSchema,
})

export const postV1beta1ParentFieldsHandler = defineHandler({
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
    tagTemplateFieldId: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
  response: GoogleCloudDatacatalogV1beta1TagTemplateFieldSchema,
})

export const getV1beta1ParentPolicyTagsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogV1beta1ListPolicyTagsResponseSchema,
})

export const postV1beta1ParentPolicyTagsHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
  response: GoogleCloudDatacatalogV1beta1PolicyTagSchema,
})

export const postV1beta1ParentTagTemplatesHandler = defineHandler({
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
    tagTemplateId: z.string().exactOptional(),
  }),
  json: GoogleCloudDatacatalogV1beta1TagTemplateSchema,
  response: GoogleCloudDatacatalogV1beta1TagTemplateSchema,
})

export const getV1beta1ParentTagsHandler = defineHandler({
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
  response: GoogleCloudDatacatalogV1beta1ListTagsResponseSchema,
})

export const postV1beta1ParentTagsHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1TagSchema,
  response: GoogleCloudDatacatalogV1beta1TagSchema,
})

export const getV1beta1ParentTaxonomiesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudDatacatalogV1beta1ListTaxonomiesResponseSchema,
})

export const postV1beta1ParentTaxonomiesHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1TaxonomySchema,
  response: GoogleCloudDatacatalogV1beta1TaxonomySchema,
})

export const getV1beta1ParentTaxonomiesExportHandler = defineHandler({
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
    serializedTaxonomies: z.stringbool().exactOptional(),
    taxonomies: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GoogleCloudDatacatalogV1beta1ExportTaxonomiesResponseSchema,
})

export const postV1beta1ParentTaxonomiesImportHandler = defineHandler({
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
  json: GoogleCloudDatacatalogV1beta1ImportTaxonomiesRequestSchema,
  response: GoogleCloudDatacatalogV1beta1ImportTaxonomiesResponseSchema,
})

export const postV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
