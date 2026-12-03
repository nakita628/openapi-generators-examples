import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DbaasNodeStateProgressUpdateSchema = v.pipe(
  v.object({
    completed: v.pipe(
      v.boolean(),
      v.description('Indicates whether this phase has been completed or not'),
    ),
    current: v.optional(
      v.pipe(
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
        v.description('Current progress for this phase. May be missing or null.'),
      ),
    ),
    max: v.optional(
      v.pipe(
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
        v.description('Maximum progress value for this phase. May be missing or null. May change.'),
      ),
    ),
    min: v.optional(
      v.pipe(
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
        v.description('Minimum progress value for this phase. May be missing or null.'),
      ),
    ),
    phase: v.pipe(
      v.picklist(['stream', 'basebackup', 'prepare', 'finalize']),
      v.description('Key identifying this phase'),
    ),
    unit: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unit for current/min/max values. New units may be added.\n                        If null should be treated as generic unit',
        ),
      ),
    ),
  }),
  v.description('Extra information regarding the progress for current state'),
)

export type DbaasNodeStateProgressUpdate = v.InferOutput<typeof DbaasNodeStateProgressUpdateSchema>

export const DbaasNodeStateSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the service node')),
    'progress-updates': v.optional(
      v.pipe(
        v.array(DbaasNodeStateProgressUpdateSchema),
        v.description('Extra information regarding the progress for current state'),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.picklist(['standby', 'master', 'read-replica']),
        v.description('Role of this node. Only returned for a subset of service types'),
      ),
    ),
    state: v.pipe(
      v.picklist(['leaving', 'running', 'syncing_data', 'setting_up_vm', 'unknown']),
      v.description('Current state of the service node'),
    ),
  }),
  v.description('Automatic maintenance settings'),
)

export type DbaasNodeState = v.InferOutput<typeof DbaasNodeStateSchema>

export const EnvImpactDetailSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('Value')),
    amount: v.pipe(v.number(), v.description('Amount')),
    unit: v.pipe(v.string(), v.description('Unit')),
  }),
)

export type EnvImpactDetail = v.InferOutput<typeof EnvImpactDetailSchema>

export const EnvImpactIndicatorSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('Value')),
    amount: v.pipe(v.number(), v.description('Amount')),
    unit: v.pipe(v.string(), v.description('Unit')),
    details: v.pipe(v.array(EnvImpactDetailSchema), v.description('Details')),
  }),
)

export type EnvImpactIndicator = v.InferOutput<typeof EnvImpactIndicatorSchema>

export const DbaasEndpointElasticsearchInputCreateSchema = v.partial(
  v.object({
    settings: v.object({
      ca: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded CA certificate'),
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
        v.description('Elasticsearch connection URL'),
      ),
      'index-prefix': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
        v.description('Elasticsearch index prefix'),
      ),
      'index-days-max': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(10000n),
          ),
          v.description('Maximum number of days of logs to keep'),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(120n),
          ),
          v.description('Elasticsearch request timeout limit'),
        ),
      ),
    }),
  }),
)

export type DbaasEndpointElasticsearchInputCreate = v.InferOutput<
  typeof DbaasEndpointElasticsearchInputCreateSchema
>

export const DbaasIntegrationSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Description of the integration')),
    settings: v.pipe(v.object({}), v.description('Integration settings')),
    type: v.pipe(v.string(), v.description('Integration type')),
    'is-enabled': v.pipe(v.boolean(), v.description('Whether the integration is enabled or not')),
    source: v.pipe(v.string(), v.description('Source service name')),
    'is-active': v.pipe(v.boolean(), v.description('Whether the integration is active or not')),
    status: v.pipe(v.string(), v.description('Integration status')),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Integration id'),
    ),
    dest: v.pipe(v.string(), v.description('Destination service name')),
  }),
)

export type DbaasIntegration = v.InferOutput<typeof DbaasIntegrationSchema>

export const DbaasServiceNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(63))

export type DbaasServiceName = v.InferOutput<typeof DbaasServiceNameSchema>

export const DbaasServiceTypeNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(64),
)

export type DbaasServiceTypeName = v.InferOutput<typeof DbaasServiceTypeNameSchema>

export const EnumServiceStateSchema = v.picklist([
  'running',
  'rebuilding',
  'rebalancing',
  'poweroff',
])

export type EnumServiceState = v.InferOutput<typeof EnumServiceStateSchema>

export const DbaasServiceBackupSchema = v.pipe(
  v.object({
    'backup-name': v.pipe(v.string(), v.description('Internal name of this backup')),
    'backup-time': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Backup timestamp (ISO 8601)'),
    ),
    'data-size': v.pipe(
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
      v.description("Backup's original size before compression"),
    ),
  }),
  v.description('List of backups for the service'),
)

export type DbaasServiceBackup = v.InferOutput<typeof DbaasServiceBackupSchema>

export const JsonSchemaClickhouseSchema = v.object({
  server_settings: v.optional(
    v.pipe(
      v.strictObject({
        vector_similarity_index_cache_size: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(0.5)), 0.07),
          v.description(
            'Fraction of total server memory allocated to the vector similarity index cache. 0 disables the cache. Default is 0.07 (7% of server memory). Only effective on ClickHouse 25.8+.',
          ),
          v.metadata({ examples: [0.07] }),
        ),
      }),
      v.description(
        'ClickHouse server settings, which can be found in the `system.server_settings` table.',
      ),
    ),
  ),
  tiered_storage_move_factor: v.pipe(
    v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.2),
    v.description(
      'The percentage of free disk space required on local storage before data is moved to object storage. A value of 0.2 means data is moved when local storage has less than 20% free space.',
    ),
    v.metadata({ examples: [0.2] }),
  ),
})

export type JsonSchemaClickhouse = v.InferOutput<typeof JsonSchemaClickhouseSchema>

export const DbaasServiceNotificationSchema = v.pipe(
  v.object({
    level: v.pipe(v.picklist(['warning', 'notice']), v.description('Notification level')),
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('Human notification message'),
    ),
    type: v.pipe(
      v.picklist(['service_powered_off_removal', 'service_end_of_life']),
      v.description('Notification type'),
    ),
    metadata: v.pipe(v.object({}), v.description('Notification type')),
  }),
  v.description('Service notifications'),
)

export type DbaasServiceNotification = v.InferOutput<typeof DbaasServiceNotificationSchema>

export const EnumComponentRouteSchema = v.picklist(['dynamic', 'private', 'public', 'privatelink'])

export type EnumComponentRoute = v.InferOutput<typeof EnumComponentRouteSchema>

export const EnumComponentUsageSchema = v.picklist(['primary', 'replica'])

export type EnumComponentUsage = v.InferOutput<typeof EnumComponentUsageSchema>

export const DbaasServiceUpdateSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the update')),
      deadline: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Deadline for installing the update'),
      ),
      'start-after': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The earliest time the update will be automatically applied'),
      ),
      'start-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the update will be automatically applied'),
      ),
    }),
  ),
  v.description('Update waiting to be installed'),
)

export type DbaasServiceUpdate = v.InferOutput<typeof DbaasServiceUpdateSchema>

export const DbaasServiceMaintenanceSchema = v.pipe(
  v.object({
    dow: v.pipe(
      v.picklist([
        'saturday',
        'tuesday',
        'never',
        'wednesday',
        'sunday',
        'friday',
        'monday',
        'thursday',
      ]),
      v.description('Day of week for installing updates'),
    ),
    time: v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description('Time for installing updates, UTC'),
    ),
    updates: v.pipe(
      v.array(DbaasServiceUpdateSchema),
      v.description('List of updates waiting to be installed'),
    ),
  }),
  v.description('Automatic maintenance settings'),
)

export type DbaasServiceMaintenance = v.InferOutput<typeof DbaasServiceMaintenanceSchema>

export const DbaasUserUsernameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type DbaasUserUsername = v.InferOutput<typeof DbaasUserUsernameSchema>

export const DbaasClickhouseUserSchema = v.object({
  username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
  uuid: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  required: v.optional(v.boolean()),
})

export type DbaasClickhouseUser = v.InferOutput<typeof DbaasClickhouseUserSchema>

export const DbaasServiceClickhouseSchema = v.object({
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(
        v.object({
          uri: v.array(v.string()),
          'mysql-uri': v.string(),
          'arrowflight-uri': v.string(),
        }),
      ),
      v.description('ClickHouse connection information properties'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Allowed CIDR address blocks for incoming connections'),
    ),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  'clickhouse-settings': v.optional(
    v.pipe(JsonSchemaClickhouseSchema, v.description('ClickHouse-specific settings')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
              ),
            ),
          ),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  version: v.optional(v.pipe(v.string(), v.description('ClickHouse version'))),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  users: v.optional(
    v.pipe(v.array(DbaasClickhouseUserSchema), v.description('List of ClickHouse users')),
  ),
})

export type DbaasServiceClickhouse = v.InferOutput<typeof DbaasServiceClickhouseSchema>

export const EncryptResponseSchema = v.object({
  ciphertext: v.pipe(
    v.string(),
    v.description('The resulting Base64-encoded ciphertext after encryption.'),
  ),
})

export type EncryptResponse = v.InferOutput<typeof EncryptResponseSchema>

export const PrivateNetworkRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Private network ID'),
      ),
    }),
  ),
  v.description('Private network reference'),
)

export type PrivateNetworkRef = v.InferOutput<typeof PrivateNetworkRefSchema>

export const SksAuditEndpointSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type SksAuditEndpoint = v.InferOutput<typeof SksAuditEndpointSchema>

export const ScheduleKmsKeyDeletionResponseSchema = v.partial(
  v.object({
    'delete-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the key deletion'),
    ),
  }),
)

export type ScheduleKmsKeyDeletionResponse = v.InferOutput<
  typeof ScheduleKmsKeyDeletionResponseSchema
>

export const GetDeploymentLogsEntrySchema = v.pipe(
  v.object({
    time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the log entry'),
    ),
    node: v.pipe(v.string(), v.description('Node identifier')),
    message: v.pipe(v.string(), v.description('Log message content')),
  }),
  v.description('A single log entry'),
)

export type GetDeploymentLogsEntry = v.InferOutput<typeof GetDeploymentLogsEntrySchema>

export const GetDeploymentLogsResponseSchema = v.pipe(
  v.object({
    logs: v.pipe(v.array(GetDeploymentLogsEntrySchema), v.description('List of log entries')),
  }),
  v.description('Deployment logs'),
)

export type GetDeploymentLogsResponse = v.InferOutput<typeof GetDeploymentLogsResponseSchema>

export const JsonSchemaSchemaRegistrySchema = v.partial(
  v.strictObject({
    leader_eligibility: v.pipe(
      v.boolean(),
      v.description(
        'If true, Karapace / Schema Registry on the service nodes can participate in leader election. It might be needed to disable this when the schemas topic is replicated to a secondary cluster and Karapace / Schema Registry there must not participate in leader election. Defaults to `true`.',
      ),
      v.metadata({ examples: [true] }),
    ),
    topic_name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?!\.$|\.\.$)[-_.A-Za-z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(249),
      ),
      v.description(
        "The durable single partition topic that acts as the durable log for the data. This topic must be compacted to avoid losing data due to retention policy. Please note that changing this configuration in an existing Schema Registry / Karapace setup leads to previous schemas being inaccessible, data encoded with them potentially unreadable and schema ID sequence put out of order. It's only possible to do the switch while Schema Registry / Karapace is disabled. Defaults to `_schemas`.",
      ),
      v.metadata({ examples: ['_schemas'] }),
    ),
  }),
)

export type JsonSchemaSchemaRegistry = v.InferOutput<typeof JsonSchemaSchemaRegistrySchema>

export const DbaasEndpointOpensearchSchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
    v.description('OpenSearch connection URL'),
  ),
  'index-prefix': v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(1000),
    ),
    v.description('OpenSearch index prefix'),
  ),
  'index-days-max': v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(10000n),
      ),
      v.description('Maximum number of days of logs to keep'),
    ),
  ),
  timeout: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(10n),
        v.maxValue(120n),
      ),
      v.description('OpenSearch request timeout limit'),
    ),
  ),
})

export type DbaasEndpointOpensearch = v.InferOutput<typeof DbaasEndpointOpensearchSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Resource ID'),
      ),
      name: v.pipe(v.string(), v.description('Resource name')),
    }),
  ),
  v.description('Resource'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const DbaasKafkaAclIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))

export type DbaasKafkaAclId = v.InferOutput<typeof DbaasKafkaAclIdSchema>

export const DbaasKafkaTopicAclEntrySchema = v.object({
  id: v.optional(v.pipe(DbaasKafkaAclIdSchema, v.description('Kafka ACL ID'))),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description('Kafka username or username pattern'),
  ),
  topic: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
    v.description('Kafka topic name or pattern'),
  ),
  permission: v.pipe(
    v.picklist(['admin', 'read', 'readwrite', 'write']),
    v.description('Kafka permission'),
  ),
})

export type DbaasKafkaTopicAclEntry = v.InferOutput<typeof DbaasKafkaTopicAclEntrySchema>

export const InstanceStateSchema = v.picklist([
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

export type InstanceState = v.InferOutput<typeof InstanceStateSchema>

export const EnumExternalEndpointTypesSchema = v.picklist([
  'prometheus',
  'opensearch',
  'rsyslog',
  'datadog',
  'elasticsearch',
])

export type EnumExternalEndpointTypes = v.InferOutput<typeof EnumExternalEndpointTypesSchema>

export const OrganizationUsageSchema = v.pipe(
  v.object({
    gpu3: v.optional(
      v.pipe(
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
        v.description('GPU3 count'),
      ),
    ),
    gpua30: v.optional(
      v.pipe(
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
        v.description('GPUA30 count'),
      ),
    ),
    gpu3080ti: v.optional(
      v.pipe(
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
        v.description('GPU3080TI count'),
      ),
    ),
    gpu: v.pipe(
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
      v.description('Total GPU count (sum of all GPU types)'),
    ),
    gpua5000: v.optional(
      v.pipe(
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
        v.description('GPUA5000 count'),
      ),
    ),
    gpurtx6000pro: v.optional(
      v.pipe(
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
        v.description('GPURTX6000PRO count'),
      ),
    ),
  }),
  v.description('Organization GPU usage'),
)

export type OrganizationUsage = v.InferOutput<typeof OrganizationUsageSchema>

export const GetConfederatioUsageResponseSchema = v.pipe(
  v.object({ 'organizations-usages': v.record(v.string(), OrganizationUsageSchema) }),
  v.description('GPU usage for all organizations'),
)

export type GetConfederatioUsageResponse = v.InferOutput<typeof GetConfederatioUsageResponseSchema>

export const ModelRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Associated model name'),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Associated model ID'),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('Model reference. Provide either id or name.'),
)

export type ModelRef = v.InferOutput<typeof ModelRefSchema>

export const DbaasClickhouseUsersSchema = v.partial(
  v.object({ users: v.array(DbaasClickhouseUserSchema) }),
)

export type DbaasClickhouseUsers = v.InferOutput<typeof DbaasClickhouseUsersSchema>

export const DbaasPgPoolSizeSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
  v.minValue(1n),
  v.maxValue(10000n),
)

export type DbaasPgPoolSize = v.InferOutput<typeof DbaasPgPoolSizeSchema>

export const BlockStorageSnapshotRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Block storage snapshot ID'),
      ),
    }),
  ),
  v.description('Target block storage snapshot'),
)

export type BlockStorageSnapshotRef = v.InferOutput<typeof BlockStorageSnapshotRefSchema>

export const SecurityGroupResourceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Security Group ID'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Security Group name'),
      ),
      visibility: v.pipe(
        v.picklist(['private', 'public']),
        v.description(
          'Whether this points to a public security group. This is only valid when in the context of\n                   a rule addition which uses a public security group as a source or destination.',
        ),
      ),
    }),
  ),
  v.description('Security Group'),
)

export type SecurityGroupResource = v.InferOutput<typeof SecurityGroupResourceSchema>

export const SecurityGroupRuleSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Security Group rule description'),
      ),
      'start-port': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description('Start port of the range'),
      ),
      protocol: v.pipe(
        v.picklist(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6']),
        v.description('Network protocol'),
      ),
      icmp: v.pipe(
        v.partial(
          v.object({
            code: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-1n),
              v.maxValue(254n),
            ),
            type: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-1n),
              v.maxValue(254n),
            ),
          }),
        ),
        v.description('ICMP details'),
      ),
      'end-port': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description('End port of the range'),
      ),
      'security-group': v.pipe(
        SecurityGroupResourceSchema,
        v.description('Security Group allowed'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Security Group rule ID'),
        v.metadata({ readOnly: true }),
      ),
      network: v.pipe(v.string(), v.description('CIDR-formatted network allowed')),
      'flow-direction': v.pipe(
        v.picklist(['ingress', 'egress']),
        v.description('Network flow direction to match'),
      ),
    }),
  ),
  v.description('Security Group rule'),
)

export type SecurityGroupRule = v.InferOutput<typeof SecurityGroupRuleSchema>

export const GenerateDataKeyRequestSchema = v.partial(
  v.object({
    'key-spec': v.literal('AES-256'),
    'bytes-count': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
    'encryption-context': v.pipe(
      v.nullable(v.string()),
      v.description(
        'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
      ),
    ),
  }),
)

export type GenerateDataKeyRequest = v.InferOutput<typeof GenerateDataKeyRequestSchema>

export const RecomputeBundleResponseSchema = v.pipe(
  v.object({ message: v.pipe(v.string(), v.description('Status message describing the result')) }),
  v.description('Response from bundle recompute operation'),
)

export type RecomputeBundleResponse = v.InferOutput<typeof RecomputeBundleResponseSchema>

export const DbaasEndpointPrometheusPayloadSchema = v.partial(
  v.object({
    settings: v.partial(
      v.object({
        'basic-auth-password': v.pipe(
          v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
          v.description('Prometheus basic authentication password'),
        ),
        'basic-auth-username': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9\-@_]{5,32}$/),
            v.minCodePoints(5),
            v.maxCodePoints(32),
          ),
          v.description('Prometheus basic authentication username'),
        ),
      }),
    ),
  }),
)

export type DbaasEndpointPrometheusPayload = v.InferOutput<
  typeof DbaasEndpointPrometheusPayloadSchema
>

export const SksNodepoolLabelsSchema = v.record(v.string(), v.string())

export type SksNodepoolLabels = v.InferOutput<typeof SksNodepoolLabelsSchema>

export const AntiAffinityGroupRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Anti-affinity group ID'),
      ),
    }),
  ),
  v.description('Anti-affinity group reference'),
)

export type AntiAffinityGroupRef = v.InferOutput<typeof AntiAffinityGroupRefSchema>

export const CreateAiApiKeyResponseSchema = v.pipe(
  v.object({
    'updated-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Human-readable name for the AI API key')),
    value: v.pipe(v.string(), v.description('Plaintext AI API key value')),
    scope: v.pipe(
      v.string(),
      v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('AI API key ID'),
      v.metadata({ readOnly: true }),
    ),
    'org-uuid': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization UUID that owns this key'),
      v.metadata({ readOnly: true }),
    ),
    'created-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Create AI API key response'),
)

export type CreateAiApiKeyResponse = v.InferOutput<typeof CreateAiApiKeyResponseSchema>

export const SksAuditBearerTokenSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2000),
)

export type SksAuditBearerToken = v.InferOutput<typeof SksAuditBearerTokenSchema>

export const DbaasEndpointOpensearchOptionalFieldsSchema = v.partial(
  v.object({
    url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
      v.description('OpenSearch connection URL'),
    ),
    'index-prefix': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1000),
      ),
      v.description('OpenSearch index prefix'),
    ),
    'index-days-max': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(10000n),
      ),
      v.description('Maximum number of days of logs to keep'),
    ),
    timeout: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(10n),
        v.maxValue(120n),
      ),
      v.description('OpenSearch request timeout limit'),
    ),
  }),
)

export type DbaasEndpointOpensearchOptionalFields = v.InferOutput<
  typeof DbaasEndpointOpensearchOptionalFieldsSchema
>

export const DbaasEndpointOpensearchOutputSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('External integration endpoint name')),
    type: v.pipe(
      EnumExternalEndpointTypesSchema,
      v.description('External integration endpoint type'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External integration endpoint id'),
    ),
    settings: v.pipe(
      DbaasEndpointOpensearchOptionalFieldsSchema,
      v.description('External integration OpenSearch logs configuration'),
    ),
  }),
)

export type DbaasEndpointOpensearchOutput = v.InferOutput<
  typeof DbaasEndpointOpensearchOutputSchema
>

export const DbaasEndpointElasticsearchOptionalFieldsSchema = v.partial(
  v.object({
    url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
      v.description('Elasticsearch connection URL'),
    ),
    'index-prefix': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1000),
      ),
      v.description('Elasticsearch index prefix'),
    ),
    'index-days-max': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(10000n),
      ),
      v.description('Maximum number of days of logs to keep'),
    ),
    timeout: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(10n),
        v.maxValue(120n),
      ),
      v.description('Elasticsearch request timeout limit'),
    ),
  }),
)

export type DbaasEndpointElasticsearchOptionalFields = v.InferOutput<
  typeof DbaasEndpointElasticsearchOptionalFieldsSchema
>

export const DbaasEndpointElasticsearchOutputSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('External integration endpoint name')),
    type: v.pipe(
      EnumExternalEndpointTypesSchema,
      v.description('External integration endpoint type'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External integration endpoint id'),
    ),
    settings: v.pipe(
      DbaasEndpointElasticsearchOptionalFieldsSchema,
      v.description('External integration ElasticSearch logs configuration'),
    ),
  }),
)

export type DbaasEndpointElasticsearchOutput = v.InferOutput<
  typeof DbaasEndpointElasticsearchOutputSchema
>

export const InferenceEngineParameterEntrySchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Parameter description')),
      'allowed-values': v.pipe(v.array(v.string()), v.description('Allowed values')),
      default: v.pipe(v.string(), v.description('Default value if nothing is specified')),
      name: v.pipe(v.string(), v.description('Parameter name')),
      section: v.pipe(v.string(), v.description('Section')),
      type: v.pipe(v.string(), v.description('Parameter type')),
      flags: v.pipe(v.array(v.string()), v.description('Flag name')),
    }),
  ),
  v.description('inference-engine parameter definition'),
)

export type InferenceEngineParameterEntry = v.InferOutput<
  typeof InferenceEngineParameterEntrySchema
>

export const GetInferenceEngineHelpResponseSchema = v.pipe(
  v.object({ parameters: v.array(InferenceEngineParameterEntrySchema) }),
  v.description('List of allowed inference-engine parameters'),
)

export type GetInferenceEngineHelpResponse = v.InferOutput<
  typeof GetInferenceEngineHelpResponseSchema
>

export const LabelsSchema = v.record(v.string(), v.string())

export type Labels = v.InferOutput<typeof LabelsSchema>

export const SubnetSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description('Subnet description'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Subnet name'),
      ),
      'ipv4-block': v.pipe(v.string(), v.description('Subnet ipv4 CIDR')),
      addressfamily: v.pipe(v.picklist(['inet4', 'dual']), v.description('Subnet address family')),
      'address-space': v.pipe(v.literal('private'), v.description('Subnet address space')),
      instances: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Instance uuid'),
                ),
                ipv4: v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Instance Ipv4 address')),
              }),
            ),
            v.description('Subnet attachements'),
          ),
        ),
        v.description('Instances attached to the subnet'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Subnet ID'),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Subnet creation date'),
      ),
    }),
  ),
  v.description('Subnet'),
)

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const ImpactValueWithUnitSchema = v.object({ unit: v.string(), value: v.number() })

export type ImpactValueWithUnit = v.InferOutput<typeof ImpactValueWithUnitSchema>

type ImpactResourceTreeNodeType = {
  impact: { [key: string]: v.InferOutput<typeof ImpactValueWithUnitSchema> }
  usage: v.InferOutput<typeof ImpactValueWithUnitSchema>
  resources: { [key: string]: ImpactResourceTreeNodeType }
}

export const ImpactResourceTreeNodeSchema: v.GenericSchema<ImpactResourceTreeNodeType> = v.pipe(
  v.object({
    impact: v.record(v.string(), ImpactValueWithUnitSchema),
    usage: ImpactValueWithUnitSchema,
    resources: v.record(
      v.string(),
      v.lazy(() => ImpactResourceTreeNodeSchema),
    ),
  }),
  v.description('Hierarchical breakdown of impact for a given level in the catalog tree'),
)

export type ImpactResourceTreeNode = v.InferOutput<typeof ImpactResourceTreeNodeSchema>

export const ZoneImpactSchema = v.pipe(
  v.object({
    impact: v.record(v.string(), ImpactValueWithUnitSchema),
    resources: v.record(v.string(), ImpactResourceTreeNodeSchema),
  }),
  v.description('Hierarchical breakdown of impact in a given zone'),
)

export type ZoneImpact = v.InferOutput<typeof ZoneImpactSchema>

export const DbaasUserValkeySecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('Valkey username')),
      password: v.pipe(v.string(), v.description('Valkey password')),
    }),
  ),
  v.description('Valkey User secrets'),
)

export type DbaasUserValkeySecrets = v.InferOutput<typeof DbaasUserValkeySecretsSchema>

export const EnumRsyslogFormatSchema = v.picklist(['custom', 'rfc3164', 'rfc5424'])

export type EnumRsyslogFormat = v.InferOutput<typeof EnumRsyslogFormatSchema>

export const DbaasEndpointRsyslogInputUpdateSchema = v.partial(
  v.object({
    settings: v.partial(
      v.object({
        format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
        key: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded client key'),
        ),
        logline: v.pipe(
          v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description('Custom syslog message format'),
        ),
        server: v.pipe(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
          v.description('Rsyslog server IP address or hostname'),
        ),
        ca: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded CA certificate'),
        ),
        cert: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded client certificate'),
        ),
        tls: v.pipe(v.boolean(), v.description('Require TLS')),
        port: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(65535n),
          ),
          v.description('Rsyslog server port'),
        ),
        sd: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Structured data block for log message'),
        ),
        'max-message-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(2048n),
            v.maxValue(2147483647n),
          ),
          v.description('Rsyslog max message size'),
        ),
      }),
    ),
  }),
)

export type DbaasEndpointRsyslogInputUpdate = v.InferOutput<
  typeof DbaasEndpointRsyslogInputUpdateSchema
>

export const DbaasUserClickhouseSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('ClickHouse username')),
      password: v.pipe(v.string(), v.description('ClickHouse password')),
    }),
  ),
  v.description('ClickHouse User secrets'),
)

export type DbaasUserClickhouseSecrets = v.InferOutput<typeof DbaasUserClickhouseSecretsSchema>

export const JsonSchemaGrafanaSchema = v.partial(
  v.object({
    allow_embedding: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    cookie_samesite: v.pipe(
      v.picklist(['lax', 'strict', 'none']),
      v.metadata({ examples: ['lax'] }),
    ),
    dashboard_previews_enabled: v.pipe(
      v.boolean(),
      v.description(
        'This feature is new in Grafana 9 and is quite resource intensive. It may cause low-end plans to work more slowly while the dashboard previews are rendering.',
      ),
      v.metadata({ examples: [false] }),
    ),
    metrics_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    auth_azuread: v.strictObject({
      allow_sign_up: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      allowed_domains: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.metadata({ examples: ['mycompany.com'] }),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      allowed_groups: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
                ),
                v.maxCodePoints(36),
              ),
              v.metadata({ examples: ['c0ffee15-c01d-0000-1111-012345abcdef'] }),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      auth_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.metadata({
          examples: ['https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/authorize'],
        }),
      ),
      client_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      ),
      client_secret: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      ),
      token_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.metadata({
          examples: ['https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/token'],
        }),
      ),
    }),
    alerting_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    wal: v.pipe(
      v.boolean(),
      v.description(
        'Setting to enable/disable Write-Ahead Logging. The default value is false (disabled).',
      ),
      v.metadata({ examples: [false] }),
    ),
    unified_alerting_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    auth_github: v.strictObject({
      allow_sign_up: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      allowed_organizations: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[A-Za-z0-9-]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['aiven'] }),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      auto_login: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      client_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      ),
      client_secret: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      ),
      skip_org_role_sync: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      team_ids: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9223372036854776000)),
              v.metadata({ examples: [150] }),
            ),
          ),
          v.maxLength(50),
        ),
      ),
    }),
    user_auto_assign_org: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    dataproxy_send_user_header: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    google_analytics_ua_id: v.pipe(
      v.pipe(v.string(), v.regex(/^(G|UA|YT|MO)-[a-zA-Z0-9-]+$/), v.maxCodePoints(64)),
      v.metadata({ examples: ['UA-123456-4'] }),
    ),
    dashboards_versions_to_keep: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      v.metadata({ examples: [20] }),
    ),
    editors_can_admin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    smtp_server: v.strictObject({
      from_address: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^[A-Za-z0-9_\-\.+'&]+@(([\da-zA-Z])([_\w-]{0,62})\.){0,127}(([\da-zA-Z])[_\w-]{0,61})?([\da-zA-Z]\.((xn\-\-[a-zA-Z\d]+)|([a-zA-Z\d]{2,})))$/,
          ),
          v.maxCodePoints(319),
        ),
        v.metadata({ examples: ['yourgrafanauser@yourdomain.example.com'] }),
      ),
      from_name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[^\x00-\x1F]+$/), v.maxCodePoints(128))),
          v.metadata({ examples: ['Company Grafana'] }),
        ),
      ),
      host: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['smtp.example.com'] }),
      ),
      password: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[^\x00-\x1F]+$/), v.maxCodePoints(255))),
          v.metadata({ examples: ['ein0eemeev5eeth3Ahfu'] }),
        ),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
        v.metadata({ examples: [25] }),
      ),
      skip_verify: v.optional(v.pipe(v.boolean(), v.metadata({ examples: ['false'] }))),
      starttls_policy: v.optional(
        v.pipe(
          v.picklist(['OpportunisticStartTLS', 'MandatoryStartTLS', 'NoStartTLS']),
          v.metadata({ examples: ['NoStartTLS'] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[^\x00-\x1F]+$/), v.maxCodePoints(255))),
          v.metadata({ examples: ['smtpuser'] }),
        ),
      ),
    }),
    auth_gitlab: v.strictObject({
      allow_sign_up: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      allowed_groups: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9-_\/]+$/), v.maxCodePoints(256)),
            v.metadata({ examples: ['aiven/developers'] }),
          ),
        ),
        v.maxLength(50),
      ),
      api_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.metadata({ examples: ['https://gitlab.com/api/v4'] }),
        ),
      ),
      auth_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.metadata({ examples: ['https://gitlab.com/oauth/authorize'] }),
        ),
      ),
      client_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      ),
      client_secret: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      ),
      token_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.metadata({ examples: ['https://gitlab.com/oauth/token'] }),
        ),
      ),
    }),
    alerting_nodata_or_nullvalues: v.pipe(
      v.picklist(['alerting', 'no_data', 'keep_state', 'ok']),
      v.metadata({ examples: ['ok'] }),
    ),
    auth_basic_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    date_formats: v.partial(
      v.strictObject({
        default_timezone: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([a-zA-Z_]+\/){1,2}[a-zA-Z_-]+$|^(Etc\/)?([Uu][Tt][Cc]|[Gg][Mm][Tt])([+-](\d){1,2})?$|^([Ff][Aa][Cc][Tt][Oo][Rr][Yy])$|^([Bb][Rr][Oo][Ww][Ss][Ee][Rr])$/,
            ),
            v.maxCodePoints(64),
          ),
          v.metadata({ examples: ['Europe/Helsinki'] }),
        ),
        full_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            v.maxCodePoints(128),
          ),
          v.metadata({ examples: ['YYYY MM DD'] }),
        ),
        interval_day: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            v.maxCodePoints(128),
          ),
          v.metadata({ examples: ['MM/DD'] }),
        ),
        interval_hour: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            v.maxCodePoints(128),
          ),
          v.metadata({ examples: ['MM/DD HH:mm'] }),
        ),
        interval_minute: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            v.maxCodePoints(128),
          ),
          v.metadata({ examples: ['HH:mm'] }),
        ),
        interval_month: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            v.maxCodePoints(128),
          ),
          v.metadata({ examples: ['YYYY-MM'] }),
        ),
        interval_second: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            v.maxCodePoints(128),
          ),
          v.metadata({ examples: ['HH:mm:ss'] }),
        ),
        interval_year: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
            ),
            v.maxCodePoints(128),
          ),
          v.metadata({ examples: ['YYYY'] }),
        ),
      }),
    ),
    service_log: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Store logs for the service so that they are available in the HTTP API and console.',
      ),
      v.metadata({ examples: [true] }),
    ),
    disable_gravatar: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    user_auto_assign_org_role: v.pipe(
      v.picklist(['Viewer', 'Admin', 'Editor']),
      v.metadata({ examples: ['Viewer'] }),
    ),
    dataproxy_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(15), v.maxValue(90)),
      v.metadata({ examples: [30] }),
    ),
    viewers_can_edit: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    dashboards_min_refresh_interval: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+(ms|s|m|h|d)$/), v.maxCodePoints(16)),
      v.description(
        'Signed sequence of decimal numbers, followed by a unit suffix (ms, s, m, h, d), e.g. 30s, 1h',
      ),
      v.metadata({ examples: ['5s'] }),
    ),
    auth_google: v.strictObject({
      allow_sign_up: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      allowed_domains: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        v.maxLength(64),
      ),
      client_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      ),
      client_secret: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      ),
    }),
    oauth_allow_insecure_email_lookup: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    alerting_max_annotations_to_keep: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000000)),
      v.metadata({ examples: [0] }),
    ),
    auth_generic_oauth: v.strictObject({
      scopes: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[\S]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['email'] }),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      allowed_domains: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.metadata({ examples: ['mycompany.com'] }),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      allowed_organizations: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[\S]+$/), v.maxCodePoints(256)),
              v.metadata({ examples: ['myorg'] }),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      token_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.metadata({ examples: ['https://yourprovider.com/oauth/token'] }),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\- ]+$/), v.maxCodePoints(128)),
          v.metadata({ examples: ['My authentication'] }),
        ),
      ),
      auth_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.metadata({ examples: ['https://yourprovider.com/oauth/authorize'] }),
      ),
      api_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.metadata({ examples: ['https://yourprovider.com/api'] }),
      ),
      auto_login: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      client_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      ),
      client_secret: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]+$/), v.maxCodePoints(1024)),
        v.metadata({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      ),
      allow_sign_up: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    }),
    custom_domain: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Serve the web frontend using a custom CNAME pointing to the Aiven DNS name'),
      v.metadata({ examples: ['grafana.example.org'] }),
    ),
    alerting_error_or_timeout: v.pipe(
      v.picklist(['alerting', 'keep_state']),
      v.metadata({ examples: ['alerting'] }),
    ),
  }),
)

export type JsonSchemaGrafana = v.InferOutput<typeof JsonSchemaGrafanaSchema>

export const DbaasUserKafkaConnectSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('Kafka Connect username')),
      password: v.pipe(v.string(), v.description('Kafka Connect password')),
    }),
  ),
  v.description('Kafka Connect secrets'),
)

export type DbaasUserKafkaConnectSecrets = v.InferOutput<typeof DbaasUserKafkaConnectSecretsSchema>

export const DeleteModelConflictResponseSchema = v.pipe(
  v.partial(
    v.object({
      deployments: v.pipe(v.array(v.string()), v.description('Deployments using models')),
    }),
  ),
  v.description('Model is in use: deletion forbidden'),
)

export type DeleteModelConflictResponse = v.InferOutput<typeof DeleteModelConflictResponseSchema>

