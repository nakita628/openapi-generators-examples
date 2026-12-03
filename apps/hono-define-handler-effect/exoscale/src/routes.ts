import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DbaasNodeStateProgressUpdateSchema = Schema.Struct({
  completed: Schema.Boolean.annotate({
    description: 'Indicates whether this phase has been completed or not',
  }),
  current: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Current progress for this phase. May be missing or null.' }),
  ),
  max: Schema.optionalKey(
    Schema.Union([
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
      .annotate({
        description: 'Maximum progress value for this phase. May be missing or null. May change.',
      }),
  ),
  min: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Minimum progress value for this phase. May be missing or null.' }),
  ),
  phase: Schema.Literals(['stream', 'basebackup', 'prepare', 'finalize']).annotate({
    description: 'Key identifying this phase',
  }),
  unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unit for current/min/max values. New units may be added.\n                        If null should be treated as generic unit',
    }),
  ),
}).annotate({ description: 'Extra information regarding the progress for current state' })

export type DbaasNodeStateProgressUpdate = Schema.Schema.Type<
  typeof DbaasNodeStateProgressUpdateSchema
>

export const DbaasNodeStateSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the service node' }),
  'progress-updates': Schema.optionalKey(
    Schema.Array(DbaasNodeStateProgressUpdateSchema).annotate({
      description: 'Extra information regarding the progress for current state',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['standby', 'master', 'read-replica']).annotate({
      description: 'Role of this node. Only returned for a subset of service types',
    }),
  ),
  state: Schema.Literals([
    'leaving',
    'running',
    'syncing_data',
    'setting_up_vm',
    'unknown',
  ]).annotate({ description: 'Current state of the service node' }),
}).annotate({ description: 'Automatic maintenance settings' })

export type DbaasNodeState = Schema.Schema.Type<typeof DbaasNodeStateSchema>

export const EnvImpactDetailSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value' })),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount' })),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit' })),
})

export type EnvImpactDetail = Schema.Schema.Type<typeof EnvImpactDetailSchema>

export const EnvImpactIndicatorSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value' })),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount' })),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit' })),
  details: Schema.optionalKey(
    Schema.Array(EnvImpactDetailSchema).annotate({ description: 'Details' }),
  ),
})

export type EnvImpactIndicator = Schema.Schema.Type<typeof EnvImpactIndicatorSchema>

export const DbaasEndpointElasticsearchInputCreateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      ca: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded CA certificate' }),
      ),
      url: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 12, {
          expected: 'a string of at least 12 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({ description: 'Elasticsearch connection URL' }),
      'index-prefix': Schema.String.check(
        Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Elasticsearch index prefix' }),
      'index-days-max': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(10000n),
          )
          .annotate({ description: 'Maximum number of days of logs to keep' }),
      ),
      timeout: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(10n),
            Schema.isLessThanOrEqualToBigInt(120n),
          )
          .annotate({ description: 'Elasticsearch request timeout limit' }),
      ),
    }),
  ),
})

export type DbaasEndpointElasticsearchInputCreate = Schema.Schema.Type<
  typeof DbaasEndpointElasticsearchInputCreateSchema
>

export const DbaasIntegrationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the integration' }),
  ),
  settings: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Integration settings' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Integration type' })),
  'is-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the integration is enabled or not' }),
  ),
  source: Schema.optionalKey(Schema.String.annotate({ description: 'Source service name' })),
  'is-active': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the integration is active or not' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Integration status' })),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Integration id' }),
  ),
  dest: Schema.optionalKey(Schema.String.annotate({ description: 'Destination service name' })),
})

export type DbaasIntegration = Schema.Schema.Type<typeof DbaasIntegrationSchema>

export const DbaasServiceNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type DbaasServiceName = Schema.Schema.Type<typeof DbaasServiceNameSchema>

export const DbaasServiceTypeNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type DbaasServiceTypeName = Schema.Schema.Type<typeof DbaasServiceTypeNameSchema>

export const EnumServiceStateSchema = Schema.Literals([
  'running',
  'rebuilding',
  'rebalancing',
  'poweroff',
])

export type EnumServiceState = Schema.Schema.Type<typeof EnumServiceStateSchema>

export const DbaasServiceBackupSchema = Schema.Struct({
  'backup-name': Schema.String.annotate({ description: 'Internal name of this backup' }),
  'backup-time': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Backup timestamp (ISO 8601)' }),
  'data-size': Schema.Union([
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
    .annotate({ description: "Backup's original size before compression" }),
}).annotate({ description: 'List of backups for the service' })

export type DbaasServiceBackup = Schema.Schema.Type<typeof DbaasServiceBackupSchema>

export const JsonSchemaClickhouseSchema = Schema.Struct({
  server_settings: Schema.StructWithRest(
    Schema.Struct({
      vector_similarity_index_cache_size: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(0.5),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0.07)))
        .annotate({
          description:
            'Fraction of total server memory allocated to the vector similarity index cache. 0 disables the cache. Default is 0.07 (7% of server memory). Only effective on ClickHouse 25.8+.',
          jsonSchemaExamples: [0.07],
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['vector_similarity_index_cache_size'].includes(key)),
      ),
    )
    .annotate({
      description:
        'ClickHouse server settings, which can be found in the `system.server_settings` table.',
    }),
  tiered_storage_move_factor: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0.2)))
    .annotate({
      description:
        'The percentage of free disk space required on local storage before data is moved to object storage. A value of 0.2 means data is moved when local storage has less than 20% free space.',
      jsonSchemaExamples: [0.2],
    }),
})

export type JsonSchemaClickhouse = Schema.Schema.Type<typeof JsonSchemaClickhouseSchema>

export const DbaasServiceNotificationSchema = Schema.Struct({
  level: Schema.Literals(['warning', 'notice']).annotate({ description: 'Notification level' }),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'Human notification message' }),
  type: Schema.Literals(['service_powered_off_removal', 'service_end_of_life']).annotate({
    description: 'Notification type',
  }),
  metadata: Schema.Struct({}).annotate({ description: 'Notification type' }),
}).annotate({ description: 'Service notifications' })

export type DbaasServiceNotification = Schema.Schema.Type<typeof DbaasServiceNotificationSchema>

export const EnumComponentRouteSchema = Schema.Literals([
  'dynamic',
  'private',
  'public',
  'privatelink',
])

export type EnumComponentRoute = Schema.Schema.Type<typeof EnumComponentRouteSchema>

export const EnumComponentUsageSchema = Schema.Literals(['primary', 'replica'])

export type EnumComponentUsage = Schema.Schema.Type<typeof EnumComponentUsageSchema>

export const DbaasServiceUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the update' }),
  ),
  deadline: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Deadline for installing the update' }),
  ),
  'start-after': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The earliest time the update will be automatically applied' }),
  ),
  'start-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the update will be automatically applied' }),
  ),
}).annotate({ description: 'Update waiting to be installed' })

export type DbaasServiceUpdate = Schema.Schema.Type<typeof DbaasServiceUpdateSchema>

export const DbaasServiceMaintenanceSchema = Schema.Struct({
  dow: Schema.Literals([
    'saturday',
    'tuesday',
    'never',
    'wednesday',
    'sunday',
    'friday',
    'monday',
    'thursday',
  ]).annotate({ description: 'Day of week for installing updates' }),
  time: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 8, { expected: 'a string of 8 characters' }),
  ).annotate({ description: 'Time for installing updates, UTC' }),
  updates: Schema.Array(DbaasServiceUpdateSchema).annotate({
    description: 'List of updates waiting to be installed',
  }),
}).annotate({ description: 'Automatic maintenance settings' })

export type DbaasServiceMaintenance = Schema.Schema.Type<typeof DbaasServiceMaintenanceSchema>

export const DbaasUserUsernameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type DbaasUserUsername = Schema.Schema.Type<typeof DbaasUserUsernameSchema>

export const DbaasClickhouseUserSchema = Schema.Struct({
  username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  required: Schema.optionalKey(Schema.Boolean),
})

export type DbaasClickhouseUser = Schema.Schema.Type<typeof DbaasClickhouseUserSchema>

export const DbaasServiceClickhouseSchema = Schema.Struct({
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      uri: Schema.optionalKey(Schema.Array(Schema.String)),
      'mysql-uri': Schema.optionalKey(Schema.String),
      'arrowflight-uri': Schema.optionalKey(Schema.String),
    }).annotate({ description: 'ClickHouse connection information properties' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed CIDR address blocks for incoming connections',
    }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  'clickhouse-settings': Schema.optionalKey(
    JsonSchemaClickhouseSchema.annotate({ description: 'ClickHouse-specific settings' }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        ssl: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          }),
        ),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'ClickHouse version' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  users: Schema.optionalKey(
    Schema.Array(DbaasClickhouseUserSchema).annotate({ description: 'List of ClickHouse users' }),
  ),
})

export type DbaasServiceClickhouse = Schema.Schema.Type<typeof DbaasServiceClickhouseSchema>

export const EncryptResponseSchema = Schema.Struct({
  ciphertext: Schema.String.annotate({
    description: 'The resulting Base64-encoded ciphertext after encryption.',
  }),
})

export type EncryptResponse = Schema.Schema.Type<typeof EncryptResponseSchema>

export const PrivateNetworkRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Private network ID' }),
  ),
}).annotate({ description: 'Private network reference' })

export type PrivateNetworkRef = Schema.Schema.Type<typeof PrivateNetworkRefSchema>

export const SksAuditEndpointSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
)

export type SksAuditEndpoint = Schema.Schema.Type<typeof SksAuditEndpointSchema>

export const ScheduleKmsKeyDeletionResponseSchema = Schema.Struct({
  'delete-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of the key deletion' }),
  ),
})

export type ScheduleKmsKeyDeletionResponse = Schema.Schema.Type<
  typeof ScheduleKmsKeyDeletionResponseSchema
>

export const GetDeploymentLogsEntrySchema = Schema.Struct({
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the log entry' }),
  node: Schema.String.annotate({ description: 'Node identifier' }),
  message: Schema.String.annotate({ description: 'Log message content' }),
}).annotate({ description: 'A single log entry' })

export type GetDeploymentLogsEntry = Schema.Schema.Type<typeof GetDeploymentLogsEntrySchema>

export const GetDeploymentLogsResponseSchema = Schema.Struct({
  logs: Schema.Array(GetDeploymentLogsEntrySchema).annotate({ description: 'List of log entries' }),
}).annotate({ description: 'Deployment logs' })

export type GetDeploymentLogsResponse = Schema.Schema.Type<typeof GetDeploymentLogsResponseSchema>

export const JsonSchemaSchemaRegistrySchema = Schema.StructWithRest(
  Schema.Struct({
    leader_eligibility: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, Karapace / Schema Registry on the service nodes can participate in leader election. It might be needed to disable this when the schemas topic is replicated to a secondary cluster and Karapace / Schema Registry there must not participate in leader election. Defaults to `true`.',
        jsonSchemaExamples: [true],
      }),
    ),
    topic_name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^(?!\.$|\.\.$)[-_.A-Za-z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 249, {
          expected: 'a string of at most 249 characters',
        }),
      ).annotate({
        description:
          "The durable single partition topic that acts as the durable log for the data. This topic must be compacted to avoid losing data due to retention policy. Please note that changing this configuration in an existing Schema Registry / Karapace setup leads to previous schemas being inaccessible, data encoded with them potentially unreadable and schema ID sequence put out of order. It's only possible to do the switch while Schema Registry / Karapace is disabled. Defaults to `_schemas`.",
        jsonSchemaExamples: ['_schemas'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['leader_eligibility', 'topic_name'].includes(key)),
  ),
)

export type JsonSchemaSchemaRegistry = Schema.Schema.Type<typeof JsonSchemaSchemaRegistrySchema>

export const DbaasEndpointOpensearchSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 12, {
      expected: 'a string of at least 12 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({ description: 'OpenSearch connection URL' }),
  'index-prefix': Schema.String.check(
    Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({ description: 'OpenSearch index prefix' }),
  'index-days-max': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(10000n),
      )
      .annotate({ description: 'Maximum number of days of logs to keep' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(10n),
        Schema.isLessThanOrEqualToBigInt(120n),
      )
      .annotate({ description: 'OpenSearch request timeout limit' }),
  ),
})

export type DbaasEndpointOpensearch = Schema.Schema.Type<typeof DbaasEndpointOpensearchSchema>

export const ResourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Resource ID' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name' })),
}).annotate({ description: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const DbaasKafkaAclIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
)

export type DbaasKafkaAclId = Schema.Schema.Type<typeof DbaasKafkaAclIdSchema>

export const DbaasKafkaTopicAclEntrySchema = Schema.Struct({
  id: Schema.optionalKey(DbaasKafkaAclIdSchema.annotate({ description: 'Kafka ACL ID' })),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Kafka username or username pattern' }),
  topic: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 249, {
      expected: 'a string of at most 249 characters',
    }),
  ).annotate({ description: 'Kafka topic name or pattern' }),
  permission: Schema.Literals(['admin', 'read', 'readwrite', 'write']).annotate({
    description: 'Kafka permission',
  }),
})

export type DbaasKafkaTopicAclEntry = Schema.Schema.Type<typeof DbaasKafkaTopicAclEntrySchema>

export const InstanceStateSchema = Schema.Literals([
  'expunging',
  'starting',
  'destroying',
  'running',
  'stopping',
  'stopped',
  'migrating',
  'error',
  'destroyed',
])

export type InstanceState = Schema.Schema.Type<typeof InstanceStateSchema>

export const EnumExternalEndpointTypesSchema = Schema.Literals([
  'prometheus',
  'opensearch',
  'rsyslog',
  'datadog',
  'elasticsearch',
])

export type EnumExternalEndpointTypes = Schema.Schema.Type<typeof EnumExternalEndpointTypesSchema>

export const OrganizationUsageSchema = Schema.Struct({
  gpu3: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'GPU3 count' }),
  ),
  gpua30: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'GPUA30 count' }),
  ),
  gpu3080ti: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'GPU3080TI count' }),
  ),
  gpu: Schema.Union([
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
    .annotate({ description: 'Total GPU count (sum of all GPU types)' }),
  gpua5000: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'GPUA5000 count' }),
  ),
  gpurtx6000pro: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'GPURTX6000PRO count' }),
  ),
}).annotate({ description: 'Organization GPU usage' })

export type OrganizationUsage = Schema.Schema.Type<typeof OrganizationUsageSchema>

export const GetConfederatioUsageResponseSchema = Schema.Struct({
  'organizations-usages': Schema.Record(Schema.String, OrganizationUsageSchema),
}).annotate({ description: 'GPU usage for all organizations' })

export type GetConfederatioUsageResponse = Schema.Schema.Type<
  typeof GetConfederatioUsageResponseSchema
>

export const ModelRefSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Associated model name' }),
    ),
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Associated model ID' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'Model reference. Provide either id or name.' })

export type ModelRef = Schema.Schema.Type<typeof ModelRefSchema>

export const DbaasClickhouseUsersSchema = Schema.Struct({
  users: Schema.optionalKey(Schema.Array(DbaasClickhouseUserSchema)),
})

export type DbaasClickhouseUsers = Schema.Schema.Type<typeof DbaasClickhouseUsersSchema>

export const DbaasPgPoolSizeSchema = Schema.Union([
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
    Schema.isGreaterThanOrEqualToBigInt(1n),
    Schema.isLessThanOrEqualToBigInt(10000n),
  )

export type DbaasPgPoolSize = Schema.Schema.Type<typeof DbaasPgPoolSizeSchema>

export const BlockStorageSnapshotRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Block storage snapshot ID' }),
  ),
}).annotate({ description: 'Target block storage snapshot' })

export type BlockStorageSnapshotRef = Schema.Schema.Type<typeof BlockStorageSnapshotRefSchema>

export const SecurityGroupResourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Security Group ID',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Security Group name' }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['private', 'public']).annotate({
      description:
        'Whether this points to a public security group. This is only valid when in the context of\n                   a rule addition which uses a public security group as a source or destination.',
    }),
  ),
}).annotate({ description: 'Security Group' })

export type SecurityGroupResource = Schema.Schema.Type<typeof SecurityGroupResourceSchema>

export const SecurityGroupRuleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Security Group rule description' }),
  ),
  'start-port': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(65535n),
      )
      .annotate({ description: 'Start port of the range' }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6']).annotate({
      description: 'Network protocol',
    }),
  ),
  icmp: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(-1n),
            Schema.isLessThanOrEqualToBigInt(254n),
          ),
      ),
      type: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(-1n),
            Schema.isLessThanOrEqualToBigInt(254n),
          ),
      ),
    }).annotate({ description: 'ICMP details' }),
  ),
  'end-port': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(65535n),
      )
      .annotate({ description: 'End port of the range' }),
  ),
  'security-group': Schema.optionalKey(
    SecurityGroupResourceSchema.annotate({ description: 'Security Group allowed' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Security Group rule ID',
      readOnly: true,
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'CIDR-formatted network allowed' }),
  ),
  'flow-direction': Schema.optionalKey(
    Schema.Literals(['ingress', 'egress']).annotate({
      description: 'Network flow direction to match',
    }),
  ),
}).annotate({ description: 'Security Group rule' })

export type SecurityGroupRule = Schema.Schema.Type<typeof SecurityGroupRuleSchema>

export const GenerateDataKeyRequestSchema = Schema.Struct({
  'key-spec': Schema.optionalKey(Schema.Literal('AES-256')),
  'bytes-count': Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  'encryption-context': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
    }),
  ),
})

export type GenerateDataKeyRequest = Schema.Schema.Type<typeof GenerateDataKeyRequestSchema>

export const RecomputeBundleResponseSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Status message describing the result' }),
}).annotate({ description: 'Response from bundle recompute operation' })

export type RecomputeBundleResponse = Schema.Schema.Type<typeof RecomputeBundleResponseSchema>

export const DbaasEndpointPrometheusPayloadSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      'basic-auth-password': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({ description: 'Prometheus basic authentication password' }),
      ),
      'basic-auth-username': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9\-@_]{5,32}$/),
          Schema.makeFilter((input) => [...input].length >= 5, {
            expected: 'a string of at least 5 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ).annotate({ description: 'Prometheus basic authentication username' }),
      ),
    }),
  ),
})

export type DbaasEndpointPrometheusPayload = Schema.Schema.Type<
  typeof DbaasEndpointPrometheusPayloadSchema
>

export const SksNodepoolLabelsSchema = Schema.Record(Schema.String, Schema.String)

export type SksNodepoolLabels = Schema.Schema.Type<typeof SksNodepoolLabelsSchema>

export const AntiAffinityGroupRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Anti-affinity group ID' }),
  ),
}).annotate({ description: 'Anti-affinity group reference' })

export type AntiAffinityGroupRef = Schema.Schema.Type<typeof AntiAffinityGroupRefSchema>

export const CreateAiApiKeyResponseSchema = Schema.Struct({
  'updated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp', readOnly: true }),
  name: Schema.String.annotate({ description: 'Human-readable name for the AI API key' }),
  value: Schema.String.annotate({ description: 'Plaintext AI API key value' }),
  scope: Schema.String.annotate({
    description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'AI API key ID',
    readOnly: true,
  }),
  'org-uuid': Schema.String.check(Schema.isUUID()).annotate({
    description: 'Organization UUID that owns this key',
    readOnly: true,
  }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', readOnly: true }),
}).annotate({ description: 'Create AI API key response' })

export type CreateAiApiKeyResponse = Schema.Schema.Type<typeof CreateAiApiKeyResponseSchema>

export const SksAuditBearerTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2000, {
    expected: 'a string of at most 2000 characters',
  }),
)

export type SksAuditBearerToken = Schema.Schema.Type<typeof SksAuditBearerTokenSchema>

export const DbaasEndpointOpensearchOptionalFieldsSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 12, {
        expected: 'a string of at least 12 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({ description: 'OpenSearch connection URL' }),
  ),
  'index-prefix': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'OpenSearch index prefix' }),
  ),
  'index-days-max': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(10000n),
      )
      .annotate({ description: 'Maximum number of days of logs to keep' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(10n),
        Schema.isLessThanOrEqualToBigInt(120n),
      )
      .annotate({ description: 'OpenSearch request timeout limit' }),
  ),
})

export type DbaasEndpointOpensearchOptionalFields = Schema.Schema.Type<
  typeof DbaasEndpointOpensearchOptionalFieldsSchema
>

export const DbaasEndpointOpensearchOutputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'External integration endpoint name' }),
  ),
  type: Schema.optionalKey(
    EnumExternalEndpointTypesSchema.annotate({ description: 'External integration endpoint type' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'External integration endpoint id',
    }),
  ),
  settings: Schema.optionalKey(
    DbaasEndpointOpensearchOptionalFieldsSchema.annotate({
      description: 'External integration OpenSearch logs configuration',
    }),
  ),
})

export type DbaasEndpointOpensearchOutput = Schema.Schema.Type<
  typeof DbaasEndpointOpensearchOutputSchema
>

export const DbaasEndpointElasticsearchOptionalFieldsSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 12, {
        expected: 'a string of at least 12 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({ description: 'Elasticsearch connection URL' }),
  ),
  'index-prefix': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Elasticsearch index prefix' }),
  ),
  'index-days-max': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(10000n),
      )
      .annotate({ description: 'Maximum number of days of logs to keep' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(10n),
        Schema.isLessThanOrEqualToBigInt(120n),
      )
      .annotate({ description: 'Elasticsearch request timeout limit' }),
  ),
})

export type DbaasEndpointElasticsearchOptionalFields = Schema.Schema.Type<
  typeof DbaasEndpointElasticsearchOptionalFieldsSchema
>

export const DbaasEndpointElasticsearchOutputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'External integration endpoint name' }),
  ),
  type: Schema.optionalKey(
    EnumExternalEndpointTypesSchema.annotate({ description: 'External integration endpoint type' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'External integration endpoint id',
    }),
  ),
  settings: Schema.optionalKey(
    DbaasEndpointElasticsearchOptionalFieldsSchema.annotate({
      description: 'External integration ElasticSearch logs configuration',
    }),
  ),
})

export type DbaasEndpointElasticsearchOutput = Schema.Schema.Type<
  typeof DbaasEndpointElasticsearchOutputSchema
>

export const InferenceEngineParameterEntrySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Parameter description' })),
  'allowed-values': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Allowed values' }),
  ),
  default: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default value if nothing is specified' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Parameter name' })),
  section: Schema.optionalKey(Schema.String.annotate({ description: 'Section' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Parameter type' })),
  flags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Flag name' })),
}).annotate({ description: 'inference-engine parameter definition' })

export type InferenceEngineParameterEntry = Schema.Schema.Type<
  typeof InferenceEngineParameterEntrySchema
>

export const GetInferenceEngineHelpResponseSchema = Schema.Struct({
  parameters: Schema.Array(InferenceEngineParameterEntrySchema),
}).annotate({ description: 'List of allowed inference-engine parameters' })

export type GetInferenceEngineHelpResponse = Schema.Schema.Type<
  typeof GetInferenceEngineHelpResponseSchema
>

export const LabelsSchema = Schema.Record(Schema.String, Schema.String)

export type Labels = Schema.Schema.Type<typeof LabelsSchema>

export const SubnetSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({ description: 'Subnet description' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Subnet name' }),
  ),
  'ipv4-block': Schema.optionalKey(Schema.String.annotate({ description: 'Subnet ipv4 CIDR' })),
  addressfamily: Schema.optionalKey(
    Schema.Literals(['inet4', 'dual']).annotate({ description: 'Subnet address family' }),
  ),
  'address-space': Schema.optionalKey(
    Schema.Literal('private').annotate({ description: 'Subnet address space' }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance uuid' }),
        ),
        ipv4: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ).annotate({ description: 'Instance Ipv4 address' }),
        ),
      }).annotate({ description: 'Subnet attachements' }),
    ).annotate({ description: 'Instances attached to the subnet' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Subnet ID' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Subnet creation date' }),
  ),
}).annotate({ description: 'Subnet' })

export type Subnet = Schema.Schema.Type<typeof SubnetSchema>

export const ImpactValueWithUnitSchema = Schema.Struct({
  unit: Schema.String,
  value: Schema.Number,
})

export type ImpactValueWithUnit = Schema.Schema.Type<typeof ImpactValueWithUnitSchema>

type ImpactResourceTreeNodeType = {
  impact: { [key: string]: Schema.Schema.Type<typeof ImpactValueWithUnitSchema> }
  usage: Schema.Schema.Type<typeof ImpactValueWithUnitSchema>
  resources: { [key: string]: ImpactResourceTreeNodeType }
}

export const ImpactResourceTreeNodeSchema: Schema.Codec<ImpactResourceTreeNodeType, unknown> =
  Schema.Struct({
    impact: Schema.Record(Schema.String, ImpactValueWithUnitSchema),
    usage: ImpactValueWithUnitSchema,
    resources: Schema.Record(
      Schema.String,
      Schema.suspend(() => ImpactResourceTreeNodeSchema),
    ),
  }).annotate({
    description: 'Hierarchical breakdown of impact for a given level in the catalog tree',
  })

export type ImpactResourceTreeNode = Schema.Schema.Type<typeof ImpactResourceTreeNodeSchema>

export const ZoneImpactSchema = Schema.Struct({
  impact: Schema.Record(Schema.String, ImpactValueWithUnitSchema),
  resources: Schema.Record(Schema.String, ImpactResourceTreeNodeSchema),
}).annotate({ description: 'Hierarchical breakdown of impact in a given zone' })

export type ZoneImpact = Schema.Schema.Type<typeof ZoneImpactSchema>

export const DbaasUserValkeySecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Valkey username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Valkey password' })),
}).annotate({ description: 'Valkey User secrets' })

export type DbaasUserValkeySecrets = Schema.Schema.Type<typeof DbaasUserValkeySecretsSchema>

export const EnumRsyslogFormatSchema = Schema.Literals(['custom', 'rfc3164', 'rfc5424'])

export type EnumRsyslogFormat = Schema.Schema.Type<typeof EnumRsyslogFormatSchema>

export const DbaasEndpointRsyslogInputUpdateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      format: Schema.optionalKey(
        EnumRsyslogFormatSchema.annotate({ description: 'Message format' }),
      ),
      key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded client key' }),
      ),
      logline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[ -~\t]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 512, {
            expected: 'a string of at most 512 characters',
          }),
        ).annotate({ description: 'Custom syslog message format' }),
      ),
      server: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 4, {
            expected: 'a string of at least 4 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Rsyslog server IP address or hostname' }),
      ),
      ca: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded CA certificate' }),
      ),
      cert: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded client certificate' }),
      ),
      tls: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Require TLS' })),
      port: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Rsyslog server port' }),
      ),
      sd: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ description: 'Structured data block for log message' }),
      ),
      'max-message-size': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(2048n),
            Schema.isLessThanOrEqualToBigInt(2147483647n),
          )
          .annotate({ description: 'Rsyslog max message size' }),
      ),
    }),
  ),
})

export type DbaasEndpointRsyslogInputUpdate = Schema.Schema.Type<
  typeof DbaasEndpointRsyslogInputUpdateSchema
>

export const DbaasUserClickhouseSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'ClickHouse username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'ClickHouse password' })),
}).annotate({ description: 'ClickHouse User secrets' })

export type DbaasUserClickhouseSecrets = Schema.Schema.Type<typeof DbaasUserClickhouseSecretsSchema>

export const JsonSchemaGrafanaSchema = Schema.Struct({
  allow_embedding: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  cookie_samesite: Schema.optionalKey(
    Schema.Literals(['lax', 'strict', 'none']).annotate({ jsonSchemaExamples: ['lax'] }),
  ),
  dashboard_previews_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This feature is new in Grafana 9 and is quite resource intensive. It may cause low-end plans to work more slowly while the dashboard previews are rendering.',
      jsonSchemaExamples: [false],
    }),
  ),
  metrics_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  auth_azuread: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        allow_sign_up: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        allowed_domains: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['mycompany.com'] }),
          ).check(Schema.isMaxLength(50)),
        ),
        allowed_groups: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['c0ffee15-c01d-0000-1111-012345abcdef'] }),
          ).check(Schema.isMaxLength(50)),
        ),
        auth_url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({
          jsonSchemaExamples: [
            'https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/authorize',
          ],
        }),
        client_id: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['b1ba0bf54a4c2c0a1c29'] }),
        client_secret: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
        token_url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({
          jsonSchemaExamples: [
            'https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/token',
          ],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'allow_sign_up',
            'allowed_domains',
            'allowed_groups',
            'auth_url',
            'client_id',
            'client_secret',
            'token_url',
          ].includes(key),
        ),
      ),
    ),
  ),
  alerting_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  wal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Setting to enable/disable Write-Ahead Logging. The default value is false (disabled).',
      jsonSchemaExamples: [false],
    }),
  ),
  unified_alerting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  ),
  auth_github: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        allow_sign_up: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        allowed_organizations: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9-]+$/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['aiven'] }),
          ).check(Schema.isMaxLength(50)),
        ),
        auto_login: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        client_id: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['b1ba0bf54a4c2c0a1c29'] }),
        client_secret: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
        skip_org_role_sync: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        ),
        team_ids: Schema.optionalKey(
          Schema.Array(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(9223372036854776000),
            ).annotate({ jsonSchemaExamples: [150] }),
          ).check(Schema.isMaxLength(50)),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'allow_sign_up',
            'allowed_organizations',
            'auto_login',
            'client_id',
            'client_secret',
            'skip_org_role_sync',
            'team_ids',
          ].includes(key),
        ),
      ),
    ),
  ),
  user_auto_assign_org: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  dataproxy_send_user_header: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  google_analytics_ua_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(G|UA|YT|MO)-[a-zA-Z0-9-]+$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['UA-123456-4'] }),
  ),
  dashboards_versions_to_keep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ jsonSchemaExamples: [20] }),
  ),
  editors_can_admin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  smtp_server: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        from_address: Schema.String.check(
          Schema.isPattern(
            /^[A-Za-z0-9_\-\.+'&]+@(([\da-zA-Z])([_\w-]{0,62})\.){0,127}(([\da-zA-Z])[_\w-]{0,61})?([\da-zA-Z]\.((xn\-\-[a-zA-Z\d]+)|([a-zA-Z\d]{2,})))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 319, {
            expected: 'a string of at most 319 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['yourgrafanauser@yourdomain.example.com'] }),
        from_name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[^\x00-\x1F]+$/),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['Company Grafana'] }),
        ),
        host: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['smtp.example.com'] }),
        password: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[^\x00-\x1F]+$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['ein0eemeev5eeth3Ahfu'] }),
        ),
        port: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ).annotate({ jsonSchemaExamples: [25] }),
        skip_verify: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['false'] })),
        starttls_policy: Schema.optionalKey(
          Schema.Literals(['OpportunisticStartTLS', 'MandatoryStartTLS', 'NoStartTLS']).annotate({
            jsonSchemaExamples: ['NoStartTLS'],
          }),
        ),
        username: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[^\x00-\x1F]+$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['smtpuser'] }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'from_address',
            'from_name',
            'host',
            'password',
            'port',
            'skip_verify',
            'starttls_policy',
            'username',
          ].includes(key),
        ),
      ),
    ),
  ),
  auth_gitlab: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        allow_sign_up: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        allowed_groups: Schema.Array(
          Schema.String.check(
            Schema.isPattern(/^[a-z0-9-_\/]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['aiven/developers'] }),
        ).check(Schema.isMaxLength(50)),
        api_url: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['https://gitlab.com/api/v4'] }),
        ),
        auth_url: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['https://gitlab.com/oauth/authorize'] }),
        ),
        client_id: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['b1ba0bf54a4c2c0a1c29'] }),
        client_secret: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
        token_url: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['https://gitlab.com/oauth/token'] }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'allow_sign_up',
            'allowed_groups',
            'api_url',
            'auth_url',
            'client_id',
            'client_secret',
            'token_url',
          ].includes(key),
        ),
      ),
    ),
  ),
  alerting_nodata_or_nullvalues: Schema.optionalKey(
    Schema.Literals(['alerting', 'no_data', 'keep_state', 'ok']).annotate({
      jsonSchemaExamples: ['ok'],
    }),
  ),
  auth_basic_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  date_formats: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        default_timezone: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^([a-zA-Z_]+\/){1,2}[a-zA-Z_-]+$|^(Etc\/)?([Uu][Tt][Cc]|[Gg][Mm][Tt])([+-](\d){1,2})?$|^([Ff][Aa][Cc][Tt][Oo][Rr][Yy])$|^([Bb][Rr][Oo][Ww][Ss][Ee][Rr])$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Europe/Helsinki'] }),
        ),
        full_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['YYYY MM DD'] }),
        ),
        interval_day: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['MM/DD'] }),
        ),
        interval_hour: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['MM/DD HH:mm'] }),
        ),
        interval_minute: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['HH:mm'] }),
        ),
        interval_month: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['YYYY-MM'] }),
        ),
        interval_second: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['HH:mm:ss'] }),
        ),
        interval_year: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['YYYY'] }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'default_timezone',
            'full_date',
            'interval_day',
            'interval_hour',
            'interval_minute',
            'interval_month',
            'interval_second',
            'interval_year',
          ].includes(key),
        ),
      ),
    ),
  ),
  service_log: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Store logs for the service so that they are available in the HTTP API and console.',
      jsonSchemaExamples: [true],
    }),
  ),
  disable_gravatar: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  user_auto_assign_org_role: Schema.optionalKey(
    Schema.Literals(['Viewer', 'Admin', 'Editor']).annotate({ jsonSchemaExamples: ['Viewer'] }),
  ),
  dataproxy_timeout: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(15),
      Schema.isLessThanOrEqualTo(90),
    ).annotate({ jsonSchemaExamples: [30] }),
  ),
  viewers_can_edit: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  dashboards_min_refresh_interval: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+(ms|s|m|h|d)$/),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({
      description:
        'Signed sequence of decimal numbers, followed by a unit suffix (ms, s, m, h, d), e.g. 30s, 1h',
      jsonSchemaExamples: ['5s'],
    }),
  ),
  auth_google: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        allow_sign_up: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        allowed_domains: Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['example.com'] }),
        ).check(Schema.isMaxLength(64)),
        client_id: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['b1ba0bf54a4c2c0a1c29'] }),
        client_secret: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['allow_sign_up', 'allowed_domains', 'client_id', 'client_secret'].includes(key),
        ),
      ),
    ),
  ),
  oauth_allow_insecure_email_lookup: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  alerting_max_annotations_to_keep: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000000),
    ).annotate({ jsonSchemaExamples: [0] }),
  ),
  auth_generic_oauth: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        scopes: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[\S]+$/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['email'] }),
          ).check(Schema.isMaxLength(50)),
        ),
        allowed_domains: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['mycompany.com'] }),
          ).check(Schema.isMaxLength(50)),
        ),
        allowed_organizations: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[\S]+$/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['myorg'] }),
          ).check(Schema.isMaxLength(50)),
        ),
        token_url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['https://yourprovider.com/oauth/token'] }),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_\- ]+$/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['My authentication'] }),
        ),
        auth_url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['https://yourprovider.com/oauth/authorize'] }),
        api_url: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['https://yourprovider.com/api'] }),
        auto_login: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        client_id: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['b1ba0bf54a4c2c0a1c29'] }),
        client_secret: Schema.String.check(
          Schema.isPattern(/^[ -~]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
        allow_sign_up: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'scopes',
            'allowed_domains',
            'allowed_organizations',
            'token_url',
            'name',
            'auth_url',
            'api_url',
            'auto_login',
            'client_id',
            'client_secret',
            'allow_sign_up',
          ].includes(key),
        ),
      ),
    ),
  ),
  custom_domain: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Serve the web frontend using a custom CNAME pointing to the Aiven DNS name',
      jsonSchemaExamples: ['grafana.example.org'],
    }),
  ),
  alerting_error_or_timeout: Schema.optionalKey(
    Schema.Literals(['alerting', 'keep_state']).annotate({ jsonSchemaExamples: ['alerting'] }),
  ),
})

export type JsonSchemaGrafana = Schema.Schema.Type<typeof JsonSchemaGrafanaSchema>

export const DbaasUserKafkaConnectSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Kafka Connect username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Kafka Connect password' })),
}).annotate({ description: 'Kafka Connect secrets' })

export type DbaasUserKafkaConnectSecrets = Schema.Schema.Type<
  typeof DbaasUserKafkaConnectSecretsSchema
>

export const DeleteModelConflictResponseSchema = Schema.Struct({
  deployments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Deployments using models' }),
  ),
}).annotate({ description: 'Model is in use: deletion forbidden' })

export type DeleteModelConflictResponse = Schema.Schema.Type<
  typeof DeleteModelConflictResponseSchema
>

