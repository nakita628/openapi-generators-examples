import { Type, type Static } from 'typebox'

export const WireDataTypeSchema = Type.Cyclic(
  {
    WireRowFieldSchema: Type.Object(
      {
        description: Type.Optional(Type.String()),
        field_type: Type.Ref('WireDataTypeSchema'),
        name: Type.String(),
      },
      {
        additionalProperties: false,
        description: 'One `ROW` field. Server-assigned field IDs are not exposed.',
      },
    ),
    WireDataTypeSchema: Type.Union(
      [
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('BOOLEAN') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('TINYINT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('SMALLINT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('INTEGER') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('BIGINT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('FLOAT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('DOUBLE') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            length: Type.Integer({ minimum: 0 }),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('CHAR'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('STRING') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 1, maximum: 38 }),
            scale: Type.Integer({ minimum: 0, maximum: 38 }),
            type: Type.Literal('DECIMAL'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('DATE') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 0, maximum: 9 }),
            type: Type.Literal('TIME_WITHOUT_TIME_ZONE'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 0, maximum: 9 }),
            type: Type.Literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 0, maximum: 9 }),
            type: Type.Literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('BYTES') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            length: Type.Integer({ minimum: 0 }),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('BINARY'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            element_type: Type.Ref('WireDataTypeSchema'),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('ARRAY'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            key_type: Type.Ref('WireDataTypeSchema'),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('MAP'),
            value_type: Type.Ref('WireDataTypeSchema'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            fields: Type.Array(Type.Ref('WireRowFieldSchema')),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('ROW'),
          },
          { additionalProperties: false },
        ),
      ],
      { description: 'The exact recursive Fluss type as it appears on the wire.' },
    ),
  },
  'WireDataTypeSchema',
  { ref: 'WireDataType' },
)

export type WireDataType = Static<typeof WireDataTypeSchema>

export const WireRowFieldSchema = Type.Cyclic(
  {
    WireDataTypeSchema: Type.Union(
      [
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('BOOLEAN') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('TINYINT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('SMALLINT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('INTEGER') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('BIGINT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('FLOAT') },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('DOUBLE') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            length: Type.Integer({ minimum: 0 }),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('CHAR'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('STRING') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 1, maximum: 38 }),
            scale: Type.Integer({ minimum: 0, maximum: 38 }),
            type: Type.Literal('DECIMAL'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('DATE') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 0, maximum: 9 }),
            type: Type.Literal('TIME_WITHOUT_TIME_ZONE'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 0, maximum: 9 }),
            type: Type.Literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            nullable: Type.Optional(Type.Boolean()),
            precision: Type.Integer({ minimum: 0, maximum: 9 }),
            type: Type.Literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          { nullable: Type.Optional(Type.Boolean()), type: Type.Literal('BYTES') },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            length: Type.Integer({ minimum: 0 }),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('BINARY'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            element_type: Type.Ref('WireDataTypeSchema'),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('ARRAY'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            key_type: Type.Ref('WireDataTypeSchema'),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('MAP'),
            value_type: Type.Ref('WireDataTypeSchema'),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            fields: Type.Array(Type.Ref('WireRowFieldSchema')),
            nullable: Type.Optional(Type.Boolean()),
            type: Type.Literal('ROW'),
          },
          { additionalProperties: false },
        ),
      ],
      { description: 'The exact recursive Fluss type as it appears on the wire.' },
    ),
    WireRowFieldSchema: Type.Object(
      {
        description: Type.Optional(Type.String()),
        field_type: Type.Ref('WireDataTypeSchema'),
        name: Type.String(),
      },
      {
        additionalProperties: false,
        description: 'One `ROW` field. Server-assigned field IDs are not exposed.',
      },
    ),
  },
  'WireRowFieldSchema',
  { ref: 'WireRowField' },
)

export type WireRowField = Static<typeof WireRowFieldSchema>

