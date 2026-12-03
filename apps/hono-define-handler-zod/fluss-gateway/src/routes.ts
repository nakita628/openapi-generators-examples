import { defineHandler } from 'hono/factory'
import * as z from 'zod'

type WireDataTypeType =
  | { nullable?: boolean; type: 'BOOLEAN' }
  | { nullable?: boolean; type: 'TINYINT' }
  | { nullable?: boolean; type: 'SMALLINT' }
  | { nullable?: boolean; type: 'INTEGER' }
  | { nullable?: boolean; type: 'BIGINT' }
  | { nullable?: boolean; type: 'FLOAT' }
  | { nullable?: boolean; type: 'DOUBLE' }
  | { length: number; nullable?: boolean; type: 'CHAR' }
  | { nullable?: boolean; type: 'STRING' }
  | { nullable?: boolean; precision: number; scale: number; type: 'DECIMAL' }
  | { nullable?: boolean; type: 'DATE' }
  | { nullable?: boolean; precision: number; type: 'TIME_WITHOUT_TIME_ZONE' }
  | { nullable?: boolean; precision: number; type: 'TIMESTAMP_WITHOUT_TIME_ZONE' }
  | { nullable?: boolean; precision: number; type: 'TIMESTAMP_WITH_LOCAL_TIME_ZONE' }
  | { nullable?: boolean; type: 'BYTES' }
  | { length: number; nullable?: boolean; type: 'BINARY' }
  | { element_type: WireDataTypeType; nullable?: boolean; type: 'ARRAY' }
  | { key_type: WireDataTypeType; nullable?: boolean; type: 'MAP'; value_type: WireDataTypeType }
  | { fields: z.infer<typeof WireRowFieldSchema>[]; nullable?: boolean; type: 'ROW' }

export const WireDataTypeSchema: z.ZodType<WireDataTypeType> = z
  .xor([
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('BOOLEAN') }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('TINYINT') }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('SMALLINT') }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('INTEGER') }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('BIGINT') }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('FLOAT') }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('DOUBLE') }),
    z.strictObject({
      length: z.int32().min(0),
      nullable: z.boolean().exactOptional(),
      type: z.literal('CHAR'),
    }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('STRING') }),
    z.strictObject({
      nullable: z.boolean().exactOptional(),
      precision: z.int32().min(1).max(38),
      scale: z.int32().min(0).max(38),
      type: z.literal('DECIMAL'),
    }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('DATE') }),
    z.strictObject({
      nullable: z.boolean().exactOptional(),
      precision: z.int32().min(0).max(9),
      type: z.literal('TIME_WITHOUT_TIME_ZONE'),
    }),
    z.strictObject({
      nullable: z.boolean().exactOptional(),
      precision: z.int32().min(0).max(9),
      type: z.literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
    }),
    z.strictObject({
      nullable: z.boolean().exactOptional(),
      precision: z.int32().min(0).max(9),
      type: z.literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
    }),
    z.strictObject({ nullable: z.boolean().exactOptional(), type: z.literal('BYTES') }),
    z.strictObject({
      length: z.int().min(0),
      nullable: z.boolean().exactOptional(),
      type: z.literal('BINARY'),
    }),
    z.strictObject({
      element_type: z.lazy(() => WireDataTypeSchema),
      nullable: z.boolean().exactOptional(),
      type: z.literal('ARRAY'),
    }),
    z.strictObject({
      key_type: z.lazy(() => WireDataTypeSchema),
      nullable: z.boolean().exactOptional(),
      type: z.literal('MAP'),
      value_type: z.lazy(() => WireDataTypeSchema),
    }),
    z.strictObject({
      fields: z.array(z.lazy(() => WireRowFieldSchema)),
      nullable: z.boolean().exactOptional(),
      type: z.literal('ROW'),
    }),
  ])
  .meta({ description: 'The exact recursive Fluss type as it appears on the wire.' })

export type WireDataType = z.infer<typeof WireDataTypeSchema>