export const DbaasBackupConfigSchema = Schema.Struct({
  'max-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({
        description: 'Maximum number of backups to keep. Zero when no backups are created.',
        readOnly: true,
      }),
  ),
  interval: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({
        description:
          'The interval, in hours, at which backups are generated.\n                                            For some services, like PostgreSQL, this is the interval\n                                            at which full snapshots are taken and continuous incremental\n                                            backup stream is maintained in addition to that.',
        readOnly: true,
      }),
  ),
  'recovery-mode': Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Mechanism how backups can be restored. 'regular'\n                                            means a backup is restored as is so that the system\n                                            is restored to the state it was when the backup was generated.\n                                            'pitr' means point-in-time-recovery, which allows restoring the system to any state since the first available full snapshot.",
      readOnly: true,
    }),
  ),
  'frequent-interval-minutes': Schema.optionalKey(
    Schema.Union([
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
      .annotate({
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
  ),
  'frequent-oldest-age-minutes': Schema.optionalKey(
    Schema.Union([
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
      .annotate({
        description:
          'Maximum age of the oldest frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
  ),
  'infrequent-interval-minutes': Schema.optionalKey(
    Schema.Union([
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
      .annotate({
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
  ),
  'infrequent-oldest-age-minutes': Schema.optionalKey(
    Schema.Union([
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
      .annotate({
        description:
          'Maximum age of the oldest infrequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
  ),
}).annotate({ description: 'DBaaS plan backup config' })

export type DbaasBackupConfig = Schema.Schema.Type<typeof DbaasBackupConfigSchema>

export const DbaasPlanSchema = Schema.Struct({
  'node-count': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'DBaaS plan node count', readOnly: true }),
  ),
  'backup-config': Schema.optionalKey(
    DbaasBackupConfigSchema.annotate({ description: 'DBaaS plan backup config', readOnly: true }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'DBaaS plan CPU count per node', readOnly: true }),
  ),
  family: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instance family subset which the service can use' }),
  ),
  'disk-space': Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({ description: 'DBaaS plan disk space', readOnly: true }),
  ),
  authorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Requires authorization or publicly available',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'DBaaS plan name', readOnly: true }),
  ),
  'max-memory-percent': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'DBaaS plan max memory allocated percentage', readOnly: true }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Zones where the plan is available' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'DBaaS plan memory count per node', readOnly: true }),
  ),
}).annotate({ description: 'DBaaS plan' })

export type DbaasPlan = Schema.Schema.Type<typeof DbaasPlanSchema>

export const DbaasServiceTypeSchema = Schema.Struct({
  name: Schema.optionalKey(
    DbaasServiceTypeNameSchema.annotate({ description: 'DbaaS service name', readOnly: true }),
  ),
  'available-versions': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'DbaaS service available versions',
      readOnly: true,
    }),
  ),
  'default-version': Schema.optionalKey(
    Schema.String.annotate({ description: 'DbaaS service default version', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'DbaaS service description', readOnly: true }),
  ),
  plans: Schema.optionalKey(
    Schema.Array(DbaasPlanSchema).annotate({ description: 'DbaaS service plans', readOnly: true }),
  ),
}).annotate({ description: 'DBaaS service' })

export type DbaasServiceType = Schema.Schema.Type<typeof DbaasServiceTypeSchema>

export const JsonSchemaKafkaConnectSchema = Schema.StructWithRest(
  Schema.Struct({
    producer_buffer_memory: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(5242880),
        Schema.isLessThanOrEqualTo(134217728),
      ).annotate({
        description:
          'The total bytes of memory the producer can use to buffer records waiting to be sent to the broker (defaults to 33554432).',
        jsonSchemaExamples: [8388608],
      }),
    ),
    consumer_max_poll_interval_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description:
          'The maximum delay in milliseconds between invocations of poll() when using consumer group management (defaults to 300000).',
        jsonSchemaExamples: [300000],
      }),
    ),
    producer_compression_type: Schema.optionalKey(
      Schema.Literals(['gzip', 'snappy', 'lz4', 'zstd', 'none']).annotate({
        description:
          "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
      }),
    ),
    connector_client_config_override_policy: Schema.optionalKey(
      Schema.Literals(['None', 'All']).annotate({
        description:
          'Defines what client configurations can be overridden by the connector. Default is None',
      }),
    ),
    offset_flush_interval_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100000000),
      ).annotate({
        description:
          'The interval at which to try committing offsets for tasks (defaults to 60000).',
        jsonSchemaExamples: [60000],
      }),
    ),
    scheduled_rebalance_max_delay_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(600000),
      ).annotate({
        description:
          'The maximum delay that is scheduled in order to wait for the return of one or more departed workers before rebalancing and reassigning their connectors and tasks to the group. During this period the connectors and tasks of the departed workers remain unassigned. Defaults to 5 minutes.',
        jsonSchemaExamples: [300000],
      }),
    ),
    consumer_fetch_max_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(104857600),
      ).annotate({
        description:
          'Records are fetched in batches by the consumer, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that the consumer can make progress. As such, this is not a absolute maximum.',
        jsonSchemaExamples: [52428800],
      }),
    ),
    consumer_max_partition_fetch_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(104857600),
      ).annotate({
        description:
          'Records are fetched in batches by the consumer.If the first record batch in the first non-empty partition of the fetch is larger than this limit, the batch will still be returned to ensure that the consumer can make progress. ',
        jsonSchemaExamples: [1048576],
      }),
    ),
    offset_flush_timeout_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description:
          'Maximum number of milliseconds to wait for records to flush and partition offset data to be committed to offset storage before cancelling the process and restoring the offset data to be committed in a future attempt (defaults to 5000).',
        jsonSchemaExamples: [5000],
      }),
    ),
    consumer_auto_offset_reset: Schema.optionalKey(
      Schema.Literals(['earliest', 'latest']).annotate({
        description:
          'What to do when there is no initial offset in Kafka or if the current offset does not exist any more on the server. Default is earliest',
      }),
    ),
    producer_max_request_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(131072),
        Schema.isLessThanOrEqualTo(67108864),
      ).annotate({
        description:
          'This setting will limit the number of record batches the producer will send in a single request to avoid sending huge requests.',
        jsonSchemaExamples: [1048576],
      }),
    ),
    producer_batch_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(5242880),
      ).annotate({
        description:
          "This setting gives the upper bound of the batch size to be sent. If there are fewer than this many bytes accumulated for this partition, the producer will 'linger' for the linger.ms time waiting for more records to show up. A batch size of zero will disable batching entirely (defaults to 16384).",
        jsonSchemaExamples: [1024],
      }),
    ),
    session_timeout_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description:
          'The timeout in milliseconds used to detect failures when using Kafka’s group management facilities (defaults to 10000).',
        jsonSchemaExamples: [10000],
      }),
    ),
    producer_linger_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(5000),
      ).annotate({
        description:
          "This setting gives the upper bound on the delay for batching: once there is batch.size worth of records for a partition it will be sent immediately regardless of this setting, however if there are fewer than this many bytes accumulated for this partition the producer will 'linger' for the specified time waiting for more records to show up. Defaults to 0.",
        jsonSchemaExamples: [100],
      }),
    ),
    consumer_isolation_level: Schema.optionalKey(
      Schema.Literals(['read_uncommitted', 'read_committed']).annotate({
        description:
          'Transaction read isolation level. read_uncommitted is the default, but read_committed can be used if consume-exactly-once behavior is desired.',
      }),
    ),
    consumer_max_poll_records: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(10000),
      ).annotate({
        description:
          'The maximum number of records returned in a single call to poll() (defaults to 500).',
        jsonSchemaExamples: [500],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'producer_buffer_memory',
        'consumer_max_poll_interval_ms',
        'producer_compression_type',
        'connector_client_config_override_policy',
        'offset_flush_interval_ms',
        'scheduled_rebalance_max_delay_ms',
        'consumer_fetch_max_bytes',
        'consumer_max_partition_fetch_bytes',
        'offset_flush_timeout_ms',
        'consumer_auto_offset_reset',
        'producer_max_request_size',
        'producer_batch_size',
        'session_timeout_ms',
        'producer_linger_ms',
        'consumer_isolation_level',
        'consumer_max_poll_records',
      ].includes(key),
    ),
  ),
)

export type JsonSchemaKafkaConnect = Schema.Schema.Type<typeof JsonSchemaKafkaConnectSchema>

export const ListAiApiKeysResponseEntrySchema = Schema.Struct({
  'updated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp', readOnly: true }),
  name: Schema.String.annotate({ description: 'Human-readable name for the AI API key' }),
  scope: Schema.String.annotate({
    description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'AI API key ID',
    readOnly: true,
  }),
  'org-uuid': Schema.String.check(Schema.isUUID()).annotate({
    description: 'Organization UUID that owns this key',
    readOnly: true,
  }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', readOnly: true }),
}).annotate({ description: 'AI API key list entry' })

export type ListAiApiKeysResponseEntry = Schema.Schema.Type<typeof ListAiApiKeysResponseEntrySchema>

export const PrivateNetworkLeaseSchema = Schema.Struct({
  ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'Private Network IP address', readOnly: true }),
  ),
  'instance-id': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Attached instance ID',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Private Network leased IP address' })

export type PrivateNetworkLease = Schema.Schema.Type<typeof PrivateNetworkLeaseSchema>

export const PrivateNetworkOptionsSchema = Schema.Struct({
  routers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
    ).annotate({ description: 'Routers' }),
  ),
  'dns-servers': Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
    ).annotate({ description: 'DNS Servers' }),
  ),
  'ntp-servers': Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
    ).annotate({ description: 'NTP Servers' }),
  ),
  'domain-search': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Domain search list, limited to 255 octets',
    }),
  ),
}).annotate({ description: 'Private Network DHCP Options' })

export type PrivateNetworkOptions = Schema.Schema.Type<typeof PrivateNetworkOptionsSchema>

export const PrivateNetworkSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Private Network description' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Private Network name' }),
  ),
  'start-ip': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'Private Network start IP address' }),
  ),
  leases: Schema.optionalKey(
    Schema.Array(PrivateNetworkLeaseSchema).annotate({
      description: 'Private Network leased IP addresses',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Private Network ID',
      readOnly: true,
    }),
  ),
  vni: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'Private Network VXLAN ID' }),
  ),
  netmask: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'Private Network netmask' }),
  ),
  options: Schema.optionalKey(
    PrivateNetworkOptionsSchema.annotate({ description: 'DHCP options' }),
  ),
  'end-ip': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'Private Network end IP address' }),
  ),
}).annotate({ description: 'Private Network' })

export type PrivateNetwork = Schema.Schema.Type<typeof PrivateNetworkSchema>

export const DbaasClickhouseUserPrivilegeSchema = Schema.Struct({
  'access-type': Schema.optionalKey(Schema.String),
  column: Schema.optionalKey(Schema.String),
  database: Schema.optionalKey(Schema.String),
  'grant-option': Schema.optionalKey(Schema.Boolean),
  'partial-revoke': Schema.optionalKey(Schema.Boolean),
  table: Schema.optionalKey(Schema.String),
})

export type DbaasClickhouseUserPrivilege = Schema.Schema.Type<
  typeof DbaasClickhouseUserPrivilegeSchema
>

export const DbaasEndpointRsyslogSchema = Schema.Struct({
  server: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 4, {
      expected: 'a string of at least 4 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Rsyslog server IP address or hostname' }),
  port: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(65535n),
    )
    .annotate({ description: 'Rsyslog server port' }),
  tls: Schema.Boolean.annotate({ description: 'Require TLS' }),
  format: EnumRsyslogFormatSchema.annotate({ description: 'Message format' }),
  logline: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[ -~\t]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({ description: 'Custom syslog message format' }),
  ),
  sd: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Structured data block for log message' }),
  ),
  'max-message-size': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(2048n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      )
      .annotate({ description: 'Rsyslog max message size' }),
  ),
})

export type DbaasEndpointRsyslog = Schema.Schema.Type<typeof DbaasEndpointRsyslogSchema>

export const JsonSchemaPgauditSchema = Schema.Struct({
  role: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Specifies the master role to use for object audit logging.' }),
  ),
  log_parameter: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Specifies that audit logging should include the parameters that were passed with the statement.',
  }),
  log_rows: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  log_level: Schema.Literals([
    'debug1',
    'debug2',
    'debug3',
    'debug4',
    'debug5',
    'info',
    'notice',
    'warning',
    'log',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('log')))
    .annotate({ description: 'Specifies the log level that will be used for log entries.' }),
  log_relation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Specifies whether session audit logging should create a separate log entry\nfor each relation (TABLE, VIEW, etc.) referenced in a SELECT or DML statement.',
  }),
  log_statement_once: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Specifies whether logging will include the statement text and parameters with\nthe first log entry for a statement/substatement combination or with every entry.',
  }),
  log_max_string_length: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-1),
    Schema.isLessThanOrEqualTo(102400),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
    .annotate({
      description:
        'Crop parameters representation and whole statements if they exceed this threshold.\nA (default) value of -1 disable the truncation.',
    }),
  log_catalog: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Specifies that session logging should be enabled in the case where all relations\nin a statement are in pg_catalog.',
  }),
  log_nested_statements: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'This GUC allows to turn off logging nested statements, that is, statements that are\nexecuted as part of another ExecutorRun.',
  }),
  log_statement: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Specifies whether logging will include the statement text and parameters (if enabled).',
  }),
  log_client: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Specifies whether log messages will be visible to a client process such as psql.',
  }),
  feature_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enable pgaudit extension. When enabled, pgaudit extension will be automatically installed.Otherwise, extension will be uninstalled but auditing configurations will be preserved.',
  }),
  log: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['all', 'ddl', 'function', 'misc', 'misc_set', 'read', 'role', 'write']),
    ).annotate({
      description: 'Specifies which classes of statements will be logged by session audit logging.',
    }),
  ),
  log_parameter_max_size: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Specifies that parameter values longer than this setting (in bytes) should not be logged,\nbut replaced with <long param suppressed>.',
    }),
}).annotate({ description: 'System-wide settings for the pgaudit extension.' })

export type JsonSchemaPgaudit = Schema.Schema.Type<typeof JsonSchemaPgauditSchema>

export const DbaasValkeyUserAccessControlSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use +@<category> to allow and -@<category> to disallow. Separate entries with a single space. Example: +@all -@dangerous.',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Patterns use standard glob syntax and must be separated by a single space. Example: ~* &events.',
    }),
  ),
  commands: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use +<command> to allow and -<command> to disallow. You can also use @<category>. Separate entries with a single space. Example: +@all -flushall.',
    }),
  ),
  keys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Patterns use standard glob syntax and must be separated by a single space. Example: cache:* session:*.',
    }),
  ),
})

export type DbaasValkeyUserAccessControl = Schema.Schema.Type<
  typeof DbaasValkeyUserAccessControlSchema
>

export const ListSubnetEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Subnet ID' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Subnet name' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({ description: 'Subnet description' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Subnet creation date' }),
  ),
  addressfamily: Schema.optionalKey(
    Schema.Literals(['inet4', 'dual']).annotate({ description: 'Subnet address family' }),
  ),
  'address-space': Schema.optionalKey(
    Schema.Literal('private').annotate({ description: 'Subnet address space' }),
  ),
  'ipv4-block': Schema.optionalKey(Schema.String.annotate({ description: 'Subnet ipv4 CIDR' })),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
}).annotate({ description: 'Subnet' })

export type ListSubnetEntry = Schema.Schema.Type<typeof ListSubnetEntrySchema>

export const DbaasServiceLogsSchema = Schema.Struct({
  offset: Schema.optionalKey(Schema.String),
  'first-log-offset': Schema.optionalKey(Schema.String),
  logs: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        unit: Schema.optionalKey(Schema.String),
        time: Schema.optionalKey(Schema.String),
        message: Schema.optionalKey(Schema.String),
        node: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type DbaasServiceLogs = Schema.Schema.Type<typeof DbaasServiceLogsSchema>

export const SetOrgConsumptionQuotaRequestSchema = Schema.Struct({
  'quota-uom-per-minute': Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Pass null to remove the limit. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
    }),
  ),
}).annotate({ description: 'Request to set per-org Unit Of Measurement (UOM) consumption quota' })

export type SetOrgConsumptionQuotaRequest = Schema.Schema.Type<
  typeof SetOrgConsumptionQuotaRequestSchema
>

export const VpcSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ description: 'VPC ID' })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'VPC name' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({ description: 'VPC description' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'VPC creation date' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
}).annotate({ description: 'VPC' })

export type Vpc = Schema.Schema.Type<typeof VpcSchema>

export const JsonSchemaThanosSchema = Schema.Struct({
  compactor: Schema.optionalKey(
    Schema.Struct({
      'retention.days': Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'Retention time for data in days for each resolution (5m, 1h, raw)',
        }),
      ),
    }).annotate({ description: 'Configuration options for Thanos Compactor.' }),
  ),
  query: Schema.Struct({
    'query.default-evaluation-interval': Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('1m')))
      .annotate({ description: 'Set the default evaluation interval for subqueries.' }),
    'query.lookback-delta': Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('5m')))
      .annotate({
        description:
          'The maximum lookback duration for retrieving metrics during expression evaluations in PromQL. PromQL always evaluates the query for a certain timestamp, and it looks back for the given amount of time to get the latest sample. If it exceeds the maximum lookback delta, it assumes the series is stale and returns none (a gap). The lookback delta should be set to at least 2 times the slowest scrape interval. If unset, it will use the promql default of 5m.',
      }),
    'query.metadata.default-time-range': Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('0s')))
      .annotate({
        description:
          'The default metadata time range duration for retrieving labels through Labels and Series API when the range parameters are not specified. The zero value means the range covers the time since the beginning.',
      }),
    'query.timeout': Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('2m')))
      .annotate({ description: 'Maximum time to process a query by the query node.' }),
    'store.limits.request-samples': Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          "The maximum samples allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. NOTE: For efficiency, the limit is internally implemented as 'chunks limit' considering each chunk contains a maximum of 120 samples. The default value is 100 * store.limits.request-series.",
      }),
    'store.limits.request-series': Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'The maximum series allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. The default value is 1000 * cpu_count.',
      }),
  }).annotate({ description: 'Configuration options for Thanos Query.' }),
  'query-frontend': Schema.Struct({
    'query-range.align-range-with-step': Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Whether to align the query range boundaries with the step. If enabled, the query range boundaries will be aligned to the step, providing more accurate results for queries with high-resolution data.',
    }),
  }).annotate({ description: 'Configuration options for Thanos Query Frontend.' }),
})

export type JsonSchemaThanos = Schema.Schema.Type<typeof JsonSchemaThanosSchema>

export const InstancePasswordSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Password', readOnly: true })),
}).annotate({ description: 'Instance password' })

export type InstancePassword = Schema.Schema.Type<typeof InstancePasswordSchema>

export const PublicIpAssignmentSchema = Schema.Literals(['inet4', 'dual', 'none'])

export type PublicIpAssignment = Schema.Schema.Type<typeof PublicIpAssignmentSchema>

export const SecurityGroupRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Security group ID' }),
  ),
}).annotate({ description: 'Security group reference' })

export type SecurityGroupRef = Schema.Schema.Type<typeof SecurityGroupRefSchema>

export const ElasticIpRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Elastic IP ID' }),
  ),
}).annotate({ description: 'Elastic IP reference' })

export type ElasticIpRef = Schema.Schema.Type<typeof ElasticIpRefSchema>

export const InstanceTypeRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance type ID' }),
  ),
}).annotate({ description: 'Instance type reference' })

export type InstanceTypeRef = Schema.Schema.Type<typeof InstanceTypeRefSchema>

export const TemplateRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Template ID' }),
  ),
}).annotate({ description: 'Template reference' })

export type TemplateRef = Schema.Schema.Type<typeof TemplateRefSchema>

export const SshKeyRefSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'SSH key name' }),
  ),
}).annotate({ description: 'SSH key reference' })

export type SshKeyRef = Schema.Schema.Type<typeof SshKeyRefSchema>

export const ManagerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Manager ID' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['sks-nodepool', 'instance-pool']).annotate({ description: 'Manager type' }),
  ),
}).annotate({ description: 'Resource manager' })

export type Manager = Schema.Schema.Type<typeof ManagerSchema>

export const InstanceRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance ID' }),
  ),
}).annotate({ description: 'Target Instance' })

export type InstanceRef = Schema.Schema.Type<typeof InstanceRefSchema>

export const DeployTargetRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Deploy target ID' }),
  ),
}).annotate({ description: 'Deploy target reference' })

export type DeployTargetRef = Schema.Schema.Type<typeof DeployTargetRefSchema>

export const InstancePoolSchema = Schema.Struct({
  'application-consistent-snapshot-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable application consistent snapshots' }),
  ),
  'anti-affinity-groups': Schema.optionalKey(
    Schema.Array(AntiAffinityGroupRefSchema).annotate({
      description: 'Instance Pool Anti-affinity Groups',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Instance Pool description' }),
  ),
  'public-ip-assignment': Schema.optionalKey(
    PublicIpAssignmentSchema.annotate({ description: 'Instance Pool public IP assignment' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Instance Pool Labels' })),
  'security-groups': Schema.optionalKey(
    Schema.Array(SecurityGroupRefSchema).annotate({ description: 'Instance Pool Security Groups' }),
  ),
  'elastic-ips': Schema.optionalKey(
    Schema.Array(ElasticIpRefSchema).annotate({ description: 'Instances Elastic IPs' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Instance Pool name' }),
  ),
  'instance-type': Schema.optionalKey(
    InstanceTypeRefSchema.annotate({ description: 'Instances type' }),
  ),
  'min-available': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Minimum number of running instances' }),
  ),
  'private-networks': Schema.optionalKey(
    Schema.Array(PrivateNetworkRefSchema).annotate({
      description: 'Instance Pool Private Networks',
    }),
  ),
  template: Schema.optionalKey(TemplateRefSchema.annotate({ description: 'Instances template' })),
  state: Schema.optionalKey(
    Schema.Literals([
      'scaling-up',
      'scaling-down',
      'destroying',
      'creating',
      'suspended',
      'running',
      'updating',
    ]).annotate({ description: 'Instance Pool state', readOnly: true }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'Number of instances' }),
  ),
  'ssh-key': Schema.optionalKey(SshKeyRefSchema.annotate({ description: 'Instances SSH key' })),
  'instance-prefix': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description:
        'The instances created by the Instance Pool will be prefixed with this value (default: pool)',
    }),
  ),
  'user-data': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Instances Cloud-init user-data' }),
  ),
  manager: Schema.optionalKey(
    ManagerSchema.annotate({ description: 'Instance Pool manager', readOnly: true }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(InstanceRefSchema).annotate({ description: 'Instances', readOnly: true }),
  ),
  'deploy-target': Schema.optionalKey(
    DeployTargetRefSchema.annotate({ description: 'Instance Pool Deploy Target' }),
  ),
  'ipv6-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable IPv6 for instances' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Instance Pool ID',
      readOnly: true,
    }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(10n),
        Schema.isLessThanOrEqualToBigInt(51200n),
      )
      .annotate({ description: 'Instances disk size in GiB' }),
  ),
  'ssh-keys': Schema.optionalKey(
    Schema.Array(SshKeyRefSchema).annotate({ description: 'Instances SSH keys' }),
  ),
}).annotate({ description: 'Instance Pool' })

export type InstancePool = Schema.Schema.Type<typeof InstancePoolSchema>

export const LoadBalancerServiceHealthcheckSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['tcp', 'http', 'https']).annotate({ description: 'Healthcheck mode' }),
  ),
  interval: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(5n),
        Schema.isLessThanOrEqualToBigInt(300n),
      )
      .annotate({
        description: 'Healthcheck interval (default: 10). Must be greater than or equal to Timeout',
      }),
  ),
  uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: "An endpoint to use for the HTTP healthcheck, e.g. '/status'" }),
  ),
  port: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(65535n),
      )
      .annotate({ description: 'Healthcheck port' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(2n),
        Schema.isLessThanOrEqualToBigInt(60n),
      )
      .annotate({
        description:
          'Healthcheck timeout value (default: 2). Must be lower than or equal to Interval',
      }),
  ),
  retries: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(20n),
      )
      .annotate({ description: 'Number of retries before considering a Service failed' }),
  ),
  'tls-sni': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'SNI domain for HTTPS healthchecks' }),
  ),
}).annotate({ description: 'Load Balancer Service healthcheck' })

export type LoadBalancerServiceHealthcheck = Schema.Schema.Type<
  typeof LoadBalancerServiceHealthcheckSchema
>

export const LoadBalancerServerStatusSchema = Schema.Struct({
  'public-ip': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'Backend server public IP' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['failure', 'success']).annotate({
      description: "Status of the instance's healthcheck",
    }),
  ),
}).annotate({ description: 'Load Balancer Service status' })

export type LoadBalancerServerStatus = Schema.Schema.Type<typeof LoadBalancerServerStatusSchema>

export const LoadBalancerServiceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Load Balancer Service description' }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['tcp', 'udp']).annotate({ description: 'Network traffic protocol' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Load Balancer Service name' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['creating', 'deleting', 'running', 'updating', 'error']).annotate({
      description: 'Load Balancer Service state',
      readOnly: true,
    }),
  ),
  'target-port': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({
        description:
          'Port on which the network traffic will be forwarded to on the receiving instance',
      }),
  ),
  port: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: "Port exposed on the Load Balancer's public IP" }),
  ),
  'instance-pool': Schema.optionalKey(
    InstancePoolSchema.annotate({ description: 'Instance Pool to forward network traffic to' }),
  ),
  strategy: Schema.optionalKey(
    Schema.Literals(['round-robin', 'maglev-hash', 'source-hash']).annotate({
      description: 'Load balancing strategy',
    }),
  ),
  healthcheck: Schema.optionalKey(
    LoadBalancerServiceHealthcheckSchema.annotate({ description: 'Healthcheck configuration' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Load Balancer Service ID',
      readOnly: true,
    }),
  ),
  'healthcheck-status': Schema.optionalKey(
    Schema.Array(LoadBalancerServerStatusSchema).annotate({
      description: 'Healthcheck status per backend server',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Load Balancer Service' })

export type LoadBalancerService = Schema.Schema.Type<typeof LoadBalancerServiceSchema>

export const LoadBalancerSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Load Balancer ID',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Load Balancer description' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Load Balancer name' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['creating', 'migrated', 'deleting', 'running', 'migrating', 'error']).annotate(
      { description: 'Load Balancer state', readOnly: true },
    ),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Load Balancer creation date', readOnly: true }),
  ),
  ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'Load Balancer public IP', readOnly: true }),
  ),
  services: Schema.optionalKey(
    Schema.Array(LoadBalancerServiceSchema).annotate({ description: 'Load Balancer Services' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Load Balancer Labels' })),
}).annotate({ description: 'Load Balancer' })

export type LoadBalancer = Schema.Schema.Type<typeof LoadBalancerSchema>

export const SksClusterDeprecatedResourceSchema = Schema.Struct({
  group: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  resource: Schema.optionalKey(Schema.String),
  subresource: Schema.optionalKey(Schema.String),
  'removed-release': Schema.optionalKey(Schema.String),
})

export type SksClusterDeprecatedResource = Schema.Schema.Type<
  typeof SksClusterDeprecatedResourceSchema
>

export const ModelUsageCountersSchema = Schema.Struct({
  'output-uom': Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Total completion/output Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
  }),
  'input-uom': Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Total prompt/input Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
  }),
  'call-count': Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Number of inference calls in this flush window',
  }),
}).annotate({
  description: 'Accumulated Unit Of Measurement (UOM) counters for one model over a flush window',
})

export type ModelUsageCounters = Schema.Schema.Type<typeof ModelUsageCountersSchema>

export const ApiKeyUsageEntrySchema = Schema.Struct({
  'organization-id': Schema.String.check(Schema.isUUID()).annotate({
    description: 'Organization that owns this API key',
  }),
  models: Schema.Record(Schema.String, ModelUsageCountersSchema).annotate({
    description: 'Map of model-uuid to accumulated counters. Keys are model UUIDs.',
  }),
}).annotate({ description: 'Usage breakdown for one API key, grouped by model' })

export type ApiKeyUsageEntry = Schema.Schema.Type<typeof ApiKeyUsageEntrySchema>

export const EnableKmsKeyRotationRequestSchema = Schema.Struct({
  'rotation-period': Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(90),
    Schema.isLessThanOrEqualTo(2560),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(365)))
    .annotate({ description: 'The number of days between each automatic key rotation.' }),
})

export type EnableKmsKeyRotationRequest = Schema.Schema.Type<
  typeof EnableKmsKeyRotationRequestSchema
>

export const ElasticIpHealthcheckSchema = Schema.Struct({
  'strikes-ok': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(20n),
      )
      .annotate({
        description: 'Number of attempts before considering the target healthy (default: 2)',
      }),
  ),
  'tls-skip-verify': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip TLS verification' }),
  ),
  'tls-sni': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'An optional domain or subdomain to check TLS against' }),
  ),
  'strikes-fail': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(20n),
      )
      .annotate({
        description: 'Number of attempts before considering the target unhealthy (default: 3)',
      }),
  ),
  mode: Schema.Literals(['tcp', 'http', 'https']).annotate({ description: 'Health check mode' }),
  port: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(65535n),
    )
    .annotate({ description: 'Health check port' }),
  uri: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: "An endpoint to use for the health check, for example '/status'" }),
  ),
  interval: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(5n),
        Schema.isLessThanOrEqualToBigInt(300n),
      )
      .annotate({ description: 'Interval between the checks in seconds (default: 10)' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(2n),
        Schema.isLessThanOrEqualToBigInt(60n),
      )
      .annotate({ description: 'Health check timeout value in seconds (default: 2)' }),
  ),
}).annotate({ description: 'Elastic IP address healthcheck' })

export type ElasticIpHealthcheck = Schema.Schema.Type<typeof ElasticIpHealthcheckSchema>

export const ElasticIpSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Elastic IP ID', readOnly: true }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'Elastic IP address', readOnly: true }),
  ),
  addressfamily: Schema.optionalKey(
    Schema.Literals(['inet4', 'inet6']).annotate({
      description: 'Elastic IP address family',
      readOnly: true,
    }),
  ),
  cidr: Schema.optionalKey(
    Schema.String.annotate({ description: 'Elastic IP cidr', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Elastic IP description' }),
  ),
  healthcheck: Schema.optionalKey(
    ElasticIpHealthcheckSchema.annotate({ description: 'Elastic IP healthcheck' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
}).annotate({ description: 'Elastic IP' })

export type ElasticIp = Schema.Schema.Type<typeof ElasticIpSchema>

export const DomainNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 253, {
    expected: 'a string of at most 253 characters',
  }),
)

export type DomainName = Schema.Schema.Type<typeof DomainNameSchema>

export const CreateModelRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Model name' }),
  'huggingface-token': Schema.optionalKey(
    Schema.String.annotate({ description: 'Huggingface Token' }),
  ),
}).annotate({ description: 'AI model' })

export type CreateModelRequest = Schema.Schema.Type<typeof CreateModelRequestSchema>

export const InferenceEngineVersionSchema = Schema.Literals([
  '0.12.0',
  '0.15.1',
  '0.16.0',
  '0.17.0',
  '0.18.0',
  '0.18.1',
  '0.19.0',
  '0.19.1',
  '0.20.0',
  '0.20.1',
  '0.20.2',
  '0.21.0',
  '0.22.0',
  '0.22.1',
  '0.23.0',
  '0.24.0',
  '0.25.0',
  '0.25.1',
  '0.26.0',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('0.26.0')))
  .annotate({ description: 'Inference engine version' })

export type InferenceEngineVersion = Schema.Schema.Type<typeof InferenceEngineVersionSchema>

export const DbaasUserOpensearchSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Opensearch username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Opensearch password' })),
}).annotate({ description: 'Opensearch User secrets' })

export type DbaasUserOpensearchSecrets = Schema.Schema.Type<typeof DbaasUserOpensearchSecretsSchema>

export const AccessKeyResourceSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.Literals(['partner', 'sos']).annotate({ description: 'Resource domain' }),
  ),
  'resource-type': Schema.optionalKey(
    Schema.Literals(['product', 'bucket']).annotate({ description: 'Resource type' }),
  ),
  'resource-name': Schema.optionalKey(Schema.String.annotate({ description: 'Resource name' })),
}).annotate({ description: 'Access key resource' })

export type AccessKeyResource = Schema.Schema.Type<typeof AccessKeyResourceSchema>

export const RevealDeploymentApiKeyResponseSchema = Schema.Struct({
  'api-key': Schema.String.annotate({ description: 'Inference endpoint authentication key' }),
}).annotate({ description: 'AI deployment inference endpoint authentication key' })

export type RevealDeploymentApiKeyResponse = Schema.Schema.Type<
  typeof RevealDeploymentApiKeyResponseSchema
>

export const ReplicateKmsKeyRequestSchema = Schema.Struct({
  zone: Schema.String.annotate({
    description: 'The targeted cloud zone where the KMS key should be replicated.',
  }),
})

export type ReplicateKmsKeyRequest = Schema.Schema.Type<typeof ReplicateKmsKeyRequestSchema>

export const JsonSchemaKafkaSchema = Schema.StructWithRest(
  Schema.Struct({
    sasl_oauthbearer_expected_audience: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[^\r\n]*$/),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The (optional) comma-delimited setting for the broker to use to verify that the JWT was issued for one of the expected audiences.',
      }),
    ),
    group_max_session_timeout_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1800000),
      ).annotate({
        description:
          'The maximum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
        jsonSchemaExamples: [1800000],
      }),
    ),
    log_flush_interval_messages: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description:
          'The number of messages accumulated on a log partition before messages are flushed to disk',
        jsonSchemaExamples: [9223372036854776000],
      }),
    ),
    sasl_oauthbearer_jwks_endpoint_url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({
        description:
          'OIDC JWKS endpoint URL. By setting this the SASL SSL OAuth2/OIDC authentication is enabled. See also other options for SASL OAuth2/OIDC. ',
      }),
    ),
    max_connections_per_ip: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(256),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description:
          'The maximum number of connections allowed from each ip address (defaults to 2147483647).',
      }),
    ),
    sasl_oauthbearer_expected_issuer: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[^\r\n]*$/),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'Optional setting for the broker to use to verify that the JWT was created by the expected issuer.',
      }),
    ),
    log_index_size_max_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(104857600),
      ).annotate({
        description: 'The maximum size in bytes of the offset index',
        jsonSchemaExamples: [10485760],
      }),
    ),
    auto_create_topics_enable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Enable auto creation of topics',
        jsonSchemaExamples: [true],
      }),
    ),
    log_index_interval_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(104857600),
      ).annotate({
        description: 'The interval with which Kafka adds an entry to the offset index',
        jsonSchemaExamples: [4096],
      }),
    ),
    replica_fetch_max_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(104857600),
      ).annotate({
        description:
          'The number of bytes of messages to attempt to fetch for each partition (defaults to 1048576). This is not an absolute maximum, if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made.',
      }),
    ),
    num_partitions: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(1000),
      ).annotate({ description: 'Number of partitions for autocreated topics' }),
    ),
    transaction_state_log_segment_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description:
          'The transaction topic segment bytes should be kept relatively small in order to facilitate faster log compaction and cache loads (defaults to 104857600 (100 mebibytes)).',
        jsonSchemaExamples: [104857600],
      }),
    ),
    replica_fetch_response_max_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10485760),
        Schema.isLessThanOrEqualTo(1048576000),
      ).annotate({
        description:
          'Maximum bytes expected for the entire fetch response (defaults to 10485760). Records are fetched in batches, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made. As such, this is not an absolute maximum.',
      }),
    ),
    log_message_timestamp_type: Schema.optionalKey(
      Schema.Literals(['CreateTime', 'LogAppendTime']).annotate({
        description:
          'Define whether the timestamp in the message is message create time or log append time.',
      }),
    ),
    connections_max_idle_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1000),
        Schema.isLessThanOrEqualTo(3600000),
      ).annotate({
        description:
          'Idle connections timeout: the server socket processor threads close the connections that idle for longer than this.',
        jsonSchemaExamples: [540000],
      }),
    ),
    log_flush_interval_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description:
          'The maximum time in ms that a message in any topic is kept in memory before flushed to disk. If not set, the value in log.flush.scheduler.interval.ms is used',
      }),
    ),
    log_preallocate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Should pre allocate file when create new segment?',
        jsonSchemaExamples: [false],
      }),
    ),
    log_segment_delete_delay_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(3600000),
      ).annotate({
        description: 'The amount of time to wait before deleting a file from the filesystem',
        jsonSchemaExamples: [60000],
      }),
    ),
    message_max_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100001200),
      ).annotate({
        description: 'The maximum size of message that the server can receive.',
        jsonSchemaExamples: [1048588],
      }),
    ),
    group_initial_rebalance_delay_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(300000),
      ).annotate({
        description:
          'The amount of time, in milliseconds, the group coordinator will wait for more consumers to join a new group before performing the first rebalance. A longer delay means potentially fewer rebalances, but increases the time until processing begins. The default value for this is 3 seconds. During development and testing it might be desirable to set this to 0 in order to not delay test execution time.',
        jsonSchemaExamples: [3000],
      }),
    ),
    log_local_retention_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description:
          'The maximum size of local log segments that can grow for a partition before it gets eligible for deletion. If set to -2, the value of log.retention.bytes is used. The effective value should always be less than or equal to log.retention.bytes value.',
      }),
    ),
    log_roll_jitter_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description:
          'The maximum jitter to subtract from logRollTimeMillis (in milliseconds). If not set, the value in log.roll.jitter.hours is used',
      }),
    ),
    transaction_remove_expired_transaction_cleanup_interval_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(600000),
        Schema.isLessThanOrEqualTo(3600000),
      ).annotate({
        description:
          'The interval at which to remove transactions that have expired due to transactional.id.expiration.ms passing (defaults to 3600000 (1 hour)).',
        jsonSchemaExamples: [3600000],
      }),
    ),
    transaction_partition_verification_enable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable verification that checks that the partition has been added to the transaction before writing transactional records to the partition',
        jsonSchemaExamples: [true],
      }),
    ),
    default_replication_factor: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(10),
      ).annotate({ description: 'Replication factor for autocreated topics' }),
    ),
    log_roll_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description: 'The maximum time before a new log segment is rolled out (in milliseconds).',
      }),
    ),
    producer_purgatory_purge_interval_requests: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(10000),
      ).annotate({
        description:
          'The purge interval (in number of requests) of the producer request purgatory(defaults to 1000).',
      }),
    ),
    log_retention_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({ description: 'The maximum size of the log before deleting messages' }),
    ),
    min_insync_replicas: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(7),
      ).annotate({
        description:
          "When a producer sets acks to 'all' (or '-1'), min.insync.replicas specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful.",
        jsonSchemaExamples: [1],
      }),
    ),
    compression_type: Schema.optionalKey(
      Schema.Literals(['gzip', 'snappy', 'lz4', 'zstd', 'uncompressed', 'producer']).annotate({
        description:
          "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
      }),
    ),
    log_message_timestamp_difference_max_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description:
          'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message',
      }),
    ),
    log_local_retention_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description:
          'The number of milliseconds to keep the local log segments before it gets eligible for deletion. If set to -2, the value of log.retention.ms is used. The effective value should always be less than or equal to log.retention.ms value.',
      }),
    ),
    log_message_downconversion_enable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. ',
        jsonSchemaExamples: [true],
      }),
    ),
    sasl_oauthbearer_sub_claim_name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[^\r\n]*$/),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'Name of the scope from which to extract the subject claim from the JWT. Defaults to sub.',
      }),
    ),
    max_incremental_fetch_session_cache_slots: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1000),
        Schema.isLessThanOrEqualTo(10000),
      ).annotate({
        description:
          'The maximum number of incremental fetch sessions that the broker will maintain.',
        jsonSchemaExamples: [1000],
      }),
    ),
    log_retention_hours: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({ description: 'The number of hours to keep a log file before deleting it' }),
    ),
    group_min_session_timeout_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(60000),
      ).annotate({
        description:
          'The minimum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
        jsonSchemaExamples: [6000],
      }),
    ),
    socket_request_max_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10485760),
        Schema.isLessThanOrEqualTo(209715200),
      ).annotate({
        description: 'The maximum number of bytes in a socket request (defaults to 104857600).',
      }),
    ),
    log_segment_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10485760),
        Schema.isLessThanOrEqualTo(1073741824),
      ).annotate({ description: 'The maximum size of a single log file' }),
    ),
    'log-cleanup-and-compaction': Schema.optionalKey(
      Schema.Struct({
        log_cleaner_delete_retention_ms: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(315569260000),
          ).annotate({
            description: 'How long are delete records retained?',
            jsonSchemaExamples: [86400000],
          }),
        ),
        log_cleaner_max_compaction_lag_ms: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30000),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ).annotate({
            description:
              'The maximum amount of time message will remain uncompacted. Only applicable for logs that are being compacted',
          }),
        ),
        log_cleaner_min_cleanable_ratio: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0.2),
            Schema.isLessThanOrEqualTo(0.9),
          ).annotate({
            description:
              'Controls log compactor frequency. Larger value means more frequent compactions but also more space wasted for logs. Consider setting log.cleaner.max.compaction.lag.ms to enforce compactions sooner, instead of setting a very high value for this option.',
            jsonSchemaExamples: [0.5],
          }),
        ),
        log_cleaner_min_compaction_lag_ms: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ).annotate({
            description:
              'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
          }),
        ),
        log_cleanup_policy: Schema.optionalKey(
          Schema.Literals(['delete', 'compact', 'compact,delete']).annotate({
            description: 'The default cleanup policy for segments beyond the retention window',
            jsonSchemaExamples: ['delete'],
          }),
        ),
      }),
    ),
    offsets_retention_minutes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description: 'Log retention window in minutes for offsets topic',
        jsonSchemaExamples: [10080],
      }),
    ),
    log_retention_ms: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ).annotate({
        description:
          'The number of milliseconds to keep a log file before deleting it (in milliseconds), If not set, the value in log.retention.minutes is used. If set to -1, no time limit is applied.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'sasl_oauthbearer_expected_audience',
        'group_max_session_timeout_ms',
        'log_flush_interval_messages',
        'sasl_oauthbearer_jwks_endpoint_url',
        'max_connections_per_ip',
        'sasl_oauthbearer_expected_issuer',
        'log_index_size_max_bytes',
        'auto_create_topics_enable',
        'log_index_interval_bytes',
        'replica_fetch_max_bytes',
        'num_partitions',
        'transaction_state_log_segment_bytes',
        'replica_fetch_response_max_bytes',
        'log_message_timestamp_type',
        'connections_max_idle_ms',
        'log_flush_interval_ms',
        'log_preallocate',
        'log_segment_delete_delay_ms',
        'message_max_bytes',
        'group_initial_rebalance_delay_ms',
        'log_local_retention_bytes',
        'log_roll_jitter_ms',
        'transaction_remove_expired_transaction_cleanup_interval_ms',
        'transaction_partition_verification_enable',
        'default_replication_factor',
        'log_roll_ms',
        'producer_purgatory_purge_interval_requests',
        'log_retention_bytes',
        'min_insync_replicas',
        'compression_type',
        'log_message_timestamp_difference_max_ms',
        'log_local_retention_ms',
        'log_message_downconversion_enable',
        'sasl_oauthbearer_sub_claim_name',
        'max_incremental_fetch_session_cache_slots',
        'log_retention_hours',
        'group_min_session_timeout_ms',
        'socket_request_max_bytes',
        'log_segment_bytes',
        'log-cleanup-and-compaction',
        'offsets_retention_minutes',
        'log_retention_ms',
      ].includes(key),
    ),
  ),
)

