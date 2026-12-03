import * as v from 'valibot'

export const DbaasNodeStateProgressUpdateSchema = v.pipe(
  v.pipe(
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
          v.description(
            'Maximum progress value for this phase. May be missing or null. May change.',
          ),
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
  ),
  v.metadata({ ref: 'dbaas-node-state-progress-update' }),
)

export type DbaasNodeStateProgressUpdate = v.InferOutput<typeof DbaasNodeStateProgressUpdateSchema>

export const DbaasNodeStateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-node-state' }),
)

export type DbaasNodeState = v.InferOutput<typeof DbaasNodeStateSchema>

export const EnvImpactDetailSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('Value')),
      amount: v.pipe(v.number(), v.description('Amount')),
      unit: v.pipe(v.string(), v.description('Unit')),
    }),
  ),
  v.metadata({ ref: 'env-impact-detail' }),
)

export type EnvImpactDetail = v.InferOutput<typeof EnvImpactDetailSchema>

export const EnvImpactIndicatorSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('Value')),
      amount: v.pipe(v.number(), v.description('Amount')),
      unit: v.pipe(v.string(), v.description('Unit')),
      details: v.pipe(v.array(EnvImpactDetailSchema), v.description('Details')),
    }),
  ),
  v.metadata({ ref: 'env-impact-indicator' }),
)

export type EnvImpactIndicator = v.InferOutput<typeof EnvImpactIndicatorSchema>

export const DbaasEndpointElasticsearchInputCreateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-elasticsearch-input-create' }),
)

export type DbaasEndpointElasticsearchInputCreate = v.InferOutput<
  typeof DbaasEndpointElasticsearchInputCreateSchema
>

export const DbaasIntegrationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-integration' }),
)

export type DbaasIntegration = v.InferOutput<typeof DbaasIntegrationSchema>

export const DbaasServiceNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(63)),
  v.metadata({ ref: 'dbaas-service-name' }),
)

export type DbaasServiceName = v.InferOutput<typeof DbaasServiceNameSchema>

export const DbaasServiceTypeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
  v.metadata({ ref: 'dbaas-service-type-name' }),
)

export type DbaasServiceTypeName = v.InferOutput<typeof DbaasServiceTypeNameSchema>

export const EnumServiceStateSchema = v.pipe(
  v.picklist(['running', 'rebuilding', 'rebalancing', 'poweroff']),
  v.metadata({ ref: 'enum-service-state' }),
)

export type EnumServiceState = v.InferOutput<typeof EnumServiceStateSchema>

export const DbaasServiceBackupSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-service-backup' }),
)

export type DbaasServiceBackup = v.InferOutput<typeof DbaasServiceBackupSchema>

export const JsonSchemaClickhouseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'json-schema-clickhouse' }),
)

export type JsonSchemaClickhouse = v.InferOutput<typeof JsonSchemaClickhouseSchema>

export const DbaasServiceNotificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-service-notification' }),
)

export type DbaasServiceNotification = v.InferOutput<typeof DbaasServiceNotificationSchema>

export const EnumComponentRouteSchema = v.pipe(
  v.picklist(['dynamic', 'private', 'public', 'privatelink']),
  v.metadata({ ref: 'enum-component-route' }),
)

export type EnumComponentRoute = v.InferOutput<typeof EnumComponentRouteSchema>

export const EnumComponentUsageSchema = v.pipe(
  v.picklist(['primary', 'replica']),
  v.metadata({ ref: 'enum-component-usage' }),
)

export type EnumComponentUsage = v.InferOutput<typeof EnumComponentUsageSchema>

export const DbaasServiceUpdateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-service-update' }),
)

export type DbaasServiceUpdate = v.InferOutput<typeof DbaasServiceUpdateSchema>

export const DbaasServiceMaintenanceSchema = v.pipe(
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
      updates: v.pipe(
        v.array(DbaasServiceUpdateSchema),
        v.description('List of updates waiting to be installed'),
      ),
    }),
    v.description('Automatic maintenance settings'),
  ),
  v.metadata({ ref: 'dbaas-service-maintenance' }),
)

export type DbaasServiceMaintenance = v.InferOutput<typeof DbaasServiceMaintenanceSchema>

export const DbaasUserUsernameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'dbaas-user-username' }),
)

export type DbaasUserUsername = v.InferOutput<typeof DbaasUserUsernameSchema>

export const DbaasClickhouseUserSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'dbaas-clickhouse-user' }),
)

export type DbaasClickhouseUser = v.InferOutput<typeof DbaasClickhouseUserSchema>

export const DbaasServiceClickhouseSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-clickhouse' }),
)

export type DbaasServiceClickhouse = v.InferOutput<typeof DbaasServiceClickhouseSchema>

export const EncryptResponseSchema = v.pipe(
  v.object({
    ciphertext: v.pipe(
      v.string(),
      v.description('The resulting Base64-encoded ciphertext after encryption.'),
    ),
  }),
  v.metadata({ ref: 'encrypt-response' }),
)

export type EncryptResponse = v.InferOutput<typeof EncryptResponseSchema>

export const PrivateNetworkRefSchema = v.pipe(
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
          v.description('Private network ID'),
        ),
      }),
    ),
    v.description('Private network reference'),
  ),
  v.metadata({ ref: 'private-network-ref' }),
)

export type PrivateNetworkRef = v.InferOutput<typeof PrivateNetworkRefSchema>

export const SksAuditEndpointSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'sks-audit-endpoint' }),
)

export type SksAuditEndpoint = v.InferOutput<typeof SksAuditEndpointSchema>

export const ScheduleKmsKeyDeletionResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'schedule-kms-key-deletion-response' }),
)

export type ScheduleKmsKeyDeletionResponse = v.InferOutput<
  typeof ScheduleKmsKeyDeletionResponseSchema
>

export const GetDeploymentLogsEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'get-deployment-logs-entry' }),
)

export type GetDeploymentLogsEntry = v.InferOutput<typeof GetDeploymentLogsEntrySchema>

export const GetDeploymentLogsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      logs: v.pipe(v.array(GetDeploymentLogsEntrySchema), v.description('List of log entries')),
    }),
    v.description('Deployment logs'),
  ),
  v.metadata({ ref: 'get-deployment-logs-response' }),
)

export type GetDeploymentLogsResponse = v.InferOutput<typeof GetDeploymentLogsResponseSchema>

export const JsonSchemaSchemaRegistrySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'json-schema-schema-registry' }),
)

export type JsonSchemaSchemaRegistry = v.InferOutput<typeof JsonSchemaSchemaRegistrySchema>

export const DbaasEndpointOpensearchSchema = v.pipe(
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
  v.metadata({ ref: 'dbaas-endpoint-opensearch' }),
)

export type DbaasEndpointOpensearch = v.InferOutput<typeof DbaasEndpointOpensearchSchema>

export const ResourceSchema = v.pipe(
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
          v.description('Resource ID'),
        ),
        name: v.pipe(v.string(), v.description('Resource name')),
      }),
    ),
    v.description('Resource'),
  ),
  v.metadata({ ref: 'resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const DbaasKafkaAclIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
  v.metadata({ ref: 'dbaas-kafka-acl-id' }),
)

export type DbaasKafkaAclId = v.InferOutput<typeof DbaasKafkaAclIdSchema>

export const DbaasKafkaTopicAclEntrySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'dbaas-kafka-topic-acl-entry' }),
)

export type DbaasKafkaTopicAclEntry = v.InferOutput<typeof DbaasKafkaTopicAclEntrySchema>

export const InstanceStateSchema = v.pipe(
  v.picklist([
    'expunging',
    'starting',
    'destroying',
    'running',
    'stopping',
    'stopped',
    'migrating',
    'error',
    'destroyed',
  ]),
  v.metadata({ ref: 'instance-state' }),
)

export type InstanceState = v.InferOutput<typeof InstanceStateSchema>

export const EnumExternalEndpointTypesSchema = v.pipe(
  v.picklist(['prometheus', 'opensearch', 'rsyslog', 'datadog', 'elasticsearch']),
  v.metadata({ ref: 'enum-external-endpoint-types' }),
)

export type EnumExternalEndpointTypes = v.InferOutput<typeof EnumExternalEndpointTypesSchema>

export const OrganizationUsageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'organization-usage' }),
)

export type OrganizationUsage = v.InferOutput<typeof OrganizationUsageSchema>

export const GetConfederatioUsageResponseSchema = v.pipe(
  v.pipe(
    v.object({ 'organizations-usages': v.record(v.string(), OrganizationUsageSchema) }),
    v.description('GPU usage for all organizations'),
  ),
  v.metadata({ ref: 'get-confederatio-usage-response' }),
)

export type GetConfederatioUsageResponse = v.InferOutput<typeof GetConfederatioUsageResponseSchema>

export const ModelRefSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'model-ref' }),
)

export type ModelRef = v.InferOutput<typeof ModelRefSchema>

export const DbaasClickhouseUsersSchema = v.pipe(
  v.partial(v.object({ users: v.array(DbaasClickhouseUserSchema) })),
  v.metadata({ ref: 'dbaas-clickhouse-users' }),
)

export type DbaasClickhouseUsers = v.InferOutput<typeof DbaasClickhouseUsersSchema>

export const DbaasPgPoolSizeSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(1n),
    v.maxValue(10000n),
  ),
  v.metadata({ ref: 'dbaas-pg-pool-size' }),
)

export type DbaasPgPoolSize = v.InferOutput<typeof DbaasPgPoolSizeSchema>

export const BlockStorageSnapshotRefSchema = v.pipe(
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
          v.description('Block storage snapshot ID'),
        ),
      }),
    ),
    v.description('Target block storage snapshot'),
  ),
  v.metadata({ ref: 'block-storage-snapshot-ref' }),
)

export type BlockStorageSnapshotRef = v.InferOutput<typeof BlockStorageSnapshotRefSchema>

export const SecurityGroupResourceSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'security-group-resource' }),
)

export type SecurityGroupResource = v.InferOutput<typeof SecurityGroupResourceSchema>