type WireRowFieldType = {
  description?: string
  field_type: z.infer<typeof WireDataTypeSchema>
  name: string
}

export const WireRowFieldSchema: z.ZodType<WireRowFieldType> = z
  .strictObject({
    description: z.string().exactOptional(),
    field_type: z.lazy(() => WireDataTypeSchema),
    name: z.string(),
  })
  .meta({ description: 'One `ROW` field. Server-assigned field IDs are not exposed.' })

export type WireRowField = z.infer<typeof WireRowFieldSchema>

export const ColumnDataTypeSchema = z
  .xor([
    z.strictObject({ type: z.literal('BOOLEAN') }),
    z.strictObject({ type: z.literal('TINYINT') }),
    z.strictObject({ type: z.literal('SMALLINT') }),
    z.strictObject({ type: z.literal('INTEGER') }),
    z.strictObject({ type: z.literal('BIGINT') }),
    z.strictObject({ type: z.literal('FLOAT') }),
    z.strictObject({ type: z.literal('DOUBLE') }),
    z.strictObject({ length: z.int32().min(0), type: z.literal('CHAR') }),
    z.strictObject({ type: z.literal('STRING') }),
    z.strictObject({
      precision: z.int32().min(1).max(38),
      scale: z.int32().min(0).max(38),
      type: z.literal('DECIMAL'),
    }),
    z.strictObject({ type: z.literal('DATE') }),
    z.strictObject({
      precision: z.int32().min(0).max(9),
      type: z.literal('TIME_WITHOUT_TIME_ZONE'),
    }),
    z.strictObject({
      precision: z.int32().min(0).max(9),
      type: z.literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
    }),
    z.strictObject({
      precision: z.int32().min(0).max(9),
      type: z.literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
    }),
    z.strictObject({ type: z.literal('BYTES') }),
    z.strictObject({ length: z.int().min(0), type: z.literal('BINARY') }),
    z.strictObject({ element_type: WireDataTypeSchema, type: z.literal('ARRAY') }),
    z.strictObject({
      key_type: WireDataTypeSchema,
      type: z.literal('MAP'),
      value_type: WireDataTypeSchema,
    }),
    z.strictObject({ fields: z.array(WireRowFieldSchema), type: z.literal('ROW') }),
  ])
  .meta({ description: 'A Fluss column type; top-level nullability is declared by the column.' })

export type ColumnDataType = z.infer<typeof ColumnDataTypeSchema>

export const TableChangeBodySchema = z
  .xor([
    z
      .object({
        comment: z.string().nullable().exactOptional(),
        data_type: ColumnDataTypeSchema,
        kind: z.literal('add_column'),
        name: z.string(),
      })
      .meta({
        description: 'An added column must be nullable: existing rows have no value for it.',
      }),
    z.object({ key: z.string(), kind: z.literal('set_config'), value: z.string() }),
    z
      .object({ key: z.string(), kind: z.literal('reset_config') })
      .meta({ description: 'Removes the explicitly configured value.' }),
  ])
  .meta({
    description:
      'One supported table change. Config keys under `table.` address Fluss table properties;\nother keys address custom properties.',
  })

export type TableChangeBody = z.infer<typeof TableChangeBodySchema>

export const AlterTableBodySchema = z
  .strictObject({
    changes: z
      .array(TableChangeBodySchema)
      .meta({ description: 'The server currently rejects mixing schema and config changes.' }),
  })
  .meta({
    description: 'Body of `PATCH /v1/clusters/{cluster}/databases/{database}/tables/{table}`.',
  })

export type AlterTableBody = z.infer<typeof AlterTableBodySchema>

export const ClustersResponseSchema = z
  .object({ clusters: z.array(z.string()) })
  .meta({
    description:
      'Response of `GET /v1/clusters`: the IDs used in the cluster-scoped paths of the other APIs.',
  })

export type ClustersResponse = z.infer<typeof ClustersResponseSchema>