export type JsonSchemaKafka = Schema.Schema.Type<typeof JsonSchemaKafkaSchema>

export const NvidiaMigProfileA3024gbSchema = Schema.Literals([
  '1g.6gb',
  '1g.6gb+me',
  '2g.12gb',
  '2g.12gb+me',
  '4g.24gb',
])

export type NvidiaMigProfileA3024gb = Schema.Schema.Type<typeof NvidiaMigProfileA3024gbSchema>

export const NvidiaMigProfileRtxpro600096gbSchema = Schema.Literals([
  '1g.24gb',
  '1g.24gb+me',
  '1g.24gb+gfx',
  '1g.24gb+me.all',
  '1g.24gb-me',
  '2g.48gb',
  '2g.48gb+gfx',
  '2g.48gb+me.all',
  '2g.48gb-me',
  '4g.96gb',
  '4g.96gb+gfx',
])

export type NvidiaMigProfileRtxpro600096gb = Schema.Schema.Type<
  typeof NvidiaMigProfileRtxpro600096gbSchema
>

export const NvidiaMigProfileB300269gbSchema = Schema.Literals([
  '1g.34gb',
  '1g.34gb+me',
  '1g.67gb',
  '2g.67gb',
  '3g.135gb',
  '4g.135gb',
  '7g.269gb',
])

export type NvidiaMigProfileB300269gb = Schema.Schema.Type<typeof NvidiaMigProfileB300269gbSchema>

export const NvidiaMigProfilesSchema = Schema.Struct({
  'a30.24gb': Schema.optionalKey(
    NvidiaMigProfileA3024gbSchema.annotate({ description: 'Nvidia A30 MIG Profile' }),
  ),
  'rtxpro6000.96gb': Schema.optionalKey(
    NvidiaMigProfileRtxpro600096gbSchema.annotate({ description: 'Nvidia RTXPRO6000 MIG Profile' }),
  ),
  'b300.269gb': Schema.optionalKey(
    NvidiaMigProfileB300269gbSchema.annotate({ description: 'Nvidia B300 MIG Profile' }),
  ),
}).annotate({ description: 'Nvidia MIG Profiles enabled' })

export type NvidiaMigProfiles = Schema.Schema.Type<typeof NvidiaMigProfilesSchema>

export const DbaasExternalIntegrationSchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'Description of the integration' }),
  'dest-endpoint-name': Schema.optionalKey(
    Schema.String.annotate({ description: 'External destination endpoint name' }),
  ),
  'dest-endpoint-id': Schema.optionalKey(
    Schema.String.annotate({ description: 'External destination endpoint id' }),
  ),
  'integration-id': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Endpoint integration UUID' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Integration status' })),
  'source-service-name': Schema.String.annotate({ description: 'DBaaS source service name' }),
  'source-service-type': DbaasServiceTypeNameSchema.annotate({ description: 'DBaaS service type' }),
  type: EnumExternalEndpointTypesSchema.annotate({ description: 'Integration Type' }),
}).annotate({ description: 'Integrations with other services' })

export type DbaasExternalIntegration = Schema.Schema.Type<typeof DbaasExternalIntegrationSchema>

export const JsonSchemaPgSchema = Schema.StructWithRest(
  Schema.Struct({
    track_activity_query_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1024),
        Schema.isLessThanOrEqualTo(10240),
      ).annotate({
        description:
          'Specifies the number of bytes reserved to track the currently executing command for each active session. Changing this parameter causes a service restart.',
        jsonSchemaExamples: [1024],
      }),
    ),
    timezone: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\w\/]*$/),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'PostgreSQL service timezone',
        jsonSchemaExamples: ['Europe/Helsinki'],
      }),
    ),
    track_io_timing: Schema.optionalKey(
      Schema.Literals(['off', 'on']).annotate({
        description:
          'Enables timing of database I/O calls. The default is `off`. When on, it will repeatedly query the operating system for the current time, which may cause significant overhead on some platforms.',
        jsonSchemaExamples: ['off'],
      }),
    ),
    'pg_stat_monitor.pgsm_enable_query_plan': Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enables or disables query plan monitoring. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
        jsonSchemaExamples: [false],
      }),
    ),
    max_files_per_process: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1000),
        Schema.isLessThanOrEqualTo(4096),
      ).annotate({
        description:
          'PostgreSQL maximum number of files that can be open per process. The default is `1000` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    'pg_stat_monitor.pgsm_max_buckets': Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(10),
      ).annotate({
        description:
          'Sets the maximum number of buckets. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
        jsonSchemaExamples: [10],
      }),
    ),
    io_max_concurrency: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(1024),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
      .annotate({
        description:
          'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
      }),
    wal: Schema.optionalKey(
      Schema.Struct({
        max_slot_wal_keep_size: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({
            description:
              'PostgreSQL maximum WAL size (MB) reserved for replication slots. If `-1` is specified, replication slots may retain an unlimited amount of WAL files. The default is `-1` (upstream default). wal_keep_size minimum WAL size setting takes precedence over this.',
          }),
        ),
        max_wal_senders: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(20),
            Schema.isLessThanOrEqualTo(256),
          ).annotate({
            description:
              'PostgreSQL maximum WAL senders. The default is `20`. Changing this parameter causes a service restart.',
          }),
        ),
        wal_sender_timeout: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10800000),
          ).annotate({
            description:
              'Terminate replication connections that are inactive for longer than this amount of time, in milliseconds.',
          }),
        ),
        wal_writer_delay: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(200),
          ).annotate({
            description:
              'WAL flush interval in milliseconds. The default is `200`. Setting this parameter to a lower value may negatively impact performance.',
            jsonSchemaExamples: [50],
          }),
        ),
      }),
    ),
    default_toast_compression: Schema.optionalKey(
      Schema.Literals(['lz4', 'pglz']).annotate({
        description:
          'Specifies the default TOAST compression method for values of compressible columns. The default is `lz4`. Only available for PostgreSQL 14+.',
        jsonSchemaExamples: ['lz4'],
      }),
    ),
    deadlock_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(500),
        Schema.isLessThanOrEqualTo(1800000),
      ).annotate({
        description:
          'This is the amount of time, in milliseconds, to wait on a lock before checking to see if there is a deadlock condition. The default is `1000` (upstream default).',
        jsonSchemaExamples: [1000],
      }),
    ),
    idle_in_transaction_session_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(604800000),
      ).annotate({
        description: 'Time out sessions with open transactions after this number of milliseconds',
      }),
    ),
    max_pred_locks_per_transaction: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(64),
        Schema.isLessThanOrEqualTo(5120),
      ).annotate({
        description:
          'PostgreSQL maximum predicate locks per transaction. The default is `64` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    max_replication_slots: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(8),
        Schema.isLessThanOrEqualTo(256),
      ).annotate({
        description:
          'PostgreSQL maximum replication slots. The default is `20`. Changing this parameter causes a service restart.',
      }),
    ),
    max_sync_workers_per_subscription: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(8),
      ).annotate({
        description:
          'Maximum number of synchronization workers per subscription. The default is `2`.',
      }),
    ),
    autovacuum: Schema.optionalKey(
      Schema.Struct({
        log_autovacuum_min_duration: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({
            description:
              'Causes each action executed by autovacuum to be logged if it ran for at least the specified number of milliseconds. Setting this to zero logs all autovacuum actions. Minus-one disables logging autovacuum actions. The default is `1000`.',
          }),
        ),
        autovacuum_vacuum_cost_limit: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(10000),
          ).annotate({
            description:
              'Specifies the cost limit value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_limit value will be used. The default is `-1` (upstream default).',
          }),
        ),
        autovacuum_max_workers: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).annotate({
            description:
              'Specifies the maximum number of autovacuum processes (other than the autovacuum launcher) that may be running at any one time. The default is `3`. Changing this parameter causes a service restart.',
          }),
        ),
        autovacuum_vacuum_threshold: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({
            description:
              'Specifies the minimum number of updated or deleted tuples needed to trigger a VACUUM in any one table. The default is `50`.',
          }),
        ),
        autovacuum_naptime: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(86400),
          ).annotate({
            description:
              'Specifies the minimum delay between autovacuum runs on any given database. The delay is measured in seconds. The default is `60`.',
          }),
        ),
        autovacuum_vacuum_scale_factor: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).annotate({
            description:
              'Specifies a fraction of the table size to add to autovacuum_vacuum_threshold when deciding whether to trigger a VACUUM (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
          }),
        ),
        autovacuum_vacuum_cost_delay: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'Specifies the cost delay value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_delay value will be used. The default is `2` (upstream default).',
          }),
        ),
        autovacuum_analyze_scale_factor: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).annotate({
            description:
              'Specifies a fraction of the table size to add to autovacuum_analyze_threshold when deciding whether to trigger an ANALYZE (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
          }),
        ),
        autovacuum_analyze_threshold: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ).annotate({
            description:
              'Specifies the minimum number of inserted, updated or deleted tuples needed to trigger an ANALYZE in any one table. The default is `50`.',
          }),
        ),
        autovacuum_freeze_max_age: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(200000000),
            Schema.isLessThanOrEqualTo(1500000000),
          ).annotate({
            description:
              "Specifies the maximum age (in transactions) that a table's pg_class.relfrozenxid field can attain before a VACUUM operation is forced to prevent transaction ID wraparound within the table. The system launches autovacuum processes to prevent wraparound even when autovacuum is otherwise disabled. Changing this parameter causes a service restart.",
            jsonSchemaExamples: [200000000],
          }),
        ),
      }),
    ),
    max_parallel_workers_per_gather: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(96),
      ).annotate({
        description:
          'Sets the maximum number of workers that can be started by a single Gather or Gather Merge node. The default is `2` (upstream default).',
      }),
    ),
    io_combine_limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(16)))
      .annotate({
        description:
          'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units. Version 17 and up only.',
      }),
    password_encryption: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['md5', 'scram-sha-256'])).annotate({
        description: 'Chooses the algorithm for encrypting passwords.',
        jsonSchemaExamples: ['scram-sha-256'],
      }),
    ),
    io_workers: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
      .annotate({
        description:
          'EXPERIMENTAL: Number of IO worker processes, for io_method=worker. Version 18 and up only. Changing this parameter causes a service restart.',
      }),
    'pg_partman_bgw.interval': Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(3600),
        Schema.isLessThanOrEqualTo(604800),
      ).annotate({
        description:
          "Sets the time interval in seconds to run pg_partman's scheduled tasks. The default is `3600`.",
        jsonSchemaExamples: [3600],
      }),
    ),
    log_line_prefix: Schema.optionalKey(
      Schema.Literals([
        "'pid=%p,user=%u,db=%d,app=%a,client=%h '",
        "'pid=%p,user=%u,db=%d,app=%a,client=%h,txid=%x,qid=%Q '",
        "'%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '",
        "'%m [%p] %q[user=%u,db=%d,app=%a] '",
      ]).annotate({ description: 'Choose from one of the available log formats.' }),
    ),
    log_temp_files: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description:
          'Log statements for each temporary file created larger than this number of kilobytes, -1 disables',
      }),
    ),
    max_locks_per_transaction: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(64),
        Schema.isLessThanOrEqualTo(6400),
      ).annotate({
        description:
          'PostgreSQL maximum locks per transaction. Changing this parameter causes a service restart.',
      }),
    ),
    track_commit_timestamp: Schema.optionalKey(
      Schema.Literals(['off', 'on']).annotate({
        description:
          'Record commit time of transactions. Changing this parameter causes a service restart.',
        jsonSchemaExamples: ['off'],
      }),
    ),
    track_functions: Schema.optionalKey(
      Schema.Literals(['all', 'pl', 'none']).annotate({
        description: 'Enables tracking of function call counts and time used.',
      }),
    ),
    io_max_combine_limit: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(128),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(16)))
      .annotate({
        description:
          'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units, and silently limits the user-settable parameter io_combine_limit. Version 18 and up only. Changing this parameter causes a service restart.',
      }),
    io_method: Schema.Literals(['worker', 'sync', 'io_uring'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('worker')))
      .annotate({
        description:
          'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
      }),
    max_stack_depth: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2097152),
        Schema.isLessThanOrEqualTo(6291456),
      ).annotate({
        description:
          'Maximum depth of the stack in bytes. The default is `2097152` (upstream default).',
      }),
    ),
    max_parallel_workers: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(96),
      ).annotate({
        description:
          'Sets the maximum number of workers that the system can support for parallel queries. The default is `8` (upstream default).',
      }),
    ),
    'pg_partman_bgw.role': Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: "Controls which role to use for pg_partman's scheduled background tasks.",
        jsonSchemaExamples: ['myrolename'],
      }),
    ),
    max_logical_replication_workers: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(4),
        Schema.isLessThanOrEqualTo(256),
      ).annotate({
        description:
          'PostgreSQL maximum logical replication workers (taken from the pool of max_parallel_workers). The default is `4` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    max_prepared_transactions: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(10000),
      ).annotate({
        description:
          'PostgreSQL maximum prepared transactions. The default is `0`. Changing this parameter causes a service restart.',
      }),
    ),
    max_worker_processes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(8),
        Schema.isLessThanOrEqualTo(288),
      ).annotate({
        description:
          'Sets the maximum number of background processes that the system can support. The default is `8`. Changing this parameter causes a service restart.',
      }),
    ),
    'pg_stat_statements.track': Schema.optionalKey(
      Schema.Literals(['all', 'top', 'none']).annotate({
        description:
          'Controls which statements are counted. Specify top to track top-level statements (those issued directly by clients), all to also track nested statements (such as statements invoked within functions), or none to disable statement statistics collection. The default is `top`.',
      }),
    ),
    temp_file_limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description: 'PostgreSQL temporary file limit in KiB, -1 for unlimited',
        jsonSchemaExamples: [5000000],
      }),
    ),
    log_error_verbosity: Schema.optionalKey(
      Schema.Literals(['TERSE', 'DEFAULT', 'VERBOSE']).annotate({
        description:
          'Controls the amount of detail written in the server log for each message that is logged.',
      }),
    ),
    log_min_duration_statement: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(86400000),
      ).annotate({
        description:
          'Log statements that take more than this number of milliseconds to run, -1 disables',
      }),
    ),
    max_standby_streaming_delay: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(43200000),
      ).annotate({
        description:
          'Max standby streaming delay in milliseconds. The default is `30000` (upstream default).',
      }),
    ),
    jit: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Controls system-wide use of Just-in-Time Compilation (JIT).',
        jsonSchemaExamples: [true],
      }),
    ),
    max_standby_archive_delay: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(43200000),
      ).annotate({
        description:
          'Max standby archive delay in milliseconds. The default is `30000` (upstream default).',
      }),
    ),
    'bg-writer': Schema.optionalKey(
      Schema.Struct({
        bgwriter_delay: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(10),
            Schema.isLessThanOrEqualTo(10000),
          ).annotate({
            description:
              'Specifies the delay between activity rounds for the background writer in milliseconds. The default is `200`.',
            jsonSchemaExamples: [200],
          }),
        ),
        bgwriter_flush_after: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2048),
          ).annotate({
            description:
              'Whenever more than bgwriter_flush_after bytes have been written by the background writer, attempt to force the OS to issue these writes to the underlying storage. Specified in kilobytes. Setting of 0 disables forced writeback. The default is `512`.',
            jsonSchemaExamples: [512],
          }),
        ),
        bgwriter_lru_maxpages: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1073741823),
          ).annotate({
            description:
              'In each round, no more than this many buffers will be written by the background writer. Setting this to zero disables background writing. The default is `100`.',
            jsonSchemaExamples: [100],
          }),
        ),
        bgwriter_lru_multiplier: Schema.optionalKey(
          Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10),
          ).annotate({
            description:
              'The average recent need for new buffers is multiplied by bgwriter_lru_multiplier to arrive at an estimate of the number that will be needed during the next round, (up to bgwriter_lru_maxpages). 1.0 represents a “just in time” policy of writing exactly the number of buffers predicted to be needed. Larger values provide some cushion against spikes in demand, while smaller values intentionally leave writes to be done by server processes. The default is `2.0`.',
            jsonSchemaExamples: [2],
          }),
        ),
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'track_activity_query_size',
        'timezone',
        'track_io_timing',
        'pg_stat_monitor.pgsm_enable_query_plan',
        'max_files_per_process',
        'pg_stat_monitor.pgsm_max_buckets',
        'io_max_concurrency',
        'wal',
        'default_toast_compression',
        'deadlock_timeout',
        'idle_in_transaction_session_timeout',
        'max_pred_locks_per_transaction',
        'max_replication_slots',
        'max_sync_workers_per_subscription',
        'autovacuum',
        'max_parallel_workers_per_gather',
        'io_combine_limit',
        'password_encryption',
        'io_workers',
        'pg_partman_bgw.interval',
        'log_line_prefix',
        'log_temp_files',
        'max_locks_per_transaction',
        'track_commit_timestamp',
        'track_functions',
        'io_max_combine_limit',
        'io_method',
        'max_stack_depth',
        'max_parallel_workers',
        'pg_partman_bgw.role',
        'max_logical_replication_workers',
        'max_prepared_transactions',
        'max_worker_processes',
        'pg_stat_statements.track',
        'temp_file_limit',
        'log_error_verbosity',
        'log_min_duration_statement',
        'max_standby_streaming_delay',
        'jit',
        'max_standby_archive_delay',
        'bg-writer',
      ].includes(key),
    ),
  ),
)

export type JsonSchemaPg = Schema.Schema.Type<typeof JsonSchemaPgSchema>

export const DnsDomainSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'DNS domain ID', readOnly: true }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'DNS domain creation date', readOnly: true }),
  ),
  'unicode-name': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'DNS domain unicode name' }),
  ),
}).annotate({ description: 'DNS domain' })

export type DnsDomain = Schema.Schema.Type<typeof DnsDomainSchema>

export const SksKubeconfigRequestSchema = Schema.Struct({
  ttl: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({
        description: 'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
      }),
  ),
  user: Schema.String.annotate({
    description:
      'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
  }),
  groups: Schema.Array(Schema.String).annotate({
    description:
      'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
  }),
}).annotate({ description: 'Kubeconfig request for a SKS cluster' })

export type SksKubeconfigRequest = Schema.Schema.Type<typeof SksKubeconfigRequestSchema>

export const JsonSchemaMysqlSchema = Schema.StructWithRest(
  Schema.Struct({
    net_write_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(3600),
      ).annotate({
        description:
          'The number of seconds to wait for a block to be written to a connection before aborting the write.',
        jsonSchemaExamples: [30],
      }),
    ),
    internal_tmp_mem_storage_engine: Schema.optionalKey(
      Schema.Literals(['TempTable', 'MEMORY']).annotate({
        description: 'The storage engine for in-memory internal temporary tables.',
        jsonSchemaExamples: ['TempTable'],
      }),
    ),
    sql_mode: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Z_]*(,[A-Z_]+)*$/),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description:
          'Global SQL mode. Set to empty to use MySQL server defaults. When creating a new service and not setting this field Aiven default SQL mode (strict, SQL standard compliant) will be assigned.',
        jsonSchemaExamples: ['ANSI,TRADITIONAL'],
      }),
    ),
    information_schema_stats_expiry: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(900),
        Schema.isLessThanOrEqualTo(31536000),
      ).annotate({
        description: 'The time, in seconds, before cached statistics expire',
        jsonSchemaExamples: [86400],
      }),
    ),
    sort_buffer_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(32768),
        Schema.isLessThanOrEqualTo(1073741824),
      ).annotate({
        description:
          'Sort buffer size in bytes for ORDER BY optimization. Default is 262144 (256K)',
        jsonSchemaExamples: [262144],
      }),
    ),
    innodb_thread_concurrency: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1000),
      ).annotate({
        description:
          'Defines the maximum number of threads permitted inside of InnoDB. Default is 0 (infinite concurrency - no limit)',
        jsonSchemaExamples: [10],
      }),
    ),
    innodb_write_io_threads: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(64),
      ).annotate({
        description:
          'The number of I/O threads for write operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
        jsonSchemaExamples: [10],
      }),
    ),
    innodb_ft_min_token_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(16),
      ).annotate({
        description:
          'Minimum length of words that are stored in an InnoDB FULLTEXT index. Changing this parameter will lead to a restart of the MySQL service.',
        jsonSchemaExamples: [3],
      }),
    ),
    innodb_change_buffer_max_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(50),
      ).annotate({
        description:
          'Maximum size for the InnoDB change buffer, as a percentage of the total size of the buffer pool. Default is 25',
        jsonSchemaExamples: [30],
      }),
    ),
    innodb_flush_neighbors: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2),
      ).annotate({
        description:
          'Specifies whether flushing a page from the InnoDB buffer pool also flushes other dirty pages in the same extent (default is 1): 0 - dirty pages in the same extent are not flushed, 1 - flush contiguous dirty pages in the same extent, 2 - flush dirty pages in the same extent',
        jsonSchemaExamples: [0],
      }),
    ),
    tmp_table_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(1073741824),
      ).annotate({
        description:
          'Limits the size of internal in-memory tables. Also set max_heap_table_size. Default is 16777216 (16M)',
        jsonSchemaExamples: [16777216],
      }),
    ),
    slow_query_log: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Slow query log enables capturing of slow queries. Setting slow_query_log to false also truncates the mysql.slow_log table. Default is off',
        jsonSchemaExamples: [true],
      }),
    ),
    connect_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(3600),
      ).annotate({
        description:
          'The number of seconds that the mysqld server waits for a connect packet before responding with Bad handshake',
        jsonSchemaExamples: [10],
      }),
    ),
    log_output: Schema.optionalKey(
      Schema.Literals(['INSIGHTS', 'INSIGHTS,TABLE', 'NONE', 'TABLE']).annotate({
        description:
          'The slow log output destination when slow_query_log is ON. To enable MySQL AI Insights, choose INSIGHTS. To use MySQL AI Insights and the mysql.slow_log table at the same time, choose INSIGHTS,TABLE. To only use the mysql.slow_log table, choose TABLE. To silence slow logs, choose NONE.',
        jsonSchemaExamples: ['INSIGHTS'],
      }),
    ),
    net_read_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(3600),
      ).annotate({
        description:
          'The number of seconds to wait for more data from a connection before aborting the read.',
        jsonSchemaExamples: [30],
      }),
    ),
    innodb_lock_wait_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(3600),
      ).annotate({
        description:
          'The length of time in seconds an InnoDB transaction waits for a row lock before giving up. Default is 120.',
        jsonSchemaExamples: [50],
      }),
    ),
    wait_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483),
      ).annotate({
        description:
          'The number of seconds the server waits for activity on a noninteractive connection before closing it.',
        jsonSchemaExamples: [28800],
      }),
    ),
    innodb_rollback_on_timeout: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When enabled a transaction timeout causes InnoDB to abort and roll back the entire transaction. Changing this parameter will lead to a restart of the MySQL service.',
        jsonSchemaExamples: [true],
      }),
    ),
    group_concat_max_len: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(4),
        Schema.isLessThanOrEqualTo(18446744073709552000),
      ).annotate({
        description:
          'The maximum permitted result length in bytes for the GROUP_CONCAT() function.',
        jsonSchemaExamples: [1024],
      }),
    ),
    net_buffer_length: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1024),
        Schema.isLessThanOrEqualTo(1048576),
      ).annotate({
        description:
          'Start sizes of connection buffer and result buffer. Default is 16384 (16K). Changing this parameter will lead to a restart of the MySQL service.',
        jsonSchemaExamples: [16384],
      }),
    ),
    innodb_print_all_deadlocks: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When enabled, information about all deadlocks in InnoDB user transactions is recorded in the error log. Disabled by default.',
        jsonSchemaExamples: [true],
      }),
    ),
    innodb_online_alter_log_max_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(65536),
        Schema.isLessThanOrEqualTo(1099511627776),
      ).annotate({
        description:
          'The upper limit in bytes on the size of the temporary log files used during online DDL operations for InnoDB tables.',
        jsonSchemaExamples: [134217728],
      }),
    ),
    interactive_timeout: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(30),
        Schema.isLessThanOrEqualTo(604800),
      ).annotate({
        description:
          'The number of seconds the server waits for activity on an interactive connection before closing it.',
        jsonSchemaExamples: [3600],
      }),
    ),
    innodb_log_buffer_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(4294967295),
      ).annotate({
        description:
          'The size in bytes of the buffer that InnoDB uses to write to the log files on disk.',
        jsonSchemaExamples: [16777216],
      }),
    ),
    max_allowed_packet: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(102400),
        Schema.isLessThanOrEqualTo(1073741824),
      ).annotate({
        description:
          'Size of the largest message in bytes that can be received by the server. Default is 67108864 (64M)',
        jsonSchemaExamples: [67108864],
      }),
    ),
    max_heap_table_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1048576),
        Schema.isLessThanOrEqualTo(1073741824),
      ).annotate({
        description:
          'Limits the size of internal in-memory tables. Also set tmp_table_size. Default is 16777216 (16M)',
        jsonSchemaExamples: [16777216],
      }),
    ),
    innodb_ft_server_stopword_table: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(/^.+\/.+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).annotate({
        description:
          'This option is used to specify your own InnoDB FULLTEXT index stopword list for all InnoDB tables.',
        jsonSchemaExamples: ['db_name/table_name'],
      }),
    ),
    innodb_read_io_threads: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(64),
      ).annotate({
        description:
          'The number of I/O threads for read operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
        jsonSchemaExamples: [10],
      }),
    ),
    sql_require_primary_key: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require primary key to be defined for new tables or old tables modified with ALTER TABLE and fail if missing. It is recommended to always have primary keys because various functionality may break if any large table is missing them.',
        jsonSchemaExamples: [true],
      }),
    ),
    default_time_zone: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^([-+][\d:]*|[\w\/]*)$/),
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          "Default server time zone as an offset from UTC (from -12:00 to +12:00), a time zone name, or 'SYSTEM' to use the MySQL server default.",
        jsonSchemaExamples: ['+03:00'],
      }),
    ),
    long_query_time: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(3600),
      ).annotate({
        description:
          'The slow_query_logs work as SQL statements that take more than long_query_time seconds to execute. Default is 10s',
        jsonSchemaExamples: [10],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'net_write_timeout',
        'internal_tmp_mem_storage_engine',
        'sql_mode',
        'information_schema_stats_expiry',
        'sort_buffer_size',
        'innodb_thread_concurrency',
        'innodb_write_io_threads',
        'innodb_ft_min_token_size',
        'innodb_change_buffer_max_size',
        'innodb_flush_neighbors',
        'tmp_table_size',
        'slow_query_log',
        'connect_timeout',
        'log_output',
        'net_read_timeout',
        'innodb_lock_wait_timeout',
        'wait_timeout',
        'innodb_rollback_on_timeout',
        'group_concat_max_len',
        'net_buffer_length',
        'innodb_print_all_deadlocks',
        'innodb_online_alter_log_max_size',
        'interactive_timeout',
        'innodb_log_buffer_size',
        'max_allowed_packet',
        'max_heap_table_size',
        'innodb_ft_server_stopword_table',
        'innodb_read_io_threads',
        'sql_require_primary_key',
        'default_time_zone',
        'long_query_time',
      ].includes(key),
    ),
  ),
)

export type JsonSchemaMysql = Schema.Schema.Type<typeof JsonSchemaMysqlSchema>

export const DbaasPgDatabaseNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type DbaasPgDatabaseName = Schema.Schema.Type<typeof DbaasPgDatabaseNameSchema>

export const DbaasPgTargetVersionsSchema = Schema.Literals(['14', '17', '15', '18', '13', '16'])

export type DbaasPgTargetVersions = Schema.Schema.Type<typeof DbaasPgTargetVersionsSchema>

export const ZoneNameSchema = Schema.Literals([
  'ch-dk-2',
  'de-muc-1',
  'ch-gva-2',
  'at-vie-1',
  'de-fra-1',
  'bg-sof-1',
  'at-vie-2',
  'hr-zag-1',
])

export type ZoneName = Schema.Schema.Type<typeof ZoneNameSchema>

export const InstanceTypeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Instance type ID',
      readOnly: true,
    }),
  ),
  size: Schema.optionalKey(
    Schema.Literals([
      'large',
      'huge',
      'jumbo',
      'medium',
      'mega',
      'small',
      'extra-large',
      'titan48c',
      'titan',
      'micro',
      'colossus',
      'tiny',
    ]).annotate({ description: 'Instance type size', readOnly: true }),
  ),
  family: Schema.optionalKey(
    Schema.Literals([
      'gpu3',
      'gpua30',
      'gpu3080ti',
      'gpu2',
      'gpu',
      'memory',
      'gpua5000',
      'gpub300',
      'gpurtx6000pro',
      'storage',
      'standard',
      'colossus',
      'cpu',
    ]).annotate({ description: 'Instance type family', readOnly: true }),
  ),
  cpus: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'CPU count', readOnly: true }),
  ),
  gpus: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'GPU count', readOnly: true }),
  ),
  authorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Requires authorization or publicly available',
      readOnly: true,
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'Available memory', readOnly: true }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(ZoneNameSchema).annotate({
      description: 'Instance Type available zones',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Compute instance type' })

export type InstanceType = Schema.Schema.Type<typeof InstanceTypeSchema>

export const JsonSchemaPgbouncerSchema = Schema.Struct({
  min_pool_size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ jsonSchemaExamples: [0] }),
  ignore_startup_parameters: Schema.optionalKey(
    Schema.Array(Schema.Literals(['extra_float_digits', 'search_path']))
      .check(Schema.isMaxLength(32))
      .annotate({ jsonSchemaExamples: [['extra_float_digits', 'search_path']] }),
  ),
  server_lifetime: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(86400),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
    .annotate({ jsonSchemaExamples: [3600] }),
  autodb_pool_mode: Schema.Literals(['transaction', 'session', 'statement'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('transaction')))
    .annotate({ jsonSchemaExamples: ['session'] }),
  server_idle_timeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(86400),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
    .annotate({ jsonSchemaExamples: [600] }),
  autodb_max_db_connections: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ jsonSchemaExamples: [0] }),
  ),
  max_prepared_statements: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(3000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({ jsonSchemaExamples: [100] }),
  server_reset_query_always: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ jsonSchemaExamples: [false] }),
  autodb_pool_size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ jsonSchemaExamples: [0] }),
  autodb_idle_timeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(86400),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
    .annotate({ jsonSchemaExamples: [3600] }),
}).annotate({ description: 'System-wide settings for pgbouncer.' })

export type JsonSchemaPgbouncer = Schema.Schema.Type<typeof JsonSchemaPgbouncerSchema>

export const IamServicePolicyRuleSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.Literals(['allow', 'deny'])),
  expression: Schema.optionalKey(Schema.String),
  resources: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type IamServicePolicyRule = Schema.Schema.Type<typeof IamServicePolicyRuleSchema>

export const IamAssumeRolePolicySchema = Schema.Struct({
  rules: Schema.optionalKey(
    Schema.Array(IamServicePolicyRuleSchema).annotate({
      description: 'IAM Assume Role Policy rules',
    }),
  ),
}).annotate({ description: 'Assume Role Policy' })

export type IamAssumeRolePolicy = Schema.Schema.Type<typeof IamAssumeRolePolicySchema>

export const IamServicePolicySchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literals(['rules', 'allow', 'deny'])),
  rules: Schema.optionalKey(Schema.Array(IamServicePolicyRuleSchema)),
})

export type IamServicePolicy = Schema.Schema.Type<typeof IamServicePolicySchema>

export const IamPolicySchema = Schema.Struct({
  'default-service-strategy': Schema.Literals(['allow', 'deny']).annotate({
    description: 'IAM default service strategy',
  }),
  services: Schema.Record(Schema.String, IamServicePolicySchema).annotate({
    description: 'IAM services',
  }),
}).annotate({ description: 'Policy' })

export type IamPolicy = Schema.Schema.Type<typeof IamPolicySchema>

export const IamRoleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'IAM Role description' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'IAM Role Labels' })),
  permissions: Schema.optionalKey(
    Schema.Array(Schema.Literals(['bypass-governance-retention', 'reset-iam-organization-policy']))
      .check(Schema.isUnique())
      .annotate({ description: 'IAM Role permissions' }),
  ),
  'assume-role-policy': Schema.optionalKey(
    IamAssumeRolePolicySchema.annotate({ description: 'IAM Assume Role Policy' }),
  ),
  editable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'IAM Role mutability' })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'IAM Role name' }),
  ),
  'max-session-ttl': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({
        description: 'Maximum TTL requester is allowed to ask for when assuming a role',
      }),
  ),
  policy: Schema.optionalKey(IamPolicySchema.annotate({ description: 'IAM Role Policy' })),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'IAM Role ID', readOnly: true }),
  ),
}).annotate({ description: 'IAM Role' })

export type IamRole = Schema.Schema.Type<typeof IamRoleSchema>

export const UserSchema = Schema.Struct({
  sso: Schema.optionalKey(Schema.Boolean.annotate({ description: 'SSO enabled' })),
  'two-factor-authentication': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Two Factor Authentication enabled' }),
  ),
  email: Schema.String.annotate({ description: 'User Email', readOnly: true }),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID', readOnly: true }),
  ),
  role: IamRoleSchema.annotate({ description: 'IAM Role' }),
  pending: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has not yet created an Exoscale account',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const DbaasMysqlDatabaseNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type DbaasMysqlDatabaseName = Schema.Schema.Type<typeof DbaasMysqlDatabaseNameSchema>