export const SecurityGroupRuleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'security-group-rule' }),
)

export type SecurityGroupRule = v.InferOutput<typeof SecurityGroupRuleSchema>

export const GenerateDataKeyRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'generate-data-key-request' }),
)

export type GenerateDataKeyRequest = v.InferOutput<typeof GenerateDataKeyRequestSchema>

export const RecomputeBundleResponseSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.pipe(v.string(), v.description('Status message describing the result')),
    }),
    v.description('Response from bundle recompute operation'),
  ),
  v.metadata({ ref: 'recompute-bundle-response' }),
)

export type RecomputeBundleResponse = v.InferOutput<typeof RecomputeBundleResponseSchema>

export const DbaasEndpointPrometheusPayloadSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-prometheus-payload' }),
)

export type DbaasEndpointPrometheusPayload = v.InferOutput<
  typeof DbaasEndpointPrometheusPayloadSchema
>

export const SksNodepoolLabelsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ ref: 'sks-nodepool-labels' }),
)

export type SksNodepoolLabels = v.InferOutput<typeof SksNodepoolLabelsSchema>

export const AntiAffinityGroupRefSchema = v.pipe(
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
          v.description('Anti-affinity group ID'),
        ),
      }),
    ),
    v.description('Anti-affinity group reference'),
  ),
  v.metadata({ ref: 'anti-affinity-group-ref' }),
)

export type AntiAffinityGroupRef = v.InferOutput<typeof AntiAffinityGroupRefSchema>

export const CreateAiApiKeyResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'create-ai-api-key-response' }),
)

export type CreateAiApiKeyResponse = v.InferOutput<typeof CreateAiApiKeyResponseSchema>

export const SksAuditBearerTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'sks-audit-bearer-token' }),
)

export type SksAuditBearerToken = v.InferOutput<typeof SksAuditBearerTokenSchema>

export const DbaasEndpointOpensearchOptionalFieldsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-opensearch-optional-fields' }),
)

export type DbaasEndpointOpensearchOptionalFields = v.InferOutput<
  typeof DbaasEndpointOpensearchOptionalFieldsSchema
>

export const DbaasEndpointOpensearchOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-opensearch-output' }),
)

export type DbaasEndpointOpensearchOutput = v.InferOutput<
  typeof DbaasEndpointOpensearchOutputSchema
>

export const DbaasEndpointElasticsearchOptionalFieldsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-elasticsearch-optional-fields' }),
)

export type DbaasEndpointElasticsearchOptionalFields = v.InferOutput<
  typeof DbaasEndpointElasticsearchOptionalFieldsSchema
>

export const DbaasEndpointElasticsearchOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-elasticsearch-output' }),
)

export type DbaasEndpointElasticsearchOutput = v.InferOutput<
  typeof DbaasEndpointElasticsearchOutputSchema
>

export const InferenceEngineParameterEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'inference-engine-parameter-entry' }),
)

export type InferenceEngineParameterEntry = v.InferOutput<
  typeof InferenceEngineParameterEntrySchema
>

export const GetInferenceEngineHelpResponseSchema = v.pipe(
  v.pipe(
    v.object({ parameters: v.array(InferenceEngineParameterEntrySchema) }),
    v.description('List of allowed inference-engine parameters'),
  ),
  v.metadata({ ref: 'get-inference-engine-help-response' }),
)

export type GetInferenceEngineHelpResponse = v.InferOutput<
  typeof GetInferenceEngineHelpResponseSchema
>

export const LabelsSchema = v.pipe(v.record(v.string(), v.string()), v.metadata({ ref: 'labels' }))

export type Labels = v.InferOutput<typeof LabelsSchema>

export const SubnetSchema = v.pipe(
  v.pipe(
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
        addressfamily: v.pipe(
          v.picklist(['inet4', 'dual']),
          v.description('Subnet address family'),
        ),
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
                  ipv4: v.pipe(
                    v.pipe(v.string(), v.ipv4()),
                    v.description('Instance Ipv4 address'),
                  ),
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
  ),
  v.metadata({ ref: 'subnet' }),
)

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const ImpactValueWithUnitSchema = v.pipe(
  v.object({ unit: v.string(), value: v.number() }),
  v.metadata({ ref: 'impact-value-with-unit' }),
)

export type ImpactValueWithUnit = v.InferOutput<typeof ImpactValueWithUnitSchema>

type ImpactResourceTreeNodeType = {
  impact: { [key: string]: v.InferOutput<typeof ImpactValueWithUnitSchema> }
  usage: v.InferOutput<typeof ImpactValueWithUnitSchema>
  resources: { [key: string]: ImpactResourceTreeNodeType }
}

export const ImpactResourceTreeNodeSchema: v.GenericSchema<ImpactResourceTreeNodeType> = v.pipe(
  v.pipe(
    v.object({
      impact: v.record(v.string(), ImpactValueWithUnitSchema),
      usage: ImpactValueWithUnitSchema,
      resources: v.record(
        v.string(),
        v.lazy(() => ImpactResourceTreeNodeSchema),
      ),
    }),
    v.description('Hierarchical breakdown of impact for a given level in the catalog tree'),
  ),
  v.metadata({ ref: 'impact-resource-tree-node' }),
)

export type ImpactResourceTreeNode = v.InferOutput<typeof ImpactResourceTreeNodeSchema>

export const ZoneImpactSchema = v.pipe(
  v.pipe(
    v.object({
      impact: v.record(v.string(), ImpactValueWithUnitSchema),
      resources: v.record(v.string(), ImpactResourceTreeNodeSchema),
    }),
    v.description('Hierarchical breakdown of impact in a given zone'),
  ),
  v.metadata({ ref: 'zone-impact' }),
)

export type ZoneImpact = v.InferOutput<typeof ZoneImpactSchema>

export const DbaasUserValkeySecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('Valkey username')),
        password: v.pipe(v.string(), v.description('Valkey password')),
      }),
    ),
    v.description('Valkey User secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-valkey-secrets' }),
)

export type DbaasUserValkeySecrets = v.InferOutput<typeof DbaasUserValkeySecretsSchema>

export const EnumRsyslogFormatSchema = v.pipe(
  v.picklist(['custom', 'rfc3164', 'rfc5424']),
  v.metadata({ ref: 'enum-rsyslog-format' }),
)

export type EnumRsyslogFormat = v.InferOutput<typeof EnumRsyslogFormatSchema>

export const DbaasEndpointRsyslogInputUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-rsyslog-input-update' }),
)

export type DbaasEndpointRsyslogInputUpdate = v.InferOutput<
  typeof DbaasEndpointRsyslogInputUpdateSchema
>

export const DbaasUserClickhouseSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('ClickHouse username')),
        password: v.pipe(v.string(), v.description('ClickHouse password')),
      }),
    ),
    v.description('ClickHouse User secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-clickhouse-secrets' }),
)

export type DbaasUserClickhouseSecrets = v.InferOutput<typeof DbaasUserClickhouseSecretsSchema>

export const JsonSchemaGrafanaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'json-schema-grafana' }),
)

export type JsonSchemaGrafana = v.InferOutput<typeof JsonSchemaGrafanaSchema>

export const DbaasUserKafkaConnectSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('Kafka Connect username')),
        password: v.pipe(v.string(), v.description('Kafka Connect password')),
      }),
    ),
    v.description('Kafka Connect secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-kafka-connect-secrets' }),
)

export type DbaasUserKafkaConnectSecrets = v.InferOutput<typeof DbaasUserKafkaConnectSecretsSchema>

export const DeleteModelConflictResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deployments: v.pipe(v.array(v.string()), v.description('Deployments using models')),
      }),
    ),
    v.description('Model is in use: deletion forbidden'),
  ),
  v.metadata({ ref: 'delete-model-conflict-response' }),
)

export type DeleteModelConflictResponse = v.InferOutput<typeof DeleteModelConflictResponseSchema>

export const DbaasBackupConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-backup-config' }),
)

export type DbaasBackupConfig = v.InferOutput<typeof DbaasBackupConfigSchema>

export const DbaasPlanSchema = v.pipe(
  v.pipe(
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
        family: v.pipe(
          v.string(),
          v.description('Instance family subset which the service can use'),
        ),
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
  ),
  v.metadata({ ref: 'dbaas-plan' }),
)

export type DbaasPlan = v.InferOutput<typeof DbaasPlanSchema>

export const DbaasServiceTypeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-service-type' }),
)

export type DbaasServiceType = v.InferOutput<typeof DbaasServiceTypeSchema>

export const JsonSchemaKafkaConnectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'json-schema-kafka-connect' }),
)

export type JsonSchemaKafkaConnect = v.InferOutput<typeof JsonSchemaKafkaConnectSchema>

export const ListAiApiKeysResponseEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'list-ai-api-keys-response-entry' }),
)

export type ListAiApiKeysResponseEntry = v.InferOutput<typeof ListAiApiKeysResponseEntrySchema>

export const PrivateNetworkLeaseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'private-network-lease' }),
)

export type PrivateNetworkLease = v.InferOutput<typeof PrivateNetworkLeaseSchema>

export const PrivateNetworkOptionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'private-network-options' }),
)

export type PrivateNetworkOptions = v.InferOutput<typeof PrivateNetworkOptionsSchema>

export const PrivateNetworkSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'private-network' }),
)

export type PrivateNetwork = v.InferOutput<typeof PrivateNetworkSchema>

export const DbaasClickhouseUserPrivilegeSchema = v.pipe(
  v.partial(
    v.object({
      'access-type': v.string(),
      column: v.string(),
      database: v.string(),
      'grant-option': v.boolean(),
      'partial-revoke': v.boolean(),
      table: v.string(),
    }),
  ),
  v.metadata({ ref: 'dbaas-clickhouse-user-privilege' }),
)

export type DbaasClickhouseUserPrivilege = v.InferOutput<typeof DbaasClickhouseUserPrivilegeSchema>

export const DbaasEndpointRsyslogSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'dbaas-endpoint-rsyslog' }),
)

