import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

type WireDataTypeType =
  | { nullable?: boolean | undefined; type: 'BOOLEAN' }
  | { nullable?: boolean | undefined; type: 'TINYINT' }
  | { nullable?: boolean | undefined; type: 'SMALLINT' }
  | { nullable?: boolean | undefined; type: 'INTEGER' }
  | { nullable?: boolean | undefined; type: 'BIGINT' }
  | { nullable?: boolean | undefined; type: 'FLOAT' }
  | { nullable?: boolean | undefined; type: 'DOUBLE' }
  | { length: number; nullable?: boolean | undefined; type: 'CHAR' }
  | { nullable?: boolean | undefined; type: 'STRING' }
  | { nullable?: boolean | undefined; precision: number; scale: number; type: 'DECIMAL' }
  | { nullable?: boolean | undefined; type: 'DATE' }
  | { nullable?: boolean | undefined; precision: number; type: 'TIME_WITHOUT_TIME_ZONE' }
  | { nullable?: boolean | undefined; precision: number; type: 'TIMESTAMP_WITHOUT_TIME_ZONE' }
  | { nullable?: boolean | undefined; precision: number; type: 'TIMESTAMP_WITH_LOCAL_TIME_ZONE' }
  | { nullable?: boolean | undefined; type: 'BYTES' }
  | { length: number; nullable?: boolean | undefined; type: 'BINARY' }
  | { element_type: WireDataTypeType; nullable?: boolean | undefined; type: 'ARRAY' }
  | {
      key_type: WireDataTypeType
      nullable?: boolean | undefined
      type: 'MAP'
      value_type: WireDataTypeType
    }
  | {
      fields: v.InferOutput<typeof WireRowFieldSchema>[]
      nullable?: boolean | undefined
      type: 'ROW'
    }

export const WireDataTypeSchema: v.GenericSchema<WireDataTypeType> = v.pipe(
  v.union([
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('BOOLEAN') }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('TINYINT') }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('SMALLINT') }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('INTEGER') }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('BIGINT') }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('FLOAT') }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('DOUBLE') }),
    v.strictObject({
      length: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      nullable: v.optional(v.boolean()),
      type: v.literal('CHAR'),
    }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('STRING') }),
    v.strictObject({
      nullable: v.optional(v.boolean()),
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(38),
      ),
      scale: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(38),
      ),
      type: v.literal('DECIMAL'),
    }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('DATE') }),
    v.strictObject({
      nullable: v.optional(v.boolean()),
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9),
      ),
      type: v.literal('TIME_WITHOUT_TIME_ZONE'),
    }),
    v.strictObject({
      nullable: v.optional(v.boolean()),
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9),
      ),
      type: v.literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
    }),
    v.strictObject({
      nullable: v.optional(v.boolean()),
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9),
      ),
      type: v.literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
    }),
    v.strictObject({ nullable: v.optional(v.boolean()), type: v.literal('BYTES') }),
    v.strictObject({
      length: v.pipe(v.number(), v.integer(), v.minValue(0)),
      nullable: v.optional(v.boolean()),
      type: v.literal('BINARY'),
    }),
    v.strictObject({
      element_type: v.lazy(() => WireDataTypeSchema),
      nullable: v.optional(v.boolean()),
      type: v.literal('ARRAY'),
    }),
    v.strictObject({
      key_type: v.lazy(() => WireDataTypeSchema),
      nullable: v.optional(v.boolean()),
      type: v.literal('MAP'),
      value_type: v.lazy(() => WireDataTypeSchema),
    }),
    v.strictObject({
      fields: v.array(v.lazy(() => WireRowFieldSchema)),
      nullable: v.optional(v.boolean()),
      type: v.literal('ROW'),
    }),
  ]),
  v.description('The exact recursive Fluss type as it appears on the wire.'),
)

export type WireDataType = v.InferOutput<typeof WireDataTypeSchema>