export const DbaasServiceMysqlSchema = Schema.Struct({
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      uri: Schema.optionalKey(Schema.Array(Schema.String)),
      params: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
      standby: Schema.optionalKey(Schema.Array(Schema.String)),
    }).annotate({ description: 'MySQL connection information properties' }),
  ),
  'backup-schedule': Schema.optionalKey(
    Schema.Struct({
      'backup-hour': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(23n),
          )
          .annotate({
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          }),
      ),
      'backup-minute': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(59n),
          )
          .annotate({
            description:
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          }),
      ),
    }).annotate({ description: 'Backup schedule' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  databases: Schema.optionalKey(
    Schema.Array(DbaasMysqlDatabaseNameSchema).annotate({ description: 'List of MySQL databases' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed CIDR address blocks for incoming connections',
    }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  'mysql-settings': Schema.optionalKey(
    JsonSchemaMysqlSchema.annotate({ description: 'MySQL-specific settings' }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'MySQL version' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        password: Schema.optionalKey(Schema.String),
        authentication: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'List of service users' }),
  ),
  'binlog-retention-period': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({
        description:
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
      }),
  ),
})

export type DbaasServiceMysql = Schema.Schema.Type<typeof DbaasServiceMysqlSchema>

export const JsonSchemaKafkaRestSchema = Schema.StructWithRest(
  Schema.Struct({
    producer_compression_type: Schema.optionalKey(
      Schema.Literals(['gzip', 'snappy', 'lz4', 'zstd', 'none']).annotate({
        description:
          "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
      }),
    ),
    name_strategy_validation: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'If true, validate that given schema is registered under expected subject name by the used name strategy when producing messages.',
    }),
    name_strategy: Schema.Literals(['topic_name', 'record_name', 'topic_record_name'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('topic_name')))
      .annotate({ description: 'Name strategy to use when selecting subject for storing schemas' }),
    consumer_enable_auto_commit: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        "If true the consumer's offset will be periodically committed to Kafka in the background",
    }),
    producer_acks: Schema.Literals(['all', '-1', '0', '1'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          "The number of acknowledgments the producer requires the leader to have received before considering a request complete. If set to 'all' or '-1', the leader will wait for the full set of in-sync replicas to acknowledge the record.",
      }),
    consumer_request_max_bytes: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(671088640),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(67108864)))
      .annotate({
        description:
          'Maximum number of bytes in unencoded message keys and values by a single request',
      }),
    producer_max_request_size: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(1048576)))
      .annotate({
        description:
          'The maximum size of a request in bytes. Note that Kafka broker can also cap the record batch size.',
      }),
    simpleconsumer_pool_size_max: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(10),
      Schema.isLessThanOrEqualTo(250),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
      .annotate({
        description: 'Maximum number of SimpleConsumers that can be instantiated per broker',
      }),
    producer_linger_ms: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(5000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description: 'Wait for up to the given delay to allow batching records together',
      }),
    consumer_request_timeout_ms: Schema.Literals([1000, 15000, 30000])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
      .annotate({
        description:
          'The maximum total time to wait for messages for a request if the maximum number of messages has not yet been reached',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'producer_compression_type',
        'name_strategy_validation',
        'name_strategy',
        'consumer_enable_auto_commit',
        'producer_acks',
        'consumer_request_max_bytes',
        'producer_max_request_size',
        'simpleconsumer_pool_size_max',
        'producer_linger_ms',
        'consumer_request_timeout_ms',
      ].includes(key),
    ),
  ),
)

export type JsonSchemaKafkaRest = Schema.Schema.Type<typeof JsonSchemaKafkaRestSchema>

export const EnumKafkaAuthMethodSchema = Schema.Literals(['certificate', 'sasl'])

export type EnumKafkaAuthMethod = Schema.Schema.Type<typeof EnumKafkaAuthMethodSchema>

export const DbaasServiceKafkaSchema = Schema.Struct({
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'authentication-methods': Schema.optionalKey(
    Schema.Struct({
      certificate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether certificate/SSL authentication is enabled',
        }),
      ),
      sasl: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether SASL authentication is enabled' }),
      ),
    }).annotate({ description: 'Kafka authentication methods' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      nodes: Schema.optionalKey(Schema.Array(Schema.String)),
      'access-cert': Schema.optionalKey(Schema.String),
      'access-key': Schema.optionalKey(Schema.String),
      'connect-uri': Schema.optionalKey(Schema.String),
      'rest-uri': Schema.optionalKey(Schema.String),
      'registry-uri': Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Kafka connection information properties' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'kafka-rest-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Kafka REST is enabled' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  'kafka-connect-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Kafka Connect is enabled' }),
  ),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
    }),
  ),
  'schema-registry-settings': Schema.optionalKey(
    JsonSchemaSchemaRegistrySchema.annotate({ description: 'Schema Registry configuration' }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'kafka-rest-settings': Schema.optionalKey(
    JsonSchemaKafkaRestSchema.annotate({ description: 'Kafka REST configuration' }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  'kafka-connect-settings': Schema.optionalKey(
    JsonSchemaKafkaConnectSchema.annotate({ description: 'Kafka Connect configuration values' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        'kafka-authentication-method': Schema.optionalKey(
          EnumKafkaAuthMethodSchema.annotate({
            description:
              "Kafka authentication method. This is a value specific to the 'kafka' service component",
          }),
        ),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'kafka-settings': Schema.optionalKey(
    JsonSchemaKafkaSchema.annotate({ description: 'Kafka-specific settings' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  'schema-registry-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Schema-Registry is enabled' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Kafka version' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        password: Schema.optionalKey(Schema.String),
        'access-cert': Schema.optionalKey(Schema.String),
        'access-cert-expiry': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'access-key': Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'List of service users' }),
  ),
})

export type DbaasServiceKafka = Schema.Schema.Type<typeof DbaasServiceKafkaSchema>

export const RouteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Route ID' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals(['Subnet', 'Vpc']).annotate({ description: 'Route kind' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({ description: 'Route description' }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'Route destination CIDR' }),
  ),
  target: Schema.optionalKey(Schema.String.annotate({ description: 'Route target' })),
}).annotate({ description: 'Route' })

export type Route = Schema.Schema.Type<typeof RouteSchema>

export const JsonSchemaValkeySchema = Schema.Struct({
  ssl: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  lfu_log_factor: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
  frequent_snapshots: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When enabled, Valkey will create frequent local RDB snapshots. When disabled, Valkey will only take RDB snapshots when a backup is created, based on the backup schedule. This setting is ignored when `valkey_persistence` is set to `off`.',
  }),
  maxmemory_policy: Schema.NullOr(
    Schema.Literals([
      'noeviction',
      'allkeys-lru',
      'volatile-lru',
      'allkeys-random',
      'volatile-random',
      'volatile-ttl',
      'volatile-lfu',
      'allkeys-lfu',
    ]),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('noeviction'))),
  io_threads: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32),
    ).annotate({
      description:
        'Set Valkey IO thread count. Changing this will cause a restart of the Valkey service.',
      jsonSchemaExamples: [1],
    }),
  ),
  lfu_decay_time: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(120),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  pubsub_client_output_buffer_limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(32),
      Schema.isLessThanOrEqualTo(512),
    ).annotate({
      description:
        'Set output buffer limit for pub / sub clients in MB. The value is the hard limit, the soft limit is 1/4 of the hard limit. When setting the limit, be mindful of the available memory in the selected service plan.',
      jsonSchemaExamples: [64],
    }),
  ),
  active_expire_effort: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Valkey reclaims expired keys both when accessed and in the background. The background process scans for expired keys to free memory. Increasing the active-expire-effort setting (default 1, max 10) uses more CPU to reclaim expired keys faster, reducing memory usage but potentially increasing latency.',
    }),
  notify_keyspace_events: Schema.String.check(
    Schema.isPattern(/^[KEg\$lshzxentdmA]*$/),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  persistence: Schema.optionalKey(
    Schema.Literals(['off', 'rdb']).annotate({
      description:
        "When persistence is 'rdb', Valkey does RDB dumps each 10 minutes if any key is changed. Also RDB dumps are done according to backup schedule for backup purposes. When persistence is 'off', no RDB dumps and backups are done, so data can be lost at any moment if service is restarted for any reason, or if service is powered off. Also service can't be forked.",
    }),
  ),
  timeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(31536000),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(300))),
  acl_channels_default: Schema.optionalKey(
    Schema.Literals(['allchannels', 'resetchannels']).annotate({
      description:
        "Determines default pub/sub channels' ACL for new users if ACL is not supplied. When this option is not defined, all_channels is assumed to keep backward compatibility. This option doesn't affect Valkey configuration acl-pubsub-default.",
    }),
  ),
  number_of_databases: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(128),
    ).annotate({
      description:
        'Set number of Valkey databases. Changing this will cause a restart of the Valkey service.',
      jsonSchemaExamples: [16],
    }),
  ),
})

export type JsonSchemaValkey = Schema.Schema.Type<typeof JsonSchemaValkeySchema>

export const DbaasEndpointExternalPrometheusOutputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'External integration endpoint name' }),
  ),
  type: Schema.optionalKey(
    EnumExternalEndpointTypesSchema.annotate({ description: 'External integration endpoint type' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'External integration endpoint id',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      'basic-auth-username': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9\-@_]{5,32}$/),
          Schema.makeFilter((input) => [...input].length >= 5, {
            expected: 'a string of at least 5 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ).annotate({ description: 'Prometheus basic authentication username' }),
      ),
    }).annotate({ description: 'External integration Prometheus configuration' }),
  ),
})

export type DbaasEndpointExternalPrometheusOutput = Schema.Schema.Type<
  typeof DbaasEndpointExternalPrometheusOutputSchema
>

export const DbaasUserPasswordSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 8, {
    expected: 'a string of at least 8 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type DbaasUserPassword = Schema.Schema.Type<typeof DbaasUserPasswordSchema>

export const KeyRotationConfigSchema = Schema.Struct({
  'manual-count': Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Total running tally of manual key rotation tasks executed by users over this key resource's lifecycle.",
  }),
  automatic: Schema.Boolean.annotate({
    description:
      'When set to true, dictates that the system automatically rotates material periodically.',
  }),
  'rotation-period': Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The set frequency period (measured in days) for triggers monitoring auto-rotation loops.',
  }),
  'next-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Scheduled deadline calculation pinpointing the next automated rotational iteration target date.',
  }),
})

export type KeyRotationConfig = Schema.Schema.Type<typeof KeyRotationConfigSchema>

export const DisableKmsKeyRotationResponseSchema = Schema.Struct({
  rotation: KeyRotationConfigSchema,
})

export type DisableKmsKeyRotationResponse = Schema.Schema.Type<
  typeof DisableKmsKeyRotationResponseSchema
>

export const DbaasClickhouseRolePrivilegeSchema = Schema.Struct({
  name: DbaasUserUsernameSchema.annotate({ description: 'Access type' }),
  database: Schema.optionalKey(Schema.String.annotate({ description: 'Database' })),
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Table' })),
  'grant-option': Schema.optionalKey(Schema.Boolean),
  column: Schema.optionalKey(Schema.String.annotate({ description: 'Column' })),
  'is-partial-revoke': Schema.optionalKey(Schema.Boolean),
})

export type DbaasClickhouseRolePrivilege = Schema.Schema.Type<
  typeof DbaasClickhouseRolePrivilegeSchema
>

export const ReplicaFailureSchema = Schema.Struct({
  'attempted-watermark': Schema.Number.check(Schema.isInt()).annotate({
    description: 'The target sync sequence watermark that triggered the replication failure.',
  }),
  error: Schema.String.annotate({
    description:
      'A descriptive message containing error logs or system details regarding the sync failure.',
  }),
  'failed-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC timestamp showing exactly when the replication sync window failed.',
  }),
})

export type ReplicaFailure = Schema.Schema.Type<typeof ReplicaFailureSchema>

export const EnvMetadataEntrySchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value' })),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount' })),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit' })),
})

export type EnvMetadataEntry = Schema.Schema.Type<typeof EnvMetadataEntrySchema>

export const EnvProductSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value' })),
  metadata: Schema.optionalKey(
    Schema.Array(EnvMetadataEntrySchema).annotate({ description: 'Metadata' }),
  ),
  impacts: Schema.optionalKey(
    Schema.Array(EnvImpactIndicatorSchema).annotate({ description: 'Impacts' }),
  ),
})

export type EnvProduct = Schema.Schema.Type<typeof EnvProductSchema>

export const QuotaSchema = Schema.Struct({
  resource: Schema.optionalKey(Schema.String.annotate({ description: 'Resource Name' })),
  usage: Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({ description: 'Resource Usage' }),
  ),
  limit: Schema.optionalKey(
    Schema.Union([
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
      )
      .annotate({ description: 'Resource Limit. -1 for Unlimited' }),
  ),
}).annotate({ description: 'Organization Quota' })

export type Quota = Schema.Schema.Type<typeof QuotaSchema>

export const SksAuditInitialBackoffSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
)

export type SksAuditInitialBackoff = Schema.Schema.Type<typeof SksAuditInitialBackoffSchema>

export const DbaasPgPoolNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type DbaasPgPoolName = Schema.Schema.Type<typeof DbaasPgPoolNameSchema>

export const EnumDatadogSiteSchema = Schema.Literals([
  'us3.datadoghq.com',
  'ddog-gov.com',
  'datadoghq.eu',
  'us5.datadoghq.com',
  'ap1.datadoghq.com',
  'datadoghq.com',
])

export type EnumDatadogSite = Schema.Schema.Type<typeof EnumDatadogSiteSchema>

export const SksNodepoolTaintSchema = Schema.Struct({
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Nodepool taint value' }),
  effect: Schema.Literals(['NoExecute', 'NoSchedule', 'PreferNoSchedule']).annotate({
    description: 'Nodepool taint effect',
  }),
}).annotate({ description: 'Nodepool taint' })

export type SksNodepoolTaint = Schema.Schema.Type<typeof SksNodepoolTaintSchema>

export const DeployTargetSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Deploy Target ID' }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Deploy Target name' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['edge', 'dedicated']).annotate({ description: 'Deploy Target type' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Deploy Target description' }),
  ),
}).annotate({ description: 'Deploy target' })

export type DeployTarget = Schema.Schema.Type<typeof DeployTargetSchema>

export const RevisionStampSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp recording exactly when this specific revision iteration occurred.',
  }),
  seq: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Monotonically increasing sequencing value utilized for optimistic concurrency control locks.',
  }),
})

export type RevisionStamp = Schema.Schema.Type<typeof RevisionStampSchema>

export const TemplateSchema = Schema.Struct({
  'application-consistent-snapshot-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Template with Qemu Guest Agent installed for application consistent snapshot',
    }),
  ),
  maintainer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Template maintainer', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Template description' }),
  ),
  'ssh-key-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable SSH key-based login' }),
  ),
  family: Schema.optionalKey(
    Schema.String.annotate({ description: 'Template family', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Template name' }),
  ),
  'default-user': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Template default user' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'Template size' }),
  ),
  'password-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable password-based login' }),
  ),
  build: Schema.optionalKey(
    Schema.String.annotate({ description: 'Template build', readOnly: true }),
  ),
  checksum: Schema.optionalKey(Schema.String.annotate({ description: 'Template MD5 checksum' })),
  'boot-mode': Schema.optionalKey(
    Schema.Literals(['legacy', 'uefi']).annotate({ description: 'Boot mode (default: legacy)' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Template ID', readOnly: true }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(ZoneNameSchema).annotate({ description: 'Zones availability' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Template source URL' })),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Template version', readOnly: true }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Template creation date', readOnly: true }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['private', 'public']).annotate({
      description: 'Template visibility',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Instance template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const SshKeySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'SSH key name' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: 'SSH key fingerprint', readOnly: true }),
  ),
}).annotate({ description: 'SSH key' })

export type SshKey = Schema.Schema.Type<typeof SshKeySchema>

export const SnapshotRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Snapshot ID' }),
  ),
}).annotate({ description: 'Snapshot reference' })

export type SnapshotRef = Schema.Schema.Type<typeof SnapshotRefSchema>

export const InstanceSchema = Schema.Struct({
  'application-consistent-snapshot-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the instance will take application-consistent snapshots',
    }),
  ),
  'anti-affinity-groups': Schema.optionalKey(
    Schema.Array(AntiAffinityGroupRefSchema).annotate({
      description: 'Instance Anti-affinity Groups',
    }),
  ),
  'public-ip-assignment': Schema.optionalKey(
    PublicIpAssignmentSchema.annotate({ description: 'Instance public IP assignment' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
  'security-groups': Schema.optionalKey(
    Schema.Array(SecurityGroupRefSchema).annotate({ description: 'Instance Security Groups' }),
  ),
  'elastic-ips': Schema.optionalKey(
    Schema.Array(ElasticIpRefSchema).annotate({ description: 'Instance Elastic IPs' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Instance name' }),
  ),
  'instance-type': Schema.optionalKey(
    InstanceTypeSchema.annotate({ description: 'Instance Type' }),
  ),
  'private-networks': Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Private Network ID' }),
        ),
        'mac-address': Schema.optionalKey(
          Schema.String.annotate({ description: 'Private Network MAC address' }),
        ),
      }).annotate({ description: 'Private Network' }),
    ).annotate({ description: 'Instance Private Networks' }),
  ),
  template: Schema.optionalKey(TemplateSchema.annotate({ description: 'Instance Template' })),
  state: Schema.optionalKey(
    InstanceStateSchema.annotate({ description: 'Instance state', readOnly: true }),
  ),
  'secureboot-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the instance has secure boot enabled' }),
  ),
  'ssh-key': Schema.optionalKey(SshKeySchema.annotate({ description: 'Instance SSH Key' })),
  'user-data': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
  ),
  'mac-address': Schema.optionalKey(
    Schema.String.annotate({ description: 'Instance MAC address', readOnly: true }),
  ),
  manager: Schema.optionalKey(
    ManagerSchema.annotate({ description: 'Instance manager', readOnly: true }),
  ),
  'tpm-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the instance has tpm enabled' }),
  ),
  'deploy-target': Schema.optionalKey(
    DeployTargetRefSchema.annotate({ description: 'Instance Deploy Target' }),
  ),
  'ipv6-address': Schema.optionalKey(
    Schema.String.annotate({ description: 'Instance IPv6 address', readOnly: true }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance ID', readOnly: true }),
  ),
  snapshots: Schema.optionalKey(
    Schema.Array(SnapshotRefSchema).annotate({ description: 'Instance Snapshots' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(10n),
        Schema.isLessThanOrEqualToBigInt(51200n),
      )
      .annotate({ description: 'Instance disk size in GiB' }),
  ),
  'disk-encrypted': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the root volume of the instance is encrypted',
      readOnly: true,
    }),
  ),
  'ssh-keys': Schema.optionalKey(
    Schema.Array(SshKeySchema).annotate({ description: 'Instance SSH Keys' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Instance creation date', readOnly: true }),
  ),
  'public-ip': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({ description: 'Instance public IPv4 address', readOnly: true }),
  ),
}).annotate({ description: 'Instance' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const SnapshotSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Snapshot ID', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Snapshot name' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Snapshot creation date', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'snapshotting',
      'deleted',
      'exporting',
      'ready',
      'deleting',
      'error',
      'exported',
    ]).annotate({ description: 'Snapshot state' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(10n),
        Schema.isLessThanOrEqualToBigInt(51200n),
      )
      .annotate({ description: 'Snapshot size in GiB', readOnly: true }),
  ),
  export: Schema.optionalKey(
    Schema.Struct({
      'presigned-url': Schema.optionalKey(
        Schema.String.annotate({ description: 'Exported snapshot disk file pre-signed URL' }),
      ),
      md5sum: Schema.optionalKey(
        Schema.String.annotate({ description: 'Exported snapshot disk file MD5 checksum' }),
      ),
    }).annotate({ description: 'Exported snapshot information' }),
  ),
  instance: Schema.optionalKey(
    InstanceSchema.annotate({ description: 'Compute Instance snapshotted' }),
  ),
  'application-consistent': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the snapshot was taken using an application-consistent method',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Snapshot' })

export type Snapshot = Schema.Schema.Type<typeof SnapshotSchema>

export const DbaasClickhouseGrantedRoleSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Granted role name' }),
  uuid: Schema.optionalKey(Schema.String),
  'is-default': Schema.optionalKey(Schema.Boolean),
  'with-admin-option': Schema.optionalKey(Schema.Boolean),
})

export type DbaasClickhouseGrantedRole = Schema.Schema.Type<typeof DbaasClickhouseGrantedRoleSchema>

export const DbaasClickhouseRoleSchema = Schema.Struct({
  name: DbaasUserUsernameSchema.annotate({ description: 'Role name' }),
  uuid: Schema.optionalKey(Schema.String),
  privileges: Schema.optionalKey(Schema.Array(DbaasClickhouseRolePrivilegeSchema)),
  'granted-roles': Schema.optionalKey(Schema.Array(DbaasClickhouseGrantedRoleSchema)),
})

export type DbaasClickhouseRole = Schema.Schema.Type<typeof DbaasClickhouseRoleSchema>

export const DbaasClickhouseRolesSchema = Schema.Struct({
  roles: Schema.optionalKey(Schema.Array(DbaasClickhouseRoleSchema)),
})

export type DbaasClickhouseRoles = Schema.Schema.Type<typeof DbaasClickhouseRolesSchema>

export const ListVpcEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ description: 'VPC ID' })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'VPC name' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({ description: 'VPC description' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'VPC creation date' }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
}).annotate({ description: 'VPC' })

export type ListVpcEntry = Schema.Schema.Type<typeof ListVpcEntrySchema>

export const DbaasEndpointRsyslogSecretsSchema = Schema.Struct({
  ca: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16384, {
        expected: 'a string of at most 16384 characters',
      }),
    ).annotate({ description: 'PEM encoded CA certificate' }),
  ),
  cert: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16384, {
        expected: 'a string of at most 16384 characters',
      }),
    ).annotate({ description: 'PEM encoded client certificate' }),
  ),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16384, {
        expected: 'a string of at most 16384 characters',
      }),
    ).annotate({ description: 'PEM encoded client key' }),
  ),
})

export type DbaasEndpointRsyslogSecrets = Schema.Schema.Type<
  typeof DbaasEndpointRsyslogSecretsSchema
>

export const DbaasUserKafkaSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Kafka username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Kafka password' })),
  'access-cert': Schema.optionalKey(Schema.String.annotate({ description: 'Kafka certificate' })),
  'access-cert-expiry': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  'access-key': Schema.optionalKey(Schema.String.annotate({ description: 'Kafka access key' })),
}).annotate({ description: 'Kafka User secrets' })

export type DbaasUserKafkaSecrets = Schema.Schema.Type<typeof DbaasUserKafkaSecretsSchema>

export const DbaasEndpointPrometheusSecretsSchema = Schema.Struct({
  'basic-auth-password': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Prometheus basic authentication password' }),
  ),
})

export type DbaasEndpointPrometheusSecrets = Schema.Schema.Type<
  typeof DbaasEndpointPrometheusSecretsSchema
>

export const IamApiKeySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'IAM API Key name' })),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'IAM API Key' })),
  'role-id': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'IAM API Key Role ID' }),
  ),
}).annotate({ description: 'IAM API Key' })

export type IamApiKey = Schema.Schema.Type<typeof IamApiKeySchema>

export const EventSchema = Schema.Struct({
  'iam-user': Schema.optionalKey(
    UserSchema.annotate({ description: 'Details about the IAM User' }),
  ),
  'request-id': Schema.optionalKey(
    Schema.String.annotate({ description: 'Operation unique identifier' }),
  ),
  'iam-role': Schema.optionalKey(
    IamRoleSchema.annotate({ description: 'Details about the IAM Role' }),
  ),
  zone: Schema.optionalKey(Schema.String.annotate({ description: 'Operation targeted zone' })),
  'get-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Query string parameters (free form map)' }),
  ),
  'body-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Body parameters (free form map)' }),
  ),
  status: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'Operation HTTP status' }),
  ),
  'source-ip': Schema.optionalKey(Schema.String.annotate({ description: 'Client IP address' })),
  'iam-api-key': Schema.optionalKey(
    IamApiKeySchema.annotate({ description: 'Details about the IAM API Key' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Operation request URI' })),
  'elapsed-ms': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'Operation processing time' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time at which the event happened, millisecond resolution' }),
  ),
  'path-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'URI path parameters (free form map)' }),
  ),
  handler: Schema.optionalKey(Schema.String.annotate({ description: 'Operation handler name' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Operation message' })),
}).annotate({ description: 'A notable Mutation Event which happened on the infrastructure' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ImpactBreakdownSchema = Schema.Struct({
  impact: Schema.Record(Schema.String, ImpactValueWithUnitSchema),
  zones: Schema.Record(Schema.String, ZoneImpactSchema),
})

export type ImpactBreakdown = Schema.Schema.Type<typeof ImpactBreakdownSchema>

export const DbaasKafkaSchemaRegistryAclEntrySchema = Schema.Struct({
  id: Schema.optionalKey(DbaasKafkaAclIdSchema.annotate({ description: 'Kafka ACL ID' })),
  username: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Kafka username or username pattern' }),
  resource: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 249, {
      expected: 'a string of at most 249 characters',
    }),
  ).annotate({ description: 'Kafka Schema Registry name or pattern' }),
  permission: Schema.Literals(['schema_registry_read', 'schema_registry_write']).annotate({
    description: 'Kafka Schema Registry permission',
  }),
})

export type DbaasKafkaSchemaRegistryAclEntry = Schema.Schema.Type<
  typeof DbaasKafkaSchemaRegistryAclEntrySchema
>

export const EnumMysqlAuthenticationPluginSchema = Schema.Literals([
  'caching_sha2_password',
  'mysql_native_password',
])

export type EnumMysqlAuthenticationPlugin = Schema.Schema.Type<
  typeof EnumMysqlAuthenticationPluginSchema
>

export const GenerateDataKeyResponseSchema = Schema.Struct({
  plaintext: Schema.String.annotate({
    description:
      'The Base64-encoded raw symmetric data key payload. Expose only securely during active application setups.',
  }),
  ciphertext: Schema.String.annotate({
    description:
      'The identical symmetric data key, returned safely wrapped/encrypted using the designated root parent KMS key.',
  }),
})

export type GenerateDataKeyResponse = Schema.Schema.Type<typeof GenerateDataKeyResponseSchema>

export const AccessKeyOperationSchema = Schema.Struct({
  operation: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the operation' })),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags associated with the operation' }),
  ),
}).annotate({ description: 'Access key operation' })

export type AccessKeyOperation = Schema.Schema.Type<typeof AccessKeyOperationSchema>

export const RevealAiApiKeyResponseSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'Plaintext AI API key value' }),
}).annotate({ description: 'Reveal AI API key response' })

export type RevealAiApiKeyResponse = Schema.Schema.Type<typeof RevealAiApiKeyResponseSchema>

export const AccessKeySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'IAM Access Key name' })),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'IAM Access Key' })),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'IAM Access Key Secret', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['restricted', 'unrestricted']).annotate({
      description: 'IAM Access Key type',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    Schema.Literals(['v2', 'v1']).annotate({ description: 'IAM Access Key version' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'IAM Access Key tags' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'IAM Access Key operations' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(AccessKeyResourceSchema).annotate({ description: 'IAM Access Key Resources' }),
  ),
}).annotate({ description: 'IAM Access Key' })

export type AccessKey = Schema.Schema.Type<typeof AccessKeySchema>

export const DbaasClickhouseUserRoleSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  'with-admin-option': Schema.optionalKey(Schema.Boolean),
})

export type DbaasClickhouseUserRole = Schema.Schema.Type<typeof DbaasClickhouseUserRoleSchema>

export const ListAiApiKeysResponseSchema = Schema.Struct({
  'ai-api-keys': Schema.Array(ListAiApiKeysResponseEntrySchema),
}).annotate({
  description: 'List of AI API keys',
  jsonSchemaExamples: [
    {
      'ai-api-keys': [
        {
          'updated-at': '2026-03-25T10:00:00Z',
          name: 'default-public-key',
          scope: 'public',
          id: '11111111-1111-1111-1111-111111111111',
          'org-uuid': '22222222-2222-2222-2222-222222222222',
          'created-at': '2026-03-25T10:00:00Z',
        },
      ],
    },
  ],
})

export type ListAiApiKeysResponse = Schema.Schema.Type<typeof ListAiApiKeysResponseSchema>

export const DbaasClickhouseUserAclConfigSchema = Schema.Struct({
  username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
  uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  roles: Schema.optionalKey(Schema.Array(DbaasClickhouseUserRoleSchema)),
  privileges: Schema.optionalKey(Schema.Array(DbaasClickhouseUserPrivilegeSchema)),
})

export type DbaasClickhouseUserAclConfig = Schema.Schema.Type<
  typeof DbaasClickhouseUserAclConfigSchema
>

export const InstanceTypeEntrySchema = Schema.Struct({
  family: Schema.String.annotate({ description: 'GPU family name' }),
  authorized: Schema.Boolean.annotate({
    description: 'Whether this instance type is authorized based on server availability',
  }),
}).annotate({ description: 'Instance type with authorization status' })

export type InstanceTypeEntry = Schema.Schema.Type<typeof InstanceTypeEntrySchema>

export const ListAiInstanceTypesResponseSchema = Schema.Struct({
  'instance-types': Schema.Array(InstanceTypeEntrySchema),
}).annotate({ description: 'List of available instance types with authorization status' })

export type ListAiInstanceTypesResponse = Schema.Schema.Type<
  typeof ListAiInstanceTypesResponseSchema
>

export const DbaasEndpointOpensearchSecretsSchema = Schema.Struct({
  ca: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16384, {
        expected: 'a string of at most 16384 characters',
      }),
    ).annotate({ description: 'PEM encoded CA certificate' }),
  ),
})

export type DbaasEndpointOpensearchSecrets = Schema.Schema.Type<
  typeof DbaasEndpointOpensearchSecretsSchema
>

export const ErrorResponseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      'An absolute or relative URI reference pointing to human-readable documentation concerning the specific problem type encountered.',
  }),
  title: Schema.String.annotate({
    description:
      'A brief summary defining the class of failure, optimal for quick user interface groupings.',
  }),
  status: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(100),
    Schema.isLessThanOrEqualTo(599),
  ),
  detail: Schema.String.annotate({
    description:
      'A highly contextual, readable explanation breaking down explicitly what triggered this error scenario.',
  }),
}).annotate({ description: 'RFC 9457 Problem Details error response' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const JsonSchemaPglookoutSchema = Schema.Struct({
  max_failover_replication_time_lag: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(10),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(60)))
    .annotate({
      description:
        'Number of seconds of master unavailability before triggering database failover to standby',
    }),
}).annotate({ description: 'System-wide settings for pglookout.' })

export type JsonSchemaPglookout = Schema.Schema.Type<typeof JsonSchemaPglookoutSchema>

export const DbaasEndpointOpensearchInputUpdateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      ca: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded CA certificate' }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 12, {
            expected: 'a string of at least 12 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ description: 'OpenSearch connection URL' }),
      ),
      'index-prefix': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'OpenSearch index prefix' }),
      ),
      'index-days-max': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(10000n),
          )
          .annotate({ description: 'Maximum number of days of logs to keep' }),
      ),
      timeout: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(10n),
            Schema.isLessThanOrEqualToBigInt(120n),
          )
          .annotate({ description: 'OpenSearch request timeout limit' }),
      ),
    }),
  ),
})

export type DbaasEndpointOpensearchInputUpdate = Schema.Schema.Type<
  typeof DbaasEndpointOpensearchInputUpdateSchema
>

export const SuccessResponseSchema = Schema.Struct({
  status: Schema.Literals(['success', 'target-registered', 'already-applied']).pipe(
    Schema.withDecodingDefault(Effect.succeed('success')),
  ),
})

export type SuccessResponse = Schema.Schema.Type<typeof SuccessResponseSchema>

export const OrgConsumptionQuotaResponseSchema = Schema.Struct({
  'quota-uom-per-minute': Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
    }),
  ),
}).annotate({ description: 'Per-org Unit Of Measurement (UOM) consumption quota response' })

export type OrgConsumptionQuotaResponse = Schema.Schema.Type<
  typeof OrgConsumptionQuotaResponseSchema
>

export const SksAuditUpdateSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    SksAuditEndpointSchema.annotate({ description: 'Target Webserver URL' }),
  ),
  'bearer-token': Schema.optionalKey(
    SksAuditBearerTokenSchema.annotate({ description: 'Bearer token' }),
  ),
  'initial-backoff': Schema.optionalKey(
    SksAuditInitialBackoffSchema.annotate({ description: "Initial backoff (default '10s')" }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable or Disable Kubernetes Audit' }),
  ),
}).annotate({ description: 'Kubernetes Audit parameters' })

export type SksAuditUpdate = Schema.Schema.Type<typeof SksAuditUpdateSchema>

export const UpdateDeploymentRequestSchema = Schema.Struct({
  'inference-engine-version': Schema.optionalKey(InferenceEngineVersionSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Deployment name' }),
  ),
  'inference-engine-parameters': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional extra inference engine server CLI args',
    }),
  ),
}).annotate({ description: 'Update AI deployment' })

export type UpdateDeploymentRequest = Schema.Schema.Type<typeof UpdateDeploymentRequestSchema>

export const DbaasKafkaAclsSchema = Schema.Struct({
  'topic-acl': Schema.optionalKey(Schema.Array(DbaasKafkaTopicAclEntrySchema)),
  'schema-registry-acl': Schema.optionalKey(Schema.Array(DbaasKafkaSchemaRegistryAclEntrySchema)),
})

export type DbaasKafkaAcls = Schema.Schema.Type<typeof DbaasKafkaAclsSchema>

export const RateLimitedSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'The error message' })),
  retry_after: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The time in seconds to wait before the next request' }),
  ),
}).annotate({ description: 'Rate Limit' })

export type RateLimited = Schema.Schema.Type<typeof RateLimitedSchema>

export const DbaasDatabaseNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 40, {
    expected: 'a string of at most 40 characters',
  }),
)

export type DbaasDatabaseName = Schema.Schema.Type<typeof DbaasDatabaseNameSchema>

export const EnumPgPoolModeSchema = Schema.Literals(['transaction', 'statement', 'session'])

export type EnumPgPoolMode = Schema.Schema.Type<typeof EnumPgPoolModeSchema>

export const DbaasPgPoolUsernameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type DbaasPgPoolUsername = Schema.Schema.Type<typeof DbaasPgPoolUsernameSchema>

export const JsonSchemaTimescaledbSchema = Schema.Struct({
  max_background_workers: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4096),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(16)))
    .annotate({
      description:
        'The number of background workers for timescaledb operations. You should configure this setting to the sum of your number of databases and the total number of concurrent background workers you want running at any given point in time. Changing this parameter causes a service restart.',
      jsonSchemaExamples: [8],
    }),
}).annotate({ description: 'System-wide settings for the timescaledb extension' })

export type JsonSchemaTimescaledb = Schema.Schema.Type<typeof JsonSchemaTimescaledbSchema>

export const EnumPgSynchronousReplicationSchema = Schema.Literals(['quorum', 'off'])

export type EnumPgSynchronousReplication = Schema.Schema.Type<
  typeof EnumPgSynchronousReplicationSchema
>

export const DbaasServicePgSchema = Schema.Struct({
  'pgbouncer-settings': Schema.optionalKey(
    JsonSchemaPgbouncerSchema.annotate({ description: 'PGBouncer connection pooling settings' }),
  ),
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      uri: Schema.optionalKey(Schema.Array(Schema.String)),
      params: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.String))),
      standby: Schema.optionalKey(Schema.Array(Schema.String)),
      syncing: Schema.optionalKey(Schema.Array(Schema.String)),
    }).annotate({ description: 'PG connection information properties' }),
  ),
  'backup-schedule': Schema.optionalKey(
    Schema.Struct({
      'backup-hour': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(23n),
          )
          .annotate({
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          }),
      ),
      'backup-minute': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(59n),
          )
          .annotate({
            description:
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          }),
      ),
    }).annotate({ description: 'Backup schedule' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  'connection-pools': Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        'connection-uri': Schema.String.annotate({ description: 'Connection URI for the DB pool' }),
        database: DbaasDatabaseNameSchema.annotate({ description: 'Service database name' }),
        mode: EnumPgPoolModeSchema.annotate({ description: 'PGBouncer pool mode' }),
        name: DbaasPgPoolNameSchema.annotate({ description: 'Connection pool name' }),
        size: DbaasPgPoolSizeSchema.annotate({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }),
        username: DbaasPgPoolUsernameSchema.annotate({ description: 'Pool username' }),
      }),
    ).annotate({ description: 'PostgreSQL PGBouncer connection pools' }),
  ),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'timescaledb-settings': Schema.optionalKey(
    JsonSchemaTimescaledbSchema.annotate({
      description: 'TimescaleDB extension configuration values',
    }),
  ),
  databases: Schema.optionalKey(
    Schema.Array(DbaasDatabaseNameSchema).annotate({ description: 'List of PostgreSQL databases' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed CIDR address blocks for incoming connections',
    }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  'pgaudit-settings': Schema.optionalKey(
    JsonSchemaPgauditSchema.annotate({ description: 'PGAudit settings' }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  'synchronous-replication': Schema.optionalKey(
    EnumPgSynchronousReplicationSchema.annotate({
      description:
        'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
    }),
  ),
  'pglookout-settings': Schema.optionalKey(
    JsonSchemaPglookoutSchema.annotate({ description: 'PGLookout settings' }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'PostgreSQL version' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  'work-mem': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1024n),
      )
      .annotate({
        description:
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
      }),
  ),
  'shared-buffers-percentage': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(20n),
        Schema.isLessThanOrEqualToBigInt(60n),
      )
      .annotate({
        description:
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
      }),
  ),
  'pg-settings': Schema.optionalKey(
    JsonSchemaPgSchema.annotate({ description: 'PostgreSQL-specific settings' }),
  ),
  'max-connections': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({ description: 'Maximum number of connections allowed to an instance' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.String.annotate({ description: 'Account type' }),
        username: Schema.String.annotate({ description: 'Account username' }),
        password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Account password. A missing field indicates a user overridden password.',
          }),
        ),
        'allow-replication': Schema.optionalKey(Schema.Boolean),
      }).annotate({ description: 'List of service users' }),
    ).annotate({ description: 'List of service users' }),
  ),
})