export const DbaasBackupConfigSchema = v.pipe(
  v.partial(
    v.object({
      'max-count': v.pipe(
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
        v.description('Maximum number of backups to keep. Zero when no backups are created.'),
        v.metadata({ readOnly: true }),
      ),
      interval: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description(
          'The interval, in hours, at which backups are generated.\n                                            For some services, like PostgreSQL, this is the interval\n                                            at which full snapshots are taken and continuous incremental\n                                            backup stream is maintained in addition to that.',
        ),
        v.metadata({ readOnly: true }),
      ),
      'recovery-mode': v.pipe(
        v.string(),
        v.description(
          "Mechanism how backups can be restored. 'regular'\n                                            means a backup is restored as is so that the system\n                                            is restored to the state it was when the backup was generated.\n                                            'pitr' means point-in-time-recovery, which allows restoring the system to any state since the first available full snapshot.",
        ),
        v.metadata({ readOnly: true }),
      ),
      'frequent-interval-minutes': v.pipe(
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
        v.description(
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        ),
        v.metadata({ readOnly: true }),
      ),
      'frequent-oldest-age-minutes': v.pipe(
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
        v.description(
          'Maximum age of the oldest frequent backup in service types supporting different backup schedules',
        ),
        v.metadata({ readOnly: true }),
      ),
      'infrequent-interval-minutes': v.pipe(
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
        v.description(
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        ),
        v.metadata({ readOnly: true }),
      ),
      'infrequent-oldest-age-minutes': v.pipe(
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
        v.description(
          'Maximum age of the oldest infrequent backup in service types supporting different backup schedules',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('DBaaS plan backup config'),
)

export type DbaasBackupConfig = v.InferOutput<typeof DbaasBackupConfigSchema>

export const DbaasPlanSchema = v.pipe(
  v.partial(
    v.object({
      'node-count': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('DBaaS plan node count'),
        v.metadata({ readOnly: true }),
      ),
      'backup-config': v.pipe(
        DbaasBackupConfigSchema,
        v.description('DBaaS plan backup config'),
        v.metadata({ readOnly: true }),
      ),
      'node-cpu-count': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('DBaaS plan CPU count per node'),
        v.metadata({ readOnly: true }),
      ),
      family: v.pipe(v.string(), v.description('Instance family subset which the service can use')),
      'disk-space': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('DBaaS plan disk space'),
        v.metadata({ readOnly: true }),
      ),
      authorized: v.pipe(
        v.boolean(),
        v.description('Requires authorization or publicly available'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('DBaaS plan name'), v.metadata({ readOnly: true })),
      'max-memory-percent': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('DBaaS plan max memory allocated percentage'),
        v.metadata({ readOnly: true }),
      ),
      zones: v.pipe(v.array(v.string()), v.description('Zones where the plan is available')),
      'node-memory': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('DBaaS plan memory count per node'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('DBaaS plan'),
)

export type DbaasPlan = v.InferOutput<typeof DbaasPlanSchema>

export const DbaasServiceTypeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        DbaasServiceTypeNameSchema,
        v.description('DbaaS service name'),
        v.metadata({ readOnly: true }),
      ),
      'available-versions': v.pipe(
        v.array(v.string()),
        v.description('DbaaS service available versions'),
        v.metadata({ readOnly: true }),
      ),
      'default-version': v.pipe(
        v.string(),
        v.description('DbaaS service default version'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('DbaaS service description'),
        v.metadata({ readOnly: true }),
      ),
      plans: v.pipe(
        v.array(DbaasPlanSchema),
        v.description('DbaaS service plans'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('DBaaS service'),
)

export type DbaasServiceType = v.InferOutput<typeof DbaasServiceTypeSchema>

export const JsonSchemaKafkaConnectSchema = v.partial(
  v.strictObject({
    producer_buffer_memory: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(5242880), v.maxValue(134217728)),
      v.description(
        'The total bytes of memory the producer can use to buffer records waiting to be sent to the broker (defaults to 33554432).',
      ),
      v.metadata({ examples: [8388608] }),
    ),
    consumer_max_poll_interval_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        'The maximum delay in milliseconds between invocations of poll() when using consumer group management (defaults to 300000).',
      ),
      v.metadata({ examples: [300000] }),
    ),
    producer_compression_type: v.pipe(
      v.picklist(['gzip', 'snappy', 'lz4', 'zstd', 'none']),
      v.description(
        "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
      ),
    ),
    connector_client_config_override_policy: v.pipe(
      v.picklist(['None', 'All']),
      v.description(
        'Defines what client configurations can be overridden by the connector. Default is None',
      ),
    ),
    offset_flush_interval_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100000000)),
      v.description(
        'The interval at which to try committing offsets for tasks (defaults to 60000).',
      ),
      v.metadata({ examples: [60000] }),
    ),
    scheduled_rebalance_max_delay_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(600000)),
      v.description(
        'The maximum delay that is scheduled in order to wait for the return of one or more departed workers before rebalancing and reassigning their connectors and tasks to the group. During this period the connectors and tasks of the departed workers remain unassigned. Defaults to 5 minutes.',
      ),
      v.metadata({ examples: [300000] }),
    ),
    consumer_fetch_max_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(104857600)),
      v.description(
        'Records are fetched in batches by the consumer, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that the consumer can make progress. As such, this is not a absolute maximum.',
      ),
      v.metadata({ examples: [52428800] }),
    ),
    consumer_max_partition_fetch_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(104857600)),
      v.description(
        'Records are fetched in batches by the consumer.If the first record batch in the first non-empty partition of the fetch is larger than this limit, the batch will still be returned to ensure that the consumer can make progress. ',
      ),
      v.metadata({ examples: [1048576] }),
    ),
    offset_flush_timeout_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        'Maximum number of milliseconds to wait for records to flush and partition offset data to be committed to offset storage before cancelling the process and restoring the offset data to be committed in a future attempt (defaults to 5000).',
      ),
      v.metadata({ examples: [5000] }),
    ),
    consumer_auto_offset_reset: v.pipe(
      v.picklist(['earliest', 'latest']),
      v.description(
        'What to do when there is no initial offset in Kafka or if the current offset does not exist any more on the server. Default is earliest',
      ),
    ),
    producer_max_request_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(131072), v.maxValue(67108864)),
      v.description(
        'This setting will limit the number of record batches the producer will send in a single request to avoid sending huge requests.',
      ),
      v.metadata({ examples: [1048576] }),
    ),
    producer_batch_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5242880)),
      v.description(
        "This setting gives the upper bound of the batch size to be sent. If there are fewer than this many bytes accumulated for this partition, the producer will 'linger' for the linger.ms time waiting for more records to show up. A batch size of zero will disable batching entirely (defaults to 16384).",
      ),
      v.metadata({ examples: [1024] }),
    ),
    session_timeout_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        'The timeout in milliseconds used to detect failures when using Kafka’s group management facilities (defaults to 10000).',
      ),
      v.metadata({ examples: [10000] }),
    ),
    producer_linger_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5000)),
      v.description(
        "This setting gives the upper bound on the delay for batching: once there is batch.size worth of records for a partition it will be sent immediately regardless of this setting, however if there are fewer than this many bytes accumulated for this partition the producer will 'linger' for the specified time waiting for more records to show up. Defaults to 0.",
      ),
      v.metadata({ examples: [100] }),
    ),
    consumer_isolation_level: v.pipe(
      v.picklist(['read_uncommitted', 'read_committed']),
      v.description(
        'Transaction read isolation level. read_uncommitted is the default, but read_committed can be used if consume-exactly-once behavior is desired.',
      ),
    ),
    consumer_max_poll_records: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
      v.description(
        'The maximum number of records returned in a single call to poll() (defaults to 500).',
      ),
      v.metadata({ examples: [500] }),
    ),
  }),
)

export type JsonSchemaKafkaConnect = v.InferOutput<typeof JsonSchemaKafkaConnectSchema>

export const ListAiApiKeysResponseEntrySchema = v.pipe(
  v.object({
    'updated-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Human-readable name for the AI API key')),
    scope: v.pipe(
      v.string(),
      v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('AI API key ID'),
      v.metadata({ readOnly: true }),
    ),
    'org-uuid': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization UUID that owns this key'),
      v.metadata({ readOnly: true }),
    ),
    'created-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('AI API key list entry'),
)

export type ListAiApiKeysResponseEntry = v.InferOutput<typeof ListAiApiKeysResponseEntrySchema>

export const PrivateNetworkLeaseSchema = v.pipe(
  v.partial(
    v.object({
      ip: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Private Network IP address'),
        v.metadata({ readOnly: true }),
      ),
      'instance-id': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Attached instance ID'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Private Network leased IP address'),
)

export type PrivateNetworkLease = v.InferOutput<typeof PrivateNetworkLeaseSchema>

export const PrivateNetworkOptionsSchema = v.pipe(
  v.partial(
    v.object({
      routers: v.pipe(v.array(v.pipe(v.string(), v.ipv4())), v.description('Routers')),
      'dns-servers': v.pipe(v.array(v.pipe(v.string(), v.ipv4())), v.description('DNS Servers')),
      'ntp-servers': v.pipe(v.array(v.pipe(v.string(), v.ipv4())), v.description('NTP Servers')),
      'domain-search': v.pipe(
        v.array(v.string()),
        v.description('Domain search list, limited to 255 octets'),
      ),
    }),
  ),
  v.description('Private Network DHCP Options'),
)

export type PrivateNetworkOptions = v.InferOutput<typeof PrivateNetworkOptionsSchema>

export const PrivateNetworkSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Private Network description'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Private Network name'),
      ),
      'start-ip': v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Private Network start IP address'),
      ),
      leases: v.pipe(
        v.array(PrivateNetworkLeaseSchema),
        v.description('Private Network leased IP addresses'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Private Network ID'),
        v.metadata({ readOnly: true }),
      ),
      vni: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Private Network VXLAN ID'),
      ),
      netmask: v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
      options: v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options')),
      'end-ip': v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Private Network end IP address'),
      ),
    }),
  ),
  v.description('Private Network'),
)

export type PrivateNetwork = v.InferOutput<typeof PrivateNetworkSchema>

export const DbaasClickhouseUserPrivilegeSchema = v.partial(
  v.object({
    'access-type': v.string(),
    column: v.string(),
    database: v.string(),
    'grant-option': v.boolean(),
    'partial-revoke': v.boolean(),
    table: v.string(),
  }),
)

export type DbaasClickhouseUserPrivilege = v.InferOutput<typeof DbaasClickhouseUserPrivilegeSchema>

export const DbaasEndpointRsyslogSchema = v.object({
  server: v.pipe(
    v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
    v.description('Rsyslog server IP address or hostname'),
  ),
  port: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(65535n),
    ),
    v.description('Rsyslog server port'),
  ),
  tls: v.pipe(v.boolean(), v.description('Require TLS')),
  format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
  logline: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
      v.description('Custom syslog message format'),
    ),
  ),
  sd: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('Structured data block for log message'),
    ),
  ),
  'max-message-size': v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(2048n),
        v.maxValue(2147483647n),
      ),
      v.description('Rsyslog max message size'),
    ),
  ),
})

export type DbaasEndpointRsyslog = v.InferOutput<typeof DbaasEndpointRsyslogSchema>

export const JsonSchemaPgauditSchema = v.pipe(
  v.object({
    role: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/), v.maxCodePoints(64)),
        v.description('Specifies the master role to use for object audit logging.'),
      ),
    ),
    log_parameter: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies that audit logging should include the parameters that were passed with the statement.',
      ),
    ),
    log_rows: v.optional(v.boolean(), false),
    log_level: v.pipe(
      v.optional(
        v.picklist([
          'debug1',
          'debug2',
          'debug3',
          'debug4',
          'debug5',
          'info',
          'notice',
          'warning',
          'log',
        ]),
        'log',
      ),
      v.description('Specifies the log level that will be used for log entries.'),
    ),
    log_relation: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether session audit logging should create a separate log entry\nfor each relation (TABLE, VIEW, etc.) referenced in a SELECT or DML statement.',
      ),
    ),
    log_statement_once: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether logging will include the statement text and parameters with\nthe first log entry for a statement/substatement combination or with every entry.',
      ),
    ),
    log_max_string_length: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(102400)), -1),
      v.description(
        'Crop parameters representation and whole statements if they exceed this threshold.\nA (default) value of -1 disable the truncation.',
      ),
    ),
    log_catalog: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Specifies that session logging should be enabled in the case where all relations\nin a statement are in pg_catalog.',
      ),
    ),
    log_nested_statements: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'This GUC allows to turn off logging nested statements, that is, statements that are\nexecuted as part of another ExecutorRun.',
      ),
    ),
    log_statement: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Specifies whether logging will include the statement text and parameters (if enabled).',
      ),
    ),
    log_client: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Specifies whether log messages will be visible to a client process such as psql.',
      ),
    ),
    feature_enabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Enable pgaudit extension. When enabled, pgaudit extension will be automatically installed.Otherwise, extension will be uninstalled but auditing configurations will be preserved.',
      ),
    ),
    log: v.optional(
      v.pipe(
        v.array(
          v.picklist(['all', 'ddl', 'function', 'misc', 'misc_set', 'read', 'role', 'write']),
        ),
        v.description(
          'Specifies which classes of statements will be logged by session audit logging.',
        ),
      ),
    ),
    log_parameter_max_size: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description(
        'Specifies that parameter values longer than this setting (in bytes) should not be logged,\nbut replaced with <long param suppressed>.',
      ),
    ),
  }),
  v.description('System-wide settings for the pgaudit extension.'),
)

export type JsonSchemaPgaudit = v.InferOutput<typeof JsonSchemaPgauditSchema>

export const DbaasValkeyUserAccessControlSchema = v.partial(
  v.object({
    categories: v.pipe(
      v.array(v.string()),
      v.description(
        'Use +@<category> to allow and -@<category> to disallow. Separate entries with a single space. Example: +@all -@dangerous.',
      ),
    ),
    channels: v.pipe(
      v.array(v.string()),
      v.description(
        'Patterns use standard glob syntax and must be separated by a single space. Example: ~* &events.',
      ),
    ),
    commands: v.pipe(
      v.array(v.string()),
      v.description(
        'Use +<command> to allow and -<command> to disallow. You can also use @<category>. Separate entries with a single space. Example: +@all -flushall.',
      ),
    ),
    keys: v.pipe(
      v.array(v.string()),
      v.description(
        'Patterns use standard glob syntax and must be separated by a single space. Example: cache:* session:*.',
      ),
    ),
  }),
)

export type DbaasValkeyUserAccessControl = v.InferOutput<typeof DbaasValkeyUserAccessControlSchema>

export const ListSubnetEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Subnet ID'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Subnet name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description('Subnet description'),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Subnet creation date'),
      ),
      addressfamily: v.pipe(v.picklist(['inet4', 'dual']), v.description('Subnet address family')),
      'address-space': v.pipe(v.literal('private'), v.description('Subnet address space')),
      'ipv4-block': v.pipe(v.string(), v.description('Subnet ipv4 CIDR')),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
    }),
  ),
  v.description('Subnet'),
)

export type ListSubnetEntry = v.InferOutput<typeof ListSubnetEntrySchema>

export const DbaasServiceLogsSchema = v.partial(
  v.object({
    offset: v.string(),
    'first-log-offset': v.string(),
    logs: v.array(
      v.partial(
        v.object({ unit: v.string(), time: v.string(), message: v.string(), node: v.string() }),
      ),
    ),
  }),
)

export type DbaasServiceLogs = v.InferOutput<typeof DbaasServiceLogsSchema>

export const SetOrgConsumptionQuotaRequestSchema = v.pipe(
  v.partial(
    v.object({
      'quota-uom-per-minute': v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Pass null to remove the limit. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
        ),
      ),
    }),
  ),
  v.description('Request to set per-org Unit Of Measurement (UOM) consumption quota'),
)

export type SetOrgConsumptionQuotaRequest = v.InferOutput<
  typeof SetOrgConsumptionQuotaRequestSchema
>

export const VpcSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('VPC ID'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('VPC name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description('VPC description'),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('VPC creation date'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
    }),
  ),
  v.description('VPC'),
)

export type Vpc = v.InferOutput<typeof VpcSchema>

export const JsonSchemaThanosSchema = v.partial(
  v.object({
    compactor: v.pipe(
      v.partial(
        v.object({
          'retention.days': v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Retention time for data in days for each resolution (5m, 1h, raw)'),
          ),
        }),
      ),
      v.description('Configuration options for Thanos Compactor.'),
    ),
    query: v.pipe(
      v.object({
        'query.default-evaluation-interval': v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(20)), '1m'),
          v.description('Set the default evaluation interval for subqueries.'),
        ),
        'query.lookback-delta': v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(20)), '5m'),
          v.description(
            'The maximum lookback duration for retrieving metrics during expression evaluations in PromQL. PromQL always evaluates the query for a certain timestamp, and it looks back for the given amount of time to get the latest sample. If it exceeds the maximum lookback delta, it assumes the series is stale and returns none (a gap). The lookback delta should be set to at least 2 times the slowest scrape interval. If unset, it will use the promql default of 5m.',
          ),
        ),
        'query.metadata.default-time-range': v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(20)), '0s'),
          v.description(
            'The default metadata time range duration for retrieving labels through Labels and Series API when the range parameters are not specified. The zero value means the range covers the time since the beginning.',
          ),
        ),
        'query.timeout': v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(20)), '2m'),
          v.description('Maximum time to process a query by the query node.'),
        ),
        'store.limits.request-samples': v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000000)), 0),
          v.description(
            "The maximum samples allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. NOTE: For efficiency, the limit is internally implemented as 'chunks limit' considering each chunk contains a maximum of 120 samples. The default value is 100 * store.limits.request-series.",
          ),
        ),
        'store.limits.request-series': v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000000)), 0),
          v.description(
            'The maximum series allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. The default value is 1000 * cpu_count.',
          ),
        ),
      }),
      v.description('Configuration options for Thanos Query.'),
    ),
    'query-frontend': v.pipe(
      v.object({
        'query-range.align-range-with-step': v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to align the query range boundaries with the step. If enabled, the query range boundaries will be aligned to the step, providing more accurate results for queries with high-resolution data.',
          ),
        ),
      }),
      v.description('Configuration options for Thanos Query Frontend.'),
    ),
  }),
)

export type JsonSchemaThanos = v.InferOutput<typeof JsonSchemaThanosSchema>

export const InstancePasswordSchema = v.pipe(
  v.partial(
    v.object({
      password: v.pipe(v.string(), v.description('Password'), v.metadata({ readOnly: true })),
    }),
  ),
  v.description('Instance password'),
)

export type InstancePassword = v.InferOutput<typeof InstancePasswordSchema>

export const PublicIpAssignmentSchema = v.picklist(['inet4', 'dual', 'none'])

export type PublicIpAssignment = v.InferOutput<typeof PublicIpAssignmentSchema>

export const SecurityGroupRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Security group ID'),
      ),
    }),
  ),
  v.description('Security group reference'),
)

export type SecurityGroupRef = v.InferOutput<typeof SecurityGroupRefSchema>

export const ElasticIpRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Elastic IP ID'),
      ),
    }),
  ),
  v.description('Elastic IP reference'),
)

export type ElasticIpRef = v.InferOutput<typeof ElasticIpRefSchema>

export const InstanceTypeRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Instance type ID'),
      ),
    }),
  ),
  v.description('Instance type reference'),
)

export type InstanceTypeRef = v.InferOutput<typeof InstanceTypeRefSchema>

export const TemplateRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Template ID'),
      ),
    }),
  ),
  v.description('Template reference'),
)

export type TemplateRef = v.InferOutput<typeof TemplateRefSchema>

export const SshKeyRefSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('SSH key name'),
      ),
    }),
  ),
  v.description('SSH key reference'),
)

export type SshKeyRef = v.InferOutput<typeof SshKeyRefSchema>

export const ManagerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Manager ID'),
      ),
      type: v.pipe(v.picklist(['sks-nodepool', 'instance-pool']), v.description('Manager type')),
    }),
  ),
  v.description('Resource manager'),
)

export type Manager = v.InferOutput<typeof ManagerSchema>

export const InstanceRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Instance ID'),
      ),
    }),
  ),
  v.description('Target Instance'),
)

export type InstanceRef = v.InferOutput<typeof InstanceRefSchema>

export const DeployTargetRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Deploy target ID'),
      ),
    }),
  ),
  v.description('Deploy target reference'),
)

export type DeployTargetRef = v.InferOutput<typeof DeployTargetRefSchema>

export const InstancePoolSchema = v.pipe(
  v.partial(
    v.object({
      'application-consistent-snapshot-enabled': v.pipe(
        v.boolean(),
        v.description('Enable application consistent snapshots'),
      ),
      'anti-affinity-groups': v.pipe(
        v.array(AntiAffinityGroupRefSchema),
        v.description('Instance Pool Anti-affinity Groups'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Instance Pool description'),
      ),
      'public-ip-assignment': v.pipe(
        PublicIpAssignmentSchema,
        v.description('Instance Pool public IP assignment'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Instance Pool Labels')),
      'security-groups': v.pipe(
        v.array(SecurityGroupRefSchema),
        v.description('Instance Pool Security Groups'),
      ),
      'elastic-ips': v.pipe(v.array(ElasticIpRefSchema), v.description('Instances Elastic IPs')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Instance Pool name'),
      ),
      'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instances type')),
      'min-available': v.pipe(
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
        v.description('Minimum number of running instances'),
      ),
      'private-networks': v.pipe(
        v.array(PrivateNetworkRefSchema),
        v.description('Instance Pool Private Networks'),
      ),
      template: v.pipe(TemplateRefSchema, v.description('Instances template')),
      state: v.pipe(
        v.picklist([
          'scaling-up',
          'scaling-down',
          'destroying',
          'creating',
          'suspended',
          'running',
          'updating',
        ]),
        v.description('Instance Pool state'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Number of instances'),
      ),
      'ssh-key': v.pipe(SshKeyRefSchema, v.description('Instances SSH key')),
      'instance-prefix': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        v.description(
          'The instances created by the Instance Pool will be prefixed with this value (default: pool)',
        ),
      ),
      'user-data': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Instances Cloud-init user-data'),
      ),
      manager: v.pipe(
        ManagerSchema,
        v.description('Instance Pool manager'),
        v.metadata({ readOnly: true }),
      ),
      instances: v.pipe(
        v.array(InstanceRefSchema),
        v.description('Instances'),
        v.metadata({ readOnly: true }),
      ),
      'deploy-target': v.pipe(DeployTargetRefSchema, v.description('Instance Pool Deploy Target')),
      'ipv6-enabled': v.pipe(v.boolean(), v.description('Enable IPv6 for instances')),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Instance Pool ID'),
        v.metadata({ readOnly: true }),
      ),
      'disk-size': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(10n),
          v.maxValue(51200n),
        ),
        v.description('Instances disk size in GiB'),
      ),
      'ssh-keys': v.pipe(v.array(SshKeyRefSchema), v.description('Instances SSH keys')),
    }),
  ),
  v.description('Instance Pool'),
)

export type InstancePool = v.InferOutput<typeof InstancePoolSchema>

export const LoadBalancerServiceHealthcheckSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(v.picklist(['tcp', 'http', 'https']), v.description('Healthcheck mode')),
      interval: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(5n),
          v.maxValue(300n),
        ),
        v.description(
          'Healthcheck interval (default: 10). Must be greater than or equal to Timeout',
        ),
      ),
      uri: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description("An endpoint to use for the HTTP healthcheck, e.g. '/status'"),
      ),
      port: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description('Healthcheck port'),
      ),
      timeout: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(2n),
          v.maxValue(60n),
        ),
        v.description(
          'Healthcheck timeout value (default: 2). Must be lower than or equal to Interval',
        ),
      ),
      retries: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(20n),
        ),
        v.description('Number of retries before considering a Service failed'),
      ),
      'tls-sni': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('SNI domain for HTTPS healthchecks'),
      ),
    }),
  ),
  v.description('Load Balancer Service healthcheck'),
)

export type LoadBalancerServiceHealthcheck = v.InferOutput<
  typeof LoadBalancerServiceHealthcheckSchema
>

export const LoadBalancerServerStatusSchema = v.pipe(
  v.partial(
    v.object({
      'public-ip': v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Backend server public IP')),
      status: v.pipe(
        v.picklist(['failure', 'success']),
        v.description("Status of the instance's healthcheck"),
      ),
    }),
  ),
  v.description('Load Balancer Service status'),
)

export type LoadBalancerServerStatus = v.InferOutput<typeof LoadBalancerServerStatusSchema>

export const LoadBalancerServiceSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Load Balancer Service description'),
      ),
      protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('Network traffic protocol')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Load Balancer Service name'),
      ),
      state: v.pipe(
        v.picklist(['creating', 'deleting', 'running', 'updating', 'error']),
        v.description('Load Balancer Service state'),
        v.metadata({ readOnly: true }),
      ),
      'target-port': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description(
          'Port on which the network traffic will be forwarded to on the receiving instance',
        ),
      ),
      port: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description("Port exposed on the Load Balancer's public IP"),
      ),
      'instance-pool': v.pipe(
        InstancePoolSchema,
        v.description('Instance Pool to forward network traffic to'),
      ),
      strategy: v.pipe(
        v.picklist(['round-robin', 'maglev-hash', 'source-hash']),
        v.description('Load balancing strategy'),
      ),
      healthcheck: v.pipe(
        LoadBalancerServiceHealthcheckSchema,
        v.description('Healthcheck configuration'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Load Balancer Service ID'),
        v.metadata({ readOnly: true }),
      ),
      'healthcheck-status': v.pipe(
        v.array(LoadBalancerServerStatusSchema),
        v.description('Healthcheck status per backend server'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Load Balancer Service'),
)

export type LoadBalancerService = v.InferOutput<typeof LoadBalancerServiceSchema>

export const LoadBalancerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Load Balancer ID'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Load Balancer description'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Load Balancer name'),
      ),
      state: v.pipe(
        v.picklist(['creating', 'migrated', 'deleting', 'running', 'migrating', 'error']),
        v.description('Load Balancer state'),
        v.metadata({ readOnly: true }),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Load Balancer creation date'),
        v.metadata({ readOnly: true }),
      ),
      ip: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Load Balancer public IP'),
        v.metadata({ readOnly: true }),
      ),
      services: v.pipe(v.array(LoadBalancerServiceSchema), v.description('Load Balancer Services')),
      labels: v.pipe(LabelsSchema, v.description('Load Balancer Labels')),
    }),
  ),
  v.description('Load Balancer'),
)

export type LoadBalancer = v.InferOutput<typeof LoadBalancerSchema>

export const SksClusterDeprecatedResourceSchema = v.partial(
  v.object({
    group: v.string(),
    version: v.string(),
    resource: v.string(),
    subresource: v.string(),
    'removed-release': v.string(),
  }),
)

export type SksClusterDeprecatedResource = v.InferOutput<typeof SksClusterDeprecatedResourceSchema>

export const ModelUsageCountersSchema = v.pipe(
  v.object({
    'output-uom': v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Total completion/output Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
      ),
    ),
    'input-uom': v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Total prompt/input Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
      ),
    ),
    'call-count': v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Number of inference calls in this flush window'),
    ),
  }),
  v.description('Accumulated Unit Of Measurement (UOM) counters for one model over a flush window'),
)

export type ModelUsageCounters = v.InferOutput<typeof ModelUsageCountersSchema>

export const ApiKeyUsageEntrySchema = v.pipe(
  v.object({
    'organization-id': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization that owns this API key'),
    ),
    models: v.pipe(
      v.record(v.string(), ModelUsageCountersSchema),
      v.description('Map of model-uuid to accumulated counters. Keys are model UUIDs.'),
    ),
  }),
  v.description('Usage breakdown for one API key, grouped by model'),
)

export type ApiKeyUsageEntry = v.InferOutput<typeof ApiKeyUsageEntrySchema>

export const EnableKmsKeyRotationRequestSchema = v.object({
  'rotation-period': v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(90), v.maxValue(2560)), 365),
    v.description('The number of days between each automatic key rotation.'),
  ),
})

export type EnableKmsKeyRotationRequest = v.InferOutput<typeof EnableKmsKeyRotationRequestSchema>

export const ElasticIpHealthcheckSchema = v.pipe(
  v.object({
    'strikes-ok': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(20n),
        ),
        v.description('Number of attempts before considering the target healthy (default: 2)'),
      ),
    ),
    'tls-skip-verify': v.optional(v.pipe(v.boolean(), v.description('Skip TLS verification'))),
    'tls-sni': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('An optional domain or subdomain to check TLS against'),
      ),
    ),
    'strikes-fail': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(20n),
        ),
        v.description('Number of attempts before considering the target unhealthy (default: 3)'),
      ),
    ),
    mode: v.pipe(v.picklist(['tcp', 'http', 'https']), v.description('Health check mode')),
    port: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(65535n),
      ),
      v.description('Health check port'),
    ),
    uri: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description("An endpoint to use for the health check, for example '/status'"),
      ),
    ),
    interval: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(5n),
          v.maxValue(300n),
        ),
        v.description('Interval between the checks in seconds (default: 10)'),
      ),
    ),
    timeout: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(2n),
          v.maxValue(60n),
        ),
        v.description('Health check timeout value in seconds (default: 2)'),
      ),
    ),
  }),
  v.description('Elastic IP address healthcheck'),
)

export type ElasticIpHealthcheck = v.InferOutput<typeof ElasticIpHealthcheckSchema>

export const ElasticIpSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Elastic IP ID'),
        v.metadata({ readOnly: true }),
      ),
      ip: v.pipe(v.string(), v.description('Elastic IP address'), v.metadata({ readOnly: true })),
      addressfamily: v.pipe(
        v.picklist(['inet4', 'inet6']),
        v.description('Elastic IP address family'),
        v.metadata({ readOnly: true }),
      ),
      cidr: v.pipe(v.string(), v.description('Elastic IP cidr'), v.metadata({ readOnly: true })),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Elastic IP description'),
      ),
      healthcheck: v.pipe(ElasticIpHealthcheckSchema, v.description('Elastic IP healthcheck')),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
    }),
  ),
  v.description('Elastic IP'),
)

export type ElasticIp = v.InferOutput<typeof ElasticIpSchema>

export const DomainNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253))

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const CreateModelRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Model name')),
    'huggingface-token': v.optional(v.pipe(v.string(), v.description('Huggingface Token'))),
  }),
  v.description('AI model'),
)

export type CreateModelRequest = v.InferOutput<typeof CreateModelRequestSchema>

export const InferenceEngineVersionSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    '0.26.0',
  ),
  v.description('Inference engine version'),
)

export type InferenceEngineVersion = v.InferOutput<typeof InferenceEngineVersionSchema>

export const DbaasUserOpensearchSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('Opensearch username')),
      password: v.pipe(v.string(), v.description('Opensearch password')),
    }),
  ),
  v.description('Opensearch User secrets'),
)

export type DbaasUserOpensearchSecrets = v.InferOutput<typeof DbaasUserOpensearchSecretsSchema>

export const AccessKeyResourceSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(v.picklist(['partner', 'sos']), v.description('Resource domain')),
      'resource-type': v.pipe(v.picklist(['product', 'bucket']), v.description('Resource type')),
      'resource-name': v.pipe(v.string(), v.description('Resource name')),
    }),
  ),
  v.description('Access key resource'),
)

export type AccessKeyResource = v.InferOutput<typeof AccessKeyResourceSchema>

export const RevealDeploymentApiKeyResponseSchema = v.pipe(
  v.object({
    'api-key': v.pipe(v.string(), v.description('Inference endpoint authentication key')),
  }),
  v.description('AI deployment inference endpoint authentication key'),
)

export type RevealDeploymentApiKeyResponse = v.InferOutput<
  typeof RevealDeploymentApiKeyResponseSchema
>

export const ReplicateKmsKeyRequestSchema = v.object({
  zone: v.pipe(
    v.string(),
    v.description('The targeted cloud zone where the KMS key should be replicated.'),
  ),
})

export type ReplicateKmsKeyRequest = v.InferOutput<typeof ReplicateKmsKeyRequestSchema>

export const JsonSchemaKafkaSchema = v.partial(
  v.strictObject({
    sasl_oauthbearer_expected_audience: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\r\n]*$/), v.maxCodePoints(128)),
      v.description(
        'The (optional) comma-delimited setting for the broker to use to verify that the JWT was issued for one of the expected audiences.',
      ),
    ),
    group_max_session_timeout_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1800000)),
      v.description(
        'The maximum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
      ),
      v.metadata({ examples: [1800000] }),
    ),
    log_flush_interval_messages: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9223372036854776000)),
      v.description(
        'The number of messages accumulated on a log partition before messages are flushed to disk',
      ),
      v.metadata({ examples: [9223372036854776000] }),
    ),
    sasl_oauthbearer_jwks_endpoint_url: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2048)),
      v.description(
        'OIDC JWKS endpoint URL. By setting this the SASL SSL OAuth2/OIDC authentication is enabled. See also other options for SASL OAuth2/OIDC. ',
      ),
    ),
    max_connections_per_ip: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(256), v.maxValue(2147483647)),
      v.description(
        'The maximum number of connections allowed from each ip address (defaults to 2147483647).',
      ),
    ),
    sasl_oauthbearer_expected_issuer: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\r\n]*$/), v.maxCodePoints(128)),
      v.description(
        'Optional setting for the broker to use to verify that the JWT was created by the expected issuer.',
      ),
    ),
    log_index_size_max_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(104857600)),
      v.description('The maximum size in bytes of the offset index'),
      v.metadata({ examples: [10485760] }),
    ),
    auto_create_topics_enable: v.pipe(
      v.boolean(),
      v.description('Enable auto creation of topics'),
      v.metadata({ examples: [true] }),
    ),
    log_index_interval_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(104857600)),
      v.description('The interval with which Kafka adds an entry to the offset index'),
      v.metadata({ examples: [4096] }),
    ),
    replica_fetch_max_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(104857600)),
      v.description(
        'The number of bytes of messages to attempt to fetch for each partition (defaults to 1048576). This is not an absolute maximum, if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made.',
      ),
    ),
    num_partitions: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
      v.description('Number of partitions for autocreated topics'),
    ),
    transaction_state_log_segment_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(2147483647)),
      v.description(
        'The transaction topic segment bytes should be kept relatively small in order to facilitate faster log compaction and cache loads (defaults to 104857600 (100 mebibytes)).',
      ),
      v.metadata({ examples: [104857600] }),
    ),
    replica_fetch_response_max_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10485760), v.maxValue(1048576000)),
      v.description(
        'Maximum bytes expected for the entire fetch response (defaults to 10485760). Records are fetched in batches, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made. As such, this is not an absolute maximum.',
      ),
    ),
    log_message_timestamp_type: v.pipe(
      v.picklist(['CreateTime', 'LogAppendTime']),
      v.description(
        'Define whether the timestamp in the message is message create time or log append time.',
      ),
    ),
    connections_max_idle_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(3600000)),
      v.description(
        'Idle connections timeout: the server socket processor threads close the connections that idle for longer than this.',
      ),
      v.metadata({ examples: [540000] }),
    ),
    log_flush_interval_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      v.description(
        'The maximum time in ms that a message in any topic is kept in memory before flushed to disk. If not set, the value in log.flush.scheduler.interval.ms is used',
      ),
    ),
    log_preallocate: v.pipe(
      v.boolean(),
      v.description('Should pre allocate file when create new segment?'),
      v.metadata({ examples: [false] }),
    ),
    log_segment_delete_delay_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600000)),
      v.description('The amount of time to wait before deleting a file from the filesystem'),
      v.metadata({ examples: [60000] }),
    ),
    message_max_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100001200)),
      v.description('The maximum size of message that the server can receive.'),
      v.metadata({ examples: [1048588] }),
    ),
    group_initial_rebalance_delay_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300000)),
      v.description(
        'The amount of time, in milliseconds, the group coordinator will wait for more consumers to join a new group before performing the first rebalance. A longer delay means potentially fewer rebalances, but increases the time until processing begins. The default value for this is 3 seconds. During development and testing it might be desirable to set this to 0 in order to not delay test execution time.',
      ),
      v.metadata({ examples: [3000] }),
    ),
    log_local_retention_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2), v.maxValue(9223372036854776000)),
      v.description(
        'The maximum size of local log segments that can grow for a partition before it gets eligible for deletion. If set to -2, the value of log.retention.bytes is used. The effective value should always be less than or equal to log.retention.bytes value.',
      ),
    ),
    log_roll_jitter_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      v.description(
        'The maximum jitter to subtract from logRollTimeMillis (in milliseconds). If not set, the value in log.roll.jitter.hours is used',
      ),
    ),
    transaction_remove_expired_transaction_cleanup_interval_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(600000), v.maxValue(3600000)),
      v.description(
        'The interval at which to remove transactions that have expired due to transactional.id.expiration.ms passing (defaults to 3600000 (1 hour)).',
      ),
      v.metadata({ examples: [3600000] }),
    ),
    transaction_partition_verification_enable: v.pipe(
      v.boolean(),
      v.description(
        'Enable verification that checks that the partition has been added to the transaction before writing transactional records to the partition',
      ),
      v.metadata({ examples: [true] }),
    ),
    default_replication_factor: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
      v.description('Replication factor for autocreated topics'),
    ),
    log_roll_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9223372036854776000)),
      v.description('The maximum time before a new log segment is rolled out (in milliseconds).'),
    ),
    producer_purgatory_purge_interval_requests: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(10000)),
      v.description(
        'The purge interval (in number of requests) of the producer request purgatory(defaults to 1000).',
      ),
    ),
    log_retention_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(9223372036854776000)),
      v.description('The maximum size of the log before deleting messages'),
    ),
    min_insync_replicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
      v.description(
        "When a producer sets acks to 'all' (or '-1'), min.insync.replicas specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful.",
      ),
      v.metadata({ examples: [1] }),
    ),
    compression_type: v.pipe(
      v.picklist(['gzip', 'snappy', 'lz4', 'zstd', 'uncompressed', 'producer']),
      v.description(
        "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
      ),
    ),
    log_message_timestamp_difference_max_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      v.description(
        'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message',
      ),
    ),
    log_local_retention_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2), v.maxValue(9223372036854776000)),
      v.description(
        'The number of milliseconds to keep the local log segments before it gets eligible for deletion. If set to -2, the value of log.retention.ms is used. The effective value should always be less than or equal to log.retention.ms value.',
      ),
    ),
    log_message_downconversion_enable: v.pipe(
      v.boolean(),
      v.description(
        'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. ',
      ),
      v.metadata({ examples: [true] }),
    ),
    sasl_oauthbearer_sub_claim_name: v.pipe(
      v.pipe(v.string(), v.regex(/^[^\r\n]*$/), v.maxCodePoints(128)),
      v.description(
        'Name of the scope from which to extract the subject claim from the JWT. Defaults to sub.',
      ),
    ),
    max_incremental_fetch_session_cache_slots: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(10000)),
      v.description(
        'The maximum number of incremental fetch sessions that the broker will maintain.',
      ),
      v.metadata({ examples: [1000] }),
    ),
    log_retention_hours: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
      v.description('The number of hours to keep a log file before deleting it'),
    ),
    group_min_session_timeout_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60000)),
      v.description(
        'The minimum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
      ),
      v.metadata({ examples: [6000] }),
    ),
    socket_request_max_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10485760), v.maxValue(209715200)),
      v.description('The maximum number of bytes in a socket request (defaults to 104857600).'),
    ),
    log_segment_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10485760), v.maxValue(1073741824)),
      v.description('The maximum size of a single log file'),
    ),
    'log-cleanup-and-compaction': v.partial(
      v.object({
        log_cleaner_delete_retention_ms: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(315569260000)),
          v.description('How long are delete records retained?'),
          v.metadata({ examples: [86400000] }),
        ),
        log_cleaner_max_compaction_lag_ms: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(30000), v.maxValue(9223372036854776000)),
          v.description(
            'The maximum amount of time message will remain uncompacted. Only applicable for logs that are being compacted',
          ),
        ),
        log_cleaner_min_cleanable_ratio: v.pipe(
          v.pipe(v.number(), v.minValue(0.2), v.maxValue(0.9)),
          v.description(
            'Controls log compactor frequency. Larger value means more frequent compactions but also more space wasted for logs. Consider setting log.cleaner.max.compaction.lag.ms to enforce compactions sooner, instead of setting a very high value for this option.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
        log_cleaner_min_compaction_lag_ms: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
          v.description(
            'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
          ),
        ),
        log_cleanup_policy: v.pipe(
          v.picklist(['delete', 'compact', 'compact,delete']),
          v.description('The default cleanup policy for segments beyond the retention window'),
          v.metadata({ examples: ['delete'] }),
        ),
      }),
    ),
    offsets_retention_minutes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description('Log retention window in minutes for offsets topic'),
      v.metadata({ examples: [10080] }),
    ),
    log_retention_ms: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(9223372036854776000)),
      v.description(
        'The number of milliseconds to keep a log file before deleting it (in milliseconds), If not set, the value in log.retention.minutes is used. If set to -1, no time limit is applied.',
      ),
    ),
  }),
)

