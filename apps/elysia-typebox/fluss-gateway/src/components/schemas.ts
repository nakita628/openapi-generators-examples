import { t } from 'elysia'

export const WireDataTypeSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('BOOLEAN') },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('TINYINT') },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('SMALLINT') },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('INTEGER') },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('BIGINT') },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('FLOAT') },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('DOUBLE') },
        { additionalProperties: false },
      ),
      t.Object(
        {
          length: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
          nullable: t.Optional(t.Boolean()),
          type: t.Literal('CHAR'),
        },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('STRING') },
        { additionalProperties: false },
      ),
      t.Object(
        {
          nullable: t.Optional(t.Boolean()),
          precision: t.Integer({ format: 'int32', minimum: 1, maximum: 38 }),
          scale: t.Integer({ format: 'int32', minimum: 0, maximum: 38 }),
          type: t.Literal('DECIMAL'),
        },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('DATE') },
        { additionalProperties: false },
      ),
      t.Object(
        {
          nullable: t.Optional(t.Boolean()),
          precision: t.Integer({ format: 'int32', minimum: 0, maximum: 9 }),
          type: t.Literal('TIME_WITHOUT_TIME_ZONE'),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          nullable: t.Optional(t.Boolean()),
          precision: t.Integer({ format: 'int32', minimum: 0, maximum: 9 }),
          type: t.Literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          nullable: t.Optional(t.Boolean()),
          precision: t.Integer({ format: 'int32', minimum: 0, maximum: 9 }),
          type: t.Literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
        },
        { additionalProperties: false },
      ),
      t.Object(
        { nullable: t.Optional(t.Boolean()), type: t.Literal('BYTES') },
        { additionalProperties: false },
      ),
      t.Object(
        {
          length: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          nullable: t.Optional(t.Boolean()),
          type: t.Literal('BINARY'),
        },
        { additionalProperties: false },
      ),
      t.Object(
        { element_type: Self, nullable: t.Optional(t.Boolean()), type: t.Literal('ARRAY') },
        { additionalProperties: false },
      ),
      t.Object(
        {
          key_type: Self,
          nullable: t.Optional(t.Boolean()),
          type: t.Literal('MAP'),
          value_type: Self,
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          fields: t.Array(
            t.Object(
              { description: t.Optional(t.String()), field_type: Self, name: t.String() },
              {
                additionalProperties: false,
                description: 'One `ROW` field. Server-assigned field IDs are not exposed.',
              },
            ),
          ),
          nullable: t.Optional(t.Boolean()),
          type: t.Literal('ROW'),
        },
        { additionalProperties: false },
      ),
    ],
    { description: 'The exact recursive Fluss type as it appears on the wire.' },
  ),
)

export const WireRowFieldSchema = t.Object(
  { description: t.Optional(t.String()), field_type: WireDataTypeSchema, name: t.String() },
  {
    additionalProperties: false,
    description: 'One `ROW` field. Server-assigned field IDs are not exposed.',
  },
)

export const ColumnDataTypeSchema = t.Union(
  [
    t.Object({ type: t.Literal('BOOLEAN') }, { additionalProperties: false }),
    t.Object({ type: t.Literal('TINYINT') }, { additionalProperties: false }),
    t.Object({ type: t.Literal('SMALLINT') }, { additionalProperties: false }),
    t.Object({ type: t.Literal('INTEGER') }, { additionalProperties: false }),
    t.Object({ type: t.Literal('BIGINT') }, { additionalProperties: false }),
    t.Object({ type: t.Literal('FLOAT') }, { additionalProperties: false }),
    t.Object({ type: t.Literal('DOUBLE') }, { additionalProperties: false }),
    t.Object(
      {
        length: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
        type: t.Literal('CHAR'),
      },
      { additionalProperties: false },
    ),
    t.Object({ type: t.Literal('STRING') }, { additionalProperties: false }),
    t.Object(
      {
        precision: t.Integer({ format: 'int32', minimum: 1, maximum: 38 }),
        scale: t.Integer({ format: 'int32', minimum: 0, maximum: 38 }),
        type: t.Literal('DECIMAL'),
      },
      { additionalProperties: false },
    ),
    t.Object({ type: t.Literal('DATE') }, { additionalProperties: false }),
    t.Object(
      {
        precision: t.Integer({ format: 'int32', minimum: 0, maximum: 9 }),
        type: t.Literal('TIME_WITHOUT_TIME_ZONE'),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        precision: t.Integer({ format: 'int32', minimum: 0, maximum: 9 }),
        type: t.Literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        precision: t.Integer({ format: 'int32', minimum: 0, maximum: 9 }),
        type: t.Literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
      },
      { additionalProperties: false },
    ),
    t.Object({ type: t.Literal('BYTES') }, { additionalProperties: false }),
    t.Object(
      { length: t.Integer({ minimum: 0, maximum: 9007199254740991 }), type: t.Literal('BINARY') },
      { additionalProperties: false },
    ),
    t.Object(
      { element_type: WireDataTypeSchema, type: t.Literal('ARRAY') },
      { additionalProperties: false },
    ),
    t.Object(
      { key_type: WireDataTypeSchema, type: t.Literal('MAP'), value_type: WireDataTypeSchema },
      { additionalProperties: false },
    ),
    t.Object(
      { fields: t.Array(WireRowFieldSchema), type: t.Literal('ROW') },
      { additionalProperties: false },
    ),
  ],
  { description: 'A Fluss column type; top-level nullability is declared by the column.' },
)