export type DbaasEndpointRsyslog = v.InferOutput<typeof DbaasEndpointRsyslogSchema>

export const JsonSchemaPgauditSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'json-schema-pgaudit' }),
)

export type JsonSchemaPgaudit = v.InferOutput<typeof JsonSchemaPgauditSchema>

export const DbaasValkeyUserAccessControlSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-valkey-user-access-control' }),
)

export type DbaasValkeyUserAccessControl = v.InferOutput<typeof DbaasValkeyUserAccessControlSchema>

export const ListSubnetEntrySchema = v.pipe(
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
        addressfamily: v.pipe(
          v.picklist(['inet4', 'dual']),
          v.description('Subnet address family'),
        ),
        'address-space': v.pipe(v.literal('private'), v.description('Subnet address space')),
        'ipv4-block': v.pipe(v.string(), v.description('Subnet ipv4 CIDR')),
        labels: v.pipe(LabelsSchema, v.description('Resource labels')),
      }),
    ),
    v.description('Subnet'),
  ),
  v.metadata({ ref: 'list-subnet-entry' }),
)

export type ListSubnetEntry = v.InferOutput<typeof ListSubnetEntrySchema>

export const DbaasServiceLogsSchema = v.pipe(
  v.partial(
    v.object({
      offset: v.string(),
      'first-log-offset': v.string(),
      logs: v.array(
        v.partial(
          v.object({ unit: v.string(), time: v.string(), message: v.string(), node: v.string() }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'dbaas-service-logs' }),
)

export type DbaasServiceLogs = v.InferOutput<typeof DbaasServiceLogsSchema>

export const SetOrgConsumptionQuotaRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'set-org-consumption-quota-request' }),
)

export type SetOrgConsumptionQuotaRequest = v.InferOutput<
  typeof SetOrgConsumptionQuotaRequestSchema
>

export const VpcSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'vpc' }),
)

export type Vpc = v.InferOutput<typeof VpcSchema>

export const JsonSchemaThanosSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'json-schema-thanos' }),
)

export type JsonSchemaThanos = v.InferOutput<typeof JsonSchemaThanosSchema>

export const InstancePasswordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        password: v.pipe(v.string(), v.description('Password'), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('Instance password'),
  ),
  v.metadata({ ref: 'instance-password' }),
)

export type InstancePassword = v.InferOutput<typeof InstancePasswordSchema>

export const PublicIpAssignmentSchema = v.pipe(
  v.picklist(['inet4', 'dual', 'none']),
  v.metadata({ ref: 'public-ip-assignment' }),
)

export type PublicIpAssignment = v.InferOutput<typeof PublicIpAssignmentSchema>

export const SecurityGroupRefSchema = v.pipe(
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
          v.description('Security group ID'),
        ),
      }),
    ),
    v.description('Security group reference'),
  ),
  v.metadata({ ref: 'security-group-ref' }),
)

export type SecurityGroupRef = v.InferOutput<typeof SecurityGroupRefSchema>

export const ElasticIpRefSchema = v.pipe(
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
          v.description('Elastic IP ID'),
        ),
      }),
    ),
    v.description('Elastic IP reference'),
  ),
  v.metadata({ ref: 'elastic-ip-ref' }),
)

export type ElasticIpRef = v.InferOutput<typeof ElasticIpRefSchema>

export const InstanceTypeRefSchema = v.pipe(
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
          v.description('Instance type ID'),
        ),
      }),
    ),
    v.description('Instance type reference'),
  ),
  v.metadata({ ref: 'instance-type-ref' }),
)

export type InstanceTypeRef = v.InferOutput<typeof InstanceTypeRefSchema>

export const TemplateRefSchema = v.pipe(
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
          v.description('Template ID'),
        ),
      }),
    ),
    v.description('Template reference'),
  ),
  v.metadata({ ref: 'template-ref' }),
)

export type TemplateRef = v.InferOutput<typeof TemplateRefSchema>

export const SshKeyRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('SSH key name'),
        ),
      }),
    ),
    v.description('SSH key reference'),
  ),
  v.metadata({ ref: 'ssh-key-ref' }),
)

export type SshKeyRef = v.InferOutput<typeof SshKeyRefSchema>

export const ManagerSchema = v.pipe(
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
          v.description('Manager ID'),
        ),
        type: v.pipe(v.picklist(['sks-nodepool', 'instance-pool']), v.description('Manager type')),
      }),
    ),
    v.description('Resource manager'),
  ),
  v.metadata({ ref: 'manager' }),
)

export type Manager = v.InferOutput<typeof ManagerSchema>

export const InstanceRefSchema = v.pipe(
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
          v.description('Instance ID'),
        ),
      }),
    ),
    v.description('Target Instance'),
  ),
  v.metadata({ ref: 'instance-ref' }),
)

export type InstanceRef = v.InferOutput<typeof InstanceRefSchema>

export const DeployTargetRefSchema = v.pipe(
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
          v.description('Deploy target ID'),
        ),
      }),
    ),
    v.description('Deploy target reference'),
  ),
  v.metadata({ ref: 'deploy-target-ref' }),
)

export type DeployTargetRef = v.InferOutput<typeof DeployTargetRefSchema>

export const InstancePoolSchema = v.pipe(
  v.pipe(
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
        'deploy-target': v.pipe(
          DeployTargetRefSchema,
          v.description('Instance Pool Deploy Target'),
        ),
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
  ),
  v.metadata({ ref: 'instance-pool' }),
)

export type InstancePool = v.InferOutput<typeof InstancePoolSchema>

export const LoadBalancerServiceHealthcheckSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'load-balancer-service-healthcheck' }),
)

export type LoadBalancerServiceHealthcheck = v.InferOutput<
  typeof LoadBalancerServiceHealthcheckSchema
>

export const LoadBalancerServerStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'public-ip': v.pipe(
          v.pipe(v.string(), v.ipv4()),
          v.description('Backend server public IP'),
        ),
        status: v.pipe(
          v.picklist(['failure', 'success']),
          v.description("Status of the instance's healthcheck"),
        ),
      }),
    ),
    v.description('Load Balancer Service status'),
  ),
  v.metadata({ ref: 'load-balancer-server-status' }),
)

export type LoadBalancerServerStatus = v.InferOutput<typeof LoadBalancerServerStatusSchema>

export const LoadBalancerServiceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'load-balancer-service' }),
)

export type LoadBalancerService = v.InferOutput<typeof LoadBalancerServiceSchema>

export const LoadBalancerSchema = v.pipe(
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
        services: v.pipe(
          v.array(LoadBalancerServiceSchema),
          v.description('Load Balancer Services'),
        ),
        labels: v.pipe(LabelsSchema, v.description('Load Balancer Labels')),
      }),
    ),
    v.description('Load Balancer'),
  ),
  v.metadata({ ref: 'load-balancer' }),
)

export type LoadBalancer = v.InferOutput<typeof LoadBalancerSchema>

export const SksClusterDeprecatedResourceSchema = v.pipe(
  v.partial(
    v.object({
      group: v.string(),
      version: v.string(),
      resource: v.string(),
      subresource: v.string(),
      'removed-release': v.string(),
    }),
  ),
  v.metadata({ ref: 'sks-cluster-deprecated-resource' }),
)

export type SksClusterDeprecatedResource = v.InferOutput<typeof SksClusterDeprecatedResourceSchema>

export const ModelUsageCountersSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Accumulated Unit Of Measurement (UOM) counters for one model over a flush window',
    ),
  ),
  v.metadata({ ref: 'model-usage-counters' }),
)

export type ModelUsageCounters = v.InferOutput<typeof ModelUsageCountersSchema>

export const ApiKeyUsageEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'api-key-usage-entry' }),
)

export type ApiKeyUsageEntry = v.InferOutput<typeof ApiKeyUsageEntrySchema>

export const EnableKmsKeyRotationRequestSchema = v.pipe(
  v.object({
    'rotation-period': v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(90), v.maxValue(2560)), 365),
      v.description('The number of days between each automatic key rotation.'),
    ),
  }),
  v.metadata({ ref: 'enable-kms-key-rotation-request' }),
)

export type EnableKmsKeyRotationRequest = v.InferOutput<typeof EnableKmsKeyRotationRequestSchema>

export const ElasticIpHealthcheckSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'elastic-ip-healthcheck' }),
)

export type ElasticIpHealthcheck = v.InferOutput<typeof ElasticIpHealthcheckSchema>

export const ElasticIpSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'elastic-ip' }),
)

export type ElasticIp = v.InferOutput<typeof ElasticIpSchema>

export const DomainNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)),
  v.metadata({ ref: 'domain-name' }),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const CreateModelRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Model name')),
      'huggingface-token': v.optional(v.pipe(v.string(), v.description('Huggingface Token'))),
    }),
    v.description('AI model'),
  ),
  v.metadata({ ref: 'create-model-request' }),
)

export type CreateModelRequest = v.InferOutput<typeof CreateModelRequestSchema>

export const InferenceEngineVersionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'inference-engine-version' }),
)

export type InferenceEngineVersion = v.InferOutput<typeof InferenceEngineVersionSchema>

export const DbaasUserOpensearchSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('Opensearch username')),
        password: v.pipe(v.string(), v.description('Opensearch password')),
      }),
    ),
    v.description('Opensearch User secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-opensearch-secrets' }),
)

export type DbaasUserOpensearchSecrets = v.InferOutput<typeof DbaasUserOpensearchSecretsSchema>

export const AccessKeyResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domain: v.pipe(v.picklist(['partner', 'sos']), v.description('Resource domain')),
        'resource-type': v.pipe(v.picklist(['product', 'bucket']), v.description('Resource type')),
        'resource-name': v.pipe(v.string(), v.description('Resource name')),
      }),
    ),
    v.description('Access key resource'),
  ),
  v.metadata({ ref: 'access-key-resource' }),
)

export type AccessKeyResource = v.InferOutput<typeof AccessKeyResourceSchema>