export type JsonSchemaKafka = v.InferOutput<typeof JsonSchemaKafkaSchema>

export const NvidiaMigProfileA3024gbSchema = v.picklist([
  '1g.6gb',
  '1g.6gb+me',
  '2g.12gb',
  '2g.12gb+me',
  '4g.24gb',
])

export type NvidiaMigProfileA3024gb = v.InferOutput<typeof NvidiaMigProfileA3024gbSchema>

export const NvidiaMigProfileRtxpro600096gbSchema = v.picklist([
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

export type NvidiaMigProfileRtxpro600096gb = v.InferOutput<
  typeof NvidiaMigProfileRtxpro600096gbSchema
>

export const NvidiaMigProfileB300269gbSchema = v.picklist([
  '1g.34gb',
  '1g.34gb+me',
  '1g.67gb',
  '2g.67gb',
  '3g.135gb',
  '4g.135gb',
  '7g.269gb',
])

export type NvidiaMigProfileB300269gb = v.InferOutput<typeof NvidiaMigProfileB300269gbSchema>

export const NvidiaMigProfilesSchema = v.pipe(
  v.partial(
    v.object({
      'a30.24gb': v.pipe(NvidiaMigProfileA3024gbSchema, v.description('Nvidia A30 MIG Profile')),
      'rtxpro6000.96gb': v.pipe(
        NvidiaMigProfileRtxpro600096gbSchema,
        v.description('Nvidia RTXPRO6000 MIG Profile'),
      ),
      'b300.269gb': v.pipe(
        NvidiaMigProfileB300269gbSchema,
        v.description('Nvidia B300 MIG Profile'),
      ),
    }),
  ),
  v.description('Nvidia MIG Profiles enabled'),
)

export type NvidiaMigProfiles = v.InferOutput<typeof NvidiaMigProfilesSchema>

export const DbaasExternalIntegrationSchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.description('Description of the integration')),
    'dest-endpoint-name': v.optional(
      v.pipe(v.string(), v.description('External destination endpoint name')),
    ),
    'dest-endpoint-id': v.optional(
      v.pipe(v.string(), v.description('External destination endpoint id')),
    ),
    'integration-id': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Endpoint integration UUID'),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('Integration status'))),
    'source-service-name': v.pipe(v.string(), v.description('DBaaS source service name')),
    'source-service-type': v.pipe(DbaasServiceTypeNameSchema, v.description('DBaaS service type')),
    type: v.pipe(EnumExternalEndpointTypesSchema, v.description('Integration Type')),
  }),
  v.description('Integrations with other services'),
)

export type DbaasExternalIntegration = v.InferOutput<typeof DbaasExternalIntegrationSchema>

export const JsonSchemaPgSchema = v.strictObject({
  track_activity_query_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(10240)),
      v.description(
        'Specifies the number of bytes reserved to track the currently executing command for each active session. Changing this parameter causes a service restart.',
      ),
      v.metadata({ examples: [1024] }),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[\w\/]*$/), v.maxCodePoints(64)),
      v.description('PostgreSQL service timezone'),
      v.metadata({ examples: ['Europe/Helsinki'] }),
    ),
  ),
  track_io_timing: v.optional(
    v.pipe(
      v.picklist(['off', 'on']),
      v.description(
        'Enables timing of database I/O calls. The default is `off`. When on, it will repeatedly query the operating system for the current time, which may cause significant overhead on some platforms.',
      ),
      v.metadata({ examples: ['off'] }),
    ),
  ),
  'pg_stat_monitor.pgsm_enable_query_plan': v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Enables or disables query plan monitoring. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  max_files_per_process: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(4096)),
      v.description(
        'PostgreSQL maximum number of files that can be open per process. The default is `1000` (upstream default). Changing this parameter causes a service restart.',
      ),
    ),
  ),
  'pg_stat_monitor.pgsm_max_buckets': v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
      v.description(
        'Sets the maximum number of buckets. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
  io_max_concurrency: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1024)), -1),
    v.description(
      'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
    ),
  ),
  wal: v.optional(
    v.partial(
      v.object({
        max_slot_wal_keep_size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
          v.description(
            'PostgreSQL maximum WAL size (MB) reserved for replication slots. If `-1` is specified, replication slots may retain an unlimited amount of WAL files. The default is `-1` (upstream default). wal_keep_size minimum WAL size setting takes precedence over this.',
          ),
        ),
        max_wal_senders: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(256)),
          v.description(
            'PostgreSQL maximum WAL senders. The default is `20`. Changing this parameter causes a service restart.',
          ),
        ),
        wal_sender_timeout: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10800000)),
          v.description(
            'Terminate replication connections that are inactive for longer than this amount of time, in milliseconds.',
          ),
        ),
        wal_writer_delay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(200)),
          v.description(
            'WAL flush interval in milliseconds. The default is `200`. Setting this parameter to a lower value may negatively impact performance.',
          ),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
  ),
  default_toast_compression: v.optional(
    v.pipe(
      v.picklist(['lz4', 'pglz']),
      v.description(
        'Specifies the default TOAST compression method for values of compressible columns. The default is `lz4`. Only available for PostgreSQL 14+.',
      ),
      v.metadata({ examples: ['lz4'] }),
    ),
  ),
  deadlock_timeout: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(500), v.maxValue(1800000)),
      v.description(
        'This is the amount of time, in milliseconds, to wait on a lock before checking to see if there is a deadlock condition. The default is `1000` (upstream default).',
      ),
      v.metadata({ examples: [1000] }),
    ),
  ),
  idle_in_transaction_session_timeout: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(604800000)),
      v.description('Time out sessions with open transactions after this number of milliseconds'),
    ),
  ),
  max_pred_locks_per_transaction: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(64), v.maxValue(5120)),
      v.description(
        'PostgreSQL maximum predicate locks per transaction. The default is `64` (upstream default). Changing this parameter causes a service restart.',
      ),
    ),
  ),
  max_replication_slots: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(256)),
      v.description(
        'PostgreSQL maximum replication slots. The default is `20`. Changing this parameter causes a service restart.',
      ),
    ),
  ),
  max_sync_workers_per_subscription: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(8)),
      v.description(
        'Maximum number of synchronization workers per subscription. The default is `2`.',
      ),
    ),
  ),
  autovacuum: v.optional(
    v.partial(
      v.object({
        log_autovacuum_min_duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
          v.description(
            'Causes each action executed by autovacuum to be logged if it ran for at least the specified number of milliseconds. Setting this to zero logs all autovacuum actions. Minus-one disables logging autovacuum actions. The default is `1000`.',
          ),
        ),
        autovacuum_vacuum_cost_limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(10000)),
          v.description(
            'Specifies the cost limit value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_limit value will be used. The default is `-1` (upstream default).',
          ),
        ),
        autovacuum_max_workers: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
          v.description(
            'Specifies the maximum number of autovacuum processes (other than the autovacuum launcher) that may be running at any one time. The default is `3`. Changing this parameter causes a service restart.',
          ),
        ),
        autovacuum_vacuum_threshold: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'Specifies the minimum number of updated or deleted tuples needed to trigger a VACUUM in any one table. The default is `50`.',
          ),
        ),
        autovacuum_naptime: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)),
          v.description(
            'Specifies the minimum delay between autovacuum runs on any given database. The delay is measured in seconds. The default is `60`.',
          ),
        ),
        autovacuum_vacuum_scale_factor: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          v.description(
            'Specifies a fraction of the table size to add to autovacuum_vacuum_threshold when deciding whether to trigger a VACUUM (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
          ),
        ),
        autovacuum_vacuum_cost_delay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(100)),
          v.description(
            'Specifies the cost delay value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_delay value will be used. The default is `2` (upstream default).',
          ),
        ),
        autovacuum_analyze_scale_factor: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          v.description(
            'Specifies a fraction of the table size to add to autovacuum_analyze_threshold when deciding whether to trigger an ANALYZE (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
          ),
        ),
        autovacuum_analyze_threshold: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'Specifies the minimum number of inserted, updated or deleted tuples needed to trigger an ANALYZE in any one table. The default is `50`.',
          ),
        ),
        autovacuum_freeze_max_age: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(200000000), v.maxValue(1500000000)),
          v.description(
            "Specifies the maximum age (in transactions) that a table's pg_class.relfrozenxid field can attain before a VACUUM operation is forced to prevent transaction ID wraparound within the table. The system launches autovacuum processes to prevent wraparound even when autovacuum is otherwise disabled. Changing this parameter causes a service restart.",
          ),
          v.metadata({ examples: [200000000] }),
        ),
      }),
    ),
  ),
  max_parallel_workers_per_gather: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(96)),
      v.description(
        'Sets the maximum number of workers that can be started by a single Gather or Gather Merge node. The default is `2` (upstream default).',
      ),
    ),
  ),
  io_combine_limit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32)), 16),
    v.description(
      'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units. Version 17 and up only.',
    ),
  ),
  password_encryption: v.optional(
    v.pipe(
      v.nullable(v.picklist(['md5', 'scram-sha-256'])),
      v.description('Chooses the algorithm for encrypting passwords.'),
      v.metadata({ examples: ['scram-sha-256'] }),
    ),
  ),
  io_workers: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32)), 3),
    v.description(
      'EXPERIMENTAL: Number of IO worker processes, for io_method=worker. Version 18 and up only. Changing this parameter causes a service restart.',
    ),
  ),
  'pg_partman_bgw.interval': v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(3600), v.maxValue(604800)),
      v.description(
        "Sets the time interval in seconds to run pg_partman's scheduled tasks. The default is `3600`.",
      ),
      v.metadata({ examples: [3600] }),
    ),
  ),
  log_line_prefix: v.optional(
    v.pipe(
      v.picklist([
        "'pid=%p,user=%u,db=%d,app=%a,client=%h '",
        "'pid=%p,user=%u,db=%d,app=%a,client=%h,txid=%x,qid=%Q '",
        "'%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '",
        "'%m [%p] %q[user=%u,db=%d,app=%a] '",
      ]),
      v.description('Choose from one of the available log formats.'),
    ),
  ),
  log_temp_files: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
      v.description(
        'Log statements for each temporary file created larger than this number of kilobytes, -1 disables',
      ),
    ),
  ),
  max_locks_per_transaction: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(64), v.maxValue(6400)),
      v.description(
        'PostgreSQL maximum locks per transaction. Changing this parameter causes a service restart.',
      ),
    ),
  ),
  track_commit_timestamp: v.optional(
    v.pipe(
      v.picklist(['off', 'on']),
      v.description(
        'Record commit time of transactions. Changing this parameter causes a service restart.',
      ),
      v.metadata({ examples: ['off'] }),
    ),
  ),
  track_functions: v.optional(
    v.pipe(
      v.picklist(['all', 'pl', 'none']),
      v.description('Enables tracking of function call counts and time used.'),
    ),
  ),
  io_max_combine_limit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)), 16),
    v.description(
      'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units, and silently limits the user-settable parameter io_combine_limit. Version 18 and up only. Changing this parameter causes a service restart.',
    ),
  ),
  io_method: v.pipe(
    v.optional(v.picklist(['worker', 'sync', 'io_uring']), 'worker'),
    v.description(
      'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
    ),
  ),
  max_stack_depth: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2097152), v.maxValue(6291456)),
      v.description(
        'Maximum depth of the stack in bytes. The default is `2097152` (upstream default).',
      ),
    ),
  ),
  max_parallel_workers: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(96)),
      v.description(
        'Sets the maximum number of workers that the system can support for parallel queries. The default is `8` (upstream default).',
      ),
    ),
  ),
  'pg_partman_bgw.role': v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/), v.maxCodePoints(64)),
      v.description("Controls which role to use for pg_partman's scheduled background tasks."),
      v.metadata({ examples: ['myrolename'] }),
    ),
  ),
  max_logical_replication_workers: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(4), v.maxValue(256)),
      v.description(
        'PostgreSQL maximum logical replication workers (taken from the pool of max_parallel_workers). The default is `4` (upstream default). Changing this parameter causes a service restart.',
      ),
    ),
  ),
  max_prepared_transactions: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
      v.description(
        'PostgreSQL maximum prepared transactions. The default is `0`. Changing this parameter causes a service restart.',
      ),
    ),
  ),
  max_worker_processes: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(288)),
      v.description(
        'Sets the maximum number of background processes that the system can support. The default is `8`. Changing this parameter causes a service restart.',
      ),
    ),
  ),
  'pg_stat_statements.track': v.optional(
    v.pipe(
      v.picklist(['all', 'top', 'none']),
      v.description(
        'Controls which statements are counted. Specify top to track top-level statements (those issued directly by clients), all to also track nested statements (such as statements invoked within functions), or none to disable statement statistics collection. The default is `top`.',
      ),
    ),
  ),
  temp_file_limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
      v.description('PostgreSQL temporary file limit in KiB, -1 for unlimited'),
      v.metadata({ examples: [5000000] }),
    ),
  ),
  log_error_verbosity: v.optional(
    v.pipe(
      v.picklist(['TERSE', 'DEFAULT', 'VERBOSE']),
      v.description(
        'Controls the amount of detail written in the server log for each message that is logged.',
      ),
    ),
  ),
  log_min_duration_statement: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(86400000)),
      v.description(
        'Log statements that take more than this number of milliseconds to run, -1 disables',
      ),
    ),
  ),
  max_standby_streaming_delay: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(43200000)),
      v.description(
        'Max standby streaming delay in milliseconds. The default is `30000` (upstream default).',
      ),
    ),
  ),
  jit: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Controls system-wide use of Just-in-Time Compilation (JIT).'),
      v.metadata({ examples: [true] }),
    ),
  ),
  max_standby_archive_delay: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(43200000)),
      v.description(
        'Max standby archive delay in milliseconds. The default is `30000` (upstream default).',
      ),
    ),
  ),
  'bg-writer': v.optional(
    v.partial(
      v.object({
        bgwriter_delay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(10000)),
          v.description(
            'Specifies the delay between activity rounds for the background writer in milliseconds. The default is `200`.',
          ),
          v.metadata({ examples: [200] }),
        ),
        bgwriter_flush_after: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2048)),
          v.description(
            'Whenever more than bgwriter_flush_after bytes have been written by the background writer, attempt to force the OS to issue these writes to the underlying storage. Specified in kilobytes. Setting of 0 disables forced writeback. The default is `512`.',
          ),
          v.metadata({ examples: [512] }),
        ),
        bgwriter_lru_maxpages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1073741823)),
          v.description(
            'In each round, no more than this many buffers will be written by the background writer. Setting this to zero disables background writing. The default is `100`.',
          ),
          v.metadata({ examples: [100] }),
        ),
        bgwriter_lru_multiplier: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(10)),
          v.description(
            'The average recent need for new buffers is multiplied by bgwriter_lru_multiplier to arrive at an estimate of the number that will be needed during the next round, (up to bgwriter_lru_maxpages). 1.0 represents a “just in time” policy of writing exactly the number of buffers predicted to be needed. Larger values provide some cushion against spikes in demand, while smaller values intentionally leave writes to be done by server processes. The default is `2.0`.',
          ),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
  ),
})

export type JsonSchemaPg = v.InferOutput<typeof JsonSchemaPgSchema>

export const DnsDomainSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('DNS domain ID'),
        v.metadata({ readOnly: true }),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('DNS domain creation date'),
        v.metadata({ readOnly: true }),
      ),
      'unicode-name': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('DNS domain unicode name'),
      ),
    }),
  ),
  v.description('DNS domain'),
)

export type DnsDomain = v.InferOutput<typeof DnsDomainSchema>

export const SksKubeconfigRequestSchema = v.pipe(
  v.object({
    ttl: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Validity in seconds of the Kubeconfig user certificate (default: 30 days)'),
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description(
        'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
      ),
    ),
    groups: v.pipe(
      v.array(v.string()),
      v.description(
        'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
      ),
    ),
  }),
  v.description('Kubeconfig request for a SKS cluster'),
)

export type SksKubeconfigRequest = v.InferOutput<typeof SksKubeconfigRequestSchema>

export const JsonSchemaMysqlSchema = v.partial(
  v.strictObject({
    net_write_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600)),
      v.description(
        'The number of seconds to wait for a block to be written to a connection before aborting the write.',
      ),
      v.metadata({ examples: [30] }),
    ),
    internal_tmp_mem_storage_engine: v.pipe(
      v.picklist(['TempTable', 'MEMORY']),
      v.description('The storage engine for in-memory internal temporary tables.'),
      v.metadata({ examples: ['TempTable'] }),
    ),
    sql_mode: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z_]*(,[A-Z_]+)*$/), v.maxCodePoints(1024)),
      v.description(
        'Global SQL mode. Set to empty to use MySQL server defaults. When creating a new service and not setting this field Aiven default SQL mode (strict, SQL standard compliant) will be assigned.',
      ),
      v.metadata({ examples: ['ANSI,TRADITIONAL'] }),
    ),
    information_schema_stats_expiry: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(31536000)),
      v.description('The time, in seconds, before cached statistics expire'),
      v.metadata({ examples: [86400] }),
    ),
    sort_buffer_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(32768), v.maxValue(1073741824)),
      v.description(
        'Sort buffer size in bytes for ORDER BY optimization. Default is 262144 (256K)',
      ),
      v.metadata({ examples: [262144] }),
    ),
    innodb_thread_concurrency: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
      v.description(
        'Defines the maximum number of threads permitted inside of InnoDB. Default is 0 (infinite concurrency - no limit)',
      ),
      v.metadata({ examples: [10] }),
    ),
    innodb_write_io_threads: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description(
        'The number of I/O threads for write operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
      ),
      v.metadata({ examples: [10] }),
    ),
    innodb_ft_min_token_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16)),
      v.description(
        'Minimum length of words that are stored in an InnoDB FULLTEXT index. Changing this parameter will lead to a restart of the MySQL service.',
      ),
      v.metadata({ examples: [3] }),
    ),
    innodb_change_buffer_max_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(50)),
      v.description(
        'Maximum size for the InnoDB change buffer, as a percentage of the total size of the buffer pool. Default is 25',
      ),
      v.metadata({ examples: [30] }),
    ),
    innodb_flush_neighbors: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
      v.description(
        'Specifies whether flushing a page from the InnoDB buffer pool also flushes other dirty pages in the same extent (default is 1): 0 - dirty pages in the same extent are not flushed, 1 - flush contiguous dirty pages in the same extent, 2 - flush dirty pages in the same extent',
      ),
      v.metadata({ examples: [0] }),
    ),
    tmp_table_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(1073741824)),
      v.description(
        'Limits the size of internal in-memory tables. Also set max_heap_table_size. Default is 16777216 (16M)',
      ),
      v.metadata({ examples: [16777216] }),
    ),
    slow_query_log: v.pipe(
      v.boolean(),
      v.description(
        'Slow query log enables capturing of slow queries. Setting slow_query_log to false also truncates the mysql.slow_log table. Default is off',
      ),
      v.metadata({ examples: [true] }),
    ),
    connect_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(3600)),
      v.description(
        'The number of seconds that the mysqld server waits for a connect packet before responding with Bad handshake',
      ),
      v.metadata({ examples: [10] }),
    ),
    log_output: v.pipe(
      v.picklist(['INSIGHTS', 'INSIGHTS,TABLE', 'NONE', 'TABLE']),
      v.description(
        'The slow log output destination when slow_query_log is ON. To enable MySQL AI Insights, choose INSIGHTS. To use MySQL AI Insights and the mysql.slow_log table at the same time, choose INSIGHTS,TABLE. To only use the mysql.slow_log table, choose TABLE. To silence slow logs, choose NONE.',
      ),
      v.metadata({ examples: ['INSIGHTS'] }),
    ),
    net_read_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600)),
      v.description(
        'The number of seconds to wait for more data from a connection before aborting the read.',
      ),
      v.metadata({ examples: [30] }),
    ),
    innodb_lock_wait_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3600)),
      v.description(
        'The length of time in seconds an InnoDB transaction waits for a row lock before giving up. Default is 120.',
      ),
      v.metadata({ examples: [50] }),
    ),
    wait_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483)),
      v.description(
        'The number of seconds the server waits for activity on a noninteractive connection before closing it.',
      ),
      v.metadata({ examples: [28800] }),
    ),
    innodb_rollback_on_timeout: v.pipe(
      v.boolean(),
      v.description(
        'When enabled a transaction timeout causes InnoDB to abort and roll back the entire transaction. Changing this parameter will lead to a restart of the MySQL service.',
      ),
      v.metadata({ examples: [true] }),
    ),
    group_concat_max_len: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(4), v.maxValue(18446744073709552000)),
      v.description(
        'The maximum permitted result length in bytes for the GROUP_CONCAT() function.',
      ),
      v.metadata({ examples: [1024] }),
    ),
    net_buffer_length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(1048576)),
      v.description(
        'Start sizes of connection buffer and result buffer. Default is 16384 (16K). Changing this parameter will lead to a restart of the MySQL service.',
      ),
      v.metadata({ examples: [16384] }),
    ),
    innodb_print_all_deadlocks: v.pipe(
      v.boolean(),
      v.description(
        'When enabled, information about all deadlocks in InnoDB user transactions is recorded in the error log. Disabled by default.',
      ),
      v.metadata({ examples: [true] }),
    ),
    innodb_online_alter_log_max_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(65536), v.maxValue(1099511627776)),
      v.description(
        'The upper limit in bytes on the size of the temporary log files used during online DDL operations for InnoDB tables.',
      ),
      v.metadata({ examples: [134217728] }),
    ),
    interactive_timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(604800)),
      v.description(
        'The number of seconds the server waits for activity on an interactive connection before closing it.',
      ),
      v.metadata({ examples: [3600] }),
    ),
    innodb_log_buffer_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(4294967295)),
      v.description(
        'The size in bytes of the buffer that InnoDB uses to write to the log files on disk.',
      ),
      v.metadata({ examples: [16777216] }),
    ),
    max_allowed_packet: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(102400), v.maxValue(1073741824)),
      v.description(
        'Size of the largest message in bytes that can be received by the server. Default is 67108864 (64M)',
      ),
      v.metadata({ examples: [67108864] }),
    ),
    max_heap_table_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(1073741824)),
      v.description(
        'Limits the size of internal in-memory tables. Also set tmp_table_size. Default is 16777216 (16M)',
      ),
      v.metadata({ examples: [16777216] }),
    ),
    innodb_ft_server_stopword_table: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^.+\/.+$/), v.maxCodePoints(1024))),
      v.description(
        'This option is used to specify your own InnoDB FULLTEXT index stopword list for all InnoDB tables.',
      ),
      v.metadata({ examples: ['db_name/table_name'] }),
    ),
    innodb_read_io_threads: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
      v.description(
        'The number of I/O threads for read operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
      ),
      v.metadata({ examples: [10] }),
    ),
    sql_require_primary_key: v.pipe(
      v.boolean(),
      v.description(
        'Require primary key to be defined for new tables or old tables modified with ALTER TABLE and fail if missing. It is recommended to always have primary keys because various functionality may break if any large table is missing them.',
      ),
      v.metadata({ examples: [true] }),
    ),
    default_time_zone: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^([-+][\d:]*|[\w\/]*)$/),
        v.minCodePoints(2),
        v.maxCodePoints(100),
      ),
      v.description(
        "Default server time zone as an offset from UTC (from -12:00 to +12:00), a time zone name, or 'SYSTEM' to use the MySQL server default.",
      ),
      v.metadata({ examples: ['+03:00'] }),
    ),
    long_query_time: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(3600)),
      v.description(
        'The slow_query_logs work as SQL statements that take more than long_query_time seconds to execute. Default is 10s',
      ),
      v.metadata({ examples: [10] }),
    ),
  }),
)

export type JsonSchemaMysql = v.InferOutput<typeof JsonSchemaMysqlSchema>

export const DbaasPgDatabaseNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))

export type DbaasPgDatabaseName = v.InferOutput<typeof DbaasPgDatabaseNameSchema>

export const DbaasPgTargetVersionsSchema = v.picklist(['14', '17', '15', '18', '13', '16'])

export type DbaasPgTargetVersions = v.InferOutput<typeof DbaasPgTargetVersionsSchema>

export const ZoneNameSchema = v.picklist([
  'ch-dk-2',
  'de-muc-1',
  'ch-gva-2',
  'at-vie-1',
  'de-fra-1',
  'bg-sof-1',
  'at-vie-2',
  'hr-zag-1',
])

export type ZoneName = v.InferOutput<typeof ZoneNameSchema>

export const InstanceTypeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Instance type ID'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.picklist([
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
        ]),
        v.description('Instance type size'),
        v.metadata({ readOnly: true }),
      ),
      family: v.pipe(
        v.picklist([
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
        ]),
        v.description('Instance type family'),
        v.metadata({ readOnly: true }),
      ),
      cpus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('CPU count'),
        v.metadata({ readOnly: true }),
      ),
      gpus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('GPU count'),
        v.metadata({ readOnly: true }),
      ),
      authorized: v.pipe(
        v.boolean(),
        v.description('Requires authorization or publicly available'),
        v.metadata({ readOnly: true }),
      ),
      memory: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Available memory'),
        v.metadata({ readOnly: true }),
      ),
      zones: v.pipe(
        v.array(ZoneNameSchema),
        v.description('Instance Type available zones'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Compute instance type'),
)

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const JsonSchemaPgbouncerSchema = v.pipe(
  v.object({
    min_pool_size: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
      v.metadata({ examples: [0] }),
    ),
    ignore_startup_parameters: v.optional(
      v.pipe(
        v.pipe(v.array(v.picklist(['extra_float_digits', 'search_path'])), v.maxLength(32)),
        v.metadata({ examples: [['extra_float_digits', 'search_path']] }),
      ),
    ),
    server_lifetime: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)), 3600),
      v.metadata({ examples: [3600] }),
    ),
    autodb_pool_mode: v.pipe(
      v.optional(v.picklist(['transaction', 'session', 'statement']), 'transaction'),
      v.metadata({ examples: ['session'] }),
    ),
    server_idle_timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)), 600),
      v.metadata({ examples: [600] }),
    ),
    autodb_max_db_connections: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        v.metadata({ examples: [0] }),
      ),
    ),
    max_prepared_statements: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3000)), 100),
      v.metadata({ examples: [100] }),
    ),
    server_reset_query_always: v.pipe(
      v.optional(v.boolean(), false),
      v.metadata({ examples: [false] }),
    ),
    autodb_pool_size: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
      v.metadata({ examples: [0] }),
    ),
    autodb_idle_timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)), 3600),
      v.metadata({ examples: [3600] }),
    ),
  }),
  v.description('System-wide settings for pgbouncer.'),
)

export type JsonSchemaPgbouncer = v.InferOutput<typeof JsonSchemaPgbouncerSchema>

export const IamServicePolicyRuleSchema = v.partial(
  v.object({
    action: v.picklist(['allow', 'deny']),
    expression: v.string(),
    resources: v.array(v.string()),
  }),
)

export type IamServicePolicyRule = v.InferOutput<typeof IamServicePolicyRuleSchema>

export const IamAssumeRolePolicySchema = v.pipe(
  v.partial(
    v.object({
      rules: v.pipe(
        v.array(IamServicePolicyRuleSchema),
        v.description('IAM Assume Role Policy rules'),
      ),
    }),
  ),
  v.description('Assume Role Policy'),
)

export type IamAssumeRolePolicy = v.InferOutput<typeof IamAssumeRolePolicySchema>

export const IamServicePolicySchema = v.partial(
  v.object({
    type: v.picklist(['rules', 'allow', 'deny']),
    rules: v.array(IamServicePolicyRuleSchema),
  }),
)

export type IamServicePolicy = v.InferOutput<typeof IamServicePolicySchema>

export const IamPolicySchema = v.pipe(
  v.object({
    'default-service-strategy': v.pipe(
      v.picklist(['allow', 'deny']),
      v.description('IAM default service strategy'),
    ),
    services: v.pipe(v.record(v.string(), IamServicePolicySchema), v.description('IAM services')),
  }),
  v.description('Policy'),
)

export type IamPolicy = v.InferOutput<typeof IamPolicySchema>

export const IamRoleSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('IAM Role description'),
      ),
      labels: v.pipe(LabelsSchema, v.description('IAM Role Labels')),
      permissions: v.pipe(
        v.pipe(
          v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('IAM Role permissions'),
      ),
      'assume-role-policy': v.pipe(
        IamAssumeRolePolicySchema,
        v.description('IAM Assume Role Policy'),
      ),
      editable: v.pipe(v.boolean(), v.description('IAM Role mutability')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('IAM Role name'),
      ),
      'max-session-ttl': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
      ),
      policy: v.pipe(IamPolicySchema, v.description('IAM Role Policy')),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('IAM Role ID'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('IAM Role'),
)

export type IamRole = v.InferOutput<typeof IamRoleSchema>

export const UserSchema = v.pipe(
  v.object({
    sso: v.optional(v.pipe(v.boolean(), v.description('SSO enabled'))),
    'two-factor-authentication': v.optional(
      v.pipe(v.boolean(), v.description('Two Factor Authentication enabled')),
    ),
    email: v.pipe(v.string(), v.description('User Email'), v.metadata({ readOnly: true })),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('User ID'),
        v.metadata({ readOnly: true }),
      ),
    ),
    role: v.pipe(IamRoleSchema, v.description('IAM Role')),
    pending: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if the user has not yet created an Exoscale account'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('User'),
)

export type User = v.InferOutput<typeof UserSchema>

export const DbaasMysqlDatabaseNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type DbaasMysqlDatabaseName = v.InferOutput<typeof DbaasMysqlDatabaseNameSchema>

export const DbaasServiceMysqlSchema = v.object({
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(
        v.object({
          uri: v.array(v.string()),
          params: v.array(v.record(v.string(), v.string())),
          standby: v.array(v.string()),
        }),
      ),
      v.description('MySQL connection information properties'),
    ),
  ),
  'backup-schedule': v.optional(
    v.pipe(
      v.partial(
        v.object({
          'backup-hour': v.pipe(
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
              v.maxValue(23n),
            ),
            v.description(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
          'backup-minute': v.pipe(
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
              v.maxValue(59n),
            ),
            v.description(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
        }),
      ),
      v.description('Backup schedule'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  databases: v.optional(
    v.pipe(v.array(DbaasMysqlDatabaseNameSchema), v.description('List of MySQL databases')),
  ),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Allowed CIDR address blocks for incoming connections'),
    ),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  'mysql-settings': v.optional(
    v.pipe(JsonSchemaMysqlSchema, v.description('MySQL-specific settings')),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  version: v.optional(v.pipe(v.string(), v.description('MySQL version'))),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  users: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            type: v.string(),
            username: v.string(),
            password: v.string(),
            authentication: v.string(),
          }),
        ),
      ),
      v.description('List of service users'),
    ),
  ),
  'binlog-retention-period': v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.gtValue(0n),
      ),
      v.description(
        'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
      ),
    ),
  ),
})

export type DbaasServiceMysql = v.InferOutput<typeof DbaasServiceMysqlSchema>

export const JsonSchemaKafkaRestSchema = v.strictObject({
  producer_compression_type: v.optional(
    v.pipe(
      v.picklist(['gzip', 'snappy', 'lz4', 'zstd', 'none']),
      v.description(
        "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
      ),
    ),
  ),
  name_strategy_validation: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'If true, validate that given schema is registered under expected subject name by the used name strategy when producing messages.',
    ),
  ),
  name_strategy: v.pipe(
    v.optional(v.picklist(['topic_name', 'record_name', 'topic_record_name']), 'topic_name'),
    v.description('Name strategy to use when selecting subject for storing schemas'),
  ),
  consumer_enable_auto_commit: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "If true the consumer's offset will be periodically committed to Kafka in the background",
    ),
  ),
  producer_acks: v.pipe(
    v.optional(v.picklist(['all', '-1', '0', '1']), '1'),
    v.description(
      "The number of acknowledgments the producer requires the leader to have received before considering a request complete. If set to 'all' or '-1', the leader will wait for the full set of in-sync replicas to acknowledge the record.",
    ),
  ),
  consumer_request_max_bytes: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(671088640)), 67108864),
    v.description(
      'Maximum number of bytes in unencoded message keys and values by a single request',
    ),
  ),
  producer_max_request_size: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)), 1048576),
    v.description(
      'The maximum size of a request in bytes. Note that Kafka broker can also cap the record batch size.',
    ),
  ),
  simpleconsumer_pool_size_max: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(250)), 25),
    v.description('Maximum number of SimpleConsumers that can be instantiated per broker'),
  ),
  producer_linger_ms: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5000)), 0),
    v.description('Wait for up to the given delay to allow batching records together'),
  ),
  consumer_request_timeout_ms: v.pipe(
    v.optional(v.union([v.literal(1000), v.literal(15000), v.literal(30000)]), 1000),
    v.description(
      'The maximum total time to wait for messages for a request if the maximum number of messages has not yet been reached',
    ),
  ),
})

export type JsonSchemaKafkaRest = v.InferOutput<typeof JsonSchemaKafkaRestSchema>

export const EnumKafkaAuthMethodSchema = v.picklist(['certificate', 'sasl'])

export type EnumKafkaAuthMethod = v.InferOutput<typeof EnumKafkaAuthMethodSchema>

export const DbaasServiceKafkaSchema = v.object({
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'authentication-methods': v.optional(
    v.pipe(
      v.partial(
        v.object({
          certificate: v.pipe(
            v.boolean(),
            v.description('Whether certificate/SSL authentication is enabled'),
          ),
          sasl: v.pipe(v.boolean(), v.description('Whether SASL authentication is enabled')),
        }),
      ),
      v.description('Kafka authentication methods'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(
        v.object({
          nodes: v.array(v.string()),
          'access-cert': v.string(),
          'access-key': v.string(),
          'connect-uri': v.string(),
          'rest-uri': v.string(),
          'registry-uri': v.string(),
        }),
      ),
      v.description('Kafka connection information properties'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'kafka-rest-enabled': v.optional(
    v.pipe(v.boolean(), v.description('Whether Kafka REST is enabled')),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  'kafka-connect-enabled': v.optional(
    v.pipe(v.boolean(), v.description('Whether Kafka Connect is enabled')),
  ),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
    ),
  ),
  'schema-registry-settings': v.optional(
    v.pipe(JsonSchemaSchemaRegistrySchema, v.description('Schema Registry configuration')),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'kafka-rest-settings': v.optional(
    v.pipe(JsonSchemaKafkaRestSchema, v.description('Kafka REST configuration')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  'kafka-connect-settings': v.optional(
    v.pipe(JsonSchemaKafkaConnectSchema, v.description('Kafka Connect configuration values')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          'kafka-authentication-method': v.optional(
            v.pipe(
              EnumKafkaAuthMethodSchema,
              v.description(
                "Kafka authentication method. This is a value specific to the 'kafka' service component",
              ),
            ),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'kafka-settings': v.optional(
    v.pipe(JsonSchemaKafkaSchema, v.description('Kafka-specific settings')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  'schema-registry-enabled': v.optional(
    v.pipe(v.boolean(), v.description('Whether Schema-Registry is enabled')),
  ),
  version: v.optional(v.pipe(v.string(), v.description('Kafka version'))),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  users: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            type: v.string(),
            username: v.string(),
            password: v.string(),
            'access-cert': v.string(),
            'access-cert-expiry': v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'access-key': v.string(),
          }),
        ),
      ),
      v.description('List of service users'),
    ),
  ),
})

export type DbaasServiceKafka = v.InferOutput<typeof DbaasServiceKafkaSchema>

export const RouteSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Route ID'),
      ),
      kind: v.pipe(v.picklist(['Subnet', 'Vpc']), v.description('Route kind')),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description('Route description'),
      ),
      destination: v.pipe(v.string(), v.description('Route destination CIDR')),
      target: v.pipe(v.string(), v.description('Route target')),
    }),
  ),
  v.description('Route'),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const JsonSchemaValkeySchema = v.object({
  ssl: v.optional(v.boolean(), true),
  lfu_log_factor: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 10),
  frequent_snapshots: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When enabled, Valkey will create frequent local RDB snapshots. When disabled, Valkey will only take RDB snapshots when a backup is created, based on the backup schedule. This setting is ignored when `valkey_persistence` is set to `off`.',
    ),
  ),
  maxmemory_policy: v.optional(
    v.nullable(
      v.picklist([
        'noeviction',
        'allkeys-lru',
        'volatile-lru',
        'allkeys-random',
        'volatile-random',
        'volatile-ttl',
        'volatile-lfu',
        'allkeys-lfu',
      ]),
    ),
    'noeviction',
  ),
  io_threads: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32)),
      v.description(
        'Set Valkey IO thread count. Changing this will cause a restart of the Valkey service.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  lfu_decay_time: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)), 1),
  pubsub_client_output_buffer_limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(32), v.maxValue(512)),
      v.description(
        'Set output buffer limit for pub / sub clients in MB. The value is the hard limit, the soft limit is 1/4 of the hard limit. When setting the limit, be mindful of the available memory in the selected service plan.',
      ),
      v.metadata({ examples: [64] }),
    ),
  ),
  active_expire_effort: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 1),
    v.description(
      'Valkey reclaims expired keys both when accessed and in the background. The background process scans for expired keys to free memory. Increasing the active-expire-effort setting (default 1, max 10) uses more CPU to reclaim expired keys faster, reducing memory usage but potentially increasing latency.',
    ),
  ),
  notify_keyspace_events: v.optional(
    v.pipe(v.string(), v.regex(/^[KEg\$lshzxentdmA]*$/), v.maxCodePoints(32)),
    '',
  ),
  persistence: v.optional(
    v.pipe(
      v.picklist(['off', 'rdb']),
      v.description(
        "When persistence is 'rdb', Valkey does RDB dumps each 10 minutes if any key is changed. Also RDB dumps are done according to backup schedule for backup purposes. When persistence is 'off', no RDB dumps and backups are done, so data can be lost at any moment if service is restarted for any reason, or if service is powered off. Also service can't be forked.",
      ),
    ),
  ),
  timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(31536000)), 300),
  acl_channels_default: v.optional(
    v.pipe(
      v.picklist(['allchannels', 'resetchannels']),
      v.description(
        "Determines default pub/sub channels' ACL for new users if ACL is not supplied. When this option is not defined, all_channels is assumed to keep backward compatibility. This option doesn't affect Valkey configuration acl-pubsub-default.",
      ),
    ),
  ),
  number_of_databases: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
      v.description(
        'Set number of Valkey databases. Changing this will cause a restart of the Valkey service.',
      ),
      v.metadata({ examples: [16] }),
    ),
  ),
})