export const TableChangeBodySchema = t.Union(
  [
    t.Object(
      {
        comment: t.Optional(t.Union([t.String(), t.Null()])),
        data_type: ColumnDataTypeSchema,
        kind: t.Literal('add_column'),
        name: t.String(),
      },
      { description: 'An added column must be nullable: existing rows have no value for it.' },
    ),
    t.Object({ key: t.String(), kind: t.Literal('set_config'), value: t.String() }),
    t.Object(
      { key: t.String(), kind: t.Literal('reset_config') },
      { description: 'Removes the explicitly configured value.' },
    ),
  ],
  {
    description:
      'One supported table change. Config keys under `table.` address Fluss table properties;\nother keys address custom properties.',
  },
)

export const AlterTableBodySchema = t.Object(
  {
    changes: t.Array(TableChangeBodySchema, {
      description: 'The server currently rejects mixing schema and config changes.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Body of `PATCH /v1/clusters/{cluster}/databases/{database}/tables/{table}`.',
  },
)

export const ClustersResponseSchema = t.Object(
  { clusters: t.Array(t.String()) },
  {
    description:
      'Response of `GET /v1/clusters`: the IDs used in the cluster-scoped paths of the other APIs.',
  },
)

export const ColumnBodySchema = t.Object(
  {
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    data_type: ColumnDataTypeSchema,
    name: t.String(),
    nullable: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Primary-key columns default to false and reject true; other columns default to true.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'One column; top-level nullability belongs here, not inside `data_type`.',
  },
)

export const ColumnResponseSchema = t.Object(
  {
    comment: t.Optional(t.String()),
    data_type: ColumnDataTypeSchema,
    name: t.String(),
    nullable: t.Boolean(),
  },
  { description: 'One column of a table schema.' },
)

export const CreateDatabaseBodySchema = t.Object(
  { database: t.String() },
  { additionalProperties: false, description: 'Body of `POST /v1/clusters/{cluster}/databases`.' },
)

export const CreatePartitionBodySchema = t.Object(
  { partition: t.Record(t.String(), t.String()) },
  { additionalProperties: false, description: 'Body of `POST .../tables/{table}/partitions`.' },
)

export const DistributionBodySchema = t.Object(
  {
    bucket_count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
    bucket_keys: t.Array(t.String()),
  },
  { additionalProperties: false, description: 'The bucket distribution of a table definition.' },
)

export const CreateTableBodySchema = t.Object(
  {
    columns: t.Array(ColumnBodySchema),
    comment: t.Optional(t.Union([t.String(), t.Null()])),
    configs: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Fluss table properties, validated by the server.',
      }),
    ),
    custom_properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Custom table metadata; keys must not use the reserved `table.` prefix.',
      }),
    ),
    distribution: t.Optional(t.Union([t.Null(), DistributionBodySchema])),
    partitioned_by: t.Optional(t.Array(t.String())),
    primary_key: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Primary-key columns; omit for a log table.' }),
        t.Null(),
      ]),
    ),
    table_name: t.String(),
    validate_only: t.Optional(
      t.Boolean({
        description: 'Build and validate the definition locally without creating anything.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Body of `POST /v1/clusters/{cluster}/databases/{database}/tables`.',
  },
)

export const DatabaseResponseSchema = t.Object(
  { database: t.String() },
  { description: 'Response of a database creation.' },
)

export const DatabasesResponseSchema = t.Object(
  {
    databases: t.Array(t.String()),
    next_page_token: t.Optional(
      t.String({ description: 'Present only while more entries follow.' }),
    ),
  },
  { description: 'Response of `GET /v1/clusters/{cluster}/databases`.' },
)

export const DistributionResponseSchema = t.Object(
  {
    bucket_count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
    bucket_keys: t.Array(t.String()),
  },
  { description: 'The bucket distribution of a table.' },
)

export const ErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description: 'Stable error code, resource-specific where the error names a resource.',
    default: undefined,
  },
)