export const ColumnBodySchema = z
  .strictObject({
    comment: z.string().nullable().exactOptional(),
    data_type: ColumnDataTypeSchema,
    name: z.string(),
    nullable: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Primary-key columns default to false and reject true; other columns default to true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'One column; top-level nullability belongs here, not inside `data_type`.' })

export type ColumnBody = z.infer<typeof ColumnBodySchema>

export const ColumnResponseSchema = z
  .object({
    comment: z.string().exactOptional(),
    data_type: ColumnDataTypeSchema,
    name: z.string(),
    nullable: z.boolean(),
  })
  .meta({ description: 'One column of a table schema.' })

export type ColumnResponse = z.infer<typeof ColumnResponseSchema>

export const CreateDatabaseBodySchema = z
  .strictObject({ database: z.string() })
  .meta({ description: 'Body of `POST /v1/clusters/{cluster}/databases`.' })

export type CreateDatabaseBody = z.infer<typeof CreateDatabaseBodySchema>

export const CreatePartitionBodySchema = z
  .strictObject({ partition: z.record(z.string(), z.string()) })
  .meta({ description: 'Body of `POST .../tables/{table}/partitions`.' })

export type CreatePartitionBody = z.infer<typeof CreatePartitionBodySchema>

export const DistributionBodySchema = z
  .strictObject({ bucket_count: z.int32().min(1), bucket_keys: z.array(z.string()) })
  .meta({ description: 'The bucket distribution of a table definition.' })

export type DistributionBody = z.infer<typeof DistributionBodySchema>

export const CreateTableBodySchema = z
  .strictObject({
    columns: z.array(ColumnBodySchema),
    comment: z.string().nullable().exactOptional(),
    configs: z
      .record(z.string(), z.string())
      .meta({ description: 'Fluss table properties, validated by the server.' })
      .exactOptional(),
    custom_properties: z
      .record(z.string(), z.string())
      .meta({
        description: 'Custom table metadata; keys must not use the reserved `table.` prefix.',
      })
      .exactOptional(),
    distribution: z.xor([z.null(), DistributionBodySchema]).exactOptional(),
    partitioned_by: z.array(z.string()).exactOptional(),
    primary_key: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Primary-key columns; omit for a log table.' })
      .exactOptional(),
    table_name: z.string(),
    validate_only: z
      .boolean()
      .meta({ description: 'Build and validate the definition locally without creating anything.' })
      .exactOptional(),
  })
  .meta({ description: 'Body of `POST /v1/clusters/{cluster}/databases/{database}/tables`.' })

export type CreateTableBody = z.infer<typeof CreateTableBodySchema>

export const DatabaseResponseSchema = z
  .object({ database: z.string() })
  .meta({ description: 'Response of a database creation.' })

