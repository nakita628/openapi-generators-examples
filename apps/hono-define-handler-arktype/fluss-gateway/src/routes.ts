import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const WireDataTypeSchema = scope({
  WireRowFieldSchema: [
    { 'description?': 'string', field_type: 'WireDataTypeSchema', name: 'string', '+': 'reject' },
    '@',
    'One `ROW` field. Server-assigned field IDs are not exposed.',
  ],
  WireDataTypeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        {
                                          'nullable?': 'boolean',
                                          type: "'BOOLEAN'",
                                          '+': 'reject',
                                        },
                                        '|',
                                        {
                                          'nullable?': 'boolean',
                                          type: "'TINYINT'",
                                          '+': 'reject',
                                        },
                                      ],
                                      '|',
                                      { 'nullable?': 'boolean', type: "'SMALLINT'", '+': 'reject' },
                                    ],
                                    '|',
                                    { 'nullable?': 'boolean', type: "'INTEGER'", '+': 'reject' },
                                  ],
                                  '|',
                                  { 'nullable?': 'boolean', type: "'BIGINT'", '+': 'reject' },
                                ],
                                '|',
                                { 'nullable?': 'boolean', type: "'FLOAT'", '+': 'reject' },
                              ],
                              '|',
                              { 'nullable?': 'boolean', type: "'DOUBLE'", '+': 'reject' },
                            ],
                            '|',
                            {
                              length:
                                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
                              'nullable?': 'boolean',
                              type: "'CHAR'",
                              '+': 'reject',
                            },
                          ],
                          '|',
                          { 'nullable?': 'boolean', type: "'STRING'", '+': 'reject' },
                        ],
                        '|',
                        {
                          'nullable?': 'boolean',
                          precision:
                            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 38',
                          scale:
                            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 38',
                          type: "'DECIMAL'",
                          '+': 'reject',
                        },
                      ],
                      '|',
                      { 'nullable?': 'boolean', type: "'DATE'", '+': 'reject' },
                    ],
                    '|',
                    {
                      'nullable?': 'boolean',
                      precision:
                        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                      type: "'TIME_WITHOUT_TIME_ZONE'",
                      '+': 'reject',
                    },
                  ],
                  '|',
                  {
                    'nullable?': 'boolean',
                    precision:
                      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                    type: "'TIMESTAMP_WITHOUT_TIME_ZONE'",
                    '+': 'reject',
                  },
                ],
                '|',
                {
                  'nullable?': 'boolean',
                  precision:
                    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                  type: "'TIMESTAMP_WITH_LOCAL_TIME_ZONE'",
                  '+': 'reject',
                },
              ],
              '|',
              { 'nullable?': 'boolean', type: "'BYTES'", '+': 'reject' },
            ],
            '|',
            {
              length: 'number.integer >= 0',
              'nullable?': 'boolean',
              type: "'BINARY'",
              '+': 'reject',
            },
          ],
          '|',
          {
            element_type: 'WireDataTypeSchema',
            'nullable?': 'boolean',
            type: "'ARRAY'",
            '+': 'reject',
          },
        ],
        '|',
        {
          key_type: 'WireDataTypeSchema',
          'nullable?': 'boolean',
          type: "'MAP'",
          value_type: 'WireDataTypeSchema',
          '+': 'reject',
        },
      ],
      '|',
      { fields: 'WireRowFieldSchema[]', 'nullable?': 'boolean', type: "'ROW'", '+': 'reject' },
    ],
    '@',
    'The exact recursive Fluss type as it appears on the wire.',
  ],
}).export().WireDataTypeSchema

export type WireDataType = typeof WireDataTypeSchema.infer