export const ColumnDataTypeSchema = Type.Union(
  [
    Type.Object({ type: Type.Literal('BOOLEAN') }, { additionalProperties: false }),
    Type.Object({ type: Type.Literal('TINYINT') }, { additionalProperties: false }),
    Type.Object({ type: Type.Literal('SMALLINT') }, { additionalProperties: false }),
    Type.Object({ type: Type.Literal('INTEGER') }, { additionalProperties: false }),
    Type.Object({ type: Type.Literal('BIGINT') }, { additionalProperties: false }),
    Type.Object({ type: Type.Literal('FLOAT') }, { additionalProperties: false }),
    Type.Object({ type: Type.Literal('DOUBLE') }, { additionalProperties: false }),
    Type.Object(
      { length: Type.Integer({ minimum: 0 }), type: Type.Literal('CHAR') },
      { additionalProperties: false },
    ),
    Type.Object({ type: Type.Literal('STRING') }, { additionalProperties: false }),
    Type.Object(
      {
        precision: Type.Integer({ minimum: 1, maximum: 38 }),
        scale: Type.Integer({ minimum: 0, maximum: 38 }),
        type: Type.Literal('DECIMAL'),
      },
      { additionalProperties: false },
    ),
    Type.Object({ type: Type.Literal('DATE') }, { additionalProperties: false }),
    Type.Object(
      {
        precision: Type.Integer({ minimum: 0, maximum: 9 }),
        type: Type.Literal('TIME_WITHOUT_TIME_ZONE'),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        precision: Type.Integer({ minimum: 0, maximum: 9 }),
        type: Type.Literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        precision: Type.Integer({ minimum: 0, maximum: 9 }),
        type: Type.Literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
      },
      { additionalProperties: false },
    ),
    Type.Object({ type: Type.Literal('BYTES') }, { additionalProperties: false }),
    Type.Object(
      { length: Type.Integer({ minimum: 0 }), type: Type.Literal('BINARY') },
      { additionalProperties: false },
    ),
    Type.Object(
      { element_type: WireDataTypeSchema, type: Type.Literal('ARRAY') },
      { additionalProperties: false },
    ),
    Type.Object(
      { key_type: WireDataTypeSchema, type: Type.Literal('MAP'), value_type: WireDataTypeSchema },
      { additionalProperties: false },
    ),
    Type.Object(
      { fields: Type.Array(WireRowFieldSchema), type: Type.Literal('ROW') },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ColumnDataType',
    description: 'A Fluss column type; top-level nullability is declared by the column.',
  },
)

export type ColumnDataType = Static<typeof ColumnDataTypeSchema>

export const TableChangeBodySchema = Type.Union(
  [
    Type.Object(
      {
        comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        data_type: ColumnDataTypeSchema,
        kind: Type.Literal('add_column'),
        name: Type.String(),
      },
      { description: 'An added column must be nullable: existing rows have no value for it.' },
    ),
    Type.Object({ key: Type.String(), kind: Type.Literal('set_config'), value: Type.String() }),
    Type.Object(
      { key: Type.String(), kind: Type.Literal('reset_config') },
      { description: 'Removes the explicitly configured value.' },
    ),
  ],
  {
    ref: 'TableChangeBody',
    description:
      'One supported table change. Config keys under `table.` address Fluss table properties;\nother keys address custom properties.',
  },
)

export type TableChangeBody = Static<typeof TableChangeBodySchema>

export const AlterTableBodySchema = Type.Object(
  {
    changes: Type.Array(TableChangeBodySchema, {
      description: 'The server currently rejects mixing schema and config changes.',
    }),
  },
  {
    ref: 'AlterTableBody',
    additionalProperties: false,
    description: 'Body of `PATCH /v1/clusters/{cluster}/databases/{database}/tables/{table}`.',
  },
)

export type AlterTableBody = Static<typeof AlterTableBodySchema>

export const ClustersResponseSchema = Type.Object(
  { clusters: Type.Array(Type.String()) },
  {
    ref: 'ClustersResponse',
    description:
      'Response of `GET /v1/clusters`: the IDs used in the cluster-scoped paths of the other APIs.',
  },
)

export type ClustersResponse = Static<typeof ClustersResponseSchema>

export const ColumnBodySchema = Type.Object(
  {
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    data_type: ColumnDataTypeSchema,
    name: Type.String(),
    nullable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Primary-key columns default to false and reject true; other columns default to true.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ColumnBody',
    additionalProperties: false,
    description: 'One column; top-level nullability belongs here, not inside `data_type`.',
  },
)

export type ColumnBody = Static<typeof ColumnBodySchema>

export const ColumnResponseSchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    data_type: ColumnDataTypeSchema,
    name: Type.String(),
    nullable: Type.Boolean(),
  },
  { ref: 'ColumnResponse', description: 'One column of a table schema.' },
)

export type ColumnResponse = Static<typeof ColumnResponseSchema>

export const CreateDatabaseBodySchema = Type.Object(
  { database: Type.String() },
  {
    ref: 'CreateDatabaseBody',
    additionalProperties: false,
    description: 'Body of `POST /v1/clusters/{cluster}/databases`.',
  },
)

export type CreateDatabaseBody = Static<typeof CreateDatabaseBodySchema>

export const CreatePartitionBodySchema = Type.Object(
  { partition: Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }) },
  {
    ref: 'CreatePartitionBody',
    additionalProperties: false,
    description: 'Body of `POST .../tables/{table}/partitions`.',
  },
)

export type CreatePartitionBody = Static<typeof CreatePartitionBodySchema>

export const DistributionBodySchema = Type.Object(
  { bucket_count: Type.Integer({ minimum: 1 }), bucket_keys: Type.Array(Type.String()) },
  {
    ref: 'DistributionBody',
    additionalProperties: false,
    description: 'The bucket distribution of a table definition.',
  },
)