export type JsonSchemaValkey = v.InferOutput<typeof JsonSchemaValkeySchema>

export const DbaasEndpointExternalPrometheusOutputSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('External integration endpoint name')),
    type: v.pipe(
      EnumExternalEndpointTypesSchema,
      v.description('External integration endpoint type'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External integration endpoint id'),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          'basic-auth-username': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9\-@_]{5,32}$/),
              v.minCodePoints(5),
              v.maxCodePoints(32),
            ),
            v.description('Prometheus basic authentication username'),
          ),
        }),
      ),
      v.description('External integration Prometheus configuration'),
    ),
  }),
)

export type DbaasEndpointExternalPrometheusOutput = v.InferOutput<
  typeof DbaasEndpointExternalPrometheusOutputSchema
>

export const DbaasUserPasswordSchema = v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256))

export type DbaasUserPassword = v.InferOutput<typeof DbaasUserPasswordSchema>

export const KeyRotationConfigSchema = v.object({
  'manual-count': v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Total running tally of manual key rotation tasks executed by users over this key resource's lifecycle.",
    ),
  ),
  automatic: v.pipe(
    v.boolean(),
    v.description(
      'When set to true, dictates that the system automatically rotates material periodically.',
    ),
  ),
  'rotation-period': v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The set frequency period (measured in days) for triggers monitoring auto-rotation loops.',
    ),
  ),
  'next-at': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Scheduled deadline calculation pinpointing the next automated rotational iteration target date.',
    ),
  ),
})

export type KeyRotationConfig = v.InferOutput<typeof KeyRotationConfigSchema>

export const DisableKmsKeyRotationResponseSchema = v.object({ rotation: KeyRotationConfigSchema })

export type DisableKmsKeyRotationResponse = v.InferOutput<
  typeof DisableKmsKeyRotationResponseSchema
>

export const DbaasClickhouseRolePrivilegeSchema = v.object({
  name: v.pipe(DbaasUserUsernameSchema, v.description('Access type')),
  database: v.optional(v.pipe(v.string(), v.description('Database'))),
  table: v.optional(v.pipe(v.string(), v.description('Table'))),
  'grant-option': v.optional(v.boolean()),
  column: v.optional(v.pipe(v.string(), v.description('Column'))),
  'is-partial-revoke': v.optional(v.boolean()),
})

export type DbaasClickhouseRolePrivilege = v.InferOutput<typeof DbaasClickhouseRolePrivilegeSchema>

export const ReplicaFailureSchema = v.object({
  'attempted-watermark': v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The target sync sequence watermark that triggered the replication failure.'),
  ),
  error: v.pipe(
    v.string(),
    v.description(
      'A descriptive message containing error logs or system details regarding the sync failure.',
    ),
  ),
  'failed-at': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC timestamp showing exactly when the replication sync window failed.'),
  ),
})

export type ReplicaFailure = v.InferOutput<typeof ReplicaFailureSchema>

export const EnvMetadataEntrySchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('Value')),
    amount: v.pipe(v.number(), v.description('Amount')),
    unit: v.pipe(v.string(), v.description('Unit')),
  }),
)

export type EnvMetadataEntry = v.InferOutput<typeof EnvMetadataEntrySchema>

export const EnvProductSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('Value')),
    metadata: v.pipe(v.array(EnvMetadataEntrySchema), v.description('Metadata')),
    impacts: v.pipe(v.array(EnvImpactIndicatorSchema), v.description('Impacts')),
  }),
)

export type EnvProduct = v.InferOutput<typeof EnvProductSchema>

export const QuotaSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.pipe(v.string(), v.description('Resource Name')),
      usage: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Resource Usage'),
      ),
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Resource Limit. -1 for Unlimited'),
      ),
    }),
  ),
  v.description('Organization Quota'),
)

export type Quota = v.InferOutput<typeof QuotaSchema>

export const SksAuditInitialBackoffSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(10),
)

export type SksAuditInitialBackoff = v.InferOutput<typeof SksAuditInitialBackoffSchema>

export const DbaasPgPoolNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))

export type DbaasPgPoolName = v.InferOutput<typeof DbaasPgPoolNameSchema>

export const EnumDatadogSiteSchema = v.picklist([
  'us3.datadoghq.com',
  'ddog-gov.com',
  'datadoghq.eu',
  'us5.datadoghq.com',
  'ap1.datadoghq.com',
  'datadoghq.com',
])

export type EnumDatadogSite = v.InferOutput<typeof EnumDatadogSiteSchema>

export const SksNodepoolTaintSchema = v.pipe(
  v.object({
    value: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Nodepool taint value'),
    ),
    effect: v.pipe(
      v.picklist(['NoExecute', 'NoSchedule', 'PreferNoSchedule']),
      v.description('Nodepool taint effect'),
    ),
  }),
  v.description('Nodepool taint'),
)

export type SksNodepoolTaint = v.InferOutput<typeof SksNodepoolTaintSchema>

export const DeployTargetSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Deploy Target ID'),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Deploy Target name'),
      ),
    ),
    type: v.optional(
      v.pipe(v.picklist(['edge', 'dedicated']), v.description('Deploy Target type')),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Deploy Target description')),
    ),
  }),
  v.description('Deploy target'),
)

export type DeployTarget = v.InferOutput<typeof DeployTargetSchema>

export const RevisionStampSchema = v.object({
  at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The timestamp recording exactly when this specific revision iteration occurred.',
    ),
  ),
  seq: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description(
      'Monotonically increasing sequencing value utilized for optimistic concurrency control locks.',
    ),
  ),
})

export type RevisionStamp = v.InferOutput<typeof RevisionStampSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      'application-consistent-snapshot-enabled': v.pipe(
        v.boolean(),
        v.description(
          'Template with Qemu Guest Agent installed for application consistent snapshot',
        ),
      ),
      maintainer: v.pipe(
        v.string(),
        v.description('Template maintainer'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Template description'),
      ),
      'ssh-key-enabled': v.pipe(v.boolean(), v.description('Enable SSH key-based login')),
      family: v.pipe(v.string(), v.description('Template family'), v.metadata({ readOnly: true })),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template name'),
      ),
      'default-user': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template default user'),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Template size'),
      ),
      'password-enabled': v.pipe(v.boolean(), v.description('Enable password-based login')),
      build: v.pipe(v.string(), v.description('Template build'), v.metadata({ readOnly: true })),
      checksum: v.pipe(v.string(), v.description('Template MD5 checksum')),
      'boot-mode': v.pipe(
        v.picklist(['legacy', 'uefi']),
        v.description('Boot mode (default: legacy)'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Template ID'),
        v.metadata({ readOnly: true }),
      ),
      zones: v.pipe(v.array(ZoneNameSchema), v.description('Zones availability')),
      url: v.pipe(v.string(), v.description('Template source URL')),
      version: v.pipe(
        v.string(),
        v.description('Template version'),
        v.metadata({ readOnly: true }),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Template creation date'),
        v.metadata({ readOnly: true }),
      ),
      visibility: v.pipe(
        v.picklist(['private', 'public']),
        v.description('Template visibility'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Instance template'),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const SshKeySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('SSH key name'),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description('SSH key fingerprint'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('SSH key'),
)

export type SshKey = v.InferOutput<typeof SshKeySchema>

export const SnapshotRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Snapshot ID'),
      ),
    }),
  ),
  v.description('Snapshot reference'),
)

export type SnapshotRef = v.InferOutput<typeof SnapshotRefSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      'application-consistent-snapshot-enabled': v.pipe(
        v.boolean(),
        v.description('Indicates if the instance will take application-consistent snapshots'),
      ),
      'anti-affinity-groups': v.pipe(
        v.array(AntiAffinityGroupRefSchema),
        v.description('Instance Anti-affinity Groups'),
      ),
      'public-ip-assignment': v.pipe(
        PublicIpAssignmentSchema,
        v.description('Instance public IP assignment'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      'security-groups': v.pipe(
        v.array(SecurityGroupRefSchema),
        v.description('Instance Security Groups'),
      ),
      'elastic-ips': v.pipe(v.array(ElasticIpRefSchema), v.description('Instance Elastic IPs')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Instance name'),
      ),
      'instance-type': v.pipe(InstanceTypeSchema, v.description('Instance Type')),
      'private-networks': v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Private Network ID'),
                ),
                'mac-address': v.pipe(v.string(), v.description('Private Network MAC address')),
              }),
            ),
            v.description('Private Network'),
          ),
        ),
        v.description('Instance Private Networks'),
      ),
      template: v.pipe(TemplateSchema, v.description('Instance Template')),
      state: v.pipe(
        InstanceStateSchema,
        v.description('Instance state'),
        v.metadata({ readOnly: true }),
      ),
      'secureboot-enabled': v.pipe(
        v.boolean(),
        v.description('Indicates if the instance has secure boot enabled'),
      ),
      'ssh-key': v.pipe(SshKeySchema, v.description('Instance SSH Key')),
      'user-data': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Instance Cloud-init user-data (base64 encoded)'),
      ),
      'mac-address': v.pipe(
        v.string(),
        v.description('Instance MAC address'),
        v.metadata({ readOnly: true }),
      ),
      manager: v.pipe(
        ManagerSchema,
        v.description('Instance manager'),
        v.metadata({ readOnly: true }),
      ),
      'tpm-enabled': v.pipe(
        v.boolean(),
        v.description('Indicates if the instance has tpm enabled'),
      ),
      'deploy-target': v.pipe(DeployTargetRefSchema, v.description('Instance Deploy Target')),
      'ipv6-address': v.pipe(
        v.string(),
        v.description('Instance IPv6 address'),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Instance ID'),
        v.metadata({ readOnly: true }),
      ),
      snapshots: v.pipe(v.array(SnapshotRefSchema), v.description('Instance Snapshots')),
      'disk-size': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(10n),
          v.maxValue(51200n),
        ),
        v.description('Instance disk size in GiB'),
      ),
      'disk-encrypted': v.pipe(
        v.boolean(),
        v.description('Indicates if the root volume of the instance is encrypted'),
        v.metadata({ readOnly: true }),
      ),
      'ssh-keys': v.pipe(v.array(SshKeySchema), v.description('Instance SSH Keys')),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Instance creation date'),
        v.metadata({ readOnly: true }),
      ),
      'public-ip': v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Instance public IPv4 address'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Instance'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const SnapshotSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Snapshot ID'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Snapshot name'),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Snapshot creation date'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'snapshotting',
          'deleted',
          'exporting',
          'ready',
          'deleting',
          'error',
          'exported',
        ]),
        v.description('Snapshot state'),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(10n),
          v.maxValue(51200n),
        ),
        v.description('Snapshot size in GiB'),
        v.metadata({ readOnly: true }),
      ),
      export: v.pipe(
        v.partial(
          v.object({
            'presigned-url': v.pipe(
              v.string(),
              v.description('Exported snapshot disk file pre-signed URL'),
            ),
            md5sum: v.pipe(v.string(), v.description('Exported snapshot disk file MD5 checksum')),
          }),
        ),
        v.description('Exported snapshot information'),
      ),
      instance: v.pipe(InstanceSchema, v.description('Compute Instance snapshotted')),
      'application-consistent': v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the snapshot was taken using an application-consistent method',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Snapshot'),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const DbaasClickhouseGrantedRoleSchema = v.object({
  name: v.pipe(v.string(), v.description('Granted role name')),
  uuid: v.optional(v.string()),
  'is-default': v.optional(v.boolean()),
  'with-admin-option': v.optional(v.boolean()),
})

export type DbaasClickhouseGrantedRole = v.InferOutput<typeof DbaasClickhouseGrantedRoleSchema>

export const DbaasClickhouseRoleSchema = v.object({
  name: v.pipe(DbaasUserUsernameSchema, v.description('Role name')),
  uuid: v.optional(v.string()),
  privileges: v.optional(v.array(DbaasClickhouseRolePrivilegeSchema)),
  'granted-roles': v.optional(v.array(DbaasClickhouseGrantedRoleSchema)),
})

export type DbaasClickhouseRole = v.InferOutput<typeof DbaasClickhouseRoleSchema>

export const DbaasClickhouseRolesSchema = v.partial(
  v.object({ roles: v.array(DbaasClickhouseRoleSchema) }),
)

export type DbaasClickhouseRoles = v.InferOutput<typeof DbaasClickhouseRolesSchema>

export const ListVpcEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('VPC ID'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('VPC name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description('VPC description'),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('VPC creation date'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
    }),
  ),
  v.description('VPC'),
)

export type ListVpcEntry = v.InferOutput<typeof ListVpcEntrySchema>

export const DbaasEndpointRsyslogSecretsSchema = v.partial(
  v.object({
    ca: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(16384)),
      v.description('PEM encoded CA certificate'),
    ),
    cert: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(16384)),
      v.description('PEM encoded client certificate'),
    ),
    key: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(16384)),
      v.description('PEM encoded client key'),
    ),
  }),
)

export type DbaasEndpointRsyslogSecrets = v.InferOutput<typeof DbaasEndpointRsyslogSecretsSchema>

export const DbaasUserKafkaSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('Kafka username')),
      password: v.pipe(v.string(), v.description('Kafka password')),
      'access-cert': v.pipe(v.string(), v.description('Kafka certificate')),
      'access-cert-expiry': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'access-key': v.pipe(v.string(), v.description('Kafka access key')),
    }),
  ),
  v.description('Kafka User secrets'),
)

export type DbaasUserKafkaSecrets = v.InferOutput<typeof DbaasUserKafkaSecretsSchema>

export const DbaasEndpointPrometheusSecretsSchema = v.partial(
  v.object({
    'basic-auth-password': v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
      v.description('Prometheus basic authentication password'),
    ),
  }),
)

export type DbaasEndpointPrometheusSecrets = v.InferOutput<
  typeof DbaasEndpointPrometheusSecretsSchema
>

export const IamApiKeySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('IAM API Key name')),
      key: v.pipe(v.string(), v.description('IAM API Key')),
      'role-id': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('IAM API Key Role ID'),
      ),
    }),
  ),
  v.description('IAM API Key'),
)

export type IamApiKey = v.InferOutput<typeof IamApiKeySchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      'iam-user': v.pipe(UserSchema, v.description('Details about the IAM User')),
      'request-id': v.pipe(v.string(), v.description('Operation unique identifier')),
      'iam-role': v.pipe(IamRoleSchema, v.description('Details about the IAM Role')),
      zone: v.pipe(v.string(), v.description('Operation targeted zone')),
      'get-params': v.pipe(v.object({}), v.description('Query string parameters (free form map)')),
      'body-params': v.pipe(v.object({}), v.description('Body parameters (free form map)')),
      status: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Operation HTTP status'),
      ),
      'source-ip': v.pipe(v.string(), v.description('Client IP address')),
      'iam-api-key': v.pipe(IamApiKeySchema, v.description('Details about the IAM API Key')),
      uri: v.pipe(v.string(), v.description('Operation request URI')),
      'elapsed-ms': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Operation processing time'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time at which the event happened, millisecond resolution'),
      ),
      'path-params': v.pipe(v.object({}), v.description('URI path parameters (free form map)')),
      handler: v.pipe(v.string(), v.description('Operation handler name')),
      message: v.pipe(v.string(), v.description('Operation message')),
    }),
  ),
  v.description('A notable Mutation Event which happened on the infrastructure'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ImpactBreakdownSchema = v.object({
  impact: v.record(v.string(), ImpactValueWithUnitSchema),
  zones: v.record(v.string(), ZoneImpactSchema),
})

export type ImpactBreakdown = v.InferOutput<typeof ImpactBreakdownSchema>

export const DbaasKafkaSchemaRegistryAclEntrySchema = v.object({
  id: v.optional(v.pipe(DbaasKafkaAclIdSchema, v.description('Kafka ACL ID'))),
  username: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description('Kafka username or username pattern'),
  ),
  resource: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
    v.description('Kafka Schema Registry name or pattern'),
  ),
  permission: v.pipe(
    v.picklist(['schema_registry_read', 'schema_registry_write']),
    v.description('Kafka Schema Registry permission'),
  ),
})

export type DbaasKafkaSchemaRegistryAclEntry = v.InferOutput<
  typeof DbaasKafkaSchemaRegistryAclEntrySchema
>

export const EnumMysqlAuthenticationPluginSchema = v.picklist([
  'caching_sha2_password',
  'mysql_native_password',
])

export type EnumMysqlAuthenticationPlugin = v.InferOutput<
  typeof EnumMysqlAuthenticationPluginSchema
>

export const GenerateDataKeyResponseSchema = v.object({
  plaintext: v.pipe(
    v.string(),
    v.description(
      'The Base64-encoded raw symmetric data key payload. Expose only securely during active application setups.',
    ),
  ),
  ciphertext: v.pipe(
    v.string(),
    v.description(
      'The identical symmetric data key, returned safely wrapped/encrypted using the designated root parent KMS key.',
    ),
  ),
})

export type GenerateDataKeyResponse = v.InferOutput<typeof GenerateDataKeyResponseSchema>

export const AccessKeyOperationSchema = v.pipe(
  v.partial(
    v.object({
      operation: v.pipe(v.string(), v.description('Name of the operation')),
      tags: v.pipe(v.array(v.string()), v.description('Tags associated with the operation')),
    }),
  ),
  v.description('Access key operation'),
)

export type AccessKeyOperation = v.InferOutput<typeof AccessKeyOperationSchema>

export const RevealAiApiKeyResponseSchema = v.pipe(
  v.object({ value: v.pipe(v.string(), v.description('Plaintext AI API key value')) }),
  v.description('Reveal AI API key response'),
)

export type RevealAiApiKeyResponse = v.InferOutput<typeof RevealAiApiKeyResponseSchema>

export const AccessKeySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('IAM Access Key name')),
      key: v.pipe(v.string(), v.description('IAM Access Key')),
      secret: v.pipe(
        v.string(),
        v.description('IAM Access Key Secret'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['restricted', 'unrestricted']),
        v.description('IAM Access Key type'),
        v.metadata({ readOnly: true }),
      ),
      version: v.pipe(v.picklist(['v2', 'v1']), v.description('IAM Access Key version')),
      tags: v.pipe(v.array(v.string()), v.description('IAM Access Key tags')),
      operations: v.pipe(v.array(v.string()), v.description('IAM Access Key operations')),
      resources: v.pipe(
        v.array(AccessKeyResourceSchema),
        v.description('IAM Access Key Resources'),
      ),
    }),
  ),
  v.description('IAM Access Key'),
)

export type AccessKey = v.InferOutput<typeof AccessKeySchema>

export const DbaasClickhouseUserRoleSchema = v.partial(
  v.object({
    default: v.boolean(),
    name: v.string(),
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'with-admin-option': v.boolean(),
  }),
)

export type DbaasClickhouseUserRole = v.InferOutput<typeof DbaasClickhouseUserRoleSchema>

export const ListAiApiKeysResponseSchema = v.pipe(
  v.object({ 'ai-api-keys': v.array(ListAiApiKeysResponseEntrySchema) }),
  v.description('List of AI API keys'),
  v.metadata({
    examples: [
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
  }),
)

export type ListAiApiKeysResponse = v.InferOutput<typeof ListAiApiKeysResponseSchema>

export const DbaasClickhouseUserAclConfigSchema = v.object({
  username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
  uuid: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  roles: v.optional(v.array(DbaasClickhouseUserRoleSchema)),
  privileges: v.optional(v.array(DbaasClickhouseUserPrivilegeSchema)),
})

export type DbaasClickhouseUserAclConfig = v.InferOutput<typeof DbaasClickhouseUserAclConfigSchema>

export const InstanceTypeEntrySchema = v.pipe(
  v.object({
    family: v.pipe(v.string(), v.description('GPU family name')),
    authorized: v.pipe(
      v.boolean(),
      v.description('Whether this instance type is authorized based on server availability'),
    ),
  }),
  v.description('Instance type with authorization status'),
)

export type InstanceTypeEntry = v.InferOutput<typeof InstanceTypeEntrySchema>

export const ListAiInstanceTypesResponseSchema = v.pipe(
  v.object({ 'instance-types': v.array(InstanceTypeEntrySchema) }),
  v.description('List of available instance types with authorization status'),
)

export type ListAiInstanceTypesResponse = v.InferOutput<typeof ListAiInstanceTypesResponseSchema>

export const DbaasEndpointOpensearchSecretsSchema = v.partial(
  v.object({
    ca: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(16384)),
      v.description('PEM encoded CA certificate'),
    ),
  }),
)

export type DbaasEndpointOpensearchSecrets = v.InferOutput<
  typeof DbaasEndpointOpensearchSecretsSchema
>

export const ErrorResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description(
        'An absolute or relative URI reference pointing to human-readable documentation concerning the specific problem type encountered.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'A brief summary defining the class of failure, optimal for quick user interface groupings.',
      ),
    ),
    status: v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
    detail: v.pipe(
      v.string(),
      v.description(
        'A highly contextual, readable explanation breaking down explicitly what triggered this error scenario.',
      ),
    ),
  }),
  v.description('RFC 9457 Problem Details error response'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const JsonSchemaPglookoutSchema = v.pipe(
  v.object({
    max_failover_replication_time_lag: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(9223372036854776000)),
        60,
      ),
      v.description(
        'Number of seconds of master unavailability before triggering database failover to standby',
      ),
    ),
  }),
  v.description('System-wide settings for pglookout.'),
)

export type JsonSchemaPglookout = v.InferOutput<typeof JsonSchemaPglookoutSchema>

export const DbaasEndpointOpensearchInputUpdateSchema = v.partial(
  v.object({
    settings: v.partial(
      v.object({
        ca: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded CA certificate'),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
          v.description('OpenSearch connection URL'),
        ),
        'index-prefix': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description('OpenSearch index prefix'),
        ),
        'index-days-max': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(10000n),
          ),
          v.description('Maximum number of days of logs to keep'),
        ),
        timeout: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(120n),
          ),
          v.description('OpenSearch request timeout limit'),
        ),
      }),
    ),
  }),
)

export type DbaasEndpointOpensearchInputUpdate = v.InferOutput<
  typeof DbaasEndpointOpensearchInputUpdateSchema
>

export const SuccessResponseSchema = v.object({
  status: v.optional(v.picklist(['success', 'target-registered', 'already-applied']), 'success'),
})

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const OrgConsumptionQuotaResponseSchema = v.pipe(
  v.partial(
    v.object({
      'quota-uom-per-minute': v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
        ),
      ),
    }),
  ),
  v.description('Per-org Unit Of Measurement (UOM) consumption quota response'),
)

export type OrgConsumptionQuotaResponse = v.InferOutput<typeof OrgConsumptionQuotaResponseSchema>

export const SksAuditUpdateSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(SksAuditEndpointSchema, v.description('Target Webserver URL')),
      'bearer-token': v.pipe(SksAuditBearerTokenSchema, v.description('Bearer token')),
      'initial-backoff': v.pipe(
        SksAuditInitialBackoffSchema,
        v.description("Initial backoff (default '10s')"),
      ),
      enabled: v.pipe(v.boolean(), v.description('Enable or Disable Kubernetes Audit')),
    }),
  ),
  v.description('Kubernetes Audit parameters'),
)

export type SksAuditUpdate = v.InferOutput<typeof SksAuditUpdateSchema>

export const UpdateDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      'inference-engine-version': InferenceEngineVersionSchema,
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Deployment name')),
      'inference-engine-parameters': v.pipe(
        v.array(v.string()),
        v.description('Optional extra inference engine server CLI args'),
      ),
    }),
  ),
  v.description('Update AI deployment'),
)

export type UpdateDeploymentRequest = v.InferOutput<typeof UpdateDeploymentRequestSchema>

export const DbaasKafkaAclsSchema = v.partial(
  v.object({
    'topic-acl': v.array(DbaasKafkaTopicAclEntrySchema),
    'schema-registry-acl': v.array(DbaasKafkaSchemaRegistryAclEntrySchema),
  }),
)

export type DbaasKafkaAcls = v.InferOutput<typeof DbaasKafkaAclsSchema>

export const RateLimitedSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.description('The error message')),
      retry_after: v.pipe(
        v.number(),
        v.description('The time in seconds to wait before the next request'),
      ),
    }),
  ),
  v.description('Rate Limit'),
)

export type RateLimited = v.InferOutput<typeof RateLimitedSchema>

export const DbaasDatabaseNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))

export type DbaasDatabaseName = v.InferOutput<typeof DbaasDatabaseNameSchema>

export const EnumPgPoolModeSchema = v.picklist(['transaction', 'statement', 'session'])

export type EnumPgPoolMode = v.InferOutput<typeof EnumPgPoolModeSchema>

export const DbaasPgPoolUsernameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type DbaasPgPoolUsername = v.InferOutput<typeof DbaasPgPoolUsernameSchema>

export const JsonSchemaTimescaledbSchema = v.pipe(
  v.object({
    max_background_workers: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4096)), 16),
      v.description(
        'The number of background workers for timescaledb operations. You should configure this setting to the sum of your number of databases and the total number of concurrent background workers you want running at any given point in time. Changing this parameter causes a service restart.',
      ),
      v.metadata({ examples: [8] }),
    ),
  }),
  v.description('System-wide settings for the timescaledb extension'),
)

export type JsonSchemaTimescaledb = v.InferOutput<typeof JsonSchemaTimescaledbSchema>

export const EnumPgSynchronousReplicationSchema = v.picklist(['quorum', 'off'])

export type EnumPgSynchronousReplication = v.InferOutput<typeof EnumPgSynchronousReplicationSchema>

export const DbaasServicePgSchema = v.object({
  'pgbouncer-settings': v.optional(
    v.pipe(JsonSchemaPgbouncerSchema, v.description('PGBouncer connection pooling settings')),
  ),
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(
        v.object({
          uri: v.array(v.string()),
          params: v.array(v.record(v.string(), v.string())),
          standby: v.array(v.string()),
          syncing: v.array(v.string()),
        }),
      ),
      v.description('PG connection information properties'),
    ),
  ),
  'backup-schedule': v.optional(
    v.pipe(
      v.partial(
        v.object({
          'backup-hour': v.pipe(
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
              v.maxValue(23n),
            ),
            v.description(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
          'backup-minute': v.pipe(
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
              v.maxValue(59n),
            ),
            v.description(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
        }),
      ),
      v.description('Backup schedule'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  'connection-pools': v.optional(
    v.pipe(
      v.array(
        v.object({
          'connection-uri': v.pipe(v.string(), v.description('Connection URI for the DB pool')),
          database: v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
          mode: v.pipe(EnumPgPoolModeSchema, v.description('PGBouncer pool mode')),
          name: v.pipe(DbaasPgPoolNameSchema, v.description('Connection pool name')),
          size: v.pipe(
            DbaasPgPoolSizeSchema,
            v.description("Size of PGBouncer's PostgreSQL side connection pool"),
          ),
          username: v.pipe(DbaasPgPoolUsernameSchema, v.description('Pool username')),
        }),
      ),
      v.description('PostgreSQL PGBouncer connection pools'),
    ),
  ),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'timescaledb-settings': v.optional(
    v.pipe(
      JsonSchemaTimescaledbSchema,
      v.description('TimescaleDB extension configuration values'),
    ),
  ),
  databases: v.optional(
    v.pipe(v.array(DbaasDatabaseNameSchema), v.description('List of PostgreSQL databases')),
  ),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Allowed CIDR address blocks for incoming connections'),
    ),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  'pgaudit-settings': v.optional(
    v.pipe(JsonSchemaPgauditSchema, v.description('PGAudit settings')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  'synchronous-replication': v.optional(
    v.pipe(
      EnumPgSynchronousReplicationSchema,
      v.description(
        'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
      ),
    ),
  ),
  'pglookout-settings': v.optional(
    v.pipe(JsonSchemaPglookoutSchema, v.description('PGLookout settings')),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  version: v.optional(v.pipe(v.string(), v.description('PostgreSQL version'))),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  'work-mem': v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1024n),
      ),
      v.description(
        'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
      ),
    ),
  ),
  'shared-buffers-percentage': v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(20n),
        v.maxValue(60n),
      ),
      v.description(
        'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
      ),
    ),
  ),
  'pg-settings': v.optional(
    v.pipe(JsonSchemaPgSchema, v.description('PostgreSQL-specific settings')),
  ),
  'max-connections': v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.gtValue(0n),
      ),
      v.description('Maximum number of connections allowed to an instance'),
    ),
  ),
  users: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.object({
            type: v.pipe(v.string(), v.description('Account type')),
            username: v.pipe(v.string(), v.description('Account username')),
            password: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Account password. A missing field indicates a user overridden password.',
                ),
              ),
            ),
            'allow-replication': v.optional(v.boolean()),
          }),
          v.description('List of service users'),
        ),
      ),
      v.description('List of service users'),
    ),
  ),
})

export type DbaasServicePg = v.InferOutput<typeof DbaasServicePgSchema>

export const EncryptRequestSchema = v.object({
  'encryption-context': v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
      ),
    ),
  ),
  plaintext: v.pipe(
    v.string(),
    v.description('The Base64-encoded plaintext data you wish to encrypt.'),
  ),
})

export type EncryptRequest = v.InferOutput<typeof EncryptRequestSchema>

export const EnvImpactReportSchema = v.partial(
  v.object({
    metadata: v.pipe(v.array(EnvMetadataEntrySchema), v.description('Metadata')),
    products: v.pipe(v.array(EnvProductSchema), v.description('Products')),
  }),
)

export type EnvImpactReport = v.InferOutput<typeof EnvImpactReportSchema>

export const SksOidcSchema = v.pipe(
  v.object({
    'client-id': v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('OpenID client ID'),
    ),
    'issuer-url': v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('OpenID provider URL'),
    ),
    'username-claim': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('JWT claim to use as the user name'),
      ),
    ),
    'username-prefix': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Prefix prepended to username claims'),
      ),
    ),
    'groups-claim': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description("JWT claim to use as the user's group"),
      ),
    ),
    'groups-prefix': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Prefix prepended to group claims'),
      ),
    ),
    'required-claim': v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('A key value map that describes a required claim in the ID Token'),
      ),
    ),
  }),
  v.description('SKS Cluster OpenID config map'),
)

export type SksOidc = v.InferOutput<typeof SksOidcSchema>

export const DbaasTaskSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'create-time': v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    result: v.string(),
    'result-codes': v.array(v.partial(v.object({ code: v.string(), dbname: v.string() }))),
    success: v.boolean(),
    'task-type': v.string(),
  }),
)

export type DbaasTask = v.InferOutput<typeof DbaasTaskSchema>

export const DbaasEndpointRsyslogOptionalFieldsSchema = v.partial(
  v.object({
    server: v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
      v.description('Rsyslog server IP address or hostname'),
    ),
    port: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(65535n),
      ),
      v.description('Rsyslog server port'),
    ),
    tls: v.pipe(v.boolean(), v.description('Require TLS')),
    format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
    logline: v.pipe(
      v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
      v.description('Custom syslog message format'),
    ),
    sd: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('Structured data block for log message'),
    ),
    'max-message-size': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(2048n),
        v.maxValue(2147483647n),
      ),
      v.description('Rsyslog max message size'),
    ),
  }),
)

export type DbaasEndpointRsyslogOptionalFields = v.InferOutput<
  typeof DbaasEndpointRsyslogOptionalFieldsSchema
>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Operation ID'),
        v.metadata({ readOnly: true }),
      ),
      reason: v.pipe(
        v.picklist([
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
        ]),
        v.description('Operation failure reason'),
        v.metadata({ readOnly: true }),
      ),
      reference: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Reference ID'),
            ),
            link: v.pipe(
              v.string(),
              v.description('Link to the referenced resource'),
              v.metadata({ readOnly: true }),
            ),
            command: v.pipe(v.string(), v.description('Command name')),
          }),
        ),
        v.description('Related resource reference'),
        v.metadata({ readOnly: true }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Operation message'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['failure', 'pending', 'success', 'timeout']),
        v.description('Operation status'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Operation'),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const IamApiKeyCreatedSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('IAM API Key name')),
      key: v.pipe(v.string(), v.description('IAM API Key')),
      secret: v.pipe(
        v.string(),
        v.description('IAM API Key Secret'),
        v.metadata({ readOnly: true }),
      ),
      'role-id': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('IAM API Key Role ID'),
      ),
    }),
  ),
  v.description('IAM API Key'),
)

export type IamApiKeyCreated = v.InferOutput<typeof IamApiKeyCreatedSchema>

export const GetDeploymentResponseSchema = v.pipe(
  v.object({
    'gpu-count': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Number of GPUs'),
      ),
    ),
    'updated-at': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Update time'),
        v.metadata({ readOnly: true }),
      ),
    ),
    'deployment-url': v.pipe(v.string(), v.description('Deployment inference endpoint URL')),
    'service-level': v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Service level')),
    ),
    'inference-engine-version': v.optional(InferenceEngineVersionSchema),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Deployment name')),
    state: v.pipe(
      v.picklist(['ready', 'creating', 'preparing', 'error', 'deploying', 'scaling', 'updating']),
      v.description('Deployment state'),
    ),
    'gpu-type': v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('GPU type family')),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Deployment ID'),
        v.metadata({ readOnly: true }),
      ),
    ),
    replicas: v.optional(
      v.pipe(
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
        v.description('Number of replicas (>=0)'),
      ),
    ),
    'state-details': v.optional(v.pipe(v.string(), v.description('Deployment state details'))),
    'created-at': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation time'),
        v.metadata({ readOnly: true }),
      ),
    ),
    visibility: v.pipe(
      v.picklist(['public', 'private']),
      v.description(
        "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
      ),
    ),
    'inference-engine-parameters': v.optional(
      v.pipe(v.array(v.string()), v.description('Optional extra inference engine server CLI args')),
    ),
    model: ModelRefSchema,
  }),
  v.description('AI deployment'),
)

export type GetDeploymentResponse = v.InferOutput<typeof GetDeploymentResponseSchema>

export const ListRouteEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Route ID'),
      ),
      kind: v.pipe(v.picklist(['Subnet', 'Vpc']), v.description('Route kind')),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4096)),
        v.description('Route description'),
      ),
      destination: v.pipe(v.string(), v.description('Route destination CIDR')),
      target: v.pipe(v.string(), v.description('Route target')),
    }),
  ),
  v.description('Route'),
)

export type ListRouteEntry = v.InferOutput<typeof ListRouteEntrySchema>

export const LiveBalanceSchema = v.pipe(
  v.partial(
    v.object({
      balance: v.pipe(
        v.number(),
        v.description('Organization live balance'),
        v.metadata({ readOnly: true }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Organization currency'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Live balance'),
)

export type LiveBalance = v.InferOutput<typeof LiveBalanceSchema>

export const ReplicaStateSchema = v.object({
  zone: v.pipe(
    v.string(),
    v.description('The destination target zone tracking this specific replica instance.'),
  ),
  'last-applied-watermark': v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The latest logical sequence number or state watermark successfully synced to this regional replica.',
    ),
  ),
  'last-failure': v.optional(ReplicaFailureSchema),
})

export type ReplicaState = v.InferOutput<typeof ReplicaStateSchema>

export const ReverseDnsRecordSchema = v.partial(v.object({ 'domain-name': DomainNameSchema }))

export type ReverseDnsRecord = v.InferOutput<typeof ReverseDnsRecordSchema>

export const EnumMigrationStatusSchema = v.picklist(['running', 'syncing', 'failed', 'done'])

export type EnumMigrationStatus = v.InferOutput<typeof EnumMigrationStatusSchema>

export const DbaasMigrationStatusSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('Error message in case that migration has failed')),
    method: v.pipe(
      v.string(),
      v.description('Migration method. Empty in case of multiple methods or error'),
    ),
    status: v.pipe(v.string(), v.description('Migration status')),
    details: v.pipe(
      v.array(
        v.partial(
          v.object({
            dbname: v.pipe(v.string(), v.description('Migrated db name')),
            error: v.pipe(
              v.string(),
              v.description('Error message in case that migration has failed'),
            ),
            method: v.pipe(v.string(), v.description('Migration method')),
            status: v.pipe(EnumMigrationStatusSchema, v.description('Migration status')),
          }),
        ),
      ),
      v.description('Migration status per database'),
    ),
  }),
)