export type DatabaseResponse = z.infer<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = z
  .object({
    databases: z.array(z.string()),
    next_page_token: z
      .string()
      .meta({ description: 'Present only while more entries follow.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of `GET /v1/clusters/{cluster}/databases`.' })

export type DatabasesResponse = z.infer<typeof DatabasesResponseSchema>

export const DistributionResponseSchema = z
  .object({ bucket_count: z.int32().min(1), bucket_keys: z.array(z.string()) })
  .meta({ description: 'The bucket distribution of a table.' })

export type DistributionResponse = z.infer<typeof DistributionResponseSchema>

export const ErrorCodeSchema = z
  .enum([
    'already_exists',
    'backend',
    'cancelled',
    'cluster_already_exists',
    'cluster_not_found',
    'database_already_exists',
    'database_not_empty',
    'database_not_found',
    'failed_precondition',
    'internal',
    'invalid_argument',
    'limit_exceeded',
    'method_not_allowed',
    'not_acceptable',
    'not_found',
    'partition_already_exists',
    'partition_not_found',
    'resource_exhausted',
    'storage_backpressure',
    'table_already_exists',
    'table_not_found',
    'timeout',
    'unauthenticated',
    'unauthorized',
    'unavailable',
    'unsupported',
    'unsupported_media_type',
  ])
  .meta({ description: 'Stable error code, resource-specific where the error names a resource.' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorBodySchema = z
  .object({
    code: ErrorCodeSchema,
    message: z.string(),
    request_id: z
      .uuid()
      .meta({
        description: 'Correlates the response with the `x-request-id` header and the access log.',
      }),
  })
  .meta({ description: 'Body of the REST error envelope.' })

export type ErrorBody = z.infer<typeof ErrorBodySchema>

export const ErrorEnvelopeSchema = z
  .object({ error: ErrorBodySchema })
  .meta({
    description: 'REST error envelope: `{"error": {"code", "message", "request_id"}}`.',
    examples: [
      {
        error: {
          code: 'table_not_found',
          message: 'table `mydb.orders` does not exist',
          request_id: '8f6c7f4a-f9b8-4c71-91ec-6e5578d7a913',
        },
      },
    ],
  })

export type ErrorEnvelope = z.infer<typeof ErrorEnvelopeSchema>

export const HealthResponseSchema = z
  .object({
    status: z.string(),
    uptime_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Milliseconds since the gateway process started.' }),
  })
  .meta({ description: 'Response of `GET /health`: liveness plus process uptime.' })

export type HealthResponse = z.infer<typeof HealthResponseSchema>

export const PartitionEntrySchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Native partition name; percent-encode it as a path segment when deleting.',
      }),
    partition: z.record(z.string(), z.string()),
  })
  .meta({ description: 'One partition in a listing.' })

export type PartitionEntry = z.infer<typeof PartitionEntrySchema>

export const PartitionResponseSchema = z
  .object({ database: z.string(), partition: z.record(z.string(), z.string()), table: z.string() })
  .meta({ description: 'Response of a partition creation.' })

export type PartitionResponse = z.infer<typeof PartitionResponseSchema>

export const PartitionsResponseSchema = z
  .object({
    next_page_token: z
      .string()
      .meta({ description: 'Present only while more entries follow.' })
      .exactOptional(),
    partitions: z.array(PartitionEntrySchema),
  })
  .meta({
    description:
      'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions`.',
  })

export type PartitionsResponse = z.infer<typeof PartitionsResponseSchema>

export const ReadyResponseSchema = z
  .object({ status: z.string() })
  .meta({ description: 'Response of `GET /ready`: the gateway accepts application traffic.' })

export type ReadyResponse = z.infer<typeof ReadyResponseSchema>

export const TableResponseSchema = z
  .object({
    columns: z.array(ColumnResponseSchema),
    comment: z.string().exactOptional(),
    configs: z
      .record(z.string(), z.string())
      .meta({ description: 'Fluss table properties.' })
      .exactOptional(),
    custom_properties: z
      .record(z.string(), z.string())
      .meta({ description: 'Custom table metadata.' })
      .exactOptional(),
    database: z.string(),
    distribution: DistributionResponseSchema.exactOptional(),
    partitioned_by: z.array(z.string()).exactOptional(),
    primary_key: z.array(z.string()).exactOptional(),
    table: z.string(),
  })
  .meta({
    description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}`.',
  })

export type TableResponse = z.infer<typeof TableResponseSchema>

export const TablesResponseSchema = z
  .object({
    next_page_token: z
      .string()
      .meta({ description: 'Present only while more entries follow.' })
      .exactOptional(),
    tables: z.array(z.string()),
  })
  .meta({ description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables`.' })

export type TablesResponse = z.infer<typeof TablesResponseSchema>

export const ValidateOnlyResponseSchema = z
  .object({
    column_count: z.int().min(0),
    database: z.string(),
    primary_key: z.array(z.string()),
    table: z.string(),
    validate_only: z.boolean(),
  })
  .meta({ description: 'The result of a successful local `validate_only` dry run.' })

export type ValidateOnlyResponse = z.infer<typeof ValidateOnlyResponseSchema>

export const WriteBodyEntryValueSchema = z
  .strictObject({
    append: z.object({}).exactOptional(),
    delete: z.object({}).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Opaque caller correlation value, unique within the request, echoed by every outcome.',
      }),
    upsert: z.object({}).exactOptional(),
  })
  .meta({
    description:
      'One request entry. Exactly one of `append`, `upsert`, or `delete` is required, and its value is\nthe row object.',
  })