export const WireRowFieldSchema = scope({
  WireRowFieldSchema: [
    { 'description?': 'string', field_type: 'WireDataTypeSchema', name: 'string', '+': 'reject' },
    '@',
    'One `ROW` field. Server-assigned field IDs are not exposed.',
  ],
  WireDataTypeSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        {
                                          'nullable?': 'boolean',
                                          type: "'BOOLEAN'",
                                          '+': 'reject',
                                        },
                                        '|',
                                        {
                                          'nullable?': 'boolean',
                                          type: "'TINYINT'",
                                          '+': 'reject',
                                        },
                                      ],
                                      '|',
                                      { 'nullable?': 'boolean', type: "'SMALLINT'", '+': 'reject' },
                                    ],
                                    '|',
                                    { 'nullable?': 'boolean', type: "'INTEGER'", '+': 'reject' },
                                  ],
                                  '|',
                                  { 'nullable?': 'boolean', type: "'BIGINT'", '+': 'reject' },
                                ],
                                '|',
                                { 'nullable?': 'boolean', type: "'FLOAT'", '+': 'reject' },
                              ],
                              '|',
                              { 'nullable?': 'boolean', type: "'DOUBLE'", '+': 'reject' },
                            ],
                            '|',
                            {
                              length:
                                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
                              'nullable?': 'boolean',
                              type: "'CHAR'",
                              '+': 'reject',
                            },
                          ],
                          '|',
                          { 'nullable?': 'boolean', type: "'STRING'", '+': 'reject' },
                        ],
                        '|',
                        {
                          'nullable?': 'boolean',
                          precision:
                            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 38',
                          scale:
                            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 38',
                          type: "'DECIMAL'",
                          '+': 'reject',
                        },
                      ],
                      '|',
                      { 'nullable?': 'boolean', type: "'DATE'", '+': 'reject' },
                    ],
                    '|',
                    {
                      'nullable?': 'boolean',
                      precision:
                        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                      type: "'TIME_WITHOUT_TIME_ZONE'",
                      '+': 'reject',
                    },
                  ],
                  '|',
                  {
                    'nullable?': 'boolean',
                    precision:
                      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                    type: "'TIMESTAMP_WITHOUT_TIME_ZONE'",
                    '+': 'reject',
                  },
                ],
                '|',
                {
                  'nullable?': 'boolean',
                  precision:
                    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                  type: "'TIMESTAMP_WITH_LOCAL_TIME_ZONE'",
                  '+': 'reject',
                },
              ],
              '|',
              { 'nullable?': 'boolean', type: "'BYTES'", '+': 'reject' },
            ],
            '|',
            {
              length: 'number.integer >= 0',
              'nullable?': 'boolean',
              type: "'BINARY'",
              '+': 'reject',
            },
          ],
          '|',
          {
            element_type: 'WireDataTypeSchema',
            'nullable?': 'boolean',
            type: "'ARRAY'",
            '+': 'reject',
          },
        ],
        '|',
        {
          key_type: 'WireDataTypeSchema',
          'nullable?': 'boolean',
          type: "'MAP'",
          value_type: 'WireDataTypeSchema',
          '+': 'reject',
        },
      ],
      '|',
      { fields: 'WireRowFieldSchema[]', 'nullable?': 'boolean', type: "'ROW'", '+': 'reject' },
    ],
    '@',
    'The exact recursive Fluss type as it appears on the wire.',
  ],
}).export().WireRowFieldSchema

export type WireRowField = typeof WireRowFieldSchema.infer

export const ColumnDataTypeSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(type({ type: "'BOOLEAN'", '+': 'reject' })).or(
                                    type({ type: "'TINYINT'", '+': 'reject' }),
                                  ),
                                ).or(type({ type: "'SMALLINT'", '+': 'reject' })),
                              ).or(type({ type: "'INTEGER'", '+': 'reject' })),
                            ).or(type({ type: "'BIGINT'", '+': 'reject' })),
                          ).or(type({ type: "'FLOAT'", '+': 'reject' })),
                        ).or(type({ type: "'DOUBLE'", '+': 'reject' })),
                      ).or(
                        type({
                          length:
                            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
                          type: "'CHAR'",
                          '+': 'reject',
                        }),
                      ),
                    ).or(type({ type: "'STRING'", '+': 'reject' })),
                  ).or(
                    type({
                      precision:
                        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 38',
                      scale:
                        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 38',
                      type: "'DECIMAL'",
                      '+': 'reject',
                    }),
                  ),
                ).or(type({ type: "'DATE'", '+': 'reject' })),
              ).or(
                type({
                  precision:
                    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                  type: "'TIME_WITHOUT_TIME_ZONE'",
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                precision:
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
                type: "'TIMESTAMP_WITHOUT_TIME_ZONE'",
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              precision:
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9',
              type: "'TIMESTAMP_WITH_LOCAL_TIME_ZONE'",
              '+': 'reject',
            }),
          ),
        ).or(type({ type: "'BYTES'", '+': 'reject' })),
      ).or(type({ length: 'number.integer >= 0', type: "'BINARY'", '+': 'reject' })),
    ).or(type({ element_type: WireDataTypeSchema, type: "'ARRAY'", '+': 'reject' })),
  ).or(
    type({
      key_type: WireDataTypeSchema,
      type: "'MAP'",
      value_type: WireDataTypeSchema,
      '+': 'reject',
    }),
  ),
)
  .or(type({ fields: type(WireRowFieldSchema).array(), type: "'ROW'", '+': 'reject' }))
  .describe('A Fluss column type; top-level nullability is declared by the column.')