export type DbaasServicePg = Schema.Schema.Type<typeof DbaasServicePgSchema>

export const EncryptRequestSchema = Schema.Struct({
  'encryption-context': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
    }),
  ),
  plaintext: Schema.String.annotate({
    description: 'The Base64-encoded plaintext data you wish to encrypt.',
  }),
})

export type EncryptRequest = Schema.Schema.Type<typeof EncryptRequestSchema>

export const EnvImpactReportSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Array(EnvMetadataEntrySchema).annotate({ description: 'Metadata' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(EnvProductSchema).annotate({ description: 'Products' }),
  ),
})

export type EnvImpactReport = Schema.Schema.Type<typeof EnvImpactReportSchema>

export const SksOidcSchema = Schema.Struct({
  'client-id': Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'OpenID client ID' }),
  'issuer-url': Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'OpenID provider URL' }),
  'username-claim': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'JWT claim to use as the user name' }),
  ),
  'username-prefix': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Prefix prepended to username claims' }),
  ),
  'groups-claim': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: "JWT claim to use as the user's group" }),
  ),
  'groups-prefix': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Prefix prepended to group claims' }),
  ),
  'required-claim': Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A key value map that describes a required claim in the ID Token',
    }),
  ),
}).annotate({ description: 'SKS Cluster OpenID config map' })

export type SksOidc = Schema.Schema.Type<typeof SksOidcSchema>

export const DbaasTaskSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  'create-time': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  result: Schema.optionalKey(Schema.String),
  'result-codes': Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String),
        dbname: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  success: Schema.optionalKey(Schema.Boolean),
  'task-type': Schema.optionalKey(Schema.String),
})

export type DbaasTask = Schema.Schema.Type<typeof DbaasTaskSchema>

export const DbaasEndpointRsyslogOptionalFieldsSchema = Schema.Struct({
  server: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Rsyslog server IP address or hostname' }),
  ),
  port: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(65535n),
      )
      .annotate({ description: 'Rsyslog server port' }),
  ),
  tls: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Require TLS' })),
  format: Schema.optionalKey(EnumRsyslogFormatSchema.annotate({ description: 'Message format' })),
  logline: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[ -~\t]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({ description: 'Custom syslog message format' }),
  ),
  sd: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Structured data block for log message' }),
  ),
  'max-message-size': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(2048n),
        Schema.isLessThanOrEqualToBigInt(2147483647n),
      )
      .annotate({ description: 'Rsyslog max message size' }),
  ),
})

export type DbaasEndpointRsyslogOptionalFields = Schema.Schema.Type<
  typeof DbaasEndpointRsyslogOptionalFieldsSchema
>

export const OperationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Operation ID', readOnly: true }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
      'incorrect',
      'unknown',
      'unavailable',
      'forbidden',
      'busy',
      'fault',
      'partial',
      'not-found',
      'interrupted',
      'unsupported',
      'conflict',
    ]).annotate({ description: 'Operation failure reason', readOnly: true }),
  ),
  reference: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Reference ID' }),
      ),
      link: Schema.optionalKey(
        Schema.String.annotate({ description: 'Link to the referenced resource', readOnly: true }),
      ),
      command: Schema.optionalKey(Schema.String.annotate({ description: 'Command name' })),
    }).annotate({ description: 'Related resource reference', readOnly: true }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Operation message', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['failure', 'pending', 'success', 'timeout']).annotate({
      description: 'Operation status',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const IamApiKeyCreatedSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'IAM API Key name' })),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'IAM API Key' })),
  secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'IAM API Key Secret', readOnly: true }),
  ),
  'role-id': Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'IAM API Key Role ID' }),
  ),
}).annotate({ description: 'IAM API Key' })

export type IamApiKeyCreated = Schema.Schema.Type<typeof IamApiKeyCreatedSchema>

export const GetDeploymentResponseSchema = Schema.Struct({
  'gpu-count': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .annotate({ description: 'Number of GPUs' }),
  ),
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Update time', readOnly: true }),
  ),
  'deployment-url': Schema.String.annotate({ description: 'Deployment inference endpoint URL' }),
  'service-level': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Service level' }),
  ),
  'inference-engine-version': Schema.optionalKey(InferenceEngineVersionSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Deployment name' }),
  state: Schema.Literals([
    'ready',
    'creating',
    'preparing',
    'error',
    'deploying',
    'scaling',
    'updating',
  ]).annotate({ description: 'Deployment state' }),
  'gpu-type': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'GPU type family' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Deployment ID', readOnly: true }),
  ),
  replicas: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of replicas (>=0)' }),
  ),
  'state-details': Schema.optionalKey(
    Schema.String.annotate({ description: 'Deployment state details' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation time', readOnly: true }),
  ),
  visibility: Schema.Literals(['public', 'private']).annotate({
    description:
      "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
  }),
  'inference-engine-parameters': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional extra inference engine server CLI args',
    }),
  ),
  model: ModelRefSchema,
}).annotate({ description: 'AI deployment' })

export type GetDeploymentResponse = Schema.Schema.Type<typeof GetDeploymentResponseSchema>

export const ListRouteEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Route ID' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals(['Subnet', 'Vpc']).annotate({ description: 'Route kind' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({ description: 'Route description' }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({ description: 'Route destination CIDR' }),
  ),
  target: Schema.optionalKey(Schema.String.annotate({ description: 'Route target' })),
}).annotate({ description: 'Route' })

export type ListRouteEntry = Schema.Schema.Type<typeof ListRouteEntrySchema>

export const LiveBalanceSchema = Schema.Struct({
  balance: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Organization live balance', readOnly: true }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization currency', readOnly: true }),
  ),
}).annotate({ description: 'Live balance' })

export type LiveBalance = Schema.Schema.Type<typeof LiveBalanceSchema>

export const ReplicaStateSchema = Schema.Struct({
  zone: Schema.String.annotate({
    description: 'The destination target zone tracking this specific replica instance.',
  }),
  'last-applied-watermark': Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The latest logical sequence number or state watermark successfully synced to this regional replica.',
  }),
  'last-failure': Schema.optionalKey(ReplicaFailureSchema),
})

export type ReplicaState = Schema.Schema.Type<typeof ReplicaStateSchema>

export const ReverseDnsRecordSchema = Schema.Struct({
  'domain-name': Schema.optionalKey(DomainNameSchema),
})

export type ReverseDnsRecord = Schema.Schema.Type<typeof ReverseDnsRecordSchema>

export const EnumMigrationStatusSchema = Schema.Literals(['running', 'syncing', 'failed', 'done'])

export type EnumMigrationStatus = Schema.Schema.Type<typeof EnumMigrationStatusSchema>

export const DbaasMigrationStatusSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message in case that migration has failed' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Migration method. Empty in case of multiple methods or error',
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Migration status' })),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        dbname: Schema.optionalKey(Schema.String.annotate({ description: 'Migrated db name' })),
        error: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Error message in case that migration has failed',
          }),
        ),
        method: Schema.optionalKey(Schema.String.annotate({ description: 'Migration method' })),
        status: Schema.optionalKey(
          EnumMigrationStatusSchema.annotate({ description: 'Migration status' }),
        ),
      }),
    ).annotate({ description: 'Migration status per database' }),
  ),
})

export type DbaasMigrationStatus = Schema.Schema.Type<typeof DbaasMigrationStatusSchema>

export const ReEncryptResponseSchema = Schema.Struct({
  ciphertext: Schema.String.annotate({
    description:
      'The new Base64-encoded ciphertext block safely wrapped by the chosen destination key parameters.',
  }),
})

export type ReEncryptResponse = Schema.Schema.Type<typeof ReEncryptResponseSchema>

export const DecryptRequestSchema = Schema.Struct({
  'encryption-context': Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
    }),
  ),
  ciphertext: Schema.String.annotate({
    description: 'The Base64-encoded ciphertext payload to be decrypted.',
  }),
})

export type DecryptRequest = Schema.Schema.Type<typeof DecryptRequestSchema>

export const UpdateAiApiKeyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'Human-readable name for the AI API key' }),
    ),
    scope: Schema.optionalKey(
      Schema.String.annotate({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'Request to update an AI API key (at least one property required)' })

export type UpdateAiApiKeyRequest = Schema.Schema.Type<typeof UpdateAiApiKeyRequestSchema>

export const DbaasServiceThanosSchema = Schema.Struct({
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      'query-frontend-uri': Schema.optionalKey(Schema.String),
      'query-uri': Schema.optionalKey(Schema.String),
      'receiver-remote-write-uri': Schema.optionalKey(Schema.String),
      'ruler-uri': Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Thanos connection information properties' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed CIDR address blocks for incoming connections',
    }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        ssl: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          }),
        ),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  'thanos-settings': Schema.optionalKey(
    JsonSchemaThanosSchema.annotate({ description: 'Thanos specific settings' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        password: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'List of service users' }),
  ),
})

export type DbaasServiceThanos = Schema.Schema.Type<typeof DbaasServiceThanosSchema>

export const DbaasEndpointElasticsearchSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 12, {
      expected: 'a string of at least 12 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({ description: 'Elasticsearch connection URL' }),
  'index-prefix': Schema.String.check(
    Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({ description: 'Elasticsearch index prefix' }),
  'index-days-max': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(10000n),
      )
      .annotate({ description: 'Maximum number of days of logs to keep' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(10n),
        Schema.isLessThanOrEqualToBigInt(120n),
      )
      .annotate({ description: 'Elasticsearch request timeout limit' }),
  ),
})

export type DbaasEndpointElasticsearch = Schema.Schema.Type<typeof DbaasEndpointElasticsearchSchema>

export const DbaasClickhouseUserRoleInputSchema = Schema.Struct({
  uuid: Schema.String.check(Schema.isUUID()).annotate({ description: 'Role UUID' }),
})

export type DbaasClickhouseUserRoleInput = Schema.Schema.Type<
  typeof DbaasClickhouseUserRoleInputSchema
>

export const DecryptResponseSchema = Schema.Struct({
  plaintext: Schema.String.annotate({
    description: 'The recovered Base64-encoded original plaintext payload.',
  }),
})

export type DecryptResponse = Schema.Schema.Type<typeof DecryptResponseSchema>

export const ScheduleKmsKeyDeletionRequestSchema = Schema.Struct({
  'delay-days': Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(7),
    Schema.isLessThanOrEqualTo(30),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'Number of days to wait until deletion is final.' }),
})

export type ScheduleKmsKeyDeletionRequest = Schema.Schema.Type<
  typeof ScheduleKmsKeyDeletionRequestSchema
>

export const DbaasDatadogTagSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Optional tag explanation' }),
  ),
  tag: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'Tag value' }),
})

export type DbaasDatadogTag = Schema.Schema.Type<typeof DbaasDatadogTagSchema>

export const DbaasExternalEndpointDatadogOutputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'External integration endpoint name' }),
  ),
  type: Schema.optionalKey(
    EnumExternalEndpointTypesSchema.annotate({ description: 'External integration endpoint type' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'External integration endpoint id',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      site: Schema.optionalKey(
        EnumDatadogSiteSchema.annotate({
          description: 'Datadog intake site. Defaults to datadoghq.com',
        }),
      ),
      'datadog-tags': Schema.optionalKey(
        Schema.Array(DbaasDatadogTagSchema).annotate({
          description: 'Custom tags provided by user',
        }),
      ),
      'disable-consumer-stats': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-check-instances': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(100n),
          )
          .annotate({
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
      ),
      'kafka-consumer-stats-timeout': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(2n),
            Schema.isLessThanOrEqualToBigInt(300n),
          )
          .annotate({
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
      ),
      'max-partition-contexts': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(200n),
            Schema.isLessThanOrEqualToBigInt(200000n),
          )
          .annotate({
            description:
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          }),
      ),
    }).annotate({ description: 'External integration DataDog configuration' }),
  ),
})

export type DbaasExternalEndpointDatadogOutput = Schema.Schema.Type<
  typeof DbaasExternalEndpointDatadogOutputSchema
>

export const EmptySchema = Schema.Struct({}).annotate({ description: 'An empty map response' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ListModelsResponseEntrySchema = Schema.Struct({
  'updated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update time', readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Model name' }),
  state: Schema.Literals(['ready', 'creating', 'downloading', 'error', 'created']).annotate({
    description: 'Model state',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Model ID', readOnly: true }),
  'model-size': Schema.Union([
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
    .annotate({ description: 'Model size in bytes' }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation time', readOnly: true }),
}).annotate({ description: 'AI model' })

export type ListModelsResponseEntry = Schema.Schema.Type<typeof ListModelsResponseEntrySchema>

export const ListModelsResponseSchema = Schema.Struct({
  models: Schema.Array(ListModelsResponseEntrySchema),
}).annotate({ description: 'AI model list' })

export type ListModelsResponse = Schema.Schema.Type<typeof ListModelsResponseSchema>

export const InstancePoolRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance Pool ID' }),
  ),
}).annotate({ description: 'Target Instance Pool' })

export type InstancePoolRef = Schema.Schema.Type<typeof InstancePoolRefSchema>

export const SosBucketUsageSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'SOS Bucket name' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'SOS Bucket creation date', readOnly: true }),
  ),
  'zone-name': Schema.optionalKey(
    ZoneNameSchema.annotate({ description: 'SOS Bucket zone', readOnly: true }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'SOS Bucket size in B', readOnly: true }),
  ),
}).annotate({ description: 'SOS Bucket usage' })

export type SosBucketUsage = Schema.Schema.Type<typeof SosBucketUsageSchema>

export const KubeletImageGcSchema = Schema.Struct({
  'high-threshold': Schema.optionalKey(
    Schema.Union([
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
  ),
  'low-threshold': Schema.optionalKey(
    Schema.Union([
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
  ),
  'min-age': Schema.optionalKey(Schema.String),
}).annotate({ description: 'Kubelet image GC options' })

export type KubeletImageGc = Schema.Schema.Type<typeof KubeletImageGcSchema>

export const DbaasEndpointDatadogInputCreateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      'datadog-api-key': Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9]{1,256}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ description: 'Datadog API key' }),
      site: EnumDatadogSiteSchema.annotate({
        description: 'Datadog intake site. Defaults to datadoghq.com',
      }),
      'datadog-tags': Schema.optionalKey(
        Schema.Array(DbaasDatadogTagSchema).annotate({
          description: 'Custom tags provided by user',
        }),
      ),
      'disable-consumer-stats': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-check-instances': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(100n),
          )
          .annotate({
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
      ),
      'kafka-consumer-stats-timeout': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(2n),
            Schema.isLessThanOrEqualToBigInt(300n),
          )
          .annotate({
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
      ),
      'max-partition-contexts': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(200n),
            Schema.isLessThanOrEqualToBigInt(200000n),
          )
          .annotate({
            description:
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          }),
      ),
    }),
  ),
})

export type DbaasEndpointDatadogInputCreate = Schema.Schema.Type<
  typeof DbaasEndpointDatadogInputCreateSchema
>

export const CreateKmsKeyRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'A human-readable display name uniquely identifying the KMS key within the tenant space.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  usage: Schema.Literal('encrypt-decrypt').pipe(
    Schema.withDecodingDefault(Effect.succeed('encrypt-decrypt')),
  ),
  'multi-zone': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'True if this is a multi-zone key.',
  }),
})

export type CreateKmsKeyRequest = Schema.Schema.Type<typeof CreateKmsKeyRequestSchema>

export const DbaasUserMysqlSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'MySQL username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'MySQL password' })),
}).annotate({ description: 'MySQL User secrets' })

export type DbaasUserMysqlSecrets = Schema.Schema.Type<typeof DbaasUserMysqlSecretsSchema>

export const ListDeploymentsResponseEntrySchema = Schema.Struct({
  'gpu-count': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .annotate({ description: 'Number of GPUs' }),
  ),
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Update time', readOnly: true }),
  ),
  'deployment-url': Schema.String.annotate({ description: 'Deployment inference endpoint URL' }),
  'service-level': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Service level' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Deployment name' }),
  state: Schema.Literals([
    'ready',
    'creating',
    'preparing',
    'error',
    'deploying',
    'scaling',
    'updating',
  ]).annotate({ description: 'Deployment state' }),
  'gpu-type': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'GPU type family' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Deployment ID', readOnly: true }),
  ),
  replicas: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of replicas (>=0)' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation time', readOnly: true }),
  ),
  visibility: Schema.Literals(['public', 'private']).annotate({
    description:
      "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
  }),
  model: ModelRefSchema,
}).annotate({ description: 'AI deployment' })

export type ListDeploymentsResponseEntry = Schema.Schema.Type<
  typeof ListDeploymentsResponseEntrySchema
>

export const DbaasEndpointElasticsearchSecretsSchema = Schema.Struct({
  ca: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16384, {
        expected: 'a string of at most 16384 characters',
      }),
    ).annotate({ description: 'PEM encoded CA certificate' }),
  ),
})

export type DbaasEndpointElasticsearchSecrets = Schema.Schema.Type<
  typeof DbaasEndpointElasticsearchSecretsSchema
>

export const NetworkingSchema = Schema.Struct({
  'cluster-cidr': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CIDR Range for Pods in cluster. This must not overlap with any IP ranges assigned to pods. Max of two, comma-separated, dual-stack CIDRs is allowed.\n              If not specified, defaults to 192.168.0.0/16.',
    }),
  ),
  'service-cluster-ip-range': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CIDR range for service cluster IPs. This must not overlap with any IP ranges assigned to nodes or pods. Max of two, comma-separated, dual-stack CIDRs is allowed. The IPv6 range must be no larger than a /108 (upstream Kubernetes apiserver limit).\n              If not specified, defaults to 10.96.0.0/12.',
    }),
  ),
  'node-cidr-mask-size-ipv4': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 24',
      }),
  ),
  'node-cidr-mask-size-ipv6': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanBigInt(0n),
      )
      .annotate({
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 64',
      }),
  ),
}).annotate({ description: 'EXPERIMENTAL: Cluster networking configuration.' })

export type Networking = Schema.Schema.Type<typeof NetworkingSchema>

export const DbaasUserGrafanaSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Grafana username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Grafana password' })),
}).annotate({ description: 'Grafana User secrets' })

export type DbaasUserGrafanaSecrets = Schema.Schema.Type<typeof DbaasUserGrafanaSecretsSchema>

export const SksClusterLabelsSchema = Schema.Record(Schema.String, Schema.String)

export type SksClusterLabels = Schema.Schema.Type<typeof SksClusterLabelsSchema>

export const SksNodepoolTaintsSchema = Schema.Record(Schema.String, SksNodepoolTaintSchema)

export type SksNodepoolTaints = Schema.Schema.Type<typeof SksNodepoolTaintsSchema>

export const SksNodepoolSchema = Schema.Struct({
  'anti-affinity-groups': Schema.optionalKey(
    Schema.Array(AntiAffinityGroupRefSchema)
      .check(Schema.isMaxLength(8), Schema.isUnique())
      .annotate({ description: 'Nodepool Anti-affinity Groups' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Nodepool description' }),
  ),
  'public-ip-assignment': Schema.optionalKey(
    Schema.Literals(['inet4', 'dual']).annotate({
      description:
        'Nodepool public IP assignment of the Instances:\n\n* IPv4 (`inet4`) addressing only;\n* IPv4 and IPv6 (`dual`) addressing.',
    }),
  ),
  labels: Schema.optionalKey(SksNodepoolLabelsSchema.annotate({ description: 'Nodepool labels' })),
  taints: Schema.optionalKey(SksNodepoolTaintsSchema.annotate({ description: 'Nodepool taints' })),
  'security-groups': Schema.optionalKey(
    Schema.Array(SecurityGroupRefSchema)
      .check(Schema.isMaxLength(16), Schema.isUnique())
      .annotate({ description: 'Nodepool Security Groups' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Nodepool name' }),
  ),
  'instance-type': Schema.optionalKey(
    InstanceTypeRefSchema.annotate({ description: 'Nodepool Instances type' }),
  ),
  'private-networks': Schema.optionalKey(
    Schema.Array(PrivateNetworkRefSchema)
      .check(Schema.isMaxLength(16), Schema.isUnique())
      .annotate({ description: 'Nodepool Private Networks' }),
  ),
  template: Schema.optionalKey(
    TemplateRefSchema.annotate({ description: 'Nodepool Instance template', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'renewing-token',
      'creating',
      'deleting',
      'running',
      'degraded',
      'scaling',
      'updating',
      'error',
    ]).annotate({ description: 'Nodepool state', readOnly: true }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of instances' }),
  ),
  'kubelet-image-gc': Schema.optionalKey(
    KubeletImageGcSchema.annotate({ description: 'Kubelet image GC options' }),
  ),
  'instance-pool': Schema.optionalKey(
    InstancePoolRefSchema.annotate({
      description: 'Instance Pool managed by the Nodepool',
      readOnly: true,
    }),
  ),
  'instance-prefix': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description:
        'The instances created by the Nodepool will be prefixed with this value (default: pool)',
    }),
  ),
  'deploy-target': Schema.optionalKey(
    DeployTargetRefSchema.annotate({ description: 'Instance Pool Deploy Target' }),
  ),
  addons: Schema.optionalKey(
    Schema.Array(Schema.Literal('storage-lvm'))
      .check(Schema.isUnique())
      .annotate({ description: 'Nodepool addons' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Nodepool ID', readOnly: true }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(20n),
        Schema.isLessThanOrEqualToBigInt(51200n),
      )
      .annotate({ description: 'Nodepool instances disk size in GiB' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Nodepool version', readOnly: true }),
  ),
  'nvidia-mig-profiles': Schema.optionalKey(
    NvidiaMigProfilesSchema.annotate({ description: 'Nvidia MIG Profiles' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Nodepool creation date', readOnly: true }),
  ),
}).annotate({ description: 'SKS Nodepool' })

export type SksNodepool = Schema.Schema.Type<typeof SksNodepoolSchema>

export const SksAuditSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    SksAuditEndpointSchema.annotate({ description: 'Target Webserver URL' }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
  'initial-backoff': Schema.optionalKey(
    SksAuditInitialBackoffSchema.annotate({ description: "Initial Backoff (default '10s')" }),
  ),
}).annotate({ description: 'Kubernetes Audit parameters' })

export type SksAudit = Schema.Schema.Type<typeof SksAuditSchema>

export const SksClusterSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Cluster description' }),
  ),
  labels: Schema.optionalKey(SksClusterLabelsSchema.annotate({ description: 'Cluster labels' })),
  cni: Schema.optionalKey(
    Schema.Literals(['calico', 'cilium']).annotate({ description: 'Cluster CNI' }),
  ),
  'auto-upgrade': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable auto upgrade of the control plane to the latest patch version available',
    }),
  ),
  oidc: Schema.optionalKey(
    Schema.NullOr(SksOidcSchema).annotate({ description: 'Cluster OpenID configmap' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Cluster name' }),
  ),
  'enable-operators-ca': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to add operators certificate authority (CA) as part of trusted CAs for the API server.',
    }),
  ),
  'default-security-group-id': Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Cluster default Security Group ID',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'rotating-csi-credentials',
      'rotating-ccm-credentials',
      'creating',
      'upgrading',
      'deleting',
      'running',
      'suspending',
      'updating',
      'error',
      'rotating-karpenter-credentials',
      'resuming',
    ]).annotate({ description: 'Cluster state', readOnly: true }),
  ),
  'enable-kube-proxy': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether to deploy the Kubernetes network proxy.',
    }),
  ),
  nodepools: Schema.optionalKey(
    Schema.Array(SksNodepoolSchema)
      .check(Schema.isMaxLength(16), Schema.isUnique())
      .annotate({ description: 'Cluster Nodepools', readOnly: true }),
  ),
  level: Schema.optionalKey(
    Schema.Literals(['starter', 'pro']).annotate({ description: 'Cluster level' }),
  ),
  'feature-gates': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of Kubernetes-only Alpha features to enable for API server component',
    }),
  ),
  addons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'exoscale-cloud-controller',
        'exoscale-container-storage-interface',
        'metrics-server',
        'karpenter',
      ]),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'Cluster addons' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Cluster ID', readOnly: true }),
  ),
  audit: Schema.optionalKey(SksAuditSchema.annotate({ description: 'Kubernetes Audit' })),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Control plane Kubernetes version' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Cluster creation date', readOnly: true }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cluster endpoint', readOnly: true }),
  ),
}).annotate({ description: 'SKS Cluster' })

export type SksCluster = Schema.Schema.Type<typeof SksClusterSchema>

export const DbaasValkeyUserSchema = Schema.Struct({
  username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
  type: Schema.optionalKey(Schema.String),
  'access-control': Schema.optionalKey(DbaasValkeyUserAccessControlSchema),
})

export type DbaasValkeyUser = Schema.Schema.Type<typeof DbaasValkeyUserSchema>

export const DbaasValkeyUsersSchema = Schema.Struct({
  users: Schema.optionalKey(Schema.Array(DbaasValkeyUserSchema)),
})

export type DbaasValkeyUsers = Schema.Schema.Type<typeof DbaasValkeyUsersSchema>

export const BlockStorageVolumeRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Block storage volume ID' }),
  ),
}).annotate({ description: 'Target block storage volume' })

export type BlockStorageVolumeRef = Schema.Schema.Type<typeof BlockStorageVolumeRefSchema>

export const ScaleDeploymentRequestSchema = Schema.Struct({
  replicas: Schema.Union([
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
    .annotate({ description: 'Number of replicas (>=0)' }),
}).annotate({ description: 'Scale AI deployment' })

export type ScaleDeploymentRequest = Schema.Schema.Type<typeof ScaleDeploymentRequestSchema>

export const DbaasIntegrationTypeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the integration.' })),
  'source-description': Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the source service types.' }),
  ),
  'source-service-types': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of the source service types the integration supports.',
    }),
  ),
  'dest-description': Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the destination service types.' }),
  ),
  'dest-service-types': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of the destination service types the integration supports.',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      properties: Schema.optionalKey(Schema.Struct({})),
      additionalProperties: Schema.optionalKey(Schema.Boolean),
      type: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'A JSON schema of additional settings of the integration.' }),
  ),
})

export type DbaasIntegrationType = Schema.Schema.Type<typeof DbaasIntegrationTypeSchema>

export const DbaasEndpointDatadogCommonSchema = Schema.Struct({
  'datadog-tags': Schema.optionalKey(
    Schema.Array(DbaasDatadogTagSchema).annotate({ description: 'Custom tags provided by user' }),
  ),
  'disable-consumer-stats': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
    }),
  ),
  'kafka-consumer-check-instances': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(100n),
      )
      .annotate({
        description:
          'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
      }),
  ),
  'kafka-consumer-stats-timeout': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(2n),
        Schema.isLessThanOrEqualToBigInt(300n),
      )
      .annotate({
        description:
          'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
      }),
  ),
  'max-partition-contexts': Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(200n),
        Schema.isLessThanOrEqualToBigInt(200000n),
      )
      .annotate({
        description:
          'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
      }),
  ),
})

export type DbaasEndpointDatadogCommon = Schema.Schema.Type<typeof DbaasEndpointDatadogCommonSchema>

export const KeyMaterialSchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The incremental index tracing internal key rotation cycles for the key material.',
  }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC date-time indicating when this particular generation of physical cryptographic material was seeded.',
  }),
  automatic: Schema.Boolean.annotate({
    description:
      'A boolean flag indicating whether this specific material version was created during an automated system rotation window.',
  }),
})

export type KeyMaterial = Schema.Schema.Type<typeof KeyMaterialSchema>

export const ListKmsKeysResponseEntrySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.String.annotate({ description: 'The display name of the KMS key.' }),
  'multi-zone': Schema.Boolean.annotate({ description: 'True if this is a multi-zone key.' }),
  source: Schema.Literal('exoscale-kms'),
  usage: Schema.String.annotate({
    description: 'The cryptographic operation constraints allowed on this key.',
  }),
  status: Schema.Literals(['enabled', 'disabled', 'pending-deletion']),
  'status-since': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The precise time when the key entered its current configuration phase.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The globally unique identifier (UUID) tracking this key entity.',
  }),
  replicas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array tracking target zones currently maintaining copies of this item.',
    }),
  ),
  material: KeyMaterialSchema,
  'origin-zone': Schema.String.annotate({ description: 'The creation zone of the KMS key.' }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
  }),
})

export type ListKmsKeysResponseEntry = Schema.Schema.Type<typeof ListKmsKeysResponseEntrySchema>

export const RotateAiApiKeyResponseSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'Plaintext AI API key value' }),
}).annotate({ description: 'Rotate AI API key response' })

export type RotateAiApiKeyResponse = Schema.Schema.Type<typeof RotateAiApiKeyResponseSchema>

export const EnumIntegrationTypesSchema = Schema.Literals(['datasource', 'logs', 'metrics'])

export type EnumIntegrationTypes = Schema.Schema.Type<typeof EnumIntegrationTypesSchema>

export const DbaasIntegrationSettingsDatadogSchema = Schema.Struct({
  'datadog-dbm-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Database monitoring: view query metrics, explain plans, and execution details. Correlate queries with host metrics.',
    }),
  ),
  'datadog-pgbouncer-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Integrate PgBouncer with Datadog to track connection pool metrics and monitor application traffic.',
    }),
  ),
})

export type DbaasIntegrationSettingsDatadog = Schema.Schema.Type<
  typeof DbaasIntegrationSettingsDatadogSchema
>

export const DbaasServiceGrafanaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'DbaaS service description' }),
  ),
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      uri: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Grafana connection information properties' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'grafana-settings': Schema.optionalKey(
    JsonSchemaGrafanaSchema.annotate({ description: 'Grafana specific settings' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed CIDR address blocks for incoming connections',
    }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Grafana version' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        password: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'List of service users' }),
  ),
})

export type DbaasServiceGrafana = Schema.Schema.Type<typeof DbaasServiceGrafanaSchema>

export const EnumOpensearchRulePermissionSchema = Schema.Literals([
  'admin',
  'read',
  'deny',
  'readwrite',
  'write',
])

export type EnumOpensearchRulePermission = Schema.Schema.Type<
  typeof EnumOpensearchRulePermissionSchema
>

export const SecurityGroupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Security Group ID',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Security Group name' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Security Group description' }),
  ),
  'external-sources': Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .annotate({ description: 'Security Group external sources' }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(SecurityGroupRuleSchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Security Group rules', writeOnly: true }),
  ),
}).annotate({ description: 'Security Group' })

export type SecurityGroup = Schema.Schema.Type<typeof SecurityGroupSchema>

export const ZoneSchema = Schema.Struct({
  name: Schema.optionalKey(
    ZoneNameSchema.annotate({ description: 'Zone short name', readOnly: true }),
  ),
  'api-endpoint': Schema.optionalKey(
    Schema.String.annotate({ description: 'Zone API endpoint', readOnly: true }),
  ),
  'sos-endpoint': Schema.optionalKey(
    Schema.String.annotate({ description: 'Zone SOS endpoint', readOnly: true }),
  ),
}).annotate({ description: 'Zone' })

export type Zone = Schema.Schema.Type<typeof ZoneSchema>

export const DbaasMysqlUserPasswordSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9!#%^*_+={}()<>|.,;~?-]+$/),
  Schema.makeFilter((input) => [...input].length >= 8, {
    expected: 'a string of at least 8 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type DbaasMysqlUserPassword = Schema.Schema.Type<typeof DbaasMysqlUserPasswordSchema>

export const DbaasOpensearchAclConfigSchema = Schema.Struct({
  acls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              index: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 249, {
                  expected: 'a string of at most 249 characters',
                }),
              ).annotate({ description: 'OpenSearch index pattern' }),
              permission: Schema.optionalKey(
                EnumOpensearchRulePermissionSchema.annotate({
                  description: 'OpenSearch permission',
                }),
              ),
            }),
          ),
        ),
        username: Schema.optionalKey(DbaasUserUsernameSchema),
      }),
    ).annotate({ description: 'List of OpenSearch ACLs' }),
  ),
  'acl-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
    }),
  ),
  'extended-acl-enabled': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
    }),
  ),
})

export type DbaasOpensearchAclConfig = Schema.Schema.Type<typeof DbaasOpensearchAclConfigSchema>

export const DbaasEndpointDatadogInputUpdateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      'datadog-api-key': Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9]{1,256}$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ description: 'Datadog API key' }),
      site: Schema.optionalKey(
        EnumDatadogSiteSchema.annotate({
          description: 'Datadog intake site. Defaults to datadoghq.com',
        }),
      ),
      'datadog-tags': Schema.optionalKey(
        Schema.Array(DbaasDatadogTagSchema).annotate({
          description: 'Custom tags provided by user',
        }),
      ),
      'disable-consumer-stats': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-check-instances': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(100n),
          )
          .annotate({
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
      ),
      'kafka-consumer-stats-timeout': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(2n),
            Schema.isLessThanOrEqualToBigInt(300n),
          )
          .annotate({
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
      ),
      'max-partition-contexts': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(200n),
            Schema.isLessThanOrEqualToBigInt(200000n),
          )
          .annotate({
            description:
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          }),
      ),
    }),
  ),
})

export type DbaasEndpointDatadogInputUpdate = Schema.Schema.Type<
  typeof DbaasEndpointDatadogInputUpdateSchema
>

export const IngestMeteringRequestSchema = Schema.Struct({
  'flush-id': Schema.String.check(Schema.isUUID()).annotate({
    description: 'UUID identifying this flush; used for idempotent deduplication',
  }),
  usage: Schema.Record(Schema.String, ApiKeyUsageEntrySchema).annotate({
    description:
      "Map of api-key-uuid to usage entry. Keys are API key UUIDs. Mirrors the router's in-memory accumulator structure directly.",
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'ISO-8601 UTC timestamp when the flush snapshot was created (truncated to minute boundary for bucketing)',
  }),
  'router-id': Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Router instance identifier that produced this flush' }),
}).annotate({
  description:
    "Router flush payload: the router's full in-memory usage map with flush identity fields",
})

export type IngestMeteringRequest = Schema.Schema.Type<typeof IngestMeteringRequestSchema>

export const CreateAiApiKeyRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'Human-readable name for the AI API key' }),
  scope: Schema.String.annotate({
    description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
  }),
}).annotate({ description: 'Request to create a new AI API key' })

export type CreateAiApiKeyRequest = Schema.Schema.Type<typeof CreateAiApiKeyRequestSchema>

export const IngestMeteringResponseSchema = Schema.Struct({
  duplicate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if flush-id was already processed (idempotent retry)',
    }),
  ),
  upserted: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of rows affected (inserted or updated) in usage_minutely; 0 if duplicate flush-id',
  }),
}).annotate({ description: 'Result of a metering ingest operation' })

export type IngestMeteringResponse = Schema.Schema.Type<typeof IngestMeteringResponseSchema>

export const DbaasEndpointDatadogSettingsSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      site: Schema.optionalKey(
        EnumDatadogSiteSchema.annotate({
          description: 'Datadog intake site. Defaults to datadoghq.com',
        }),
      ),
      'datadog-tags': Schema.optionalKey(
        Schema.Array(DbaasDatadogTagSchema).annotate({
          description: 'Custom tags provided by user',
        }),
      ),
      'disable-consumer-stats': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-check-instances': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(100n),
          )
          .annotate({
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
      ),
      'kafka-consumer-stats-timeout': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(2n),
            Schema.isLessThanOrEqualToBigInt(300n),
          )
          .annotate({
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
      ),
      'max-partition-contexts': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(200n),
            Schema.isLessThanOrEqualToBigInt(200000n),
          )
          .annotate({
            description:
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          }),
      ),
    }).annotate({ description: 'External integration DataDog configuration' }),
  ),
})

export type DbaasEndpointDatadogSettings = Schema.Schema.Type<
  typeof DbaasEndpointDatadogSettingsSchema
>