type WireRowFieldType = {
  description?: string | undefined
  field_type: v.InferOutput<typeof WireDataTypeSchema>
  name: string
}

export const WireRowFieldSchema: v.GenericSchema<WireRowFieldType> = v.pipe(
  v.strictObject({
    description: v.optional(v.string()),
    field_type: v.lazy(() => WireDataTypeSchema),
    name: v.string(),
  }),
  v.description('One `ROW` field. Server-assigned field IDs are not exposed.'),
)

export type WireRowField = v.InferOutput<typeof WireRowFieldSchema>

export const ColumnDataTypeSchema = v.pipe(
  v.union([
    v.strictObject({ type: v.literal('BOOLEAN') }),
    v.strictObject({ type: v.literal('TINYINT') }),
    v.strictObject({ type: v.literal('SMALLINT') }),
    v.strictObject({ type: v.literal('INTEGER') }),
    v.strictObject({ type: v.literal('BIGINT') }),
    v.strictObject({ type: v.literal('FLOAT') }),
    v.strictObject({ type: v.literal('DOUBLE') }),
    v.strictObject({
      length: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      type: v.literal('CHAR'),
    }),
    v.strictObject({ type: v.literal('STRING') }),
    v.strictObject({
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(38),
      ),
      scale: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(38),
      ),
      type: v.literal('DECIMAL'),
    }),
    v.strictObject({ type: v.literal('DATE') }),
    v.strictObject({
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9),
      ),
      type: v.literal('TIME_WITHOUT_TIME_ZONE'),
    }),
    v.strictObject({
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9),
      ),
      type: v.literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
    }),
    v.strictObject({
      precision: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9),
      ),
      type: v.literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
    }),
    v.strictObject({ type: v.literal('BYTES') }),
    v.strictObject({
      length: v.pipe(v.number(), v.integer(), v.minValue(0)),
      type: v.literal('BINARY'),
    }),
    v.strictObject({ element_type: WireDataTypeSchema, type: v.literal('ARRAY') }),
    v.strictObject({
      key_type: WireDataTypeSchema,
      type: v.literal('MAP'),
      value_type: WireDataTypeSchema,
    }),
    v.strictObject({ fields: v.array(WireRowFieldSchema), type: v.literal('ROW') }),
  ]),
  v.description('A Fluss column type; top-level nullability is declared by the column.'),
)

export type ColumnDataType = v.InferOutput<typeof ColumnDataTypeSchema>

export const TableChangeBodySchema = v.pipe(
  v.union([
    v.pipe(
      v.object({
        comment: v.optional(v.nullable(v.string())),
        data_type: ColumnDataTypeSchema,
        kind: v.literal('add_column'),
        name: v.string(),
      }),
      v.description('An added column must be nullable: existing rows have no value for it.'),
    ),
    v.object({ key: v.string(), kind: v.literal('set_config'), value: v.string() }),
    v.pipe(
      v.object({ key: v.string(), kind: v.literal('reset_config') }),
      v.description('Removes the explicitly configured value.'),
    ),
  ]),
  v.description(
    'One supported table change. Config keys under `table.` address Fluss table properties;\nother keys address custom properties.',
  ),
)

export type TableChangeBody = v.InferOutput<typeof TableChangeBodySchema>

export const AlterTableBodySchema = v.pipe(
  v.strictObject({
    changes: v.pipe(
      v.array(TableChangeBodySchema),
      v.description('The server currently rejects mixing schema and config changes.'),
    ),
  }),
  v.description('Body of `PATCH /v1/clusters/{cluster}/databases/{database}/tables/{table}`.'),
)

export type AlterTableBody = v.InferOutput<typeof AlterTableBodySchema>

export const ClustersResponseSchema = v.pipe(
  v.object({ clusters: v.array(v.string()) }),
  v.description(
    'Response of `GET /v1/clusters`: the IDs used in the cluster-scoped paths of the other APIs.',
  ),
)

export type ClustersResponse = v.InferOutput<typeof ClustersResponseSchema>