export type ColumnDataType = typeof ColumnDataTypeSchema.infer

export const TableChangeBodySchema = type(
  type(
    type({
      'comment?': 'string | null',
      data_type: ColumnDataTypeSchema,
      kind: "'add_column'",
      name: 'string',
    }).describe('An added column must be nullable: existing rows have no value for it.'),
  ).or(type({ key: 'string', kind: "'set_config'", value: 'string' })),
)
  .or(
    type({ key: 'string', kind: "'reset_config'" }).describe(
      'Removes the explicitly configured value.',
    ),
  )
  .describe(
    'One supported table change. Config keys under `table.` address Fluss table properties;\nother keys address custom properties.',
  )

export type TableChangeBody = typeof TableChangeBodySchema.infer

export const AlterTableBodySchema = type({
  changes: type(TableChangeBodySchema)
    .array()
    .describe('The server currently rejects mixing schema and config changes.'),
  '+': 'reject',
}).describe('Body of `PATCH /v1/clusters/{cluster}/databases/{database}/tables/{table}`.')

export type AlterTableBody = typeof AlterTableBodySchema.infer

export const ClustersResponseSchema = type({ clusters: 'string[]' }).describe(
  'Response of `GET /v1/clusters`: the IDs used in the cluster-scoped paths of the other APIs.',
)

export type ClustersResponse = typeof ClustersResponseSchema.infer

export const ColumnBodySchema = type({
  'comment?': 'string | null',
  data_type: ColumnDataTypeSchema,
  name: 'string',
  'nullable?': type('boolean | null').describe(
    'Primary-key columns default to false and reject true; other columns default to true.',
  ),
  '+': 'reject',
}).describe('One column; top-level nullability belongs here, not inside `data_type`.')

export type ColumnBody = typeof ColumnBodySchema.infer

export const ColumnResponseSchema = type({
  'comment?': 'string',
  data_type: ColumnDataTypeSchema,
  name: 'string',
  nullable: 'boolean',
}).describe('One column of a table schema.')

export type ColumnResponse = typeof ColumnResponseSchema.infer

export const CreateDatabaseBodySchema = type({ database: 'string', '+': 'reject' }).describe(
  'Body of `POST /v1/clusters/{cluster}/databases`.',
)

export type CreateDatabaseBody = typeof CreateDatabaseBodySchema.infer

export const CreatePartitionBodySchema = type({
  partition: type({ '[string]': 'string' }),
  '+': 'reject',
}).describe('Body of `POST .../tables/{table}/partitions`.')

export type CreatePartitionBody = typeof CreatePartitionBodySchema.infer

export const DistributionBodySchema = type({
  bucket_count:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  bucket_keys: 'string[]',
  '+': 'reject',
}).describe('The bucket distribution of a table definition.')

export type DistributionBody = typeof DistributionBodySchema.infer

export const CreateTableBodySchema = type({
  columns: type(ColumnBodySchema).array(),
  'comment?': 'string | null',
  'configs?': type({ '[string]': 'string' }).describe(
    'Fluss table properties, validated by the server.',
  ),
  'custom_properties?': type({ '[string]': 'string' }).describe(
    'Custom table metadata; keys must not use the reserved `table.` prefix.',
  ),
  'distribution?': type('null').or(DistributionBodySchema),
  'partitioned_by?': 'string[]',
  'primary_key?': type('string[] | null').describe('Primary-key columns; omit for a log table.'),
  table_name: 'string',
  'validate_only?': type('boolean').describe(
    'Build and validate the definition locally without creating anything.',
  ),
  '+': 'reject',
}).describe('Body of `POST /v1/clusters/{cluster}/databases/{database}/tables`.')

export type CreateTableBody = typeof CreateTableBodySchema.infer

export const DatabaseResponseSchema = type({ database: 'string' }).describe(
  'Response of a database creation.',
)

export type DatabaseResponse = typeof DatabaseResponseSchema.infer

export const DatabasesResponseSchema = type({
  databases: 'string[]',
  'next_page_token?': type('string').describe('Present only while more entries follow.'),
}).describe('Response of `GET /v1/clusters/{cluster}/databases`.')