export type DistributionBody = Static<typeof DistributionBodySchema>

export const CreateTableBodySchema = Type.Object(
  {
    columns: Type.Array(ColumnBodySchema),
    comment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    configs: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Fluss table properties, validated by the server.',
      }),
    ),
    custom_properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Custom table metadata; keys must not use the reserved `table.` prefix.',
      }),
    ),
    distribution: Type.Optional(Type.Union([Type.Null(), DistributionBodySchema])),
    partitioned_by: Type.Optional(Type.Array(Type.String())),
    primary_key: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Primary-key columns; omit for a log table.' }),
        Type.Null(),
      ]),
    ),
    table_name: Type.String(),
    validate_only: Type.Optional(
      Type.Boolean({
        description: 'Build and validate the definition locally without creating anything.',
      }),
    ),
  },
  {
    ref: 'CreateTableBody',
    additionalProperties: false,
    description: 'Body of `POST /v1/clusters/{cluster}/databases/{database}/tables`.',
  },
)

export type CreateTableBody = Static<typeof CreateTableBodySchema>

export const DatabaseResponseSchema = Type.Object(
  { database: Type.String() },
  { ref: 'DatabaseResponse', description: 'Response of a database creation.' },
)

export type DatabaseResponse = Static<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = Type.Object(
  {
    databases: Type.Array(Type.String()),
    next_page_token: Type.Optional(
      Type.String({ description: 'Present only while more entries follow.' }),
    ),
  },
  { ref: 'DatabasesResponse', description: 'Response of `GET /v1/clusters/{cluster}/databases`.' },
)

export type DatabasesResponse = Static<typeof DatabasesResponseSchema>

export const DistributionResponseSchema = Type.Object(
  { bucket_count: Type.Integer({ minimum: 1 }), bucket_keys: Type.Array(Type.String()) },
  { ref: 'DistributionResponse', description: 'The bucket distribution of a table.' },
)

export type DistributionResponse = Static<typeof DistributionResponseSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('already_exists'),
    Type.Literal('backend'),
    Type.Literal('cancelled'),
    Type.Literal('cluster_already_exists'),
    Type.Literal('cluster_not_found'),
    Type.Literal('database_already_exists'),
    Type.Literal('database_not_empty'),
    Type.Literal('database_not_found'),
    Type.Literal('failed_precondition'),
    Type.Literal('internal'),
    Type.Literal('invalid_argument'),
    Type.Literal('limit_exceeded'),
    Type.Literal('method_not_allowed'),
    Type.Literal('not_acceptable'),
    Type.Literal('not_found'),
    Type.Literal('partition_already_exists'),
    Type.Literal('partition_not_found'),
    Type.Literal('resource_exhausted'),
    Type.Literal('storage_backpressure'),
    Type.Literal('table_already_exists'),
    Type.Literal('table_not_found'),
    Type.Literal('timeout'),
    Type.Literal('unauthenticated'),
    Type.Literal('unauthorized'),
    Type.Literal('unavailable'),
    Type.Literal('unsupported'),
    Type.Literal('unsupported_media_type'),
  ],
  {
    ref: 'ErrorCode',
    description: 'Stable error code, resource-specific where the error names a resource.',
  },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorBodySchema = Type.Object(
  {
    code: ErrorCodeSchema,
    message: Type.String(),
    request_id: Type.String({
      format: 'uuid',
      description: 'Correlates the response with the `x-request-id` header and the access log.',
    }),
  },
  { ref: 'ErrorBody', description: 'Body of the REST error envelope.' },
)

export type ErrorBody = Static<typeof ErrorBodySchema>

export const ErrorEnvelopeSchema = Type.Object(
  { error: ErrorBodySchema },
  {
    ref: 'ErrorEnvelope',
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
  },
)

export type ErrorEnvelope = Static<typeof ErrorEnvelopeSchema>

export const HealthResponseSchema = Type.Object(
  {
    status: Type.String(),
    uptime_ms: Type.Integer({
      minimum: 0,
      description: 'Milliseconds since the gateway process started.',
    }),
  },
  {
    ref: 'HealthResponse',
    description: 'Response of `GET /health`: liveness plus process uptime.',
  },
)

export type HealthResponse = Static<typeof HealthResponseSchema>

export const PartitionEntrySchema = Type.Object(
  {
    name: Type.String({
      description: 'Native partition name; percent-encode it as a path segment when deleting.',
    }),
    partition: Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
  },
  { ref: 'PartitionEntry', description: 'One partition in a listing.' },
)

export type PartitionEntry = Static<typeof PartitionEntrySchema>

export const PartitionResponseSchema = Type.Object(
  {
    database: Type.String(),
    partition: Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
    table: Type.String(),
  },
  { ref: 'PartitionResponse', description: 'Response of a partition creation.' },
)