export const ColumnBodySchema = v.pipe(
  v.strictObject({
    comment: v.optional(v.nullable(v.string())),
    data_type: ColumnDataTypeSchema,
    name: v.string(),
    nullable: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Primary-key columns default to false and reject true; other columns default to true.',
        ),
      ),
    ),
  }),
  v.description('One column; top-level nullability belongs here, not inside `data_type`.'),
)

export type ColumnBody = v.InferOutput<typeof ColumnBodySchema>

export const ColumnResponseSchema = v.pipe(
  v.object({
    comment: v.optional(v.string()),
    data_type: ColumnDataTypeSchema,
    name: v.string(),
    nullable: v.boolean(),
  }),
  v.description('One column of a table schema.'),
)

export type ColumnResponse = v.InferOutput<typeof ColumnResponseSchema>

export const CreateDatabaseBodySchema = v.pipe(
  v.strictObject({ database: v.string() }),
  v.description('Body of `POST /v1/clusters/{cluster}/databases`.'),
)

export type CreateDatabaseBody = v.InferOutput<typeof CreateDatabaseBodySchema>

export const CreatePartitionBodySchema = v.pipe(
  v.strictObject({ partition: v.record(v.string(), v.string()) }),
  v.description('Body of `POST .../tables/{table}/partitions`.'),
)

export type CreatePartitionBody = v.InferOutput<typeof CreatePartitionBodySchema>

export const DistributionBodySchema = v.pipe(
  v.strictObject({
    bucket_count: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    bucket_keys: v.array(v.string()),
  }),
  v.description('The bucket distribution of a table definition.'),
)

export type DistributionBody = v.InferOutput<typeof DistributionBodySchema>

export const CreateTableBodySchema = v.pipe(
  v.strictObject({
    columns: v.array(ColumnBodySchema),
    comment: v.optional(v.nullable(v.string())),
    configs: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Fluss table properties, validated by the server.'),
      ),
    ),
    custom_properties: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Custom table metadata; keys must not use the reserved `table.` prefix.'),
      ),
    ),
    distribution: v.optional(v.union([v.null(), DistributionBodySchema])),
    partitioned_by: v.optional(v.array(v.string())),
    primary_key: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Primary-key columns; omit for a log table.'),
      ),
    ),
    table_name: v.string(),
    validate_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Build and validate the definition locally without creating anything.'),
      ),
    ),
  }),
  v.description('Body of `POST /v1/clusters/{cluster}/databases/{database}/tables`.'),
)

export type CreateTableBody = v.InferOutput<typeof CreateTableBodySchema>

export const DatabaseResponseSchema = v.pipe(
  v.object({ database: v.string() }),
  v.description('Response of a database creation.'),
)

export type DatabaseResponse = v.InferOutput<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = v.pipe(
  v.object({
    databases: v.array(v.string()),
    next_page_token: v.optional(
      v.pipe(v.string(), v.description('Present only while more entries follow.')),
    ),
  }),
  v.description('Response of `GET /v1/clusters/{cluster}/databases`.'),
)

export type DatabasesResponse = v.InferOutput<typeof DatabasesResponseSchema>

export const DistributionResponseSchema = v.pipe(
  v.object({
    bucket_count: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    bucket_keys: v.array(v.string()),
  }),
  v.description('The bucket distribution of a table.'),
)

export type DistributionResponse = v.InferOutput<typeof DistributionResponseSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Stable error code, resource-specific where the error names a resource.'),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorBodySchema = v.pipe(
  v.object({
    code: ErrorCodeSchema,
    message: v.string(),
    request_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Correlates the response with the `x-request-id` header and the access log.'),
    ),
  }),
  v.description('Body of the REST error envelope.'),
)

export type ErrorBody = v.InferOutput<typeof ErrorBodySchema>