export const JsonSchemaOpensearchSchema = Schema.StructWithRest(
  Schema.Struct({
    thread_pool_search_throttled_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(128),
      ).annotate({
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_analyze_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(128),
      ).annotate({
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_get_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(128),
      ).annotate({
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_get_queue_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(2000),
      ).annotate({
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    indices_memory_max_index_buffer_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(3),
        Schema.isLessThanOrEqualTo(2048),
      ).annotate({
        description:
          "Absolute value. Default is unbound. Doesn't work without indices.memory.index_buffer_size. Maximum amount of heap used for query cache, an absolute indices.memory.index_buffer_size maximum hard limit.",
      }),
    ),
    indices_recovery_max_concurrent_file_chunks: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(5),
      ).annotate({
        description: 'Number of file chunks sent in parallel for each recovery. Defaults to 2.',
      }),
    ),
    indices_queries_cache_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(3),
        Schema.isLessThanOrEqualTo(40),
      ).annotate({
        description:
          'Percentage value. Default is 10%. Maximum amount of heap used for query cache. This is an expert setting. Too low value will decrease query performance and increase performance for other operations; too high value will cause issues with other OpenSearch functionality.',
      }),
    ),
    search_backpressure: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['monitor_only', 'enforced', 'disabled']).annotate({
              description:
                'The search backpressure mode. Valid values are monitor_only, enforced, or disabled. Default is monitor_only',
            }),
          ),
          node_duress: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cpu_threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The CPU usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.9',
                  }),
                ),
                heap_threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The heap usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.7',
                  }),
                ),
                num_successive_breaches: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description:
                      'The number of successive limit breaches after which the node is considered to be under duress. Default is 3',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['cpu_threshold', 'heap_threshold', 'num_successive_breaches'].includes(key),
                ),
              ),
            ),
          ),
          search_shard_task: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                total_heap_percent_threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search shard tasks before cancellation is applied. Default is 0.5',
                  }),
                ),
                elapsed_time_millis_threshold: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The elapsed time threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 30000',
                  }),
                ),
                cancellation_rate: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The maximum number of tasks to cancel per millisecond of elapsed time. Default is 0.003',
                  }),
                ),
                heap_variance: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The minimum variance required for a single search shard task’s heap usage compared to the rolling average of previously completed tasks before it is considered for cancellation. Default is 2.0',
                  }),
                ),
                heap_moving_average_window_size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The number of previously completed search shard tasks to consider when calculating the rolling average of heap usage. Default is 100',
                  }),
                ),
                cancellation_ratio: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The maximum number of tasks to cancel, as a percentage of successful task completions. Default is 0.1',
                  }),
                ),
                heap_percent_threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The heap usage threshold (as a percentage) required for a single search shard task before it is considered for cancellation. Default is 0.5',
                  }),
                ),
                cpu_time_millis_threshold: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The CPU usage threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 15000',
                  }),
                ),
                cancellation_burst: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 10.0',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'total_heap_percent_threshold',
                    'elapsed_time_millis_threshold',
                    'cancellation_rate',
                    'heap_variance',
                    'heap_moving_average_window_size',
                    'cancellation_ratio',
                    'heap_percent_threshold',
                    'cpu_time_millis_threshold',
                    'cancellation_burst',
                  ].includes(key),
                ),
              ),
            ),
          ),
          search_task: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                total_heap_percent_threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search tasks before cancellation is applied. Default is 0.5',
                  }),
                ),
                elapsed_time_millis_threshold: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The elapsed time threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 45000',
                  }),
                ),
                cancellation_rate: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The maximum number of search tasks to cancel per millisecond of elapsed time. Default is 0.003',
                  }),
                ),
                heap_variance: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The heap usage variance required for an individual parent task before it is considered for cancellation. A task is considered for cancellation when taskHeapUsage is greater than or equal to heapUsageMovingAverage * variance. Default is 2.0',
                  }),
                ),
                heap_moving_average_window_size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The window size used to calculate the rolling average of the heap usage for the completed parent tasks. Default is 10',
                  }),
                ),
                cancellation_ratio: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The maximum number of search tasks to cancel, as a percentage of successful search task completions. Default is 0.1',
                  }),
                ),
                heap_percent_threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The heap usage threshold (as a percentage) required for an individual parent task before it is considered for cancellation. Default is 0.2',
                  }),
                ),
                cpu_time_millis_threshold: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'The CPU usage threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 30000',
                  }),
                ),
                cancellation_burst: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 5.0',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'total_heap_percent_threshold',
                    'elapsed_time_millis_threshold',
                    'cancellation_rate',
                    'heap_variance',
                    'heap_moving_average_window_size',
                    'cancellation_ratio',
                    'heap_percent_threshold',
                    'cpu_time_millis_threshold',
                    'cancellation_burst',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['mode', 'node_duress', 'search_shard_task', 'search_task'].includes(key),
          ),
        ),
      ),
    ),
    shard_indexing_pressure: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          primary_parameter: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                shard: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      min_limit: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description:
                            'Specify the minimum assigned quota for a new shard in any role (coordinator, primary, or replica). Shard indexing backpressure increases or decreases this allocated quota based on the inflow of traffic for the shard. Default is 0.001',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['min_limit'].includes(key)),
                    ),
                  ),
                ),
                node: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      soft_limit: Schema.optionalKey(
                        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description:
                            'Define the percentage of the node-level memory threshold that acts as a soft indicator for strain on a node. Default is 0.7',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['soft_limit'].includes(key)),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['shard', 'node'].includes(key)),
              ),
            ),
          ),
          operating_factor: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                upper: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'Specify the upper occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is above this limit, shard indexing backpressure increases the current allocated memory for that shard. Default is 0.95',
                  }),
                ),
                optimal: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'Specify the optimal occupancy of the allocated quota of memory for the shard. If the total memory usage of a shard is at this level, shard indexing backpressure doesn’t change the current allocated memory for that shard. Default is 0.85',
                  }),
                ),
                lower: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                    description:
                      'Specify the lower occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is below this limit, shard indexing backpressure decreases the current allocated memory for that shard. Default is 0.75',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['upper', 'optimal', 'lower'].includes(key)),
              ),
            ),
          ),
          enforced: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Run shard indexing backpressure in shadow mode or enforced mode. In shadow mode (value set as false), shard indexing backpressure tracks all granular-level metrics, but it doesn’t actually reject any indexing requests. In enforced mode (value set as true), shard indexing backpressure rejects any requests to the cluster that might cause a dip in its performance. Default is false',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable or disable shard indexing backpressure. Default is false',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['primary_parameter', 'operating_factor', 'enforced', 'enabled'].includes(key),
          ),
        ),
      ),
    ),
    knn_memory_circuit_breaker_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Enable or disable KNN memory circuit breaker. Defaults to true.',
        jsonSchemaExamples: [true],
      }),
    ),
    thread_pool_search_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(128),
      ).annotate({
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    indices_memory_min_index_buffer_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(3),
        Schema.isLessThanOrEqualTo(2048),
      ).annotate({
        description:
          "Absolute value. Default is 48mb. Doesn't work without indices.memory.index_buffer_size. Minimum amount of heap used for query cache, an absolute indices.memory.index_buffer_size minimal hard limit.",
      }),
    ),
    indices_recovery_max_bytes_per_sec: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(40),
        Schema.isLessThanOrEqualTo(400),
      ).annotate({
        description:
          'Limits total inbound and outbound recovery traffic for each node. Applies to both peer recoveries as well as snapshot recoveries (i.e., restores from a snapshot). Defaults to 40mb',
      }),
    ),
    http_max_initial_line_length: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1024),
        Schema.isLessThanOrEqualTo(65536),
      ).annotate({
        description: 'The max length of an HTTP URL, in bytes',
        jsonSchemaExamples: [4096],
      }),
    ),
    enable_security_audit: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ jsonSchemaExamples: [true] }),
    thread_pool_write_queue_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(2000),
      ).annotate({
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    script_max_compilations_rate: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description:
          'Script compilation circuit breaker limits the number of inline script compilations within a period of time. Default is use-context',
        jsonSchemaExamples: ['75/5m'],
      }),
    ),
    search_max_buckets: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1000000),
        ),
      ).annotate({
        description:
          'Maximum number of aggregation buckets allowed in a single response. OpenSearch default value is used when this is not defined.',
        jsonSchemaExamples: [10000],
      }),
    ),
    reindex_remote_whitelist: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 261, {
                expected: 'a string of at most 261 characters',
              }),
            ),
          ).annotate({ jsonSchemaExamples: ['anotherservice.aivencloud.com:12398'] }),
        ).check(Schema.isMaxLength(32)),
      ).annotate({
        description:
          'Whitelisted addresses for reindexing. Changing this value will cause all OpenSearch instances to restart.',
      }),
    ),
    override_main_response_version: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Compatibility mode sets OpenSearch to report its version as 7.10 so clients continue to work. Default is false',
        jsonSchemaExamples: [true],
      }),
    ),
    http_max_header_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1024),
        Schema.isLessThanOrEqualTo(262144),
      ).annotate({
        description: 'The max size of allowed headers, in bytes',
        jsonSchemaExamples: [8192],
      }),
    ),
    'email-sender': Schema.optionalKey(
      Schema.Struct({
        email_sender_name: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
          Schema.makeFilter((input) => [...input].length <= 40, {
            expected: 'a string of at most 40 characters',
          }),
        ).annotate({
          description:
            'This should be identical to the Sender name defined in Opensearch dashboards',
          jsonSchemaExamples: ['alert-sender'],
        }),
        email_sender_password: Schema.String.check(
          Schema.isPattern(/^[^\x00-\x1F]+$/),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description: 'Sender password for Opensearch alerts to authenticate with SMTP server',
          jsonSchemaExamples: ['very-secure-mail-password'],
        }),
        email_sender_username: Schema.String.check(
          Schema.isPattern(/^[^\x00-\x1F]+$/),
          Schema.makeFilter((input) => [...input].length <= 320, {
            expected: 'a string of at most 320 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['jane@example.com'] }),
      }),
    ),
    indices_fielddata_cache_size: Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(3),
        Schema.isLessThanOrEqualTo(100),
      ),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
      .annotate({
        description:
          'Relative amount. Maximum amount of heap memory used for field data cache. This is an expert setting; decreasing the value too much will increase overhead of loading field data; too much memory used for field data cache will decrease amount of heap available for other operations.',
      }),
    action_destructive_requires_name: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    plugins_alerting_filter_by_backend_roles: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable or disable filtering of alerting by backend roles. Requires Security plugin. Defaults to false',
        jsonSchemaExamples: [false],
      }),
    ),
    indices_memory_index_buffer_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(3),
        Schema.isLessThanOrEqualTo(40),
      ).annotate({
        description:
          'Percentage value. Default is 10%. Total amount of heap used for indexing buffer, before writing segments to disk. This is an expert setting. Too low value will slow down indexing; too high value will increase indexing performance but causes performance issues for query performance.',
      }),
    ),
    thread_pool_force_merge_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(128),
      ).annotate({
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    auth_failure_listeners: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          internal_authentication_backend_limiting: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                allowed_tries: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description: 'The number of login attempts allowed before login is blocked',
                    jsonSchemaExamples: [10],
                  }),
                ),
                authentication_backend: Schema.optionalKey(
                  Schema.Literal('internal').annotate({
                    description: 'The internal backend. Enter `internal`',
                    jsonSchemaExamples: ['internal'],
                  }),
                ),
                block_expiry_seconds: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description:
                      'The duration of time that login remains blocked after a failed login',
                    jsonSchemaExamples: [600],
                  }),
                ),
                max_blocked_clients: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description: 'The maximum number of blocked IP addresses',
                    jsonSchemaExamples: [100000],
                  }),
                ),
                max_tracked_clients: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description:
                      'The maximum number of tracked IP addresses that have failed login',
                    jsonSchemaExamples: [100000],
                  }),
                ),
                time_window_seconds: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description:
                      'The window of time in which the value for `allowed_tries` is enforced',
                    jsonSchemaExamples: [3600],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('username').annotate({
                    description: 'The type of rate limiting',
                    jsonSchemaExamples: ['username'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'allowed_tries',
                    'authentication_backend',
                    'block_expiry_seconds',
                    'max_blocked_clients',
                    'max_tracked_clients',
                    'time_window_seconds',
                    'type',
                  ].includes(key),
                ),
              ),
            ),
          ),
          ip_rate_limiting: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                allowed_tries: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description: 'The number of login attempts allowed before login is blocked',
                    jsonSchemaExamples: [10],
                  }),
                ),
                block_expiry_seconds: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(36000),
                  ).annotate({
                    description:
                      'The duration of time that login remains blocked after a failed login',
                    jsonSchemaExamples: [600],
                  }),
                ),
                max_blocked_clients: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description: 'The maximum number of blocked IP addresses',
                    jsonSchemaExamples: [100000],
                  }),
                ),
                max_tracked_clients: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(2147483647),
                  ).annotate({
                    description:
                      'The maximum number of tracked IP addresses that have failed login',
                    jsonSchemaExamples: [100000],
                  }),
                ),
                time_window_seconds: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(36000),
                  ).annotate({
                    description:
                      'The window of time in which the value for `allowed_tries` is enforced',
                    jsonSchemaExamples: [3600],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('ip').annotate({
                    description: 'The type of rate limiting',
                    jsonSchemaExamples: ['ip'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'allowed_tries',
                    'block_expiry_seconds',
                    'max_blocked_clients',
                    'max_tracked_clients',
                    'time_window_seconds',
                    'type',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['internal_authentication_backend_limiting', 'ip_rate_limiting'].includes(key),
          ),
        ),
      ),
    ),
    'ism-history': Schema.Struct({
      ism_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        jsonSchemaExamples: [true],
      }),
      ism_history_enabled: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({ jsonSchemaExamples: [true] }),
      ism_history_max_age: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(24)))
        .annotate({ jsonSchemaExamples: [24] }),
      ism_history_max_docs: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(2500000)))
        .annotate({ jsonSchemaExamples: [2500000] }),
      ism_history_rollover_check_period: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(8)))
        .annotate({ jsonSchemaExamples: [8] }),
      ism_history_rollover_retention_period: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
        .annotate({ jsonSchemaExamples: [30] }),
    }),
    cluster_routing_allocation_node_concurrent_recoveries: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(16),
      ).annotate({
        description:
          'How many concurrent incoming/outgoing shard recoveries (normally replicas) are allowed to happen on a node. Defaults to 2.',
      }),
    ),
    thread_pool_analyze_queue_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(2000),
      ).annotate({
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    action_auto_create_index_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Explicitly allow or block automatic creation of indices. Defaults to true',
        jsonSchemaExamples: [false],
      }),
    ),
    http_max_content_length: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ).annotate({
        description:
          'Maximum content length for HTTP requests to the OpenSearch HTTP API, in bytes.',
      }),
    ),
    thread_pool_write_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(128),
      ).annotate({
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_search_queue_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(2000),
      ).annotate({
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    knn_memory_circuit_breaker_limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(3),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({
        description:
          'Maximum amount of memory that can be used for KNN index. Defaults to 50% of the JVM heap size.',
        jsonSchemaExamples: [50],
      }),
    ),
    indices_query_bool_max_clause_count: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(64),
        Schema.isLessThanOrEqualTo(4096),
      ).annotate({
        description:
          'Maximum number of clauses Lucene BooleanQuery can have. The default value (1024) is relatively high, and increasing it may cause performance issues. Investigate other approaches first before increasing this value.',
      }),
    ),
    thread_pool_search_throttled_queue_size: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(2000),
      ).annotate({
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    cluster_max_shards_per_node: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(100),
        Schema.isLessThanOrEqualTo(10000),
      ).annotate({
        description: 'Controls the number of shards allowed in the cluster per data node',
        jsonSchemaExamples: [1000],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'thread_pool_search_throttled_size',
        'thread_pool_analyze_size',
        'thread_pool_get_size',
        'thread_pool_get_queue_size',
        'indices_memory_max_index_buffer_size',
        'indices_recovery_max_concurrent_file_chunks',
        'indices_queries_cache_size',
        'search_backpressure',
        'shard_indexing_pressure',
        'knn_memory_circuit_breaker_enabled',
        'thread_pool_search_size',
        'indices_memory_min_index_buffer_size',
        'indices_recovery_max_bytes_per_sec',
        'http_max_initial_line_length',
        'enable_security_audit',
        'thread_pool_write_queue_size',
        'script_max_compilations_rate',
        'search_max_buckets',
        'reindex_remote_whitelist',
        'override_main_response_version',
        'http_max_header_size',
        'email-sender',
        'indices_fielddata_cache_size',
        'action_destructive_requires_name',
        'plugins_alerting_filter_by_backend_roles',
        'indices_memory_index_buffer_size',
        'thread_pool_force_merge_size',
        'auth_failure_listeners',
        'ism-history',
        'cluster_routing_allocation_node_concurrent_recoveries',
        'thread_pool_analyze_queue_size',
        'action_auto_create_index_enabled',
        'http_max_content_length',
        'thread_pool_write_size',
        'thread_pool_search_queue_size',
        'knn_memory_circuit_breaker_limit',
        'indices_query_bool_max_clause_count',
        'thread_pool_search_throttled_queue_size',
        'cluster_max_shards_per_node',
      ].includes(key),
    ),
  ),
)

export type JsonSchemaOpensearch = Schema.Schema.Type<typeof JsonSchemaOpensearchSchema>

export const DbaasServiceOpensearchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'DbaaS service description' }),
  ),
  'max-index-count': Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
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
    ).annotate({ description: 'Maximum number of indexes to keep before deleting the oldest one' }),
  ),
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      uri: Schema.optionalKey(Schema.Array(Schema.String)),
      username: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      'dashboard-uri': Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Opensearch connection information properties' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  'keep-index-refresh-interval': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
    }),
  ),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed CIDR address blocks for incoming connections',
    }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  'index-patterns': Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        'max-index-count': Schema.optionalKey(
          Schema.NullOr(
            Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ).annotate({ description: 'Maximum number of indexes to keep' }),
        ),
        'sorting-algorithm': Schema.optionalKey(
          Schema.Literals(['alphabetical', 'creation_date']).annotate({
            description: 'Deletion sorting algorithm',
          }),
        ),
        pattern: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'fnmatch pattern' }),
        ),
      }),
    ).annotate({
      description:
        "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
    }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'index-template': Schema.optionalKey(
    Schema.Struct({
      'mapping-nested-objects-limit': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(100000n),
          )
          .annotate({
            description:
              'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          }),
      ),
      'number-of-replicas': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(29n),
          )
          .annotate({ description: 'The number of replicas each primary shard has.' }),
      ),
      'number-of-shards': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1024n),
          )
          .annotate({ description: 'The number of primary shards that an index should have.' }),
      ),
    }).annotate({ description: 'Template settings for all new indexes' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'opensearch-settings': Schema.optionalKey(
    JsonSchemaOpensearchSchema.annotate({ description: 'OpenSearch-specific settings' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'OpenSearch version' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  'opensearch-dashboards': Schema.optionalKey(
    Schema.Struct({
      'opensearch-request-timeout': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(5000n),
            Schema.isLessThanOrEqualToBigInt(120000n),
          )
          .annotate({
            description:
              'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable or disable OpenSearch Dashboards (default: true)',
        }),
      ),
      'max-old-space-size': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(64n),
            Schema.isLessThanOrEqualToBigInt(1024n),
          )
          .annotate({
            description:
              'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
          }),
      ),
    }).annotate({ description: 'OpenSearch Dashboards settings' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        password: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'List of service users' }),
  ),
})

export type DbaasServiceOpensearch = Schema.Schema.Type<typeof DbaasServiceOpensearchSchema>

export const GetAiApiKeyResponseSchema = Schema.Struct({
  'updated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp', readOnly: true }),
  name: Schema.String.annotate({ description: 'Human-readable name for the AI API key' }),
  scope: Schema.String.annotate({
    description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'AI API key ID',
    readOnly: true,
  }),
  'org-uuid': Schema.String.check(Schema.isUUID()).annotate({
    description: 'Organization UUID that owns this key',
    readOnly: true,
  }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', readOnly: true }),
}).annotate({ description: 'Get AI API key response' })

export type GetAiApiKeyResponse = Schema.Schema.Type<typeof GetAiApiKeyResponseSchema>

export const EnumMasterLinkStatusSchema = Schema.Literals(['up', 'down'])

export type EnumMasterLinkStatus = Schema.Schema.Type<typeof EnumMasterLinkStatusSchema>

export const SksClusterRefSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'SKS cluster ID' }),
  ),
}).annotate({ description: 'SKS cluster reference' })

export type SksClusterRef = Schema.Schema.Type<typeof SksClusterRefSchema>

export const ListDeploymentsResponseSchema = Schema.Struct({
  deployments: Schema.Array(ListDeploymentsResponseEntrySchema),
}).annotate({ description: 'AI deployment list' })

export type ListDeploymentsResponse = Schema.Schema.Type<typeof ListDeploymentsResponseSchema>

export const AntiAffinityGroupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Anti-affinity Group ID',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Anti-affinity Group name' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Anti-affinity Group description' }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(InstanceSchema).annotate({
      description: 'Anti-affinity Group instances',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Anti-affinity Group' })

export type AntiAffinityGroup = Schema.Schema.Type<typeof AntiAffinityGroupSchema>

export const BlockStorageSnapshotSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Snapshot ID', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Snapshot name' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .annotate({ description: 'Snapshot size' }),
  ),
  'volume-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Original Volume size' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Snapshot creation date', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'partially-destroyed',
      'destroying',
      'creating',
      'created',
      'promoting',
      'error',
      'destroyed',
      'allocated',
    ]).annotate({ description: 'Snapshot state', readOnly: true }),
  ),
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
  'block-storage-volume': Schema.optionalKey(
    BlockStorageVolumeRefSchema.annotate({ description: 'Referenced volume' }),
  ),
}).annotate({ description: 'Block storage snapshot' })

export type BlockStorageSnapshot = Schema.Schema.Type<typeof BlockStorageSnapshotSchema>

export const DbaasExternalEndpointRsyslogOutputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'External integration endpoint name' }),
  ),
  type: Schema.optionalKey(
    EnumExternalEndpointTypesSchema.annotate({ description: 'External integration endpoint type' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'External integration endpoint id',
    }),
  ),
  settings: Schema.optionalKey(
    DbaasEndpointRsyslogOptionalFieldsSchema.annotate({
      description: 'External integration RSyslog configuration',
    }),
  ),
})

export type DbaasExternalEndpointRsyslogOutput = Schema.Schema.Type<
  typeof DbaasExternalEndpointRsyslogOutputSchema
>

export const GetModelResponseSchema = Schema.Struct({
  'updated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update time', readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Model name' }),
  state: Schema.Literals(['ready', 'creating', 'downloading', 'error', 'created']).annotate({
    description: 'Model state',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Model ID', readOnly: true }),
  'model-size': Schema.Union([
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
    .annotate({ description: 'Model size in bytes' }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation time', readOnly: true }),
}).annotate({ description: 'AI model' })

export type GetModelResponse = Schema.Schema.Type<typeof GetModelResponseSchema>

export const DbaasEndpointElasticsearchInputUpdateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      ca: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded CA certificate' }),
      ),
      url: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 12, {
            expected: 'a string of at least 12 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ description: 'Elasticsearch connection URL' }),
      ),
      'index-prefix': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ).annotate({ description: 'Elasticsearch index prefix' }),
      ),
      'index-days-max': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(10000n),
          )
          .annotate({ description: 'Maximum number of days of logs to keep' }),
      ),
      timeout: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(10n),
            Schema.isLessThanOrEqualToBigInt(120n),
          )
          .annotate({ description: 'Elasticsearch request timeout limit' }),
      ),
    }),
  ),
})

export type DbaasEndpointElasticsearchInputUpdate = Schema.Schema.Type<
  typeof DbaasEndpointElasticsearchInputUpdateSchema
>

export const DbaasUserPostgresSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Postgres username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Postgres password' })),
}).annotate({ description: 'Postgres User secrets' })

export type DbaasUserPostgresSecrets = Schema.Schema.Type<typeof DbaasUserPostgresSecretsSchema>

export const DbaasClickhouseAclConfigSchema = Schema.Struct({
  users: Schema.optionalKey(Schema.Array(DbaasClickhouseUserAclConfigSchema)),
})

export type DbaasClickhouseAclConfig = Schema.Schema.Type<typeof DbaasClickhouseAclConfigSchema>

export const AiApiKeyValueSchema = Schema.Struct({
  value: Schema.String.annotate({ description: 'Plaintext AI API key value' }),
}).annotate({ description: 'AI API key plaintext value' })

export type AiApiKeyValue = Schema.Schema.Type<typeof AiApiKeyValueSchema>

export const ListKmsKeyRotationsResponseEntrySchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The absolute increment index referencing this specific historical structural material setup.',
  }),
  'rotated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The UTC timestamp tracking precisely when this historical adjustment pass finished processing.',
  }),
  automatic: Schema.Boolean.annotate({
    description:
      'Flag stating whether an automation run handled this historic mutation or if manual actor keys initiated it.',
  }),
})

export type ListKmsKeyRotationsResponseEntry = Schema.Schema.Type<
  typeof ListKmsKeyRotationsResponseEntrySchema
>

export const ImpactErrorResponseSchema = Schema.Struct({
  title: Schema.String,
  status: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(100),
    Schema.isLessThanOrEqualTo(599),
  ),
  detail: Schema.String,
}).annotate({ description: 'Error response' })

export type ImpactErrorResponse = Schema.Schema.Type<typeof ImpactErrorResponseSchema>

export const DbaasEndpointRsyslogInputCreateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      format: EnumRsyslogFormatSchema.annotate({ description: 'Message format' }),
      key: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded client key' }),
      ),
      logline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[ -~\t]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 512, {
            expected: 'a string of at most 512 characters',
          }),
        ).annotate({ description: 'Custom syslog message format' }),
      ),
      server: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Rsyslog server IP address or hostname' }),
      ca: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded CA certificate' }),
      ),
      cert: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded client certificate' }),
      ),
      tls: Schema.Boolean.annotate({ description: 'Require TLS' }),
      port: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(65535n),
        )
        .annotate({ description: 'Rsyslog server port' }),
      sd: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ description: 'Structured data block for log message' }),
      ),
      'max-message-size': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(2048n),
            Schema.isLessThanOrEqualToBigInt(2147483647n),
          )
          .annotate({ description: 'Rsyslog max message size' }),
      ),
    }),
  ),
})

export type DbaasEndpointRsyslogInputCreate = Schema.Schema.Type<
  typeof DbaasEndpointRsyslogInputCreateSchema
>

export const DbaasEndpointOpensearchInputCreateSchema = Schema.Struct({
  settings: Schema.optionalKey(
    Schema.Struct({
      ca: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ).annotate({ description: 'PEM encoded CA certificate' }),
      ),
      url: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 12, {
          expected: 'a string of at least 12 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({ description: 'OpenSearch connection URL' }),
      'index-prefix': Schema.String.check(
        Schema.isPattern(/^[a-z0-9][a-z0-9-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'OpenSearch index prefix' }),
      'index-days-max': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(10000n),
          )
          .annotate({ description: 'Maximum number of days of logs to keep' }),
      ),
      timeout: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(10n),
            Schema.isLessThanOrEqualToBigInt(120n),
          )
          .annotate({ description: 'OpenSearch request timeout limit' }),
      ),
    }),
  ),
})

export type DbaasEndpointOpensearchInputCreate = Schema.Schema.Type<
  typeof DbaasEndpointOpensearchInputCreateSchema
>

export const GetOrganizationUsageResponseSchema = Schema.Struct({
  gpu: Schema.Union([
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
    .annotate({ description: 'Total GPU count', readOnly: true }),
}).annotate({ description: 'GPU usage for an organization' })

export type GetOrganizationUsageResponse = Schema.Schema.Type<
  typeof GetOrganizationUsageResponseSchema
>

export const GetKmsKeyResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.String.annotate({ description: 'The display name of the KMS key.' }),
  'multi-zone': Schema.Boolean.annotate({ description: 'True if this is a multi-zone key.' }),
  source: Schema.Literal('exoscale-kms'),
  usage: Schema.String.annotate({
    description: 'The cryptographic operation constraints allowed on this key.',
  }),
  'replicas-status': Schema.optionalKey(
    Schema.Array(ReplicaStateSchema).annotate({
      description: 'Detailed synchronization metrics for each regional replica mirror.',
    }),
  ),
  status: Schema.Literals(['enabled', 'disabled', 'pending-deletion']),
  'status-since': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The timestamp indicating exactly when the current key status was last transitioned.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The globally unique identifier (UUID) of the retrieved KMS key.',
  }),
  replicas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of availability zones where this specific key has active replica mirrors.',
    }),
  ),
  material: KeyMaterialSchema,
  'origin-zone': Schema.String.annotate({ description: 'The creation zone of the KMS key.' }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
  }),
})

export type GetKmsKeyResponse = Schema.Schema.Type<typeof GetKmsKeyResponseSchema>

export const CreateKmsKeyResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  revision: RevisionStampSchema,
  name: Schema.String.annotate({ description: 'The display name assigned to the KMS key.' }),
  'multi-zone': Schema.Boolean.annotate({ description: 'True if this is a multi-zone key.' }),
  source: Schema.Literal('exoscale-kms'),
  usage: Schema.String.annotate({
    description: 'The cryptographic operation constraints allowed on this key.',
  }),
  status: Schema.Literals(['enabled', 'disabled', 'pending-deletion']),
  'status-since': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The timestamp indicating exactly when the current key status was last transitioned.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The globally unique identifier (UUID) assigned to the newly created KMS key.',
  }),
  'origin-zone': Schema.String.annotate({ description: 'The creation zone of the KMS key.' }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
  }),
})

export type CreateKmsKeyResponse = Schema.Schema.Type<typeof CreateKmsKeyResponseSchema>

export const DbaasServiceCommonSchema = Schema.Struct({
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
})

export type DbaasServiceCommon = Schema.Schema.Type<typeof DbaasServiceCommonSchema>

export const DbaasServiceValkeySchema = Schema.Struct({
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service last update timestamp (ISO 8601)' }),
  ),
  'node-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of service nodes in the active plan' }),
  ),
  'connection-info': Schema.optionalKey(
    Schema.Struct({
      uri: Schema.optionalKey(Schema.Array(Schema.String)),
      password: Schema.optionalKey(Schema.String),
      slave: Schema.optionalKey(Schema.Array(Schema.String)),
    }).annotate({ description: 'Valkey connection information properties' }),
  ),
  'node-cpu-count': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Number of CPUs for each node' }),
  ),
  'prometheus-uri': Schema.Struct({
    host: Schema.optionalKey(Schema.String),
    port: Schema.optionalKey(
      Schema.Union([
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
          Schema.isLessThanOrEqualToBigInt(65535n),
        ),
    ),
  }).annotate({ description: 'Prometheus integration URI' }),
  integrations: Schema.optionalKey(
    Schema.Array(DbaasIntegrationSchema).annotate({ description: 'Service integrations' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone where the service is running' }),
  ),
  'node-states': Schema.optionalKey(
    Schema.Array(DbaasNodeStateSchema).annotate({
      description: 'State of individual service nodes',
    }),
  ),
  name: DbaasServiceNameSchema.annotate({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.annotate({ description: 'Service type code' }),
  state: Schema.optionalKey(
    EnumServiceStateSchema.annotate({ description: 'State of the service' }),
  ),
  'valkey-settings': Schema.optionalKey(
    JsonSchemaValkeySchema.annotate({ description: 'Valkey-specific settings' }),
  ),
  'ip-filter': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed CIDR address blocks for incoming connections',
    }),
  ),
  backups: Schema.optionalKey(
    Schema.Array(DbaasServiceBackupSchema).annotate({
      description: 'List of backups for the service',
    }),
  ),
  'termination-protection': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Service is protected against termination and powering off',
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(DbaasServiceNotificationSchema).annotate({ description: 'Service notifications' }),
  ),
  components: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        component: Schema.String.annotate({ description: 'Service component name' }),
        host: Schema.String.annotate({
          description: 'DNS name for connecting to the service component',
        }),
        port: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.annotate({ description: 'Network access route' }),
        ssl: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          }),
        ),
        usage: EnumComponentUsageSchema.annotate({ description: 'DNS usage name' }),
      }),
    ).annotate({ description: 'Service component information objects' }),
  ),
  maintenance: Schema.optionalKey(
    DbaasServiceMaintenanceSchema.annotate({ description: 'Automatic maintenance settings' }),
  ),
  'disk-size': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT disk space for data storage' }),
  ),
  'node-memory': Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'TODO UNIT of memory for each node' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI for connecting to the service (may be absent)' }),
  ),
  'uri-params': Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Valkey version' })),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Service creation timestamp (ISO 8601)' }),
  ),
  plan: Schema.String.annotate({ description: 'Subscription plan' }),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String),
        username: Schema.optionalKey(Schema.String),
        password: Schema.optionalKey(Schema.String),
        'access-control': Schema.optionalKey(
          Schema.Struct({
            categories: Schema.optionalKey(Schema.Array(Schema.String)),
            channels: Schema.optionalKey(Schema.Array(Schema.String)),
            commands: Schema.optionalKey(Schema.Array(Schema.String)),
            keys: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      }),
    ).annotate({ description: 'List of service users' }),
  ),
})

export type DbaasServiceValkey = Schema.Schema.Type<typeof DbaasServiceValkeySchema>

export const SnapshotExportSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Snapshot export ID',
      readOnly: true,
    }),
  ),
  'presigned-url': Schema.optionalKey(
    Schema.String.annotate({ description: 'Snapshot export presigned url' }),
  ),
  md5sum: Schema.optionalKey(
    Schema.String.annotate({ description: 'Snapshot export md5 checksum' }),
  ),
}).annotate({ description: 'Snapshot export information. This data is transient.' })

export type SnapshotExport = Schema.Schema.Type<typeof SnapshotExportSchema>

export const DbaasPostgresUsersSchema = Schema.Struct({
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
        'allow-replication': Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
})

export type DbaasPostgresUsers = Schema.Schema.Type<typeof DbaasPostgresUsersSchema>

export const DbaasExternalEndpointSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'External integration endpoint name' }),
  ),
  type: Schema.optionalKey(
    EnumExternalEndpointTypesSchema.annotate({ description: 'External integration endpoint type' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'External integration endpoint id',
    }),
  ),
})

export type DbaasExternalEndpoint = Schema.Schema.Type<typeof DbaasExternalEndpointSchema>

export const DnsDomainRecordSchema = Schema.Struct({
  'updated-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'DNS domain record update date', readOnly: true }),
  ),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'DNS domain record content' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'DNS domain record name' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'NS',
      'CAA',
      'NAPTR',
      'POOL',
      'A',
      'HINFO',
      'CNAME',
      'SOA',
      'SSHFP',
      'SRV',
      'AAAA',
      'MX',
      'TXT',
      'ALIAS',
      'URL',
      'SPF',
    ]).annotate({ description: 'DNS domain record type' }),
  ),
  ttl: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'DNS domain record TTL' }),
  ),
  priority: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'DNS domain record priority' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'DNS domain record ID',
      readOnly: true,
    }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'DNS domain record creation date', readOnly: true }),
  ),
  'system-record': Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'DNS domain record system status', readOnly: true }),
  ),
}).annotate({ description: 'DNS domain record' })

export type DnsDomainRecord = Schema.Schema.Type<typeof DnsDomainRecordSchema>

export const OrganizationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Organization ID',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization name', readOnly: true }),
  ),
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization address', readOnly: true }),
  ),
  postcode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization postcode', readOnly: true }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization city', readOnly: true }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization country', readOnly: true }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Organization balance. DEPRECATED: use the dedicated `live-balance` endpoint',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization currency', readOnly: true }),
  ),
}).annotate({ description: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const EnableKmsKeyRotationResponseSchema = Schema.Struct({
  rotation: KeyRotationConfigSchema,
})

export type EnableKmsKeyRotationResponse = Schema.Schema.Type<
  typeof EnableKmsKeyRotationResponseSchema
>

export const RotateKmsKeyResponseSchema = Schema.Struct({ rotation: KeyRotationConfigSchema })

export type RotateKmsKeyResponse = Schema.Schema.Type<typeof RotateKmsKeyResponseSchema>

export const DbaasServiceComponentsSchema = Schema.Struct({
  component: Schema.String.annotate({ description: 'Service component name' }),
  host: Schema.String.annotate({ description: 'DNS name for connecting to the service component' }),
  'kafka-authentication-method': Schema.optionalKey(
    EnumKafkaAuthMethodSchema.annotate({
      description:
        "Kafka authentication method. This is a value specific to the 'kafka' service component",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path component of the service URL (useful only if service component is HTTP or HTTPS endpoint)',
    }),
  ),
  port: Schema.Union([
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
      Schema.isLessThanOrEqualToBigInt(65535n),
    )
    .annotate({ description: 'Port number for connecting to the service component' }),
  route: Schema.Literals(['dynamic', 'private', 'public', 'privatelink']).annotate({
    description: 'Network access route',
  }),
  ssl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the endpoint is encrypted or accepts plaintext.\n                                           By default endpoints are always encrypted and\n                                           this property is only included for service components that may disable encryption.',
    }),
  ),
  usage: Schema.Literals(['primary', 'replica']).annotate({ description: 'DNS usage name' }),
}).annotate({ description: 'Service component information objects' })

export type DbaasServiceComponents = Schema.Schema.Type<typeof DbaasServiceComponentsSchema>

export const ListKmsKeyRotationsResponseSchema = Schema.Struct({
  rotations: Schema.Array(ListKmsKeyRotationsResponseEntrySchema).annotate({
    description:
      'A chronologically ordered collection tracking historical rotation lifecycle occurrences for this resource.',
  }),
})

export type ListKmsKeyRotationsResponse = Schema.Schema.Type<
  typeof ListKmsKeyRotationsResponseSchema
>

export const BlockStorageVolumeSchema = Schema.Struct({
  labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
  instance: Schema.optionalKey(
    InstanceRefSchema.annotate({ description: 'Volume attached instance, if any' }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Volume name' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'snapshotting',
      'deleted',
      'creating',
      'detached',
      'deleting',
      'attaching',
      'error',
      'attached',
      'detaching',
    ]).annotate({ description: 'Volume state', readOnly: true }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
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
        Schema.isGreaterThanOrEqualToBigInt(1n),
      )
      .annotate({ description: 'Volume size' }),
  ),
  blocksize: Schema.optionalKey(
    Schema.Union([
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
      .annotate({ description: 'Volume block size', readOnly: true }),
  ),
  'block-storage-snapshots': Schema.optionalKey(
    Schema.Array(BlockStorageSnapshotRefSchema).annotate({
      description: 'Volume snapshots, if any',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Volume ID', readOnly: true }),
  ),
  encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the block-storage volume is encrypted',
      readOnly: true,
    }),
  ),
  'created-at': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Volume creation date', readOnly: true }),
  ),
}).annotate({ description: 'Block storage volume' })

export type BlockStorageVolume = Schema.Schema.Type<typeof BlockStorageVolumeSchema>

export const ReEncryptRequestSchema = Schema.Struct({
  source: Schema.Struct({
    key: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the source key currently protecting the data payload.',
    }),
    'encryption-context': Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
      }),
    ),
    ciphertext: Schema.String.annotate({
      description:
        'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
    }),
  }),
  destination: Schema.Struct({
    key: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the target key chosen to encapsulate the newly shifted data translation.',
    }),
    'encryption-context': Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
      }),
    ),
  }),
})

export type ReEncryptRequest = Schema.Schema.Type<typeof ReEncryptRequestSchema>

export const CreateDeploymentRequestSchema = Schema.Struct({
  'gpu-count': Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({ description: 'Number of GPUs (1-8)' }),
  'inference-engine-version': Schema.optionalKey(InferenceEngineVersionSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Deployment name' }),
  'gpu-type': Schema.String.annotate({
    description: 'GPU type family (e.g., gpua5000, gpu3080ti)',
  }),
  'product-name': Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'Billing identifier for this deployment. Used by the Router for usage counters and Kafka events.',
    }),
  ),
  replicas: Schema.Union([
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
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({ description: 'Number of replicas (>=1)' }),
  'inference-engine-parameters': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional extra inference engine server CLI args',
    }),
  ),
  model: ModelRefSchema,
}).annotate({ description: 'Deploy an AI model onto a set of GPUs' })