export const RevealDeploymentApiKeyResponseSchema = v.pipe(
  v.pipe(
    v.object({
      'api-key': v.pipe(v.string(), v.description('Inference endpoint authentication key')),
    }),
    v.description('AI deployment inference endpoint authentication key'),
  ),
  v.metadata({ ref: 'reveal-deployment-api-key-response' }),
)

export type RevealDeploymentApiKeyResponse = v.InferOutput<
  typeof RevealDeploymentApiKeyResponseSchema
>

export const ReplicateKmsKeyRequestSchema = v.pipe(
  v.object({
    zone: v.pipe(
      v.string(),
      v.description('The targeted cloud zone where the KMS key should be replicated.'),
    ),
  }),
  v.metadata({ ref: 'replicate-kms-key-request' }),
)

export type ReplicateKmsKeyRequest = v.InferOutput<typeof ReplicateKmsKeyRequestSchema>

export const JsonSchemaKafkaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'json-schema-kafka' }),
)

export type JsonSchemaKafka = v.InferOutput<typeof JsonSchemaKafkaSchema>

export const NvidiaMigProfileA3024gbSchema = v.pipe(
  v.picklist(['1g.6gb', '1g.6gb+me', '2g.12gb', '2g.12gb+me', '4g.24gb']),
  v.metadata({ ref: 'nvidia-mig-profile-a30.24gb' }),
)

export type NvidiaMigProfileA3024gb = v.InferOutput<typeof NvidiaMigProfileA3024gbSchema>

export const NvidiaMigProfileRtxpro600096gbSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'nvidia-mig-profile-rtxpro6000.96gb' }),
)

export type NvidiaMigProfileRtxpro600096gb = v.InferOutput<
  typeof NvidiaMigProfileRtxpro600096gbSchema
>

export const NvidiaMigProfileB300269gbSchema = v.pipe(
  v.picklist(['1g.34gb', '1g.34gb+me', '1g.67gb', '2g.67gb', '3g.135gb', '4g.135gb', '7g.269gb']),
  v.metadata({ ref: 'nvidia-mig-profile-b300.269gb' }),
)

export type NvidiaMigProfileB300269gb = v.InferOutput<typeof NvidiaMigProfileB300269gbSchema>

export const NvidiaMigProfilesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'nvidia-mig-profiles' }),
)

export type NvidiaMigProfiles = v.InferOutput<typeof NvidiaMigProfilesSchema>

export const DbaasExternalIntegrationSchema = v.pipe(
  v.pipe(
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
      'source-service-type': v.pipe(
        DbaasServiceTypeNameSchema,
        v.description('DBaaS service type'),
      ),
      type: v.pipe(EnumExternalEndpointTypesSchema, v.description('Integration Type')),
    }),
    v.description('Integrations with other services'),
  ),
  v.metadata({ ref: 'dbaas-external-integration' }),
)

export type DbaasExternalIntegration = v.InferOutput<typeof DbaasExternalIntegrationSchema>

export const JsonSchemaPgSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'json-schema-pg' }),
)

export type JsonSchemaPg = v.InferOutput<typeof JsonSchemaPgSchema>

export const DnsDomainSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'dns-domain' }),
)

export type DnsDomain = v.InferOutput<typeof DnsDomainSchema>

export const SksKubeconfigRequestSchema = v.pipe(
  v.pipe(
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
          v.description(
            'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
          ),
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
  ),
  v.metadata({ ref: 'sks-kubeconfig-request' }),
)

export type SksKubeconfigRequest = v.InferOutput<typeof SksKubeconfigRequestSchema>

export const JsonSchemaMysqlSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'json-schema-mysql' }),
)

export type JsonSchemaMysql = v.InferOutput<typeof JsonSchemaMysqlSchema>

export const DbaasPgDatabaseNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'dbaas-pg-database-name' }),
)

export type DbaasPgDatabaseName = v.InferOutput<typeof DbaasPgDatabaseNameSchema>

export const DbaasPgTargetVersionsSchema = v.pipe(
  v.picklist(['14', '17', '15', '18', '13', '16']),
  v.metadata({ ref: 'dbaas-pg-target-versions' }),
)

export type DbaasPgTargetVersions = v.InferOutput<typeof DbaasPgTargetVersionsSchema>

export const ZoneNameSchema = v.pipe(
  v.picklist([
    'ch-dk-2',
    'de-muc-1',
    'ch-gva-2',
    'at-vie-1',
    'de-fra-1',
    'bg-sof-1',
    'at-vie-2',
    'hr-zag-1',
  ]),
  v.metadata({ ref: 'zone-name' }),
)

export type ZoneName = v.InferOutput<typeof ZoneNameSchema>

export const InstanceTypeSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'instance-type' }),
)

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const JsonSchemaPgbouncerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'json-schema-pgbouncer' }),
)

export type JsonSchemaPgbouncer = v.InferOutput<typeof JsonSchemaPgbouncerSchema>

export const IamServicePolicyRuleSchema = v.pipe(
  v.partial(
    v.object({
      action: v.picklist(['allow', 'deny']),
      expression: v.string(),
      resources: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'iam-service-policy-rule' }),
)

export type IamServicePolicyRule = v.InferOutput<typeof IamServicePolicyRuleSchema>

export const IamAssumeRolePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(IamServicePolicyRuleSchema),
          v.description('IAM Assume Role Policy rules'),
        ),
      }),
    ),
    v.description('Assume Role Policy'),
  ),
  v.metadata({ ref: 'iam-assume-role-policy' }),
)

export type IamAssumeRolePolicy = v.InferOutput<typeof IamAssumeRolePolicySchema>

export const IamServicePolicySchema = v.pipe(
  v.partial(
    v.object({
      type: v.picklist(['rules', 'allow', 'deny']),
      rules: v.array(IamServicePolicyRuleSchema),
    }),
  ),
  v.metadata({ ref: 'iam-service-policy' }),
)

export type IamServicePolicy = v.InferOutput<typeof IamServicePolicySchema>

export const IamPolicySchema = v.pipe(
  v.pipe(
    v.object({
      'default-service-strategy': v.pipe(
        v.picklist(['allow', 'deny']),
        v.description('IAM default service strategy'),
      ),
      services: v.pipe(v.record(v.string(), IamServicePolicySchema), v.description('IAM services')),
    }),
    v.description('Policy'),
  ),
  v.metadata({ ref: 'iam-policy' }),
)

export type IamPolicy = v.InferOutput<typeof IamPolicySchema>

export const IamRoleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'iam-role' }),
)

export type IamRole = v.InferOutput<typeof IamRoleSchema>

export const UserSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const DbaasMysqlDatabaseNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'dbaas-mysql-database-name' }),
)

export type DbaasMysqlDatabaseName = v.InferOutput<typeof DbaasMysqlDatabaseNameSchema>

export const DbaasServiceMysqlSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-mysql' }),
)

export type DbaasServiceMysql = v.InferOutput<typeof DbaasServiceMysqlSchema>

export const JsonSchemaKafkaRestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'json-schema-kafka-rest' }),
)

export type JsonSchemaKafkaRest = v.InferOutput<typeof JsonSchemaKafkaRestSchema>

export const EnumKafkaAuthMethodSchema = v.pipe(
  v.picklist(['certificate', 'sasl']),
  v.metadata({ ref: 'enum-kafka-auth-method' }),
)

export type EnumKafkaAuthMethod = v.InferOutput<typeof EnumKafkaAuthMethodSchema>

export const DbaasServiceKafkaSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-kafka' }),
)

export type DbaasServiceKafka = v.InferOutput<typeof DbaasServiceKafkaSchema>

export const RouteSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'route' }),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const JsonSchemaValkeySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'json-schema-valkey' }),
)

export type JsonSchemaValkey = v.InferOutput<typeof JsonSchemaValkeySchema>

export const DbaasEndpointExternalPrometheusOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-external-prometheus-output' }),
)

export type DbaasEndpointExternalPrometheusOutput = v.InferOutput<
  typeof DbaasEndpointExternalPrometheusOutputSchema
>

export const DbaasUserPasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(256)),
  v.metadata({ ref: 'dbaas-user-password' }),
)

export type DbaasUserPassword = v.InferOutput<typeof DbaasUserPasswordSchema>

export const KeyRotationConfigSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'key-rotation-config' }),
)

export type KeyRotationConfig = v.InferOutput<typeof KeyRotationConfigSchema>

export const DisableKmsKeyRotationResponseSchema = v.pipe(
  v.object({ rotation: KeyRotationConfigSchema }),
  v.metadata({ ref: 'disable-kms-key-rotation-response' }),
)

export type DisableKmsKeyRotationResponse = v.InferOutput<
  typeof DisableKmsKeyRotationResponseSchema
>

export const DbaasClickhouseRolePrivilegeSchema = v.pipe(
  v.object({
    name: v.pipe(DbaasUserUsernameSchema, v.description('Access type')),
    database: v.optional(v.pipe(v.string(), v.description('Database'))),
    table: v.optional(v.pipe(v.string(), v.description('Table'))),
    'grant-option': v.optional(v.boolean()),
    column: v.optional(v.pipe(v.string(), v.description('Column'))),
    'is-partial-revoke': v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'dbaas-clickhouse-role-privilege' }),
)

export type DbaasClickhouseRolePrivilege = v.InferOutput<typeof DbaasClickhouseRolePrivilegeSchema>

export const ReplicaFailureSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'replica-failure' }),
)

export type ReplicaFailure = v.InferOutput<typeof ReplicaFailureSchema>

export const EnvMetadataEntrySchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('Value')),
      amount: v.pipe(v.number(), v.description('Amount')),
      unit: v.pipe(v.string(), v.description('Unit')),
    }),
  ),
  v.metadata({ ref: 'env-metadata-entry' }),
)

export type EnvMetadataEntry = v.InferOutput<typeof EnvMetadataEntrySchema>

