import { Schema, SchemaTransformation } from 'effect'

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
  | {
      fields: readonly Schema.Schema.Type<typeof WireRowFieldSchema>[]
      nullable?: boolean
      type: 'ROW'
    }

export const WireDataTypeSchema: Schema.Codec<WireDataTypeType, unknown> = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('BOOLEAN'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('TINYINT'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('SMALLINT'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('INTEGER'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ nullable: Schema.optionalKey(Schema.Boolean), type: Schema.Literal('BIGINT') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ nullable: Schema.optionalKey(Schema.Boolean), type: Schema.Literal('FLOAT') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ nullable: Schema.optionalKey(Schema.Boolean), type: Schema.Literal('DOUBLE') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      length: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('CHAR'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['length', 'nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ nullable: Schema.optionalKey(Schema.Boolean), type: Schema.Literal('STRING') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(38),
      ),
      scale: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(38),
      ),
      type: Schema.Literal('DECIMAL'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'precision', 'scale', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ nullable: Schema.optionalKey(Schema.Boolean), type: Schema.Literal('DATE') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9),
      ),
      type: Schema.Literal('TIME_WITHOUT_TIME_ZONE'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'precision', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9),
      ),
      type: Schema.Literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'precision', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      nullable: Schema.optionalKey(Schema.Boolean),
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9),
      ),
      type: Schema.Literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'precision', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ nullable: Schema.optionalKey(Schema.Boolean), type: Schema.Literal('BYTES') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('BINARY'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['length', 'nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      element_type: Schema.suspend(() => WireDataTypeSchema),
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('ARRAY'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['element_type', 'nullable', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      key_type: Schema.suspend(() => WireDataTypeSchema),
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('MAP'),
      value_type: Schema.suspend(() => WireDataTypeSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['key_type', 'nullable', 'type', 'value_type'].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      fields: Schema.Array(Schema.suspend(() => WireRowFieldSchema)),
      nullable: Schema.optionalKey(Schema.Boolean),
      type: Schema.Literal('ROW'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fields', 'nullable', 'type'].includes(key)),
    ),
  ),
])
  .annotate({ description: 'The exact recursive Fluss type as it appears on the wire.' })
  .annotate({ identifier: 'WireDataType' })

export type WireDataType = Schema.Schema.Type<typeof WireDataTypeSchema>

type WireRowFieldType = {
  description?: string
  field_type: Schema.Schema.Type<typeof WireDataTypeSchema>
  name: string
}

export const WireRowFieldSchema: Schema.Codec<WireRowFieldType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    field_type: Schema.suspend(() => WireDataTypeSchema),
    name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'field_type', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'One `ROW` field. Server-assigned field IDs are not exposed.' })
  .annotate({ identifier: 'WireRowField' })

export type WireRowField = Schema.Schema.Type<typeof WireRowFieldSchema>