export type WriteBodyEntryValue = z.infer<typeof WriteBodyEntryValueSchema>

export const WriteBodyValueSchema = z
  .strictObject({
    entries: z.array(WriteBodyEntryValueSchema).min(1),
    partial_update_columns: z
      .array(z.string())
      .min(1)
      .nullable()
      .meta({
        description:
          'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The write request body.\n\nThe row objects stay as raw JSON so that number lexemes survive to schema-aware decoding: a\nBIGINT or DECIMAL sent as a base-10 string must not pass through an `f64`.',
  })

export type WriteBodyValue = z.infer<typeof WriteBodyValueSchema>

export const WriteFailureResponseSchema = z.object({
  error_code: z
    .string()
    .meta({
      description:
        'A stable error code, plus `storage_backpressure` — a KV write the store refused under\nbackpressure. `timeout` marks an indeterminate outcome: the row may already be applied.',
    }),
  id: z.string(),
  message: z.string(),
})

export type WriteFailureResponse = z.infer<typeof WriteFailureResponseSchema>

export const WriteSuccessResponseSchema = z.object({ id: z.string() })

export type WriteSuccessResponse = z.infer<typeof WriteSuccessResponseSchema>

export const WriteResponseSchema = z
  .object({
    error_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n)),
    failures: z
      .array(WriteFailureResponseSchema)
      .meta({
        description:
          'Failures in input order. A verdict can be shared by entries that landed in one accumulator\nbatch.',
      }),
    row_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n)),
    success_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n)),
    successes: z
      .array(WriteSuccessResponseSchema)
      .meta({ description: 'Successes in input order.' }),
  })
  .meta({ description: 'Ordered, entry-correlated outcomes of one batch.' })

export type WriteResponse = z.infer<typeof WriteResponseSchema>

export const getHealthHandler = defineHandler({ response: HealthResponseSchema })

export const getReadyHandler = defineHandler({ response: ReadyResponseSchema })

export const getV1ClustersHandler = defineHandler({ response: ClustersResponseSchema })

export const getV1ClustersClusterDatabasesHandler = defineHandler({
  param: z.object({ cluster: z.string() }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: DatabasesResponseSchema,
})

export const postV1ClustersClusterDatabasesHandler = defineHandler({
  param: z.object({ cluster: z.string() }),
  json: CreateDatabaseBodySchema,
  response: DatabaseResponseSchema,
})

export const deleteV1ClustersClusterDatabasesDatabaseHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string() }),
})

export const getV1ClustersClusterDatabasesDatabaseTablesHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string() }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: TablesResponseSchema,
})

export const postV1ClustersClusterDatabasesDatabaseTablesHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string() }),
  json: CreateTableBodySchema,
  response: ValidateOnlyResponseSchema,
})

export const getV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string(), table: z.string() }),
  response: TableResponseSchema,
})

export const deleteV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string(), table: z.string() }),
})

export const patchV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string(), table: z.string() }),
  json: AlterTableBodySchema,
})

export const getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string(), table: z.string() }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: PartitionsResponseSchema,
})

export const postV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string(), table: z.string() }),
  json: CreatePartitionBodySchema,
  response: PartitionResponseSchema,
})

export const deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionHandler =
  defineHandler({
    param: z.object({
      cluster: z.string(),
      database: z.string(),
      table: z.string(),
      partition: z.string(),
    }),
  })

export const postV1ClustersClusterDatabasesDatabaseTablesTableRecordsHandler = defineHandler({
  param: z.object({ cluster: z.string(), database: z.string(), table: z.string() }),
  json: WriteBodyValueSchema,
  response: WriteResponseSchema,
})

export const getV1OpenapiJsonHandler = defineHandler({})