export const ErrorEnvelopeSchema = v.pipe(
  v.object({ error: ErrorBodySchema }),
  v.description('REST error envelope: `{"error": {"code", "message", "request_id"}}`.'),
  v.metadata({
    examples: [
      {
        error: {
          code: 'table_not_found',
          message: 'table `mydb.orders` does not exist',
          request_id: '8f6c7f4a-f9b8-4c71-91ec-6e5578d7a913',
        },
      },
    ],
  }),
)

export type ErrorEnvelope = v.InferOutput<typeof ErrorEnvelopeSchema>

export const HealthResponseSchema = v.pipe(
  v.object({
    status: v.string(),
    uptime_ms: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('Milliseconds since the gateway process started.'),
    ),
  }),
  v.description('Response of `GET /health`: liveness plus process uptime.'),
)

export type HealthResponse = v.InferOutput<typeof HealthResponseSchema>

export const PartitionEntrySchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Native partition name; percent-encode it as a path segment when deleting.'),
    ),
    partition: v.record(v.string(), v.string()),
  }),
  v.description('One partition in a listing.'),
)

export type PartitionEntry = v.InferOutput<typeof PartitionEntrySchema>

export const PartitionResponseSchema = v.pipe(
  v.object({
    database: v.string(),
    partition: v.record(v.string(), v.string()),
    table: v.string(),
  }),
  v.description('Response of a partition creation.'),
)

export type PartitionResponse = v.InferOutput<typeof PartitionResponseSchema>

export const PartitionsResponseSchema = v.pipe(
  v.object({
    next_page_token: v.optional(
      v.pipe(v.string(), v.description('Present only while more entries follow.')),
    ),
    partitions: v.array(PartitionEntrySchema),
  }),
  v.description(
    'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions`.',
  ),
)

export type PartitionsResponse = v.InferOutput<typeof PartitionsResponseSchema>

export const ReadyResponseSchema = v.pipe(
  v.object({ status: v.string() }),
  v.description('Response of `GET /ready`: the gateway accepts application traffic.'),
)

export type ReadyResponse = v.InferOutput<typeof ReadyResponseSchema>

export const TableResponseSchema = v.pipe(
  v.object({
    columns: v.array(ColumnResponseSchema),
    comment: v.optional(v.string()),
    configs: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Fluss table properties.')),
    ),
    custom_properties: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Custom table metadata.')),
    ),
    database: v.string(),
    distribution: v.optional(DistributionResponseSchema),
    partitioned_by: v.optional(v.array(v.string())),
    primary_key: v.optional(v.array(v.string())),
    table: v.string(),
  }),
  v.description('Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}`.'),
)

export type TableResponse = v.InferOutput<typeof TableResponseSchema>

export const TablesResponseSchema = v.pipe(
  v.object({
    next_page_token: v.optional(
      v.pipe(v.string(), v.description('Present only while more entries follow.')),
    ),
    tables: v.array(v.string()),
  }),
  v.description('Response of `GET /v1/clusters/{cluster}/databases/{database}/tables`.'),
)

export type TablesResponse = v.InferOutput<typeof TablesResponseSchema>

export const ValidateOnlyResponseSchema = v.pipe(
  v.object({
    column_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    database: v.string(),
    primary_key: v.array(v.string()),
    table: v.string(),
    validate_only: v.boolean(),
  }),
  v.description('The result of a successful local `validate_only` dry run.'),
)

export type ValidateOnlyResponse = v.InferOutput<typeof ValidateOnlyResponseSchema>

export const WriteBodyEntryValueSchema = v.pipe(
  v.strictObject({
    append: v.optional(v.object({})),
    delete: v.optional(v.object({})),
    id: v.pipe(
      v.string(),
      v.description(
        'Opaque caller correlation value, unique within the request, echoed by every outcome.',
      ),
    ),
    upsert: v.optional(v.object({})),
  }),
  v.description(
    'One request entry. Exactly one of `append`, `upsert`, or `delete` is required, and its value is\nthe row object.',
  ),
)

export type WriteBodyEntryValue = v.InferOutput<typeof WriteBodyEntryValueSchema>