export type CreateDeploymentRequest = Schema.Schema.Type<typeof CreateDeploymentRequestSchema>

export const EnumMigrationMethodSchema = Schema.Literals(['dump', 'replication'])

export type EnumMigrationMethod = Schema.Schema.Type<typeof EnumMigrationMethodSchema>

export const EnumSortOrderSchema = Schema.Literals(['desc', 'asc'])

export type EnumSortOrder = Schema.Schema.Type<typeof EnumSortOrderSchema>

export const EnumPgVariantSchema = Schema.Literals(['timescale', 'aiven'])

export type EnumPgVariant = Schema.Schema.Type<typeof EnumPgVariantSchema>

export const SksAuditCreateSchema = Schema.Struct({
  endpoint: SksAuditEndpointSchema.annotate({ description: 'Target Webserver URL' }),
  'bearer-token': SksAuditBearerTokenSchema.annotate({ description: 'Bearer token' }),
  'initial-backoff': Schema.optionalKey(
    SksAuditInitialBackoffSchema.annotate({ description: "Initial backoff (default '10s')" }),
  ),
}).annotate({ description: 'Kubernetes Audit parameters' })

export type SksAuditCreate = Schema.Schema.Type<typeof SksAuditCreateSchema>

export const UpdateAiApiKeyResponseSchema = Schema.Struct({
  'updated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp', readOnly: true }),
  name: Schema.String.annotate({ description: 'Human-readable name for the AI API key' }),
  scope: Schema.String.annotate({
    description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'AI API key ID',
    readOnly: true,
  }),
  'org-uuid': Schema.String.check(Schema.isUUID()).annotate({
    description: 'Organization UUID that owns this key',
    readOnly: true,
  }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', readOnly: true }),
}).annotate({ description: 'Update AI API key response' })

export type UpdateAiApiKeyResponse = Schema.Schema.Type<typeof UpdateAiApiKeyResponseSchema>

export const AiApiKeySchema = Schema.Struct({
  'updated-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp', readOnly: true }),
  name: Schema.String.annotate({ description: 'Human-readable name for the AI API key' }),
  scope: Schema.String.annotate({
    description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'AI API key ID',
    readOnly: true,
  }),
  'org-uuid': Schema.String.check(Schema.isUUID()).annotate({
    description: 'Organization UUID that owns this key',
    readOnly: true,
  }),
  'created-at': Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', readOnly: true }),
}).annotate({ description: 'AI API key metadata' })

export type AiApiKey = Schema.Schema.Type<typeof AiApiKeySchema>

export const DbaasUserThanosSecretsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'Thanos username' })),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Thanos password' })),
}).annotate({ description: 'Thanos User secrets' })

export type DbaasUserThanosSecrets = Schema.Schema.Type<typeof DbaasUserThanosSecretsSchema>

export const ListKmsKeysResponseSchema = Schema.Struct({
  'kms-keys': Schema.Array(ListKmsKeysResponseEntrySchema).annotate({
    description:
      'An array containing metadata entries for all available keys for your organization in the requested zone.',
  }),
})

export type ListKmsKeysResponse = Schema.Schema.Type<typeof ListKmsKeysResponseSchema>

export const DbaasEndpointPrometheusSchema = Schema.Struct({
  'basic-auth-username': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-z0-9\-@_]{5,32}$/),
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({ description: 'Prometheus basic authentication username' }),
  ),
})

export type DbaasEndpointPrometheus = Schema.Schema.Type<typeof DbaasEndpointPrometheusSchema>

export const getLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'service-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoadBalancerServiceSchema),
})

export const putLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'service-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Load Balancer Service name' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Load Balancer Service description' }),
      ),
      protocol: Schema.optionalKey(
        Schema.Literals(['tcp', 'udp']).annotate({ description: 'Network traffic protocol' }),
      ),
      strategy: Schema.optionalKey(
        Schema.Literals(['round-robin', 'maglev-hash', 'source-hash']).annotate({
          description: 'Load balancing strategy',
        }),
      ),
      port: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: "Port exposed on the Load Balancer's public IP" }),
      ),
      'target-port': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          }),
      ),
      healthcheck: Schema.optionalKey(
        LoadBalancerServiceHealthcheckSchema.annotate({ description: 'Healthcheck configuration' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'service-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getLoadBalancerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'load-balancers': Schema.optionalKey(Schema.Array(LoadBalancerSchema)) }),
  ),
})

export const postLoadBalancerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Load Balancer description' }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Load Balancer name' }),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Load balancer labels' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteLoadBalancerIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      field: Schema.Literals(['description', 'labels']),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteLoadBalancerIdServiceServiceIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'service-id': Schema.String.check(Schema.isUUID()),
      field: Schema.Literal('description'),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postLoadBalancerIdServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Load Balancer Service name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Load Balancer Service description' }),
      ),
      'instance-pool': InstancePoolSchema.annotate({
        description: 'Instance Pool to forward traffic to',
      }),
      protocol: Schema.Literals(['tcp', 'udp']).annotate({
        description: 'Network traffic protocol',
      }),
      strategy: Schema.Literals(['round-robin', 'maglev-hash', 'source-hash']).annotate({
        description: 'Load balancing strategy',
      }),
      port: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(65535n),
        )
        .annotate({ description: "Port exposed on the Load Balancer's public IP" }),
      'target-port': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(65535n),
        )
        .annotate({
          description:
            'Port on which the network traffic will be forwarded to on the receiving instance',
        }),
      healthcheck: LoadBalancerServiceHealthcheckSchema.annotate({
        description: 'Healthcheck configuration',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getLoadBalancerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LoadBalancerSchema),
})

export const putLoadBalancerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Load Balancer name' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Load Balancer description' }),
      ),
      labels: Schema.optionalKey(LabelsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteLoadBalancerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasEndpointOpensearchOutputSchema),
})

export const putDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DbaasEndpointOpensearchInputUpdateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasExternalEndpointOpensearchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DbaasEndpointOpensearchInputCreateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasOpensearchAclConfigSchema),
})

export const putDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(DbaasOpensearchAclConfigSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasOpensearchServiceNameUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasOpensearchServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ username: DbaasUserUsernameSchema.annotate({ description: 'Username' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasOpensearchServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        DbaasUserPasswordSchema.annotate({ description: 'New password' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasOpensearchNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasOpensearchServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserOpensearchSecretsSchema),
})

export const getDbaasOpensearchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServiceOpensearchSchema),
})

export const putDbaasOpensearchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'max-index-count': Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        ).annotate({
          description: 'Maximum number of indexes to keep before deleting the oldest one',
        }),
      ),
      'keep-index-refresh-interval': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'index-patterns': Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            'max-index-count': Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  ),
              ).annotate({ description: 'Maximum number of indexes to keep' }),
            ),
            'sorting-algorithm': Schema.optionalKey(
              Schema.Literals(['alphabetical', 'creation_date']).annotate({
                description: 'Deletion sorting algorithm',
              }),
            ),
            pattern: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ).annotate({ description: 'fnmatch pattern' }),
            ),
          }),
        ).annotate({
          description:
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      'index-template': Schema.optionalKey(
        Schema.Struct({
          'mapping-nested-objects-limit': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(100000n),
                ),
            ).annotate({
              description:
                'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
            }),
          ),
          'number-of-replicas': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(29n),
                ),
            ).annotate({ description: 'The number of replicas each primary shard has.' }),
          ),
          'number-of-shards': Schema.optionalKey(
            Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1024n),
              )
              .annotate({ description: 'The number of primary shards that an index should have.' }),
          ),
        }).annotate({ description: 'Template settings for all new indexes' }),
      ),
      'opensearch-settings': Schema.optionalKey(
        JsonSchemaOpensearchSchema.annotate({ description: 'OpenSearch-specific settings' }),
      ),
      version: Schema.optionalKey(Schema.String.annotate({ description: 'Version' })),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
      'opensearch-dashboards': Schema.optionalKey(
        Schema.Struct({
          'opensearch-request-timeout': Schema.optionalKey(
            Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(5000n),
                Schema.isLessThanOrEqualToBigInt(120000n),
              )
              .annotate({
                description:
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable or disable OpenSearch Dashboards (default: true)',
            }),
          ),
          'max-old-space-size': Schema.optionalKey(
            Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(64n),
                Schema.isLessThanOrEqualToBigInt(1024n),
              )
              .annotate({
                description:
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              }),
          ),
        }).annotate({ description: 'OpenSearch Dashboards settings' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasOpensearchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'max-index-count': Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        ).annotate({
          description: 'Maximum number of indexes to keep before deleting the oldest one',
        }),
      ),
      'keep-index-refresh-interval': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'fork-from-service': Schema.optionalKey(
        DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
      ),
      'index-patterns': Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            'max-index-count': Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  ),
              ).annotate({ description: 'Maximum number of indexes to keep' }),
            ),
            'sorting-algorithm': Schema.optionalKey(
              Schema.Literals(['alphabetical', 'creation_date']).annotate({
                description: 'Deletion sorting algorithm',
              }),
            ),
            pattern: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ).annotate({ description: 'fnmatch pattern' }),
            ),
          }),
        ).annotate({
          description:
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      'index-template': Schema.optionalKey(
        Schema.Struct({
          'mapping-nested-objects-limit': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(100000n),
                ),
            ).annotate({
              description:
                'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
            }),
          ),
          'number-of-replicas': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(29n),
                ),
            ).annotate({ description: 'The number of replicas each primary shard has.' }),
          ),
          'number-of-shards': Schema.optionalKey(
            Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1024n),
              )
              .annotate({ description: 'The number of primary shards that an index should have.' }),
          ),
        }).annotate({ description: 'Template settings for all new indexes' }),
      ),
      'opensearch-settings': Schema.optionalKey(
        JsonSchemaOpensearchSchema.annotate({ description: 'OpenSearch-specific settings' }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'OpenSearch major version' }),
      ),
      'recovery-backup-name': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Name of a backup to recover from for services that support backup names',
        }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
      'opensearch-dashboards': Schema.optionalKey(
        Schema.Struct({
          'opensearch-request-timeout': Schema.optionalKey(
            Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(5000n),
                Schema.isLessThanOrEqualToBigInt(120000n),
              )
              .annotate({
                description:
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable or disable OpenSearch Dashboards (default: true)',
            }),
          ),
          'max-old-space-size': Schema.optionalKey(
            Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(64n),
                Schema.isLessThanOrEqualToBigInt(1024n),
              )
              .annotate({
                description:
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              }),
          ),
        }).annotate({ description: 'OpenSearch Dashboards settings' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasOpensearchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstancePoolIdScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.Union([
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
        .annotate({ description: 'Number of managed Instances' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getInstancePoolHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'instance-pools': Schema.optionalKey(Schema.Array(InstancePoolSchema)) }),
  ),
})

export const postInstancePoolHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'application-consistent-snapshot-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable application consistent snapshots' }),
      ),
      'anti-affinity-groups': Schema.optionalKey(
        Schema.Array(AntiAffinityGroupRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instance Pool Anti-affinity Groups' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Instance Pool description' }),
      ),
      'public-ip-assignment': Schema.optionalKey(
        Schema.Literals(['inet4', 'dual', 'none']).annotate({
          description:
            "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
        }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Instance Pool Labels' })),
      'security-groups': Schema.optionalKey(
        Schema.Array(SecurityGroupRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instance Pool Security Groups' }),
      ),
      'elastic-ips': Schema.optionalKey(
        Schema.Array(ElasticIpRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instances Elastic IPs' }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Instance Pool name' }),
      'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instances type' }),
      'min-available': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({ description: 'Minimum number of running Instances' }),
      ),
      'private-networks': Schema.optionalKey(
        Schema.Array(PrivateNetworkRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instance Pool Private Networks' }),
      ),
      template: TemplateRefSchema.annotate({ description: 'Instances template' }),
      size: Schema.Union([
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
          Schema.isGreaterThanBigInt(0n),
        )
        .annotate({ description: 'Number of Instances' }),
      'ssh-key': Schema.optionalKey(SshKeyRefSchema.annotate({ description: 'Instances SSH key' })),
      'instance-prefix': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({ description: 'Prefix to apply to Instances names (default: pool)' }),
      ),
      'user-data': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32768, {
            expected: 'a string of at most 32768 characters',
          }),
        ).annotate({ description: 'Instances Cloud-init user-data' }),
      ),
      'deploy-target': Schema.optionalKey(
        DeployTargetRefSchema.annotate({ description: 'Deploy Target to deploy Instances on' }),
      ),
      'ipv6-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        }),
      ),
      'disk-size': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(10n),
          Schema.isLessThanOrEqualToBigInt(51200n),
        )
        .annotate({ description: 'Instances disk size in GiB' }),
      'ssh-keys': Schema.optionalKey(
        Schema.Array(SshKeyRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instances SSH Keys' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getInstancePoolIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InstancePoolSchema),
})

export const putInstancePoolIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'application-consistent-snapshot-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable application consistent snapshots' }),
      ),
      'anti-affinity-groups': Schema.optionalKey(
        Schema.NullOr(Schema.Array(AntiAffinityGroupRefSchema).check(Schema.isUnique())).annotate({
          description: 'Instance Pool Anti-affinity Groups',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Instance Pool description' }),
      ),
      'public-ip-assignment': Schema.optionalKey(
        Schema.Literals(['inet4', 'dual']).annotate({
          description: 'Determines public IP assignment of the Instances.',
        }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Instance Pool Labels' })),
      'security-groups': Schema.optionalKey(
        Schema.NullOr(Schema.Array(SecurityGroupRefSchema).check(Schema.isUnique())).annotate({
          description: 'Instance Pool Security Groups',
        }),
      ),
      'elastic-ips': Schema.optionalKey(
        Schema.NullOr(Schema.Array(ElasticIpRefSchema)).annotate({
          description: 'Instances Elastic IPs',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Instance Pool name' }),
      ),
      'instance-type': Schema.optionalKey(
        InstanceTypeRefSchema.annotate({ description: 'Instances type' }),
      ),
      'min-available': Schema.optionalKey(
        Schema.NullOr(
          Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        ).annotate({ description: 'Minimum number of running Instances' }),
      ),
      'private-networks': Schema.optionalKey(
        Schema.NullOr(Schema.Array(PrivateNetworkRefSchema).check(Schema.isUnique())).annotate({
          description: 'Instance Pool Private Networks',
        }),
      ),
      template: Schema.optionalKey(
        TemplateRefSchema.annotate({ description: 'Instances template' }),
      ),
      'ssh-key': Schema.optionalKey(
        Schema.NullOr(SshKeyRefSchema).annotate({ description: 'Instances SSH key' }),
      ),
      'instance-prefix': Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Prefix to apply to Instances names (default: pool)',
        }),
      ),
      'user-data': Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ).annotate({ description: 'Instances Cloud-init user-data' }),
      ),
      'deploy-target': Schema.optionalKey(
        Schema.NullOr(DeployTargetRefSchema).annotate({
          description: 'Instance Pool Deploy Target',
        }),
      ),
      'ipv6-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        }),
      ),
      'disk-size': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(10n),
            Schema.isLessThanOrEqualToBigInt(51200n),
          )
          .annotate({ description: 'Instances disk size in GiB' }),
      ),
      'ssh-keys': Schema.optionalKey(
        Schema.NullOr(Schema.Array(SshKeyRefSchema).check(Schema.isUnique())).annotate({
          description: 'Instances SSH keys',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteInstancePoolIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteInstancePoolIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      field: Schema.Literals([
        'anti-affinity-groups',
        'description',
        'labels',
        'security-groups',
        'elastic-ips',
        'private-networks',
        'ssh-key',
        'user-data',
        'deploy-target',
        'ipv6-enabled',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstancePoolIdEvictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      instances: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postInstanceIdCreateSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getInstanceIdPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InstancePasswordSchema),
})

export const putInstanceIdResizeDiskHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'disk-size': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(10n),
          Schema.isLessThanOrEqualToBigInt(51200n),
        )
        .annotate({ description: 'Instance disk size in GiB' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'rescue-profile': Schema.optionalKey(
        Schema.Literals(['netboot-efi', 'netboot']).annotate({
          description: 'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postInstanceIdEnableTpmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdAddProtectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteInstanceIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()), field: Schema.Literal('labels') }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdRemoveProtectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      template: Schema.optionalKey(
        TemplateRefSchema.annotate({ description: 'Template to recreate Instance from' }),
      ),
      'disk-size': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(10n),
            Schema.isLessThanOrEqualToBigInt(51200n),
          )
          .annotate({ description: 'Instance disk size in GiB' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InstanceSchema),
})

export const putInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Instance name' }),
      ),
      'user-data': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32768, {
            expected: 'a string of at most 32768 characters',
          }),
        ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
      ),
      'public-ip-assignment': Schema.optionalKey(
        PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
      ),
      labels: Schema.optionalKey(
        Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
      ),
      'application-consistent-snapshot-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable/Disable Application Consistent Snapshot for Instance',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putInstanceIdRebootHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getInstanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'manager-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      'manager-type': Schema.optionalKey(Schema.Literal('instance-pool')),
      'ip-address': Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      instances: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            'public-ip-assignment': Schema.optionalKey(
              PublicIpAssignmentSchema.annotate({ description: 'Instance public IP assignment' }),
            ),
            labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
            'security-groups': Schema.optionalKey(
              Schema.Array(SecurityGroupSchema).annotate({
                description: 'Instance Security Groups',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Instance name' }),
            ),
            'instance-type': Schema.optionalKey(
              InstanceTypeSchema.annotate({ description: 'Instance Type' }),
            ),
            'private-networks': Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Private Network ID',
                    }),
                  ),
                  'mac-address': Schema.optionalKey(
                    Schema.String.annotate({ description: 'Private Network MAC address' }),
                  ),
                }).annotate({ description: 'Private Network' }),
              ).annotate({ description: 'Instance Private Networks' }),
            ),
            template: Schema.optionalKey(
              TemplateSchema.annotate({ description: 'Instance Template' }),
            ),
            state: Schema.optionalKey(
              InstanceStateSchema.annotate({ description: 'Instance state' }),
            ),
            'ssh-key': Schema.optionalKey(
              SshKeySchema.annotate({ description: 'Instance SSH Key' }),
            ),
            'mac-address': Schema.optionalKey(
              Schema.String.annotate({ description: 'Instance MAC address' }),
            ),
            manager: Schema.optionalKey(
              ManagerSchema.annotate({ description: 'Instance manager' }),
            ),
            'ipv6-address': Schema.optionalKey(
              Schema.String.annotate({ description: 'Instance IPv6 address' }),
            ),
            id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance ID' }),
            ),
            'ssh-keys': Schema.optionalKey(
              Schema.Array(SshKeySchema).annotate({ description: 'Instance SSH Keys' }),
            ),
            'created-at': Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Instance creation date' }),
            ),
            'public-ip': Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                ),
              ).annotate({ description: 'Instance public IPv4 address' }),
            ),
          }).annotate({ description: 'Instance' }),
        ),
      ),
    }),
  ),
})

export const postInstanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'application-consistent-snapshot-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable application-consistent snapshot for the instance',
        }),
      ),
      'anti-affinity-groups': Schema.optionalKey(
        Schema.Array(AntiAffinityGroupRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instance Anti-affinity Groups' }),
      ),
      'public-ip-assignment': Schema.optionalKey(
        PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
      'auto-start': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start Instance on creation (default: true)' }),
      ),
      'security-groups': Schema.optionalKey(
        Schema.Array(SecurityGroupRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instance Security Groups' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Instance name' }),
      ),
      'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
      template: TemplateRefSchema.annotate({ description: 'Instance Template' }),
      'secureboot-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable secure boot' }),
      ),
      'ssh-key': Schema.optionalKey(
        SshKeyRefSchema.annotate({ description: 'Instance SSH Key', jsonSchemaDeprecated: true }),
      ),
      'user-data': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32768, {
            expected: 'a string of at most 32768 characters',
          }),
        ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
      ),
      'tpm-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable Trusted Platform Module (TPM)' }),
      ),
      'deploy-target': Schema.optionalKey(
        DeployTargetRefSchema.annotate({ description: 'Instance Deploy Target' }),
      ),
      'ipv6-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        }),
      ),
      'disk-size': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(10n),
          Schema.isLessThanOrEqualToBigInt(51200n),
        )
        .annotate({ description: 'Instance disk size in GiB' }),
      'ssh-keys': Schema.optionalKey(
        Schema.Array(SshKeyRefSchema)
          .check(Schema.isUnique())
          .annotate({ description: 'Instance SSH Keys' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postInstanceInstanceIdRevertSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'instance-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Snapshot ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasValkeyNameMigrationStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasValkeyServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        DbaasUserPasswordSchema.annotate({ description: 'New password' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ 'access-control': Schema.optionalKey(DbaasValkeyUserAccessControlSchema) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasValkeyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServiceValkeySchema),
})

export const putDbaasValkeyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      migration: Schema.optionalKey(
        Schema.Struct({
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(65535n),
            )
            .annotate({ description: 'Port number of the server where to migrate data from' }),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The server where to migrate data from is secured with SSL',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Database name for bootstrapping the initial connection' }),
          ),
          'ignore-dbs': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: Schema.optionalKey(
            EnumMigrationMethodSchema.annotate({ description: 'The migration method to be used' }),
          ),
        }).annotate({ description: 'Migrate data from existing server' }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Valkey major version' }),
      ),
      'valkey-settings': Schema.optionalKey(
        JsonSchemaValkeySchema.annotate({ description: 'Valkey.conf settings' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasValkeyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'valkey-settings': Schema.optionalKey(
        JsonSchemaValkeySchema.annotate({ description: 'Valkey.conf settings' }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'fork-from-service': Schema.optionalKey(
        DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Valkey major version' }),
      ),
      'recovery-backup-name': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Name of a backup to recover from for services that support backup names',
        }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
      migration: Schema.optionalKey(
        Schema.Struct({
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(65535n),
            )
            .annotate({ description: 'Port number of the server where to migrate data from' }),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The server where to migrate data from is secured with SSL',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Database name for bootstrapping the initial connection' }),
          ),
          'ignore-dbs': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: Schema.optionalKey(
            EnumMigrationMethodSchema.annotate({ description: 'The migration method to be used' }),
          ),
        }).annotate({ description: 'Migrate data from existing server' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasValkeyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasValkeyNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasValkeyServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserValkeySecretsSchema),
})

export const getDbaasValkeyServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasValkeyUsersSchema),
})

export const postDbaasValkeyServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
      'access-control': Schema.optionalKey(DbaasValkeyUserAccessControlSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getReverseDnsElasticIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ReverseDnsRecordSchema),
})

export const postReverseDnsElasticIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'domain-name': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 253, {
            expected: 'a string of at most 253 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteReverseDnsElasticIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getReverseDnsInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ReverseDnsRecordSchema),
})

export const postReverseDnsInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'domain-name': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 253, {
            expected: 'a string of at most 253 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteReverseDnsInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAntiAffinityGroupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'anti-affinity-groups': Schema.optionalKey(Schema.Array(AntiAffinityGroupSchema)),
    }),
  ),
})

export const postAntiAffinityGroupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Anti-affinity Group name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Anti-affinity Group description' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAntiAffinityGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(AntiAffinityGroupSchema),
})

export const deleteAntiAffinityGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getUsageReportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      usage: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            from: Schema.optionalKey(
              Schema.String.annotate({ description: 'Period Start Date', readOnly: true }),
            ),
            to: Schema.optionalKey(
              Schema.String.annotate({ description: 'Period End Date', readOnly: true }),
            ),
            product: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product', readOnly: true }),
            ),
            variable: Schema.optionalKey(
              Schema.String.annotate({ description: 'Variable', readOnly: true }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Description', readOnly: true }),
            ),
            quantity: Schema.optionalKey(
              Schema.String.annotate({ description: 'Quantity', readOnly: true }),
            ),
            unit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unit', readOnly: true }),
            ),
          }).annotate({ description: 'Usage' }),
        ),
      ),
    }),
  ),
})

export const getEventHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const deleteSecurityGroupIdRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'rule-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSecurityGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'security-groups': Schema.optionalKey(Schema.Array(SecurityGroupSchema)) }),
  ),
})

export const postSecurityGroupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Security Group name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Security Group description' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSecurityGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SecurityGroupSchema),
})

export const deleteSecurityGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSecurityGroupIdAttachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ instance: InstanceSchema.annotate({ description: 'Compute instance' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postSecurityGroupIdRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'flow-direction': Schema.Literals(['ingress', 'egress']).annotate({
        description: 'Network flow direction to match',
      }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Security Group rule description' }),
      ),
      network: Schema.optionalKey(
        Schema.String.annotate({ description: 'CIDR-formatted network allowed' }),
      ),
      'security-group': Schema.optionalKey(
        SecurityGroupResourceSchema.annotate({ description: 'Security Group allowed' }),
      ),
      protocol: Schema.Literals([
        'tcp',
        'esp',
        'icmp',
        'udp',
        'gre',
        'ah',
        'ipip',
        'icmpv6',
      ]).annotate({ description: 'Network protocol' }),
      icmp: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(-1n),
                  Schema.isLessThanOrEqualToBigInt(254n),
                ),
            ),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(-1n),
                  Schema.isLessThanOrEqualToBigInt(254n),
                ),
            ),
          ),
        }).annotate({ description: 'ICMP details (default: -1 (ANY))' }),
      ),
      'start-port': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'Start port of the range' }),
      ),
      'end-port': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(65535n),
          )
          .annotate({ description: 'End port of the range' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSecurityGroupIdRemoveSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      cidr: Schema.String.annotate({ description: 'CIDR-formatted network to remove' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSecurityGroupIdDetachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ instance: InstanceSchema.annotate({ description: 'Compute instance' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSecurityGroupIdAddSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      cidr: Schema.String.annotate({ description: 'CIDR-formatted network to add' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasGrafanaNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasGrafanaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserGrafanaSecretsSchema),
})

export const putDbaasGrafanaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        DbaasUserPasswordSchema.annotate({ description: 'New password' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasGrafanaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServiceGrafanaSchema),
})

export const putDbaasGrafanaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'grafana-settings': Schema.optionalKey(
        JsonSchemaGrafanaSchema.annotate({ description: 'Grafana specific settings' }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Allowed CIDR address blocks for incoming connections',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasGrafanaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'fork-from-service': Schema.optionalKey(
        DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
      ),
      'grafana-settings': Schema.optionalKey(
        JsonSchemaGrafanaSchema.annotate({ description: 'Grafana specific settings' }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Allowed CIDR address blocks for incoming connections',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasGrafanaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postKmsKeyIdDisableKeyRotationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DisableKmsKeyRotationResponseSchema),
})

export const getKmsKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GetKmsKeyResponseSchema),
})

export const postKmsKeyIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const getKmsKeyIdListKeyRotationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ListKmsKeyRotationsResponseSchema),
})

export const postKmsKeyIdEnableKeyRotationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(EnableKmsKeyRotationRequestSchema),
  response: Schema.toStandardSchemaV1(EnableKmsKeyRotationResponseSchema),
})

export const postKmsKeyIdRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(RotateKmsKeyResponseSchema),
})

export const postKmsKeyIdDecryptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(DecryptRequestSchema),
  response: Schema.toStandardSchemaV1(DecryptResponseSchema),
})

export const postKmsKeyIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postKmsKeyIdEncryptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(EncryptRequestSchema),
  response: Schema.toStandardSchemaV1(EncryptResponseSchema),
})

export const getKmsKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListKmsKeysResponseSchema),
})

export const postKmsKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateKmsKeyRequestSchema),
  response: Schema.toStandardSchemaV1(CreateKmsKeyResponseSchema),
})

export const postKmsKeyIdScheduleDeletionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ScheduleKmsKeyDeletionRequestSchema),
  response: Schema.toStandardSchemaV1(ScheduleKmsKeyDeletionResponseSchema),
})

export const postKmsKeyIdReEncryptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ReEncryptRequestSchema),
  response: Schema.toStandardSchemaV1(ReEncryptResponseSchema),
})

export const postKmsKeyIdReplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ReplicateKmsKeyRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postKmsKeyIdCancelDeletionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postKmsKeyIdGenerateDataKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(GenerateDataKeyRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateDataKeyResponseSchema),
})

export const postDbaasPostgresServiceUpgradeCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ service: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'target-version': DbaasPgTargetVersionsSchema.annotate({
        description: 'Target version for upgrade',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DbaasTaskSchema),
})

export const postDbaasPostgresServiceNameConnectionPoolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: DbaasPgPoolNameSchema.annotate({ description: 'Connection pool name' }),
      'database-name': DbaasDatabaseNameSchema.annotate({ description: 'Service database name' }),
      mode: Schema.optionalKey(
        EnumPgPoolModeSchema.annotate({ description: 'PGBouncer pool mode' }),
      ),
      size: Schema.optionalKey(
        DbaasPgPoolSizeSchema.annotate({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }),
      ),
      username: Schema.optionalKey(
        DbaasPgPoolUsernameSchema.annotate({ description: 'Pool username' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasPostgresServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasPgDatabaseNameSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasPostgresNameMigrationStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasPostgresServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
      'allow-replication': Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasPostgresServiceNameDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'database-name': DbaasDatabaseNameSchema.annotate({ description: 'Service database name' }),
      'lc-collate': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description: 'Default string sort order (LC_COLLATE) for PostgreSQL database',
        }),
      ),
      'lc-ctype': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasPostgresServiceNameUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasPostgresServiceNameUserUsernameAllowReplicationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ 'allow-replication': Schema.optionalKey(Schema.Boolean) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasPostgresUsersSchema),
})

export const putDbaasPostgresNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'database-name': Schema.optionalKey(
        DbaasDatabaseNameSchema.annotate({ description: 'Service database name' }),
      ),
      mode: Schema.optionalKey(
        EnumPgPoolModeSchema.annotate({ description: 'PGBouncer pool mode' }),
      ),
      size: Schema.optionalKey(
        DbaasPgPoolSizeSchema.annotate({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }),
      ),
      username: Schema.optionalKey(
        DbaasPgPoolUsernameSchema.annotate({ description: 'Pool username' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasPostgresServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserPostgresSecretsSchema),
})

export const getDbaasPostgresNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServicePgSchema),
})

export const putDbaasPostgresNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'pgbouncer-settings': Schema.optionalKey(
        JsonSchemaPgbouncerSchema.annotate({
          description: 'PGBouncer connection pooling settings',
        }),
      ),
      'backup-schedule': Schema.optionalKey(
        Schema.Struct({
          'backup-hour': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(23n),
                ),
            ).annotate({
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
          'backup-minute': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(59n),
                ),
            ).annotate({
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
        }),
      ),
      variant: Schema.optionalKey(
        EnumPgVariantSchema.annotate({
          description:
            'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        }),
      ),
      'timescaledb-settings': Schema.optionalKey(
        JsonSchemaTimescaledbSchema.annotate({
          description: 'TimescaleDB extension configuration values',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'pgaudit-settings': Schema.optionalKey(
        JsonSchemaPgauditSchema.annotate({ description: 'PGAudit settings' }),
      ),
      'synchronous-replication': Schema.optionalKey(
        EnumPgSynchronousReplicationSchema.annotate({
          description:
            'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        }),
      ),
      'pglookout-settings': Schema.optionalKey(
        JsonSchemaPglookoutSchema.annotate({ description: 'PGLookout settings' }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      version: Schema.optionalKey(Schema.String.annotate({ description: 'Version' })),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
      'work-mem': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1024n),
          )
          .annotate({
            description:
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          }),
      ),
      'shared-buffers-percentage': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(20n),
            Schema.isLessThanOrEqualToBigInt(60n),
          )
          .annotate({
            description:
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          }),
      ),
      'pg-settings': Schema.optionalKey(
        JsonSchemaPgSchema.annotate({ description: 'PostgreSQL-specific settings' }),
      ),
      migration: Schema.optionalKey(
        Schema.Struct({
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(65535n),
            )
            .annotate({ description: 'Port number of the server where to migrate data from' }),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The server where to migrate data from is secured with SSL',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Database name for bootstrapping the initial connection' }),
          ),
          'ignore-dbs': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: Schema.optionalKey(
            EnumMigrationMethodSchema.annotate({ description: 'The migration method to be used' }),
          ),
        }).annotate({ description: 'Migrate data from existing server' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasPostgresNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'pgbouncer-settings': Schema.optionalKey(
        JsonSchemaPgbouncerSchema.annotate({
          description: 'PGBouncer connection pooling settings',
        }),
      ),
      'backup-schedule': Schema.optionalKey(
        Schema.Struct({
          'backup-hour': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(23n),
                ),
            ).annotate({
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
          'backup-minute': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(59n),
                ),
            ).annotate({
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
        }),
      ),
      variant: Schema.optionalKey(
        EnumPgVariantSchema.annotate({
          description:
            'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        }),
      ),
      integrations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            type: Schema.Literal('read_replica').annotate({ description: 'Integration type' }),
            'source-service': Schema.optionalKey(
              DbaasServiceNameSchema.annotate({ description: 'A source service' }),
            ),
            'dest-service': Schema.optionalKey(
              DbaasServiceNameSchema.annotate({ description: 'A destination service' }),
            ),
            settings: Schema.optionalKey(
              Schema.Struct({}).annotate({ description: 'Integration settings' }),
            ),
          }),
        ).annotate({
          description: 'Service integrations to be enabled when creating the service.',
        }),
      ),
      'timescaledb-settings': Schema.optionalKey(
        JsonSchemaTimescaledbSchema.annotate({
          description: 'TimescaleDB extension configuration values',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'pgaudit-settings': Schema.optionalKey(
        JsonSchemaPgauditSchema.annotate({ description: 'PGAudit settings' }),
      ),
      'fork-from-service': Schema.optionalKey(
        DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
      ),
      'synchronous-replication': Schema.optionalKey(
        EnumPgSynchronousReplicationSchema.annotate({
          description:
            'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        }),
      ),
      'recovery-backup-time': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            'ISO time of a backup to recover from for services that support arbitrary times',
        }),
      ),
      'pglookout-settings': Schema.optionalKey(
        JsonSchemaPglookoutSchema.annotate({ description: 'PGLookout settings' }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      'admin-username': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'Custom username for admin user. This must be set only when a new service is being created.',
        }),
      ),
      version: Schema.optionalKey(
        DbaasPgTargetVersionsSchema.annotate({ description: 'PostgreSQL major version' }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
      'work-mem': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1024n),
          )
          .annotate({
            description:
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          }),
      ),
      'shared-buffers-percentage': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(20n),
            Schema.isLessThanOrEqualToBigInt(60n),
          )
          .annotate({
            description:
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          }),
      ),
      'pg-settings': Schema.optionalKey(
        JsonSchemaPgSchema.annotate({ description: 'PostgreSQL-specific settings' }),
      ),
      'admin-password': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({
          description:
            'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
        }),
      ),
      migration: Schema.optionalKey(
        Schema.Struct({
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(65535n),
            )
            .annotate({ description: 'Port number of the server where to migrate data from' }),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The server where to migrate data from is secured with SSL',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Database name for bootstrapping the initial connection' }),
          ),
          'ignore-dbs': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: Schema.optionalKey(
            EnumMigrationMethodSchema.annotate({ description: 'The migration method to be used' }),
          ),
        }).annotate({ description: 'Migrate data from existing server' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasPostgresNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasPostgresServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        DbaasUserPasswordSchema.annotate({ description: 'New password' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasMysqlServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        DbaasMysqlUserPasswordSchema.annotate({ description: 'New password' }),
      ),
      authentication: Schema.optionalKey(
        EnumMysqlAuthenticationPluginSchema.annotate({ description: 'Authentication method' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasMysqlNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServiceMysqlSchema),
})

export const putDbaasMysqlNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'backup-schedule': Schema.optionalKey(
        Schema.Struct({
          'backup-hour': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(23n),
                ),
            ).annotate({
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
          'backup-minute': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(59n),
                ),
            ).annotate({
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'mysql-settings': Schema.optionalKey(
        JsonSchemaMysqlSchema.annotate({ description: 'MySQL-specific settings' }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      version: Schema.optionalKey(Schema.String.annotate({ description: 'MySQL version' })),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
      migration: Schema.optionalKey(
        Schema.Struct({
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(65535n),
            )
            .annotate({ description: 'Port number of the server where to migrate data from' }),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The server where to migrate data from is secured with SSL',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Database name for bootstrapping the initial connection' }),
          ),
          'ignore-dbs': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: Schema.optionalKey(
            EnumMigrationMethodSchema.annotate({ description: 'The migration method to be used' }),
          ),
        }).annotate({ description: 'Migrate data from existing server' }),
      ),
      'binlog-retention-period': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(600n),
            Schema.isLessThanOrEqualToBigInt(86400n),
          )
          .annotate({
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasMysqlNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'backup-schedule': Schema.optionalKey(
        Schema.Struct({
          'backup-hour': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(23n),
                ),
            ).annotate({
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
          'backup-minute': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                  Schema.isLessThanOrEqualToBigInt(59n),
                ),
            ).annotate({
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
        }),
      ),
      integrations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            type: Schema.Literal('read_replica').annotate({ description: 'Integration type' }),
            'source-service': Schema.optionalKey(
              DbaasServiceNameSchema.annotate({ description: 'A source service' }),
            ),
            'dest-service': Schema.optionalKey(
              DbaasServiceNameSchema.annotate({ description: 'A destination service' }),
            ),
            settings: Schema.optionalKey(
              Schema.Struct({}).annotate({ description: 'Integration settings' }),
            ),
          }),
        ).annotate({
          description: 'Service integrations to be enabled when creating the service.',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'fork-from-service': Schema.optionalKey(
        DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
      ),
      'recovery-backup-time': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description:
            'ISO time of a backup to recover from for services that support arbitrary times',
        }),
      ),
      'mysql-settings': Schema.optionalKey(
        JsonSchemaMysqlSchema.annotate({ description: 'MySQL-specific settings' }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      'admin-username': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            'Custom username for admin user. This must be set only when a new service is being created.',
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'MySQL major version' }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
      'admin-password': Schema.optionalKey(
        DbaasMysqlUserPasswordSchema.annotate({
          description:
            'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
        }),
      ),
      migration: Schema.optionalKey(
        Schema.Struct({
          host: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(65535n),
            )
            .annotate({ description: 'Port number of the server where to migrate data from' }),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The server where to migrate data from is secured with SSL',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({ description: 'Database name for bootstrapping the initial connection' }),
          ),
          'ignore-dbs': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: Schema.optionalKey(
            EnumMigrationMethodSchema.annotate({ description: 'The migration method to be used' }),
          ),
        }).annotate({ description: 'Migrate data from existing server' }),
      ),
      'binlog-retention-period': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(600n),
            Schema.isLessThanOrEqualToBigInt(86400n),
          )
          .annotate({
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasMysqlNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasMysqlServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
      authentication: Schema.optionalKey(
        EnumMysqlAuthenticationPluginSchema.annotate({ description: 'Authentication option' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasMysqlServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasMysqlDatabaseNameSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasMysqlNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasMysqlServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserMysqlSecretsSchema),
})

export const putDbaasMysqlNameEnableWritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasMysqlNameMigrationStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasMysqlServiceNameUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasMysqlServiceNameDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'database-name': DbaasDatabaseNameSchema.annotate({ description: 'Service database name' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAiHelpInferenceEngineParametersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GetInferenceEngineHelpResponseSchema),
})

export const getAiModelHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListModelsResponseSchema),
})