export const EnvProductSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('Value')),
      metadata: v.pipe(v.array(EnvMetadataEntrySchema), v.description('Metadata')),
      impacts: v.pipe(v.array(EnvImpactIndicatorSchema), v.description('Impacts')),
    }),
  ),
  v.metadata({ ref: 'env-product' }),
)

export type EnvProduct = v.InferOutput<typeof EnvProductSchema>

export const QuotaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'quota' }),
)

export type Quota = v.InferOutput<typeof QuotaSchema>

export const SksAuditInitialBackoffSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
  v.metadata({ ref: 'sks-audit-initial-backoff' }),
)

export type SksAuditInitialBackoff = v.InferOutput<typeof SksAuditInitialBackoffSchema>

export const DbaasPgPoolNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
  v.metadata({ ref: 'dbaas-pg-pool-name' }),
)

export type DbaasPgPoolName = v.InferOutput<typeof DbaasPgPoolNameSchema>

export const EnumDatadogSiteSchema = v.pipe(
  v.picklist([
    'us3.datadoghq.com',
    'ddog-gov.com',
    'datadoghq.eu',
    'us5.datadoghq.com',
    'ap1.datadoghq.com',
    'datadoghq.com',
  ]),
  v.metadata({ ref: 'enum-datadog-site' }),
)

export type EnumDatadogSite = v.InferOutput<typeof EnumDatadogSiteSchema>

export const SksNodepoolTaintSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sks-nodepool-taint' }),
)

export type SksNodepoolTaint = v.InferOutput<typeof SksNodepoolTaintSchema>

export const DeployTargetSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Deploy Target description'),
        ),
      ),
    }),
    v.description('Deploy target'),
  ),
  v.metadata({ ref: 'deploy-target' }),
)

export type DeployTarget = v.InferOutput<typeof DeployTargetSchema>

export const RevisionStampSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'revision-stamp' }),
)

export type RevisionStamp = v.InferOutput<typeof RevisionStampSchema>

export const TemplateSchema = v.pipe(
  v.pipe(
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
        family: v.pipe(
          v.string(),
          v.description('Template family'),
          v.metadata({ readOnly: true }),
        ),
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
  ),
  v.metadata({ ref: 'template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const SshKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ssh-key' }),
)

export type SshKey = v.InferOutput<typeof SshKeySchema>

export const SnapshotRefSchema = v.pipe(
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
          v.description('Snapshot ID'),
        ),
      }),
    ),
    v.description('Snapshot reference'),
  ),
  v.metadata({ ref: 'snapshot-ref' }),
)

export type SnapshotRef = v.InferOutput<typeof SnapshotRefSchema>

export const InstanceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'instance' }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const SnapshotSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'snapshot' }),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const DbaasClickhouseGrantedRoleSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Granted role name')),
    uuid: v.optional(v.string()),
    'is-default': v.optional(v.boolean()),
    'with-admin-option': v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'dbaas-clickhouse-granted-role' }),
)

export type DbaasClickhouseGrantedRole = v.InferOutput<typeof DbaasClickhouseGrantedRoleSchema>

export const DbaasClickhouseRoleSchema = v.pipe(
  v.object({
    name: v.pipe(DbaasUserUsernameSchema, v.description('Role name')),
    uuid: v.optional(v.string()),
    privileges: v.optional(v.array(DbaasClickhouseRolePrivilegeSchema)),
    'granted-roles': v.optional(v.array(DbaasClickhouseGrantedRoleSchema)),
  }),
  v.metadata({ ref: 'dbaas-clickhouse-role' }),
)

export type DbaasClickhouseRole = v.InferOutput<typeof DbaasClickhouseRoleSchema>

export const DbaasClickhouseRolesSchema = v.pipe(
  v.partial(v.object({ roles: v.array(DbaasClickhouseRoleSchema) })),
  v.metadata({ ref: 'dbaas-clickhouse-roles' }),
)

export type DbaasClickhouseRoles = v.InferOutput<typeof DbaasClickhouseRolesSchema>

export const ListVpcEntrySchema = v.pipe(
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
  ),
  v.metadata({ ref: 'list-vpc-entry' }),
)

export type ListVpcEntry = v.InferOutput<typeof ListVpcEntrySchema>

export const DbaasEndpointRsyslogSecretsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-rsyslog-secrets' }),
)

export type DbaasEndpointRsyslogSecrets = v.InferOutput<typeof DbaasEndpointRsyslogSecretsSchema>

export const DbaasUserKafkaSecretsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-user-kafka-secrets' }),
)

export type DbaasUserKafkaSecrets = v.InferOutput<typeof DbaasUserKafkaSecretsSchema>

export const DbaasEndpointPrometheusSecretsSchema = v.pipe(
  v.partial(
    v.object({
      'basic-auth-password': v.pipe(
        v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
        v.description('Prometheus basic authentication password'),
      ),
    }),
  ),
  v.metadata({ ref: 'dbaas-endpoint-prometheus-secrets' }),
)

export type DbaasEndpointPrometheusSecrets = v.InferOutput<
  typeof DbaasEndpointPrometheusSecretsSchema
>

export const IamApiKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'iam-api-key' }),
)

export type IamApiKey = v.InferOutput<typeof IamApiKeySchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        'iam-user': v.pipe(UserSchema, v.description('Details about the IAM User')),
        'request-id': v.pipe(v.string(), v.description('Operation unique identifier')),
        'iam-role': v.pipe(IamRoleSchema, v.description('Details about the IAM Role')),
        zone: v.pipe(v.string(), v.description('Operation targeted zone')),
        'get-params': v.pipe(
          v.object({}),
          v.description('Query string parameters (free form map)'),
        ),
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
  ),
  v.metadata({ ref: 'event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ImpactBreakdownSchema = v.pipe(
  v.object({
    impact: v.record(v.string(), ImpactValueWithUnitSchema),
    zones: v.record(v.string(), ZoneImpactSchema),
  }),
  v.metadata({ ref: 'impact-breakdown' }),
)

export type ImpactBreakdown = v.InferOutput<typeof ImpactBreakdownSchema>

export const DbaasKafkaSchemaRegistryAclEntrySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'dbaas-kafka-schema-registry-acl-entry' }),
)

export type DbaasKafkaSchemaRegistryAclEntry = v.InferOutput<
  typeof DbaasKafkaSchemaRegistryAclEntrySchema
>

export const EnumMysqlAuthenticationPluginSchema = v.pipe(
  v.picklist(['caching_sha2_password', 'mysql_native_password']),
  v.metadata({ ref: 'enum-mysql-authentication-plugin' }),
)

export type EnumMysqlAuthenticationPlugin = v.InferOutput<
  typeof EnumMysqlAuthenticationPluginSchema
>

export const GenerateDataKeyResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'generate-data-key-response' }),
)

export type GenerateDataKeyResponse = v.InferOutput<typeof GenerateDataKeyResponseSchema>

export const AccessKeyOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operation: v.pipe(v.string(), v.description('Name of the operation')),
        tags: v.pipe(v.array(v.string()), v.description('Tags associated with the operation')),
      }),
    ),
    v.description('Access key operation'),
  ),
  v.metadata({ ref: 'access-key-operation' }),
)

export type AccessKeyOperation = v.InferOutput<typeof AccessKeyOperationSchema>

export const RevealAiApiKeyResponseSchema = v.pipe(
  v.pipe(
    v.object({ value: v.pipe(v.string(), v.description('Plaintext AI API key value')) }),
    v.description('Reveal AI API key response'),
  ),
  v.metadata({ ref: 'reveal-ai-api-key-response' }),
)

export type RevealAiApiKeyResponse = v.InferOutput<typeof RevealAiApiKeyResponseSchema>

export const AccessKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'access-key' }),
)

export type AccessKey = v.InferOutput<typeof AccessKeySchema>

export const DbaasClickhouseUserRoleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-clickhouse-user-role' }),
)

export type DbaasClickhouseUserRole = v.InferOutput<typeof DbaasClickhouseUserRoleSchema>

export const ListAiApiKeysResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'list-ai-api-keys-response' }),
)

export type ListAiApiKeysResponse = v.InferOutput<typeof ListAiApiKeysResponseSchema>

export const DbaasClickhouseUserAclConfigSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'dbaas-clickhouse-user-acl-config' }),
)

export type DbaasClickhouseUserAclConfig = v.InferOutput<typeof DbaasClickhouseUserAclConfigSchema>

export const InstanceTypeEntrySchema = v.pipe(
  v.pipe(
    v.object({
      family: v.pipe(v.string(), v.description('GPU family name')),
      authorized: v.pipe(
        v.boolean(),
        v.description('Whether this instance type is authorized based on server availability'),
      ),
    }),
    v.description('Instance type with authorization status'),
  ),
  v.metadata({ ref: 'instance-type-entry' }),
)

export type InstanceTypeEntry = v.InferOutput<typeof InstanceTypeEntrySchema>

export const ListAiInstanceTypesResponseSchema = v.pipe(
  v.pipe(
    v.object({ 'instance-types': v.array(InstanceTypeEntrySchema) }),
    v.description('List of available instance types with authorization status'),
  ),
  v.metadata({ ref: 'list-ai-instance-types-response' }),
)

export type ListAiInstanceTypesResponse = v.InferOutput<typeof ListAiInstanceTypesResponseSchema>

export const DbaasEndpointOpensearchSecretsSchema = v.pipe(
  v.partial(
    v.object({
      ca: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(16384)),
        v.description('PEM encoded CA certificate'),
      ),
    }),
  ),
  v.metadata({ ref: 'dbaas-endpoint-opensearch-secrets' }),
)

export type DbaasEndpointOpensearchSecrets = v.InferOutput<
  typeof DbaasEndpointOpensearchSecretsSchema
>

export const ErrorResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error-response' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const JsonSchemaPglookoutSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'json-schema-pglookout' }),
)

export type JsonSchemaPglookout = v.InferOutput<typeof JsonSchemaPglookoutSchema>

export const DbaasEndpointOpensearchInputUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-opensearch-input-update' }),
)

export type DbaasEndpointOpensearchInputUpdate = v.InferOutput<
  typeof DbaasEndpointOpensearchInputUpdateSchema