export type DbaasMigrationStatus = v.InferOutput<typeof DbaasMigrationStatusSchema>

export const ReEncryptResponseSchema = v.object({
  ciphertext: v.pipe(
    v.string(),
    v.description(
      'The new Base64-encoded ciphertext block safely wrapped by the chosen destination key parameters.',
    ),
  ),
})

export type ReEncryptResponse = v.InferOutput<typeof ReEncryptResponseSchema>

export const DecryptRequestSchema = v.object({
  'encryption-context': v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
      ),
    ),
  ),
  ciphertext: v.pipe(
    v.string(),
    v.description('The Base64-encoded ciphertext payload to be decrypted.'),
  ),
})

export type DecryptRequest = v.InferOutput<typeof DecryptRequestSchema>

export const UpdateAiApiKeyRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/),
            v.minCodePoints(1),
            v.maxCodePoints(50),
          ),
          v.description('Human-readable name for the AI API key'),
        ),
        scope: v.pipe(
          v.string(),
          v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('Request to update an AI API key (at least one property required)'),
)

export type UpdateAiApiKeyRequest = v.InferOutput<typeof UpdateAiApiKeyRequestSchema>

export const DbaasServiceThanosSchema = v.object({
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(
        v.object({
          'query-frontend-uri': v.string(),
          'query-uri': v.string(),
          'receiver-remote-write-uri': v.string(),
          'ruler-uri': v.string(),
        }),
      ),
      v.description('Thanos connection information properties'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Allowed CIDR address blocks for incoming connections'),
    ),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
              ),
            ),
          ),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  'thanos-settings': v.optional(
    v.pipe(JsonSchemaThanosSchema, v.description('Thanos specific settings')),
  ),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  users: v.optional(
    v.pipe(
      v.array(
        v.partial(v.object({ type: v.string(), username: v.string(), password: v.string() })),
      ),
      v.description('List of service users'),
    ),
  ),
})

export type DbaasServiceThanos = v.InferOutput<typeof DbaasServiceThanosSchema>

export const DbaasEndpointElasticsearchSchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
    v.description('Elasticsearch connection URL'),
  ),
  'index-prefix': v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(1000),
    ),
    v.description('Elasticsearch index prefix'),
  ),
  'index-days-max': v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(10000n),
      ),
      v.description('Maximum number of days of logs to keep'),
    ),
  ),
  timeout: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(10n),
        v.maxValue(120n),
      ),
      v.description('Elasticsearch request timeout limit'),
    ),
  ),
})

export type DbaasEndpointElasticsearch = v.InferOutput<typeof DbaasEndpointElasticsearchSchema>

export const DbaasClickhouseUserRoleInputSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Role UUID'),
  ),
})

export type DbaasClickhouseUserRoleInput = v.InferOutput<typeof DbaasClickhouseUserRoleInputSchema>

export const DecryptResponseSchema = v.object({
  plaintext: v.pipe(
    v.string(),
    v.description('The recovered Base64-encoded original plaintext payload.'),
  ),
})

export type DecryptResponse = v.InferOutput<typeof DecryptResponseSchema>

export const ScheduleKmsKeyDeletionRequestSchema = v.object({
  'delay-days': v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(7), v.maxValue(30)), 30),
    v.description('Number of days to wait until deletion is final.'),
  ),
})

export type ScheduleKmsKeyDeletionRequest = v.InferOutput<
  typeof ScheduleKmsKeyDeletionRequestSchema
>

export const DbaasDatadogTagSchema = v.object({
  comment: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(1024)), v.description('Optional tag explanation')),
  ),
  tag: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    v.description('Tag value'),
  ),
})

export type DbaasDatadogTag = v.InferOutput<typeof DbaasDatadogTagSchema>

export const DbaasExternalEndpointDatadogOutputSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('External integration endpoint name')),
    type: v.pipe(
      EnumExternalEndpointTypesSchema,
      v.description('External integration endpoint type'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External integration endpoint id'),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          site: v.pipe(
            EnumDatadogSiteSchema,
            v.description('Datadog intake site. Defaults to datadoghq.com'),
          ),
          'datadog-tags': v.pipe(
            v.array(DbaasDatadogTagSchema),
            v.description('Custom tags provided by user'),
          ),
          'disable-consumer-stats': v.pipe(
            v.boolean(),
            v.description(
              'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
            ),
          ),
          'kafka-consumer-check-instances': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
            v.description(
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            ),
          ),
          'kafka-consumer-stats-timeout': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(2n),
              v.maxValue(300n),
            ),
            v.description(
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            ),
          ),
          'max-partition-contexts': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(200n),
              v.maxValue(200000n),
            ),
            v.description(
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            ),
          ),
        }),
      ),
      v.description('External integration DataDog configuration'),
    ),
  }),
)

export type DbaasExternalEndpointDatadogOutput = v.InferOutput<
  typeof DbaasExternalEndpointDatadogOutputSchema
>

export const EmptySchema = v.pipe(v.object({}), v.description('An empty map response'))

export type Empty = v.InferOutput<typeof EmptySchema>

export const ListModelsResponseEntrySchema = v.pipe(
  v.object({
    'updated-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update time'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Model name')),
    state: v.pipe(
      v.picklist(['ready', 'creating', 'downloading', 'error', 'created']),
      v.description('Model state'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Model ID'),
      v.metadata({ readOnly: true }),
    ),
    'model-size': v.pipe(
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
      v.description('Model size in bytes'),
    ),
    'created-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation time'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('AI model'),
)

export type ListModelsResponseEntry = v.InferOutput<typeof ListModelsResponseEntrySchema>

export const ListModelsResponseSchema = v.pipe(
  v.object({ models: v.array(ListModelsResponseEntrySchema) }),
  v.description('AI model list'),
)

export type ListModelsResponse = v.InferOutput<typeof ListModelsResponseSchema>

export const InstancePoolRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Instance Pool ID'),
      ),
    }),
  ),
  v.description('Target Instance Pool'),
)

export type InstancePoolRef = v.InferOutput<typeof InstancePoolRefSchema>

export const SosBucketUsageSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('SOS Bucket name')),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('SOS Bucket creation date'),
        v.metadata({ readOnly: true }),
      ),
      'zone-name': v.pipe(
        ZoneNameSchema,
        v.description('SOS Bucket zone'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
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
        v.description('SOS Bucket size in B'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('SOS Bucket usage'),
)

export type SosBucketUsage = v.InferOutput<typeof SosBucketUsageSchema>

export const KubeletImageGcSchema = v.pipe(
  v.partial(
    v.object({
      'high-threshold': v.pipe(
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
      'low-threshold': v.pipe(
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
      'min-age': v.string(),
    }),
  ),
  v.description('Kubelet image GC options'),
)

export type KubeletImageGc = v.InferOutput<typeof KubeletImageGcSchema>

export const DbaasEndpointDatadogInputCreateSchema = v.partial(
  v.object({
    settings: v.object({
      'datadog-api-key': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9]{1,256}$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('Datadog API key'),
      ),
      site: v.pipe(
        EnumDatadogSiteSchema,
        v.description('Datadog intake site. Defaults to datadoghq.com'),
      ),
      'datadog-tags': v.optional(
        v.pipe(v.array(DbaasDatadogTagSchema), v.description('Custom tags provided by user')),
      ),
      'disable-consumer-stats': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          ),
        ),
      ),
      'kafka-consumer-check-instances': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          v.description(
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          ),
        ),
      ),
      'kafka-consumer-stats-timeout': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(2n),
            v.maxValue(300n),
          ),
          v.description(
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          ),
        ),
      ),
      'max-partition-contexts': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(200n),
            v.maxValue(200000n),
          ),
          v.description(
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          ),
        ),
      ),
    }),
  }),
)

export type DbaasEndpointDatadogInputCreate = v.InferOutput<
  typeof DbaasEndpointDatadogInputCreateSchema
>

export const CreateKmsKeyRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'A human-readable display name uniquely identifying the KMS key within the tenant space.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "An optional detailed description providing additional context about the key's intended use case.",
      ),
    ),
  ),
  usage: v.optional(v.literal('encrypt-decrypt'), 'encrypt-decrypt'),
  'multi-zone': v.pipe(
    v.optional(v.boolean(), false),
    v.description('True if this is a multi-zone key.'),
  ),
})

export type CreateKmsKeyRequest = v.InferOutput<typeof CreateKmsKeyRequestSchema>

export const DbaasUserMysqlSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('MySQL username')),
      password: v.pipe(v.string(), v.description('MySQL password')),
    }),
  ),
  v.description('MySQL User secrets'),
)

export type DbaasUserMysqlSecrets = v.InferOutput<typeof DbaasUserMysqlSecretsSchema>

export const ListDeploymentsResponseEntrySchema = v.pipe(
  v.object({
    'gpu-count': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Number of GPUs'),
      ),
    ),
    'updated-at': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Update time'),
        v.metadata({ readOnly: true }),
      ),
    ),
    'deployment-url': v.pipe(v.string(), v.description('Deployment inference endpoint URL')),
    'service-level': v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Service level')),
    ),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Deployment name')),
    state: v.pipe(
      v.picklist(['ready', 'creating', 'preparing', 'error', 'deploying', 'scaling', 'updating']),
      v.description('Deployment state'),
    ),
    'gpu-type': v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('GPU type family')),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Deployment ID'),
        v.metadata({ readOnly: true }),
      ),
    ),
    replicas: v.optional(
      v.pipe(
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
        v.description('Number of replicas (>=0)'),
      ),
    ),
    'created-at': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation time'),
        v.metadata({ readOnly: true }),
      ),
    ),
    visibility: v.pipe(
      v.picklist(['public', 'private']),
      v.description(
        "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
      ),
    ),
    model: ModelRefSchema,
  }),
  v.description('AI deployment'),
)

export type ListDeploymentsResponseEntry = v.InferOutput<typeof ListDeploymentsResponseEntrySchema>

export const DbaasEndpointElasticsearchSecretsSchema = v.partial(
  v.object({
    ca: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(16384)),
      v.description('PEM encoded CA certificate'),
    ),
  }),
)

export type DbaasEndpointElasticsearchSecrets = v.InferOutput<
  typeof DbaasEndpointElasticsearchSecretsSchema
>

export const NetworkingSchema = v.pipe(
  v.partial(
    v.object({
      'cluster-cidr': v.pipe(
        v.string(),
        v.description(
          'CIDR Range for Pods in cluster. This must not overlap with any IP ranges assigned to pods. Max of two, comma-separated, dual-stack CIDRs is allowed.\n              If not specified, defaults to 192.168.0.0/16.',
        ),
      ),
      'service-cluster-ip-range': v.pipe(
        v.string(),
        v.description(
          'CIDR range for service cluster IPs. This must not overlap with any IP ranges assigned to nodes or pods. Max of two, comma-separated, dual-stack CIDRs is allowed. The IPv6 range must be no larger than a /108 (upstream Kubernetes apiserver limit).\n              If not specified, defaults to 10.96.0.0/12.',
        ),
      ),
      'node-cidr-mask-size-ipv4': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description(
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 24',
        ),
      ),
      'node-cidr-mask-size-ipv6': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description(
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 64',
        ),
      ),
    }),
  ),
  v.description('EXPERIMENTAL: Cluster networking configuration.'),
)

export type Networking = v.InferOutput<typeof NetworkingSchema>

export const DbaasUserGrafanaSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('Grafana username')),
      password: v.pipe(v.string(), v.description('Grafana password')),
    }),
  ),
  v.description('Grafana User secrets'),
)

export type DbaasUserGrafanaSecrets = v.InferOutput<typeof DbaasUserGrafanaSecretsSchema>

export const SksClusterLabelsSchema = v.record(v.string(), v.string())

export type SksClusterLabels = v.InferOutput<typeof SksClusterLabelsSchema>

export const SksNodepoolTaintsSchema = v.record(v.string(), SksNodepoolTaintSchema)

export type SksNodepoolTaints = v.InferOutput<typeof SksNodepoolTaintsSchema>

export const SksNodepoolSchema = v.pipe(
  v.partial(
    v.object({
      'anti-affinity-groups': v.pipe(
        v.pipe(
          v.array(AntiAffinityGroupRefSchema),
          v.maxLength(8),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Anti-affinity Groups'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Nodepool description'),
      ),
      'public-ip-assignment': v.pipe(
        v.picklist(['inet4', 'dual']),
        v.description(
          'Nodepool public IP assignment of the Instances:\n\n* IPv4 (`inet4`) addressing only;\n* IPv4 and IPv6 (`dual`) addressing.',
        ),
      ),
      labels: v.pipe(SksNodepoolLabelsSchema, v.description('Nodepool labels')),
      taints: v.pipe(SksNodepoolTaintsSchema, v.description('Nodepool taints')),
      'security-groups': v.pipe(
        v.pipe(
          v.array(SecurityGroupRefSchema),
          v.maxLength(16),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Security Groups'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Nodepool name'),
      ),
      'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Nodepool Instances type')),
      'private-networks': v.pipe(
        v.pipe(
          v.array(PrivateNetworkRefSchema),
          v.maxLength(16),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Private Networks'),
      ),
      template: v.pipe(
        TemplateRefSchema,
        v.description('Nodepool Instance template'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'renewing-token',
          'creating',
          'deleting',
          'running',
          'degraded',
          'scaling',
          'updating',
          'error',
        ]),
        v.description('Nodepool state'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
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
        v.description('Number of instances'),
      ),
      'kubelet-image-gc': v.pipe(KubeletImageGcSchema, v.description('Kubelet image GC options')),
      'instance-pool': v.pipe(
        InstancePoolRefSchema,
        v.description('Instance Pool managed by the Nodepool'),
        v.metadata({ readOnly: true }),
      ),
      'instance-prefix': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        v.description(
          'The instances created by the Nodepool will be prefixed with this value (default: pool)',
        ),
      ),
      'deploy-target': v.pipe(DeployTargetRefSchema, v.description('Instance Pool Deploy Target')),
      addons: v.pipe(
        v.pipe(
          v.array(v.literal('storage-lvm')),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool addons'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Nodepool ID'),
        v.metadata({ readOnly: true }),
      ),
      'disk-size': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(20n),
          v.maxValue(51200n),
        ),
        v.description('Nodepool instances disk size in GiB'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Nodepool version'),
        v.metadata({ readOnly: true }),
      ),
      'nvidia-mig-profiles': v.pipe(NvidiaMigProfilesSchema, v.description('Nvidia MIG Profiles')),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Nodepool creation date'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('SKS Nodepool'),
)

export type SksNodepool = v.InferOutput<typeof SksNodepoolSchema>

export const SksAuditSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(SksAuditEndpointSchema, v.description('Target Webserver URL')),
      enabled: v.pipe(v.boolean(), v.description('Enabled')),
      'initial-backoff': v.pipe(
        SksAuditInitialBackoffSchema,
        v.description("Initial Backoff (default '10s')"),
      ),
    }),
  ),
  v.description('Kubernetes Audit parameters'),
)

export type SksAudit = v.InferOutput<typeof SksAuditSchema>

export const SksClusterSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Cluster description'),
      ),
      labels: v.pipe(SksClusterLabelsSchema, v.description('Cluster labels')),
      cni: v.pipe(v.picklist(['calico', 'cilium']), v.description('Cluster CNI')),
      'auto-upgrade': v.pipe(
        v.boolean(),
        v.description(
          'Enable auto upgrade of the control plane to the latest patch version available',
        ),
      ),
      oidc: v.pipe(v.nullable(SksOidcSchema), v.description('Cluster OpenID configmap')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Cluster name'),
      ),
      'enable-operators-ca': v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether to add operators certificate authority (CA) as part of trusted CAs for the API server.',
        ),
      ),
      'default-security-group-id': v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Cluster default Security Group ID'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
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
        ]),
        v.description('Cluster state'),
        v.metadata({ readOnly: true }),
      ),
      'enable-kube-proxy': v.pipe(
        v.boolean(),
        v.description('Indicates whether to deploy the Kubernetes network proxy.'),
      ),
      nodepools: v.pipe(
        v.pipe(
          v.array(SksNodepoolSchema),
          v.maxLength(16),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Cluster Nodepools'),
        v.metadata({ readOnly: true }),
      ),
      level: v.pipe(v.picklist(['starter', 'pro']), v.description('Cluster level')),
      'feature-gates': v.pipe(
        v.array(v.string()),
        v.description(
          'A list of Kubernetes-only Alpha features to enable for API server component',
        ),
      ),
      addons: v.pipe(
        v.pipe(
          v.array(
            v.picklist([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Cluster addons'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Cluster ID'),
        v.metadata({ readOnly: true }),
      ),
      audit: v.pipe(SksAuditSchema, v.description('Kubernetes Audit')),
      version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Cluster creation date'),
        v.metadata({ readOnly: true }),
      ),
      endpoint: v.pipe(
        v.string(),
        v.description('Cluster endpoint'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('SKS Cluster'),
)

export type SksCluster = v.InferOutput<typeof SksClusterSchema>

export const DbaasValkeyUserSchema = v.object({
  username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
  type: v.optional(v.string()),
  'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
})

export type DbaasValkeyUser = v.InferOutput<typeof DbaasValkeyUserSchema>

export const DbaasValkeyUsersSchema = v.partial(v.object({ users: v.array(DbaasValkeyUserSchema) }))

export type DbaasValkeyUsers = v.InferOutput<typeof DbaasValkeyUsersSchema>

export const BlockStorageVolumeRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Block storage volume ID'),
      ),
    }),
  ),
  v.description('Target block storage volume'),
)

export type BlockStorageVolumeRef = v.InferOutput<typeof BlockStorageVolumeRefSchema>

export const ScaleDeploymentRequestSchema = v.pipe(
  v.object({
    replicas: v.pipe(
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
      v.description('Number of replicas (>=0)'),
    ),
  }),
  v.description('Scale AI deployment'),
)

export type ScaleDeploymentRequest = v.InferOutput<typeof ScaleDeploymentRequestSchema>

export const DbaasIntegrationTypeSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.description('The type of the integration.')),
    'source-description': v.pipe(
      v.string(),
      v.description('The description of the source service types.'),
    ),
    'source-service-types': v.pipe(
      v.array(v.string()),
      v.description('A list of the source service types the integration supports.'),
    ),
    'dest-description': v.pipe(
      v.string(),
      v.description('The description of the destination service types.'),
    ),
    'dest-service-types': v.pipe(
      v.array(v.string()),
      v.description('A list of the destination service types the integration supports.'),
    ),
    settings: v.pipe(
      v.partial(
        v.object({
          properties: v.object({}),
          additionalProperties: v.boolean(),
          type: v.string(),
          title: v.string(),
        }),
      ),
      v.description('A JSON schema of additional settings of the integration.'),
    ),
  }),
)

export type DbaasIntegrationType = v.InferOutput<typeof DbaasIntegrationTypeSchema>

export const DbaasEndpointDatadogCommonSchema = v.partial(
  v.object({
    'datadog-tags': v.pipe(
      v.array(DbaasDatadogTagSchema),
      v.description('Custom tags provided by user'),
    ),
    'disable-consumer-stats': v.pipe(
      v.boolean(),
      v.description(
        'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
      ),
    ),
    'kafka-consumer-check-instances': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      v.description(
        'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
      ),
    ),
    'kafka-consumer-stats-timeout': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(2n),
        v.maxValue(300n),
      ),
      v.description(
        'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
      ),
    ),
    'max-partition-contexts': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(200n),
        v.maxValue(200000n),
      ),
      v.description(
        'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
      ),
    ),
  }),
)

export type DbaasEndpointDatadogCommon = v.InferOutput<typeof DbaasEndpointDatadogCommonSchema>

export const KeyMaterialSchema = v.object({
  version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The incremental index tracing internal key rotation cycles for the key material.',
    ),
  ),
  'created-at': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC date-time indicating when this particular generation of physical cryptographic material was seeded.',
    ),
  ),
  automatic: v.pipe(
    v.boolean(),
    v.description(
      'A boolean flag indicating whether this specific material version was created during an automated system rotation window.',
    ),
  ),
})

export type KeyMaterial = v.InferOutput<typeof KeyMaterialSchema>

export const ListKmsKeysResponseEntrySchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "An optional detailed description providing additional context about the key's intended use case.",
      ),
    ),
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('The display name of the KMS key.')),
  'multi-zone': v.pipe(v.boolean(), v.description('True if this is a multi-zone key.')),
  source: v.literal('exoscale-kms'),
  usage: v.pipe(
    v.string(),
    v.description('The cryptographic operation constraints allowed on this key.'),
  ),
  status: v.picklist(['enabled', 'disabled', 'pending-deletion']),
  'status-since': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The precise time when the key entered its current configuration phase.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The globally unique identifier (UUID) tracking this key entity.'),
  ),
  replicas: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Array tracking target zones currently maintaining copies of this item.'),
    ),
  ),
  material: KeyMaterialSchema,
  'origin-zone': v.pipe(v.string(), v.description('The creation zone of the KMS key.')),
  'created-at': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC timestamp showing when the KMS key was originally provisioned.'),
  ),
})

export type ListKmsKeysResponseEntry = v.InferOutput<typeof ListKmsKeysResponseEntrySchema>

export const RotateAiApiKeyResponseSchema = v.pipe(
  v.object({ value: v.pipe(v.string(), v.description('Plaintext AI API key value')) }),
  v.description('Rotate AI API key response'),
)

export type RotateAiApiKeyResponse = v.InferOutput<typeof RotateAiApiKeyResponseSchema>

export const EnumIntegrationTypesSchema = v.picklist(['datasource', 'logs', 'metrics'])

export type EnumIntegrationTypes = v.InferOutput<typeof EnumIntegrationTypesSchema>

export const DbaasIntegrationSettingsDatadogSchema = v.partial(
  v.object({
    'datadog-dbm-enabled': v.pipe(
      v.boolean(),
      v.description(
        'Database monitoring: view query metrics, explain plans, and execution details. Correlate queries with host metrics.',
      ),
    ),
    'datadog-pgbouncer-enabled': v.pipe(
      v.boolean(),
      v.description(
        'Integrate PgBouncer with Datadog to track connection pool metrics and monitor application traffic.',
      ),
    ),
  }),
)

export type DbaasIntegrationSettingsDatadog = v.InferOutput<
  typeof DbaasIntegrationSettingsDatadogSchema
>

export const DbaasServiceGrafanaSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.description('DbaaS service description'))),
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(v.object({ uri: v.string(), username: v.string(), password: v.string() })),
      v.description('Grafana connection information properties'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'grafana-settings': v.optional(
    v.pipe(JsonSchemaGrafanaSchema, v.description('Grafana specific settings')),
  ),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Allowed CIDR address blocks for incoming connections'),
    ),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  version: v.optional(v.pipe(v.string(), v.description('Grafana version'))),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  users: v.optional(
    v.pipe(
      v.array(
        v.partial(v.object({ type: v.string(), username: v.string(), password: v.string() })),
      ),
      v.description('List of service users'),
    ),
  ),
})

export type DbaasServiceGrafana = v.InferOutput<typeof DbaasServiceGrafanaSchema>

export const EnumOpensearchRulePermissionSchema = v.picklist([
  'admin',
  'read',
  'deny',
  'readwrite',
  'write',
])

export type EnumOpensearchRulePermission = v.InferOutput<typeof EnumOpensearchRulePermissionSchema>

export const SecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Security Group ID'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Security Group name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Security Group description'),
      ),
      'external-sources': v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Security Group external sources'),
      ),
      rules: v.pipe(
        v.pipe(
          v.array(SecurityGroupRuleSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Security Group rules'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  ),
  v.description('Security Group'),
)

export type SecurityGroup = v.InferOutput<typeof SecurityGroupSchema>

export const ZoneSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        ZoneNameSchema,
        v.description('Zone short name'),
        v.metadata({ readOnly: true }),
      ),
      'api-endpoint': v.pipe(
        v.string(),
        v.description('Zone API endpoint'),
        v.metadata({ readOnly: true }),
      ),
      'sos-endpoint': v.pipe(
        v.string(),
        v.description('Zone SOS endpoint'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Zone'),
)

export type Zone = v.InferOutput<typeof ZoneSchema>

export const DbaasMysqlUserPasswordSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9!#%^*_+={}()<>|.,;~?-]+$/),
  v.minCodePoints(8),
  v.maxCodePoints(256),
)

export type DbaasMysqlUserPassword = v.InferOutput<typeof DbaasMysqlUserPasswordSchema>

export const DbaasOpensearchAclConfigSchema = v.partial(
  v.object({
    acls: v.pipe(
      v.array(
        v.partial(
          v.object({
            rules: v.array(
              v.object({
                index: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(249)),
                  v.description('OpenSearch index pattern'),
                ),
                permission: v.optional(
                  v.pipe(
                    EnumOpensearchRulePermissionSchema,
                    v.description('OpenSearch permission'),
                  ),
                ),
              }),
            ),
            username: DbaasUserUsernameSchema,
          }),
        ),
      ),
      v.description('List of OpenSearch ACLs'),
    ),
    'acl-enabled': v.pipe(
      v.boolean(),
      v.description(
        'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
      ),
    ),
    'extended-acl-enabled': v.pipe(
      v.boolean(),
      v.description(
        'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
      ),
    ),
  }),
)

export type DbaasOpensearchAclConfig = v.InferOutput<typeof DbaasOpensearchAclConfigSchema>

export const DbaasEndpointDatadogInputUpdateSchema = v.partial(
  v.object({
    settings: v.object({
      'datadog-api-key': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9]{1,256}$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('Datadog API key'),
      ),
      site: v.optional(
        v.pipe(
          EnumDatadogSiteSchema,
          v.description('Datadog intake site. Defaults to datadoghq.com'),
        ),
      ),
      'datadog-tags': v.optional(
        v.pipe(v.array(DbaasDatadogTagSchema), v.description('Custom tags provided by user')),
      ),
      'disable-consumer-stats': v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          ),
        ),
      ),
      'kafka-consumer-check-instances': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          v.description(
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          ),
        ),
      ),
      'kafka-consumer-stats-timeout': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(2n),
            v.maxValue(300n),
          ),
          v.description(
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          ),
        ),
      ),
      'max-partition-contexts': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(200n),
            v.maxValue(200000n),
          ),
          v.description(
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          ),
        ),
      ),
    }),
  }),
)

export type DbaasEndpointDatadogInputUpdate = v.InferOutput<
  typeof DbaasEndpointDatadogInputUpdateSchema
>

export const IngestMeteringRequestSchema = v.pipe(
  v.object({
    'flush-id': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID identifying this flush; used for idempotent deduplication'),
    ),
    usage: v.pipe(
      v.record(v.string(), ApiKeyUsageEntrySchema),
      v.description(
        "Map of api-key-uuid to usage entry. Keys are API key UUIDs. Mirrors the router's in-memory accumulator structure directly.",
      ),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'ISO-8601 UTC timestamp when the flush snapshot was created (truncated to minute boundary for bucketing)',
      ),
    ),
    'router-id': v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Router instance identifier that produced this flush'),
    ),
  }),
  v.description(
    "Router flush payload: the router's full in-memory usage map with flush identity fields",
  ),
)

export type IngestMeteringRequest = v.InferOutput<typeof IngestMeteringRequestSchema>

export const CreateAiApiKeyRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
      v.description('Human-readable name for the AI API key'),
    ),
    scope: v.pipe(
      v.string(),
      v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
    ),
  }),
  v.description('Request to create a new AI API key'),
)

export type CreateAiApiKeyRequest = v.InferOutput<typeof CreateAiApiKeyRequestSchema>

export const IngestMeteringResponseSchema = v.pipe(
  v.object({
    duplicate: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if flush-id was already processed (idempotent retry)'),
      ),
    ),
    upserted: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of rows affected (inserted or updated) in usage_minutely; 0 if duplicate flush-id',
      ),
    ),
  }),
  v.description('Result of a metering ingest operation'),
)

export type IngestMeteringResponse = v.InferOutput<typeof IngestMeteringResponseSchema>

export const DbaasEndpointDatadogSettingsSchema = v.partial(
  v.object({
    settings: v.pipe(
      v.partial(
        v.object({
          site: v.pipe(
            EnumDatadogSiteSchema,
            v.description('Datadog intake site. Defaults to datadoghq.com'),
          ),
          'datadog-tags': v.pipe(
            v.array(DbaasDatadogTagSchema),
            v.description('Custom tags provided by user'),
          ),
          'disable-consumer-stats': v.pipe(
            v.boolean(),
            v.description(
              'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
            ),
          ),
          'kafka-consumer-check-instances': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(100n),
            ),
            v.description(
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            ),
          ),
          'kafka-consumer-stats-timeout': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(2n),
              v.maxValue(300n),
            ),
            v.description(
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            ),
          ),
          'max-partition-contexts': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(200n),
              v.maxValue(200000n),
            ),
            v.description(
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            ),
          ),
        }),
      ),
      v.description('External integration DataDog configuration'),
    ),
  }),
)

export type DbaasEndpointDatadogSettings = v.InferOutput<typeof DbaasEndpointDatadogSettingsSchema>

export const JsonSchemaOpensearchSchema = v.strictObject({
  thread_pool_search_throttled_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
      v.description(
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      ),
    ),
  ),
  thread_pool_analyze_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
      v.description(
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      ),
    ),
  ),
  thread_pool_get_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
      v.description(
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      ),
    ),
  ),
  thread_pool_get_queue_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(2000)),
      v.description('Size for the thread pool queue. See documentation for exact details.'),
    ),
  ),
  indices_memory_max_index_buffer_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(3), v.maxValue(2048)),
      v.description(
        "Absolute value. Default is unbound. Doesn't work without indices.memory.index_buffer_size. Maximum amount of heap used for query cache, an absolute indices.memory.index_buffer_size maximum hard limit.",
      ),
    ),
  ),
  indices_recovery_max_concurrent_file_chunks: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(5)),
      v.description('Number of file chunks sent in parallel for each recovery. Defaults to 2.'),
    ),
  ),
  indices_queries_cache_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(3), v.maxValue(40)),
      v.description(
        'Percentage value. Default is 10%. Maximum amount of heap used for query cache. This is an expert setting. Too low value will decrease query performance and increase performance for other operations; too high value will cause issues with other OpenSearch functionality.',
      ),
    ),
  ),
  search_backpressure: v.optional(
    v.partial(
      v.strictObject({
        mode: v.pipe(
          v.picklist(['monitor_only', 'enforced', 'disabled']),
          v.description(
            'The search backpressure mode. Valid values are monitor_only, enforced, or disabled. Default is monitor_only',
          ),
        ),
        node_duress: v.partial(
          v.strictObject({
            cpu_threshold: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The CPU usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.9',
              ),
            ),
            heap_threshold: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The heap usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.7',
              ),
            ),
            num_successive_breaches: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description(
                'The number of successive limit breaches after which the node is considered to be under duress. Default is 3',
              ),
            ),
          }),
        ),
        search_shard_task: v.partial(
          v.strictObject({
            total_heap_percent_threshold: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The heap usage threshold (as a percentage) required for the sum of heap usages of all search shard tasks before cancellation is applied. Default is 0.5',
              ),
            ),
            elapsed_time_millis_threshold: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The elapsed time threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 30000',
              ),
            ),
            cancellation_rate: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The maximum number of tasks to cancel per millisecond of elapsed time. Default is 0.003',
              ),
            ),
            heap_variance: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The minimum variance required for a single search shard task’s heap usage compared to the rolling average of previously completed tasks before it is considered for cancellation. Default is 2.0',
              ),
            ),
            heap_moving_average_window_size: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The number of previously completed search shard tasks to consider when calculating the rolling average of heap usage. Default is 100',
              ),
            ),
            cancellation_ratio: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The maximum number of tasks to cancel, as a percentage of successful task completions. Default is 0.1',
              ),
            ),
            heap_percent_threshold: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The heap usage threshold (as a percentage) required for a single search shard task before it is considered for cancellation. Default is 0.5',
              ),
            ),
            cpu_time_millis_threshold: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The CPU usage threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 15000',
              ),
            ),
            cancellation_burst: v.pipe(
              v.pipe(v.number(), v.minValue(1)),
              v.description(
                'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 10.0',
              ),
            ),
          }),
        ),
        search_task: v.partial(
          v.strictObject({
            total_heap_percent_threshold: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The heap usage threshold (as a percentage) required for the sum of heap usages of all search tasks before cancellation is applied. Default is 0.5',
              ),
            ),
            elapsed_time_millis_threshold: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The elapsed time threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 45000',
              ),
            ),
            cancellation_rate: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The maximum number of search tasks to cancel per millisecond of elapsed time. Default is 0.003',
              ),
            ),
            heap_variance: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'The heap usage variance required for an individual parent task before it is considered for cancellation. A task is considered for cancellation when taskHeapUsage is greater than or equal to heapUsageMovingAverage * variance. Default is 2.0',
              ),
            ),
            heap_moving_average_window_size: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The window size used to calculate the rolling average of the heap usage for the completed parent tasks. Default is 10',
              ),
            ),
            cancellation_ratio: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The maximum number of search tasks to cancel, as a percentage of successful search task completions. Default is 0.1',
              ),
            ),
            heap_percent_threshold: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              v.description(
                'The heap usage threshold (as a percentage) required for an individual parent task before it is considered for cancellation. Default is 0.2',
              ),
            ),
            cpu_time_millis_threshold: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The CPU usage threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 30000',
              ),
            ),
            cancellation_burst: v.pipe(
              v.pipe(v.number(), v.minValue(1)),
              v.description(
                'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 5.0',
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  shard_indexing_pressure: v.optional(
    v.partial(
      v.strictObject({
        primary_parameter: v.partial(
          v.strictObject({
            shard: v.partial(
              v.strictObject({
                min_limit: v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    'Specify the minimum assigned quota for a new shard in any role (coordinator, primary, or replica). Shard indexing backpressure increases or decreases this allocated quota based on the inflow of traffic for the shard. Default is 0.001',
                  ),
                ),
              }),
            ),
            node: v.partial(
              v.strictObject({
                soft_limit: v.pipe(
                  v.pipe(v.number(), v.minValue(0)),
                  v.description(
                    'Define the percentage of the node-level memory threshold that acts as a soft indicator for strain on a node. Default is 0.7',
                  ),
                ),
              }),
            ),
          }),
        ),
        operating_factor: v.partial(
          v.strictObject({
            upper: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'Specify the upper occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is above this limit, shard indexing backpressure increases the current allocated memory for that shard. Default is 0.95',
              ),
            ),
            optimal: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'Specify the optimal occupancy of the allocated quota of memory for the shard. If the total memory usage of a shard is at this level, shard indexing backpressure doesn’t change the current allocated memory for that shard. Default is 0.85',
              ),
            ),
            lower: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description(
                'Specify the lower occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is below this limit, shard indexing backpressure decreases the current allocated memory for that shard. Default is 0.75',
              ),
            ),
          }),
        ),
        enforced: v.pipe(
          v.boolean(),
          v.description(
            'Run shard indexing backpressure in shadow mode or enforced mode. In shadow mode (value set as false), shard indexing backpressure tracks all granular-level metrics, but it doesn’t actually reject any indexing requests. In enforced mode (value set as true), shard indexing backpressure rejects any requests to the cluster that might cause a dip in its performance. Default is false',
          ),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Enable or disable shard indexing backpressure. Default is false'),
        ),
      }),
    ),
  ),
  knn_memory_circuit_breaker_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enable or disable KNN memory circuit breaker. Defaults to true.'),
      v.metadata({ examples: [true] }),
    ),
  ),
  thread_pool_search_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
      v.description(
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      ),
    ),
  ),
  indices_memory_min_index_buffer_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(3), v.maxValue(2048)),
      v.description(
        "Absolute value. Default is 48mb. Doesn't work without indices.memory.index_buffer_size. Minimum amount of heap used for query cache, an absolute indices.memory.index_buffer_size minimal hard limit.",
      ),
    ),
  ),
  indices_recovery_max_bytes_per_sec: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(40), v.maxValue(400)),
      v.description(
        'Limits total inbound and outbound recovery traffic for each node. Applies to both peer recoveries as well as snapshot recoveries (i.e., restores from a snapshot). Defaults to 40mb',
      ),
    ),
  ),
  http_max_initial_line_length: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(65536)),
      v.description('The max length of an HTTP URL, in bytes'),
      v.metadata({ examples: [4096] }),
    ),
  ),
  enable_security_audit: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
  thread_pool_write_queue_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(2000)),
      v.description('Size for the thread pool queue. See documentation for exact details.'),
    ),
  ),
  script_max_compilations_rate: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description(
        'Script compilation circuit breaker limits the number of inline script compilations within a period of time. Default is use-context',
      ),
      v.metadata({ examples: ['75/5m'] }),
    ),
  ),
  search_max_buckets: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000))),
      v.description(
        'Maximum number of aggregation buckets allowed in a single response. OpenSearch default value is used when this is not defined.',
      ),
      v.metadata({ examples: [10000] }),
    ),
  ),
  reindex_remote_whitelist: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.array(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(261))),
              v.metadata({ examples: ['anotherservice.aivencloud.com:12398'] }),
            ),
          ),
          v.maxLength(32),
        ),
      ),
      v.description(
        'Whitelisted addresses for reindexing. Changing this value will cause all OpenSearch instances to restart.',
      ),
    ),
  ),
  override_main_response_version: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Compatibility mode sets OpenSearch to report its version as 7.10 so clients continue to work. Default is false',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  http_max_header_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(262144)),
      v.description('The max size of allowed headers, in bytes'),
      v.metadata({ examples: [8192] }),
    ),
  ),
  'email-sender': v.optional(
    v.object({
      email_sender_name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.maxCodePoints(40)),
        v.description(
          'This should be identical to the Sender name defined in Opensearch dashboards',
        ),
        v.metadata({ examples: ['alert-sender'] }),
      ),
      email_sender_password: v.pipe(
        v.pipe(v.string(), v.regex(/^[^\x00-\x1F]+$/), v.maxCodePoints(1024)),
        v.description('Sender password for Opensearch alerts to authenticate with SMTP server'),
        v.metadata({ examples: ['very-secure-mail-password'] }),
      ),
      email_sender_username: v.pipe(
        v.pipe(v.string(), v.regex(/^[^\x00-\x1F]+$/), v.maxCodePoints(320)),
        v.metadata({ examples: ['jane@example.com'] }),
      ),
    }),
  ),
  indices_fielddata_cache_size: v.pipe(
    v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(3), v.maxValue(100))), null),
    v.description(
      'Relative amount. Maximum amount of heap memory used for field data cache. This is an expert setting; decreasing the value too much will increase overhead of loading field data; too much memory used for field data cache will decrease amount of heap available for other operations.',
    ),
  ),
  action_destructive_requires_name: v.optional(
    v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
  ),
  plugins_alerting_filter_by_backend_roles: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Enable or disable filtering of alerting by backend roles. Requires Security plugin. Defaults to false',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  indices_memory_index_buffer_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(3), v.maxValue(40)),
      v.description(
        'Percentage value. Default is 10%. Total amount of heap used for indexing buffer, before writing segments to disk. This is an expert setting. Too low value will slow down indexing; too high value will increase indexing performance but causes performance issues for query performance.',
      ),
    ),
  ),
  thread_pool_force_merge_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
      v.description(
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      ),
    ),
  ),
  auth_failure_listeners: v.optional(
    v.partial(
      v.strictObject({
        internal_authentication_backend_limiting: v.partial(
          v.strictObject({
            allowed_tries: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('The number of login attempts allowed before login is blocked'),
              v.metadata({ examples: [10] }),
            ),
            authentication_backend: v.pipe(
              v.literal('internal'),
              v.description('The internal backend. Enter `internal`'),
              v.metadata({ examples: ['internal'] }),
            ),
            block_expiry_seconds: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('The duration of time that login remains blocked after a failed login'),
              v.metadata({ examples: [600] }),
            ),
            max_blocked_clients: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('The maximum number of blocked IP addresses'),
              v.metadata({ examples: [100000] }),
            ),
            max_tracked_clients: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('The maximum number of tracked IP addresses that have failed login'),
              v.metadata({ examples: [100000] }),
            ),
            time_window_seconds: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description(
                'The window of time in which the value for `allowed_tries` is enforced',
              ),
              v.metadata({ examples: [3600] }),
            ),
            type: v.pipe(
              v.literal('username'),
              v.description('The type of rate limiting'),
              v.metadata({ examples: ['username'] }),
            ),
          }),
        ),
        ip_rate_limiting: v.partial(
          v.strictObject({
            allowed_tries: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
              v.description('The number of login attempts allowed before login is blocked'),
              v.metadata({ examples: [10] }),
            ),
            block_expiry_seconds: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(36000)),
              v.description('The duration of time that login remains blocked after a failed login'),
              v.metadata({ examples: [600] }),
            ),
            max_blocked_clients: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('The maximum number of blocked IP addresses'),
              v.metadata({ examples: [100000] }),
            ),
            max_tracked_clients: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.description('The maximum number of tracked IP addresses that have failed login'),
              v.metadata({ examples: [100000] }),
            ),
            time_window_seconds: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(36000)),
              v.description(
                'The window of time in which the value for `allowed_tries` is enforced',
              ),
              v.metadata({ examples: [3600] }),
            ),
            type: v.pipe(
              v.literal('ip'),
              v.description('The type of rate limiting'),
              v.metadata({ examples: ['ip'] }),
            ),
          }),
        ),
      }),
    ),
  ),
  'ism-history': v.optional(
    v.object({
      ism_enabled: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
      ism_history_enabled: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
      ism_history_max_age: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)), 24),
        v.metadata({ examples: [24] }),
      ),
      ism_history_max_docs: v.pipe(
        v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9223372036854776000)),
          2500000,
        ),
        v.metadata({ examples: [2500000] }),
      ),
      ism_history_rollover_check_period: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)), 8),
        v.metadata({ examples: [8] }),
      ),
      ism_history_rollover_retention_period: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)), 30),
        v.metadata({ examples: [30] }),
      ),
    }),
  ),
  cluster_routing_allocation_node_concurrent_recoveries: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(16)),
      v.description(
        'How many concurrent incoming/outgoing shard recoveries (normally replicas) are allowed to happen on a node. Defaults to 2.',
      ),
    ),
  ),
  thread_pool_analyze_queue_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(2000)),
      v.description('Size for the thread pool queue. See documentation for exact details.'),
    ),
  ),
  action_auto_create_index_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Explicitly allow or block automatic creation of indices. Defaults to true'),
      v.metadata({ examples: [false] }),
    ),
  ),
  http_max_content_length: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      v.description(
        'Maximum content length for HTTP requests to the OpenSearch HTTP API, in bytes.',
      ),
    ),
  ),
  thread_pool_write_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
      v.description(
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      ),
    ),
  ),
  thread_pool_search_queue_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(2000)),
      v.description('Size for the thread pool queue. See documentation for exact details.'),
    ),
  ),
  knn_memory_circuit_breaker_limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(3), v.maxValue(100)),
      v.description(
        'Maximum amount of memory that can be used for KNN index. Defaults to 50% of the JVM heap size.',
      ),
      v.metadata({ examples: [50] }),
    ),
  ),
  indices_query_bool_max_clause_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(64), v.maxValue(4096)),
      v.description(
        'Maximum number of clauses Lucene BooleanQuery can have. The default value (1024) is relatively high, and increasing it may cause performance issues. Investigate other approaches first before increasing this value.',
      ),
    ),
  ),
  thread_pool_search_throttled_queue_size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(2000)),
      v.description('Size for the thread pool queue. See documentation for exact details.'),
    ),
  ),
  cluster_max_shards_per_node: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(10000)),
      v.description('Controls the number of shards allowed in the cluster per data node'),
      v.metadata({ examples: [1000] }),
    ),
  ),
})