export type DatabasesResponse = typeof DatabasesResponseSchema.infer

export const DistributionResponseSchema = type({
  bucket_count:
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  bucket_keys: 'string[]',
}).describe('The bucket distribution of a table.')

export type DistributionResponse = typeof DistributionResponseSchema.infer

export const ErrorCodeSchema = type
  .enumerated(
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
  )
  .describe('Stable error code, resource-specific where the error names a resource.')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorBodySchema = type({
  code: ErrorCodeSchema,
  message: 'string',
  request_id: type('string.uuid').describe(
    'Correlates the response with the `x-request-id` header and the access log.',
  ),
}).describe('Body of the REST error envelope.')

export type ErrorBody = typeof ErrorBodySchema.infer

export const ErrorEnvelopeSchema = type({ error: ErrorBodySchema }).describe(
  'REST error envelope: `{"error": {"code", "message", "request_id"}}`.',
)

export type ErrorEnvelope = typeof ErrorEnvelopeSchema.infer

export const HealthResponseSchema = type({
  status: 'string',
  uptime_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Milliseconds since the gateway process started.'),
}).describe('Response of `GET /health`: liveness plus process uptime.')

export type HealthResponse = typeof HealthResponseSchema.infer

export const PartitionEntrySchema = type({
  name: type('string').describe(
    'Native partition name; percent-encode it as a path segment when deleting.',
  ),
  partition: type({ '[string]': 'string' }),
}).describe('One partition in a listing.')

export type PartitionEntry = typeof PartitionEntrySchema.infer

export const PartitionResponseSchema = type({
  database: 'string',
  partition: type({ '[string]': 'string' }),
  table: 'string',
}).describe('Response of a partition creation.')

export type PartitionResponse = typeof PartitionResponseSchema.infer

export const PartitionsResponseSchema = type({
  'next_page_token?': type('string').describe('Present only while more entries follow.'),
  partitions: type(PartitionEntrySchema).array(),
}).describe(
  'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions`.',
)

export type PartitionsResponse = typeof PartitionsResponseSchema.infer

export const ReadyResponseSchema = type({ status: 'string' }).describe(
  'Response of `GET /ready`: the gateway accepts application traffic.',
)

export type ReadyResponse = typeof ReadyResponseSchema.infer

export const TableResponseSchema = type({
  columns: type(ColumnResponseSchema).array(),
  'comment?': 'string',
  'configs?': type({ '[string]': 'string' }).describe('Fluss table properties.'),
  'custom_properties?': type({ '[string]': 'string' }).describe('Custom table metadata.'),
  database: 'string',
  'distribution?': DistributionResponseSchema,
  'partitioned_by?': 'string[]',
  'primary_key?': 'string[]',
  table: 'string',
}).describe('Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}`.')

export type TableResponse = typeof TableResponseSchema.infer

export const TablesResponseSchema = type({
  'next_page_token?': type('string').describe('Present only while more entries follow.'),
  tables: 'string[]',
}).describe('Response of `GET /v1/clusters/{cluster}/databases/{database}/tables`.')

export type TablesResponse = typeof TablesResponseSchema.infer

export const ValidateOnlyResponseSchema = type({
  column_count: 'number.integer >= 0',
  database: 'string',
  primary_key: 'string[]',
  table: 'string',
  validate_only: 'boolean',
}).describe('The result of a successful local `validate_only` dry run.')

export type ValidateOnlyResponse = typeof ValidateOnlyResponseSchema.infer

export const WriteBodyEntryValueSchema = type({
  'append?': type({}),
  'delete?': type({}),
  id: type('string').describe(
    'Opaque caller correlation value, unique within the request, echoed by every outcome.',
  ),
  'upsert?': type({}),
  '+': 'reject',
}).describe(
  'One request entry. Exactly one of `append`, `upsert`, or `delete` is required, and its value is\nthe row object.',
)

export type WriteBodyEntryValue = typeof WriteBodyEntryValueSchema.infer

export const WriteBodyValueSchema = type({
  entries: type(type(WriteBodyEntryValueSchema).array()).and(type('unknown[] >= 1')),
  'partial_update_columns?': type(type('string[]').and(type('unknown[] >= 1')))
    .or('null')
    .describe(
      'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
    ),
  '+': 'reject',
}).describe(
  'The write request body.\n\nThe row objects stay as raw JSON so that number lexemes survive to schema-aware decoding: a\nBIGINT or DECIMAL sent as a base-10 string must not pass through an `f64`.',
)