>

export const SuccessResponseSchema = v.pipe(
  v.object({
    status: v.optional(v.picklist(['success', 'target-registered', 'already-applied']), 'success'),
  }),
  v.metadata({ ref: 'success-response' }),
)

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const OrgConsumptionQuotaResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'org-consumption-quota-response' }),
)

export type OrgConsumptionQuotaResponse = v.InferOutput<typeof OrgConsumptionQuotaResponseSchema>

export const SksAuditUpdateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sks-audit-update' }),
)

export type SksAuditUpdate = v.InferOutput<typeof SksAuditUpdateSchema>

export const UpdateDeploymentRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'update-deployment-request' }),
)

export type UpdateDeploymentRequest = v.InferOutput<typeof UpdateDeploymentRequestSchema>

export const DbaasKafkaAclsSchema = v.pipe(
  v.partial(
    v.object({
      'topic-acl': v.array(DbaasKafkaTopicAclEntrySchema),
      'schema-registry-acl': v.array(DbaasKafkaSchemaRegistryAclEntrySchema),
    }),
  ),
  v.metadata({ ref: 'dbaas-kafka-acls' }),
)

export type DbaasKafkaAcls = v.InferOutput<typeof DbaasKafkaAclsSchema>

export const RateLimitedSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'rate-limited' }),
)

export type RateLimited = v.InferOutput<typeof RateLimitedSchema>

export const DbaasDatabaseNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
  v.metadata({ ref: 'dbaas-database-name' }),
)

export type DbaasDatabaseName = v.InferOutput<typeof DbaasDatabaseNameSchema>

export const EnumPgPoolModeSchema = v.pipe(
  v.picklist(['transaction', 'statement', 'session']),
  v.metadata({ ref: 'enum-pg-pool-mode' }),
)

export type EnumPgPoolMode = v.InferOutput<typeof EnumPgPoolModeSchema>

export const DbaasPgPoolUsernameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'dbaas-pg-pool-username' }),
)

export type DbaasPgPoolUsername = v.InferOutput<typeof DbaasPgPoolUsernameSchema>

export const JsonSchemaTimescaledbSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'json-schema-timescaledb' }),
)

export type JsonSchemaTimescaledb = v.InferOutput<typeof JsonSchemaTimescaledbSchema>

export const EnumPgSynchronousReplicationSchema = v.pipe(
  v.picklist(['quorum', 'off']),
  v.metadata({ ref: 'enum-pg-synchronous-replication' }),
)

export type EnumPgSynchronousReplication = v.InferOutput<typeof EnumPgSynchronousReplicationSchema>

export const DbaasServicePgSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-pg' }),
)

export type DbaasServicePg = v.InferOutput<typeof DbaasServicePgSchema>

export const EncryptRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'encrypt-request' }),
)

export type EncryptRequest = v.InferOutput<typeof EncryptRequestSchema>

export const EnvImpactReportSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(v.array(EnvMetadataEntrySchema), v.description('Metadata')),
      products: v.pipe(v.array(EnvProductSchema), v.description('Products')),
    }),
  ),
  v.metadata({ ref: 'env-impact-report' }),
)

export type EnvImpactReport = v.InferOutput<typeof EnvImpactReportSchema>

export const SksOidcSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sks-oidc' }),
)

export type SksOidc = v.InferOutput<typeof SksOidcSchema>

export const DbaasTaskSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-task' }),
)

export type DbaasTask = v.InferOutput<typeof DbaasTaskSchema>

export const DbaasEndpointRsyslogOptionalFieldsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-rsyslog-optional-fields' }),
)

export type DbaasEndpointRsyslogOptionalFields = v.InferOutput<
  typeof DbaasEndpointRsyslogOptionalFieldsSchema
>

export const OperationSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const IamApiKeyCreatedSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'iam-api-key-created' }),
)

export type IamApiKeyCreated = v.InferOutput<typeof IamApiKeyCreatedSchema>

export const GetDeploymentResponseSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.array(v.string()),
          v.description('Optional extra inference engine server CLI args'),
        ),
      ),
      model: ModelRefSchema,
    }),
    v.description('AI deployment'),
  ),
  v.metadata({ ref: 'get-deployment-response' }),
)

export type GetDeploymentResponse = v.InferOutput<typeof GetDeploymentResponseSchema>

export const ListRouteEntrySchema = v.pipe(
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
  ),
  v.metadata({ ref: 'list-route-entry' }),
)

export type ListRouteEntry = v.InferOutput<typeof ListRouteEntrySchema>

export const LiveBalanceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'live-balance' }),
)

export type LiveBalance = v.InferOutput<typeof LiveBalanceSchema>

export const ReplicaStateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'replica-state' }),
)

export type ReplicaState = v.InferOutput<typeof ReplicaStateSchema>

export const ReverseDnsRecordSchema = v.pipe(
  v.partial(v.object({ 'domain-name': DomainNameSchema })),
  v.metadata({ ref: 'reverse-dns-record' }),
)

export type ReverseDnsRecord = v.InferOutput<typeof ReverseDnsRecordSchema>

export const EnumMigrationStatusSchema = v.pipe(
  v.picklist(['running', 'syncing', 'failed', 'done']),
  v.metadata({ ref: 'enum-migration-status' }),
)

export type EnumMigrationStatus = v.InferOutput<typeof EnumMigrationStatusSchema>

export const DbaasMigrationStatusSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-migration-status' }),
)

export type DbaasMigrationStatus = v.InferOutput<typeof DbaasMigrationStatusSchema>

export const ReEncryptResponseSchema = v.pipe(
  v.object({
    ciphertext: v.pipe(
      v.string(),
      v.description(
        'The new Base64-encoded ciphertext block safely wrapped by the chosen destination key parameters.',
      ),
    ),
  }),
  v.metadata({ ref: 're-encrypt-response' }),
)

export type ReEncryptResponse = v.InferOutput<typeof ReEncryptResponseSchema>

export const DecryptRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'decrypt-request' }),
)

export type DecryptRequest = v.InferOutput<typeof DecryptRequestSchema>

export const UpdateAiApiKeyRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'update-ai-api-key-request' }),
)

export type UpdateAiApiKeyRequest = v.InferOutput<typeof UpdateAiApiKeyRequestSchema>

export const DbaasServiceThanosSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-thanos' }),
)

export type DbaasServiceThanos = v.InferOutput<typeof DbaasServiceThanosSchema>

export const DbaasEndpointElasticsearchSchema = v.pipe(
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
  v.metadata({ ref: 'dbaas-endpoint-elasticsearch' }),
)

export type DbaasEndpointElasticsearch = v.InferOutput<typeof DbaasEndpointElasticsearchSchema>

export const DbaasClickhouseUserRoleInputSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Role UUID'),
    ),
  }),
  v.metadata({ ref: 'dbaas-clickhouse-user-role-input' }),
)

export type DbaasClickhouseUserRoleInput = v.InferOutput<typeof DbaasClickhouseUserRoleInputSchema>

export const DecryptResponseSchema = v.pipe(
  v.object({
    plaintext: v.pipe(
      v.string(),
      v.description('The recovered Base64-encoded original plaintext payload.'),
    ),
  }),
  v.metadata({ ref: 'decrypt-response' }),
)

export type DecryptResponse = v.InferOutput<typeof DecryptResponseSchema>

export const ScheduleKmsKeyDeletionRequestSchema = v.pipe(
  v.object({
    'delay-days': v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(7), v.maxValue(30)), 30),
      v.description('Number of days to wait until deletion is final.'),
    ),
  }),
  v.metadata({ ref: 'schedule-kms-key-deletion-request' }),
)

export type ScheduleKmsKeyDeletionRequest = v.InferOutput<
  typeof ScheduleKmsKeyDeletionRequestSchema
>

export const DbaasDatadogTagSchema = v.pipe(
  v.object({
    comment: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(1024)), v.description('Optional tag explanation')),
    ),
    tag: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('Tag value'),
    ),
  }),
  v.metadata({ ref: 'dbaas-datadog-tag' }),
)

export type DbaasDatadogTag = v.InferOutput<typeof DbaasDatadogTagSchema>

export const DbaasExternalEndpointDatadogOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-external-endpoint-datadog-output' }),
)

export type DbaasExternalEndpointDatadogOutput = v.InferOutput<
  typeof DbaasExternalEndpointDatadogOutputSchema
>

export const EmptySchema = v.pipe(
  v.pipe(v.object({}), v.description('An empty map response')),
  v.metadata({ ref: 'empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ListModelsResponseEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'list-models-response-entry' }),
)

export type ListModelsResponseEntry = v.InferOutput<typeof ListModelsResponseEntrySchema>

export const ListModelsResponseSchema = v.pipe(
  v.pipe(
    v.object({ models: v.array(ListModelsResponseEntrySchema) }),
    v.description('AI model list'),
  ),
  v.metadata({ ref: 'list-models-response' }),
)

export type ListModelsResponse = v.InferOutput<typeof ListModelsResponseSchema>

export const InstancePoolRefSchema = v.pipe(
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
          v.description('Instance Pool ID'),
        ),
      }),
    ),
    v.description('Target Instance Pool'),
  ),
  v.metadata({ ref: 'instance-pool-ref' }),
)

export type InstancePoolRef = v.InferOutput<typeof InstancePoolRefSchema>

export const SosBucketUsageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sos-bucket-usage' }),
)

export type SosBucketUsage = v.InferOutput<typeof SosBucketUsageSchema>

export const KubeletImageGcSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'kubelet-image-gc' }),
)

export type KubeletImageGc = v.InferOutput<typeof KubeletImageGcSchema>

export const DbaasEndpointDatadogInputCreateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-datadog-input-create' }),
)

export type DbaasEndpointDatadogInputCreate = v.InferOutput<
  typeof DbaasEndpointDatadogInputCreateSchema
>

export const CreateKmsKeyRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'create-kms-key-request' }),
)

export type CreateKmsKeyRequest = v.InferOutput<typeof CreateKmsKeyRequestSchema>