export const ErrorBodySchema = t.Object(
  {
    code: ErrorCodeSchema,
    message: t.String(),
    request_id: t.String({
      format: 'uuid',
      description: 'Correlates the response with the `x-request-id` header and the access log.',
    }),
  },
  { description: 'Body of the REST error envelope.' },
)

export const ErrorEnvelopeSchema = t.Object(
  { error: ErrorBodySchema },
  {
    examples: [
      {
        error: {
          code: 'table_not_found',
          message: 'table `mydb.orders` does not exist',
          request_id: '8f6c7f4a-f9b8-4c71-91ec-6e5578d7a913',
        },
      },
    ],
    description: 'REST error envelope: `{"error": {"code", "message", "request_id"}}`.',
  },
)

export const HealthResponseSchema = t.Object(
  {
    status: t.String(),
    uptime_ms: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Milliseconds since the gateway process started.',
    }),
  },
  { description: 'Response of `GET /health`: liveness plus process uptime.' },
)

export const PartitionEntrySchema = t.Object(
  {
    name: t.String({
      description: 'Native partition name; percent-encode it as a path segment when deleting.',
    }),
    partition: t.Record(t.String(), t.String()),
  },
  { description: 'One partition in a listing.' },
)

export const PartitionResponseSchema = t.Object(
  { database: t.String(), partition: t.Record(t.String(), t.String()), table: t.String() },
  { description: 'Response of a partition creation.' },
)

export const PartitionsResponseSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.String({ description: 'Present only while more entries follow.' }),
    ),
    partitions: t.Array(PartitionEntrySchema),
  },
  {
    description:
      'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions`.',
  },
)

export const ReadyResponseSchema = t.Object(
  { status: t.String() },
  { description: 'Response of `GET /ready`: the gateway accepts application traffic.' },
)

export const TableResponseSchema = t.Object(
  {
    columns: t.Array(ColumnResponseSchema),
    comment: t.Optional(t.String()),
    configs: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Fluss table properties.' }),
    ),
    custom_properties: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Custom table metadata.' }),
    ),
    database: t.String(),
    distribution: t.Optional(DistributionResponseSchema),
    partitioned_by: t.Optional(t.Array(t.String())),
    primary_key: t.Optional(t.Array(t.String())),
    table: t.String(),
  },
  { description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}`.' },
)

export const TablesResponseSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.String({ description: 'Present only while more entries follow.' }),
    ),
    tables: t.Array(t.String()),
  },
  { description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables`.' },
)

export const ValidateOnlyResponseSchema = t.Object(
  {
    column_count: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    database: t.String(),
    primary_key: t.Array(t.String()),
    table: t.String(),
    validate_only: t.Boolean(),
  },
  { description: 'The result of a successful local `validate_only` dry run.' },
)

export const WriteBodyEntryValueSchema = t.Object(
  {
    append: t.Optional(t.Object({})),
    delete: t.Optional(t.Object({})),
    id: t.String({
      description:
        'Opaque caller correlation value, unique within the request, echoed by every outcome.',
    }),
    upsert: t.Optional(t.Object({})),
  },
  {
    additionalProperties: false,
    description:
      'One request entry. Exactly one of `append`, `upsert`, or `delete` is required, and its value is\nthe row object.',
  },
)

export const WriteBodyValueSchema = t.Object(
  {
    entries: t.Array(WriteBodyEntryValueSchema, { minItems: 1 }),
    partial_update_columns: t.Optional(
      t.Union([
        t.Array(t.String(), {
          minItems: 1,
          description:
            'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The write request body.\n\nThe row objects stay as raw JSON so that number lexemes survive to schema-aware decoding: a\nBIGINT or DECIMAL sent as a base-10 string must not pass through an `f64`.',
  },
)

export const WriteFailureResponseSchema = t.Object({
  error_code: t.String({
    description:
      'A stable error code, plus `storage_backpressure` — a KV write the store refused under\nbackpressure. `timeout` marks an indeterminate outcome: the row may already be applied.',
  }),
  id: t.String(),
  message: t.String(),
})

export const WriteSuccessResponseSchema = t.Object({ id: t.String() })

export const WriteResponseSchema = t.Object(
  {
    error_count: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    failures: t.Array(WriteFailureResponseSchema, {
      description:
        'Failures in input order. A verdict can be shared by entries that landed in one accumulator\nbatch.',
    }),
    row_count: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    success_count: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    successes: t.Array(WriteSuccessResponseSchema, { description: 'Successes in input order.' }),
  },
  { description: 'Ordered, entry-correlated outcomes of one batch.' },
)