export type WriteBodyValue = typeof WriteBodyValueSchema.infer

export const WriteFailureResponseSchema = type({
  error_code: type('string').describe(
    'A stable error code, plus `storage_backpressure` — a KV write the store refused under\nbackpressure. `timeout` marks an indeterminate outcome: the row may already be applied.',
  ),
  id: 'string',
  message: 'string',
})

export type WriteFailureResponse = typeof WriteFailureResponseSchema.infer

export const WriteSuccessResponseSchema = type({ id: 'string' })

export type WriteSuccessResponse = typeof WriteSuccessResponseSchema.infer

export const WriteResponseSchema = type({
  error_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  failures: type(WriteFailureResponseSchema)
    .array()
    .describe(
      'Failures in input order. A verdict can be shared by entries that landed in one accumulator\nbatch.',
    ),
  row_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  success_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  successes: type(WriteSuccessResponseSchema).array().describe('Successes in input order.'),
}).describe('Ordered, entry-correlated outcomes of one batch.')

export type WriteResponse = typeof WriteResponseSchema.infer

export const getHealthHandler = defineHandler({
  response: { '~standard': HealthResponseSchema['~standard'] },
})

export const getReadyHandler = defineHandler({
  response: { '~standard': ReadyResponseSchema['~standard'] },
})

export const getV1ClustersHandler = defineHandler({
  response: { '~standard': ClustersResponseSchema['~standard'] },
})

export const getV1ClustersClusterDatabasesHandler = defineHandler({
  param: { '~standard': type({ cluster: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatabasesResponseSchema['~standard'] },
})

export const postV1ClustersClusterDatabasesHandler = defineHandler({
  param: { '~standard': type({ cluster: 'string' })['~standard'] },
  json: { '~standard': CreateDatabaseBodySchema['~standard'] },
  response: { '~standard': DatabaseResponseSchema['~standard'] },
})

export const deleteV1ClustersClusterDatabasesDatabaseHandler = defineHandler({
  param: { '~standard': type({ cluster: 'string', database: 'string' })['~standard'] },
})

export const getV1ClustersClusterDatabasesDatabaseTablesHandler = defineHandler({
  param: { '~standard': type({ cluster: 'string', database: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': TablesResponseSchema['~standard'] },
})

export const postV1ClustersClusterDatabasesDatabaseTablesHandler = defineHandler({
  param: { '~standard': type({ cluster: 'string', database: 'string' })['~standard'] },
  json: { '~standard': CreateTableBodySchema['~standard'] },
  response: { '~standard': ValidateOnlyResponseSchema['~standard'] },
})

export const getV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: {
    '~standard': type({ cluster: 'string', database: 'string', table: 'string' })['~standard'],
  },
  response: { '~standard': TableResponseSchema['~standard'] },
})

export const deleteV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: {
    '~standard': type({ cluster: 'string', database: 'string', table: 'string' })['~standard'],
  },
})

export const patchV1ClustersClusterDatabasesDatabaseTablesTableHandler = defineHandler({
  param: {
    '~standard': type({ cluster: 'string', database: 'string', table: 'string' })['~standard'],
  },
  json: { '~standard': AlterTableBodySchema['~standard'] },
})

export const getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler = defineHandler({
  param: {
    '~standard': type({ cluster: 'string', database: 'string', table: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': PartitionsResponseSchema['~standard'] },
})

export const postV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler = defineHandler({
  param: {
    '~standard': type({ cluster: 'string', database: 'string', table: 'string' })['~standard'],
  },
  json: { '~standard': CreatePartitionBodySchema['~standard'] },
  response: { '~standard': PartitionResponseSchema['~standard'] },
})

export const deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionHandler =
  defineHandler({
    param: {
      '~standard': type({
        cluster: 'string',
        database: 'string',
        table: 'string',
        partition: 'string',
      })['~standard'],
    },
  })

export const postV1ClustersClusterDatabasesDatabaseTablesTableRecordsHandler = defineHandler({
  param: {
    '~standard': type({ cluster: 'string', database: 'string', table: 'string' })['~standard'],
  },
  json: { '~standard': WriteBodyValueSchema['~standard'] },
  response: { '~standard': WriteResponseSchema['~standard'] },
})

export const getV1OpenapiJsonHandler = defineHandler({})