export const ColumnDataTypeSchema = Schema.Union([
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('BOOLEAN') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('TINYINT') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('SMALLINT') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('INTEGER') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('BIGINT') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('FLOAT') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('DOUBLE') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(
    Schema.Struct({
      length: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      type: Schema.Literal('CHAR'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['length', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('STRING') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(
    Schema.Struct({
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(38),
      ),
      scale: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(38),
      ),
      type: Schema.Literal('DECIMAL'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['precision', 'scale', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('DATE') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(
    Schema.Struct({
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9),
      ),
      type: Schema.Literal('TIME_WITHOUT_TIME_ZONE'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['precision', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9),
      ),
      type: Schema.Literal('TIMESTAMP_WITHOUT_TIME_ZONE'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['precision', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      precision: Schema.Number.check(
        Schema.isInt32(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9),
      ),
      type: Schema.Literal('TIMESTAMP_WITH_LOCAL_TIME_ZONE'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['precision', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('BYTES') }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key)))),
  Schema.StructWithRest(
    Schema.Struct({
      length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      type: Schema.Literal('BINARY'),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['length', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ element_type: WireDataTypeSchema, type: Schema.Literal('ARRAY') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['element_type', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      key_type: WireDataTypeSchema,
      type: Schema.Literal('MAP'),
      value_type: WireDataTypeSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key_type', 'type', 'value_type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ fields: Schema.Array(WireRowFieldSchema), type: Schema.Literal('ROW') }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fields', 'type'].includes(key)),
    ),
  ),
])
  .annotate({
    description: 'A Fluss column type; top-level nullability is declared by the column.',
  })
  .annotate({ identifier: 'ColumnDataType' })

export type ColumnDataType = Schema.Schema.Type<typeof ColumnDataTypeSchema>

export const TableChangeBodySchema = Schema.Union([
  Schema.Struct({
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    data_type: ColumnDataTypeSchema,
    kind: Schema.Literal('add_column'),
    name: Schema.String,
  }).annotate({
    description: 'An added column must be nullable: existing rows have no value for it.',
  }),
  Schema.Struct({ key: Schema.String, kind: Schema.Literal('set_config'), value: Schema.String }),
  Schema.Struct({ key: Schema.String, kind: Schema.Literal('reset_config') }).annotate({
    description: 'Removes the explicitly configured value.',
  }),
])
  .annotate({
    description:
      'One supported table change. Config keys under `table.` address Fluss table properties;\nother keys address custom properties.',
  })
  .annotate({ identifier: 'TableChangeBody' })

export type TableChangeBody = Schema.Schema.Type<typeof TableChangeBodySchema>

export const AlterTableBodySchema = Schema.StructWithRest(
  Schema.Struct({
    changes: Schema.Array(TableChangeBodySchema).annotate({
      description: 'The server currently rejects mixing schema and config changes.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['changes'].includes(key))))
  .annotate({
    description: 'Body of `PATCH /v1/clusters/{cluster}/databases/{database}/tables/{table}`.',
  })
  .annotate({ identifier: 'AlterTableBody' })

export type AlterTableBody = Schema.Schema.Type<typeof AlterTableBodySchema>

export const ClustersResponseSchema = Schema.Struct({ clusters: Schema.Array(Schema.String) })
  .annotate({
    description:
      'Response of `GET /v1/clusters`: the IDs used in the cluster-scoped paths of the other APIs.',
  })
  .annotate({ identifier: 'ClustersResponse' })

export type ClustersResponse = Schema.Schema.Type<typeof ClustersResponseSchema>

export const ColumnBodySchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    data_type: ColumnDataTypeSchema,
    name: Schema.String,
    nullable: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Primary-key columns default to false and reject true; other columns default to true.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comment', 'data_type', 'name', 'nullable'].includes(key)),
    ),
  )
  .annotate({
    description: 'One column; top-level nullability belongs here, not inside `data_type`.',
  })
  .annotate({ identifier: 'ColumnBody' })

export type ColumnBody = Schema.Schema.Type<typeof ColumnBodySchema>

export const ColumnResponseSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  data_type: ColumnDataTypeSchema,
  name: Schema.String,
  nullable: Schema.Boolean,
})
  .annotate({ description: 'One column of a table schema.' })
  .annotate({ identifier: 'ColumnResponse' })

export type ColumnResponse = Schema.Schema.Type<typeof ColumnResponseSchema>

export const CreateDatabaseBodySchema = Schema.StructWithRest(
  Schema.Struct({ database: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['database'].includes(key))),
  )
  .annotate({ description: 'Body of `POST /v1/clusters/{cluster}/databases`.' })
  .annotate({ identifier: 'CreateDatabaseBody' })

export type CreateDatabaseBody = Schema.Schema.Type<typeof CreateDatabaseBodySchema>

export const CreatePartitionBodySchema = Schema.StructWithRest(
  Schema.Struct({ partition: Schema.Record(Schema.String, Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['partition'].includes(key))),
  )
  .annotate({ description: 'Body of `POST .../tables/{table}/partitions`.' })
  .annotate({ identifier: 'CreatePartitionBody' })

export type CreatePartitionBody = Schema.Schema.Type<typeof CreatePartitionBodySchema>

export const DistributionBodySchema = Schema.StructWithRest(
  Schema.Struct({
    bucket_count: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    bucket_keys: Schema.Array(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['bucket_count', 'bucket_keys'].includes(key)),
    ),
  )
  .annotate({ description: 'The bucket distribution of a table definition.' })
  .annotate({ identifier: 'DistributionBody' })

export type DistributionBody = Schema.Schema.Type<typeof DistributionBodySchema>

export const CreateTableBodySchema = Schema.StructWithRest(
  Schema.Struct({
    columns: Schema.Array(ColumnBodySchema),
    comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
    configs: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Fluss table properties, validated by the server.',
      }),
    ),
    custom_properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Custom table metadata; keys must not use the reserved `table.` prefix.',
      }),
    ),
    distribution: Schema.optionalKey(Schema.Union([Schema.Null, DistributionBodySchema])),
    partitioned_by: Schema.optionalKey(Schema.Array(Schema.String)),
    primary_key: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Primary-key columns; omit for a log table.',
      }),
    ),
    table_name: Schema.String,
    validate_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Build and validate the definition locally without creating anything.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'columns',
          'comment',
          'configs',
          'custom_properties',
          'distribution',
          'partitioned_by',
          'primary_key',
          'table_name',
          'validate_only',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Body of `POST /v1/clusters/{cluster}/databases/{database}/tables`.' })
  .annotate({ identifier: 'CreateTableBody' })

export type CreateTableBody = Schema.Schema.Type<typeof CreateTableBodySchema>

export const DatabaseResponseSchema = Schema.Struct({ database: Schema.String })
  .annotate({ description: 'Response of a database creation.' })
  .annotate({ identifier: 'DatabaseResponse' })

export type DatabaseResponse = Schema.Schema.Type<typeof DatabaseResponseSchema>

export const DatabasesResponseSchema = Schema.Struct({
  databases: Schema.Array(Schema.String),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Present only while more entries follow.' }),
  ),
})
  .annotate({ description: 'Response of `GET /v1/clusters/{cluster}/databases`.' })
  .annotate({ identifier: 'DatabasesResponse' })

export type DatabasesResponse = Schema.Schema.Type<typeof DatabasesResponseSchema>

export const DistributionResponseSchema = Schema.Struct({
  bucket_count: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  bucket_keys: Schema.Array(Schema.String),
})
  .annotate({ description: 'The bucket distribution of a table.' })
  .annotate({ identifier: 'DistributionResponse' })

export type DistributionResponse = Schema.Schema.Type<typeof DistributionResponseSchema>

export const ErrorCodeSchema = Schema.Literals([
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
  .annotate({
    description: 'Stable error code, resource-specific where the error names a resource.',
  })
  .annotate({ identifier: 'ErrorCode' })

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const ErrorBodySchema = Schema.Struct({
  code: ErrorCodeSchema,
  message: Schema.String,
  request_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Correlates the response with the `x-request-id` header and the access log.',
  }),
})
  .annotate({ description: 'Body of the REST error envelope.' })
  .annotate({ identifier: 'ErrorBody' })

export type ErrorBody = Schema.Schema.Type<typeof ErrorBodySchema>

export const ErrorEnvelopeSchema = Schema.Struct({ error: ErrorBodySchema })
  .annotate({
    description: 'REST error envelope: `{"error": {"code", "message", "request_id"}}`.',
    jsonSchemaExamples: [
      {
        error: {
          code: 'table_not_found',
          message: 'table `mydb.orders` does not exist',
          request_id: '8f6c7f4a-f9b8-4c71-91ec-6e5578d7a913',
        },
      },
    ],
  })
  .annotate({ identifier: 'ErrorEnvelope' })

export type ErrorEnvelope = Schema.Schema.Type<typeof ErrorEnvelopeSchema>

export const HealthResponseSchema = Schema.Struct({
  status: Schema.String,
  uptime_ms: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({ description: 'Milliseconds since the gateway process started.' }),
})
  .annotate({ description: 'Response of `GET /health`: liveness plus process uptime.' })
  .annotate({ identifier: 'HealthResponse' })

export type HealthResponse = Schema.Schema.Type<typeof HealthResponseSchema>

export const PartitionEntrySchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Native partition name; percent-encode it as a path segment when deleting.',
  }),
  partition: Schema.Record(Schema.String, Schema.String),
})
  .annotate({ description: 'One partition in a listing.' })
  .annotate({ identifier: 'PartitionEntry' })

export type PartitionEntry = Schema.Schema.Type<typeof PartitionEntrySchema>

export const PartitionResponseSchema = Schema.Struct({
  database: Schema.String,
  partition: Schema.Record(Schema.String, Schema.String),
  table: Schema.String,
})
  .annotate({ description: 'Response of a partition creation.' })
  .annotate({ identifier: 'PartitionResponse' })

export type PartitionResponse = Schema.Schema.Type<typeof PartitionResponseSchema>

export const PartitionsResponseSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Present only while more entries follow.' }),
  ),
  partitions: Schema.Array(PartitionEntrySchema),
})
  .annotate({
    description:
      'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions`.',
  })
  .annotate({ identifier: 'PartitionsResponse' })