export const postAiModelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateModelRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postAiDeploymentIdScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ScaleDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAiDeploymentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ visibility: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListDeploymentsResponseSchema),
})

export const postAiDeploymentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAiApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GetAiApiKeyResponseSchema),
})

export const deleteAiApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchAiApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(UpdateAiApiKeyRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateAiApiKeyResponseSchema),
})

export const postAiApiKeyIdRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(RotateAiApiKeyResponseSchema),
})

export const getAiDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GetDeploymentResponseSchema),
})

export const deleteAiDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchAiDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(UpdateDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAiInstanceTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListAiInstanceTypesResponseSchema),
})

export const getAiModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GetModelResponseSchema),
})

export const deleteAiModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getAiApiKeyIdRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(RevealAiApiKeyResponseSchema),
})

export const getAiApiKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListAiApiKeysResponseSchema),
})

export const postAiApiKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAiApiKeyRequestSchema),
  response: Schema.toStandardSchemaV1(CreateAiApiKeyResponseSchema),
})

export const getAiQuotaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrgConsumptionQuotaResponseSchema),
})

export const getAiDeploymentIdApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(RevealDeploymentApiKeyResponseSchema),
})

export const getAiDeploymentIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stream: Schema.optionalKey(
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
      tail: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDeploymentLogsResponseSchema),
})

export const putPrivateNetworkIdAttachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({
          description: 'Static IP address lease for the corresponding network interface',
        }),
      ),
      instance: Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance ID' }),
        ),
      }).annotate({ description: 'Compute instance' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putPrivateNetworkIdUpdateIpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({
          description: 'Static IP address lease for the corresponding network interface',
        }),
      ),
      instance: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance ID' }),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getPrivateNetworkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'private-networks': Schema.optionalKey(Schema.Array(PrivateNetworkSchema)) }),
  ),
})

export const postPrivateNetworkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Private Network name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Private Network description' }),
      ),
      netmask: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({ description: 'Private Network netmask' }),
      ),
      'start-ip': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({ description: 'Private Network start IP address' }),
      ),
      'end-ip': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({ description: 'Private Network end IP address' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
      options: Schema.optionalKey(
        PrivateNetworkOptionsSchema.annotate({ description: 'DHCP options' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putPrivateNetworkIdDetachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ instance: InstanceSchema.annotate({ description: 'Compute instance' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getPrivateNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(PrivateNetworkSchema),
})

export const putPrivateNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Private Network name' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Private Network description' }),
      ),
      netmask: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({ description: 'Private Network netmask' }),
      ),
      'start-ip': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({ description: 'Private Network start IP address' }),
      ),
      'end-ip': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({ description: 'Private Network end IP address' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
      options: Schema.optionalKey(
        PrivateNetworkOptionsSchema.annotate({ description: 'DHCP options' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deletePrivateNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deletePrivateNetworkIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isUUID()), field: Schema.Literal('labels') }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postIamRoleIdAssumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ttl: Schema.Union([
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
          Schema.isGreaterThanBigInt(0n),
        )
        .annotate({
          description:
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      'org-id': Schema.optionalKey(Schema.String),
      'role-id': Schema.optionalKey(Schema.String),
      secret: Schema.optionalKey(Schema.String),
      'expires-at': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getIamRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(IamRoleSchema),
})

export const putIamRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'IAM Role description' }),
      ),
      permissions: Schema.optionalKey(
        Schema.Array(
          Schema.Literals(['bypass-governance-retention', 'reset-iam-organization-policy']),
        )
          .check(Schema.isUnique())
          .annotate({ description: 'IAM Role permissions' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'IAM Role labels' })),
      'max-session-ttl': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanBigInt(0n),
          )
          .annotate({
            description: 'Maximum TTL requester is allowed to ask for when assuming a role',
          }),
      ),
      'assume-role-policy': Schema.optionalKey(
        IamAssumeRolePolicySchema.annotate({ description: 'IAM Assume role policy' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteIamRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putIamRoleIdPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(IamPolicySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getIamRoleHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'iam-roles': Schema.optionalKey(Schema.Array(IamRoleSchema)) }),
  ),
})

export const postIamRoleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 191, {
          expected: 'a string of at most 191 characters',
        }),
      ).annotate({ description: 'IAM Role name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'IAM Role description' }),
      ),
      permissions: Schema.optionalKey(
        Schema.Array(
          Schema.Literals(['bypass-governance-retention', 'reset-iam-organization-policy']),
        )
          .check(Schema.isUnique())
          .annotate({ description: 'IAM Role permissions' }),
      ),
      editable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
        }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'IAM Role labels' })),
      policy: Schema.optionalKey(IamPolicySchema.annotate({ description: 'IAM Role policy' })),
      'assume-role-policy': Schema.optionalKey(
        IamAssumeRolePolicySchema.annotate({ description: 'IAM Assume role policy' }),
      ),
      'max-session-ttl': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanBigInt(0n),
          )
          .annotate({
            description: 'Maximum TTL requester is allowed to ask for when assuming a role',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putVpcVpcIdSubnetSubnetIdAttachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      'subnet-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
      ipv4: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).annotate({ description: 'Instance IPv4' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getVpcVpcIdRouteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ routes: Schema.optionalKey(Schema.Array(ListRouteEntrySchema)) }),
  ),
})

export const getVpcHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ vpcs: Schema.optionalKey(Schema.Array(ListVpcEntrySchema)) }),
  ),
})

export const postVpcHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'VPC name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ).annotate({ description: 'VPC description' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      'subnet-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ routes: Schema.optionalKey(Schema.Array(ListRouteEntrySchema)) }),
  ),
})

export const postVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      'subnet-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ).annotate({ description: 'Route description' }),
      ),
      destination: Schema.String.annotate({ description: 'Route destination CIDR' }),
      target: Schema.String.annotate({ description: 'Route target' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RouteSchema),
})

export const getVpcVpcIdSubnetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ subnets: Schema.optionalKey(Schema.Array(ListSubnetEntrySchema)) }),
  ),
})

export const postVpcVpcIdSubnetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Subnet name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ).annotate({ description: 'Subnet description' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
      addressfamily: Schema.Literal('inet4').annotate({ description: 'Subnet address family' }),
      'address-space': Schema.Literal('private').annotate({ description: 'Subnet address space' }),
      'ipv4-block': Schema.optionalKey(Schema.String.annotate({ description: 'Subnet ipv4 CIDR' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteVpcVpcIdSubnetSubnetIdRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      'subnet-id': Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getVpcVpcIdSubnetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubnetSchema),
})

export const putVpcVpcIdSubnetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: 'Subnet name' }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
        ).annotate({ description: 'Subnet description' }),
      ),
      labels: Schema.optionalKey(
        Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
      ),
      'ipv4-block': Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Subnet CIDR' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubnetSchema),
})

export const deleteVpcVpcIdSubnetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const putVpcVpcIdSubnetSubnetIdDetachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'vpc-id': Schema.String.check(Schema.isUUID()),
      'subnet-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ instance: InstanceRefSchema.annotate({ description: 'Compute instance' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getVpcIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(VpcSchema),
})

export const putVpcIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: 'VPC name' }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
        ).annotate({ description: 'VPC description' }),
      ),
      labels: Schema.optionalKey(
        Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VpcSchema),
})

export const deleteVpcIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const putDbaasThanosNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasThanosServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserThanosSecretsSchema),
})

export const getDbaasThanosNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServiceThanosSchema),
})

export const putDbaasThanosNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Allowed CIDR address blocks for incoming connections',
        }),
      ),
      'thanos-settings': Schema.optionalKey(
        JsonSchemaThanosSchema.annotate({ description: 'Thanos specific settings' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasThanosNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Allowed CIDR address blocks for incoming connections',
        }),
      ),
      'thanos-settings': Schema.optionalKey(
        JsonSchemaThanosSchema.annotate({ description: 'Thanos specific settings' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasThanosNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasEndpointElasticsearchOutputSchema),
})

export const putDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DbaasEndpointElasticsearchInputUpdateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasExternalEndpointElasticsearchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DbaasEndpointElasticsearchInputCreateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasServiceTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'dbaas-service-types': Schema.optionalKey(Schema.Array(DbaasServiceTypeSchema)),
    }),
  ),
})

export const getDbaasServiceTypeServiceTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-type-name': Schema.String })),
  response: Schema.toStandardSchemaV1(DbaasServiceTypeSchema),
})

export const getInstanceTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InstanceTypeSchema),
})

export const getInstanceTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'instance-types': Schema.optionalKey(Schema.Array(InstanceTypeSchema)) }),
  ),
})

export const getDbaasClickhouseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServiceClickhouseSchema),
})

export const putDbaasClickhouseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'ClickHouse major version' }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'clickhouse-settings': Schema.optionalKey(
        JsonSchemaClickhouseSchema.annotate({ description: 'ClickHouse-specific settings' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasClickhouseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'ClickHouse major version' }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'clickhouse-settings': Schema.optionalKey(
        JsonSchemaClickhouseSchema.annotate({ description: 'ClickHouse-specific settings' }),
      ),
      'fork-from-service': Schema.optionalKey(
        DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
      ),
      'recovery-backup-name': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Name of a backup to recover from for services that support backup names',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasClickhouseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasClickhouseServiceNameRoleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasClickhouseRolesSchema),
})

export const deleteDbaasClickhouseServiceNameRoleRoleUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'service-name': DbaasServiceNameSchema,
      'role-uuid': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasClickhouseServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        DbaasUserPasswordSchema.annotate({ description: 'New password' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema),
})

export const getDbaasClickhouseServiceNameAclConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasClickhouseAclConfigSchema),
})

export const getDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasClickhouseUsersSchema),
})

export const postDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
      password: Schema.optionalKey(DbaasUserPasswordSchema.annotate({ description: 'Password' })),
      roles: Schema.optionalKey(
        Schema.Array(DbaasClickhouseUserRoleInputSchema).annotate({
          description: 'ClickHouse roles to grant to the user',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema),
})

export const getDbaasClickhouseServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema),
})

export const deleteDbaasClickhouseServiceNameUserUserUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'service-name': DbaasServiceNameSchema,
      'user-uuid': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasClickhouseNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSksTemplateKubeVersionVariantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'kube-version': Schema.String,
      variant: Schema.Literals(['standard', 'nvidia']),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'active-template': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
})

export const getDbaasServiceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'dbaas-services': Schema.optionalKey(Schema.Array(DbaasServiceCommonSchema)) }),
  ),
})

export const deleteDbaasServiceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getElasticIpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'elastic-ips': Schema.optionalKey(Schema.Array(ElasticIpSchema)) }),
  ),
})

export const postElasticIpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      addressfamily: Schema.optionalKey(
        Schema.Literals(['inet4', 'inet6']).annotate({
          description: 'Elastic IP address family (default: :inet4)',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Elastic IP description' }),
      ),
      healthcheck: Schema.optionalKey(
        ElasticIpHealthcheckSchema.annotate({ description: 'Elastic IP healthcheck' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteElasticIpIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      field: Schema.Literal('description'),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putElasticIpIdDetachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ instance: InstanceRefSchema.annotate({ description: 'Compute instance' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putElasticIpIdAttachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ instance: InstanceRefSchema.annotate({ description: 'Compute instance' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getElasticIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ElasticIpSchema),
})

export const putElasticIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Elastic IP description' }),
      ),
      healthcheck: Schema.optionalKey(
        ElasticIpHealthcheckSchema.annotate({ description: 'Elastic IP healthcheck' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteElasticIpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getZoneHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ zones: Schema.optionalKey(Schema.Array(ZoneSchema)) }),
  ),
})

export const postDbaasExternalEndpointRsyslogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DbaasEndpointRsyslogInputCreateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasExternalEndpointRsyslogOutputSchema),
})

export const putDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DbaasEndpointRsyslogInputUpdateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postSksClusterKubeconfigIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(SksKubeconfigRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ kubeconfig: Schema.optionalKey(Schema.String) }),
  ),
})

export const getDnsDomainDomainIdRecordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'domain-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'dns-domain-records': Schema.optionalKey(Schema.Array(DnsDomainRecordSchema)),
    }),
  ),
})

export const postDnsDomainDomainIdRecordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'domain-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'DNS domain record name' }),
      type: Schema.Literals([
        'NS',
        'CAA',
        'NAPTR',
        'POOL',
        'A',
        'HINFO',
        'CNAME',
        'SSHFP',
        'SRV',
        'AAAA',
        'MX',
        'TXT',
        'ALIAS',
        'URL',
      ]).annotate({ description: 'DNS domain record type' }),
      content: Schema.String.annotate({ description: 'DNS domain record content' }),
      ttl: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({ description: 'DNS domain record TTL' }),
      ),
      priority: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({ description: 'DNS domain record priority' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDnsDomainHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'dns-domains': Schema.optionalKey(Schema.Array(DnsDomainSchema)) }),
  ),
})

export const postDnsDomainHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'unicode-name': Schema.optionalKey(Schema.String.annotate({ description: 'Domain name' })),
    }).annotate({ description: 'DNS Domain' }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'domain-id': Schema.String.check(Schema.isUUID()),
      'record-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DnsDomainRecordSchema),
})

export const putDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'domain-id': Schema.String.check(Schema.isUUID()),
      'record-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'DNS domain record name' })),
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'DNS domain record content' }),
      ),
      ttl: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanBigInt(0n),
          )
          .annotate({ description: 'DNS domain record TTL' }),
      ),
      priority: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanBigInt(0n),
          )
          .annotate({ description: 'DNS domain record priority' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'domain-id': Schema.String.check(Schema.isUUID()),
      'record-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDnsDomainIdZoneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'zone-file': Schema.optionalKey(Schema.String) }),
  ),
})

export const getDnsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DnsDomainSchema),
})

export const deleteDnsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasCaCertificateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ certificate: Schema.optionalKey(Schema.String) }),
  ),
})

export const getDbaasSettingsGrafanaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          grafana: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'Grafana configuration values' }),
          ),
        }),
      ),
    }),
  ),
})

export const postEnvironmentalImpactEstimateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ sku: Schema.String, metadata: Schema.optionalKey(Schema.Struct({})) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ impact: Schema.Record(Schema.String, ImpactValueWithUnitSchema) }),
  ),
})

export const getEnvironmentalImpactReportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImpactBreakdownSchema),
})

export const getDeployTargetHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'deploy-targets': Schema.optionalKey(Schema.Array(DeployTargetSchema)) }),
  ),
})

export const getDeployTargetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DeployTargetSchema),
})

export const getLiveBalanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LiveBalanceSchema),
})

export const putBlockStorageIdAttachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      instance: InstanceRefSchema.annotate({
        description:
          'Instance to attach to, this can only be done if the volume is not currently attached',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getBlockStorageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(BlockStorageVolumeSchema),
})

export const putBlockStorageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: 'Volume name' }),
      ),
      labels: Schema.optionalKey(
        Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteBlockStorageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postBlockStorageIdCreateSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Snapshot name' }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putBlockStorageIdResizeVolumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.Union([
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
          Schema.isGreaterThanBigInt(0n),
        )
        .annotate({ description: 'Volume size in GiB' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlockStorageVolumeSchema),
})

export const putBlockStorageIdDetachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getBlockStorageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'instance-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'block-storage-volumes': Schema.optionalKey(Schema.Array(BlockStorageVolumeSchema)),
    }),
  ),
})

export const postBlockStorageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Volume name' }),
      ),
      size: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          )
          .annotate({
            description:
              'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          }),
      ),
      labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
      'block-storage-snapshot': Schema.optionalKey(
        BlockStorageSnapshotRefSchema.annotate({ description: 'Block storage snapshot' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasKafkaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasServiceKafkaSchema),
})

export const putDbaasKafkaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'authentication-methods': Schema.optionalKey(
        Schema.Struct({
          certificate: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable certificate/SSL authentication' }),
          ),
          sasl: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable SASL authentication' }),
          ),
        }).annotate({ description: 'Kafka authentication methods' }),
      ),
      'kafka-rest-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable Kafka-REST service' }),
      ),
      'kafka-connect-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'schema-registry-settings': Schema.optionalKey(
        JsonSchemaSchemaRegistrySchema.annotate({ description: 'Schema Registry configuration' }),
      ),
      'kafka-rest-settings': Schema.optionalKey(
        JsonSchemaKafkaRestSchema.annotate({ description: 'Kafka REST configuration' }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'kafka-connect-settings': Schema.optionalKey(
        JsonSchemaKafkaConnectSchema.annotate({
          description: 'Kafka Connect configuration values',
        }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      'kafka-settings': Schema.optionalKey(
        JsonSchemaKafkaSchema.annotate({ description: 'Kafka-specific settings' }),
      ),
      'schema-registry-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable Schema-Registry service' }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Kafka major version' }),
      ),
      plan: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'Subscription plan' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasKafkaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'authentication-methods': Schema.optionalKey(
        Schema.Struct({
          certificate: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable certificate/SSL authentication' }),
          ),
          sasl: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable SASL authentication' }),
          ),
        }).annotate({ description: 'Kafka authentication methods' }),
      ),
      'kafka-rest-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable Kafka-REST service' }),
      ),
      'kafka-connect-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        }),
      ),
      'ip-filter': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        }),
      ),
      'schema-registry-settings': Schema.optionalKey(
        JsonSchemaSchemaRegistrySchema.annotate({ description: 'Schema Registry configuration' }),
      ),
      'kafka-rest-settings': Schema.optionalKey(
        JsonSchemaKafkaRestSchema.annotate({ description: 'Kafka REST configuration' }),
      ),
      'termination-protection': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Service is protected against termination and powering off',
        }),
      ),
      'kafka-connect-settings': Schema.optionalKey(
        JsonSchemaKafkaConnectSchema.annotate({
          description: 'Kafka Connect configuration values',
        }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          dow: Schema.Literals([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ]).annotate({ description: 'Day of week for installing updates' }),
          time: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ).annotate({ description: 'Time for installing updates, UTC' }),
        }).annotate({ description: 'Automatic maintenance settings' }),
      ),
      'kafka-settings': Schema.optionalKey(
        JsonSchemaKafkaSchema.annotate({ description: 'Kafka-specific settings' }),
      ),
      'schema-registry-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable Schema-Registry service' }),
      ),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Kafka major version' }),
      ),
      plan: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'Subscription plan' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasKafkaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasKafkaNameSchemaRegistryAclConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(DbaasKafkaSchemaRegistryAclEntrySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasKafkaServiceNameConnectPasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasUserKafkaConnectSecretsSchema),
})

export const postDbaasKafkaServiceNameUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ username: DbaasUserUsernameSchema.annotate({ description: 'Username' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasKafkaNameTopicAclConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(DbaasKafkaTopicAclEntrySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasKafkaNameSchemaRegistryAclConfigAclIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasKafkaServiceNameUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasKafkaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  response: Schema.toStandardSchemaV1(DbaasUserKafkaSecretsSchema),
})

export const putDbaasKafkaNameMaintenanceStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasKafkaNameAclConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasKafkaAclsSchema),
})

export const putDbaasKafkaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        DbaasUserPasswordSchema.annotate({ description: 'New password' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasKafkaNameTopicAclConfigAclIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(SksNodepoolSchema),
})

export const putSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'anti-affinity-groups': Schema.optionalKey(
        Schema.Array(AntiAffinityGroupRefSchema)
          .check(Schema.isMaxLength(8), Schema.isUnique())
          .annotate({ description: 'Nodepool Anti-affinity Groups' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Nodepool description' }),
      ),
      'public-ip-assignment': Schema.optionalKey(
        Schema.Literals(['inet4', 'dual']).annotate({
          description:
            'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
        }),
      ),
      labels: Schema.optionalKey(
        SksNodepoolLabelsSchema.annotate({ description: 'Nodepool labels' }),
      ),
      taints: Schema.optionalKey(
        SksNodepoolTaintsSchema.annotate({ description: 'Nodepool taints' }),
      ),
      'security-groups': Schema.optionalKey(
        Schema.Array(SecurityGroupRefSchema)
          .check(Schema.isMaxLength(16), Schema.isUnique())
          .annotate({ description: 'Nodepool Security Groups' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Nodepool name, lowercase only' }),
      ),
      'instance-type': Schema.optionalKey(
        InstanceTypeRefSchema.annotate({ description: 'Nodepool instances type' }),
      ),
      'private-networks': Schema.optionalKey(
        Schema.Array(PrivateNetworkRefSchema)
          .check(Schema.isMaxLength(16), Schema.isUnique())
          .annotate({ description: 'Nodepool Private Networks' }),
      ),
      'kubelet-image-gc': Schema.optionalKey(
        KubeletImageGcSchema.annotate({ description: 'Kubelet image GC options' }),
      ),
      'instance-prefix': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({
          description: 'Prefix to apply to managed instances names (default: pool), lowercase only',
        }),
      ),
      'deploy-target': Schema.optionalKey(
        Schema.NullOr(DeployTargetRefSchema).annotate({ description: 'Nodepool Deploy Target' }),
      ),
      'disk-size': Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(20n),
            Schema.isLessThanOrEqualToBigInt(51200n),
          )
          .annotate({ description: 'Nodepool instances disk size in GiB' }),
      ),
      'nvidia-mig-profiles': Schema.optionalKey(
        Schema.NullOr(NvidiaMigProfilesSchema).annotate({ description: 'Nvidia MIG Profiles' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSksClusterIdAuthorityAuthorityCertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      authority: Schema.Literals(['control-plane', 'aggregation', 'kubelet']),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ cacert: Schema.optionalKey(Schema.String) })),
})

export const putSksClusterIdNodepoolSksNodepoolIdScaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.Union([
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
        .annotate({ description: 'Number of instances' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSksClusterIdUpgradeServiceLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSksClusterIdRotateCsiCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSksClusterIdNodepoolSksNodepoolIdEvictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      instances: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSksClusterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'sks-clusters': Schema.optionalKey(Schema.Array(SksClusterSchema)) }),
  ),
})

export const postSksClusterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: 'Cluster description' }),
      ),
      labels: Schema.optionalKey(
        SksClusterLabelsSchema.annotate({ description: 'Cluster Labels' }),
      ),
      cni: Schema.optionalKey(
        Schema.Literals(['calico', 'cilium']).annotate({ description: 'Cluster CNI' }),
      ),
      'auto-upgrade': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable auto upgrade of the control plane to the latest patch version available',
        }),
      ),
      networking: Schema.optionalKey(
        NetworkingSchema.annotate({ description: 'Cluster networking configuration' }),
      ),
      oidc: Schema.optionalKey(SksOidcSchema.annotate({ description: 'Cluster OpenID configmap' })),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Cluster name' }),
      'create-default-security-group': Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Creates an ad-hoc security group based on the choice of the selected CNI',
        }),
      ),
      'enable-kube-proxy': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
        }),
      ),
      level: Schema.Literals(['starter', 'pro']).annotate({ description: 'Cluster service level' }),
      'feature-gates': Schema.optionalKey(
        Schema.Array(Schema.String)
          .check(Schema.isUnique())
          .annotate({
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          }),
      ),
      addons: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'exoscale-cloud-controller',
            'exoscale-container-storage-interface',
            'metrics-server',
            'karpenter',
          ]),
        )
          .check(Schema.isUnique())
          .annotate({ description: 'Cluster addons' }),
      ),
      audit: Schema.optionalKey(
        SksAuditCreateSchema.annotate({ description: 'Kubernetes Audit Log Configuration' }),
      ),
      version: Schema.String.annotate({ description: 'Control plane Kubernetes version' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSksClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SksClusterSchema),
})

export const putSksClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: 'Cluster description' }),
      ),
      labels: Schema.optionalKey(
        SksClusterLabelsSchema.annotate({ description: 'Cluster labels' }),
      ),
      'auto-upgrade': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable auto upgrade of the control plane to the latest patch version available',
        }),
      ),
      oidc: Schema.optionalKey(
        Schema.NullOr(SksOidcSchema).annotate({ description: 'Cluster OpenID configmap' }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Cluster name' }),
      ),
      'enable-operators-ca': Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
        }),
      ),
      'feature-gates': Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
          description:
            'A list of Kubernetes-only Alpha features to enable for API server component',
        }),
      ),
      addons: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'exoscale-cloud-controller',
            'exoscale-container-storage-interface',
            'metrics-server',
            'karpenter',
          ]),
        )
          .check(Schema.isUnique())
          .annotate({ description: 'Cluster addons' }),
      ),
      audit: Schema.optionalKey(
        SksAuditUpdateSchema.annotate({ description: 'Kubernetes Audit Log Configuration' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteSksClusterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSksClusterIdInspectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const putSksClusterIdRotateCcmCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSksClusterIdGenerateKarpenterNodepoolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ nodepool: Schema.optionalKey(Schema.String) }),
  ),
})

export const putSksClusterIdGenerateKarpenterExoscaleNodeclassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'exoscale-nodeclass': Schema.optionalKey(Schema.String) }),
  ),
})

export const postSksClusterIdNodepoolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'anti-affinity-groups': Schema.optionalKey(
        Schema.Array(AntiAffinityGroupRefSchema)
          .check(Schema.isMaxLength(8), Schema.isUnique())
          .annotate({ description: 'Nodepool Anti-affinity Groups' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Nodepool description' }),
      ),
      'public-ip-assignment': Schema.optionalKey(
        Schema.Literals(['inet4', 'dual']).annotate({
          description:
            'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
        }),
      ),
      labels: Schema.optionalKey(
        SksNodepoolLabelsSchema.annotate({ description: 'Nodepool labels' }),
      ),
      taints: Schema.optionalKey(
        SksNodepoolTaintsSchema.annotate({ description: 'Nodepool taints' }),
      ),
      'security-groups': Schema.optionalKey(
        Schema.Array(SecurityGroupRefSchema)
          .check(Schema.isMaxLength(16), Schema.isUnique())
          .annotate({ description: 'Nodepool Security Groups' }),
      ),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Nodepool name, lowercase only' }),
      'instance-type': InstanceTypeRefSchema.annotate({ description: 'Nodepool instances type' }),
      'private-networks': Schema.optionalKey(
        Schema.Array(PrivateNetworkRefSchema)
          .check(Schema.isMaxLength(16), Schema.isUnique())
          .annotate({ description: 'Nodepool Private Networks' }),
      ),
      size: Schema.Union([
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
          Schema.isGreaterThanBigInt(0n),
        )
        .annotate({ description: 'Number of instances' }),
      'kubelet-image-gc': Schema.optionalKey(
        KubeletImageGcSchema.annotate({ description: 'Kubelet image GC options' }),
      ),
      'instance-prefix': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ).annotate({
          description: 'Prefix to apply to instances names (default: pool), lowercase only',
        }),
      ),
      'deploy-target': Schema.optionalKey(
        DeployTargetRefSchema.annotate({ description: 'Nodepool Deploy Target' }),
      ),
      addons: Schema.optionalKey(
        Schema.Array(Schema.Literal('storage-lvm'))
          .check(Schema.isUnique())
          .annotate({ description: 'Nodepool addons' }),
      ),
      'disk-size': Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(20n),
          Schema.isLessThanOrEqualToBigInt(51200n),
        )
        .annotate({ description: 'Nodepool instances disk size in GiB' }),
      'nvidia-mig-profiles': Schema.optionalKey(
        NvidiaMigProfilesSchema.annotate({ description: 'Nvidia MIG Profiles' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSksClusterIdRotateKarpenterCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSksClusterIdRotateOperatorsCaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putSksClusterIdUpgradeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.annotate({ description: 'Control plane Kubernetes version' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getBlockStorageSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(BlockStorageSnapshotSchema),
})

export const putBlockStorageSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({ description: 'Snapshot name' }),
      ),
      labels: Schema.optionalKey(
        Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteBlockStorageSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getBlockStorageSnapshotHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'block-storage-snapshots': Schema.optionalKey(Schema.Array(BlockStorageSnapshotSchema)),
    }),
  ),
})

export const getDbaasExternalIntegrationsServiceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'external-integrations': Schema.optionalKey(Schema.Array(DbaasExternalIntegrationSchema)),
    }),
  ),
})

export const getDbaasExternalIntegrationIntegrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasExternalIntegrationSchema),
})

export const getDbaasExternalEndpointTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'endpoint-types': Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            type: Schema.optionalKey(EnumExternalEndpointTypesSchema),
            'service-types': Schema.optionalKey(Schema.Array(Schema.String)),
            title: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getOrganizationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const postSnapshotIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(SnapshotSchema),
})

export const deleteSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSnapshotHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ snapshots: Schema.optionalKey(Schema.Array(SnapshotSchema)) }),
  ),
})

export const postSnapshotIdPromoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Template name' }),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ).annotate({ description: 'Template description' }),
      ),
      'default-user': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template default user' }),
      ),
      'ssh-key-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable SSH key-based login in the template' }),
      ),
      'password-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable password-based login in the template' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getQuotaEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String })),
  response: Schema.toStandardSchemaV1(QuotaSchema),
})

export const getQuotaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ quotas: Schema.optionalKey(Schema.Array(QuotaSchema)) }),
  ),
})

export const getSksClusterDeprecatedResourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(SksClusterDeprecatedResourceSchema)),
})

export const getDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasEndpointExternalPrometheusOutputSchema),
})

export const putDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DbaasEndpointPrometheusPayloadSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasExternalEndpointPrometheusNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DbaasEndpointPrometheusPayloadSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getApiKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-keys': Schema.optionalKey(Schema.Array(IamApiKeySchema)) }),
  ),
})

export const postApiKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'role-id': Schema.String.check(Schema.isUUID()).annotate({
        description: 'IAM API Key Role ID',
      }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'IAM API Key Name' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(IamApiKeyCreatedSchema),
})

export const getApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IamApiKeySchema),
})

export const deleteApiKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ settings: Schema.optionalKey(DbaasIntegrationSettingsDatadogSchema) }),
  ),
})

export const postDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ settings: Schema.optionalKey(DbaasIntegrationSettingsDatadogSchema) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasSettingsMysqlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          mysql: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'mysql.conf configuration values' }),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasSettingsValkeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          valkey: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'Valkey configuration values' }),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasSettingsThanosHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          thanos: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'Thanos configuration values' }),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasSettingsClickhouseHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          clickhouse: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'ClickHouse configuration values' }),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasIntegrationTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'dbaas-integration-types': Schema.optionalKey(Schema.Array(DbaasIntegrationTypeSchema)),
    }),
  ),
})

export const getEnvImpactPeriodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String })),
  response: Schema.toStandardSchemaV1(EnvImpactReportSchema),
})

export const getOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getIamOrganizationPolicyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IamPolicySchema),
})

export const putIamOrganizationPolicyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IamPolicySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasServiceLogsServiceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(500n),
          )
          .annotate({
            description: 'How many log entries to receive at most, up to 500 (default: 100)',
          }),
      ),
      'sort-order': Schema.optionalKey(
        EnumSortOrderSchema.annotate({
          description: 'Sort order for log messages (default: desc)',
        }),
      ),
      offset: Schema.optionalKey(
        Schema.String.annotate({ description: 'Opaque offset identifier' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DbaasServiceLogsSchema),
})

export const getTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const putTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template name' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template Description' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ 'target-zone': ZoneSchema.annotate({ description: 'Target Zone name' }) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getTemplateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
      family: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ templates: Schema.optionalKey(Schema.Array(TemplateSchema)) }),
  ),
})

export const postTemplateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'application-consistent-snapshot-enabled': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Template with support for Application Consistent Snapshots',
        }),
      ),
      maintainer: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template maintainer' }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template description' }),
      ),
      'ssh-key-enabled': Schema.Boolean.annotate({ description: 'Enable SSH key-based login' }),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'Template name' }),
      'default-user': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template default user' }),
      ),
      size: Schema.optionalKey(
        Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanBigInt(0n),
          )
          .annotate({ description: 'Template size' }),
      ),
      'password-enabled': Schema.Boolean.annotate({ description: 'Enable password-based login' }),
      build: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template build' }),
      ),
      checksum: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Template MD5 checksum' }),
      'boot-mode': Schema.optionalKey(
        Schema.Literals(['legacy', 'uefi']).annotate({
          description: 'Boot mode (default: legacy)',
        }),
      ),
      url: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Template source URL' }),
      version: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ description: 'Template version' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getUserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
  ),
})

export const postUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({ description: 'User Email' }),
      role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasExternalEndpointDatadogNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DbaasEndpointDatadogInputCreateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasExternalEndpointDatadogOutputSchema),
})

export const putDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(DbaasEndpointDatadogInputUpdateSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSosBucketsUsageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'sos-buckets-usage': Schema.optionalKey(Schema.Array(SosBucketUsageSchema)) }),
  ),
})

export const getSshKeyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(SshKeySchema),
})

export const deleteSshKeyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getSshKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'ssh-keys': Schema.optionalKey(Schema.Array(SshKeySchema)) }),
  ),
})

export const postSshKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)).annotate(
        { description: 'SSH key name' },
      ),
      'public-key': Schema.String.annotate({ description: 'Public key value' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasServiceMetricsServiceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.optionalKey(
        Schema.Literals(['hour', 'week', 'year', 'month', 'day']).annotate({
          description: 'Metrics time period (default: hour)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ metrics: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

export const postDbaasTaskMigrationCheckServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ service: DbaasServiceNameSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'source-service-uri': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 512, {
          expected: 'a string of at most 512 characters',
        }),
      ).annotate({
        description:
          'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
      }),
      method: Schema.optionalKey(
        EnumMigrationMethodSchema.annotate({
          description:
            'The migration method to be used (currently supported only by MySQL service type)',
        }),
      ),
      'ignore-dbs': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({
          description:
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getConsoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
      path: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getDbaasIntegrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DbaasIntegrationSchema),
})

export const putDbaasIntegrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.Struct({}).annotate({ description: 'Integration settings' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteDbaasIntegrationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postDbaasIntegrationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'integration-type': EnumIntegrationTypesSchema.annotate({ description: 'Integration type' }),
      'source-service': DbaasServiceNameSchema.annotate({ description: 'A source service' }),
      'dest-service': DbaasServiceNameSchema.annotate({ description: 'A destination service' }),
      settings: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Integration settings' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'integration-type': Schema.String,
      'source-type': Schema.String,
      'dest-type': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          properties: Schema.optionalKey(Schema.Struct({})),
          additionalProperties: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'The JSON schema representing the settings for the given integration type, source, and destination service types.',
        }),
      ),
    }),
  ),
})

export const getDbaasSettingsPgHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          pg: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'postgresql.conf configuration values' }),
          ),
          pglookout: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'PGLookout settings' }),
          ),
          pgbouncer: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'PGBouncer connection pooling settings' }),
          ),
          timescaledb: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'TimescaleDB extension configuration values' }),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasExternalEndpointsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'dbaas-endpoints': Schema.optionalKey(Schema.Array(DbaasExternalEndpointSchema)),
    }),
  ),
})

export const getDbaasMigrationStatusNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema })),
  response: Schema.toStandardSchemaV1(DbaasMigrationStatusSchema),
})

export const getDbaasSettingsKafkaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          kafka: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'Kafka broker configuration values' }),
          ),
          'kafka-connect': Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'Kafka Connect configuration values' }),
          ),
          'kafka-rest': Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'Kafka REST configuration' }),
          ),
          'schema-registry': Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'Schema Registry configuration' }),
          ),
        }),
      ),
    }),
  ),
})

export const postIamOrganizationPolicyResetHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasSettingsOpensearchHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.Struct({
          opensearch: Schema.optionalKey(
            Schema.Struct({
              properties: Schema.optionalKey(Schema.Struct({})),
              additionalProperties: Schema.optionalKey(Schema.Boolean),
              type: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'OpenSearch configuration values' }),
          ),
        }),
      ),
    }),
  ),
})

export const putDbaasExternalEndpointSourceServiceNameAttachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'source-service-name': DbaasServiceNameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'dest-endpoint-id': Schema.String.check(Schema.isUUID()).annotate({
        description: 'External endpoint id',
      }),
      type: EnumExternalEndpointTypesSchema.annotate({ description: 'External endpoint type' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const putDbaasExternalEndpointSourceServiceNameDetachHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'source-service-name': DbaasServiceNameSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'integration-id': Schema.String.check(Schema.isUUID()).annotate({
        description: 'External Integration ID',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDbaasTaskServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service: DbaasServiceNameSchema, id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DbaasTaskSchema),
})

export const getSosBucketPresignedUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
})

export const getSksClusterVersionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'include-deprecated': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ 'sks-cluster-versions': Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})