export type PartitionResponse = Static<typeof PartitionResponseSchema>

export const PartitionsResponseSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.String({ description: 'Present only while more entries follow.' }),
    ),
    partitions: Type.Array(PartitionEntrySchema),
  },
  {
    ref: 'PartitionsResponse',
    description:
      'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions`.',
  },
)

export type PartitionsResponse = Static<typeof PartitionsResponseSchema>

export const ReadyResponseSchema = Type.Object(
  { status: Type.String() },
  {
    ref: 'ReadyResponse',
    description: 'Response of `GET /ready`: the gateway accepts application traffic.',
  },
)

export type ReadyResponse = Static<typeof ReadyResponseSchema>

export const TableResponseSchema = Type.Object(
  {
    columns: Type.Array(ColumnResponseSchema),
    comment: Type.Optional(Type.String()),
    configs: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Fluss table properties.',
      }),
    ),
    custom_properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Custom table metadata.',
      }),
    ),
    database: Type.String(),
    distribution: Type.Optional(DistributionResponseSchema),
    partitioned_by: Type.Optional(Type.Array(Type.String())),
    primary_key: Type.Optional(Type.Array(Type.String())),
    table: Type.String(),
  },
  {
    ref: 'TableResponse',
    description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}`.',
  },
)

export type TableResponse = Static<typeof TableResponseSchema>

export const TablesResponseSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.String({ description: 'Present only while more entries follow.' }),
    ),
    tables: Type.Array(Type.String()),
  },
  {
    ref: 'TablesResponse',
    description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables`.',
  },
)

export type TablesResponse = Static<typeof TablesResponseSchema>

export const ValidateOnlyResponseSchema = Type.Object(
  {
    column_count: Type.Integer({ minimum: 0 }),
    database: Type.String(),
    primary_key: Type.Array(Type.String()),
    table: Type.String(),
    validate_only: Type.Boolean(),
  },
  {
    ref: 'ValidateOnlyResponse',
    description: 'The result of a successful local `validate_only` dry run.',
  },
)

export type ValidateOnlyResponse = Static<typeof ValidateOnlyResponseSchema>

export const WriteBodyEntryValueSchema = Type.Object(
  {
    append: Type.Optional(Type.Object({})),
    delete: Type.Optional(Type.Object({})),
    id: Type.String({
      description:
        'Opaque caller correlation value, unique within the request, echoed by every outcome.',
    }),
    upsert: Type.Optional(Type.Object({})),
  },
  {
    ref: 'WriteBodyEntry_Value',
    additionalProperties: false,
    description:
      'One request entry. Exactly one of `append`, `upsert`, or `delete` is required, and its value is\nthe row object.',
  },
)

export type WriteBodyEntryValue = Static<typeof WriteBodyEntryValueSchema>

export const WriteBodyValueSchema = Type.Object(
  {
    entries: Type.Array(WriteBodyEntryValueSchema, { minItems: 1 }),
    partial_update_columns: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          minItems: 1,
          description:
            'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WriteBody_Value',
    additionalProperties: false,
    description:
      'The write request body.\n\nThe row objects stay as raw JSON so that number lexemes survive to schema-aware decoding: a\nBIGINT or DECIMAL sent as a base-10 string must not pass through an `f64`.',
  },
)

export type WriteBodyValue = Static<typeof WriteBodyValueSchema>

export const WriteFailureResponseSchema = Type.Object(
  {
    error_code: Type.String({
      description:
        'A stable error code, plus `storage_backpressure` — a KV write the store refused under\nbackpressure. `timeout` marks an indeterminate outcome: the row may already be applied.',
    }),
    id: Type.String(),
    message: Type.String(),
  },
  { ref: 'WriteFailureResponse' },
)

export type WriteFailureResponse = Static<typeof WriteFailureResponseSchema>

export const WriteSuccessResponseSchema = Type.Object(
  { id: Type.String() },
  { ref: 'WriteSuccessResponse' },
)

export type WriteSuccessResponse = Static<typeof WriteSuccessResponseSchema>

export const WriteResponseSchema = Type.Object(
  {
    error_count: Type.Integer({ minimum: 0 }),
    failures: Type.Array(WriteFailureResponseSchema, {
      description:
        'Failures in input order. A verdict can be shared by entries that landed in one accumulator\nbatch.',
    }),
    row_count: Type.Integer({ minimum: 0 }),
    success_count: Type.Integer({ minimum: 0 }),
    successes: Type.Array(WriteSuccessResponseSchema, { description: 'Successes in input order.' }),
  },
  { ref: 'WriteResponse', description: 'Ordered, entry-correlated outcomes of one batch.' },
)

export type WriteResponse = Static<typeof WriteResponseSchema>