export type PartitionsResponse = Schema.Schema.Type<typeof PartitionsResponseSchema>

export const ReadyResponseSchema = Schema.Struct({ status: Schema.String })
  .annotate({ description: 'Response of `GET /ready`: the gateway accepts application traffic.' })
  .annotate({ identifier: 'ReadyResponse' })

export type ReadyResponse = Schema.Schema.Type<typeof ReadyResponseSchema>

export const TableResponseSchema = Schema.Struct({
  columns: Schema.Array(ColumnResponseSchema),
  comment: Schema.optionalKey(Schema.String),
  configs: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Fluss table properties.',
    }),
  ),
  custom_properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'Custom table metadata.' }),
  ),
  database: Schema.String,
  distribution: Schema.optionalKey(DistributionResponseSchema),
  partitioned_by: Schema.optionalKey(Schema.Array(Schema.String)),
  primary_key: Schema.optionalKey(Schema.Array(Schema.String)),
  table: Schema.String,
})
  .annotate({
    description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables/{table}`.',
  })
  .annotate({ identifier: 'TableResponse' })

export type TableResponse = Schema.Schema.Type<typeof TableResponseSchema>

export const TablesResponseSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Present only while more entries follow.' }),
  ),
  tables: Schema.Array(Schema.String),
})
  .annotate({
    description: 'Response of `GET /v1/clusters/{cluster}/databases/{database}/tables`.',
  })
  .annotate({ identifier: 'TablesResponse' })

export type TablesResponse = Schema.Schema.Type<typeof TablesResponseSchema>

export const ValidateOnlyResponseSchema = Schema.Struct({
  column_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  database: Schema.String,
  primary_key: Schema.Array(Schema.String),
  table: Schema.String,
  validate_only: Schema.Boolean,
})
  .annotate({ description: 'The result of a successful local `validate_only` dry run.' })
  .annotate({ identifier: 'ValidateOnlyResponse' })

export type ValidateOnlyResponse = Schema.Schema.Type<typeof ValidateOnlyResponseSchema>

export const WriteBodyEntryValueSchema = Schema.StructWithRest(
  Schema.Struct({
    append: Schema.optionalKey(Schema.Struct({})),
    delete: Schema.optionalKey(Schema.Struct({})),
    id: Schema.String.annotate({
      description:
        'Opaque caller correlation value, unique within the request, echoed by every outcome.',
    }),
    upsert: Schema.optionalKey(Schema.Struct({})),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['append', 'delete', 'id', 'upsert'].includes(key)),
    ),
  )
  .annotate({
    description:
      'One request entry. Exactly one of `append`, `upsert`, or `delete` is required, and its value is\nthe row object.',
  })
  .annotate({ identifier: 'WriteBodyEntry_Value' })

export type WriteBodyEntryValue = Schema.Schema.Type<typeof WriteBodyEntryValueSchema>

export const WriteBodyValueSchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.Array(WriteBodyEntryValueSchema).check(Schema.isMinLength(1)),
    partial_update_columns: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String).check(Schema.isMinLength(1))).annotate({
        description:
          'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entries', 'partial_update_columns'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The write request body.\n\nThe row objects stay as raw JSON so that number lexemes survive to schema-aware decoding: a\nBIGINT or DECIMAL sent as a base-10 string must not pass through an `f64`.',
  })
  .annotate({ identifier: 'WriteBody_Value' })

export type WriteBodyValue = Schema.Schema.Type<typeof WriteBodyValueSchema>

export const WriteFailureResponseSchema = Schema.Struct({
  error_code: Schema.String.annotate({
    description:
      'A stable error code, plus `storage_backpressure` — a KV write the store refused under\nbackpressure. `timeout` marks an indeterminate outcome: the row may already be applied.',
  }),
  id: Schema.String,
  message: Schema.String,
}).annotate({ identifier: 'WriteFailureResponse' })

export type WriteFailureResponse = Schema.Schema.Type<typeof WriteFailureResponseSchema>

export const WriteSuccessResponseSchema = Schema.Struct({ id: Schema.String }).annotate({
  identifier: 'WriteSuccessResponse',
})

export type WriteSuccessResponse = Schema.Schema.Type<typeof WriteSuccessResponseSchema>

export const WriteResponseSchema = Schema.Struct({
  error_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  failures: Schema.Array(WriteFailureResponseSchema).annotate({
    description:
      'Failures in input order. A verdict can be shared by entries that landed in one accumulator\nbatch.',
  }),
  row_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  success_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  successes: Schema.Array(WriteSuccessResponseSchema).annotate({
    description: 'Successes in input order.',
  }),
})
  .annotate({ description: 'Ordered, entry-correlated outcomes of one batch.' })
  .annotate({ identifier: 'WriteResponse' })

export type WriteResponse = Schema.Schema.Type<typeof WriteResponseSchema>