export const WriteBodyValueSchema = v.pipe(
  v.strictObject({
    entries: v.pipe(v.array(WriteBodyEntryValueSchema), v.minLength(1)),
    partial_update_columns: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.array(v.string()), v.minLength(1))),
        v.description(
          'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
        ),
      ),
    ),
  }),
  v.description(
    'The write request body.\n\nThe row objects stay as raw JSON so that number lexemes survive to schema-aware decoding: a\nBIGINT or DECIMAL sent as a base-10 string must not pass through an `f64`.',
  ),
)

export type WriteBodyValue = v.InferOutput<typeof WriteBodyValueSchema>

export const WriteFailureResponseSchema = v.object({
  error_code: v.pipe(
    v.string(),
    v.description(
      'A stable error code, plus `storage_backpressure` — a KV write the store refused under\nbackpressure. `timeout` marks an indeterminate outcome: the row may already be applied.',
    ),
  ),
  id: v.string(),
  message: v.string(),
})

export type WriteFailureResponse = v.InferOutput<typeof WriteFailureResponseSchema>

export const WriteSuccessResponseSchema = v.object({ id: v.string() })

export type WriteSuccessResponse = v.InferOutput<typeof WriteSuccessResponseSchema>

export const WriteResponseSchema = v.pipe(
  v.object({
    error_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    failures: v.pipe(
      v.array(WriteFailureResponseSchema),
      v.description(
        'Failures in input order. A verdict can be shared by entries that landed in one accumulator\nbatch.',
      ),
    ),
    row_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    success_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
    ),
    successes: v.pipe(
      v.array(WriteSuccessResponseSchema),
      v.description('Successes in input order.'),
    ),
  }),
  v.description('Ordered, entry-correlated outcomes of one batch.'),
)

export type WriteResponse = v.InferOutput<typeof WriteResponseSchema>

export const getHealthHandler = defineHandler({ response: HealthResponseSchema })

export const getReadyHandler = defineHandler({ response: ReadyResponseSchema })

export const getV1ClustersHandler = defineHandler({ response: ClustersResponseSchema })

export const getV1ClustersClusterDatabasesHandler = defineHandler({
  param: v.object({ cluster: v.string() }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      page_token: v.string(),
    }),
  ),
  response: DatabasesResponseSchema,
})

export const postV1ClustersClusterDatabasesHandler = defineHandler({
  param: v.object({ cluster: v.string() }),
  json: CreateDatabaseBodySchema,
  response: DatabaseResponseSchema,
})

export const deleteV1ClustersClusterDatabasesDatabaseHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string() }),
})

export const getV1ClustersClusterDatabasesDatabaseTablesHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string() }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      page_token: v.string(),
    }),
  ),
  response: TablesResponseSchema,
})

export const postV1ClustersClusterDatabasesDatabaseTablesHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string() }),
  json: CreateTableBodySchema,
  response: ValidateOnlyResponseSchema,
})

export const getV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string(), table: v.string() }),
  response: TableResponseSchema,
})

export const deleteV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string(), table: v.string() }),
})

export const patchV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string(), table: v.string() }),
  json: AlterTableBodySchema,
})

export const getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string(), table: v.string() }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      page_token: v.string(),
    }),
  ),
  response: PartitionsResponseSchema,
})

export const postV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string(), table: v.string() }),
  json: CreatePartitionBodySchema,
  response: PartitionResponseSchema,
})

export const deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionHandler =
  defineHandler({
    param: v.object({
      cluster: v.string(),
      database: v.string(),
      table: v.string(),
      partition: v.string(),
    }),
  })

export const postV1ClustersClusterDatabasesDatabaseTablesTableRecordsHandler = defineHandler({
  param: v.object({ cluster: v.string(), database: v.string(), table: v.string() }),
  json: WriteBodyValueSchema,
  response: WriteResponseSchema,
})

export const getV1OpenapiJsonHandler = defineHandler({})