export type JsonSchemaOpensearch = v.InferOutput<typeof JsonSchemaOpensearchSchema>

export const DbaasServiceOpensearchSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.description('DbaaS service description'))),
  'max-index-count': v.optional(
    v.pipe(
      v.nullable(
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
      ),
      v.description('Maximum number of indexes to keep before deleting the oldest one'),
    ),
  ),
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(
        v.object({
          uri: v.array(v.string()),
          username: v.string(),
          password: v.string(),
          'dashboard-uri': v.string(),
        }),
      ),
      v.description('Opensearch connection information properties'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  'keep-index-refresh-interval': v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      ),
    ),
  ),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Allowed CIDR address blocks for incoming connections'),
    ),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  'index-patterns': v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            'max-index-count': v.pipe(
              v.nullable(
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
              ),
              v.description('Maximum number of indexes to keep'),
            ),
            'sorting-algorithm': v.pipe(
              v.picklist(['alphabetical', 'creation_date']),
              v.description('Deletion sorting algorithm'),
            ),
            pattern: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1024)),
              v.description('fnmatch pattern'),
            ),
          }),
        ),
      ),
      v.description(
        "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
      ),
    ),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'index-template': v.optional(
    v.pipe(
      v.partial(
        v.object({
          'mapping-nested-objects-limit': v.pipe(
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
              v.maxValue(100000n),
            ),
            v.description(
              'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
            ),
          ),
          'number-of-replicas': v.pipe(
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
              v.maxValue(29n),
            ),
            v.description('The number of replicas each primary shard has.'),
          ),
          'number-of-shards': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1024n),
            ),
            v.description('The number of primary shards that an index should have.'),
          ),
        }),
      ),
      v.description('Template settings for all new indexes'),
    ),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'opensearch-settings': v.optional(
    v.pipe(JsonSchemaOpensearchSchema, v.description('OpenSearch-specific settings')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  version: v.optional(v.pipe(v.string(), v.description('OpenSearch version'))),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  'opensearch-dashboards': v.optional(
    v.pipe(
      v.partial(
        v.object({
          'opensearch-request-timeout': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(5000n),
              v.maxValue(120000n),
            ),
            v.description(
              'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
            ),
          ),
          enabled: v.pipe(
            v.boolean(),
            v.description('Enable or disable OpenSearch Dashboards (default: true)'),
          ),
          'max-old-space-size': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(64n),
              v.maxValue(1024n),
            ),
            v.description(
              'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
            ),
          ),
        }),
      ),
      v.description('OpenSearch Dashboards settings'),
    ),
  ),
  users: v.optional(
    v.pipe(
      v.array(
        v.partial(v.object({ type: v.string(), username: v.string(), password: v.string() })),
      ),
      v.description('List of service users'),
    ),
  ),
})

export type DbaasServiceOpensearch = v.InferOutput<typeof DbaasServiceOpensearchSchema>

export const GetAiApiKeyResponseSchema = v.pipe(
  v.object({
    'updated-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Human-readable name for the AI API key')),
    scope: v.pipe(
      v.string(),
      v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('AI API key ID'),
      v.metadata({ readOnly: true }),
    ),
    'org-uuid': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization UUID that owns this key'),
      v.metadata({ readOnly: true }),
    ),
    'created-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Get AI API key response'),
)

export type GetAiApiKeyResponse = v.InferOutput<typeof GetAiApiKeyResponseSchema>

export const EnumMasterLinkStatusSchema = v.picklist(['up', 'down'])

export type EnumMasterLinkStatus = v.InferOutput<typeof EnumMasterLinkStatusSchema>

export const SksClusterRefSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('SKS cluster ID'),
      ),
    }),
  ),
  v.description('SKS cluster reference'),
)

export type SksClusterRef = v.InferOutput<typeof SksClusterRefSchema>

export const ListDeploymentsResponseSchema = v.pipe(
  v.object({ deployments: v.array(ListDeploymentsResponseEntrySchema) }),
  v.description('AI deployment list'),
)

export type ListDeploymentsResponse = v.InferOutput<typeof ListDeploymentsResponseSchema>

export const AntiAffinityGroupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Anti-affinity Group ID'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Anti-affinity Group name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Anti-affinity Group description'),
      ),
      instances: v.pipe(
        v.array(InstanceSchema),
        v.description('Anti-affinity Group instances'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Anti-affinity Group'),
)

export type AntiAffinityGroup = v.InferOutput<typeof AntiAffinityGroupSchema>

export const BlockStorageSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Snapshot ID'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Snapshot name'),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Snapshot size'),
      ),
      'volume-size': v.pipe(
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
        v.description('Original Volume size'),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Snapshot creation date'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'partially-destroyed',
          'destroying',
          'creating',
          'created',
          'promoting',
          'error',
          'destroyed',
          'allocated',
        ]),
        v.description('Snapshot state'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      'block-storage-volume': v.pipe(
        BlockStorageVolumeRefSchema,
        v.description('Referenced volume'),
      ),
    }),
  ),
  v.description('Block storage snapshot'),
)

export type BlockStorageSnapshot = v.InferOutput<typeof BlockStorageSnapshotSchema>

export const DbaasExternalEndpointRsyslogOutputSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('External integration endpoint name')),
    type: v.pipe(
      EnumExternalEndpointTypesSchema,
      v.description('External integration endpoint type'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External integration endpoint id'),
    ),
    settings: v.pipe(
      DbaasEndpointRsyslogOptionalFieldsSchema,
      v.description('External integration RSyslog configuration'),
    ),
  }),
)

export type DbaasExternalEndpointRsyslogOutput = v.InferOutput<
  typeof DbaasExternalEndpointRsyslogOutputSchema
>

export const GetModelResponseSchema = v.pipe(
  v.object({
    'updated-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Update time'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Model name')),
    state: v.pipe(
      v.picklist(['ready', 'creating', 'downloading', 'error', 'created']),
      v.description('Model state'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Model ID'),
      v.metadata({ readOnly: true }),
    ),
    'model-size': v.pipe(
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
      v.description('Model size in bytes'),
    ),
    'created-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation time'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('AI model'),
)

export type GetModelResponse = v.InferOutput<typeof GetModelResponseSchema>

export const DbaasEndpointElasticsearchInputUpdateSchema = v.partial(
  v.object({
    settings: v.partial(
      v.object({
        ca: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded CA certificate'),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
          v.description('Elasticsearch connection URL'),
        ),
        'index-prefix': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description('Elasticsearch index prefix'),
        ),
        'index-days-max': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(10000n),
          ),
          v.description('Maximum number of days of logs to keep'),
        ),
        timeout: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(120n),
          ),
          v.description('Elasticsearch request timeout limit'),
        ),
      }),
    ),
  }),
)

export type DbaasEndpointElasticsearchInputUpdate = v.InferOutput<
  typeof DbaasEndpointElasticsearchInputUpdateSchema
>

export const DbaasUserPostgresSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('Postgres username')),
      password: v.pipe(v.string(), v.description('Postgres password')),
    }),
  ),
  v.description('Postgres User secrets'),
)

export type DbaasUserPostgresSecrets = v.InferOutput<typeof DbaasUserPostgresSecretsSchema>

export const DbaasClickhouseAclConfigSchema = v.partial(
  v.object({ users: v.array(DbaasClickhouseUserAclConfigSchema) }),
)

export type DbaasClickhouseAclConfig = v.InferOutput<typeof DbaasClickhouseAclConfigSchema>

export const AiApiKeyValueSchema = v.pipe(
  v.object({ value: v.pipe(v.string(), v.description('Plaintext AI API key value')) }),
  v.description('AI API key plaintext value'),
)

export type AiApiKeyValue = v.InferOutput<typeof AiApiKeyValueSchema>

export const ListKmsKeyRotationsResponseEntrySchema = v.object({
  version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The absolute increment index referencing this specific historical structural material setup.',
    ),
  ),
  'rotated-at': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The UTC timestamp tracking precisely when this historical adjustment pass finished processing.',
    ),
  ),
  automatic: v.pipe(
    v.boolean(),
    v.description(
      'Flag stating whether an automation run handled this historic mutation or if manual actor keys initiated it.',
    ),
  ),
})

export type ListKmsKeyRotationsResponseEntry = v.InferOutput<
  typeof ListKmsKeyRotationsResponseEntrySchema
>

export const ImpactErrorResponseSchema = v.pipe(
  v.object({
    title: v.string(),
    status: v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
    detail: v.string(),
  }),
  v.description('Error response'),
)

export type ImpactErrorResponse = v.InferOutput<typeof ImpactErrorResponseSchema>

export const DbaasEndpointRsyslogInputCreateSchema = v.partial(
  v.object({
    settings: v.object({
      format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
      key: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(16384)), v.description('PEM encoded client key')),
      ),
      logline: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description('Custom syslog message format'),
        ),
      ),
      server: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
        v.description('Rsyslog server IP address or hostname'),
      ),
      ca: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded CA certificate'),
        ),
      ),
      cert: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded client certificate'),
        ),
      ),
      tls: v.pipe(v.boolean(), v.description('Require TLS')),
      port: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description('Rsyslog server port'),
      ),
      sd: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Structured data block for log message'),
        ),
      ),
      'max-message-size': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(2048n),
            v.maxValue(2147483647n),
          ),
          v.description('Rsyslog max message size'),
        ),
      ),
    }),
  }),
)

export type DbaasEndpointRsyslogInputCreate = v.InferOutput<
  typeof DbaasEndpointRsyslogInputCreateSchema
>

export const DbaasEndpointOpensearchInputCreateSchema = v.partial(
  v.object({
    settings: v.object({
      ca: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(16384)),
          v.description('PEM encoded CA certificate'),
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
        v.description('OpenSearch connection URL'),
      ),
      'index-prefix': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
        v.description('OpenSearch index prefix'),
      ),
      'index-days-max': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(10000n),
          ),
          v.description('Maximum number of days of logs to keep'),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(120n),
          ),
          v.description('OpenSearch request timeout limit'),
        ),
      ),
    }),
  }),
)

export type DbaasEndpointOpensearchInputCreate = v.InferOutput<
  typeof DbaasEndpointOpensearchInputCreateSchema
>

export const GetOrganizationUsageResponseSchema = v.pipe(
  v.object({
    gpu: v.pipe(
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
      v.description('Total GPU count'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('GPU usage for an organization'),
)

export type GetOrganizationUsageResponse = v.InferOutput<typeof GetOrganizationUsageResponseSchema>

export const GetKmsKeyResponseSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "An optional detailed description providing additional context about the key's intended use case.",
      ),
    ),
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('The display name of the KMS key.')),
  'multi-zone': v.pipe(v.boolean(), v.description('True if this is a multi-zone key.')),
  source: v.literal('exoscale-kms'),
  usage: v.pipe(
    v.string(),
    v.description('The cryptographic operation constraints allowed on this key.'),
  ),
  'replicas-status': v.optional(
    v.pipe(
      v.array(ReplicaStateSchema),
      v.description('Detailed synchronization metrics for each regional replica mirror.'),
    ),
  ),
  status: v.picklist(['enabled', 'disabled', 'pending-deletion']),
  'status-since': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The timestamp indicating exactly when the current key status was last transitioned.',
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The globally unique identifier (UUID) of the retrieved KMS key.'),
  ),
  replicas: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of availability zones where this specific key has active replica mirrors.',
      ),
    ),
  ),
  material: KeyMaterialSchema,
  'origin-zone': v.pipe(v.string(), v.description('The creation zone of the KMS key.')),
  'created-at': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC timestamp showing when the KMS key was originally provisioned.'),
  ),
})

export type GetKmsKeyResponse = v.InferOutput<typeof GetKmsKeyResponseSchema>

export const CreateKmsKeyResponseSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "An optional detailed description providing additional context about the key's intended use case.",
      ),
    ),
  ),
  revision: RevisionStampSchema,
  name: v.pipe(v.string(), v.description('The display name assigned to the KMS key.')),
  'multi-zone': v.pipe(v.boolean(), v.description('True if this is a multi-zone key.')),
  source: v.literal('exoscale-kms'),
  usage: v.pipe(
    v.string(),
    v.description('The cryptographic operation constraints allowed on this key.'),
  ),
  status: v.picklist(['enabled', 'disabled', 'pending-deletion']),
  'status-since': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The timestamp indicating exactly when the current key status was last transitioned.',
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The globally unique identifier (UUID) assigned to the newly created KMS key.'),
  ),
  'origin-zone': v.pipe(v.string(), v.description('The creation zone of the KMS key.')),
  'created-at': v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The UTC timestamp showing when the KMS key was originally provisioned.'),
  ),
})

export type CreateKmsKeyResponse = v.InferOutput<typeof CreateKmsKeyResponseSchema>

export const DbaasServiceCommonSchema = v.object({
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
})

export type DbaasServiceCommon = v.InferOutput<typeof DbaasServiceCommonSchema>

export const DbaasServiceValkeySchema = v.object({
  'updated-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service last update timestamp (ISO 8601)'),
    ),
  ),
  'node-count': v.optional(
    v.pipe(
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
      v.description('Number of service nodes in the active plan'),
    ),
  ),
  'connection-info': v.optional(
    v.pipe(
      v.partial(
        v.object({ uri: v.array(v.string()), password: v.string(), slave: v.array(v.string()) }),
      ),
      v.description('Valkey connection information properties'),
    ),
  ),
  'node-cpu-count': v.optional(
    v.pipe(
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
      v.description('Number of CPUs for each node'),
    ),
  ),
  'prometheus-uri': v.pipe(
    v.partial(
      v.object({
        host: v.string(),
        port: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(65535n),
        ),
      }),
    ),
    v.description('Prometheus integration URI'),
  ),
  integrations: v.optional(
    v.pipe(v.array(DbaasIntegrationSchema), v.description('Service integrations')),
  ),
  zone: v.optional(v.pipe(v.string(), v.description('The zone where the service is running'))),
  'node-states': v.optional(
    v.pipe(v.array(DbaasNodeStateSchema), v.description('State of individual service nodes')),
  ),
  name: v.pipe(DbaasServiceNameSchema, v.description('Service name')),
  type: v.pipe(DbaasServiceTypeNameSchema, v.description('Service type code')),
  state: v.optional(v.pipe(EnumServiceStateSchema, v.description('State of the service'))),
  'valkey-settings': v.optional(
    v.pipe(JsonSchemaValkeySchema, v.description('Valkey-specific settings')),
  ),
  'ip-filter': v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Allowed CIDR address blocks for incoming connections'),
    ),
  ),
  backups: v.optional(
    v.pipe(v.array(DbaasServiceBackupSchema), v.description('List of backups for the service')),
  ),
  'termination-protection': v.optional(
    v.pipe(v.boolean(), v.description('Service is protected against termination and powering off')),
  ),
  notifications: v.optional(
    v.pipe(v.array(DbaasServiceNotificationSchema), v.description('Service notifications')),
  ),
  components: v.optional(
    v.pipe(
      v.array(
        v.object({
          component: v.pipe(v.string(), v.description('Service component name')),
          host: v.pipe(
            v.string(),
            v.description('DNS name for connecting to the service component'),
          ),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Port number for connecting to the service component'),
          ),
          route: v.pipe(EnumComponentRouteSchema, v.description('Network access route')),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
              ),
            ),
          ),
          usage: v.pipe(EnumComponentUsageSchema, v.description('DNS usage name')),
        }),
      ),
      v.description('Service component information objects'),
    ),
  ),
  maintenance: v.optional(
    v.pipe(DbaasServiceMaintenanceSchema, v.description('Automatic maintenance settings')),
  ),
  'disk-size': v.optional(
    v.pipe(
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
      v.description('TODO UNIT disk space for data storage'),
    ),
  ),
  'node-memory': v.optional(
    v.pipe(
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
      v.description('TODO UNIT of memory for each node'),
    ),
  ),
  uri: v.optional(
    v.pipe(v.string(), v.description('URI for connecting to the service (may be absent)')),
  ),
  'uri-params': v.optional(
    v.pipe(v.object({}), v.description('service_uri parameterized into key-value pairs')),
  ),
  version: v.optional(v.pipe(v.string(), v.description('Valkey version'))),
  'created-at': v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Service creation timestamp (ISO 8601)'),
    ),
  ),
  plan: v.pipe(v.string(), v.description('Subscription plan')),
  users: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            type: v.string(),
            username: v.string(),
            password: v.string(),
            'access-control': v.partial(
              v.object({
                categories: v.array(v.string()),
                channels: v.array(v.string()),
                commands: v.array(v.string()),
                keys: v.array(v.string()),
              }),
            ),
          }),
        ),
      ),
      v.description('List of service users'),
    ),
  ),
})

export type DbaasServiceValkey = v.InferOutput<typeof DbaasServiceValkeySchema>

export const SnapshotExportSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Snapshot export ID'),
        v.metadata({ readOnly: true }),
      ),
      'presigned-url': v.pipe(v.string(), v.description('Snapshot export presigned url')),
      md5sum: v.pipe(v.string(), v.description('Snapshot export md5 checksum')),
    }),
  ),
  v.description('Snapshot export information. This data is transient.'),
)

export type SnapshotExport = v.InferOutput<typeof SnapshotExportSchema>

export const DbaasPostgresUsersSchema = v.partial(
  v.object({
    users: v.array(
      v.object({
        username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
        'allow-replication': v.optional(v.boolean()),
      }),
    ),
  }),
)

export type DbaasPostgresUsers = v.InferOutput<typeof DbaasPostgresUsersSchema>

export const DbaasExternalEndpointSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('External integration endpoint name')),
    type: v.pipe(
      EnumExternalEndpointTypesSchema,
      v.description('External integration endpoint type'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External integration endpoint id'),
    ),
  }),
)

export type DbaasExternalEndpoint = v.InferOutput<typeof DbaasExternalEndpointSchema>

export const DnsDomainRecordSchema = v.pipe(
  v.partial(
    v.object({
      'updated-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('DNS domain record update date'),
        v.metadata({ readOnly: true }),
      ),
      content: v.pipe(v.string(), v.description('DNS domain record content')),
      name: v.pipe(v.string(), v.description('DNS domain record name')),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('DNS domain record type'),
      ),
      ttl: v.pipe(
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
        v.description('DNS domain record TTL'),
      ),
      priority: v.pipe(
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
        v.description('DNS domain record priority'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('DNS domain record ID'),
        v.metadata({ readOnly: true }),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('DNS domain record creation date'),
        v.metadata({ readOnly: true }),
      ),
      'system-record': v.pipe(
        v.boolean(),
        v.description('DNS domain record system status'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('DNS domain record'),
)

export type DnsDomainRecord = v.InferOutput<typeof DnsDomainRecordSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Organization ID'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Organization name'), v.metadata({ readOnly: true })),
      address: v.pipe(
        v.string(),
        v.description('Organization address'),
        v.metadata({ readOnly: true }),
      ),
      postcode: v.pipe(
        v.string(),
        v.description('Organization postcode'),
        v.metadata({ readOnly: true }),
      ),
      city: v.pipe(v.string(), v.description('Organization city'), v.metadata({ readOnly: true })),
      country: v.pipe(
        v.string(),
        v.description('Organization country'),
        v.metadata({ readOnly: true }),
      ),
      balance: v.pipe(
        v.number(),
        v.description(
          'Organization balance. DEPRECATED: use the dedicated `live-balance` endpoint',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Organization currency'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Organization'),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const EnableKmsKeyRotationResponseSchema = v.object({ rotation: KeyRotationConfigSchema })

export type EnableKmsKeyRotationResponse = v.InferOutput<typeof EnableKmsKeyRotationResponseSchema>

export const RotateKmsKeyResponseSchema = v.object({ rotation: KeyRotationConfigSchema })

export type RotateKmsKeyResponse = v.InferOutput<typeof RotateKmsKeyResponseSchema>

export const DbaasServiceComponentsSchema = v.pipe(
  v.object({
    component: v.pipe(v.string(), v.description('Service component name')),
    host: v.pipe(v.string(), v.description('DNS name for connecting to the service component')),
    'kafka-authentication-method': v.optional(
      v.pipe(
        EnumKafkaAuthMethodSchema,
        v.description(
          "Kafka authentication method. This is a value specific to the 'kafka' service component",
        ),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path component of the service URL (useful only if service component is HTTP or HTTPS endpoint)',
        ),
      ),
    ),
    port: v.pipe(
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
        v.maxValue(65535n),
      ),
      v.description('Port number for connecting to the service component'),
    ),
    route: v.pipe(
      v.picklist(['dynamic', 'private', 'public', 'privatelink']),
      v.description('Network access route'),
    ),
    ssl: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the endpoint is encrypted or accepts plaintext.\n                                           By default endpoints are always encrypted and\n                                           this property is only included for service components that may disable encryption.',
        ),
      ),
    ),
    usage: v.pipe(v.picklist(['primary', 'replica']), v.description('DNS usage name')),
  }),
  v.description('Service component information objects'),
)

export type DbaasServiceComponents = v.InferOutput<typeof DbaasServiceComponentsSchema>

export const ListKmsKeyRotationsResponseSchema = v.object({
  rotations: v.pipe(
    v.array(ListKmsKeyRotationsResponseEntrySchema),
    v.description(
      'A chronologically ordered collection tracking historical rotation lifecycle occurrences for this resource.',
    ),
  ),
})

export type ListKmsKeyRotationsResponse = v.InferOutput<typeof ListKmsKeyRotationsResponseSchema>

export const BlockStorageVolumeSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      instance: v.pipe(InstanceRefSchema, v.description('Volume attached instance, if any')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Volume name'),
      ),
      state: v.pipe(
        v.picklist([
          'snapshotting',
          'deleted',
          'creating',
          'detached',
          'deleting',
          'attaching',
          'error',
          'attached',
          'detaching',
        ]),
        v.description('Volume state'),
        v.metadata({ readOnly: true }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description('Volume size'),
      ),
      blocksize: v.pipe(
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
        v.description('Volume block size'),
        v.metadata({ readOnly: true }),
      ),
      'block-storage-snapshots': v.pipe(
        v.array(BlockStorageSnapshotRefSchema),
        v.description('Volume snapshots, if any'),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Volume ID'),
        v.metadata({ readOnly: true }),
      ),
      encrypted: v.pipe(
        v.boolean(),
        v.description('Indicates if the block-storage volume is encrypted'),
        v.metadata({ readOnly: true }),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Volume creation date'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Block storage volume'),
)

export type BlockStorageVolume = v.InferOutput<typeof BlockStorageVolumeSchema>

export const ReEncryptRequestSchema = v.object({
  source: v.object({
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the source key currently protecting the data payload.'),
    ),
    'encryption-context': v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
        ),
      ),
    ),
    ciphertext: v.pipe(
      v.string(),
      v.description(
        'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
      ),
    ),
  }),
  destination: v.object({
    key: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the target key chosen to encapsulate the newly shifted data translation.',
      ),
    ),
    'encryption-context': v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
        ),
      ),
    ),
  }),
})

export type ReEncryptRequest = v.InferOutput<typeof ReEncryptRequestSchema>

export const CreateDeploymentRequestSchema = v.pipe(
  v.object({
    'gpu-count': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description('Number of GPUs (1-8)'),
    ),
    'inference-engine-version': v.optional(InferenceEngineVersionSchema),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Deployment name')),
    'gpu-type': v.pipe(v.string(), v.description('GPU type family (e.g., gpua5000, gpu3080ti)')),
    'product-name': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Billing identifier for this deployment. Used by the Router for usage counters and Kafka events.',
        ),
      ),
    ),
    replicas: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description('Number of replicas (>=1)'),
    ),
    'inference-engine-parameters': v.optional(
      v.pipe(v.array(v.string()), v.description('Optional extra inference engine server CLI args')),
    ),
    model: ModelRefSchema,
  }),
  v.description('Deploy an AI model onto a set of GPUs'),
)

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const EnumMigrationMethodSchema = v.picklist(['dump', 'replication'])

export type EnumMigrationMethod = v.InferOutput<typeof EnumMigrationMethodSchema>

export const EnumSortOrderSchema = v.picklist(['desc', 'asc'])

export type EnumSortOrder = v.InferOutput<typeof EnumSortOrderSchema>

export const EnumPgVariantSchema = v.picklist(['timescale', 'aiven'])

export type EnumPgVariant = v.InferOutput<typeof EnumPgVariantSchema>

export const SksAuditCreateSchema = v.pipe(
  v.object({
    endpoint: v.pipe(SksAuditEndpointSchema, v.description('Target Webserver URL')),
    'bearer-token': v.pipe(SksAuditBearerTokenSchema, v.description('Bearer token')),
    'initial-backoff': v.optional(
      v.pipe(SksAuditInitialBackoffSchema, v.description("Initial backoff (default '10s')")),
    ),
  }),
  v.description('Kubernetes Audit parameters'),
)

export type SksAuditCreate = v.InferOutput<typeof SksAuditCreateSchema>

export const UpdateAiApiKeyResponseSchema = v.pipe(
  v.object({
    'updated-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Human-readable name for the AI API key')),
    scope: v.pipe(
      v.string(),
      v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('AI API key ID'),
      v.metadata({ readOnly: true }),
    ),
    'org-uuid': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization UUID that owns this key'),
      v.metadata({ readOnly: true }),
    ),
    'created-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Update AI API key response'),
)

export type UpdateAiApiKeyResponse = v.InferOutput<typeof UpdateAiApiKeyResponseSchema>

export const AiApiKeySchema = v.pipe(
  v.object({
    'updated-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Human-readable name for the AI API key')),
    scope: v.pipe(
      v.string(),
      v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('AI API key ID'),
      v.metadata({ readOnly: true }),
    ),
    'org-uuid': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Organization UUID that owns this key'),
      v.metadata({ readOnly: true }),
    ),
    'created-at': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('AI API key metadata'),
)

export type AiApiKey = v.InferOutput<typeof AiApiKeySchema>

export const DbaasUserThanosSecretsSchema = v.pipe(
  v.partial(
    v.object({
      username: v.pipe(v.string(), v.description('Thanos username')),
      password: v.pipe(v.string(), v.description('Thanos password')),
    }),
  ),
  v.description('Thanos User secrets'),
)

export type DbaasUserThanosSecrets = v.InferOutput<typeof DbaasUserThanosSecretsSchema>

export const ListKmsKeysResponseSchema = v.object({
  'kms-keys': v.pipe(
    v.array(ListKmsKeysResponseEntrySchema),
    v.description(
      'An array containing metadata entries for all available keys for your organization in the requested zone.',
    ),
  ),
})

export type ListKmsKeysResponse = v.InferOutput<typeof ListKmsKeysResponseSchema>

export const DbaasEndpointPrometheusSchema = v.partial(
  v.object({
    'basic-auth-username': v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9\-@_]{5,32}$/), v.minCodePoints(5), v.maxCodePoints(32)),
      v.description('Prometheus basic authentication username'),
    ),
  }),
)

export type DbaasEndpointPrometheus = v.InferOutput<typeof DbaasEndpointPrometheusSchema>

export const getLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'service-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LoadBalancerServiceSchema,
})

export const putLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'service-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Load Balancer Service name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Load Balancer Service description'),
      ),
      protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('Network traffic protocol')),
      strategy: v.pipe(
        v.picklist(['round-robin', 'maglev-hash', 'source-hash']),
        v.description('Load balancing strategy'),
      ),
      port: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description("Port exposed on the Load Balancer's public IP"),
      ),
      'target-port': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description(
          'Port on which the network traffic will be forwarded to on the receiving instance',
        ),
      ),
      healthcheck: v.pipe(
        LoadBalancerServiceHealthcheckSchema,
        v.description('Healthcheck configuration'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const deleteLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'service-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getLoadBalancerHandler = defineHandler({
  response: v.partial(v.object({ 'load-balancers': v.array(LoadBalancerSchema) })),
})

export const postLoadBalancerHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Load Balancer description')),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Load Balancer name'),
    ),
    labels: v.optional(v.pipe(LabelsSchema, v.description('Load balancer labels'))),
  }),
  response: OperationSchema,
})

export const deleteLoadBalancerIdFieldHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    field: v.picklist(['description', 'labels']),
  }),
  response: OperationSchema,
})

export const deleteLoadBalancerIdServiceServiceIdFieldHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'service-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    field: v.literal('description'),
  }),
  response: OperationSchema,
})

export const postLoadBalancerIdServiceHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Load Balancer Service name'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Load Balancer Service description'),
      ),
    ),
    'instance-pool': v.pipe(
      InstancePoolSchema,
      v.description('Instance Pool to forward traffic to'),
    ),
    protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('Network traffic protocol')),
    strategy: v.pipe(
      v.picklist(['round-robin', 'maglev-hash', 'source-hash']),
      v.description('Load balancing strategy'),
    ),
    port: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(65535n),
      ),
      v.description("Port exposed on the Load Balancer's public IP"),
    ),
    'target-port': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(65535n),
      ),
      v.description(
        'Port on which the network traffic will be forwarded to on the receiving instance',
      ),
    ),
    healthcheck: v.pipe(
      LoadBalancerServiceHealthcheckSchema,
      v.description('Healthcheck configuration'),
    ),
  }),
  response: OperationSchema,
})

export const getLoadBalancerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LoadBalancerSchema,
})

export const putLoadBalancerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Load Balancer name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Load Balancer description'),
      ),
      labels: LabelsSchema,
    }),
  ),
  response: OperationSchema,
})

export const deleteLoadBalancerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasEndpointOpensearchOutputSchema,
})

export const putDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DbaasEndpointOpensearchInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointOpensearchNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DbaasEndpointOpensearchInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasOpensearchAclConfigSchema,
})

export const putDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: DbaasOpensearchAclConfigSchema,
  response: OperationSchema,
})

export const deleteDbaasOpensearchServiceNameUserUsernameHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const postDbaasOpensearchServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({ username: v.pipe(DbaasUserUsernameSchema, v.description('Username')) }),
  response: OperationSchema,
})

export const putDbaasOpensearchServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(
    v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
  ),
  response: OperationSchema,
})

export const putDbaasOpensearchNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasOpensearchServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserOpensearchSecretsSchema,
})

export const getDbaasOpensearchNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceOpensearchSchema,
})