export const DbaasUserMysqlSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('MySQL username')),
        password: v.pipe(v.string(), v.description('MySQL password')),
      }),
    ),
    v.description('MySQL User secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-mysql-secrets' }),
)

export type DbaasUserMysqlSecrets = v.InferOutput<typeof DbaasUserMysqlSecretsSchema>

export const ListDeploymentsResponseEntrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'list-deployments-response-entry' }),
)

export type ListDeploymentsResponseEntry = v.InferOutput<typeof ListDeploymentsResponseEntrySchema>

export const DbaasEndpointElasticsearchSecretsSchema = v.pipe(
  v.partial(
    v.object({
      ca: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(16384)),
        v.description('PEM encoded CA certificate'),
      ),
    }),
  ),
  v.metadata({ ref: 'dbaas-endpoint-elasticsearch-secrets' }),
)

export type DbaasEndpointElasticsearchSecrets = v.InferOutput<
  typeof DbaasEndpointElasticsearchSecretsSchema
>

export const NetworkingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'networking' }),
)

export type Networking = v.InferOutput<typeof NetworkingSchema>

export const DbaasUserGrafanaSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('Grafana username')),
        password: v.pipe(v.string(), v.description('Grafana password')),
      }),
    ),
    v.description('Grafana User secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-grafana-secrets' }),
)

export type DbaasUserGrafanaSecrets = v.InferOutput<typeof DbaasUserGrafanaSecretsSchema>

export const SksClusterLabelsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ ref: 'sks-cluster-labels' }),
)

export type SksClusterLabels = v.InferOutput<typeof SksClusterLabelsSchema>

export const SksNodepoolTaintsSchema = v.pipe(
  v.record(v.string(), SksNodepoolTaintSchema),
  v.metadata({ ref: 'sks-nodepool-taints' }),
)

export type SksNodepoolTaints = v.InferOutput<typeof SksNodepoolTaintsSchema>

export const SksNodepoolSchema = v.pipe(
  v.pipe(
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
        'deploy-target': v.pipe(
          DeployTargetRefSchema,
          v.description('Instance Pool Deploy Target'),
        ),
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
        'nvidia-mig-profiles': v.pipe(
          NvidiaMigProfilesSchema,
          v.description('Nvidia MIG Profiles'),
        ),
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
  ),
  v.metadata({ ref: 'sks-nodepool' }),
)

export type SksNodepool = v.InferOutput<typeof SksNodepoolSchema>

export const SksAuditSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sks-audit' }),
)

export type SksAudit = v.InferOutput<typeof SksAuditSchema>

export const SksClusterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'sks-cluster' }),
)

export type SksCluster = v.InferOutput<typeof SksClusterSchema>

export const DbaasValkeyUserSchema = v.pipe(
  v.object({
    username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
    type: v.optional(v.string()),
    'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
  }),
  v.metadata({ ref: 'dbaas-valkey-user' }),
)

export type DbaasValkeyUser = v.InferOutput<typeof DbaasValkeyUserSchema>

export const DbaasValkeyUsersSchema = v.pipe(
  v.partial(v.object({ users: v.array(DbaasValkeyUserSchema) })),
  v.metadata({ ref: 'dbaas-valkey-users' }),
)

export type DbaasValkeyUsers = v.InferOutput<typeof DbaasValkeyUsersSchema>

export const BlockStorageVolumeRefSchema = v.pipe(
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
          v.description('Block storage volume ID'),
        ),
      }),
    ),
    v.description('Target block storage volume'),
  ),
  v.metadata({ ref: 'block-storage-volume-ref' }),
)

export type BlockStorageVolumeRef = v.InferOutput<typeof BlockStorageVolumeRefSchema>

export const ScaleDeploymentRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'scale-deployment-request' }),
)

export type ScaleDeploymentRequest = v.InferOutput<typeof ScaleDeploymentRequestSchema>

export const DbaasIntegrationTypeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-integration-type' }),
)

export type DbaasIntegrationType = v.InferOutput<typeof DbaasIntegrationTypeSchema>

export const DbaasEndpointDatadogCommonSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-datadog-common' }),
)

export type DbaasEndpointDatadogCommon = v.InferOutput<typeof DbaasEndpointDatadogCommonSchema>

export const KeyMaterialSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'key-material' }),
)

export type KeyMaterial = v.InferOutput<typeof KeyMaterialSchema>

export const ListKmsKeysResponseEntrySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'list-kms-keys-response-entry' }),
)

export type ListKmsKeysResponseEntry = v.InferOutput<typeof ListKmsKeysResponseEntrySchema>

export const RotateAiApiKeyResponseSchema = v.pipe(
  v.pipe(
    v.object({ value: v.pipe(v.string(), v.description('Plaintext AI API key value')) }),
    v.description('Rotate AI API key response'),
  ),
  v.metadata({ ref: 'rotate-ai-api-key-response' }),
)

export type RotateAiApiKeyResponse = v.InferOutput<typeof RotateAiApiKeyResponseSchema>

export const EnumIntegrationTypesSchema = v.pipe(
  v.picklist(['datasource', 'logs', 'metrics']),
  v.metadata({ ref: 'enum-integration-types' }),
)

export type EnumIntegrationTypes = v.InferOutput<typeof EnumIntegrationTypesSchema>

export const DbaasIntegrationSettingsDatadogSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-integration-settings-datadog' }),
)

export type DbaasIntegrationSettingsDatadog = v.InferOutput<
  typeof DbaasIntegrationSettingsDatadogSchema
>

export const DbaasServiceGrafanaSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-grafana' }),
)

export type DbaasServiceGrafana = v.InferOutput<typeof DbaasServiceGrafanaSchema>

export const EnumOpensearchRulePermissionSchema = v.pipe(
  v.picklist(['admin', 'read', 'deny', 'readwrite', 'write']),
  v.metadata({ ref: 'enum-opensearch-rule-permission' }),
)

export type EnumOpensearchRulePermission = v.InferOutput<typeof EnumOpensearchRulePermissionSchema>

export const SecurityGroupSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'security-group' }),
)

export type SecurityGroup = v.InferOutput<typeof SecurityGroupSchema>

export const ZoneSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'zone' }),
)

export type Zone = v.InferOutput<typeof ZoneSchema>

export const DbaasMysqlUserPasswordSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9!#%^*_+={}()<>|.,;~?-]+$/),
    v.minCodePoints(8),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'dbaas-mysql-user-password' }),
)

export type DbaasMysqlUserPassword = v.InferOutput<typeof DbaasMysqlUserPasswordSchema>

export const DbaasOpensearchAclConfigSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-opensearch-acl-config' }),
)

export type DbaasOpensearchAclConfig = v.InferOutput<typeof DbaasOpensearchAclConfigSchema>

export const DbaasEndpointDatadogInputUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-datadog-input-update' }),
)

export type DbaasEndpointDatadogInputUpdate = v.InferOutput<
  typeof DbaasEndpointDatadogInputUpdateSchema
>

export const IngestMeteringRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ingest-metering-request' }),
)

export type IngestMeteringRequest = v.InferOutput<typeof IngestMeteringRequestSchema>

export const CreateAiApiKeyRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'create-ai-api-key-request' }),
)

export type CreateAiApiKeyRequest = v.InferOutput<typeof CreateAiApiKeyRequestSchema>

export const IngestMeteringResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ingest-metering-response' }),
)

export type IngestMeteringResponse = v.InferOutput<typeof IngestMeteringResponseSchema>

export const DbaasEndpointDatadogSettingsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-datadog-settings' }),
)

export type DbaasEndpointDatadogSettings = v.InferOutput<typeof DbaasEndpointDatadogSettingsSchema>

export const JsonSchemaOpensearchSchema = v.pipe(
  v.strictObject({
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
                v.description(
                  'The duration of time that login remains blocked after a failed login',
                ),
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
                v.description(
                  'The duration of time that login remains blocked after a failed login',
                ),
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
        ism_history_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [true] }),
        ),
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
  }),
  v.metadata({ ref: 'json-schema-opensearch' }),
)

export type JsonSchemaOpensearch = v.InferOutput<typeof JsonSchemaOpensearchSchema>

export const DbaasServiceOpensearchSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-opensearch' }),
)

export type DbaasServiceOpensearch = v.InferOutput<typeof DbaasServiceOpensearchSchema>

export const GetAiApiKeyResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'get-ai-api-key-response' }),
)

export type GetAiApiKeyResponse = v.InferOutput<typeof GetAiApiKeyResponseSchema>

export const EnumMasterLinkStatusSchema = v.pipe(
  v.picklist(['up', 'down']),
  v.metadata({ ref: 'enum-master-link-status' }),
)

export type EnumMasterLinkStatus = v.InferOutput<typeof EnumMasterLinkStatusSchema>

export const SksClusterRefSchema = v.pipe(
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
          v.description('SKS cluster ID'),
        ),
      }),
    ),
    v.description('SKS cluster reference'),
  ),
  v.metadata({ ref: 'sks-cluster-ref' }),
)

export type SksClusterRef = v.InferOutput<typeof SksClusterRefSchema>

export const ListDeploymentsResponseSchema = v.pipe(
  v.pipe(
    v.object({ deployments: v.array(ListDeploymentsResponseEntrySchema) }),
    v.description('AI deployment list'),
  ),
  v.metadata({ ref: 'list-deployments-response' }),
)

export type ListDeploymentsResponse = v.InferOutput<typeof ListDeploymentsResponseSchema>

export const AntiAffinityGroupSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'anti-affinity-group' }),
)

export type AntiAffinityGroup = v.InferOutput<typeof AntiAffinityGroupSchema>

export const BlockStorageSnapshotSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'block-storage-snapshot' }),
)

export type BlockStorageSnapshot = v.InferOutput<typeof BlockStorageSnapshotSchema>

export const DbaasExternalEndpointRsyslogOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-external-endpoint-rsyslog-output' }),
)