export const putDbaasOpensearchNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      'max-index-count': v.pipe(
        v.nullable(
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
        ),
        v.description('Maximum number of indexes to keep before deleting the oldest one'),
      ),
      'keep-index-refresh-interval': v.pipe(
        v.boolean(),
        v.description(
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
        ),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      'index-patterns': v.pipe(
        v.array(
          v.partial(
            v.object({
              'max-index-count': v.pipe(
                v.nullable(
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
                ),
                v.description('Maximum number of indexes to keep'),
              ),
              'sorting-algorithm': v.pipe(
                v.picklist(['alphabetical', 'creation_date']),
                v.description('Deletion sorting algorithm'),
              ),
              pattern: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.description('fnmatch pattern'),
              ),
            }),
          ),
        ),
        v.description(
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        ),
      ),
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      'index-template': v.pipe(
        v.partial(
          v.object({
            'mapping-nested-objects-limit': v.pipe(
              v.nullable(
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
                  v.maxValue(100000n),
                ),
              ),
              v.description(
                'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              ),
            ),
            'number-of-replicas': v.pipe(
              v.nullable(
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
                  v.maxValue(29n),
                ),
              ),
              v.description('The number of replicas each primary shard has.'),
            ),
            'number-of-shards': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(1024n),
              ),
              v.description('The number of primary shards that an index should have.'),
            ),
          }),
        ),
        v.description('Template settings for all new indexes'),
      ),
      'opensearch-settings': v.pipe(
        JsonSchemaOpensearchSchema,
        v.description('OpenSearch-specific settings'),
      ),
      version: v.pipe(v.string(), v.description('Version')),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'opensearch-dashboards': v.pipe(
        v.partial(
          v.object({
            'opensearch-request-timeout': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(5000n),
                v.maxValue(120000n),
              ),
              v.description(
                'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              ),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Enable or disable OpenSearch Dashboards (default: true)'),
            ),
            'max-old-space-size': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(64n),
                v.maxValue(1024n),
              ),
              v.description(
                'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              ),
            ),
          }),
        ),
        v.description('OpenSearch Dashboards settings'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasOpensearchNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    'max-index-count': v.optional(
      v.pipe(
        v.nullable(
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
        ),
        v.description('Maximum number of indexes to keep before deleting the oldest one'),
      ),
    ),
    'keep-index-refresh-interval': v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
        ),
      ),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    'fork-from-service': v.optional(
      v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
    ),
    'index-patterns': v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              'max-index-count': v.pipe(
                v.nullable(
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
                ),
                v.description('Maximum number of indexes to keep'),
              ),
              'sorting-algorithm': v.pipe(
                v.picklist(['alphabetical', 'creation_date']),
                v.description('Deletion sorting algorithm'),
              ),
              pattern: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.description('fnmatch pattern'),
              ),
            }),
          ),
        ),
        v.description(
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        ),
      ),
    ),
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    'index-template': v.optional(
      v.pipe(
        v.partial(
          v.object({
            'mapping-nested-objects-limit': v.pipe(
              v.nullable(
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
                  v.maxValue(100000n),
                ),
              ),
              v.description(
                'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              ),
            ),
            'number-of-replicas': v.pipe(
              v.nullable(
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
                  v.maxValue(29n),
                ),
              ),
              v.description('The number of replicas each primary shard has.'),
            ),
            'number-of-shards': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(1024n),
              ),
              v.description('The number of primary shards that an index should have.'),
            ),
          }),
        ),
        v.description('Template settings for all new indexes'),
      ),
    ),
    'opensearch-settings': v.optional(
      v.pipe(JsonSchemaOpensearchSchema, v.description('OpenSearch-specific settings')),
    ),
    version: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('OpenSearch major version')),
    ),
    'recovery-backup-name': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Name of a backup to recover from for services that support backup names'),
      ),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
    'opensearch-dashboards': v.optional(
      v.pipe(
        v.partial(
          v.object({
            'opensearch-request-timeout': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(5000n),
                v.maxValue(120000n),
              ),
              v.description(
                'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              ),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Enable or disable OpenSearch Dashboards (default: true)'),
            ),
            'max-old-space-size': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(64n),
                v.maxValue(1024n),
              ),
              v.description(
                'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              ),
            ),
          }),
        ),
        v.description('OpenSearch Dashboards settings'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasOpensearchNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const putInstancePoolIdScaleHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    size: v.pipe(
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
      v.description('Number of managed Instances'),
    ),
  }),
  response: OperationSchema,
})

export const getInstancePoolHandler = defineHandler({
  response: v.partial(v.object({ 'instance-pools': v.array(InstancePoolSchema) })),
})

export const postInstancePoolHandler = defineHandler({
  json: v.object({
    'application-consistent-snapshot-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable application consistent snapshots')),
    ),
    'anti-affinity-groups': v.optional(
      v.pipe(
        v.pipe(
          v.array(AntiAffinityGroupRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instance Pool Anti-affinity Groups'),
      ),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Instance Pool description')),
    ),
    'public-ip-assignment': v.optional(
      v.pipe(
        v.picklist(['inet4', 'dual', 'none']),
        v.description(
          "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
        ),
      ),
    ),
    labels: v.optional(v.pipe(LabelsSchema, v.description('Instance Pool Labels'))),
    'security-groups': v.optional(
      v.pipe(
        v.pipe(
          v.array(SecurityGroupRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instance Pool Security Groups'),
      ),
    ),
    'elastic-ips': v.optional(
      v.pipe(
        v.pipe(
          v.array(ElasticIpRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instances Elastic IPs'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Instance Pool name'),
    ),
    'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instances type')),
    'min-available': v.optional(
      v.pipe(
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
        v.description('Minimum number of running Instances'),
      ),
    ),
    'private-networks': v.optional(
      v.pipe(
        v.pipe(
          v.array(PrivateNetworkRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instance Pool Private Networks'),
      ),
    ),
    template: v.pipe(TemplateRefSchema, v.description('Instances template')),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.gtValue(0n),
      ),
      v.description('Number of Instances'),
    ),
    'ssh-key': v.optional(v.pipe(SshKeyRefSchema, v.description('Instances SSH key'))),
    'instance-prefix': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        v.description('Prefix to apply to Instances names (default: pool)'),
      ),
    ),
    'user-data': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
        v.description('Instances Cloud-init user-data'),
      ),
    ),
    'deploy-target': v.optional(
      v.pipe(DeployTargetRefSchema, v.description('Deploy Target to deploy Instances on')),
    ),
    'ipv6-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.')),
    ),
    'disk-size': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(10n),
        v.maxValue(51200n),
      ),
      v.description('Instances disk size in GiB'),
    ),
    'ssh-keys': v.optional(
      v.pipe(
        v.pipe(
          v.array(SshKeyRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instances SSH Keys'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const getInstancePoolIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InstancePoolSchema,
})

export const putInstancePoolIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      'application-consistent-snapshot-enabled': v.pipe(
        v.boolean(),
        v.description('Enable application consistent snapshots'),
      ),
      'anti-affinity-groups': v.pipe(
        v.nullable(
          v.pipe(
            v.array(AntiAffinityGroupRefSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description('Instance Pool Anti-affinity Groups'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Instance Pool description'),
      ),
      'public-ip-assignment': v.pipe(
        v.picklist(['inet4', 'dual']),
        v.description('Determines public IP assignment of the Instances.'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Instance Pool Labels')),
      'security-groups': v.pipe(
        v.nullable(
          v.pipe(
            v.array(SecurityGroupRefSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description('Instance Pool Security Groups'),
      ),
      'elastic-ips': v.pipe(
        v.nullable(v.array(ElasticIpRefSchema)),
        v.description('Instances Elastic IPs'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Instance Pool name'),
      ),
      'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instances type')),
      'min-available': v.pipe(
        v.nullable(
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
        ),
        v.description('Minimum number of running Instances'),
      ),
      'private-networks': v.pipe(
        v.nullable(
          v.pipe(
            v.array(PrivateNetworkRefSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description('Instance Pool Private Networks'),
      ),
      template: v.pipe(TemplateRefSchema, v.description('Instances template')),
      'ssh-key': v.pipe(v.nullable(SshKeyRefSchema), v.description('Instances SSH key')),
      'instance-prefix': v.pipe(
        v.nullable(v.string()),
        v.description('Prefix to apply to Instances names (default: pool)'),
      ),
      'user-data': v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('Instances Cloud-init user-data'),
      ),
      'deploy-target': v.pipe(
        v.nullable(DeployTargetRefSchema),
        v.description('Instance Pool Deploy Target'),
      ),
      'ipv6-enabled': v.pipe(
        v.boolean(),
        v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
      ),
      'disk-size': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(10n),
          v.maxValue(51200n),
        ),
        v.description('Instances disk size in GiB'),
      ),
      'ssh-keys': v.pipe(
        v.nullable(
          v.pipe(
            v.array(SshKeyRefSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description('Instances SSH keys'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const deleteInstancePoolIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteInstancePoolIdFieldHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    field: v.picklist([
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
  response: OperationSchema,
})

export const putInstancePoolIdEvictHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      instances: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postInstanceIdCreateSnapshotHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getInstanceIdPasswordHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InstancePasswordSchema,
})

export const putInstanceIdResizeDiskHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    'disk-size': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(10n),
        v.maxValue(51200n),
      ),
      v.description('Instance disk size in GiB'),
    ),
  }),
  response: OperationSchema,
})

export const putInstanceIdResetPasswordHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putInstanceIdStartHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      'rescue-profile': v.pipe(
        v.picklist(['netboot-efi', 'netboot']),
        v.description('Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postInstanceIdEnableTpmHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putInstanceIdScaleHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instance Type')),
  }),
  response: OperationSchema,
})

export const putInstanceIdStopHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putInstanceIdAddProtectionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteInstanceIdFieldHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    field: v.literal('labels'),
  }),
  response: OperationSchema,
})

export const putInstanceIdRemoveProtectionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putInstanceIdResetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      template: v.pipe(TemplateRefSchema, v.description('Template to recreate Instance from')),
      'disk-size': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(10n),
          v.maxValue(51200n),
        ),
        v.description('Instance disk size in GiB'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const getInstanceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InstanceSchema,
})

export const putInstanceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Instance name'),
      ),
      'user-data': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
        v.description('Instance Cloud-init user-data (base64 encoded)'),
      ),
      'public-ip-assignment': v.pipe(
        PublicIpAssignmentSchema,
        v.description('Assign public IP to the Instance'),
      ),
      labels: v.pipe(v.nullable(LabelsSchema), v.description('Resource labels')),
      'application-consistent-snapshot-enabled': v.pipe(
        v.boolean(),
        v.description('Enable/Disable Application Consistent Snapshot for Instance'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const deleteInstanceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putInstanceIdRebootHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getInstanceHandler = defineHandler({
  query: v.partial(
    v.object({
      'manager-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'manager-type': v.literal('instance-pool'),
      'ip-address': v.string(),
      labels: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      instances: v.array(
        v.pipe(
          v.partial(
            v.object({
              'public-ip-assignment': v.pipe(
                PublicIpAssignmentSchema,
                v.description('Instance public IP assignment'),
              ),
              labels: v.pipe(LabelsSchema, v.description('Resource labels')),
              'security-groups': v.pipe(
                v.array(SecurityGroupSchema),
                v.description('Instance Security Groups'),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Instance name'),
              ),
              'instance-type': v.pipe(InstanceTypeSchema, v.description('Instance Type')),
              'private-networks': v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Private Network ID'),
                        ),
                        'mac-address': v.pipe(
                          v.string(),
                          v.description('Private Network MAC address'),
                        ),
                      }),
                    ),
                    v.description('Private Network'),
                  ),
                ),
                v.description('Instance Private Networks'),
              ),
              template: v.pipe(TemplateSchema, v.description('Instance Template')),
              state: v.pipe(InstanceStateSchema, v.description('Instance state')),
              'ssh-key': v.pipe(SshKeySchema, v.description('Instance SSH Key')),
              'mac-address': v.pipe(v.string(), v.description('Instance MAC address')),
              manager: v.pipe(ManagerSchema, v.description('Instance manager')),
              'ipv6-address': v.pipe(v.string(), v.description('Instance IPv6 address')),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Instance ID'),
              ),
              'ssh-keys': v.pipe(v.array(SshKeySchema), v.description('Instance SSH Keys')),
              'created-at': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Instance creation date'),
              ),
              'public-ip': v.pipe(
                v.pipe(v.string(), v.ipv4()),
                v.description('Instance public IPv4 address'),
              ),
            }),
          ),
          v.description('Instance'),
        ),
      ),
    }),
  ),
})

export const postInstanceHandler = defineHandler({
  json: v.object({
    'application-consistent-snapshot-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable application-consistent snapshot for the instance')),
    ),
    'anti-affinity-groups': v.optional(
      v.pipe(
        v.pipe(
          v.array(AntiAffinityGroupRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instance Anti-affinity Groups'),
      ),
    ),
    'public-ip-assignment': v.optional(
      v.pipe(PublicIpAssignmentSchema, v.description('Assign public IP to the Instance')),
    ),
    labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
    'auto-start': v.optional(
      v.pipe(v.boolean(), v.description('Start Instance on creation (default: true)')),
    ),
    'security-groups': v.optional(
      v.pipe(
        v.pipe(
          v.array(SecurityGroupRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instance Security Groups'),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Instance name'),
      ),
    ),
    'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instance Type')),
    template: v.pipe(TemplateRefSchema, v.description('Instance Template')),
    'secureboot-enabled': v.optional(v.pipe(v.boolean(), v.description('Enable secure boot'))),
    'ssh-key': v.optional(
      v.pipe(SshKeyRefSchema, v.description('Instance SSH Key'), v.metadata({ deprecated: true })),
    ),
    'user-data': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
        v.description('Instance Cloud-init user-data (base64 encoded)'),
      ),
    ),
    'tpm-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable Trusted Platform Module (TPM)')),
    ),
    'deploy-target': v.optional(
      v.pipe(DeployTargetRefSchema, v.description('Instance Deploy Target')),
    ),
    'ipv6-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.')),
    ),
    'disk-size': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(10n),
        v.maxValue(51200n),
      ),
      v.description('Instance disk size in GiB'),
    ),
    'ssh-keys': v.optional(
      v.pipe(
        v.pipe(
          v.array(SshKeyRefSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Instance SSH Keys'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const postInstanceInstanceIdRevertSnapshotHandler = defineHandler({
  param: v.object({
    'instance-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Snapshot ID'),
    ),
  }),
  response: OperationSchema,
})

export const postDbaasValkeyNameMigrationStopHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const putDbaasValkeyServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(
    v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
  ),
  response: OperationSchema,
})

export const putDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(v.object({ 'access-control': DbaasValkeyUserAccessControlSchema })),
  response: OperationSchema,
})

export const deleteDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const getDbaasValkeyNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceValkeySchema,
})

export const putDbaasValkeyNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
      migration: v.pipe(
        v.object({
          host: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Hostname or IP address of the server where to migrate data from'),
          ),
          port: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('Port number of the server where to migrate data from'),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'Password for authentication with the server where to migrate data from',
              ),
            ),
          ),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description('The server where to migrate data from is secured with SSL'),
            ),
          ),
          username: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'User name for authentication with the server where to migrate data from',
              ),
            ),
          ),
          dbname: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
              v.description('Database name for bootstrapping the initial connection'),
            ),
          ),
          'ignore-dbs': v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
              v.description(
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              ),
            ),
          ),
          method: v.optional(
            v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
          ),
        }),
        v.description('Migrate data from existing server'),
      ),
      version: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Valkey major version'),
      ),
      'valkey-settings': v.pipe(JsonSchemaValkeySchema, v.description('Valkey.conf settings')),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasValkeyNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    'valkey-settings': v.optional(
      v.pipe(JsonSchemaValkeySchema, v.description('Valkey.conf settings')),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    'fork-from-service': v.optional(
      v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
    ),
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    version: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Valkey major version')),
    ),
    'recovery-backup-name': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Name of a backup to recover from for services that support backup names'),
      ),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
    migration: v.optional(
      v.pipe(
        v.object({
          host: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Hostname or IP address of the server where to migrate data from'),
          ),
          port: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('Port number of the server where to migrate data from'),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'Password for authentication with the server where to migrate data from',
              ),
            ),
          ),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description('The server where to migrate data from is secured with SSL'),
            ),
          ),
          username: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'User name for authentication with the server where to migrate data from',
              ),
            ),
          ),
          dbname: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
              v.description('Database name for bootstrapping the initial connection'),
            ),
          ),
          'ignore-dbs': v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
              v.description(
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              ),
            ),
          ),
          method: v.optional(
            v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
          ),
        }),
        v.description('Migrate data from existing server'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasValkeyNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const putDbaasValkeyNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasValkeyServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserValkeySecretsSchema,
})

export const getDbaasValkeyServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasValkeyUsersSchema,
})

export const postDbaasValkeyServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({
    username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
    'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
  }),
  response: OperationSchema,
})

export const getReverseDnsElasticIpIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ReverseDnsRecordSchema,
})

export const postReverseDnsElasticIpIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({ 'domain-name': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)) }),
  ),
  response: OperationSchema,
})

export const deleteReverseDnsElasticIpIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getReverseDnsInstanceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ReverseDnsRecordSchema,
})

export const postReverseDnsInstanceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({ 'domain-name': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)) }),
  ),
  response: OperationSchema,
})

export const deleteReverseDnsInstanceIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getAntiAffinityGroupHandler = defineHandler({
  response: v.partial(v.object({ 'anti-affinity-groups': v.array(AntiAffinityGroupSchema) })),
})

export const postAntiAffinityGroupHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Anti-affinity Group name'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Anti-affinity Group description'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const getAntiAffinityGroupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AntiAffinityGroupSchema,
})

export const deleteAntiAffinityGroupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getUsageReportHandler = defineHandler({
  query: v.partial(v.object({ period: v.string() })),
  response: v.partial(
    v.object({
      usage: v.array(
        v.pipe(
          v.partial(
            v.object({
              from: v.pipe(
                v.string(),
                v.description('Period Start Date'),
                v.metadata({ readOnly: true }),
              ),
              to: v.pipe(
                v.string(),
                v.description('Period End Date'),
                v.metadata({ readOnly: true }),
              ),
              product: v.pipe(v.string(), v.description('Product'), v.metadata({ readOnly: true })),
              variable: v.pipe(
                v.string(),
                v.description('Variable'),
                v.metadata({ readOnly: true }),
              ),
              description: v.pipe(
                v.string(),
                v.description('Description'),
                v.metadata({ readOnly: true }),
              ),
              quantity: v.pipe(
                v.string(),
                v.description('Quantity'),
                v.metadata({ readOnly: true }),
              ),
              unit: v.pipe(v.string(), v.description('Unit'), v.metadata({ readOnly: true })),
            }),
          ),
          v.description('Usage'),
        ),
      ),
    }),
  ),
})

export const getEventHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(EventSchema),
})

export const deleteSecurityGroupIdRulesRuleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'rule-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getSecurityGroupHandler = defineHandler({
  query: v.partial(v.object({ visibility: v.picklist(['private', 'public']) })),
  response: v.partial(v.object({ 'security-groups': v.array(SecurityGroupSchema) })),
})

export const postSecurityGroupHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Security Group name'),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Security Group description')),
    ),
  }),
  response: OperationSchema,
})

export const getSecurityGroupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SecurityGroupSchema,
})

export const deleteSecurityGroupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putSecurityGroupIdAttachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ instance: v.pipe(InstanceSchema, v.description('Compute instance')) }),
  response: OperationSchema,
})

export const postSecurityGroupIdRulesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    'flow-direction': v.pipe(
      v.picklist(['ingress', 'egress']),
      v.description('Network flow direction to match'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Security Group rule description'),
      ),
    ),
    network: v.optional(v.pipe(v.string(), v.description('CIDR-formatted network allowed'))),
    'security-group': v.optional(
      v.pipe(SecurityGroupResourceSchema, v.description('Security Group allowed')),
    ),
    protocol: v.pipe(
      v.picklist(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6']),
      v.description('Network protocol'),
    ),
    icmp: v.optional(
      v.pipe(
        v.partial(
          v.object({
            code: v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-1n),
                v.maxValue(254n),
              ),
            ),
            type: v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-1n),
                v.maxValue(254n),
              ),
            ),
          }),
        ),
        v.description('ICMP details (default: -1 (ANY))'),
      ),
    ),
    'start-port': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description('Start port of the range'),
      ),
    ),
    'end-port': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(65535n),
        ),
        v.description('End port of the range'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const putSecurityGroupIdRemoveSourceHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ cidr: v.pipe(v.string(), v.description('CIDR-formatted network to remove')) }),
  response: OperationSchema,
})

export const putSecurityGroupIdDetachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ instance: v.pipe(InstanceSchema, v.description('Compute instance')) }),
  response: OperationSchema,
})

export const putSecurityGroupIdAddSourceHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ cidr: v.pipe(v.string(), v.description('CIDR-formatted network to add')) }),
  response: OperationSchema,
})

export const putDbaasGrafanaNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasGrafanaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserGrafanaSecretsSchema,
})

export const putDbaasGrafanaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(
    v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
  ),
  response: OperationSchema,
})

export const getDbaasGrafanaNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceGrafanaSchema,
})

export const putDbaasGrafanaNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      'grafana-settings': v.pipe(
        JsonSchemaGrafanaSchema,
        v.description('Grafana specific settings'),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description('Allowed CIDR address blocks for incoming connections'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasGrafanaNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    'fork-from-service': v.optional(
      v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
    ),
    'grafana-settings': v.optional(
      v.pipe(JsonSchemaGrafanaSchema, v.description('Grafana specific settings')),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Allowed CIDR address blocks for incoming connections'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasGrafanaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const postKmsKeyIdDisableKeyRotationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DisableKmsKeyRotationResponseSchema,
})

export const getKmsKeyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GetKmsKeyResponseSchema,
})

export const postKmsKeyIdEnableHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SuccessResponseSchema,
})

export const getKmsKeyIdListKeyRotationsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ListKmsKeyRotationsResponseSchema,
})

export const postKmsKeyIdEnableKeyRotationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: EnableKmsKeyRotationRequestSchema,
  response: EnableKmsKeyRotationResponseSchema,
})

export const postKmsKeyIdRotateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RotateKmsKeyResponseSchema,
})

export const postKmsKeyIdDecryptHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DecryptRequestSchema,
  response: DecryptResponseSchema,
})

export const postKmsKeyIdDisableHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SuccessResponseSchema,
})

export const postKmsKeyIdEncryptHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: EncryptRequestSchema,
  response: EncryptResponseSchema,
})

export const getKmsKeyHandler = defineHandler({ response: ListKmsKeysResponseSchema })

export const postKmsKeyHandler = defineHandler({
  json: CreateKmsKeyRequestSchema,
  response: CreateKmsKeyResponseSchema,
})

export const postKmsKeyIdScheduleDeletionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ScheduleKmsKeyDeletionRequestSchema,
  response: ScheduleKmsKeyDeletionResponseSchema,
})

export const postKmsKeyIdReEncryptHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ReEncryptRequestSchema,
  response: ReEncryptResponseSchema,
})

export const postKmsKeyIdReplicateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ReplicateKmsKeyRequestSchema,
  response: SuccessResponseSchema,
})

export const postKmsKeyIdCancelDeletionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SuccessResponseSchema,
})

export const postKmsKeyIdGenerateDataKeyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: GenerateDataKeyRequestSchema,
  response: GenerateDataKeyResponseSchema,
})

export const postDbaasPostgresServiceUpgradeCheckHandler = defineHandler({
  param: v.object({ service: DbaasServiceNameSchema }),
  json: v.object({
    'target-version': v.pipe(
      DbaasPgTargetVersionsSchema,
      v.description('Target version for upgrade'),
    ),
  }),
  response: DbaasTaskSchema,
})

export const postDbaasPostgresServiceNameConnectionPoolHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({
    name: v.pipe(DbaasPgPoolNameSchema, v.description('Connection pool name')),
    'database-name': v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
    mode: v.optional(v.pipe(EnumPgPoolModeSchema, v.description('PGBouncer pool mode'))),
    size: v.optional(
      v.pipe(
        DbaasPgPoolSizeSchema,
        v.description("Size of PGBouncer's PostgreSQL side connection pool"),
      ),
    ),
    username: v.optional(v.pipe(DbaasPgPoolUsernameSchema, v.description('Pool username'))),
  }),
  response: OperationSchema,
})

export const deleteDbaasPostgresServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: v.object({
    'service-name': DbaasServiceNameSchema,
    'database-name': DbaasPgDatabaseNameSchema,
  }),
  response: OperationSchema,
})

export const postDbaasPostgresNameMigrationStopHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const postDbaasPostgresServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({
    username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
    'allow-replication': v.optional(v.boolean()),
  }),
  response: OperationSchema,
})

export const postDbaasPostgresServiceNameDatabaseHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({
    'database-name': v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
    'lc-collate': v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Default string sort order (LC_COLLATE) for PostgreSQL database'),
      ),
    ),
    'lc-ctype': v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Default character classification (LC_CTYPE) for PostgreSQL database'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasPostgresServiceNameUserUsernameHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const putDbaasPostgresServiceNameUserUsernameAllowReplicationHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(v.object({ 'allow-replication': v.boolean() })),
  response: DbaasPostgresUsersSchema,
})

export const putDbaasPostgresNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const putDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: v.object({
    'service-name': DbaasServiceNameSchema,
    'connection-pool-name': DbaasPgPoolNameSchema,
  }),
  json: v.partial(
    v.object({
      'database-name': v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
      mode: v.pipe(EnumPgPoolModeSchema, v.description('PGBouncer pool mode')),
      size: v.pipe(
        DbaasPgPoolSizeSchema,
        v.description("Size of PGBouncer's PostgreSQL side connection pool"),
      ),
      username: v.pipe(DbaasPgPoolUsernameSchema, v.description('Pool username')),
    }),
  ),
  response: OperationSchema,
})

export const deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: v.object({
    'service-name': DbaasServiceNameSchema,
    'connection-pool-name': DbaasPgPoolNameSchema,
  }),
  response: OperationSchema,
})

export const getDbaasPostgresServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserPostgresSecretsSchema,
})

export const getDbaasPostgresNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServicePgSchema,
})

export const putDbaasPostgresNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      'pgbouncer-settings': v.pipe(
        JsonSchemaPgbouncerSchema,
        v.description('PGBouncer connection pooling settings'),
      ),
      'backup-schedule': v.partial(
        v.object({
          'backup-hour': v.pipe(
            v.nullable(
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
                v.maxValue(23n),
              ),
            ),
            v.description(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
          'backup-minute': v.pipe(
            v.nullable(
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
                v.maxValue(59n),
              ),
            ),
            v.description(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
        }),
      ),
      variant: v.pipe(
        EnumPgVariantSchema,
        v.description(
          'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        ),
      ),
      'timescaledb-settings': v.pipe(
        JsonSchemaTimescaledbSchema,
        v.description('TimescaleDB extension configuration values'),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      'pgaudit-settings': v.pipe(JsonSchemaPgauditSchema, v.description('PGAudit settings')),
      'synchronous-replication': v.pipe(
        EnumPgSynchronousReplicationSchema,
        v.description(
          'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        ),
      ),
      'pglookout-settings': v.pipe(JsonSchemaPglookoutSchema, v.description('PGLookout settings')),
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      version: v.pipe(v.string(), v.description('Version')),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'work-mem': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1024n),
        ),
        v.description(
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        ),
      ),
      'shared-buffers-percentage': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(20n),
          v.maxValue(60n),
        ),
        v.description(
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        ),
      ),
      'pg-settings': v.pipe(JsonSchemaPgSchema, v.description('PostgreSQL-specific settings')),
      migration: v.pipe(
        v.object({
          host: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Hostname or IP address of the server where to migrate data from'),
          ),
          port: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('Port number of the server where to migrate data from'),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'Password for authentication with the server where to migrate data from',
              ),
            ),
          ),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description('The server where to migrate data from is secured with SSL'),
            ),
          ),
          username: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'User name for authentication with the server where to migrate data from',
              ),
            ),
          ),
          dbname: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
              v.description('Database name for bootstrapping the initial connection'),
            ),
          ),
          'ignore-dbs': v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
              v.description(
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              ),
            ),
          ),
          method: v.optional(
            v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
          ),
        }),
        v.description('Migrate data from existing server'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasPostgresNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    'pgbouncer-settings': v.optional(
      v.pipe(JsonSchemaPgbouncerSchema, v.description('PGBouncer connection pooling settings')),
    ),
    'backup-schedule': v.optional(
      v.partial(
        v.object({
          'backup-hour': v.pipe(
            v.nullable(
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
                v.maxValue(23n),
              ),
            ),
            v.description(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
          'backup-minute': v.pipe(
            v.nullable(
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
                v.maxValue(59n),
              ),
            ),
            v.description(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
        }),
      ),
    ),
    variant: v.optional(
      v.pipe(
        EnumPgVariantSchema,
        v.description(
          'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        ),
      ),
    ),
    integrations: v.optional(
      v.pipe(
        v.array(
          v.object({
            type: v.pipe(v.literal('read_replica'), v.description('Integration type')),
            'source-service': v.optional(
              v.pipe(DbaasServiceNameSchema, v.description('A source service')),
            ),
            'dest-service': v.optional(
              v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
            ),
            settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
          }),
        ),
        v.description('Service integrations to be enabled when creating the service.'),
      ),
    ),
    'timescaledb-settings': v.optional(
      v.pipe(
        JsonSchemaTimescaledbSchema,
        v.description('TimescaleDB extension configuration values'),
      ),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    'pgaudit-settings': v.optional(
      v.pipe(JsonSchemaPgauditSchema, v.description('PGAudit settings')),
    ),
    'fork-from-service': v.optional(
      v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
    ),
    'synchronous-replication': v.optional(
      v.pipe(
        EnumPgSynchronousReplicationSchema,
        v.description(
          'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        ),
      ),
    ),
    'recovery-backup-time': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'ISO time of a backup to recover from for services that support arbitrary times',
        ),
      ),
    ),
    'pglookout-settings': v.optional(
      v.pipe(JsonSchemaPglookoutSchema, v.description('PGLookout settings')),
    ),
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    'admin-username': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description(
          'Custom username for admin user. This must be set only when a new service is being created.',
        ),
      ),
    ),
    version: v.optional(
      v.pipe(DbaasPgTargetVersionsSchema, v.description('PostgreSQL major version')),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
    'work-mem': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1024n),
        ),
        v.description(
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        ),
      ),
    ),
    'shared-buffers-percentage': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(20n),
          v.maxValue(60n),
        ),
        v.description(
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        ),
      ),
    ),
    'pg-settings': v.optional(
      v.pipe(JsonSchemaPgSchema, v.description('PostgreSQL-specific settings')),
    ),
    'admin-password': v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(8), v.maxCodePoints(256)),
        v.description(
          'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
        ),
      ),
    ),
    migration: v.optional(
      v.pipe(
        v.object({
          host: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Hostname or IP address of the server where to migrate data from'),
          ),
          port: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('Port number of the server where to migrate data from'),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'Password for authentication with the server where to migrate data from',
              ),
            ),
          ),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description('The server where to migrate data from is secured with SSL'),
            ),
          ),
          username: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'User name for authentication with the server where to migrate data from',
              ),
            ),
          ),
          dbname: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
              v.description('Database name for bootstrapping the initial connection'),
            ),
          ),
          'ignore-dbs': v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
              v.description(
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              ),
            ),
          ),
          method: v.optional(
            v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
          ),
        }),
        v.description('Migrate data from existing server'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasPostgresNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const putDbaasPostgresServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(
    v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
  ),
  response: OperationSchema,
})

export const putDbaasMysqlServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(
    v.object({
      password: v.pipe(DbaasMysqlUserPasswordSchema, v.description('New password')),
      authentication: v.pipe(
        EnumMysqlAuthenticationPluginSchema,
        v.description('Authentication method'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const getDbaasMysqlNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceMysqlSchema,
})

export const putDbaasMysqlNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      'backup-schedule': v.partial(
        v.object({
          'backup-hour': v.pipe(
            v.nullable(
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
                v.maxValue(23n),
              ),
            ),
            v.description(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
          'backup-minute': v.pipe(
            v.nullable(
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
                v.maxValue(59n),
              ),
            ),
            v.description(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
        }),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      'mysql-settings': v.pipe(JsonSchemaMysqlSchema, v.description('MySQL-specific settings')),
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      version: v.pipe(v.string(), v.description('MySQL version')),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      migration: v.pipe(
        v.object({
          host: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Hostname or IP address of the server where to migrate data from'),
          ),
          port: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('Port number of the server where to migrate data from'),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'Password for authentication with the server where to migrate data from',
              ),
            ),
          ),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description('The server where to migrate data from is secured with SSL'),
            ),
          ),
          username: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'User name for authentication with the server where to migrate data from',
              ),
            ),
          ),
          dbname: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
              v.description('Database name for bootstrapping the initial connection'),
            ),
          ),
          'ignore-dbs': v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
              v.description(
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              ),
            ),
          ),
          method: v.optional(
            v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
          ),
        }),
        v.description('Migrate data from existing server'),
      ),
      'binlog-retention-period': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(600n),
          v.maxValue(86400n),
        ),
        v.description(
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
        ),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasMysqlNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    'backup-schedule': v.optional(
      v.partial(
        v.object({
          'backup-hour': v.pipe(
            v.nullable(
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
                v.maxValue(23n),
              ),
            ),
            v.description(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
          'backup-minute': v.pipe(
            v.nullable(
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
                v.maxValue(59n),
              ),
            ),
            v.description(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          ),
        }),
      ),
    ),
    integrations: v.optional(
      v.pipe(
        v.array(
          v.object({
            type: v.pipe(v.literal('read_replica'), v.description('Integration type')),
            'source-service': v.optional(
              v.pipe(DbaasServiceNameSchema, v.description('A source service')),
            ),
            'dest-service': v.optional(
              v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
            ),
            settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
          }),
        ),
        v.description('Service integrations to be enabled when creating the service.'),
      ),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    'fork-from-service': v.optional(
      v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
    ),
    'recovery-backup-time': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'ISO time of a backup to recover from for services that support arbitrary times',
        ),
      ),
    ),
    'mysql-settings': v.optional(
      v.pipe(JsonSchemaMysqlSchema, v.description('MySQL-specific settings')),
    ),
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    'admin-username': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description(
          'Custom username for admin user. This must be set only when a new service is being created.',
        ),
      ),
    ),
    version: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('MySQL major version')),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
    'admin-password': v.optional(
      v.pipe(
        DbaasMysqlUserPasswordSchema,
        v.description(
          'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
        ),
      ),
    ),
    migration: v.optional(
      v.pipe(
        v.object({
          host: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Hostname or IP address of the server where to migrate data from'),
          ),
          port: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('Port number of the server where to migrate data from'),
          ),
          password: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'Password for authentication with the server where to migrate data from',
              ),
            ),
          ),
          ssl: v.optional(
            v.pipe(
              v.boolean(),
              v.description('The server where to migrate data from is secured with SSL'),
            ),
          ),
          username: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'User name for authentication with the server where to migrate data from',
              ),
            ),
          ),
          dbname: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
              v.description('Database name for bootstrapping the initial connection'),
            ),
          ),
          'ignore-dbs': v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
              v.description(
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              ),
            ),
          ),
          method: v.optional(
            v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
          ),
        }),
        v.description('Migrate data from existing server'),
      ),
    ),
    'binlog-retention-period': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(600n),
          v.maxValue(86400n),
        ),
        v.description(
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
        ),
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasMysqlNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const postDbaasMysqlServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({
    username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
    authentication: v.optional(
      v.pipe(EnumMysqlAuthenticationPluginSchema, v.description('Authentication option')),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasMysqlServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: v.object({
    'service-name': DbaasServiceNameSchema,
    'database-name': DbaasMysqlDatabaseNameSchema,
  }),
  response: OperationSchema,
})

export const putDbaasMysqlNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasMysqlServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserMysqlSecretsSchema,
})

export const putDbaasMysqlNameEnableWritesHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const postDbaasMysqlNameMigrationStopHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const deleteDbaasMysqlServiceNameUserUsernameHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const postDbaasMysqlServiceNameDatabaseHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({
    'database-name': v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
  }),
  response: OperationSchema,
})

export const getAiHelpInferenceEngineParametersHandler = defineHandler({
  query: v.partial(v.object({ version: v.string() })),
  response: GetInferenceEngineHelpResponseSchema,
})

export const getAiModelHandler = defineHandler({ response: ListModelsResponseSchema })

export const postAiModelHandler = defineHandler({
  json: CreateModelRequestSchema,
  response: OperationSchema,
})

export const postAiDeploymentIdScaleHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ScaleDeploymentRequestSchema,
  response: OperationSchema,
})

export const getAiDeploymentHandler = defineHandler({
  query: v.partial(v.object({ visibility: v.string() })),
  response: ListDeploymentsResponseSchema,
})

export const postAiDeploymentHandler = defineHandler({
  json: CreateDeploymentRequestSchema,
  response: OperationSchema,
})

export const getAiApiKeyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GetAiApiKeyResponseSchema,
})

export const deleteAiApiKeyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const patchAiApiKeyIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateAiApiKeyRequestSchema,
  response: UpdateAiApiKeyResponseSchema,
})

export const postAiApiKeyIdRotateHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RotateAiApiKeyResponseSchema,
})

export const getAiDeploymentIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GetDeploymentResponseSchema,
})

export const deleteAiDeploymentIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const patchAiDeploymentIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateDeploymentRequestSchema,
  response: OperationSchema,
})

export const getAiInstanceTypeHandler = defineHandler({
  response: ListAiInstanceTypesResponseSchema,
})

export const getAiModelIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GetModelResponseSchema,
})

export const deleteAiModelIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getAiApiKeyIdRevealHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RevealAiApiKeyResponseSchema,
})

export const getAiApiKeyHandler = defineHandler({ response: ListAiApiKeysResponseSchema })

export const postAiApiKeyHandler = defineHandler({
  json: CreateAiApiKeyRequestSchema,
  response: CreateAiApiKeyResponseSchema,
})

export const getAiQuotaHandler = defineHandler({ response: OrgConsumptionQuotaResponseSchema })

export const getAiDeploymentIdApiKeyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RevealDeploymentApiKeyResponseSchema,
})

export const getAiDeploymentIdLogsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      stream: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tail: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: GetDeploymentLogsResponseSchema,
})

export const putPrivateNetworkIdAttachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    ip: v.optional(
      v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Static IP address lease for the corresponding network interface'),
      ),
    ),
    instance: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Instance ID'),
          ),
        }),
      ),
      v.description('Compute instance'),
    ),
  }),
  response: OperationSchema,
})

export const putPrivateNetworkIdUpdateIpHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      ip: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Static IP address lease for the corresponding network interface'),
      ),
      instance: v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Instance ID'),
        ),
      }),
    }),
  ),
  response: OperationSchema,
})

export const getPrivateNetworkHandler = defineHandler({
  response: v.partial(v.object({ 'private-networks': v.array(PrivateNetworkSchema) })),
})

export const postPrivateNetworkHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Private Network name'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Private Network description'),
      ),
    ),
    netmask: v.optional(
      v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
    ),
    'start-ip': v.optional(
      v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
    ),
    'end-ip': v.optional(
      v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
    ),
    labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
    options: v.optional(v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options'))),
  }),
  response: OperationSchema,
})

export const putPrivateNetworkIdDetachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ instance: v.pipe(InstanceSchema, v.description('Compute instance')) }),
  response: OperationSchema,
})

export const getPrivateNetworkIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PrivateNetworkSchema,
})

export const putPrivateNetworkIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Private Network name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Private Network description'),
      ),
      netmask: v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
      'start-ip': v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Private Network start IP address'),
      ),
      'end-ip': v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('Private Network end IP address'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      options: v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options')),
    }),
  ),
  response: OperationSchema,
})

export const deletePrivateNetworkIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const deletePrivateNetworkIdFieldHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    field: v.literal('labels'),
  }),
  response: OperationSchema,
})

export const postIamRoleIdAssumeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    ttl: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.gtValue(0n),
      ),
      v.description(
        'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      key: v.string(),
      name: v.string(),
      'org-id': v.string(),
      'role-id': v.string(),
      secret: v.string(),
      'expires-at': v.string(),
    }),
  ),
})

export const getIamRoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: IamRoleSchema,
})

export const putIamRoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('IAM Role description'),
      ),
      permissions: v.pipe(
        v.pipe(
          v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('IAM Role permissions'),
      ),
      labels: v.pipe(LabelsSchema, v.description('IAM Role labels')),
      'max-session-ttl': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
      ),
      'assume-role-policy': v.pipe(
        IamAssumeRolePolicySchema,
        v.description('IAM Assume role policy'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const deleteIamRoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putIamRoleIdPolicyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: IamPolicySchema,
  response: OperationSchema,
})

export const getIamRoleHandler = defineHandler({
  response: v.partial(v.object({ 'iam-roles': v.array(IamRoleSchema) })),
})

export const postIamRoleHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(191)),
      v.description('IAM Role name'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('IAM Role description'),
      ),
    ),
    permissions: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('IAM Role permissions'),
      ),
    ),
    editable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
        ),
      ),
    ),
    labels: v.optional(v.pipe(LabelsSchema, v.description('IAM Role labels'))),
    policy: v.optional(v.pipe(IamPolicySchema, v.description('IAM Role policy'))),
    'assume-role-policy': v.optional(
      v.pipe(IamAssumeRolePolicySchema, v.description('IAM Assume role policy')),
    ),
    'max-session-ttl': v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const putVpcVpcIdSubnetSubnetIdAttachHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'subnet-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    instance: v.pipe(InstanceRefSchema, v.description('Compute instance')),
    ipv4: v.optional(v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Instance IPv4'))),
  }),
  response: OperationSchema,
})

export const getVpcVpcIdRouteHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ routes: v.array(ListRouteEntrySchema) })),
})

export const getVpcHandler = defineHandler({
  response: v.partial(v.object({ vpcs: v.array(ListVpcEntrySchema) })),
})

export const postVpcHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('VPC name'),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('VPC description')),
    ),
    labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
  }),
  response: OperationSchema,
})

export const getVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'subnet-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ routes: v.array(ListRouteEntrySchema) })),
})

export const postVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'subnet-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Route description')),
    ),
    destination: v.pipe(v.string(), v.description('Route destination CIDR')),
    target: v.pipe(v.string(), v.description('Route target')),
  }),
  response: RouteSchema,
})

export const getVpcVpcIdSubnetHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ subnets: v.array(ListSubnetEntrySchema) })),
})

export const postVpcVpcIdSubnetHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Subnet name'),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Subnet description')),
    ),
    labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
    addressfamily: v.pipe(v.literal('inet4'), v.description('Subnet address family')),
    'address-space': v.pipe(v.literal('private'), v.description('Subnet address space')),
    'ipv4-block': v.optional(v.pipe(v.string(), v.description('Subnet ipv4 CIDR'))),
  }),
  response: OperationSchema,
})

export const deleteVpcVpcIdSubnetSubnetIdRouteIdHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'subnet-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EmptySchema,
})

export const getVpcVpcIdSubnetIdHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SubnetSchema,
})

export const putVpcVpcIdSubnetIdHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        v.description('Subnet name'),
      ),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
        v.description('Subnet description'),
      ),
      labels: v.pipe(v.nullable(LabelsSchema), v.description('Resource labels')),
      'ipv4-block': v.pipe(v.nullable(v.string()), v.description('Subnet CIDR')),
    }),
  ),
  response: SubnetSchema,
})

export const deleteVpcVpcIdSubnetIdHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EmptySchema,
})

export const putVpcVpcIdSubnetSubnetIdDetachHandler = defineHandler({
  param: v.object({
    'vpc-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'subnet-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ instance: v.pipe(InstanceRefSchema, v.description('Compute instance')) }),
  response: OperationSchema,
})

export const getVpcIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: VpcSchema,
})

export const putVpcIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        v.description('VPC name'),
      ),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
        v.description('VPC description'),
      ),
      labels: v.pipe(v.nullable(LabelsSchema), v.description('Resource labels')),
    }),
  ),
  response: VpcSchema,
})

export const deleteVpcIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EmptySchema,
})

export const putDbaasThanosNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasThanosServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserThanosSecretsSchema,
})

export const getDbaasThanosNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceThanosSchema,
})

export const putDbaasThanosNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description('Allowed CIDR address blocks for incoming connections'),
      ),
      'thanos-settings': v.pipe(JsonSchemaThanosSchema, v.description('Thanos specific settings')),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasThanosNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Allowed CIDR address blocks for incoming connections'),
      ),
    ),
    'thanos-settings': v.optional(
      v.pipe(JsonSchemaThanosSchema, v.description('Thanos specific settings')),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasThanosNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const getDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasEndpointElasticsearchOutputSchema,
})

export const putDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DbaasEndpointElasticsearchInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointElasticsearchNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DbaasEndpointElasticsearchInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasServiceTypeHandler = defineHandler({
  response: v.partial(v.object({ 'dbaas-service-types': v.array(DbaasServiceTypeSchema) })),
})

export const getDbaasServiceTypeServiceTypeNameHandler = defineHandler({
  param: v.object({ 'service-type-name': v.string() }),
  response: DbaasServiceTypeSchema,
})

export const getInstanceTypeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InstanceTypeSchema,
})

export const getInstanceTypeHandler = defineHandler({
  response: v.partial(v.object({ 'instance-types': v.array(InstanceTypeSchema) })),
})

export const getDbaasClickhouseNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceClickhouseSchema,
})

export const putDbaasClickhouseNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      version: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('ClickHouse major version'),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
      'clickhouse-settings': v.pipe(
        JsonSchemaClickhouseSchema,
        v.description('ClickHouse-specific settings'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasClickhouseNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    version: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
    ),
    'clickhouse-settings': v.optional(
      v.pipe(JsonSchemaClickhouseSchema, v.description('ClickHouse-specific settings')),
    ),
    'fork-from-service': v.optional(
      v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
    ),
    'recovery-backup-name': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Name of a backup to recover from for services that support backup names'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasClickhouseNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const getDbaasClickhouseServiceNameRoleHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasClickhouseRolesSchema,
})

export const deleteDbaasClickhouseServiceNameRoleRoleUuidHandler = defineHandler({
  param: v.object({
    'service-name': DbaasServiceNameSchema,
    'role-uuid': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putDbaasClickhouseServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(
    v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
  ),
  response: DbaasUserClickhouseSecretsSchema,
})

export const getDbaasClickhouseServiceNameAclConfigHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasClickhouseAclConfigSchema,
})

export const getDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasClickhouseUsersSchema,
})

export const postDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({
    username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
    password: v.optional(v.pipe(DbaasUserPasswordSchema, v.description('Password'))),
    roles: v.optional(
      v.pipe(
        v.array(DbaasClickhouseUserRoleInputSchema),
        v.description('ClickHouse roles to grant to the user'),
      ),
    ),
  }),
  response: DbaasUserClickhouseSecretsSchema,
})

export const getDbaasClickhouseServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserClickhouseSecretsSchema,
})

export const deleteDbaasClickhouseServiceNameUserUserUuidHandler = defineHandler({
  param: v.object({
    'service-name': DbaasServiceNameSchema,
    'user-uuid': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putDbaasClickhouseNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getSksTemplateKubeVersionVariantHandler = defineHandler({
  param: v.object({ 'kube-version': v.string(), variant: v.picklist(['standard', 'nvidia']) }),
  response: v.partial(
    v.object({
      'active-template': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getDbaasServiceHandler = defineHandler({
  response: v.partial(v.object({ 'dbaas-services': v.array(DbaasServiceCommonSchema) })),
})

export const deleteDbaasServiceNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const getElasticIpHandler = defineHandler({
  response: v.partial(v.object({ 'elastic-ips': v.array(ElasticIpSchema) })),
})

export const postElasticIpHandler = defineHandler({
  json: v.partial(
    v.object({
      addressfamily: v.pipe(
        v.picklist(['inet4', 'inet6']),
        v.description('Elastic IP address family (default: :inet4)'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Elastic IP description'),
      ),
      healthcheck: v.pipe(ElasticIpHealthcheckSchema, v.description('Elastic IP healthcheck')),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
    }),
  ),
  response: OperationSchema,
})

export const deleteElasticIpIdFieldHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    field: v.literal('description'),
  }),
  response: OperationSchema,
})

export const putElasticIpIdDetachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ instance: v.pipe(InstanceRefSchema, v.description('Compute instance')) }),
  response: OperationSchema,
})

export const putElasticIpIdAttachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ instance: v.pipe(InstanceRefSchema, v.description('Compute instance')) }),
  response: OperationSchema,
})

export const getElasticIpIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ElasticIpSchema,
})

export const putElasticIpIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Elastic IP description'),
      ),
      healthcheck: v.pipe(ElasticIpHealthcheckSchema, v.description('Elastic IP healthcheck')),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
    }),
  ),
  response: OperationSchema,
})

export const deleteElasticIpIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getZoneHandler = defineHandler({
  response: v.partial(v.object({ zones: v.array(ZoneSchema) })),
})

export const postDbaasExternalEndpointRsyslogNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DbaasEndpointRsyslogInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasExternalEndpointRsyslogOutputSchema,
})

export const putDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DbaasEndpointRsyslogInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const postSksClusterKubeconfigIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SksKubeconfigRequestSchema,
  response: v.partial(v.object({ kubeconfig: v.string() })),
})

export const getDnsDomainDomainIdRecordHandler = defineHandler({
  param: v.object({
    'domain-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ 'dns-domain-records': v.array(DnsDomainRecordSchema) })),
})

export const postDnsDomainDomainIdRecordHandler = defineHandler({
  param: v.object({
    'domain-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    name: v.pipe(v.string(), v.description('DNS domain record name')),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('DNS domain record type'),
    ),
    content: v.pipe(v.string(), v.description('DNS domain record content')),
    ttl: v.optional(
      v.pipe(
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
        v.description('DNS domain record TTL'),
      ),
    ),
    priority: v.optional(
      v.pipe(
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
        v.description('DNS domain record priority'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const getDnsDomainHandler = defineHandler({
  response: v.partial(v.object({ 'dns-domains': v.array(DnsDomainSchema) })),
})

export const postDnsDomainHandler = defineHandler({
  json: v.pipe(
    v.partial(v.object({ 'unicode-name': v.pipe(v.string(), v.description('Domain name')) })),
    v.description('DNS Domain'),
  ),
  response: OperationSchema,
})

export const getDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: v.object({
    'domain-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'record-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DnsDomainRecordSchema,
})

export const putDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: v.object({
    'domain-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'record-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('DNS domain record name')),
      content: v.pipe(v.string(), v.description('DNS domain record content')),
      ttl: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('DNS domain record TTL'),
      ),
      priority: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('DNS domain record priority'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const deleteDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: v.object({
    'domain-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'record-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getDnsDomainIdZoneHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ 'zone-file': v.string() })),
})

export const getDnsDomainIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DnsDomainSchema,
})

export const deleteDnsDomainIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getDbaasCaCertificateHandler = defineHandler({
  response: v.partial(v.object({ certificate: v.string() })),
})

export const getDbaasSettingsGrafanaHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          grafana: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('Grafana configuration values'),
          ),
        }),
      ),
    }),
  ),
})

export const postEnvironmentalImpactEstimateHandler = defineHandler({
  json: v.object({ sku: v.string(), metadata: v.optional(v.object({})) }),
  response: v.object({ impact: v.record(v.string(), ImpactValueWithUnitSchema) }),
})

export const getEnvironmentalImpactReportHandler = defineHandler({
  query: v.partial(v.object({ from: v.string(), to: v.string() })),
  response: ImpactBreakdownSchema,
})

export const getDeployTargetHandler = defineHandler({
  response: v.partial(v.object({ 'deploy-targets': v.array(DeployTargetSchema) })),
})

export const getDeployTargetIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DeployTargetSchema,
})

export const getLiveBalanceHandler = defineHandler({ response: LiveBalanceSchema })

export const putBlockStorageIdAttachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    instance: v.pipe(
      InstanceRefSchema,
      v.description(
        'Instance to attach to, this can only be done if the volume is not currently attached',
      ),
    ),
  }),
  response: OperationSchema,
})

export const getBlockStorageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BlockStorageVolumeSchema,
})

export const putBlockStorageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Volume name'),
      ),
      labels: v.pipe(v.nullable(LabelsSchema), v.description('Resource labels')),
    }),
  ),
  response: OperationSchema,
})

export const deleteBlockStorageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const postBlockStorageIdCreateSnapshotHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Snapshot name'),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
    }),
  ),
  response: OperationSchema,
})

export const putBlockStorageIdResizeVolumeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.gtValue(0n),
      ),
      v.description('Volume size in GiB'),
    ),
  }),
  response: BlockStorageVolumeSchema,
})

export const putBlockStorageIdDetachHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getBlockStorageHandler = defineHandler({
  query: v.partial(
    v.object({
      'instance-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.partial(v.object({ 'block-storage-volumes': v.array(BlockStorageVolumeSchema) })),
})

export const postBlockStorageHandler = defineHandler({
  json: v.partial(
    v.object({
      name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Volume name')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description(
          'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
        ),
      ),
      labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      'block-storage-snapshot': v.pipe(
        BlockStorageSnapshotRefSchema,
        v.description('Block storage snapshot'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const getDbaasKafkaNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceKafkaSchema,
})

export const putDbaasKafkaNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.partial(
    v.object({
      'authentication-methods': v.pipe(
        v.partial(
          v.object({
            certificate: v.pipe(
              v.boolean(),
              v.description('Enable certificate/SSL authentication'),
            ),
            sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
          }),
        ),
        v.description('Kafka authentication methods'),
      ),
      'kafka-rest-enabled': v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
      'kafka-connect-enabled': v.pipe(
        v.boolean(),
        v.description(
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        ),
      ),
      'ip-filter': v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
      'schema-registry-settings': v.pipe(
        JsonSchemaSchemaRegistrySchema,
        v.description('Schema Registry configuration'),
      ),
      'kafka-rest-settings': v.pipe(
        JsonSchemaKafkaRestSchema,
        v.description('Kafka REST configuration'),
      ),
      'termination-protection': v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
      'kafka-connect-settings': v.pipe(
        JsonSchemaKafkaConnectSchema,
        v.description('Kafka Connect configuration values'),
      ),
      maintenance: v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
      'kafka-settings': v.pipe(JsonSchemaKafkaSchema, v.description('Kafka-specific settings')),
      'schema-registry-enabled': v.pipe(
        v.boolean(),
        v.description('Enable Schema-Registry service'),
      ),
      version: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kafka major version')),
      plan: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Subscription plan'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postDbaasKafkaNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: v.object({
    'authentication-methods': v.optional(
      v.pipe(
        v.partial(
          v.object({
            certificate: v.pipe(
              v.boolean(),
              v.description('Enable certificate/SSL authentication'),
            ),
            sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
          }),
        ),
        v.description('Kafka authentication methods'),
      ),
    ),
    'kafka-rest-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
    ),
    'kafka-connect-enabled': v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        ),
      ),
    ),
    'ip-filter': v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'"),
      ),
    ),
    'schema-registry-settings': v.optional(
      v.pipe(JsonSchemaSchemaRegistrySchema, v.description('Schema Registry configuration')),
    ),
    'kafka-rest-settings': v.optional(
      v.pipe(JsonSchemaKafkaRestSchema, v.description('Kafka REST configuration')),
    ),
    'termination-protection': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
    ),
    'kafka-connect-settings': v.optional(
      v.pipe(JsonSchemaKafkaConnectSchema, v.description('Kafka Connect configuration values')),
    ),
    maintenance: v.optional(
      v.pipe(
        v.object({
          dow: v.pipe(
            v.picklist([
              'saturday',
              'tuesday',
              'never',
              'wednesday',
              'sunday',
              'friday',
              'monday',
              'thursday',
            ]),
            v.description('Day of week for installing updates'),
          ),
          time: v.pipe(
            v.pipe(v.string(), v.codePoints(8)),
            v.description('Time for installing updates, UTC'),
          ),
        }),
        v.description('Automatic maintenance settings'),
      ),
    ),
    'kafka-settings': v.optional(
      v.pipe(JsonSchemaKafkaSchema, v.description('Kafka-specific settings')),
    ),
    'schema-registry-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable Schema-Registry service')),
    ),
    version: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kafka major version')),
    ),
    plan: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Subscription plan'),
    ),
  }),
  response: OperationSchema,
})

export const deleteDbaasKafkaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const postDbaasKafkaNameSchemaRegistryAclConfigHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: DbaasKafkaSchemaRegistryAclEntrySchema,
  response: OperationSchema,
})

export const getDbaasKafkaServiceNameConnectPasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasUserKafkaConnectSecretsSchema,
})

export const postDbaasKafkaServiceNameUserHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  json: v.object({ username: v.pipe(DbaasUserUsernameSchema, v.description('Username')) }),
  response: OperationSchema,
})

export const postDbaasKafkaNameTopicAclConfigHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  json: DbaasKafkaTopicAclEntrySchema,
  response: OperationSchema,
})

export const deleteDbaasKafkaNameSchemaRegistryAclConfigAclIdHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
  response: OperationSchema,
})

export const deleteDbaasKafkaServiceNameUserUsernameHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const getDbaasKafkaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserKafkaSecretsSchema,
})

export const putDbaasKafkaNameMaintenanceStartHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasKafkaNameAclConfigHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasKafkaAclsSchema,
})

export const putDbaasKafkaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: v.partial(
    v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
  ),
  response: OperationSchema,
})

export const deleteDbaasKafkaNameTopicAclConfigAclIdHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
  response: OperationSchema,
})

export const getSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'sks-nodepool-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SksNodepoolSchema,
})

export const putSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'sks-nodepool-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      'anti-affinity-groups': v.pipe(
        v.pipe(
          v.array(AntiAffinityGroupRefSchema),
          v.maxLength(8),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Anti-affinity Groups'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Nodepool description'),
      ),
      'public-ip-assignment': v.pipe(
        v.picklist(['inet4', 'dual']),
        v.description(
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
        ),
      ),
      labels: v.pipe(SksNodepoolLabelsSchema, v.description('Nodepool labels')),
      taints: v.pipe(SksNodepoolTaintsSchema, v.description('Nodepool taints')),
      'security-groups': v.pipe(
        v.pipe(
          v.array(SecurityGroupRefSchema),
          v.maxLength(16),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Security Groups'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Nodepool name, lowercase only'),
      ),
      'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Nodepool instances type')),
      'private-networks': v.pipe(
        v.pipe(
          v.array(PrivateNetworkRefSchema),
          v.maxLength(16),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Private Networks'),
      ),
      'kubelet-image-gc': v.pipe(KubeletImageGcSchema, v.description('Kubelet image GC options')),
      'instance-prefix': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        v.description('Prefix to apply to managed instances names (default: pool), lowercase only'),
      ),
      'deploy-target': v.pipe(
        v.nullable(DeployTargetRefSchema),
        v.description('Nodepool Deploy Target'),
      ),
      'disk-size': v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(20n),
          v.maxValue(51200n),
        ),
        v.description('Nodepool instances disk size in GiB'),
      ),
      'nvidia-mig-profiles': v.pipe(
        v.nullable(NvidiaMigProfilesSchema),
        v.description('Nvidia MIG Profiles'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const deleteSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'sks-nodepool-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getSksClusterIdAuthorityAuthorityCertHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    authority: v.picklist(['control-plane', 'aggregation', 'kubelet']),
  }),
  response: v.partial(v.object({ cacert: v.string() })),
})

export const putSksClusterIdNodepoolSksNodepoolIdScaleHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'sks-nodepool-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    size: v.pipe(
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
      v.description('Number of instances'),
    ),
  }),
  response: OperationSchema,
})

export const putSksClusterIdUpgradeServiceLevelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putSksClusterIdRotateCsiCredentialsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putSksClusterIdNodepoolSksNodepoolIdEvictHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'sks-nodepool-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      instances: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  response: OperationSchema,
})

export const getSksClusterHandler = defineHandler({
  response: v.partial(v.object({ 'sks-clusters': v.array(SksClusterSchema) })),
})

export const postSksClusterHandler = defineHandler({
  json: v.object({
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Cluster description'),
      ),
    ),
    labels: v.optional(v.pipe(SksClusterLabelsSchema, v.description('Cluster Labels'))),
    cni: v.optional(v.pipe(v.picklist(['calico', 'cilium']), v.description('Cluster CNI'))),
    'auto-upgrade': v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Enable auto upgrade of the control plane to the latest patch version available',
        ),
      ),
    ),
    networking: v.optional(
      v.pipe(NetworkingSchema, v.description('Cluster networking configuration')),
    ),
    oidc: v.optional(v.pipe(SksOidcSchema, v.description('Cluster OpenID configmap'))),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Cluster name'),
    ),
    'create-default-security-group': v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Creates an ad-hoc security group based on the choice of the selected CNI'),
      ),
    ),
    'enable-kube-proxy': v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
        ),
      ),
    ),
    level: v.pipe(v.picklist(['starter', 'pro']), v.description('Cluster service level')),
    'feature-gates': v.optional(
      v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'A list of Kubernetes-only Alpha features to enable for API server component',
        ),
      ),
    ),
    addons: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.picklist([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Cluster addons'),
      ),
    ),
    audit: v.optional(
      v.pipe(SksAuditCreateSchema, v.description('Kubernetes Audit Log Configuration')),
    ),
    version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
  }),
  response: OperationSchema,
})

export const getSksClusterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SksClusterSchema,
})

export const putSksClusterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Cluster description'),
      ),
      labels: v.pipe(SksClusterLabelsSchema, v.description('Cluster labels')),
      'auto-upgrade': v.pipe(
        v.boolean(),
        v.description(
          'Enable auto upgrade of the control plane to the latest patch version available',
        ),
      ),
      oidc: v.pipe(v.nullable(SksOidcSchema), v.description('Cluster OpenID configmap')),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Cluster name'),
      ),
      'enable-operators-ca': v.pipe(
        v.boolean(),
        v.description(
          'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
        ),
      ),
      'feature-gates': v.pipe(
        v.nullable(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        v.description(
          'A list of Kubernetes-only Alpha features to enable for API server component',
        ),
      ),
      addons: v.pipe(
        v.pipe(
          v.array(
            v.picklist([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Cluster addons'),
      ),
      audit: v.pipe(SksAuditUpdateSchema, v.description('Kubernetes Audit Log Configuration')),
    }),
  ),
  response: OperationSchema,
})

export const deleteSksClusterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getSksClusterIdInspectionHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.record(v.string(), v.any()),
})

export const putSksClusterIdRotateCcmCredentialsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putSksClusterIdGenerateKarpenterNodepoolHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ nodepool: v.string() })),
})

export const putSksClusterIdGenerateKarpenterExoscaleNodeclassHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ 'exoscale-nodeclass': v.string() })),
})

export const postSksClusterIdNodepoolHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    'anti-affinity-groups': v.optional(
      v.pipe(
        v.pipe(
          v.array(AntiAffinityGroupRefSchema),
          v.maxLength(8),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Anti-affinity Groups'),
      ),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Nodepool description')),
    ),
    'public-ip-assignment': v.optional(
      v.pipe(
        v.picklist(['inet4', 'dual']),
        v.description(
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
        ),
      ),
    ),
    labels: v.optional(v.pipe(SksNodepoolLabelsSchema, v.description('Nodepool labels'))),
    taints: v.optional(v.pipe(SksNodepoolTaintsSchema, v.description('Nodepool taints'))),
    'security-groups': v.optional(
      v.pipe(
        v.pipe(
          v.array(SecurityGroupRefSchema),
          v.maxLength(16),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Security Groups'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Nodepool name, lowercase only'),
    ),
    'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Nodepool instances type')),
    'private-networks': v.optional(
      v.pipe(
        v.pipe(
          v.array(PrivateNetworkRefSchema),
          v.maxLength(16),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool Private Networks'),
      ),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.gtValue(0n),
      ),
      v.description('Number of instances'),
    ),
    'kubelet-image-gc': v.optional(
      v.pipe(KubeletImageGcSchema, v.description('Kubelet image GC options')),
    ),
    'instance-prefix': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        v.description('Prefix to apply to instances names (default: pool), lowercase only'),
      ),
    ),
    'deploy-target': v.optional(
      v.pipe(DeployTargetRefSchema, v.description('Nodepool Deploy Target')),
    ),
    addons: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.literal('storage-lvm')),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Nodepool addons'),
      ),
    ),
    'disk-size': v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(20n),
        v.maxValue(51200n),
      ),
      v.description('Nodepool instances disk size in GiB'),
    ),
    'nvidia-mig-profiles': v.optional(
      v.pipe(NvidiaMigProfilesSchema, v.description('Nvidia MIG Profiles')),
    ),
  }),
  response: OperationSchema,
})

export const putSksClusterIdRotateKarpenterCredentialsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putSksClusterIdRotateOperatorsCaHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const putSksClusterIdUpgradeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
  }),
  response: OperationSchema,
})

export const getBlockStorageSnapshotIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BlockStorageSnapshotSchema,
})

export const putBlockStorageSnapshotIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Snapshot name'),
      ),
      labels: v.pipe(v.nullable(LabelsSchema), v.description('Resource labels')),
    }),
  ),
  response: OperationSchema,
})

export const deleteBlockStorageSnapshotIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getBlockStorageSnapshotHandler = defineHandler({
  response: v.partial(v.object({ 'block-storage-snapshots': v.array(BlockStorageSnapshotSchema) })),
})

export const getDbaasExternalIntegrationsServiceNameHandler = defineHandler({
  param: v.object({ 'service-name': DbaasServiceNameSchema }),
  response: v.partial(
    v.object({ 'external-integrations': v.array(DbaasExternalIntegrationSchema) }),
  ),
})

export const getDbaasExternalIntegrationIntegrationIdHandler = defineHandler({
  param: v.object({
    'integration-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasExternalIntegrationSchema,
})

export const getDbaasExternalEndpointTypesHandler = defineHandler({
  response: v.partial(
    v.object({
      'endpoint-types': v.array(
        v.partial(
          v.object({
            type: EnumExternalEndpointTypesSchema,
            'service-types': v.array(v.string()),
            title: v.string(),
          }),
        ),
      ),
    }),
  ),
})

export const getOrganizationHandler = defineHandler({ response: OrganizationSchema })

export const postSnapshotIdExportHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getSnapshotIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SnapshotSchema,
})

export const deleteSnapshotIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getSnapshotHandler = defineHandler({
  response: v.partial(v.object({ snapshots: v.array(SnapshotSchema) })),
})

export const postSnapshotIdPromoteHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Template name'),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Template description')),
    ),
    'default-user': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template default user'),
      ),
    ),
    'ssh-key-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable SSH key-based login in the template')),
    ),
    'password-enabled': v.optional(
      v.pipe(v.boolean(), v.description('Enable password-based login in the template')),
    ),
  }),
  response: OperationSchema,
})

export const getQuotaEntityHandler = defineHandler({
  param: v.object({ entity: v.string() }),
  response: QuotaSchema,
})

export const getQuotaHandler = defineHandler({
  response: v.partial(v.object({ quotas: v.array(QuotaSchema) })),
})

export const getSksClusterDeprecatedResourcesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(SksClusterDeprecatedResourceSchema),
})

export const getDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasEndpointExternalPrometheusOutputSchema,
})

export const putDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DbaasEndpointPrometheusPayloadSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointPrometheusNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DbaasEndpointPrometheusPayloadSchema,
  response: OperationSchema,
})

export const getApiKeyHandler = defineHandler({
  response: v.partial(v.object({ 'api-keys': v.array(IamApiKeySchema) })),
})

export const postApiKeyHandler = defineHandler({
  json: v.object({
    'role-id': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('IAM API Key Role ID'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('IAM API Key Name'),
    ),
  }),
  response: IamApiKeyCreatedSchema,
})

export const getApiKeyIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IamApiKeySchema,
})

export const deleteApiKeyIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: OperationSchema,
})

export const getDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: v.object({
    'integration-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ settings: DbaasIntegrationSettingsDatadogSchema })),
})

export const postDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: v.object({
    'integration-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(v.object({ settings: DbaasIntegrationSettingsDatadogSchema })),
  response: OperationSchema,
})

export const getDbaasSettingsMysqlHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          mysql: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('mysql.conf configuration values'),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasSettingsValkeyHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          valkey: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('Valkey configuration values'),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasSettingsThanosHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          thanos: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('Thanos configuration values'),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasSettingsClickhouseHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          clickhouse: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('ClickHouse configuration values'),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasIntegrationTypesHandler = defineHandler({
  response: v.partial(v.object({ 'dbaas-integration-types': v.array(DbaasIntegrationTypeSchema) })),
})

export const getEnvImpactPeriodHandler = defineHandler({
  param: v.object({ period: v.string() }),
  response: EnvImpactReportSchema,
})

export const getOperationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getIamOrganizationPolicyHandler = defineHandler({ response: IamPolicySchema })

export const putIamOrganizationPolicyHandler = defineHandler({
  json: IamPolicySchema,
  response: OperationSchema,
})

export const postDbaasServiceLogsServiceNameHandler = defineHandler({
  param: v.object({ 'service-name': v.string() }),
  json: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(500n),
        ),
        v.description('How many log entries to receive at most, up to 500 (default: 100)'),
      ),
      'sort-order': v.pipe(
        EnumSortOrderSchema,
        v.description('Sort order for log messages (default: desc)'),
      ),
      offset: v.pipe(v.string(), v.description('Opaque offset identifier')),
    }),
  ),
  response: DbaasServiceLogsSchema,
})

export const getTemplateIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TemplateSchema,
})

export const putTemplateIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template name'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Template Description'),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postTemplateIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ 'target-zone': v.pipe(ZoneSchema, v.description('Target Zone name')) }),
  response: OperationSchema,
})

export const deleteTemplateIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getTemplateHandler = defineHandler({
  query: v.partial(v.object({ visibility: v.picklist(['private', 'public']), family: v.string() })),
  response: v.partial(v.object({ templates: v.array(TemplateSchema) })),
})

export const postTemplateHandler = defineHandler({
  json: v.object({
    'application-consistent-snapshot-enabled': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Template with support for Application Consistent Snapshots'),
      ),
    ),
    maintainer: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template maintainer'),
      ),
    ),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Template description')),
    ),
    'ssh-key-enabled': v.pipe(v.boolean(), v.description('Enable SSH key-based login')),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Template name'),
    ),
    'default-user': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template default user'),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description('Template size'),
      ),
    ),
    'password-enabled': v.pipe(v.boolean(), v.description('Enable password-based login')),
    build: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template build'),
      ),
    ),
    checksum: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Template MD5 checksum'),
    ),
    'boot-mode': v.optional(
      v.pipe(v.picklist(['legacy', 'uefi']), v.description('Boot mode (default: legacy)')),
    ),
    url: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Template source URL')),
    version: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Template version'),
      ),
    ),
  }),
  response: OperationSchema,
})

export const putUserIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(v.object({ role: v.pipe(IamRoleSchema, v.description('IAM Role')) })),
  response: OperationSchema,
})

export const deleteUserIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getUserHandler = defineHandler({
  response: v.partial(v.object({ users: v.array(UserSchema) })),
})

export const postUserHandler = defineHandler({
  json: v.object({
    email: v.pipe(v.string(), v.description('User Email')),
    role: v.optional(v.pipe(IamRoleSchema, v.description('IAM Role'))),
  }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointDatadogNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DbaasEndpointDatadogInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasExternalEndpointDatadogOutputSchema,
})

export const putDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: DbaasEndpointDatadogInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: v.object({
    'endpoint-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const getSosBucketsUsageHandler = defineHandler({
  response: v.partial(v.object({ 'sos-buckets-usage': v.array(SosBucketUsageSchema) })),
})

export const getSshKeyNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: SshKeySchema,
})

export const deleteSshKeyNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: OperationSchema,
})

export const getSshKeyHandler = defineHandler({
  response: v.partial(v.object({ 'ssh-keys': v.array(SshKeySchema) })),
})

export const postSshKeyHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)),
      v.description('SSH key name'),
    ),
    'public-key': v.pipe(v.string(), v.description('Public key value')),
  }),
  response: OperationSchema,
})

export const postDbaasServiceMetricsServiceNameHandler = defineHandler({
  param: v.object({ 'service-name': v.string() }),
  json: v.partial(
    v.object({
      period: v.pipe(
        v.picklist(['hour', 'week', 'year', 'month', 'day']),
        v.description('Metrics time period (default: hour)'),
      ),
    }),
  ),
  response: v.partial(v.object({ metrics: v.object({}) })),
})

export const postDbaasTaskMigrationCheckServiceHandler = defineHandler({
  param: v.object({ service: DbaasServiceNameSchema }),
  json: v.object({
    'source-service-uri': v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
      v.description(
        'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
      ),
    ),
    method: v.optional(
      v.pipe(
        EnumMigrationMethodSchema,
        v.description(
          'The migration method to be used (currently supported only by MySQL service type)',
        ),
      ),
    ),
    'ignore-dbs': v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        ),
      ),
    ),
  }),
  response: OperationSchema,
})

export const getConsoleIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ url: v.string(), host: v.string(), path: v.string() })),
})

export const getDbaasIntegrationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasIntegrationSchema,
})

export const putDbaasIntegrationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ settings: v.pipe(v.object({}), v.description('Integration settings')) }),
  response: OperationSchema,
})

export const deleteDbaasIntegrationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OperationSchema,
})

export const postDbaasIntegrationHandler = defineHandler({
  json: v.object({
    'integration-type': v.pipe(EnumIntegrationTypesSchema, v.description('Integration type')),
    'source-service': v.pipe(DbaasServiceNameSchema, v.description('A source service')),
    'dest-service': v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
    settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
  }),
  response: OperationSchema,
})

export const getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeHandler = defineHandler({
  param: v.object({
    'integration-type': v.string(),
    'source-type': v.string(),
    'dest-type': v.string(),
  }),
  response: v.partial(
    v.object({
      settings: v.pipe(
        v.partial(
          v.object({
            properties: v.object({}),
            additionalProperties: v.boolean(),
            type: v.string(),
            title: v.string(),
          }),
        ),
        v.description(
          'The JSON schema representing the settings for the given integration type, source, and destination service types.',
        ),
      ),
    }),
  ),
})

export const getDbaasSettingsPgHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          pg: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('postgresql.conf configuration values'),
          ),
          pglookout: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('PGLookout settings'),
          ),
          pgbouncer: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('PGBouncer connection pooling settings'),
          ),
          timescaledb: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('TimescaleDB extension configuration values'),
          ),
        }),
      ),
    }),
  ),
})

export const getDbaasExternalEndpointsHandler = defineHandler({
  response: v.partial(v.object({ 'dbaas-endpoints': v.array(DbaasExternalEndpointSchema) })),
})

export const getDbaasMigrationStatusNameHandler = defineHandler({
  param: v.object({ name: DbaasServiceNameSchema }),
  response: DbaasMigrationStatusSchema,
})

export const getDbaasSettingsKafkaHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          kafka: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('Kafka broker configuration values'),
          ),
          'kafka-connect': v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('Kafka Connect configuration values'),
          ),
          'kafka-rest': v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('Kafka REST configuration'),
          ),
          'schema-registry': v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('Schema Registry configuration'),
          ),
        }),
      ),
    }),
  ),
})

export const postIamOrganizationPolicyResetHandler = defineHandler({ response: OperationSchema })

export const getDbaasSettingsOpensearchHandler = defineHandler({
  response: v.partial(
    v.object({
      settings: v.partial(
        v.object({
          opensearch: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description('OpenSearch configuration values'),
          ),
        }),
      ),
    }),
  ),
})

export const putDbaasExternalEndpointSourceServiceNameAttachHandler = defineHandler({
  param: v.object({ 'source-service-name': DbaasServiceNameSchema }),
  json: v.object({
    'dest-endpoint-id': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External endpoint id'),
    ),
    type: v.pipe(EnumExternalEndpointTypesSchema, v.description('External endpoint type')),
  }),
  response: OperationSchema,
})

export const putDbaasExternalEndpointSourceServiceNameDetachHandler = defineHandler({
  param: v.object({ 'source-service-name': DbaasServiceNameSchema }),
  json: v.object({
    'integration-id': v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('External Integration ID'),
    ),
  }),
  response: OperationSchema,
})

export const getDbaasTaskServiceIdHandler = defineHandler({
  param: v.object({
    service: DbaasServiceNameSchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DbaasTaskSchema,
})

export const getSosBucketPresignedUrlHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(v.object({ key: v.string() })),
  response: v.partial(v.object({ url: v.string() })),
})

export const getSksClusterVersionHandler = defineHandler({
  query: v.partial(v.object({ 'include-deprecated': v.string() })),
  response: v.partial(v.object({ 'sks-cluster-versions': v.array(v.string()) })),
})