export type DbaasExternalEndpointRsyslogOutput = v.InferOutput<
  typeof DbaasExternalEndpointRsyslogOutputSchema
>

export const GetModelResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'get-model-response' }),
)

export type GetModelResponse = v.InferOutput<typeof GetModelResponseSchema>

export const DbaasEndpointElasticsearchInputUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-elasticsearch-input-update' }),
)

export type DbaasEndpointElasticsearchInputUpdate = v.InferOutput<
  typeof DbaasEndpointElasticsearchInputUpdateSchema
>

export const DbaasUserPostgresSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('Postgres username')),
        password: v.pipe(v.string(), v.description('Postgres password')),
      }),
    ),
    v.description('Postgres User secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-postgres-secrets' }),
)

export type DbaasUserPostgresSecrets = v.InferOutput<typeof DbaasUserPostgresSecretsSchema>

export const DbaasClickhouseAclConfigSchema = v.pipe(
  v.partial(v.object({ users: v.array(DbaasClickhouseUserAclConfigSchema) })),
  v.metadata({ ref: 'dbaas-clickhouse-acl-config' }),
)

export type DbaasClickhouseAclConfig = v.InferOutput<typeof DbaasClickhouseAclConfigSchema>

export const AiApiKeyValueSchema = v.pipe(
  v.pipe(
    v.object({ value: v.pipe(v.string(), v.description('Plaintext AI API key value')) }),
    v.description('AI API key plaintext value'),
  ),
  v.metadata({ ref: 'ai-api-key-value' }),
)

export type AiApiKeyValue = v.InferOutput<typeof AiApiKeyValueSchema>

export const ListKmsKeyRotationsResponseEntrySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'list-kms-key-rotations-response-entry' }),
)

export type ListKmsKeyRotationsResponseEntry = v.InferOutput<
  typeof ListKmsKeyRotationsResponseEntrySchema
>

export const ImpactErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({
      title: v.string(),
      status: v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
      detail: v.string(),
    }),
    v.description('Error response'),
  ),
  v.metadata({ ref: 'impact-error-response' }),
)

export type ImpactErrorResponse = v.InferOutput<typeof ImpactErrorResponseSchema>

export const DbaasEndpointRsyslogInputCreateSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.object({
        format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
        key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(16384)),
            v.description('PEM encoded client key'),
          ),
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-rsyslog-input-create' }),
)

export type DbaasEndpointRsyslogInputCreate = v.InferOutput<
  typeof DbaasEndpointRsyslogInputCreateSchema
>

export const DbaasEndpointOpensearchInputCreateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-endpoint-opensearch-input-create' }),
)

export type DbaasEndpointOpensearchInputCreate = v.InferOutput<
  typeof DbaasEndpointOpensearchInputCreateSchema
>

export const GetOrganizationUsageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'get-organization-usage-response' }),
)

export type GetOrganizationUsageResponse = v.InferOutput<typeof GetOrganizationUsageResponseSchema>

export const GetKmsKeyResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'get-kms-key-response' }),
)

export type GetKmsKeyResponse = v.InferOutput<typeof GetKmsKeyResponseSchema>

export const CreateKmsKeyResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'create-kms-key-response' }),
)

export type CreateKmsKeyResponse = v.InferOutput<typeof CreateKmsKeyResponseSchema>

export const DbaasServiceCommonSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-common' }),
)

export type DbaasServiceCommon = v.InferOutput<typeof DbaasServiceCommonSchema>

export const DbaasServiceValkeySchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('Service is protected against termination and powering off'),
      ),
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
  }),
  v.metadata({ ref: 'dbaas-service-valkey' }),
)

export type DbaasServiceValkey = v.InferOutput<typeof DbaasServiceValkeySchema>

export const SnapshotExportSchema = v.pipe(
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
          v.description('Snapshot export ID'),
          v.metadata({ readOnly: true }),
        ),
        'presigned-url': v.pipe(v.string(), v.description('Snapshot export presigned url')),
        md5sum: v.pipe(v.string(), v.description('Snapshot export md5 checksum')),
      }),
    ),
    v.description('Snapshot export information. This data is transient.'),
  ),
  v.metadata({ ref: 'snapshot-export' }),
)

export type SnapshotExport = v.InferOutput<typeof SnapshotExportSchema>

export const DbaasPostgresUsersSchema = v.pipe(
  v.partial(
    v.object({
      users: v.array(
        v.object({
          username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
          'allow-replication': v.optional(v.boolean()),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'dbaas-postgres-users' }),
)

export type DbaasPostgresUsers = v.InferOutput<typeof DbaasPostgresUsersSchema>

export const DbaasExternalEndpointSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'dbaas-external-endpoint' }),
)

export type DbaasExternalEndpoint = v.InferOutput<typeof DbaasExternalEndpointSchema>

export const DnsDomainRecordSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dns-domain-record' }),
)

export type DnsDomainRecord = v.InferOutput<typeof DnsDomainRecordSchema>

export const OrganizationSchema = v.pipe(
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
          v.description('Organization ID'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Organization name'),
          v.metadata({ readOnly: true }),
        ),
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
        city: v.pipe(
          v.string(),
          v.description('Organization city'),
          v.metadata({ readOnly: true }),
        ),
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
  ),
  v.metadata({ ref: 'organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const EnableKmsKeyRotationResponseSchema = v.pipe(
  v.object({ rotation: KeyRotationConfigSchema }),
  v.metadata({ ref: 'enable-kms-key-rotation-response' }),
)

export type EnableKmsKeyRotationResponse = v.InferOutput<typeof EnableKmsKeyRotationResponseSchema>

export const RotateKmsKeyResponseSchema = v.pipe(
  v.object({ rotation: KeyRotationConfigSchema }),
  v.metadata({ ref: 'rotate-kms-key-response' }),
)

export type RotateKmsKeyResponse = v.InferOutput<typeof RotateKmsKeyResponseSchema>

export const DbaasServiceComponentsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'dbaas-service-components' }),
)

export type DbaasServiceComponents = v.InferOutput<typeof DbaasServiceComponentsSchema>

export const ListKmsKeyRotationsResponseSchema = v.pipe(
  v.object({
    rotations: v.pipe(
      v.array(ListKmsKeyRotationsResponseEntrySchema),
      v.description(
        'A chronologically ordered collection tracking historical rotation lifecycle occurrences for this resource.',
      ),
    ),
  }),
  v.metadata({ ref: 'list-kms-key-rotations-response' }),
)

export type ListKmsKeyRotationsResponse = v.InferOutput<typeof ListKmsKeyRotationsResponseSchema>

export const BlockStorageVolumeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'block-storage-volume' }),
)

export type BlockStorageVolume = v.InferOutput<typeof BlockStorageVolumeSchema>

export const ReEncryptRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 're-encrypt-request' }),
)

export type ReEncryptRequest = v.InferOutput<typeof ReEncryptRequestSchema>

export const CreateDeploymentRequestSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.array(v.string()),
          v.description('Optional extra inference engine server CLI args'),
        ),
      ),
      model: ModelRefSchema,
    }),
    v.description('Deploy an AI model onto a set of GPUs'),
  ),
  v.metadata({ ref: 'create-deployment-request' }),
)

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const EnumMigrationMethodSchema = v.pipe(
  v.picklist(['dump', 'replication']),
  v.metadata({ ref: 'enum-migration-method' }),
)

export type EnumMigrationMethod = v.InferOutput<typeof EnumMigrationMethodSchema>

export const EnumSortOrderSchema = v.pipe(
  v.picklist(['desc', 'asc']),
  v.metadata({ ref: 'enum-sort-order' }),
)

export type EnumSortOrder = v.InferOutput<typeof EnumSortOrderSchema>

export const EnumPgVariantSchema = v.pipe(
  v.picklist(['timescale', 'aiven']),
  v.metadata({ ref: 'enum-pg-variant' }),
)

export type EnumPgVariant = v.InferOutput<typeof EnumPgVariantSchema>

export const SksAuditCreateSchema = v.pipe(
  v.pipe(
    v.object({
      endpoint: v.pipe(SksAuditEndpointSchema, v.description('Target Webserver URL')),
      'bearer-token': v.pipe(SksAuditBearerTokenSchema, v.description('Bearer token')),
      'initial-backoff': v.optional(
        v.pipe(SksAuditInitialBackoffSchema, v.description("Initial backoff (default '10s')")),
      ),
    }),
    v.description('Kubernetes Audit parameters'),
  ),
  v.metadata({ ref: 'sks-audit-create' }),
)

export type SksAuditCreate = v.InferOutput<typeof SksAuditCreateSchema>

export const UpdateAiApiKeyResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'update-ai-api-key-response' }),
)

export type UpdateAiApiKeyResponse = v.InferOutput<typeof UpdateAiApiKeyResponseSchema>

export const AiApiKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ai-api-key' }),
)

export type AiApiKey = v.InferOutput<typeof AiApiKeySchema>

export const DbaasUserThanosSecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(v.string(), v.description('Thanos username')),
        password: v.pipe(v.string(), v.description('Thanos password')),
      }),
    ),
    v.description('Thanos User secrets'),
  ),
  v.metadata({ ref: 'dbaas-user-thanos-secrets' }),
)

export type DbaasUserThanosSecrets = v.InferOutput<typeof DbaasUserThanosSecretsSchema>

export const ListKmsKeysResponseSchema = v.pipe(
  v.object({
    'kms-keys': v.pipe(
      v.array(ListKmsKeysResponseEntrySchema),
      v.description(
        'An array containing metadata entries for all available keys for your organization in the requested zone.',
      ),
    ),
  }),
  v.metadata({ ref: 'list-kms-keys-response' }),
)

export type ListKmsKeysResponse = v.InferOutput<typeof ListKmsKeysResponseSchema>

export const DbaasEndpointPrometheusSchema = v.pipe(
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
  v.metadata({ ref: 'dbaas-endpoint-prometheus' }),
)

export type DbaasEndpointPrometheus = v.InferOutput<typeof DbaasEndpointPrometheusSchema>
