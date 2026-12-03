import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const DbaasNodeStateProgressUpdateSchema = type({
  completed: type('boolean').describe('Indicates whether this phase has been completed or not'),
  'current?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Current progress for this phase. May be missing or null.'),
  'max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Maximum progress value for this phase. May be missing or null. May change.'),
  'min?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Minimum progress value for this phase. May be missing or null.'),
  phase: type("'stream' | 'basebackup' | 'prepare' | 'finalize'").describe(
    'Key identifying this phase',
  ),
  'unit?': type('string').describe(
    'Unit for current/min/max values. New units may be added.\n                        If null should be treated as generic unit',
  ),
}).describe('Extra information regarding the progress for current state')

export type DbaasNodeStateProgressUpdate = typeof DbaasNodeStateProgressUpdateSchema.infer

export const DbaasNodeStateSchema = type({
  name: type('string').describe('Name of the service node'),
  'progress-updates?': type(DbaasNodeStateProgressUpdateSchema)
    .array()
    .describe('Extra information regarding the progress for current state'),
  'role?': type("'standby' | 'master' | 'read-replica'").describe(
    'Role of this node. Only returned for a subset of service types',
  ),
  state: type("'leaving' | 'running' | 'syncing_data' | 'setting_up_vm' | 'unknown'").describe(
    'Current state of the service node',
  ),
}).describe('Automatic maintenance settings')

export type DbaasNodeState = typeof DbaasNodeStateSchema.infer

export const EnvImpactDetailSchema = type({
  'value?': type('string').describe('Value'),
  'amount?': type('number').describe('Amount'),
  'unit?': type('string').describe('Unit'),
})

export type EnvImpactDetail = typeof EnvImpactDetailSchema.infer

export const EnvImpactIndicatorSchema = type({
  'value?': type('string').describe('Value'),
  'amount?': type('number').describe('Amount'),
  'unit?': type('string').describe('Unit'),
  'details?': type(EnvImpactDetailSchema).array().describe('Details'),
})

export type EnvImpactIndicator = typeof EnvImpactIndicatorSchema.infer

export const DbaasEndpointElasticsearchInputCreateSchema = type({
  'settings?': type({
    'ca?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded CA certificate'),
    url: type('string')
      .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
      .describe('Elasticsearch connection URL'),
    'index-prefix': type('string')
      .and(/^[a-z0-9][a-z0-9-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('Elasticsearch index prefix'),
    'index-days-max?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
      .describe('Maximum number of days of logs to keep'),
    'timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
      .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
      .describe('Elasticsearch request timeout limit'),
  }),
})

export type DbaasEndpointElasticsearchInputCreate =
  typeof DbaasEndpointElasticsearchInputCreateSchema.infer

export const DbaasIntegrationSchema = type({
  'description?': type('string').describe('Description of the integration'),
  'settings?': type({}).describe('Integration settings'),
  'type?': type('string').describe('Integration type'),
  'is-enabled?': type('boolean').describe('Whether the integration is enabled or not'),
  'source?': type('string').describe('Source service name'),
  'is-active?': type('boolean').describe('Whether the integration is active or not'),
  'status?': type('string').describe('Integration status'),
  'id?': type('string.uuid').describe('Integration id'),
  'dest?': type('string').describe('Destination service name'),
})

export type DbaasIntegration = typeof DbaasIntegrationSchema.infer

export const DbaasServiceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DbaasServiceName = typeof DbaasServiceNameSchema.infer

export const DbaasServiceTypeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DbaasServiceTypeName = typeof DbaasServiceTypeNameSchema.infer

export const EnumServiceStateSchema = type("'running' | 'rebuilding' | 'rebalancing' | 'poweroff'")

export type EnumServiceState = typeof EnumServiceStateSchema.infer

export const DbaasServiceBackupSchema = type({
  'backup-name': type('string').describe('Internal name of this backup'),
  'backup-time': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Backup timestamp (ISO 8601)'),
  'data-size': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe("Backup's original size before compression"),
}).describe('List of backups for the service')

export type DbaasServiceBackup = typeof DbaasServiceBackupSchema.infer

export const JsonSchemaClickhouseSchema = type({
  'server_settings?': type({
    'vector_similarity_index_cache_size?': type('number >= 0 & number <= 0.5').describe(
      'Fraction of total server memory allocated to the vector similarity index cache. 0 disables the cache. Default is 0.07 (7% of server memory). Only effective on ClickHouse 25.8+.',
    ),
    '+': 'reject',
  }).describe(
    'ClickHouse server settings, which can be found in the `system.server_settings` table.',
  ),
  'tiered_storage_move_factor?': type('number >= 0 & number <= 1').describe(
    'The percentage of free disk space required on local storage before data is moved to object storage. A value of 0.2 means data is moved when local storage has less than 20% free space.',
  ),
})

export type JsonSchemaClickhouse = typeof JsonSchemaClickhouseSchema.infer

export const DbaasServiceNotificationSchema = type({
  level: type("'warning' | 'notice'").describe('Notification level'),
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Human notification message'),
  type: type("'service_powered_off_removal' | 'service_end_of_life'").describe('Notification type'),
  metadata: type({}).describe('Notification type'),
}).describe('Service notifications')

export type DbaasServiceNotification = typeof DbaasServiceNotificationSchema.infer

export const EnumComponentRouteSchema = type("'dynamic' | 'private' | 'public' | 'privatelink'")

export type EnumComponentRoute = typeof EnumComponentRouteSchema.infer

export const EnumComponentUsageSchema = type("'primary' | 'replica'")

export type EnumComponentUsage = typeof EnumComponentUsageSchema.infer

export const DbaasServiceUpdateSchema = type({
  'description?': type('string').describe('Description of the update'),
  'deadline?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deadline for installing the update'),
  'start-after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The earliest time the update will be automatically applied'),
  'start-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the update will be automatically applied'),
}).describe('Update waiting to be installed')

export type DbaasServiceUpdate = typeof DbaasServiceUpdateSchema.infer

export const DbaasServiceMaintenanceSchema = type({
  dow: type(
    "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
  ).describe('Day of week for installing updates'),
  time: type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('Time for installing updates, UTC'),
  updates: type(DbaasServiceUpdateSchema)
    .array()
    .describe('List of updates waiting to be installed'),
}).describe('Automatic maintenance settings')

export type DbaasServiceMaintenance = typeof DbaasServiceMaintenanceSchema.infer

export const DbaasUserUsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DbaasUserUsername = typeof DbaasUserUsernameSchema.infer

export const DbaasClickhouseUserSchema = type({
  username: DbaasUserUsernameSchema.describe('Username'),
  'uuid?': 'string.uuid',
  'required?': 'boolean',
})

export type DbaasClickhouseUser = typeof DbaasClickhouseUserSchema.infer

export const DbaasServiceClickhouseSchema = type({
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'uri?': 'string[]',
    'mysql-uri?': 'string',
    'arrowflight-uri?': 'string',
  }).describe('ClickHouse connection information properties'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'ip-filter?': type('string[]').describe('Allowed CIDR address blocks for incoming connections'),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'clickhouse-settings?': JsonSchemaClickhouseSchema.describe('ClickHouse-specific settings'),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      'ssl?': type('boolean').describe(
        'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
      ),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'version?': type('string').describe('ClickHouse version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'users?': type(DbaasClickhouseUserSchema).array().describe('List of ClickHouse users'),
})

export type DbaasServiceClickhouse = typeof DbaasServiceClickhouseSchema.infer

export const EncryptResponseSchema = type({
  ciphertext: type('string').describe('The resulting Base64-encoded ciphertext after encryption.'),
})

export type EncryptResponse = typeof EncryptResponseSchema.infer

export const PrivateNetworkRefSchema = type({
  'id?': type('string.uuid').describe('Private network ID'),
}).describe('Private network reference')

export type PrivateNetworkRef = typeof PrivateNetworkRefSchema.infer

export const SksAuditEndpointSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type SksAuditEndpoint = typeof SksAuditEndpointSchema.infer

export const ScheduleKmsKeyDeletionResponseSchema = type({
  'delete-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the key deletion'),
})

export type ScheduleKmsKeyDeletionResponse = typeof ScheduleKmsKeyDeletionResponseSchema.infer

export const GetDeploymentLogsEntrySchema = type({
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the log entry'),
  node: type('string').describe('Node identifier'),
  message: type('string').describe('Log message content'),
}).describe('A single log entry')

export type GetDeploymentLogsEntry = typeof GetDeploymentLogsEntrySchema.infer

export const GetDeploymentLogsResponseSchema = type({
  logs: type(GetDeploymentLogsEntrySchema).array().describe('List of log entries'),
}).describe('Deployment logs')

export type GetDeploymentLogsResponse = typeof GetDeploymentLogsResponseSchema.infer

export const JsonSchemaSchemaRegistrySchema = type({
  'leader_eligibility?': type('boolean').describe(
    'If true, Karapace / Schema Registry on the service nodes can participate in leader election. It might be needed to disable this when the schemas topic is replicated to a secondary cluster and Karapace / Schema Registry there must not participate in leader election. Defaults to `true`.',
  ),
  'topic_name?': type('string')
    .and(/^(?!\.$|\.\.$)[-_.A-Za-z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
    .describe(
      "The durable single partition topic that acts as the durable log for the data. This topic must be compacted to avoid losing data due to retention policy. Please note that changing this configuration in an existing Schema Registry / Karapace setup leads to previous schemas being inaccessible, data encoded with them potentially unreadable and schema ID sequence put out of order. It's only possible to do the switch while Schema Registry / Karapace is disabled. Defaults to `_schemas`.",
    ),
  '+': 'reject',
})

export type JsonSchemaSchemaRegistry = typeof JsonSchemaSchemaRegistrySchema.infer

export const DbaasEndpointOpensearchSchema = type({
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('OpenSearch connection URL'),
  'index-prefix': type('string')
    .and(/^[a-z0-9][a-z0-9-_.]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('OpenSearch index prefix'),
  'index-days-max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
    .describe('Maximum number of days of logs to keep'),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
    .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
    .describe('OpenSearch request timeout limit'),
})

export type DbaasEndpointOpensearch = typeof DbaasEndpointOpensearchSchema.infer

export const ResourceSchema = type({
  'id?': type('string.uuid').describe('Resource ID'),
  'name?': type('string').describe('Resource name'),
}).describe('Resource')

export type Resource = typeof ResourceSchema.infer

export const DbaasKafkaAclIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type DbaasKafkaAclId = typeof DbaasKafkaAclIdSchema.infer

export const DbaasKafkaTopicAclEntrySchema = type({
  'id?': DbaasKafkaAclIdSchema.describe('Kafka ACL ID'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Kafka username or username pattern'),
  topic: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
    .describe('Kafka topic name or pattern'),
  permission: type("'admin' | 'read' | 'readwrite' | 'write'").describe('Kafka permission'),
})

export type DbaasKafkaTopicAclEntry = typeof DbaasKafkaTopicAclEntrySchema.infer

export const InstanceStateSchema = type(
  "'expunging' | 'starting' | 'destroying' | 'running' | 'stopping' | 'stopped' | 'migrating' | 'error' | 'destroyed'",
)

export type InstanceState = typeof InstanceStateSchema.infer

export const EnumExternalEndpointTypesSchema = type(
  "'prometheus' | 'opensearch' | 'rsyslog' | 'datadog' | 'elasticsearch'",
)

export type EnumExternalEndpointTypes = typeof EnumExternalEndpointTypesSchema.infer

export const OrganizationUsageSchema = type({
  'gpu3?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('GPU3 count'),
  'gpua30?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('GPUA30 count'),
  'gpu3080ti?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('GPU3080TI count'),
  gpu: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Total GPU count (sum of all GPU types)'),
  'gpua5000?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('GPUA5000 count'),
  'gpurtx6000pro?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('GPURTX6000PRO count'),
}).describe('Organization GPU usage')

export type OrganizationUsage = typeof OrganizationUsageSchema.infer

export const GetConfederatioUsageResponseSchema = type({
  'organizations-usages': type({ '[string]': OrganizationUsageSchema }),
}).describe('GPU usage for all organizations')

export type GetConfederatioUsageResponse = typeof GetConfederatioUsageResponseSchema.infer

export const ModelRefSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Associated model name'),
  'id?': type('string.uuid').describe('Associated model ID'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('Model reference. Provide either id or name.')

export type ModelRef = typeof ModelRefSchema.infer

export const DbaasClickhouseUsersSchema = type({
  'users?': type(DbaasClickhouseUserSchema).array(),
})

export type DbaasClickhouseUsers = typeof DbaasClickhouseUsersSchema.infer

export const DbaasPgPoolSizeSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
  .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))

export type DbaasPgPoolSize = typeof DbaasPgPoolSizeSchema.infer

export const BlockStorageSnapshotRefSchema = type({
  'id?': type('string.uuid').describe('Block storage snapshot ID'),
}).describe('Target block storage snapshot')

export type BlockStorageSnapshotRef = typeof BlockStorageSnapshotRefSchema.infer

export const SecurityGroupResourceSchema = type({
  'id?': type('string.uuid').describe('Security Group ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Security Group name'),
  'visibility?': type("'private' | 'public'").describe(
    'Whether this points to a public security group. This is only valid when in the context of\n                   a rule addition which uses a public security group as a source or destination.',
  ),
}).describe('Security Group')

export type SecurityGroupResource = typeof SecurityGroupResourceSchema.infer

export const SecurityGroupRuleSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Security Group rule description'),
  'start-port?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
    .describe('Start port of the range'),
  'protocol?': type("'tcp' | 'esp' | 'icmp' | 'udp' | 'gre' | 'ah' | 'ipip' | 'icmpv6'").describe(
    'Network protocol',
  ),
  'icmp?': type({
    'code?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
      .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
    'type?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
      .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
  }).describe('ICMP details'),
  'end-port?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
    .describe('End port of the range'),
  'security-group?': SecurityGroupResourceSchema.describe('Security Group allowed'),
  'id?': type('string.uuid').describe('Security Group rule ID'),
  'network?': type('string').describe('CIDR-formatted network allowed'),
  'flow-direction?': type("'ingress' | 'egress'").describe('Network flow direction to match'),
}).describe('Security Group rule')

export type SecurityGroupRule = typeof SecurityGroupRuleSchema.infer

export const GenerateDataKeyRequestSchema = type({
  'key-spec?': "'AES-256'",
  'bytes-count?': 'number.integer >= 1 & number.integer <= 1024',
  'encryption-context?': type('string | null').describe(
    'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
  ),
})

export type GenerateDataKeyRequest = typeof GenerateDataKeyRequestSchema.infer

export const RecomputeBundleResponseSchema = type({
  message: type('string').describe('Status message describing the result'),
}).describe('Response from bundle recompute operation')

export type RecomputeBundleResponse = typeof RecomputeBundleResponseSchema.infer

export const DbaasEndpointPrometheusPayloadSchema = type({
  'settings?': type({
    'basic-auth-password?': type('string')
      .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe('Prometheus basic authentication password'),
    'basic-auth-username?': type('string')
      .and(/^[a-z0-9\-@_]{5,32}$/)
      .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('Prometheus basic authentication username'),
  }),
})

export type DbaasEndpointPrometheusPayload = typeof DbaasEndpointPrometheusPayloadSchema.infer

export const SksNodepoolLabelsSchema = type({ '[string]': 'string' })

export type SksNodepoolLabels = typeof SksNodepoolLabelsSchema.infer

export const AntiAffinityGroupRefSchema = type({
  'id?': type('string.uuid').describe('Anti-affinity group ID'),
}).describe('Anti-affinity group reference')

export type AntiAffinityGroupRef = typeof AntiAffinityGroupRefSchema.infer

export const CreateAiApiKeyResponseSchema = type({
  'updated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  name: type('string').describe('Human-readable name for the AI API key'),
  value: type('string').describe('Plaintext AI API key value'),
  scope: type('string').describe(
    "Key scope: 'public' for all deployments, or a specific deployment UUID",
  ),
  id: type('string.uuid').describe('AI API key ID'),
  'org-uuid': type('string.uuid').describe('Organization UUID that owns this key'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
}).describe('Create AI API key response')

export type CreateAiApiKeyResponse = typeof CreateAiApiKeyResponseSchema.infer

export const SksAuditBearerTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type SksAuditBearerToken = typeof SksAuditBearerTokenSchema.infer

export const DbaasEndpointOpensearchOptionalFieldsSchema = type({
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('OpenSearch connection URL'),
  'index-prefix?': type('string')
    .and(/^[a-z0-9][a-z0-9-_.]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('OpenSearch index prefix'),
  'index-days-max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
    .describe('Maximum number of days of logs to keep'),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
    .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
    .describe('OpenSearch request timeout limit'),
})

export type DbaasEndpointOpensearchOptionalFields =
  typeof DbaasEndpointOpensearchOptionalFieldsSchema.infer

export const DbaasEndpointOpensearchOutputSchema = type({
  'name?': type('string').describe('External integration endpoint name'),
  'type?': EnumExternalEndpointTypesSchema.describe('External integration endpoint type'),
  'id?': type('string.uuid').describe('External integration endpoint id'),
  'settings?': DbaasEndpointOpensearchOptionalFieldsSchema.describe(
    'External integration OpenSearch logs configuration',
  ),
})

export type DbaasEndpointOpensearchOutput = typeof DbaasEndpointOpensearchOutputSchema.infer

export const DbaasEndpointElasticsearchOptionalFieldsSchema = type({
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Elasticsearch connection URL'),
  'index-prefix?': type('string')
    .and(/^[a-z0-9][a-z0-9-_.]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Elasticsearch index prefix'),
  'index-days-max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
    .describe('Maximum number of days of logs to keep'),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
    .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
    .describe('Elasticsearch request timeout limit'),
})

export type DbaasEndpointElasticsearchOptionalFields =
  typeof DbaasEndpointElasticsearchOptionalFieldsSchema.infer

export const DbaasEndpointElasticsearchOutputSchema = type({
  'name?': type('string').describe('External integration endpoint name'),
  'type?': EnumExternalEndpointTypesSchema.describe('External integration endpoint type'),
  'id?': type('string.uuid').describe('External integration endpoint id'),
  'settings?': DbaasEndpointElasticsearchOptionalFieldsSchema.describe(
    'External integration ElasticSearch logs configuration',
  ),
})

export type DbaasEndpointElasticsearchOutput = typeof DbaasEndpointElasticsearchOutputSchema.infer

export const InferenceEngineParameterEntrySchema = type({
  'description?': type('string').describe('Parameter description'),
  'allowed-values?': type('string[]').describe('Allowed values'),
  'default?': type('string').describe('Default value if nothing is specified'),
  'name?': type('string').describe('Parameter name'),
  'section?': type('string').describe('Section'),
  'type?': type('string').describe('Parameter type'),
  'flags?': type('string[]').describe('Flag name'),
}).describe('inference-engine parameter definition')

export type InferenceEngineParameterEntry = typeof InferenceEngineParameterEntrySchema.infer

export const GetInferenceEngineHelpResponseSchema = type({
  parameters: type(InferenceEngineParameterEntrySchema).array(),
}).describe('List of allowed inference-engine parameters')

export type GetInferenceEngineHelpResponse = typeof GetInferenceEngineHelpResponseSchema.infer

export const LabelsSchema = type({ '[string]': 'string' })

export type Labels = typeof LabelsSchema.infer

export const SubnetSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Subnet description'),
  'labels?': LabelsSchema.describe('Resource labels'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Subnet name'),
  'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
  'addressfamily?': type("'inet4' | 'dual'").describe('Subnet address family'),
  'address-space?': type("'private'").describe('Subnet address space'),
  'instances?': type(
    type({
      'id?': type('string.uuid').describe('Instance uuid'),
      'ipv4?': type('string.ip.v4').describe('Instance Ipv4 address'),
    }).describe('Subnet attachements'),
  )
    .array()
    .describe('Instances attached to the subnet'),
  'id?': type('string.uuid').describe('Subnet ID'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Subnet creation date'),
}).describe('Subnet')

export type Subnet = typeof SubnetSchema.infer

export const ImpactValueWithUnitSchema = type({ unit: 'string', value: 'number' })

export type ImpactValueWithUnit = typeof ImpactValueWithUnitSchema.infer

export const ImpactResourceTreeNodeSchema = scope({
  ImpactValueWithUnitSchema: ImpactValueWithUnitSchema,
  ImpactResourceTreeNodeSchema: [
    {
      impact: { '[string]': 'ImpactValueWithUnitSchema' },
      usage: 'ImpactValueWithUnitSchema',
      resources: { '[string]': 'ImpactResourceTreeNodeSchema' },
    },
    '@',
    'Hierarchical breakdown of impact for a given level in the catalog tree',
  ],
}).export().ImpactResourceTreeNodeSchema

export type ImpactResourceTreeNode = typeof ImpactResourceTreeNodeSchema.infer

export const ZoneImpactSchema = type({
  impact: type({ '[string]': ImpactValueWithUnitSchema }),
  resources: type({ '[string]': ImpactResourceTreeNodeSchema }),
}).describe('Hierarchical breakdown of impact in a given zone')

export type ZoneImpact = typeof ZoneImpactSchema.infer

export const DbaasUserValkeySecretsSchema = type({
  'username?': type('string').describe('Valkey username'),
  'password?': type('string').describe('Valkey password'),
}).describe('Valkey User secrets')

export type DbaasUserValkeySecrets = typeof DbaasUserValkeySecretsSchema.infer

export const EnumRsyslogFormatSchema = type("'custom' | 'rfc3164' | 'rfc5424'")

export type EnumRsyslogFormat = typeof EnumRsyslogFormatSchema.infer

export const DbaasEndpointRsyslogInputUpdateSchema = type({
  'settings?': type({
    'format?': EnumRsyslogFormatSchema.describe('Message format'),
    'key?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded client key'),
    'logline?': type('string')
      .and(/^[ -~\t]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
      .describe('Custom syslog message format'),
    'server?': type('string')
      .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Rsyslog server IP address or hostname'),
    'ca?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded CA certificate'),
    'cert?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded client certificate'),
    'tls?': type('boolean').describe('Require TLS'),
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
      .describe('Rsyslog server port'),
    'sd?': type('string')
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
      .describe('Structured data block for log message'),
    'max-message-size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
      .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
      .describe('Rsyslog max message size'),
  }),
})

export type DbaasEndpointRsyslogInputUpdate = typeof DbaasEndpointRsyslogInputUpdateSchema.infer

export const DbaasUserClickhouseSecretsSchema = type({
  'username?': type('string').describe('ClickHouse username'),
  'password?': type('string').describe('ClickHouse password'),
}).describe('ClickHouse User secrets')

export type DbaasUserClickhouseSecrets = typeof DbaasUserClickhouseSecretsSchema.infer

export const JsonSchemaGrafanaSchema = type({
  'allow_embedding?': 'boolean',
  'cookie_samesite?': "'lax' | 'strict' | 'none'",
  'dashboard_previews_enabled?': type('boolean').describe(
    'This feature is new in Grafana 9 and is quite resource intensive. It may cause low-end plans to work more slowly while the dashboard previews are rendering.',
  ),
  'metrics_enabled?': 'boolean',
  'auth_azuread?': type({
    'allow_sign_up?': 'boolean',
    'allowed_domains?': type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 50')),
    'allowed_groups?': type(
      type(
        type('string')
          .and(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      ).array(),
    ).and(type('unknown[] <= 50')),
    auth_url: type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    client_id: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    client_secret: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    token_url: type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    '+': 'reject',
  }),
  'alerting_enabled?': 'boolean',
  'wal?': type('boolean').describe(
    'Setting to enable/disable Write-Ahead Logging. The default value is false (disabled).',
  ),
  'unified_alerting_enabled?': 'boolean',
  'auth_github?': type({
    'allow_sign_up?': 'boolean',
    'allowed_organizations?': type(
      type(
        type('string')
          .and(/^[A-Za-z0-9-]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    ).and(type('unknown[] <= 50')),
    'auto_login?': 'boolean',
    client_id: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    client_secret: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    'skip_org_role_sync?': 'boolean',
    'team_ids?': type(
      type('number.integer >= 1 & number.integer <= 9223372036854776000').array(),
    ).and(type('unknown[] <= 50')),
    '+': 'reject',
  }),
  'user_auto_assign_org?': 'boolean',
  'dataproxy_send_user_header?': 'boolean',
  'google_analytics_ua_id?': type('string')
    .and(/^(G|UA|YT|MO)-[a-zA-Z0-9-]+$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'dashboards_versions_to_keep?': 'number.integer >= 1 & number.integer <= 100',
  'editors_can_admin?': 'boolean',
  'smtp_server?': type({
    from_address: type('string')
      .and(
        /^[A-Za-z0-9_\-\.+'&]+@(([\da-zA-Z])([_\w-]{0,62})\.){0,127}(([\da-zA-Z])[_\w-]{0,61})?([\da-zA-Z]\.((xn\-\-[a-zA-Z\d]+)|([a-zA-Z\d]{2,})))$/,
      )
      .narrow((data, ctx) => [...data].length <= 319 || ctx.mustBe('at most 319 characters')),
    'from_name?': type(
      type('string')
        .and(/^[^\x00-\x1F]+$/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    ).or('null'),
    host: type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    'password?': type(
      type('string')
        .and(/^[^\x00-\x1F]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    port: 'number.integer >= 1 & number.integer <= 65535',
    'skip_verify?': 'boolean',
    'starttls_policy?': "'OpportunisticStartTLS' | 'MandatoryStartTLS' | 'NoStartTLS'",
    'username?': type(
      type('string')
        .and(/^[^\x00-\x1F]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    '+': 'reject',
  }),
  'auth_gitlab?': type({
    'allow_sign_up?': 'boolean',
    allowed_groups: type(
      type(
        type('string')
          .and(/^[a-z0-9-_\/]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    ).and(type('unknown[] <= 50')),
    'api_url?': type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    'auth_url?': type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    client_id: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    client_secret: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    'token_url?': type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    '+': 'reject',
  }),
  'alerting_nodata_or_nullvalues?': "'alerting' | 'no_data' | 'keep_state' | 'ok'",
  'auth_basic_enabled?': 'boolean',
  'date_formats?': type({
    'default_timezone?': type('string')
      .and(
        /^([a-zA-Z_]+\/){1,2}[a-zA-Z_-]+$|^(Etc\/)?([Uu][Tt][Cc]|[Gg][Mm][Tt])([+-](\d){1,2})?$|^([Ff][Aa][Cc][Tt][Oo][Rr][Yy])$|^([Bb][Rr][Oo][Ww][Ss][Ee][Rr])$/,
      )
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    'full_date?': type('string')
      .and(
        /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
      )
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'interval_day?': type('string')
      .and(
        /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
      )
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'interval_hour?': type('string')
      .and(
        /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
      )
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'interval_minute?': type('string')
      .and(
        /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
      )
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'interval_month?': type('string')
      .and(
        /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
      )
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'interval_second?': type('string')
      .and(
        /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
      )
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'interval_year?': type('string')
      .and(
        /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
      )
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    '+': 'reject',
  }),
  'service_log?': type('boolean | null').describe(
    'Store logs for the service so that they are available in the HTTP API and console.',
  ),
  'disable_gravatar?': 'boolean',
  'user_auto_assign_org_role?': "'Viewer' | 'Admin' | 'Editor'",
  'dataproxy_timeout?': 'number.integer >= 15 & number.integer <= 90',
  'viewers_can_edit?': 'boolean',
  'dashboards_min_refresh_interval?': type('string')
    .and(/^[0-9]+(ms|s|m|h|d)$/)
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'Signed sequence of decimal numbers, followed by a unit suffix (ms, s, m, h, d), e.g. 30s, 1h',
    ),
  'auth_google?': type({
    'allow_sign_up?': 'boolean',
    allowed_domains: type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 64')),
    client_id: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    client_secret: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    '+': 'reject',
  }),
  'oauth_allow_insecure_email_lookup?': 'boolean',
  'alerting_max_annotations_to_keep?': 'number.integer >= 0 & number.integer <= 1000000',
  'auth_generic_oauth?': type({
    'scopes?': type(
      type(
        type('string')
          .and(/^[\S]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    ).and(type('unknown[] <= 50')),
    'allowed_domains?': type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 50')),
    'allowed_organizations?': type(
      type(
        type('string')
          .and(/^[\S]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      ).array(),
    ).and(type('unknown[] <= 50')),
    token_url: type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    'name?': type('string')
      .and(/^[a-zA-Z0-9_\- ]+$/)
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    auth_url: type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    api_url: type('string').narrow(
      (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
    ),
    'auto_login?': 'boolean',
    client_id: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    client_secret: type('string')
      .and(/^[ -~]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    'allow_sign_up?': 'boolean',
    '+': 'reject',
  }),
  'custom_domain?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Serve the web frontend using a custom CNAME pointing to the Aiven DNS name'),
  'alerting_error_or_timeout?': "'alerting' | 'keep_state'",
})

export type JsonSchemaGrafana = typeof JsonSchemaGrafanaSchema.infer

export const DbaasUserKafkaConnectSecretsSchema = type({
  'username?': type('string').describe('Kafka Connect username'),
  'password?': type('string').describe('Kafka Connect password'),
}).describe('Kafka Connect secrets')

export type DbaasUserKafkaConnectSecrets = typeof DbaasUserKafkaConnectSecretsSchema.infer

export const DeleteModelConflictResponseSchema = type({
  'deployments?': type('string[]').describe('Deployments using models'),
}).describe('Model is in use: deletion forbidden')

export type DeleteModelConflictResponse = typeof DeleteModelConflictResponseSchema.infer

export const DbaasBackupConfigSchema = type({
  'max-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Maximum number of backups to keep. Zero when no backups are created.'),
  'interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe(
      'The interval, in hours, at which backups are generated.\n                                            For some services, like PostgreSQL, this is the interval\n                                            at which full snapshots are taken and continuous incremental\n                                            backup stream is maintained in addition to that.',
    ),
  'recovery-mode?': type('string').describe(
    "Mechanism how backups can be restored. 'regular'\n                                            means a backup is restored as is so that the system\n                                            is restored to the state it was when the backup was generated.\n                                            'pitr' means point-in-time-recovery, which allows restoring the system to any state since the first available full snapshot.",
  ),
  'frequent-interval-minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Interval of taking a frequent backup in service types supporting different backup schedules',
    ),
  'frequent-oldest-age-minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Maximum age of the oldest frequent backup in service types supporting different backup schedules',
    ),
  'infrequent-interval-minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Interval of taking a frequent backup in service types supporting different backup schedules',
    ),
  'infrequent-oldest-age-minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Maximum age of the oldest infrequent backup in service types supporting different backup schedules',
    ),
}).describe('DBaaS plan backup config')

export type DbaasBackupConfig = typeof DbaasBackupConfigSchema.infer

export const DbaasPlanSchema = type({
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('DBaaS plan node count'),
  'backup-config?': DbaasBackupConfigSchema.describe('DBaaS plan backup config'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('DBaaS plan CPU count per node'),
  'family?': type('string').describe('Instance family subset which the service can use'),
  'disk-space?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DBaaS plan disk space'),
  'authorized?': type('boolean').describe('Requires authorization or publicly available'),
  'name?': type('string').describe('DBaaS plan name'),
  'max-memory-percent?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('DBaaS plan max memory allocated percentage'),
  'zones?': type('string[]').describe('Zones where the plan is available'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('DBaaS plan memory count per node'),
}).describe('DBaaS plan')

export type DbaasPlan = typeof DbaasPlanSchema.infer

export const DbaasServiceTypeSchema = type({
  'name?': DbaasServiceTypeNameSchema.describe('DbaaS service name'),
  'available-versions?': type('string[]').describe('DbaaS service available versions'),
  'default-version?': type('string').describe('DbaaS service default version'),
  'description?': type('string').describe('DbaaS service description'),
  'plans?': type(DbaasPlanSchema).array().describe('DbaaS service plans'),
}).describe('DBaaS service')

export type DbaasServiceType = typeof DbaasServiceTypeSchema.infer

export const JsonSchemaKafkaConnectSchema = type({
  'producer_buffer_memory?': type(
    'number.integer >= 5242880 & number.integer <= 134217728',
  ).describe(
    'The total bytes of memory the producer can use to buffer records waiting to be sent to the broker (defaults to 33554432).',
  ),
  'consumer_max_poll_interval_ms?': type(
    'number.integer >= 1 & number.integer <= 2147483647',
  ).describe(
    'The maximum delay in milliseconds between invocations of poll() when using consumer group management (defaults to 300000).',
  ),
  'producer_compression_type?': type("'gzip' | 'snappy' | 'lz4' | 'zstd' | 'none'").describe(
    "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
  ),
  'connector_client_config_override_policy?': type("'None' | 'All'").describe(
    'Defines what client configurations can be overridden by the connector. Default is None',
  ),
  'offset_flush_interval_ms?': type('number.integer >= 1 & number.integer <= 100000000').describe(
    'The interval at which to try committing offsets for tasks (defaults to 60000).',
  ),
  'scheduled_rebalance_max_delay_ms?': type(
    'number.integer >= 0 & number.integer <= 600000',
  ).describe(
    'The maximum delay that is scheduled in order to wait for the return of one or more departed workers before rebalancing and reassigning their connectors and tasks to the group. During this period the connectors and tasks of the departed workers remain unassigned. Defaults to 5 minutes.',
  ),
  'consumer_fetch_max_bytes?': type(
    'number.integer >= 1048576 & number.integer <= 104857600',
  ).describe(
    'Records are fetched in batches by the consumer, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that the consumer can make progress. As such, this is not a absolute maximum.',
  ),
  'consumer_max_partition_fetch_bytes?': type(
    'number.integer >= 1048576 & number.integer <= 104857600',
  ).describe(
    'Records are fetched in batches by the consumer.If the first record batch in the first non-empty partition of the fetch is larger than this limit, the batch will still be returned to ensure that the consumer can make progress. ',
  ),
  'offset_flush_timeout_ms?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Maximum number of milliseconds to wait for records to flush and partition offset data to be committed to offset storage before cancelling the process and restoring the offset data to be committed in a future attempt (defaults to 5000).',
  ),
  'consumer_auto_offset_reset?': type("'earliest' | 'latest'").describe(
    'What to do when there is no initial offset in Kafka or if the current offset does not exist any more on the server. Default is earliest',
  ),
  'producer_max_request_size?': type(
    'number.integer >= 131072 & number.integer <= 67108864',
  ).describe(
    'This setting will limit the number of record batches the producer will send in a single request to avoid sending huge requests.',
  ),
  'producer_batch_size?': type('number.integer >= 0 & number.integer <= 5242880').describe(
    "This setting gives the upper bound of the batch size to be sent. If there are fewer than this many bytes accumulated for this partition, the producer will 'linger' for the linger.ms time waiting for more records to show up. A batch size of zero will disable batching entirely (defaults to 16384).",
  ),
  'session_timeout_ms?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'The timeout in milliseconds used to detect failures when using Kafka’s group management facilities (defaults to 10000).',
  ),
  'producer_linger_ms?': type('number.integer >= 0 & number.integer <= 5000').describe(
    "This setting gives the upper bound on the delay for batching: once there is batch.size worth of records for a partition it will be sent immediately regardless of this setting, however if there are fewer than this many bytes accumulated for this partition the producer will 'linger' for the specified time waiting for more records to show up. Defaults to 0.",
  ),
  'consumer_isolation_level?': type("'read_uncommitted' | 'read_committed'").describe(
    'Transaction read isolation level. read_uncommitted is the default, but read_committed can be used if consume-exactly-once behavior is desired.',
  ),
  'consumer_max_poll_records?': type('number.integer >= 1 & number.integer <= 10000').describe(
    'The maximum number of records returned in a single call to poll() (defaults to 500).',
  ),
  '+': 'reject',
})

export type JsonSchemaKafkaConnect = typeof JsonSchemaKafkaConnectSchema.infer

export const ListAiApiKeysResponseEntrySchema = type({
  'updated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  name: type('string').describe('Human-readable name for the AI API key'),
  scope: type('string').describe(
    "Key scope: 'public' for all deployments, or a specific deployment UUID",
  ),
  id: type('string.uuid').describe('AI API key ID'),
  'org-uuid': type('string.uuid').describe('Organization UUID that owns this key'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
}).describe('AI API key list entry')

export type ListAiApiKeysResponseEntry = typeof ListAiApiKeysResponseEntrySchema.infer

export const PrivateNetworkLeaseSchema = type({
  'ip?': type('string.ip.v4').describe('Private Network IP address'),
  'instance-id?': type('string.uuid').describe('Attached instance ID'),
}).describe('Private Network leased IP address')

export type PrivateNetworkLease = typeof PrivateNetworkLeaseSchema.infer

export const PrivateNetworkOptionsSchema = type({
  'routers?': type('string.ip.v4[]').describe('Routers'),
  'dns-servers?': type('string.ip.v4[]').describe('DNS Servers'),
  'ntp-servers?': type('string.ip.v4[]').describe('NTP Servers'),
  'domain-search?': type('string[]').describe('Domain search list, limited to 255 octets'),
}).describe('Private Network DHCP Options')

export type PrivateNetworkOptions = typeof PrivateNetworkOptionsSchema.infer

export const PrivateNetworkSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Private Network description'),
  'labels?': LabelsSchema.describe('Resource labels'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Private Network name'),
  'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
  'leases?': type(PrivateNetworkLeaseSchema)
    .array()
    .describe('Private Network leased IP addresses'),
  'id?': type('string.uuid').describe('Private Network ID'),
  'vni?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Private Network VXLAN ID'),
  'netmask?': type('string.ip.v4').describe('Private Network netmask'),
  'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
  'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
}).describe('Private Network')

export type PrivateNetwork = typeof PrivateNetworkSchema.infer

export const DbaasClickhouseUserPrivilegeSchema = type({
  'access-type?': 'string',
  'column?': 'string',
  'database?': 'string',
  'grant-option?': 'boolean',
  'partial-revoke?': 'boolean',
  'table?': 'string',
})

export type DbaasClickhouseUserPrivilege = typeof DbaasClickhouseUserPrivilegeSchema.infer

export const DbaasEndpointRsyslogSchema = type({
  server: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Rsyslog server IP address or hostname'),
  port: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
    .describe('Rsyslog server port'),
  tls: type('boolean').describe('Require TLS'),
  format: EnumRsyslogFormatSchema.describe('Message format'),
  'logline?': type('string')
    .and(/^[ -~\t]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe('Custom syslog message format'),
  'sd?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Structured data block for log message'),
  'max-message-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe('Rsyslog max message size'),
})

export type DbaasEndpointRsyslog = typeof DbaasEndpointRsyslogSchema.infer

export const JsonSchemaPgauditSchema = type({
  'role?': type('string')
    .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Specifies the master role to use for object audit logging.'),
  'log_parameter?': type('boolean').describe(
    'Specifies that audit logging should include the parameters that were passed with the statement.',
  ),
  'log_rows?': 'boolean',
  'log_level?': type(
    "'debug1' | 'debug2' | 'debug3' | 'debug4' | 'debug5' | 'info' | 'notice' | 'warning' | 'log'",
  ).describe('Specifies the log level that will be used for log entries.'),
  'log_relation?': type('boolean').describe(
    'Specifies whether session audit logging should create a separate log entry\nfor each relation (TABLE, VIEW, etc.) referenced in a SELECT or DML statement.',
  ),
  'log_statement_once?': type('boolean').describe(
    'Specifies whether logging will include the statement text and parameters with\nthe first log entry for a statement/substatement combination or with every entry.',
  ),
  'log_max_string_length?': type('number.integer >= -1 & number.integer <= 102400').describe(
    'Crop parameters representation and whole statements if they exceed this threshold.\nA (default) value of -1 disable the truncation.',
  ),
  'log_catalog?': type('boolean').describe(
    'Specifies that session logging should be enabled in the case where all relations\nin a statement are in pg_catalog.',
  ),
  'log_nested_statements?': type('boolean').describe(
    'This GUC allows to turn off logging nested statements, that is, statements that are\nexecuted as part of another ExecutorRun.',
  ),
  'log_statement?': type('boolean').describe(
    'Specifies whether logging will include the statement text and parameters (if enabled).',
  ),
  'log_client?': type('boolean').describe(
    'Specifies whether log messages will be visible to a client process such as psql.',
  ),
  'feature_enabled?': type('boolean').describe(
    'Enable pgaudit extension. When enabled, pgaudit extension will be automatically installed.Otherwise, extension will be uninstalled but auditing configurations will be preserved.',
  ),
  'log?': type("'all' | 'ddl' | 'function' | 'misc' | 'misc_set' | 'read' | 'role' | 'write'")
    .array()
    .describe('Specifies which classes of statements will be logged by session audit logging.'),
  'log_parameter_max_size?': type('number.integer').describe(
    'Specifies that parameter values longer than this setting (in bytes) should not be logged,\nbut replaced with <long param suppressed>.',
  ),
}).describe('System-wide settings for the pgaudit extension.')

export type JsonSchemaPgaudit = typeof JsonSchemaPgauditSchema.infer

export const DbaasValkeyUserAccessControlSchema = type({
  'categories?': type('string[]').describe(
    'Use +@<category> to allow and -@<category> to disallow. Separate entries with a single space. Example: +@all -@dangerous.',
  ),
  'channels?': type('string[]').describe(
    'Patterns use standard glob syntax and must be separated by a single space. Example: ~* &events.',
  ),
  'commands?': type('string[]').describe(
    'Use +<command> to allow and -<command> to disallow. You can also use @<category>. Separate entries with a single space. Example: +@all -flushall.',
  ),
  'keys?': type('string[]').describe(
    'Patterns use standard glob syntax and must be separated by a single space. Example: cache:* session:*.',
  ),
})

export type DbaasValkeyUserAccessControl = typeof DbaasValkeyUserAccessControlSchema.infer

export const ListSubnetEntrySchema = type({
  'id?': type('string.uuid').describe('Subnet ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Subnet name'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Subnet description'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Subnet creation date'),
  'addressfamily?': type("'inet4' | 'dual'").describe('Subnet address family'),
  'address-space?': type("'private'").describe('Subnet address space'),
  'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
  'labels?': LabelsSchema.describe('Resource labels'),
}).describe('Subnet')

export type ListSubnetEntry = typeof ListSubnetEntrySchema.infer

export const DbaasServiceLogsSchema = type({
  'offset?': 'string',
  'first-log-offset?': 'string',
  'logs?': type(
    type({ 'unit?': 'string', 'time?': 'string', 'message?': 'string', 'node?': 'string' }),
  ).array(),
})

export type DbaasServiceLogs = typeof DbaasServiceLogsSchema.infer

export const SetOrgConsumptionQuotaRequestSchema = type({
  'quota-uom-per-minute?': type('number.integer >= 0 | null').describe(
    'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Pass null to remove the limit. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
  ),
}).describe('Request to set per-org Unit Of Measurement (UOM) consumption quota')

export type SetOrgConsumptionQuotaRequest = typeof SetOrgConsumptionQuotaRequestSchema.infer

export const VpcSchema = type({
  'id?': type('string.uuid').describe('VPC ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('VPC name'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('VPC description'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('VPC creation date'),
  'labels?': LabelsSchema.describe('Resource labels'),
}).describe('VPC')

export type Vpc = typeof VpcSchema.infer

export const JsonSchemaThanosSchema = type({
  'compactor?': type({
    'retention.days?': type('number.integer >= 0').describe(
      'Retention time for data in days for each resolution (5m, 1h, raw)',
    ),
  }).describe('Configuration options for Thanos Compactor.'),
  'query?': type({
    'query.default-evaluation-interval?': type('string')
      .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
      .describe('Set the default evaluation interval for subqueries.'),
    'query.lookback-delta?': type('string')
      .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
      .describe(
        'The maximum lookback duration for retrieving metrics during expression evaluations in PromQL. PromQL always evaluates the query for a certain timestamp, and it looks back for the given amount of time to get the latest sample. If it exceeds the maximum lookback delta, it assumes the series is stale and returns none (a gap). The lookback delta should be set to at least 2 times the slowest scrape interval. If unset, it will use the promql default of 5m.',
      ),
    'query.metadata.default-time-range?': type('string')
      .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
      .describe(
        'The default metadata time range duration for retrieving labels through Labels and Series API when the range parameters are not specified. The zero value means the range covers the time since the beginning.',
      ),
    'query.timeout?': type('string')
      .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
      .describe('Maximum time to process a query by the query node.'),
    'store.limits.request-samples?': type(
      'number.integer >= 0 & number.integer <= 100000000',
    ).describe(
      "The maximum samples allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. NOTE: For efficiency, the limit is internally implemented as 'chunks limit' considering each chunk contains a maximum of 120 samples. The default value is 100 * store.limits.request-series.",
    ),
    'store.limits.request-series?': type(
      'number.integer >= 0 & number.integer <= 100000000',
    ).describe(
      'The maximum series allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. The default value is 1000 * cpu_count.',
    ),
  }).describe('Configuration options for Thanos Query.'),
  'query-frontend?': type({
    'query-range.align-range-with-step?': type('boolean').describe(
      'Whether to align the query range boundaries with the step. If enabled, the query range boundaries will be aligned to the step, providing more accurate results for queries with high-resolution data.',
    ),
  }).describe('Configuration options for Thanos Query Frontend.'),
})

export type JsonSchemaThanos = typeof JsonSchemaThanosSchema.infer

export const InstancePasswordSchema = type({
  'password?': type('string').describe('Password'),
}).describe('Instance password')

export type InstancePassword = typeof InstancePasswordSchema.infer

export const PublicIpAssignmentSchema = type("'inet4' | 'dual' | 'none'")

export type PublicIpAssignment = typeof PublicIpAssignmentSchema.infer

export const SecurityGroupRefSchema = type({
  'id?': type('string.uuid').describe('Security group ID'),
}).describe('Security group reference')

export type SecurityGroupRef = typeof SecurityGroupRefSchema.infer

export const ElasticIpRefSchema = type({
  'id?': type('string.uuid').describe('Elastic IP ID'),
}).describe('Elastic IP reference')

export type ElasticIpRef = typeof ElasticIpRefSchema.infer

export const InstanceTypeRefSchema = type({
  'id?': type('string.uuid').describe('Instance type ID'),
}).describe('Instance type reference')

export type InstanceTypeRef = typeof InstanceTypeRefSchema.infer

export const TemplateRefSchema = type({
  'id?': type('string.uuid').describe('Template ID'),
}).describe('Template reference')

export type TemplateRef = typeof TemplateRefSchema.infer

export const SshKeyRefSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('SSH key name'),
}).describe('SSH key reference')

export type SshKeyRef = typeof SshKeyRefSchema.infer

export const ManagerSchema = type({
  'id?': type('string.uuid').describe('Manager ID'),
  'type?': type("'sks-nodepool' | 'instance-pool'").describe('Manager type'),
}).describe('Resource manager')

export type Manager = typeof ManagerSchema.infer

export const InstanceRefSchema = type({
  'id?': type('string.uuid').describe('Instance ID'),
}).describe('Target Instance')

export type InstanceRef = typeof InstanceRefSchema.infer

export const DeployTargetRefSchema = type({
  'id?': type('string.uuid').describe('Deploy target ID'),
}).describe('Deploy target reference')

export type DeployTargetRef = typeof DeployTargetRefSchema.infer

export const InstancePoolSchema = type({
  'application-consistent-snapshot-enabled?': type('boolean').describe(
    'Enable application consistent snapshots',
  ),
  'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
    .array()
    .describe('Instance Pool Anti-affinity Groups'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Instance Pool description'),
  'public-ip-assignment?': PublicIpAssignmentSchema.describe('Instance Pool public IP assignment'),
  'labels?': LabelsSchema.describe('Instance Pool Labels'),
  'security-groups?': type(SecurityGroupRefSchema)
    .array()
    .describe('Instance Pool Security Groups'),
  'elastic-ips?': type(ElasticIpRefSchema).array().describe('Instances Elastic IPs'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Instance Pool name'),
  'instance-type?': InstanceTypeRefSchema.describe('Instances type'),
  'min-available?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Minimum number of running instances'),
  'private-networks?': type(PrivateNetworkRefSchema)
    .array()
    .describe('Instance Pool Private Networks'),
  'template?': TemplateRefSchema.describe('Instances template'),
  'state?': type(
    "'scaling-up' | 'scaling-down' | 'destroying' | 'creating' | 'suspended' | 'running' | 'updating'",
  ).describe('Instance Pool state'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Number of instances'),
  'ssh-key?': SshKeyRefSchema.describe('Instances SSH key'),
  'instance-prefix?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The instances created by the Instance Pool will be prefixed with this value (default: pool)',
    ),
  'user-data?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Instances Cloud-init user-data'),
  'manager?': ManagerSchema.describe('Instance Pool manager'),
  'instances?': type(InstanceRefSchema).array().describe('Instances'),
  'deploy-target?': DeployTargetRefSchema.describe('Instance Pool Deploy Target'),
  'ipv6-enabled?': type('boolean').describe('Enable IPv6 for instances'),
  'id?': type('string.uuid').describe('Instance Pool ID'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
    .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
    .describe('Instances disk size in GiB'),
  'ssh-keys?': type(SshKeyRefSchema).array().describe('Instances SSH keys'),
}).describe('Instance Pool')

export type InstancePool = typeof InstancePoolSchema.infer

export const LoadBalancerServiceHealthcheckSchema = type({
  'mode?': type("'tcp' | 'http' | 'https'").describe('Healthcheck mode'),
  'interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 5n || ctx.mustBe('at least 5'))
    .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
    .describe('Healthcheck interval (default: 10). Must be greater than or equal to Timeout'),
  'uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("An endpoint to use for the HTTP healthcheck, e.g. '/status'"),
  'port?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
    .describe('Healthcheck port'),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
    .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
    .describe('Healthcheck timeout value (default: 2). Must be lower than or equal to Interval'),
  'retries?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 20n || ctx.mustBe('at most 20'))
    .describe('Number of retries before considering a Service failed'),
  'tls-sni?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('SNI domain for HTTPS healthchecks'),
}).describe('Load Balancer Service healthcheck')

export type LoadBalancerServiceHealthcheck = typeof LoadBalancerServiceHealthcheckSchema.infer

export const LoadBalancerServerStatusSchema = type({
  'public-ip?': type('string.ip.v4').describe('Backend server public IP'),
  'status?': type("'failure' | 'success'").describe("Status of the instance's healthcheck"),
}).describe('Load Balancer Service status')

export type LoadBalancerServerStatus = typeof LoadBalancerServerStatusSchema.infer

export const LoadBalancerServiceSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Load Balancer Service description'),
  'protocol?': type("'tcp' | 'udp'").describe('Network traffic protocol'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Load Balancer Service name'),
  'state?': type("'creating' | 'deleting' | 'running' | 'updating' | 'error'").describe(
    'Load Balancer Service state',
  ),
  'target-port?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Port on which the network traffic will be forwarded to on the receiving instance'),
  'port?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe("Port exposed on the Load Balancer's public IP"),
  'instance-pool?': InstancePoolSchema.describe('Instance Pool to forward network traffic to'),
  'strategy?': type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
    'Load balancing strategy',
  ),
  'healthcheck?': LoadBalancerServiceHealthcheckSchema.describe('Healthcheck configuration'),
  'id?': type('string.uuid').describe('Load Balancer Service ID'),
  'healthcheck-status?': type(LoadBalancerServerStatusSchema)
    .array()
    .describe('Healthcheck status per backend server'),
}).describe('Load Balancer Service')

export type LoadBalancerService = typeof LoadBalancerServiceSchema.infer

export const LoadBalancerSchema = type({
  'id?': type('string.uuid').describe('Load Balancer ID'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Load Balancer description'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Load Balancer name'),
  'state?': type(
    "'creating' | 'migrated' | 'deleting' | 'running' | 'migrating' | 'error'",
  ).describe('Load Balancer state'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Load Balancer creation date'),
  'ip?': type('string.ip.v4').describe('Load Balancer public IP'),
  'services?': type(LoadBalancerServiceSchema).array().describe('Load Balancer Services'),
  'labels?': LabelsSchema.describe('Load Balancer Labels'),
}).describe('Load Balancer')

export type LoadBalancer = typeof LoadBalancerSchema.infer

export const SksClusterDeprecatedResourceSchema = type({
  'group?': 'string',
  'version?': 'string',
  'resource?': 'string',
  'subresource?': 'string',
  'removed-release?': 'string',
})

export type SksClusterDeprecatedResource = typeof SksClusterDeprecatedResourceSchema.infer

export const ModelUsageCountersSchema = type({
  'output-uom': type('number.integer >= 0').describe(
    'Total completion/output Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
  ),
  'input-uom': type('number.integer >= 0').describe(
    'Total prompt/input Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
  ),
  'call-count': type('number.integer >= 1').describe(
    'Number of inference calls in this flush window',
  ),
}).describe('Accumulated Unit Of Measurement (UOM) counters for one model over a flush window')

export type ModelUsageCounters = typeof ModelUsageCountersSchema.infer

export const ApiKeyUsageEntrySchema = type({
  'organization-id': type('string.uuid').describe('Organization that owns this API key'),
  models: type({ '[string]': ModelUsageCountersSchema }).describe(
    'Map of model-uuid to accumulated counters. Keys are model UUIDs.',
  ),
}).describe('Usage breakdown for one API key, grouped by model')

export type ApiKeyUsageEntry = typeof ApiKeyUsageEntrySchema.infer

export const EnableKmsKeyRotationRequestSchema = type({
  'rotation-period?': type('number.integer >= 90 & number.integer <= 2560').describe(
    'The number of days between each automatic key rotation.',
  ),
})

export type EnableKmsKeyRotationRequest = typeof EnableKmsKeyRotationRequestSchema.infer

export const ElasticIpHealthcheckSchema = type({
  'strikes-ok?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 20n || ctx.mustBe('at most 20'))
    .describe('Number of attempts before considering the target healthy (default: 2)'),
  'tls-skip-verify?': type('boolean').describe('Skip TLS verification'),
  'tls-sni?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('An optional domain or subdomain to check TLS against'),
  'strikes-fail?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 20n || ctx.mustBe('at most 20'))
    .describe('Number of attempts before considering the target unhealthy (default: 3)'),
  mode: type("'tcp' | 'http' | 'https'").describe('Health check mode'),
  port: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
    .describe('Health check port'),
  'uri?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("An endpoint to use for the health check, for example '/status'"),
  'interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 5n || ctx.mustBe('at least 5'))
    .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
    .describe('Interval between the checks in seconds (default: 10)'),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
    .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
    .describe('Health check timeout value in seconds (default: 2)'),
}).describe('Elastic IP address healthcheck')

export type ElasticIpHealthcheck = typeof ElasticIpHealthcheckSchema.infer

export const ElasticIpSchema = type({
  'id?': type('string.uuid').describe('Elastic IP ID'),
  'ip?': type('string').describe('Elastic IP address'),
  'addressfamily?': type("'inet4' | 'inet6'").describe('Elastic IP address family'),
  'cidr?': type('string').describe('Elastic IP cidr'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Elastic IP description'),
  'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
  'labels?': LabelsSchema.describe('Resource labels'),
}).describe('Elastic IP')

export type ElasticIp = typeof ElasticIpSchema.infer

export const DomainNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const CreateModelRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Model name'),
  'huggingface-token?': type('string').describe('Huggingface Token'),
}).describe('AI model')

export type CreateModelRequest = typeof CreateModelRequestSchema.infer

export const InferenceEngineVersionSchema = type
  .enumerated(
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
  )
  .describe('Inference engine version')

export type InferenceEngineVersion = typeof InferenceEngineVersionSchema.infer

export const DbaasUserOpensearchSecretsSchema = type({
  'username?': type('string').describe('Opensearch username'),
  'password?': type('string').describe('Opensearch password'),
}).describe('Opensearch User secrets')

export type DbaasUserOpensearchSecrets = typeof DbaasUserOpensearchSecretsSchema.infer

export const AccessKeyResourceSchema = type({
  'domain?': type("'partner' | 'sos'").describe('Resource domain'),
  'resource-type?': type("'product' | 'bucket'").describe('Resource type'),
  'resource-name?': type('string').describe('Resource name'),
}).describe('Access key resource')

export type AccessKeyResource = typeof AccessKeyResourceSchema.infer

export const RevealDeploymentApiKeyResponseSchema = type({
  'api-key': type('string').describe('Inference endpoint authentication key'),
}).describe('AI deployment inference endpoint authentication key')

export type RevealDeploymentApiKeyResponse = typeof RevealDeploymentApiKeyResponseSchema.infer

export const ReplicateKmsKeyRequestSchema = type({
  zone: type('string').describe('The targeted cloud zone where the KMS key should be replicated.'),
})

export type ReplicateKmsKeyRequest = typeof ReplicateKmsKeyRequestSchema.infer

export const JsonSchemaKafkaSchema = type({
  'sasl_oauthbearer_expected_audience?': type('string')
    .and(/^[^\r\n]*$/)
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The (optional) comma-delimited setting for the broker to use to verify that the JWT was issued for one of the expected audiences.',
    ),
  'group_max_session_timeout_ms?': type('number.integer >= 0 & number.integer <= 1800000').describe(
    'The maximum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
  ),
  'log_flush_interval_messages?': type(
    'number.integer >= 1 & number.integer <= 9223372036854776000',
  ).describe(
    'The number of messages accumulated on a log partition before messages are flushed to disk',
  ),
  'sasl_oauthbearer_jwks_endpoint_url?': type('string')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'OIDC JWKS endpoint URL. By setting this the SASL SSL OAuth2/OIDC authentication is enabled. See also other options for SASL OAuth2/OIDC. ',
    ),
  'max_connections_per_ip?': type('number.integer >= 256 & number.integer <= 2147483647').describe(
    'The maximum number of connections allowed from each ip address (defaults to 2147483647).',
  ),
  'sasl_oauthbearer_expected_issuer?': type('string')
    .and(/^[^\r\n]*$/)
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Optional setting for the broker to use to verify that the JWT was created by the expected issuer.',
    ),
  'log_index_size_max_bytes?': type(
    'number.integer >= 1048576 & number.integer <= 104857600',
  ).describe('The maximum size in bytes of the offset index'),
  'auto_create_topics_enable?': type('boolean').describe('Enable auto creation of topics'),
  'log_index_interval_bytes?': type('number.integer >= 0 & number.integer <= 104857600').describe(
    'The interval with which Kafka adds an entry to the offset index',
  ),
  'replica_fetch_max_bytes?': type(
    'number.integer >= 1048576 & number.integer <= 104857600',
  ).describe(
    'The number of bytes of messages to attempt to fetch for each partition (defaults to 1048576). This is not an absolute maximum, if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made.',
  ),
  'num_partitions?': type('number.integer >= 1 & number.integer <= 1000').describe(
    'Number of partitions for autocreated topics',
  ),
  'transaction_state_log_segment_bytes?': type(
    'number.integer >= 1048576 & number.integer <= 2147483647',
  ).describe(
    'The transaction topic segment bytes should be kept relatively small in order to facilitate faster log compaction and cache loads (defaults to 104857600 (100 mebibytes)).',
  ),
  'replica_fetch_response_max_bytes?': type(
    'number.integer >= 10485760 & number.integer <= 1048576000',
  ).describe(
    'Maximum bytes expected for the entire fetch response (defaults to 10485760). Records are fetched in batches, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made. As such, this is not an absolute maximum.',
  ),
  'log_message_timestamp_type?': type("'CreateTime' | 'LogAppendTime'").describe(
    'Define whether the timestamp in the message is message create time or log append time.',
  ),
  'connections_max_idle_ms?': type('number.integer >= 1000 & number.integer <= 3600000').describe(
    'Idle connections timeout: the server socket processor threads close the connections that idle for longer than this.',
  ),
  'log_flush_interval_ms?': type(
    'number.integer >= 0 & number.integer <= 9223372036854776000',
  ).describe(
    'The maximum time in ms that a message in any topic is kept in memory before flushed to disk. If not set, the value in log.flush.scheduler.interval.ms is used',
  ),
  'log_preallocate?': type('boolean').describe('Should pre allocate file when create new segment?'),
  'log_segment_delete_delay_ms?': type('number.integer >= 0 & number.integer <= 3600000').describe(
    'The amount of time to wait before deleting a file from the filesystem',
  ),
  'message_max_bytes?': type('number.integer >= 0 & number.integer <= 100001200').describe(
    'The maximum size of message that the server can receive.',
  ),
  'group_initial_rebalance_delay_ms?': type(
    'number.integer >= 0 & number.integer <= 300000',
  ).describe(
    'The amount of time, in milliseconds, the group coordinator will wait for more consumers to join a new group before performing the first rebalance. A longer delay means potentially fewer rebalances, but increases the time until processing begins. The default value for this is 3 seconds. During development and testing it might be desirable to set this to 0 in order to not delay test execution time.',
  ),
  'log_local_retention_bytes?': type(
    'number.integer >= -2 & number.integer <= 9223372036854776000',
  ).describe(
    'The maximum size of local log segments that can grow for a partition before it gets eligible for deletion. If set to -2, the value of log.retention.bytes is used. The effective value should always be less than or equal to log.retention.bytes value.',
  ),
  'log_roll_jitter_ms?': type(
    'number.integer >= 0 & number.integer <= 9223372036854776000',
  ).describe(
    'The maximum jitter to subtract from logRollTimeMillis (in milliseconds). If not set, the value in log.roll.jitter.hours is used',
  ),
  'transaction_remove_expired_transaction_cleanup_interval_ms?': type(
    'number.integer >= 600000 & number.integer <= 3600000',
  ).describe(
    'The interval at which to remove transactions that have expired due to transactional.id.expiration.ms passing (defaults to 3600000 (1 hour)).',
  ),
  'transaction_partition_verification_enable?': type('boolean').describe(
    'Enable verification that checks that the partition has been added to the transaction before writing transactional records to the partition',
  ),
  'default_replication_factor?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Replication factor for autocreated topics',
  ),
  'log_roll_ms?': type('number.integer >= 1 & number.integer <= 9223372036854776000').describe(
    'The maximum time before a new log segment is rolled out (in milliseconds).',
  ),
  'producer_purgatory_purge_interval_requests?': type(
    'number.integer >= 10 & number.integer <= 10000',
  ).describe(
    'The purge interval (in number of requests) of the producer request purgatory(defaults to 1000).',
  ),
  'log_retention_bytes?': type(
    'number.integer >= -1 & number.integer <= 9223372036854776000',
  ).describe('The maximum size of the log before deleting messages'),
  'min_insync_replicas?': type('number.integer >= 1 & number.integer <= 7').describe(
    "When a producer sets acks to 'all' (or '-1'), min.insync.replicas specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful.",
  ),
  'compression_type?': type(
    "'gzip' | 'snappy' | 'lz4' | 'zstd' | 'uncompressed' | 'producer'",
  ).describe(
    "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
  ),
  'log_message_timestamp_difference_max_ms?': type(
    'number.integer >= 0 & number.integer <= 9223372036854776000',
  ).describe(
    'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message',
  ),
  'log_local_retention_ms?': type(
    'number.integer >= -2 & number.integer <= 9223372036854776000',
  ).describe(
    'The number of milliseconds to keep the local log segments before it gets eligible for deletion. If set to -2, the value of log.retention.ms is used. The effective value should always be less than or equal to log.retention.ms value.',
  ),
  'log_message_downconversion_enable?': type('boolean').describe(
    'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. ',
  ),
  'sasl_oauthbearer_sub_claim_name?': type('string')
    .and(/^[^\r\n]*$/)
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Name of the scope from which to extract the subject claim from the JWT. Defaults to sub.',
    ),
  'max_incremental_fetch_session_cache_slots?': type(
    'number.integer >= 1000 & number.integer <= 10000',
  ).describe('The maximum number of incremental fetch sessions that the broker will maintain.'),
  'log_retention_hours?': type('number.integer >= -1 & number.integer <= 2147483647').describe(
    'The number of hours to keep a log file before deleting it',
  ),
  'group_min_session_timeout_ms?': type('number.integer >= 0 & number.integer <= 60000').describe(
    'The minimum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
  ),
  'socket_request_max_bytes?': type(
    'number.integer >= 10485760 & number.integer <= 209715200',
  ).describe('The maximum number of bytes in a socket request (defaults to 104857600).'),
  'log_segment_bytes?': type('number.integer >= 10485760 & number.integer <= 1073741824').describe(
    'The maximum size of a single log file',
  ),
  'log-cleanup-and-compaction?': type({
    'log_cleaner_delete_retention_ms?': type(
      'number.integer >= 0 & number.integer <= 315569260000',
    ).describe('How long are delete records retained?'),
    'log_cleaner_max_compaction_lag_ms?': type(
      'number.integer >= 30000 & number.integer <= 9223372036854776000',
    ).describe(
      'The maximum amount of time message will remain uncompacted. Only applicable for logs that are being compacted',
    ),
    'log_cleaner_min_cleanable_ratio?': type('number >= 0.2 & number <= 0.9').describe(
      'Controls log compactor frequency. Larger value means more frequent compactions but also more space wasted for logs. Consider setting log.cleaner.max.compaction.lag.ms to enforce compactions sooner, instead of setting a very high value for this option.',
    ),
    'log_cleaner_min_compaction_lag_ms?': type(
      'number.integer >= 0 & number.integer <= 9223372036854776000',
    ).describe(
      'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
    ),
    'log_cleanup_policy?': type("'delete' | 'compact' | 'compact,delete'").describe(
      'The default cleanup policy for segments beyond the retention window',
    ),
  }),
  'offsets_retention_minutes?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Log retention window in minutes for offsets topic',
  ),
  'log_retention_ms?': type(
    'number.integer >= -1 & number.integer <= 9223372036854776000',
  ).describe(
    'The number of milliseconds to keep a log file before deleting it (in milliseconds), If not set, the value in log.retention.minutes is used. If set to -1, no time limit is applied.',
  ),
  '+': 'reject',
})

export type JsonSchemaKafka = typeof JsonSchemaKafkaSchema.infer

export const NvidiaMigProfileA3024gbSchema = type(
  "'1g.6gb' | '1g.6gb+me' | '2g.12gb' | '2g.12gb+me' | '4g.24gb'",
)

export type NvidiaMigProfileA3024gb = typeof NvidiaMigProfileA3024gbSchema.infer

export const NvidiaMigProfileRtxpro600096gbSchema = type(
  "'1g.24gb' | '1g.24gb+me' | '1g.24gb+gfx' | '1g.24gb+me.all' | '1g.24gb-me' | '2g.48gb' | '2g.48gb+gfx' | '2g.48gb+me.all' | '2g.48gb-me' | '4g.96gb' | '4g.96gb+gfx'",
)

export type NvidiaMigProfileRtxpro600096gb = typeof NvidiaMigProfileRtxpro600096gbSchema.infer

export const NvidiaMigProfileB300269gbSchema = type(
  "'1g.34gb' | '1g.34gb+me' | '1g.67gb' | '2g.67gb' | '3g.135gb' | '4g.135gb' | '7g.269gb'",
)

export type NvidiaMigProfileB300269gb = typeof NvidiaMigProfileB300269gbSchema.infer

export const NvidiaMigProfilesSchema = type({
  'a30.24gb?': NvidiaMigProfileA3024gbSchema.describe('Nvidia A30 MIG Profile'),
  'rtxpro6000.96gb?': NvidiaMigProfileRtxpro600096gbSchema.describe(
    'Nvidia RTXPRO6000 MIG Profile',
  ),
  'b300.269gb?': NvidiaMigProfileB300269gbSchema.describe('Nvidia B300 MIG Profile'),
}).describe('Nvidia MIG Profiles enabled')

export type NvidiaMigProfiles = typeof NvidiaMigProfilesSchema.infer

export const DbaasExternalIntegrationSchema = type({
  description: type('string').describe('Description of the integration'),
  'dest-endpoint-name?': type('string').describe('External destination endpoint name'),
  'dest-endpoint-id?': type('string').describe('External destination endpoint id'),
  'integration-id?': type('string.uuid').describe('Endpoint integration UUID'),
  'status?': type('string').describe('Integration status'),
  'source-service-name': type('string').describe('DBaaS source service name'),
  'source-service-type': DbaasServiceTypeNameSchema.describe('DBaaS service type'),
  type: EnumExternalEndpointTypesSchema.describe('Integration Type'),
}).describe('Integrations with other services')

export type DbaasExternalIntegration = typeof DbaasExternalIntegrationSchema.infer

export const JsonSchemaPgSchema = type({
  'track_activity_query_size?': type('number.integer >= 1024 & number.integer <= 10240').describe(
    'Specifies the number of bytes reserved to track the currently executing command for each active session. Changing this parameter causes a service restart.',
  ),
  'timezone?': type('string')
    .and(/^[\w\/]*$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('PostgreSQL service timezone'),
  'track_io_timing?': type("'off' | 'on'").describe(
    'Enables timing of database I/O calls. The default is `off`. When on, it will repeatedly query the operating system for the current time, which may cause significant overhead on some platforms.',
  ),
  'pg_stat_monitor.pgsm_enable_query_plan?': type('boolean').describe(
    'Enables or disables query plan monitoring. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
  ),
  'max_files_per_process?': type('number.integer >= 1000 & number.integer <= 4096').describe(
    'PostgreSQL maximum number of files that can be open per process. The default is `1000` (upstream default). Changing this parameter causes a service restart.',
  ),
  'pg_stat_monitor.pgsm_max_buckets?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Sets the maximum number of buckets. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
  ),
  'io_max_concurrency?': type('number.integer >= -1 & number.integer <= 1024').describe(
    'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
  ),
  'wal?': type({
    'max_slot_wal_keep_size?': type('number.integer >= -1 & number.integer <= 2147483647').describe(
      'PostgreSQL maximum WAL size (MB) reserved for replication slots. If `-1` is specified, replication slots may retain an unlimited amount of WAL files. The default is `-1` (upstream default). wal_keep_size minimum WAL size setting takes precedence over this.',
    ),
    'max_wal_senders?': type('number.integer >= 20 & number.integer <= 256').describe(
      'PostgreSQL maximum WAL senders. The default is `20`. Changing this parameter causes a service restart.',
    ),
    'wal_sender_timeout?': type('number.integer >= 0 & number.integer <= 10800000').describe(
      'Terminate replication connections that are inactive for longer than this amount of time, in milliseconds.',
    ),
    'wal_writer_delay?': type('number.integer >= 10 & number.integer <= 200').describe(
      'WAL flush interval in milliseconds. The default is `200`. Setting this parameter to a lower value may negatively impact performance.',
    ),
  }),
  'default_toast_compression?': type("'lz4' | 'pglz'").describe(
    'Specifies the default TOAST compression method for values of compressible columns. The default is `lz4`. Only available for PostgreSQL 14+.',
  ),
  'deadlock_timeout?': type('number.integer >= 500 & number.integer <= 1800000').describe(
    'This is the amount of time, in milliseconds, to wait on a lock before checking to see if there is a deadlock condition. The default is `1000` (upstream default).',
  ),
  'idle_in_transaction_session_timeout?': type(
    'number.integer >= 0 & number.integer <= 604800000',
  ).describe('Time out sessions with open transactions after this number of milliseconds'),
  'max_pred_locks_per_transaction?': type('number.integer >= 64 & number.integer <= 5120').describe(
    'PostgreSQL maximum predicate locks per transaction. The default is `64` (upstream default). Changing this parameter causes a service restart.',
  ),
  'max_replication_slots?': type('number.integer >= 8 & number.integer <= 256').describe(
    'PostgreSQL maximum replication slots. The default is `20`. Changing this parameter causes a service restart.',
  ),
  'max_sync_workers_per_subscription?': type('number.integer >= 2 & number.integer <= 8').describe(
    'Maximum number of synchronization workers per subscription. The default is `2`.',
  ),
  'autovacuum?': type({
    'log_autovacuum_min_duration?': type(
      'number.integer >= -1 & number.integer <= 2147483647',
    ).describe(
      'Causes each action executed by autovacuum to be logged if it ran for at least the specified number of milliseconds. Setting this to zero logs all autovacuum actions. Minus-one disables logging autovacuum actions. The default is `1000`.',
    ),
    'autovacuum_vacuum_cost_limit?': type(
      'number.integer >= -1 & number.integer <= 10000',
    ).describe(
      'Specifies the cost limit value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_limit value will be used. The default is `-1` (upstream default).',
    ),
    'autovacuum_max_workers?': type('number.integer >= 1 & number.integer <= 20').describe(
      'Specifies the maximum number of autovacuum processes (other than the autovacuum launcher) that may be running at any one time. The default is `3`. Changing this parameter causes a service restart.',
    ),
    'autovacuum_vacuum_threshold?': type(
      'number.integer >= 0 & number.integer <= 2147483647',
    ).describe(
      'Specifies the minimum number of updated or deleted tuples needed to trigger a VACUUM in any one table. The default is `50`.',
    ),
    'autovacuum_naptime?': type('number.integer >= 1 & number.integer <= 86400').describe(
      'Specifies the minimum delay between autovacuum runs on any given database. The delay is measured in seconds. The default is `60`.',
    ),
    'autovacuum_vacuum_scale_factor?': type('number >= 0 & number <= 1').describe(
      'Specifies a fraction of the table size to add to autovacuum_vacuum_threshold when deciding whether to trigger a VACUUM (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
    ),
    'autovacuum_vacuum_cost_delay?': type('number.integer >= -1 & number.integer <= 100').describe(
      'Specifies the cost delay value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_delay value will be used. The default is `2` (upstream default).',
    ),
    'autovacuum_analyze_scale_factor?': type('number >= 0 & number <= 1').describe(
      'Specifies a fraction of the table size to add to autovacuum_analyze_threshold when deciding whether to trigger an ANALYZE (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
    ),
    'autovacuum_analyze_threshold?': type(
      'number.integer >= 0 & number.integer <= 2147483647',
    ).describe(
      'Specifies the minimum number of inserted, updated or deleted tuples needed to trigger an ANALYZE in any one table. The default is `50`.',
    ),
    'autovacuum_freeze_max_age?': type(
      'number.integer >= 200000000 & number.integer <= 1500000000',
    ).describe(
      "Specifies the maximum age (in transactions) that a table's pg_class.relfrozenxid field can attain before a VACUUM operation is forced to prevent transaction ID wraparound within the table. The system launches autovacuum processes to prevent wraparound even when autovacuum is otherwise disabled. Changing this parameter causes a service restart.",
    ),
  }),
  'max_parallel_workers_per_gather?': type('number.integer >= 0 & number.integer <= 96').describe(
    'Sets the maximum number of workers that can be started by a single Gather or Gather Merge node. The default is `2` (upstream default).',
  ),
  'io_combine_limit?': type('number.integer >= 1 & number.integer <= 32').describe(
    'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units. Version 17 and up only.',
  ),
  'password_encryption?': type("'md5' | 'scram-sha-256' | null").describe(
    'Chooses the algorithm for encrypting passwords.',
  ),
  'io_workers?': type('number.integer >= 1 & number.integer <= 32').describe(
    'EXPERIMENTAL: Number of IO worker processes, for io_method=worker. Version 18 and up only. Changing this parameter causes a service restart.',
  ),
  'pg_partman_bgw.interval?': type('number.integer >= 3600 & number.integer <= 604800').describe(
    "Sets the time interval in seconds to run pg_partman's scheduled tasks. The default is `3600`.",
  ),
  'log_line_prefix?': type
    .enumerated(
      "'pid=%p,user=%u,db=%d,app=%a,client=%h '",
      "'pid=%p,user=%u,db=%d,app=%a,client=%h,txid=%x,qid=%Q '",
      "'%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '",
      "'%m [%p] %q[user=%u,db=%d,app=%a] '",
    )
    .describe('Choose from one of the available log formats.'),
  'log_temp_files?': type('number.integer >= -1 & number.integer <= 2147483647').describe(
    'Log statements for each temporary file created larger than this number of kilobytes, -1 disables',
  ),
  'max_locks_per_transaction?': type('number.integer >= 64 & number.integer <= 6400').describe(
    'PostgreSQL maximum locks per transaction. Changing this parameter causes a service restart.',
  ),
  'track_commit_timestamp?': type("'off' | 'on'").describe(
    'Record commit time of transactions. Changing this parameter causes a service restart.',
  ),
  'track_functions?': type("'all' | 'pl' | 'none'").describe(
    'Enables tracking of function call counts and time used.',
  ),
  'io_max_combine_limit?': type('number.integer >= 1 & number.integer <= 128').describe(
    'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units, and silently limits the user-settable parameter io_combine_limit. Version 18 and up only. Changing this parameter causes a service restart.',
  ),
  'io_method?': type("'worker' | 'sync' | 'io_uring'").describe(
    'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
  ),
  'max_stack_depth?': type('number.integer >= 2097152 & number.integer <= 6291456').describe(
    'Maximum depth of the stack in bytes. The default is `2097152` (upstream default).',
  ),
  'max_parallel_workers?': type('number.integer >= 0 & number.integer <= 96').describe(
    'Sets the maximum number of workers that the system can support for parallel queries. The default is `8` (upstream default).',
  ),
  'pg_partman_bgw.role?': type('string')
    .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Controls which role to use for pg_partman's scheduled background tasks."),
  'max_logical_replication_workers?': type('number.integer >= 4 & number.integer <= 256').describe(
    'PostgreSQL maximum logical replication workers (taken from the pool of max_parallel_workers). The default is `4` (upstream default). Changing this parameter causes a service restart.',
  ),
  'max_prepared_transactions?': type('number.integer >= 0 & number.integer <= 10000').describe(
    'PostgreSQL maximum prepared transactions. The default is `0`. Changing this parameter causes a service restart.',
  ),
  'max_worker_processes?': type('number.integer >= 8 & number.integer <= 288').describe(
    'Sets the maximum number of background processes that the system can support. The default is `8`. Changing this parameter causes a service restart.',
  ),
  'pg_stat_statements.track?': type("'all' | 'top' | 'none'").describe(
    'Controls which statements are counted. Specify top to track top-level statements (those issued directly by clients), all to also track nested statements (such as statements invoked within functions), or none to disable statement statistics collection. The default is `top`.',
  ),
  'temp_file_limit?': type('number.integer >= -1 & number.integer <= 2147483647').describe(
    'PostgreSQL temporary file limit in KiB, -1 for unlimited',
  ),
  'log_error_verbosity?': type("'TERSE' | 'DEFAULT' | 'VERBOSE'").describe(
    'Controls the amount of detail written in the server log for each message that is logged.',
  ),
  'log_min_duration_statement?': type('number.integer >= -1 & number.integer <= 86400000').describe(
    'Log statements that take more than this number of milliseconds to run, -1 disables',
  ),
  'max_standby_streaming_delay?': type('number.integer >= 1 & number.integer <= 43200000').describe(
    'Max standby streaming delay in milliseconds. The default is `30000` (upstream default).',
  ),
  'jit?': type('boolean').describe('Controls system-wide use of Just-in-Time Compilation (JIT).'),
  'max_standby_archive_delay?': type('number.integer >= 1 & number.integer <= 43200000').describe(
    'Max standby archive delay in milliseconds. The default is `30000` (upstream default).',
  ),
  'bg-writer?': type({
    'bgwriter_delay?': type('number.integer >= 10 & number.integer <= 10000').describe(
      'Specifies the delay between activity rounds for the background writer in milliseconds. The default is `200`.',
    ),
    'bgwriter_flush_after?': type('number.integer >= 0 & number.integer <= 2048').describe(
      'Whenever more than bgwriter_flush_after bytes have been written by the background writer, attempt to force the OS to issue these writes to the underlying storage. Specified in kilobytes. Setting of 0 disables forced writeback. The default is `512`.',
    ),
    'bgwriter_lru_maxpages?': type('number.integer >= 0 & number.integer <= 1073741823').describe(
      'In each round, no more than this many buffers will be written by the background writer. Setting this to zero disables background writing. The default is `100`.',
    ),
    'bgwriter_lru_multiplier?': type('number >= 0 & number <= 10').describe(
      'The average recent need for new buffers is multiplied by bgwriter_lru_multiplier to arrive at an estimate of the number that will be needed during the next round, (up to bgwriter_lru_maxpages). 1.0 represents a “just in time” policy of writing exactly the number of buffers predicted to be needed. Larger values provide some cushion against spikes in demand, while smaller values intentionally leave writes to be done by server processes. The default is `2.0`.',
    ),
  }),
  '+': 'reject',
})

export type JsonSchemaPg = typeof JsonSchemaPgSchema.infer

export const DnsDomainSchema = type({
  'id?': type('string.uuid').describe('DNS domain ID'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DNS domain creation date'),
  'unicode-name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('DNS domain unicode name'),
}).describe('DNS domain')

export type DnsDomain = typeof DnsDomainSchema.infer

export const SksKubeconfigRequestSchema = type({
  'ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Validity in seconds of the Kubeconfig user certificate (default: 30 days)'),
  user: type('string').describe(
    'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
  ),
  groups: type('string[]').describe(
    'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
  ),
}).describe('Kubeconfig request for a SKS cluster')

export type SksKubeconfigRequest = typeof SksKubeconfigRequestSchema.infer

export const JsonSchemaMysqlSchema = type({
  'net_write_timeout?': type('number.integer >= 1 & number.integer <= 3600').describe(
    'The number of seconds to wait for a block to be written to a connection before aborting the write.',
  ),
  'internal_tmp_mem_storage_engine?': type("'TempTable' | 'MEMORY'").describe(
    'The storage engine for in-memory internal temporary tables.',
  ),
  'sql_mode?': type('string')
    .and(/^[A-Z_]*(,[A-Z_]+)*$/)
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Global SQL mode. Set to empty to use MySQL server defaults. When creating a new service and not setting this field Aiven default SQL mode (strict, SQL standard compliant) will be assigned.',
    ),
  'information_schema_stats_expiry?': type(
    'number.integer >= 900 & number.integer <= 31536000',
  ).describe('The time, in seconds, before cached statistics expire'),
  'sort_buffer_size?': type('number.integer >= 32768 & number.integer <= 1073741824').describe(
    'Sort buffer size in bytes for ORDER BY optimization. Default is 262144 (256K)',
  ),
  'innodb_thread_concurrency?': type('number.integer >= 0 & number.integer <= 1000').describe(
    'Defines the maximum number of threads permitted inside of InnoDB. Default is 0 (infinite concurrency - no limit)',
  ),
  'innodb_write_io_threads?': type('number.integer >= 1 & number.integer <= 64').describe(
    'The number of I/O threads for write operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
  ),
  'innodb_ft_min_token_size?': type('number.integer >= 0 & number.integer <= 16').describe(
    'Minimum length of words that are stored in an InnoDB FULLTEXT index. Changing this parameter will lead to a restart of the MySQL service.',
  ),
  'innodb_change_buffer_max_size?': type('number.integer >= 0 & number.integer <= 50').describe(
    'Maximum size for the InnoDB change buffer, as a percentage of the total size of the buffer pool. Default is 25',
  ),
  'innodb_flush_neighbors?': type('number.integer >= 0 & number.integer <= 2').describe(
    'Specifies whether flushing a page from the InnoDB buffer pool also flushes other dirty pages in the same extent (default is 1): 0 - dirty pages in the same extent are not flushed, 1 - flush contiguous dirty pages in the same extent, 2 - flush dirty pages in the same extent',
  ),
  'tmp_table_size?': type('number.integer >= 1048576 & number.integer <= 1073741824').describe(
    'Limits the size of internal in-memory tables. Also set max_heap_table_size. Default is 16777216 (16M)',
  ),
  'slow_query_log?': type('boolean').describe(
    'Slow query log enables capturing of slow queries. Setting slow_query_log to false also truncates the mysql.slow_log table. Default is off',
  ),
  'connect_timeout?': type('number.integer >= 2 & number.integer <= 3600').describe(
    'The number of seconds that the mysqld server waits for a connect packet before responding with Bad handshake',
  ),
  'log_output?': type("'INSIGHTS' | 'INSIGHTS,TABLE' | 'NONE' | 'TABLE'").describe(
    'The slow log output destination when slow_query_log is ON. To enable MySQL AI Insights, choose INSIGHTS. To use MySQL AI Insights and the mysql.slow_log table at the same time, choose INSIGHTS,TABLE. To only use the mysql.slow_log table, choose TABLE. To silence slow logs, choose NONE.',
  ),
  'net_read_timeout?': type('number.integer >= 1 & number.integer <= 3600').describe(
    'The number of seconds to wait for more data from a connection before aborting the read.',
  ),
  'innodb_lock_wait_timeout?': type('number.integer >= 1 & number.integer <= 3600').describe(
    'The length of time in seconds an InnoDB transaction waits for a row lock before giving up. Default is 120.',
  ),
  'wait_timeout?': type('number.integer >= 1 & number.integer <= 2147483').describe(
    'The number of seconds the server waits for activity on a noninteractive connection before closing it.',
  ),
  'innodb_rollback_on_timeout?': type('boolean').describe(
    'When enabled a transaction timeout causes InnoDB to abort and roll back the entire transaction. Changing this parameter will lead to a restart of the MySQL service.',
  ),
  'group_concat_max_len?': type(
    'number.integer >= 4 & number.integer <= 18446744073709552000',
  ).describe('The maximum permitted result length in bytes for the GROUP_CONCAT() function.'),
  'net_buffer_length?': type('number.integer >= 1024 & number.integer <= 1048576').describe(
    'Start sizes of connection buffer and result buffer. Default is 16384 (16K). Changing this parameter will lead to a restart of the MySQL service.',
  ),
  'innodb_print_all_deadlocks?': type('boolean').describe(
    'When enabled, information about all deadlocks in InnoDB user transactions is recorded in the error log. Disabled by default.',
  ),
  'innodb_online_alter_log_max_size?': type(
    'number.integer >= 65536 & number.integer <= 1099511627776',
  ).describe(
    'The upper limit in bytes on the size of the temporary log files used during online DDL operations for InnoDB tables.',
  ),
  'interactive_timeout?': type('number.integer >= 30 & number.integer <= 604800').describe(
    'The number of seconds the server waits for activity on an interactive connection before closing it.',
  ),
  'innodb_log_buffer_size?': type(
    'number.integer >= 1048576 & number.integer <= 4294967295',
  ).describe('The size in bytes of the buffer that InnoDB uses to write to the log files on disk.'),
  'max_allowed_packet?': type('number.integer >= 102400 & number.integer <= 1073741824').describe(
    'Size of the largest message in bytes that can be received by the server. Default is 67108864 (64M)',
  ),
  'max_heap_table_size?': type('number.integer >= 1048576 & number.integer <= 1073741824').describe(
    'Limits the size of internal in-memory tables. Also set tmp_table_size. Default is 16777216 (16M)',
  ),
  'innodb_ft_server_stopword_table?': type(
    type('string')
      .and(/^.+\/.+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe(
      'This option is used to specify your own InnoDB FULLTEXT index stopword list for all InnoDB tables.',
    ),
  'innodb_read_io_threads?': type('number.integer >= 1 & number.integer <= 64').describe(
    'The number of I/O threads for read operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
  ),
  'sql_require_primary_key?': type('boolean').describe(
    'Require primary key to be defined for new tables or old tables modified with ALTER TABLE and fail if missing. It is recommended to always have primary keys because various functionality may break if any large table is missing them.',
  ),
  'default_time_zone?': type('string')
    .and(/^([-+][\d:]*|[\w\/]*)$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      "Default server time zone as an offset from UTC (from -12:00 to +12:00), a time zone name, or 'SYSTEM' to use the MySQL server default.",
    ),
  'long_query_time?': type('number >= 0 & number <= 3600').describe(
    'The slow_query_logs work as SQL statements that take more than long_query_time seconds to execute. Default is 10s',
  ),
  '+': 'reject',
})

export type JsonSchemaMysql = typeof JsonSchemaMysqlSchema.infer

export const DbaasPgDatabaseNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DbaasPgDatabaseName = typeof DbaasPgDatabaseNameSchema.infer

export const DbaasPgTargetVersionsSchema = type("'14' | '17' | '15' | '18' | '13' | '16'")

export type DbaasPgTargetVersions = typeof DbaasPgTargetVersionsSchema.infer

export const ZoneNameSchema = type(
  "'ch-dk-2' | 'de-muc-1' | 'ch-gva-2' | 'at-vie-1' | 'de-fra-1' | 'bg-sof-1' | 'at-vie-2' | 'hr-zag-1'",
)

export type ZoneName = typeof ZoneNameSchema.infer

export const InstanceTypeSchema = type({
  'id?': type('string.uuid').describe('Instance type ID'),
  'size?': type(
    "'large' | 'huge' | 'jumbo' | 'medium' | 'mega' | 'small' | 'extra-large' | 'titan48c' | 'titan' | 'micro' | 'colossus' | 'tiny'",
  ).describe('Instance type size'),
  'family?': type(
    "'gpu3' | 'gpua30' | 'gpu3080ti' | 'gpu2' | 'gpu' | 'memory' | 'gpua5000' | 'gpub300' | 'gpurtx6000pro' | 'storage' | 'standard' | 'colossus' | 'cpu'",
  ).describe('Instance type family'),
  'cpus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('CPU count'),
  'gpus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('GPU count'),
  'authorized?': type('boolean').describe('Requires authorization or publicly available'),
  'memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Available memory'),
  'zones?': type(ZoneNameSchema).array().describe('Instance Type available zones'),
}).describe('Compute instance type')

export type InstanceType = typeof InstanceTypeSchema.infer

export const JsonSchemaPgbouncerSchema = type({
  'min_pool_size?': 'number.integer >= 0 & number.integer <= 10000',
  'ignore_startup_parameters?': type(type("'extra_float_digits' | 'search_path'").array()).and(
    type('unknown[] <= 32'),
  ),
  'server_lifetime?': 'number.integer >= 60 & number.integer <= 86400',
  'autodb_pool_mode?': "'transaction' | 'session' | 'statement'",
  'server_idle_timeout?': 'number.integer >= 0 & number.integer <= 86400',
  'autodb_max_db_connections?': 'number.integer >= 0 & number.integer <= 2147483647',
  'max_prepared_statements?': 'number.integer >= 0 & number.integer <= 3000',
  'server_reset_query_always?': 'boolean',
  'autodb_pool_size?': 'number.integer >= 0 & number.integer <= 10000',
  'autodb_idle_timeout?': 'number.integer >= 0 & number.integer <= 86400',
}).describe('System-wide settings for pgbouncer.')

export type JsonSchemaPgbouncer = typeof JsonSchemaPgbouncerSchema.infer

export const IamServicePolicyRuleSchema = type({
  'action?': "'allow' | 'deny'",
  'expression?': 'string',
  'resources?': 'string[]',
})

export type IamServicePolicyRule = typeof IamServicePolicyRuleSchema.infer

export const IamAssumeRolePolicySchema = type({
  'rules?': type(IamServicePolicyRuleSchema).array().describe('IAM Assume Role Policy rules'),
}).describe('Assume Role Policy')

export type IamAssumeRolePolicy = typeof IamAssumeRolePolicySchema.infer

export const IamServicePolicySchema = type({
  'type?': "'rules' | 'allow' | 'deny'",
  'rules?': type(IamServicePolicyRuleSchema).array(),
})

export type IamServicePolicy = typeof IamServicePolicySchema.infer

export const IamPolicySchema = type({
  'default-service-strategy': type("'allow' | 'deny'").describe('IAM default service strategy'),
  services: type({ '[string]': IamServicePolicySchema }).describe('IAM services'),
}).describe('Policy')

export type IamPolicy = typeof IamPolicySchema.infer

export const IamRoleSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('IAM Role description'),
  'labels?': LabelsSchema.describe('IAM Role Labels'),
  'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('IAM Role permissions'),
  'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume Role Policy'),
  'editable?': type('boolean').describe('IAM Role mutability'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('IAM Role name'),
  'max-session-ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
  'policy?': IamPolicySchema.describe('IAM Role Policy'),
  'id?': type('string.uuid').describe('IAM Role ID'),
}).describe('IAM Role')

export type IamRole = typeof IamRoleSchema.infer

export const UserSchema = type({
  'sso?': type('boolean').describe('SSO enabled'),
  'two-factor-authentication?': type('boolean').describe('Two Factor Authentication enabled'),
  email: type('string').describe('User Email'),
  'id?': type('string.uuid').describe('User ID'),
  role: IamRoleSchema.describe('IAM Role'),
  'pending?': type('boolean').describe('True if the user has not yet created an Exoscale account'),
}).describe('User')

export type User = typeof UserSchema.infer

export const DbaasMysqlDatabaseNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DbaasMysqlDatabaseName = typeof DbaasMysqlDatabaseNameSchema.infer

export const DbaasServiceMysqlSchema = type({
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'uri?': 'string[]',
    'params?': type(type({ '[string]': 'string' })).array(),
    'standby?': 'string[]',
  }).describe('MySQL connection information properties'),
  'backup-schedule?': type({
    'backup-hour?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23'))
      .describe(
        'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
      ),
    'backup-minute?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59'))
      .describe(
        'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
      ),
  }).describe('Backup schedule'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'databases?': type(DbaasMysqlDatabaseNameSchema).array().describe('List of MySQL databases'),
  'ip-filter?': type('string[]').describe('Allowed CIDR address blocks for incoming connections'),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'mysql-settings?': JsonSchemaMysqlSchema.describe('MySQL-specific settings'),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'version?': type('string').describe('MySQL version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'users?': type(
    type({
      'type?': 'string',
      'username?': 'string',
      'password?': 'string',
      'authentication?': 'string',
    }),
  )
    .array()
    .describe('List of service users'),
  'binlog-retention-period?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe(
      'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
    ),
})

export type DbaasServiceMysql = typeof DbaasServiceMysqlSchema.infer

export const JsonSchemaKafkaRestSchema = type({
  'producer_compression_type?': type("'gzip' | 'snappy' | 'lz4' | 'zstd' | 'none'").describe(
    "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
  ),
  'name_strategy_validation?': type('boolean').describe(
    'If true, validate that given schema is registered under expected subject name by the used name strategy when producing messages.',
  ),
  'name_strategy?': type("'topic_name' | 'record_name' | 'topic_record_name'").describe(
    'Name strategy to use when selecting subject for storing schemas',
  ),
  'consumer_enable_auto_commit?': type('boolean').describe(
    "If true the consumer's offset will be periodically committed to Kafka in the background",
  ),
  'producer_acks?': type("'all' | '-1' | '0' | '1'").describe(
    "The number of acknowledgments the producer requires the leader to have received before considering a request complete. If set to 'all' or '-1', the leader will wait for the full set of in-sync replicas to acknowledge the record.",
  ),
  'consumer_request_max_bytes?': type('number.integer >= 0 & number.integer <= 671088640').describe(
    'Maximum number of bytes in unencoded message keys and values by a single request',
  ),
  'producer_max_request_size?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The maximum size of a request in bytes. Note that Kafka broker can also cap the record batch size.',
  ),
  'simpleconsumer_pool_size_max?': type('number.integer >= 10 & number.integer <= 250').describe(
    'Maximum number of SimpleConsumers that can be instantiated per broker',
  ),
  'producer_linger_ms?': type('number.integer >= 0 & number.integer <= 5000').describe(
    'Wait for up to the given delay to allow batching records together',
  ),
  'consumer_request_timeout_ms?': type('1000 | 15000 | 30000').describe(
    'The maximum total time to wait for messages for a request if the maximum number of messages has not yet been reached',
  ),
  '+': 'reject',
})

export type JsonSchemaKafkaRest = typeof JsonSchemaKafkaRestSchema.infer

export const EnumKafkaAuthMethodSchema = type("'certificate' | 'sasl'")

export type EnumKafkaAuthMethod = typeof EnumKafkaAuthMethodSchema.infer

export const DbaasServiceKafkaSchema = type({
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'authentication-methods?': type({
    'certificate?': type('boolean').describe('Whether certificate/SSL authentication is enabled'),
    'sasl?': type('boolean').describe('Whether SASL authentication is enabled'),
  }).describe('Kafka authentication methods'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'nodes?': 'string[]',
    'access-cert?': 'string',
    'access-key?': 'string',
    'connect-uri?': 'string',
    'rest-uri?': 'string',
    'registry-uri?': 'string',
  }).describe('Kafka connection information properties'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'kafka-rest-enabled?': type('boolean').describe('Whether Kafka REST is enabled'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  'kafka-connect-enabled?': type('boolean').describe('Whether Kafka Connect is enabled'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'ip-filter?': type('string[]').describe(
    "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
  ),
  'schema-registry-settings?': JsonSchemaSchemaRegistrySchema.describe(
    'Schema Registry configuration',
  ),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'kafka-rest-settings?': JsonSchemaKafkaRestSchema.describe('Kafka REST configuration'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'kafka-connect-settings?': JsonSchemaKafkaConnectSchema.describe(
    'Kafka Connect configuration values',
  ),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      'kafka-authentication-method?': EnumKafkaAuthMethodSchema.describe(
        "Kafka authentication method. This is a value specific to the 'kafka' service component",
      ),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'kafka-settings?': JsonSchemaKafkaSchema.describe('Kafka-specific settings'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'schema-registry-enabled?': type('boolean').describe('Whether Schema-Registry is enabled'),
  'version?': type('string').describe('Kafka version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'users?': type(
    type({
      'type?': 'string',
      'username?': 'string',
      'password?': 'string',
      'access-cert?': 'string',
      'access-cert-expiry?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'access-key?': 'string',
    }),
  )
    .array()
    .describe('List of service users'),
})

export type DbaasServiceKafka = typeof DbaasServiceKafkaSchema.infer

export const RouteSchema = type({
  'id?': type('string.uuid').describe('Route ID'),
  'kind?': type("'Subnet' | 'Vpc'").describe('Route kind'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Route description'),
  'destination?': type('string').describe('Route destination CIDR'),
  'target?': type('string').describe('Route target'),
}).describe('Route')

export type Route = typeof RouteSchema.infer

export const JsonSchemaValkeySchema = type({
  'ssl?': 'boolean',
  'lfu_log_factor?': 'number.integer >= 0 & number.integer <= 100',
  'frequent_snapshots?': type('boolean').describe(
    'When enabled, Valkey will create frequent local RDB snapshots. When disabled, Valkey will only take RDB snapshots when a backup is created, based on the backup schedule. This setting is ignored when `valkey_persistence` is set to `off`.',
  ),
  'maxmemory_policy?':
    "'noeviction' | 'allkeys-lru' | 'volatile-lru' | 'allkeys-random' | 'volatile-random' | 'volatile-ttl' | 'volatile-lfu' | 'allkeys-lfu' | null",
  'io_threads?': type('number.integer >= 1 & number.integer <= 32').describe(
    'Set Valkey IO thread count. Changing this will cause a restart of the Valkey service.',
  ),
  'lfu_decay_time?': 'number.integer >= 1 & number.integer <= 120',
  'pubsub_client_output_buffer_limit?': type(
    'number.integer >= 32 & number.integer <= 512',
  ).describe(
    'Set output buffer limit for pub / sub clients in MB. The value is the hard limit, the soft limit is 1/4 of the hard limit. When setting the limit, be mindful of the available memory in the selected service plan.',
  ),
  'active_expire_effort?': type('number.integer >= 1 & number.integer <= 10').describe(
    'Valkey reclaims expired keys both when accessed and in the background. The background process scans for expired keys to free memory. Increasing the active-expire-effort setting (default 1, max 10) uses more CPU to reclaim expired keys faster, reducing memory usage but potentially increasing latency.',
  ),
  'notify_keyspace_events?': type('string')
    .and(/^[KEg\$lshzxentdmA]*$/)
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  'persistence?': type("'off' | 'rdb'").describe(
    "When persistence is 'rdb', Valkey does RDB dumps each 10 minutes if any key is changed. Also RDB dumps are done according to backup schedule for backup purposes. When persistence is 'off', no RDB dumps and backups are done, so data can be lost at any moment if service is restarted for any reason, or if service is powered off. Also service can't be forked.",
  ),
  'timeout?': 'number.integer >= 0 & number.integer <= 31536000',
  'acl_channels_default?': type("'allchannels' | 'resetchannels'").describe(
    "Determines default pub/sub channels' ACL for new users if ACL is not supplied. When this option is not defined, all_channels is assumed to keep backward compatibility. This option doesn't affect Valkey configuration acl-pubsub-default.",
  ),
  'number_of_databases?': type('number.integer >= 1 & number.integer <= 128').describe(
    'Set number of Valkey databases. Changing this will cause a restart of the Valkey service.',
  ),
})

export type JsonSchemaValkey = typeof JsonSchemaValkeySchema.infer

export const DbaasEndpointExternalPrometheusOutputSchema = type({
  'name?': type('string').describe('External integration endpoint name'),
  'type?': EnumExternalEndpointTypesSchema.describe('External integration endpoint type'),
  'id?': type('string.uuid').describe('External integration endpoint id'),
  'settings?': type({
    'basic-auth-username?': type('string')
      .and(/^[a-z0-9\-@_]{5,32}$/)
      .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('Prometheus basic authentication username'),
  }).describe('External integration Prometheus configuration'),
})

export type DbaasEndpointExternalPrometheusOutput =
  typeof DbaasEndpointExternalPrometheusOutputSchema.infer

export const DbaasUserPasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DbaasUserPassword = typeof DbaasUserPasswordSchema.infer

export const KeyRotationConfigSchema = type({
  'manual-count': type('number.integer').describe(
    "Total running tally of manual key rotation tasks executed by users over this key resource's lifecycle.",
  ),
  automatic: type('boolean').describe(
    'When set to true, dictates that the system automatically rotates material periodically.',
  ),
  'rotation-period': type('number.integer').describe(
    'The set frequency period (measured in days) for triggers monitoring auto-rotation loops.',
  ),
  'next-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Scheduled deadline calculation pinpointing the next automated rotational iteration target date.',
  ),
})

export type KeyRotationConfig = typeof KeyRotationConfigSchema.infer

export const DisableKmsKeyRotationResponseSchema = type({ rotation: KeyRotationConfigSchema })

export type DisableKmsKeyRotationResponse = typeof DisableKmsKeyRotationResponseSchema.infer

export const DbaasClickhouseRolePrivilegeSchema = type({
  name: DbaasUserUsernameSchema.describe('Access type'),
  'database?': type('string').describe('Database'),
  'table?': type('string').describe('Table'),
  'grant-option?': 'boolean',
  'column?': type('string').describe('Column'),
  'is-partial-revoke?': 'boolean',
})

export type DbaasClickhouseRolePrivilege = typeof DbaasClickhouseRolePrivilegeSchema.infer

export const ReplicaFailureSchema = type({
  'attempted-watermark': type('number.integer').describe(
    'The target sync sequence watermark that triggered the replication failure.',
  ),
  error: type('string').describe(
    'A descriptive message containing error logs or system details regarding the sync failure.',
  ),
  'failed-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp showing exactly when the replication sync window failed.'),
})

export type ReplicaFailure = typeof ReplicaFailureSchema.infer

export const EnvMetadataEntrySchema = type({
  'value?': type('string').describe('Value'),
  'amount?': type('number').describe('Amount'),
  'unit?': type('string').describe('Unit'),
})

export type EnvMetadataEntry = typeof EnvMetadataEntrySchema.infer

export const EnvProductSchema = type({
  'value?': type('string').describe('Value'),
  'metadata?': type(EnvMetadataEntrySchema).array().describe('Metadata'),
  'impacts?': type(EnvImpactIndicatorSchema).array().describe('Impacts'),
})

export type EnvProduct = typeof EnvProductSchema.infer

export const QuotaSchema = type({
  'resource?': type('string').describe('Resource Name'),
  'usage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Resource Usage'),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Resource Limit. -1 for Unlimited'),
}).describe('Organization Quota')

export type Quota = typeof QuotaSchema.infer

export const SksAuditInitialBackoffSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type SksAuditInitialBackoff = typeof SksAuditInitialBackoffSchema.infer

export const DbaasPgPoolNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DbaasPgPoolName = typeof DbaasPgPoolNameSchema.infer

export const EnumDatadogSiteSchema = type(
  "'us3.datadoghq.com' | 'ddog-gov.com' | 'datadoghq.eu' | 'us5.datadoghq.com' | 'ap1.datadoghq.com' | 'datadoghq.com'",
)

export type EnumDatadogSite = typeof EnumDatadogSiteSchema.infer

export const SksNodepoolTaintSchema = type({
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Nodepool taint value'),
  effect: type("'NoExecute' | 'NoSchedule' | 'PreferNoSchedule'").describe('Nodepool taint effect'),
}).describe('Nodepool taint')

export type SksNodepoolTaint = typeof SksNodepoolTaintSchema.infer

export const DeployTargetSchema = type({
  id: type('string.uuid').describe('Deploy Target ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Deploy Target name'),
  'type?': type("'edge' | 'dedicated'").describe('Deploy Target type'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Deploy Target description'),
}).describe('Deploy target')

export type DeployTarget = typeof DeployTargetSchema.infer

export const RevisionStampSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp recording exactly when this specific revision iteration occurred.'),
  seq: type('number.integer >= 0').describe(
    'Monotonically increasing sequencing value utilized for optimistic concurrency control locks.',
  ),
})

export type RevisionStamp = typeof RevisionStampSchema.infer

export const TemplateSchema = type({
  'application-consistent-snapshot-enabled?': type('boolean').describe(
    'Template with Qemu Guest Agent installed for application consistent snapshot',
  ),
  'maintainer?': type('string').describe('Template maintainer'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Template description'),
  'ssh-key-enabled?': type('boolean').describe('Enable SSH key-based login'),
  'family?': type('string').describe('Template family'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Template name'),
  'default-user?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Template default user'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Template size'),
  'password-enabled?': type('boolean').describe('Enable password-based login'),
  'build?': type('string').describe('Template build'),
  'checksum?': type('string').describe('Template MD5 checksum'),
  'boot-mode?': type("'legacy' | 'uefi'").describe('Boot mode (default: legacy)'),
  'id?': type('string.uuid').describe('Template ID'),
  'zones?': type(ZoneNameSchema).array().describe('Zones availability'),
  'url?': type('string').describe('Template source URL'),
  'version?': type('string').describe('Template version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Template creation date'),
  'visibility?': type("'private' | 'public'").describe('Template visibility'),
}).describe('Instance template')

export type Template = typeof TemplateSchema.infer

export const SshKeySchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('SSH key name'),
  'fingerprint?': type('string').describe('SSH key fingerprint'),
}).describe('SSH key')

export type SshKey = typeof SshKeySchema.infer

export const SnapshotRefSchema = type({
  'id?': type('string.uuid').describe('Snapshot ID'),
}).describe('Snapshot reference')

export type SnapshotRef = typeof SnapshotRefSchema.infer

export const InstanceSchema = type({
  'application-consistent-snapshot-enabled?': type('boolean').describe(
    'Indicates if the instance will take application-consistent snapshots',
  ),
  'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
    .array()
    .describe('Instance Anti-affinity Groups'),
  'public-ip-assignment?': PublicIpAssignmentSchema.describe('Instance public IP assignment'),
  'labels?': LabelsSchema.describe('Resource labels'),
  'security-groups?': type(SecurityGroupRefSchema).array().describe('Instance Security Groups'),
  'elastic-ips?': type(ElasticIpRefSchema).array().describe('Instance Elastic IPs'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Instance name'),
  'instance-type?': InstanceTypeSchema.describe('Instance Type'),
  'private-networks?': type(
    type({
      'id?': type('string.uuid').describe('Private Network ID'),
      'mac-address?': type('string').describe('Private Network MAC address'),
    }).describe('Private Network'),
  )
    .array()
    .describe('Instance Private Networks'),
  'template?': TemplateSchema.describe('Instance Template'),
  'state?': InstanceStateSchema.describe('Instance state'),
  'secureboot-enabled?': type('boolean').describe(
    'Indicates if the instance has secure boot enabled',
  ),
  'ssh-key?': SshKeySchema.describe('Instance SSH Key'),
  'user-data?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Instance Cloud-init user-data (base64 encoded)'),
  'mac-address?': type('string').describe('Instance MAC address'),
  'manager?': ManagerSchema.describe('Instance manager'),
  'tpm-enabled?': type('boolean').describe('Indicates if the instance has tpm enabled'),
  'deploy-target?': DeployTargetRefSchema.describe('Instance Deploy Target'),
  'ipv6-address?': type('string').describe('Instance IPv6 address'),
  'id?': type('string.uuid').describe('Instance ID'),
  'snapshots?': type(SnapshotRefSchema).array().describe('Instance Snapshots'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
    .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
    .describe('Instance disk size in GiB'),
  'disk-encrypted?': type('boolean').describe(
    'Indicates if the root volume of the instance is encrypted',
  ),
  'ssh-keys?': type(SshKeySchema).array().describe('Instance SSH Keys'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Instance creation date'),
  'public-ip?': type('string.ip.v4').describe('Instance public IPv4 address'),
}).describe('Instance')

export type Instance = typeof InstanceSchema.infer

export const SnapshotSchema = type({
  'id?': type('string.uuid').describe('Snapshot ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Snapshot name'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Snapshot creation date'),
  'state?': type(
    "'snapshotting' | 'deleted' | 'exporting' | 'ready' | 'deleting' | 'error' | 'exported'",
  ).describe('Snapshot state'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
    .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
    .describe('Snapshot size in GiB'),
  'export?': type({
    'presigned-url?': type('string').describe('Exported snapshot disk file pre-signed URL'),
    'md5sum?': type('string').describe('Exported snapshot disk file MD5 checksum'),
  }).describe('Exported snapshot information'),
  'instance?': InstanceSchema.describe('Compute Instance snapshotted'),
  'application-consistent?': type('boolean').describe(
    'Indicates whether the snapshot was taken using an application-consistent method',
  ),
}).describe('Snapshot')

export type Snapshot = typeof SnapshotSchema.infer

export const DbaasClickhouseGrantedRoleSchema = type({
  name: type('string').describe('Granted role name'),
  'uuid?': 'string',
  'is-default?': 'boolean',
  'with-admin-option?': 'boolean',
})

export type DbaasClickhouseGrantedRole = typeof DbaasClickhouseGrantedRoleSchema.infer

export const DbaasClickhouseRoleSchema = type({
  name: DbaasUserUsernameSchema.describe('Role name'),
  'uuid?': 'string',
  'privileges?': type(DbaasClickhouseRolePrivilegeSchema).array(),
  'granted-roles?': type(DbaasClickhouseGrantedRoleSchema).array(),
})

export type DbaasClickhouseRole = typeof DbaasClickhouseRoleSchema.infer

export const DbaasClickhouseRolesSchema = type({
  'roles?': type(DbaasClickhouseRoleSchema).array(),
})

export type DbaasClickhouseRoles = typeof DbaasClickhouseRolesSchema.infer

export const ListVpcEntrySchema = type({
  'id?': type('string.uuid').describe('VPC ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('VPC name'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('VPC description'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('VPC creation date'),
  'labels?': LabelsSchema.describe('Resource labels'),
}).describe('VPC')

export type ListVpcEntry = typeof ListVpcEntrySchema.infer

export const DbaasEndpointRsyslogSecretsSchema = type({
  'ca?': type('string')
    .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
    .describe('PEM encoded CA certificate'),
  'cert?': type('string')
    .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
    .describe('PEM encoded client certificate'),
  'key?': type('string')
    .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
    .describe('PEM encoded client key'),
})

export type DbaasEndpointRsyslogSecrets = typeof DbaasEndpointRsyslogSecretsSchema.infer

export const DbaasUserKafkaSecretsSchema = type({
  'username?': type('string').describe('Kafka username'),
  'password?': type('string').describe('Kafka password'),
  'access-cert?': type('string').describe('Kafka certificate'),
  'access-cert-expiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'access-key?': type('string').describe('Kafka access key'),
}).describe('Kafka User secrets')

export type DbaasUserKafkaSecrets = typeof DbaasUserKafkaSecretsSchema.infer

export const DbaasEndpointPrometheusSecretsSchema = type({
  'basic-auth-password?': type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Prometheus basic authentication password'),
})

export type DbaasEndpointPrometheusSecrets = typeof DbaasEndpointPrometheusSecretsSchema.infer

export const IamApiKeySchema = type({
  'name?': type('string').describe('IAM API Key name'),
  'key?': type('string').describe('IAM API Key'),
  'role-id?': type('string.uuid').describe('IAM API Key Role ID'),
}).describe('IAM API Key')

export type IamApiKey = typeof IamApiKeySchema.infer

export const EventSchema = type({
  'iam-user?': UserSchema.describe('Details about the IAM User'),
  'request-id?': type('string').describe('Operation unique identifier'),
  'iam-role?': IamRoleSchema.describe('Details about the IAM Role'),
  'zone?': type('string').describe('Operation targeted zone'),
  'get-params?': type({}).describe('Query string parameters (free form map)'),
  'body-params?': type({}).describe('Body parameters (free form map)'),
  'status?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Operation HTTP status'),
  'source-ip?': type('string').describe('Client IP address'),
  'iam-api-key?': IamApiKeySchema.describe('Details about the IAM API Key'),
  'uri?': type('string').describe('Operation request URI'),
  'elapsed-ms?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Operation processing time'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time at which the event happened, millisecond resolution'),
  'path-params?': type({}).describe('URI path parameters (free form map)'),
  'handler?': type('string').describe('Operation handler name'),
  'message?': type('string').describe('Operation message'),
}).describe('A notable Mutation Event which happened on the infrastructure')

export type Event = typeof EventSchema.infer

export const ImpactBreakdownSchema = type({
  impact: type({ '[string]': ImpactValueWithUnitSchema }),
  zones: type({ '[string]': ZoneImpactSchema }),
})

export type ImpactBreakdown = typeof ImpactBreakdownSchema.infer

export const DbaasKafkaSchemaRegistryAclEntrySchema = type({
  'id?': DbaasKafkaAclIdSchema.describe('Kafka ACL ID'),
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Kafka username or username pattern'),
  resource: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
    .describe('Kafka Schema Registry name or pattern'),
  permission: type("'schema_registry_read' | 'schema_registry_write'").describe(
    'Kafka Schema Registry permission',
  ),
})

export type DbaasKafkaSchemaRegistryAclEntry = typeof DbaasKafkaSchemaRegistryAclEntrySchema.infer

export const EnumMysqlAuthenticationPluginSchema = type(
  "'caching_sha2_password' | 'mysql_native_password'",
)

export type EnumMysqlAuthenticationPlugin = typeof EnumMysqlAuthenticationPluginSchema.infer

export const GenerateDataKeyResponseSchema = type({
  plaintext: type('string').describe(
    'The Base64-encoded raw symmetric data key payload. Expose only securely during active application setups.',
  ),
  ciphertext: type('string').describe(
    'The identical symmetric data key, returned safely wrapped/encrypted using the designated root parent KMS key.',
  ),
})

export type GenerateDataKeyResponse = typeof GenerateDataKeyResponseSchema.infer

export const AccessKeyOperationSchema = type({
  'operation?': type('string').describe('Name of the operation'),
  'tags?': type('string[]').describe('Tags associated with the operation'),
}).describe('Access key operation')

export type AccessKeyOperation = typeof AccessKeyOperationSchema.infer

export const RevealAiApiKeyResponseSchema = type({
  value: type('string').describe('Plaintext AI API key value'),
}).describe('Reveal AI API key response')

export type RevealAiApiKeyResponse = typeof RevealAiApiKeyResponseSchema.infer

export const AccessKeySchema = type({
  'name?': type('string').describe('IAM Access Key name'),
  'key?': type('string').describe('IAM Access Key'),
  'secret?': type('string').describe('IAM Access Key Secret'),
  'type?': type("'restricted' | 'unrestricted'").describe('IAM Access Key type'),
  'version?': type("'v2' | 'v1'").describe('IAM Access Key version'),
  'tags?': type('string[]').describe('IAM Access Key tags'),
  'operations?': type('string[]').describe('IAM Access Key operations'),
  'resources?': type(AccessKeyResourceSchema).array().describe('IAM Access Key Resources'),
}).describe('IAM Access Key')

export type AccessKey = typeof AccessKeySchema.infer

export const DbaasClickhouseUserRoleSchema = type({
  'default?': 'boolean',
  'name?': 'string',
  'uuid?': 'string.uuid',
  'with-admin-option?': 'boolean',
})

export type DbaasClickhouseUserRole = typeof DbaasClickhouseUserRoleSchema.infer

export const ListAiApiKeysResponseSchema = type({
  'ai-api-keys': type(ListAiApiKeysResponseEntrySchema).array(),
}).describe('List of AI API keys')

export type ListAiApiKeysResponse = typeof ListAiApiKeysResponseSchema.infer

export const DbaasClickhouseUserAclConfigSchema = type({
  username: DbaasUserUsernameSchema.describe('Username'),
  'uuid?': 'string.uuid',
  'roles?': type(DbaasClickhouseUserRoleSchema).array(),
  'privileges?': type(DbaasClickhouseUserPrivilegeSchema).array(),
})

export type DbaasClickhouseUserAclConfig = typeof DbaasClickhouseUserAclConfigSchema.infer

export const InstanceTypeEntrySchema = type({
  family: type('string').describe('GPU family name'),
  authorized: type('boolean').describe(
    'Whether this instance type is authorized based on server availability',
  ),
}).describe('Instance type with authorization status')

export type InstanceTypeEntry = typeof InstanceTypeEntrySchema.infer

export const ListAiInstanceTypesResponseSchema = type({
  'instance-types': type(InstanceTypeEntrySchema).array(),
}).describe('List of available instance types with authorization status')

export type ListAiInstanceTypesResponse = typeof ListAiInstanceTypesResponseSchema.infer

export const DbaasEndpointOpensearchSecretsSchema = type({
  'ca?': type('string')
    .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
    .describe('PEM encoded CA certificate'),
})

export type DbaasEndpointOpensearchSecrets = typeof DbaasEndpointOpensearchSecretsSchema.infer

export const ErrorResponseSchema = type({
  type: type('string').describe(
    'An absolute or relative URI reference pointing to human-readable documentation concerning the specific problem type encountered.',
  ),
  title: type('string').describe(
    'A brief summary defining the class of failure, optimal for quick user interface groupings.',
  ),
  status: 'number.integer >= 100 & number.integer <= 599',
  detail: type('string').describe(
    'A highly contextual, readable explanation breaking down explicitly what triggered this error scenario.',
  ),
}).describe('RFC 9457 Problem Details error response')

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const JsonSchemaPglookoutSchema = type({
  'max_failover_replication_time_lag?': type(
    'number.integer >= 10 & number.integer <= 9223372036854776000',
  ).describe(
    'Number of seconds of master unavailability before triggering database failover to standby',
  ),
}).describe('System-wide settings for pglookout.')

export type JsonSchemaPglookout = typeof JsonSchemaPglookoutSchema.infer

export const DbaasEndpointOpensearchInputUpdateSchema = type({
  'settings?': type({
    'ca?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded CA certificate'),
    'url?': type('string')
      .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
      .describe('OpenSearch connection URL'),
    'index-prefix?': type('string')
      .and(/^[a-z0-9][a-z0-9-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('OpenSearch index prefix'),
    'index-days-max?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
      .describe('Maximum number of days of logs to keep'),
    'timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
      .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
      .describe('OpenSearch request timeout limit'),
  }),
})

export type DbaasEndpointOpensearchInputUpdate =
  typeof DbaasEndpointOpensearchInputUpdateSchema.infer

export const SuccessResponseSchema = type({
  status: "'success' | 'target-registered' | 'already-applied'",
})

export type SuccessResponse = typeof SuccessResponseSchema.infer

export const OrgConsumptionQuotaResponseSchema = type({
  'quota-uom-per-minute?': type('number.integer >= 0 | null').describe(
    'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
  ),
}).describe('Per-org Unit Of Measurement (UOM) consumption quota response')

export type OrgConsumptionQuotaResponse = typeof OrgConsumptionQuotaResponseSchema.infer

export const SksAuditUpdateSchema = type({
  'endpoint?': SksAuditEndpointSchema.describe('Target Webserver URL'),
  'bearer-token?': SksAuditBearerTokenSchema.describe('Bearer token'),
  'initial-backoff?': SksAuditInitialBackoffSchema.describe("Initial backoff (default '10s')"),
  'enabled?': type('boolean').describe('Enable or Disable Kubernetes Audit'),
}).describe('Kubernetes Audit parameters')

export type SksAuditUpdate = typeof SksAuditUpdateSchema.infer

export const UpdateDeploymentRequestSchema = type({
  'inference-engine-version?': InferenceEngineVersionSchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Deployment name'),
  'inference-engine-parameters?': type('string[]').describe(
    'Optional extra inference engine server CLI args',
  ),
}).describe('Update AI deployment')

export type UpdateDeploymentRequest = typeof UpdateDeploymentRequestSchema.infer

export const DbaasKafkaAclsSchema = type({
  'topic-acl?': type(DbaasKafkaTopicAclEntrySchema).array(),
  'schema-registry-acl?': type(DbaasKafkaSchemaRegistryAclEntrySchema).array(),
})

export type DbaasKafkaAcls = typeof DbaasKafkaAclsSchema.infer

export const RateLimitedSchema = type({
  'error?': type('string').describe('The error message'),
  'retry_after?': type('number').describe('The time in seconds to wait before the next request'),
}).describe('Rate Limit')

export type RateLimited = typeof RateLimitedSchema.infer

export const DbaasDatabaseNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type DbaasDatabaseName = typeof DbaasDatabaseNameSchema.infer

export const EnumPgPoolModeSchema = type("'transaction' | 'statement' | 'session'")

export type EnumPgPoolMode = typeof EnumPgPoolModeSchema.infer

export const DbaasPgPoolUsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DbaasPgPoolUsername = typeof DbaasPgPoolUsernameSchema.infer

export const JsonSchemaTimescaledbSchema = type({
  'max_background_workers?': type('number.integer >= 1 & number.integer <= 4096').describe(
    'The number of background workers for timescaledb operations. You should configure this setting to the sum of your number of databases and the total number of concurrent background workers you want running at any given point in time. Changing this parameter causes a service restart.',
  ),
}).describe('System-wide settings for the timescaledb extension')

export type JsonSchemaTimescaledb = typeof JsonSchemaTimescaledbSchema.infer

export const EnumPgSynchronousReplicationSchema = type("'quorum' | 'off'")

export type EnumPgSynchronousReplication = typeof EnumPgSynchronousReplicationSchema.infer

export const DbaasServicePgSchema = type({
  'pgbouncer-settings?': JsonSchemaPgbouncerSchema.describe(
    'PGBouncer connection pooling settings',
  ),
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'uri?': 'string[]',
    'params?': type(type({ '[string]': 'string' })).array(),
    'standby?': 'string[]',
    'syncing?': 'string[]',
  }).describe('PG connection information properties'),
  'backup-schedule?': type({
    'backup-hour?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23'))
      .describe(
        'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
      ),
    'backup-minute?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59'))
      .describe(
        'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
      ),
  }).describe('Backup schedule'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  'connection-pools?': type(
    type({
      'connection-uri': type('string').describe('Connection URI for the DB pool'),
      database: DbaasDatabaseNameSchema.describe('Service database name'),
      mode: EnumPgPoolModeSchema.describe('PGBouncer pool mode'),
      name: DbaasPgPoolNameSchema.describe('Connection pool name'),
      size: DbaasPgPoolSizeSchema.describe("Size of PGBouncer's PostgreSQL side connection pool"),
      username: DbaasPgPoolUsernameSchema.describe('Pool username'),
    }),
  )
    .array()
    .describe('PostgreSQL PGBouncer connection pools'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'timescaledb-settings?': JsonSchemaTimescaledbSchema.describe(
    'TimescaleDB extension configuration values',
  ),
  'databases?': type(DbaasDatabaseNameSchema).array().describe('List of PostgreSQL databases'),
  'ip-filter?': type('string[]').describe('Allowed CIDR address blocks for incoming connections'),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'pgaudit-settings?': JsonSchemaPgauditSchema.describe('PGAudit settings'),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'synchronous-replication?': EnumPgSynchronousReplicationSchema.describe(
    'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
  ),
  'pglookout-settings?': JsonSchemaPglookoutSchema.describe('PGLookout settings'),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'version?': type('string').describe('PostgreSQL version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'work-mem?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
    .describe(
      'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
    ),
  'shared-buffers-percentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
    .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
    .describe(
      'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
    ),
  'pg-settings?': JsonSchemaPgSchema.describe('PostgreSQL-specific settings'),
  'max-connections?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe('Maximum number of connections allowed to an instance'),
  'users?': type(
    type({
      type: type('string').describe('Account type'),
      username: type('string').describe('Account username'),
      'password?': type('string').describe(
        'Account password. A missing field indicates a user overridden password.',
      ),
      'allow-replication?': 'boolean',
    }).describe('List of service users'),
  )
    .array()
    .describe('List of service users'),
})

export type DbaasServicePg = typeof DbaasServicePgSchema.infer

export const EncryptRequestSchema = type({
  'encryption-context?': type('string | null').describe(
    'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
  ),
  plaintext: type('string').describe('The Base64-encoded plaintext data you wish to encrypt.'),
})

export type EncryptRequest = typeof EncryptRequestSchema.infer

export const EnvImpactReportSchema = type({
  'metadata?': type(EnvMetadataEntrySchema).array().describe('Metadata'),
  'products?': type(EnvProductSchema).array().describe('Products'),
})

export type EnvImpactReport = typeof EnvImpactReportSchema.infer

export const SksOidcSchema = type({
  'client-id': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('OpenID client ID'),
  'issuer-url': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('OpenID provider URL'),
  'username-claim?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('JWT claim to use as the user name'),
  'username-prefix?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Prefix prepended to username claims'),
  'groups-claim?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("JWT claim to use as the user's group"),
  'groups-prefix?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Prefix prepended to group claims'),
  'required-claim?': type({ '[string]': 'string' }).describe(
    'A key value map that describes a required claim in the ID Token',
  ),
}).describe('SKS Cluster OpenID config map')

export type SksOidc = typeof SksOidcSchema.infer

export const DbaasTaskSchema = type({
  'id?': 'string.uuid',
  'create-time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'result?': 'string',
  'result-codes?': type(type({ 'code?': 'string', 'dbname?': 'string' })).array(),
  'success?': 'boolean',
  'task-type?': 'string',
})

export type DbaasTask = typeof DbaasTaskSchema.infer

export const DbaasEndpointRsyslogOptionalFieldsSchema = type({
  'server?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Rsyslog server IP address or hostname'),
  'port?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
    .describe('Rsyslog server port'),
  'tls?': type('boolean').describe('Require TLS'),
  'format?': EnumRsyslogFormatSchema.describe('Message format'),
  'logline?': type('string')
    .and(/^[ -~\t]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe('Custom syslog message format'),
  'sd?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Structured data block for log message'),
  'max-message-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe('Rsyslog max message size'),
})

export type DbaasEndpointRsyslogOptionalFields =
  typeof DbaasEndpointRsyslogOptionalFieldsSchema.infer

export const OperationSchema = type({
  'id?': type('string.uuid').describe('Operation ID'),
  'reason?': type(
    "'incorrect' | 'unknown' | 'unavailable' | 'forbidden' | 'busy' | 'fault' | 'partial' | 'not-found' | 'interrupted' | 'unsupported' | 'conflict'",
  ).describe('Operation failure reason'),
  'reference?': type({
    'id?': type('string.uuid').describe('Reference ID'),
    'link?': type('string').describe('Link to the referenced resource'),
    'command?': type('string').describe('Command name'),
  }).describe('Related resource reference'),
  'message?': type('string').describe('Operation message'),
  'state?': type("'failure' | 'pending' | 'success' | 'timeout'").describe('Operation status'),
}).describe('Operation')

export type Operation = typeof OperationSchema.infer

export const IamApiKeyCreatedSchema = type({
  'name?': type('string').describe('IAM API Key name'),
  'key?': type('string').describe('IAM API Key'),
  'secret?': type('string').describe('IAM API Key Secret'),
  'role-id?': type('string.uuid').describe('IAM API Key Role ID'),
}).describe('IAM API Key')

export type IamApiKeyCreated = typeof IamApiKeyCreatedSchema.infer

export const GetDeploymentResponseSchema = type({
  'gpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Number of GPUs'),
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update time'),
  'deployment-url': type('string').describe('Deployment inference endpoint URL'),
  'service-level?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Service level'),
  'inference-engine-version?': InferenceEngineVersionSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Deployment name'),
  state: type(
    "'ready' | 'creating' | 'preparing' | 'error' | 'deploying' | 'scaling' | 'updating'",
  ).describe('Deployment state'),
  'gpu-type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('GPU type family'),
  'id?': type('string.uuid').describe('Deployment ID'),
  'replicas?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of replicas (>=0)'),
  'state-details?': type('string').describe('Deployment state details'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time'),
  visibility: type("'public' | 'private'").describe(
    "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
  ),
  'inference-engine-parameters?': type('string[]').describe(
    'Optional extra inference engine server CLI args',
  ),
  model: ModelRefSchema,
}).describe('AI deployment')

export type GetDeploymentResponse = typeof GetDeploymentResponseSchema.infer

export const ListRouteEntrySchema = type({
  'id?': type('string.uuid').describe('Route ID'),
  'kind?': type("'Subnet' | 'Vpc'").describe('Route kind'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Route description'),
  'destination?': type('string').describe('Route destination CIDR'),
  'target?': type('string').describe('Route target'),
}).describe('Route')

export type ListRouteEntry = typeof ListRouteEntrySchema.infer

export const LiveBalanceSchema = type({
  'balance?': type('number').describe('Organization live balance'),
  'currency?': type('string').describe('Organization currency'),
}).describe('Live balance')

export type LiveBalance = typeof LiveBalanceSchema.infer

export const ReplicaStateSchema = type({
  zone: type('string').describe(
    'The destination target zone tracking this specific replica instance.',
  ),
  'last-applied-watermark': type('number.integer').describe(
    'The latest logical sequence number or state watermark successfully synced to this regional replica.',
  ),
  'last-failure?': ReplicaFailureSchema,
})

export type ReplicaState = typeof ReplicaStateSchema.infer

export const ReverseDnsRecordSchema = type({ 'domain-name?': DomainNameSchema })

export type ReverseDnsRecord = typeof ReverseDnsRecordSchema.infer

export const EnumMigrationStatusSchema = type("'running' | 'syncing' | 'failed' | 'done'")

export type EnumMigrationStatus = typeof EnumMigrationStatusSchema.infer

export const DbaasMigrationStatusSchema = type({
  'error?': type('string').describe('Error message in case that migration has failed'),
  'method?': type('string').describe(
    'Migration method. Empty in case of multiple methods or error',
  ),
  'status?': type('string').describe('Migration status'),
  'details?': type(
    type({
      'dbname?': type('string').describe('Migrated db name'),
      'error?': type('string').describe('Error message in case that migration has failed'),
      'method?': type('string').describe('Migration method'),
      'status?': EnumMigrationStatusSchema.describe('Migration status'),
    }),
  )
    .array()
    .describe('Migration status per database'),
})

export type DbaasMigrationStatus = typeof DbaasMigrationStatusSchema.infer

export const ReEncryptResponseSchema = type({
  ciphertext: type('string').describe(
    'The new Base64-encoded ciphertext block safely wrapped by the chosen destination key parameters.',
  ),
})

export type ReEncryptResponse = typeof ReEncryptResponseSchema.infer

export const DecryptRequestSchema = type({
  'encryption-context?': type('string | null').describe(
    'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
  ),
  ciphertext: type('string').describe('The Base64-encoded ciphertext payload to be decrypted.'),
})

export type DecryptRequest = typeof DecryptRequestSchema.infer

export const UpdateAiApiKeyRequestSchema = type({
  'name?': type('string')
    .and(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Human-readable name for the AI API key'),
  'scope?': type('string').describe(
    "Key scope: 'public' for all deployments, or a specific deployment UUID",
  ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('Request to update an AI API key (at least one property required)')

export type UpdateAiApiKeyRequest = typeof UpdateAiApiKeyRequestSchema.infer

export const DbaasServiceThanosSchema = type({
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'query-frontend-uri?': 'string',
    'query-uri?': 'string',
    'receiver-remote-write-uri?': 'string',
    'ruler-uri?': 'string',
  }).describe('Thanos connection information properties'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'ip-filter?': type('string[]').describe('Allowed CIDR address blocks for incoming connections'),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      'ssl?': type('boolean').describe(
        'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
      ),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'users?': type(type({ 'type?': 'string', 'username?': 'string', 'password?': 'string' }))
    .array()
    .describe('List of service users'),
})

export type DbaasServiceThanos = typeof DbaasServiceThanosSchema.infer

export const DbaasEndpointElasticsearchSchema = type({
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Elasticsearch connection URL'),
  'index-prefix': type('string')
    .and(/^[a-z0-9][a-z0-9-_.]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Elasticsearch index prefix'),
  'index-days-max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
    .describe('Maximum number of days of logs to keep'),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
    .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
    .describe('Elasticsearch request timeout limit'),
})

export type DbaasEndpointElasticsearch = typeof DbaasEndpointElasticsearchSchema.infer

export const DbaasClickhouseUserRoleInputSchema = type({
  uuid: type('string.uuid').describe('Role UUID'),
})

export type DbaasClickhouseUserRoleInput = typeof DbaasClickhouseUserRoleInputSchema.infer

export const DecryptResponseSchema = type({
  plaintext: type('string').describe('The recovered Base64-encoded original plaintext payload.'),
})

export type DecryptResponse = typeof DecryptResponseSchema.infer

export const ScheduleKmsKeyDeletionRequestSchema = type({
  'delay-days?': type('number.integer >= 7 & number.integer <= 30').describe(
    'Number of days to wait until deletion is final.',
  ),
})

export type ScheduleKmsKeyDeletionRequest = typeof ScheduleKmsKeyDeletionRequestSchema.infer

export const DbaasDatadogTagSchema = type({
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Optional tag explanation'),
  tag: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Tag value'),
})

export type DbaasDatadogTag = typeof DbaasDatadogTagSchema.infer

export const DbaasExternalEndpointDatadogOutputSchema = type({
  'name?': type('string').describe('External integration endpoint name'),
  'type?': EnumExternalEndpointTypesSchema.describe('External integration endpoint type'),
  'id?': type('string.uuid').describe('External integration endpoint id'),
  'settings?': type({
    'site?': EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
    'datadog-tags?': type(DbaasDatadogTagSchema).array().describe('Custom tags provided by user'),
    'disable-consumer-stats?': type('boolean').describe(
      'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
    ),
    'kafka-consumer-check-instances?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
      .describe(
        'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
      ),
    'kafka-consumer-stats-timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
      .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
      .describe(
        'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
      ),
    'max-partition-contexts?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
      .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
      .describe(
        'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
      ),
  }).describe('External integration DataDog configuration'),
})

export type DbaasExternalEndpointDatadogOutput =
  typeof DbaasExternalEndpointDatadogOutputSchema.infer

export const EmptySchema = type({}).describe('An empty map response')

export type Empty = typeof EmptySchema.infer

export const ListModelsResponseEntrySchema = type({
  'updated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update time'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Model name'),
  state: type("'ready' | 'creating' | 'downloading' | 'error' | 'created'").describe('Model state'),
  id: type('string.uuid').describe('Model ID'),
  'model-size': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Model size in bytes'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time'),
}).describe('AI model')

export type ListModelsResponseEntry = typeof ListModelsResponseEntrySchema.infer

export const ListModelsResponseSchema = type({
  models: type(ListModelsResponseEntrySchema).array(),
}).describe('AI model list')

export type ListModelsResponse = typeof ListModelsResponseSchema.infer

export const InstancePoolRefSchema = type({
  'id?': type('string.uuid').describe('Instance Pool ID'),
}).describe('Target Instance Pool')

export type InstancePoolRef = typeof InstancePoolRefSchema.infer

export const SosBucketUsageSchema = type({
  'name?': type('string').describe('SOS Bucket name'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('SOS Bucket creation date'),
  'zone-name?': ZoneNameSchema.describe('SOS Bucket zone'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('SOS Bucket size in B'),
}).describe('SOS Bucket usage')

export type SosBucketUsage = typeof SosBucketUsageSchema.infer

export const KubeletImageGcSchema = type({
  'high-threshold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'low-threshold?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'min-age?': 'string',
}).describe('Kubelet image GC options')

export type KubeletImageGc = typeof KubeletImageGcSchema.infer

export const DbaasEndpointDatadogInputCreateSchema = type({
  'settings?': type({
    'datadog-api-key': type('string')
      .and(/^[A-Za-z0-9]{1,256}$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe('Datadog API key'),
    site: EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
    'datadog-tags?': type(DbaasDatadogTagSchema).array().describe('Custom tags provided by user'),
    'disable-consumer-stats?': type('boolean').describe(
      'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
    ),
    'kafka-consumer-check-instances?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
      .describe(
        'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
      ),
    'kafka-consumer-stats-timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
      .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
      .describe(
        'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
      ),
    'max-partition-contexts?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
      .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
      .describe(
        'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
      ),
  }),
})

export type DbaasEndpointDatadogInputCreate = typeof DbaasEndpointDatadogInputCreateSchema.infer

export const CreateKmsKeyRequestSchema = type({
  name: type('string').describe(
    'A human-readable display name uniquely identifying the KMS key within the tenant space.',
  ),
  'description?': type('string').describe(
    "An optional detailed description providing additional context about the key's intended use case.",
  ),
  'usage?': "'encrypt-decrypt'",
  'multi-zone?': type('boolean').describe('True if this is a multi-zone key.'),
})

export type CreateKmsKeyRequest = typeof CreateKmsKeyRequestSchema.infer

export const DbaasUserMysqlSecretsSchema = type({
  'username?': type('string').describe('MySQL username'),
  'password?': type('string').describe('MySQL password'),
}).describe('MySQL User secrets')

export type DbaasUserMysqlSecrets = typeof DbaasUserMysqlSecretsSchema.infer

export const ListDeploymentsResponseEntrySchema = type({
  'gpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Number of GPUs'),
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update time'),
  'deployment-url': type('string').describe('Deployment inference endpoint URL'),
  'service-level?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Service level'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Deployment name'),
  state: type(
    "'ready' | 'creating' | 'preparing' | 'error' | 'deploying' | 'scaling' | 'updating'",
  ).describe('Deployment state'),
  'gpu-type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('GPU type family'),
  'id?': type('string.uuid').describe('Deployment ID'),
  'replicas?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of replicas (>=0)'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time'),
  visibility: type("'public' | 'private'").describe(
    "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
  ),
  model: ModelRefSchema,
}).describe('AI deployment')

export type ListDeploymentsResponseEntry = typeof ListDeploymentsResponseEntrySchema.infer

export const DbaasEndpointElasticsearchSecretsSchema = type({
  'ca?': type('string')
    .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
    .describe('PEM encoded CA certificate'),
})

export type DbaasEndpointElasticsearchSecrets = typeof DbaasEndpointElasticsearchSecretsSchema.infer

export const NetworkingSchema = type({
  'cluster-cidr?': type('string').describe(
    'CIDR Range for Pods in cluster. This must not overlap with any IP ranges assigned to pods. Max of two, comma-separated, dual-stack CIDRs is allowed.\n              If not specified, defaults to 192.168.0.0/16.',
  ),
  'service-cluster-ip-range?': type('string').describe(
    'CIDR range for service cluster IPs. This must not overlap with any IP ranges assigned to nodes or pods. Max of two, comma-separated, dual-stack CIDRs is allowed. The IPv6 range must be no larger than a /108 (upstream Kubernetes apiserver limit).\n              If not specified, defaults to 10.96.0.0/12.',
  ),
  'node-cidr-mask-size-ipv4?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe(
      'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 24',
    ),
  'node-cidr-mask-size-ipv6?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
    .describe(
      'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 64',
    ),
}).describe('EXPERIMENTAL: Cluster networking configuration.')

export type Networking = typeof NetworkingSchema.infer

export const DbaasUserGrafanaSecretsSchema = type({
  'username?': type('string').describe('Grafana username'),
  'password?': type('string').describe('Grafana password'),
}).describe('Grafana User secrets')

export type DbaasUserGrafanaSecrets = typeof DbaasUserGrafanaSecretsSchema.infer

export const SksClusterLabelsSchema = type({ '[string]': 'string' })

export type SksClusterLabels = typeof SksClusterLabelsSchema.infer

export const SksNodepoolTaintsSchema = type({ '[string]': SksNodepoolTaintSchema })

export type SksNodepoolTaints = typeof SksNodepoolTaintsSchema.infer

export const SksNodepoolSchema = type({
  'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
    .and(type('unknown[] <= 8'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Nodepool Anti-affinity Groups'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Nodepool description'),
  'public-ip-assignment?': type("'inet4' | 'dual'").describe(
    'Nodepool public IP assignment of the Instances:\n\n* IPv4 (`inet4`) addressing only;\n* IPv4 and IPv6 (`dual`) addressing.',
  ),
  'labels?': SksNodepoolLabelsSchema.describe('Nodepool labels'),
  'taints?': SksNodepoolTaintsSchema.describe('Nodepool taints'),
  'security-groups?': type(type(SecurityGroupRefSchema).array())
    .and(type('unknown[] <= 16'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Nodepool Security Groups'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Nodepool name'),
  'instance-type?': InstanceTypeRefSchema.describe('Nodepool Instances type'),
  'private-networks?': type(type(PrivateNetworkRefSchema).array())
    .and(type('unknown[] <= 16'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Nodepool Private Networks'),
  'template?': TemplateRefSchema.describe('Nodepool Instance template'),
  'state?': type(
    "'renewing-token' | 'creating' | 'deleting' | 'running' | 'degraded' | 'scaling' | 'updating' | 'error'",
  ).describe('Nodepool state'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of instances'),
  'kubelet-image-gc?': KubeletImageGcSchema.describe('Kubelet image GC options'),
  'instance-pool?': InstancePoolRefSchema.describe('Instance Pool managed by the Nodepool'),
  'instance-prefix?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The instances created by the Nodepool will be prefixed with this value (default: pool)',
    ),
  'deploy-target?': DeployTargetRefSchema.describe('Instance Pool Deploy Target'),
  'addons?': type("'storage-lvm'[]")
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Nodepool addons'),
  'id?': type('string.uuid').describe('Nodepool ID'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
    .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
    .describe('Nodepool instances disk size in GiB'),
  'version?': type('string').describe('Nodepool version'),
  'nvidia-mig-profiles?': NvidiaMigProfilesSchema.describe('Nvidia MIG Profiles'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Nodepool creation date'),
}).describe('SKS Nodepool')

export type SksNodepool = typeof SksNodepoolSchema.infer

export const SksAuditSchema = type({
  'endpoint?': SksAuditEndpointSchema.describe('Target Webserver URL'),
  'enabled?': type('boolean').describe('Enabled'),
  'initial-backoff?': SksAuditInitialBackoffSchema.describe("Initial Backoff (default '10s')"),
}).describe('Kubernetes Audit parameters')

export type SksAudit = typeof SksAuditSchema.infer

export const SksClusterSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Cluster description'),
  'labels?': SksClusterLabelsSchema.describe('Cluster labels'),
  'cni?': type("'calico' | 'cilium'").describe('Cluster CNI'),
  'auto-upgrade?': type('boolean').describe(
    'Enable auto upgrade of the control plane to the latest patch version available',
  ),
  'oidc?': type(SksOidcSchema).or('null').describe('Cluster OpenID configmap'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Cluster name'),
  'enable-operators-ca?': type('boolean').describe(
    'Indicates whether to add operators certificate authority (CA) as part of trusted CAs for the API server.',
  ),
  'default-security-group-id?': type('string.uuid | null').describe(
    'Cluster default Security Group ID',
  ),
  'state?': type(
    "'rotating-csi-credentials' | 'rotating-ccm-credentials' | 'creating' | 'upgrading' | 'deleting' | 'running' | 'suspending' | 'updating' | 'error' | 'rotating-karpenter-credentials' | 'resuming'",
  ).describe('Cluster state'),
  'enable-kube-proxy?': type('boolean').describe(
    'Indicates whether to deploy the Kubernetes network proxy.',
  ),
  'nodepools?': type(type(SksNodepoolSchema).array())
    .and(type('unknown[] <= 16'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Cluster Nodepools'),
  'level?': type("'starter' | 'pro'").describe('Cluster level'),
  'feature-gates?': type('string[]').describe(
    'A list of Kubernetes-only Alpha features to enable for API server component',
  ),
  'addons?': type(
    "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Cluster addons'),
  'id?': type('string.uuid').describe('Cluster ID'),
  'audit?': SksAuditSchema.describe('Kubernetes Audit'),
  'version?': type('string').describe('Control plane Kubernetes version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Cluster creation date'),
  'endpoint?': type('string').describe('Cluster endpoint'),
}).describe('SKS Cluster')

export type SksCluster = typeof SksClusterSchema.infer

export const DbaasValkeyUserSchema = type({
  username: DbaasUserUsernameSchema.describe('Username'),
  'type?': 'string',
  'access-control?': DbaasValkeyUserAccessControlSchema,
})

export type DbaasValkeyUser = typeof DbaasValkeyUserSchema.infer

export const DbaasValkeyUsersSchema = type({ 'users?': type(DbaasValkeyUserSchema).array() })

export type DbaasValkeyUsers = typeof DbaasValkeyUsersSchema.infer

export const BlockStorageVolumeRefSchema = type({
  'id?': type('string.uuid').describe('Block storage volume ID'),
}).describe('Target block storage volume')

export type BlockStorageVolumeRef = typeof BlockStorageVolumeRefSchema.infer

export const ScaleDeploymentRequestSchema = type({
  replicas: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of replicas (>=0)'),
}).describe('Scale AI deployment')

export type ScaleDeploymentRequest = typeof ScaleDeploymentRequestSchema.infer

export const DbaasIntegrationTypeSchema = type({
  'type?': type('string').describe('The type of the integration.'),
  'source-description?': type('string').describe('The description of the source service types.'),
  'source-service-types?': type('string[]').describe(
    'A list of the source service types the integration supports.',
  ),
  'dest-description?': type('string').describe('The description of the destination service types.'),
  'dest-service-types?': type('string[]').describe(
    'A list of the destination service types the integration supports.',
  ),
  'settings?': type({
    'properties?': type({}),
    'additionalProperties?': 'boolean',
    'type?': 'string',
    'title?': 'string',
  }).describe('A JSON schema of additional settings of the integration.'),
})

export type DbaasIntegrationType = typeof DbaasIntegrationTypeSchema.infer

export const DbaasEndpointDatadogCommonSchema = type({
  'datadog-tags?': type(DbaasDatadogTagSchema).array().describe('Custom tags provided by user'),
  'disable-consumer-stats?': type('boolean').describe(
    'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
  ),
  'kafka-consumer-check-instances?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
    .describe(
      'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
    ),
  'kafka-consumer-stats-timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
    .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
    .describe(
      'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
    ),
  'max-partition-contexts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
    .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
    .describe(
      'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
    ),
})

export type DbaasEndpointDatadogCommon = typeof DbaasEndpointDatadogCommonSchema.infer

export const KeyMaterialSchema = type({
  version: type('number.integer').describe(
    'The incremental index tracing internal key rotation cycles for the key material.',
  ),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC date-time indicating when this particular generation of physical cryptographic material was seeded.',
  ),
  automatic: type('boolean').describe(
    'A boolean flag indicating whether this specific material version was created during an automated system rotation window.',
  ),
})

export type KeyMaterial = typeof KeyMaterialSchema.infer

export const ListKmsKeysResponseEntrySchema = type({
  'description?': type('string').describe(
    "An optional detailed description providing additional context about the key's intended use case.",
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string').describe('The display name of the KMS key.'),
  'multi-zone': type('boolean').describe('True if this is a multi-zone key.'),
  source: "'exoscale-kms'",
  usage: type('string').describe('The cryptographic operation constraints allowed on this key.'),
  status: "'enabled' | 'disabled' | 'pending-deletion'",
  'status-since': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The precise time when the key entered its current configuration phase.'),
  id: type('string.uuid').describe(
    'The globally unique identifier (UUID) tracking this key entity.',
  ),
  'replicas?': type('string[]').describe(
    'Array tracking target zones currently maintaining copies of this item.',
  ),
  material: KeyMaterialSchema,
  'origin-zone': type('string').describe('The creation zone of the KMS key.'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp showing when the KMS key was originally provisioned.'),
})

export type ListKmsKeysResponseEntry = typeof ListKmsKeysResponseEntrySchema.infer

export const RotateAiApiKeyResponseSchema = type({
  value: type('string').describe('Plaintext AI API key value'),
}).describe('Rotate AI API key response')

export type RotateAiApiKeyResponse = typeof RotateAiApiKeyResponseSchema.infer

export const EnumIntegrationTypesSchema = type("'datasource' | 'logs' | 'metrics'")

export type EnumIntegrationTypes = typeof EnumIntegrationTypesSchema.infer

export const DbaasIntegrationSettingsDatadogSchema = type({
  'datadog-dbm-enabled?': type('boolean').describe(
    'Database monitoring: view query metrics, explain plans, and execution details. Correlate queries with host metrics.',
  ),
  'datadog-pgbouncer-enabled?': type('boolean').describe(
    'Integrate PgBouncer with Datadog to track connection pool metrics and monitor application traffic.',
  ),
})

export type DbaasIntegrationSettingsDatadog = typeof DbaasIntegrationSettingsDatadogSchema.infer

export const DbaasServiceGrafanaSchema = type({
  'description?': type('string').describe('DbaaS service description'),
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'uri?': 'string',
    'username?': 'string',
    'password?': 'string',
  }).describe('Grafana connection information properties'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'grafana-settings?': JsonSchemaGrafanaSchema.describe('Grafana specific settings'),
  'ip-filter?': type('string[]').describe('Allowed CIDR address blocks for incoming connections'),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'version?': type('string').describe('Grafana version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'users?': type(type({ 'type?': 'string', 'username?': 'string', 'password?': 'string' }))
    .array()
    .describe('List of service users'),
})

export type DbaasServiceGrafana = typeof DbaasServiceGrafanaSchema.infer

export const EnumOpensearchRulePermissionSchema = type(
  "'admin' | 'read' | 'deny' | 'readwrite' | 'write'",
)

export type EnumOpensearchRulePermission = typeof EnumOpensearchRulePermissionSchema.infer

export const SecurityGroupSchema = type({
  'id?': type('string.uuid').describe('Security Group ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Security Group name'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Security Group description'),
  'external-sources?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Security Group external sources'),
  'rules?': type(SecurityGroupRuleSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Security Group rules'),
}).describe('Security Group')

export type SecurityGroup = typeof SecurityGroupSchema.infer

export const ZoneSchema = type({
  'name?': ZoneNameSchema.describe('Zone short name'),
  'api-endpoint?': type('string').describe('Zone API endpoint'),
  'sos-endpoint?': type('string').describe('Zone SOS endpoint'),
}).describe('Zone')

export type Zone = typeof ZoneSchema.infer

export const DbaasMysqlUserPasswordSchema = type('string')
  .and(/^[a-zA-Z0-9!#%^*_+={}()<>|.,;~?-]+$/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DbaasMysqlUserPassword = typeof DbaasMysqlUserPasswordSchema.infer

export const DbaasOpensearchAclConfigSchema = type({
  'acls?': type(
    type({
      'rules?': type(
        type({
          index: type('string')
            .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
            .describe('OpenSearch index pattern'),
          'permission?': EnumOpensearchRulePermissionSchema.describe('OpenSearch permission'),
        }),
      ).array(),
      'username?': DbaasUserUsernameSchema,
    }),
  )
    .array()
    .describe('List of OpenSearch ACLs'),
  'acl-enabled?': type('boolean').describe(
    'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
  ),
  'extended-acl-enabled?': type('boolean').describe(
    'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
  ),
})

export type DbaasOpensearchAclConfig = typeof DbaasOpensearchAclConfigSchema.infer

export const DbaasEndpointDatadogInputUpdateSchema = type({
  'settings?': type({
    'datadog-api-key': type('string')
      .and(/^[A-Za-z0-9]{1,256}$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
      .describe('Datadog API key'),
    'site?': EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
    'datadog-tags?': type(DbaasDatadogTagSchema).array().describe('Custom tags provided by user'),
    'disable-consumer-stats?': type('boolean').describe(
      'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
    ),
    'kafka-consumer-check-instances?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
      .describe(
        'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
      ),
    'kafka-consumer-stats-timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
      .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
      .describe(
        'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
      ),
    'max-partition-contexts?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
      .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
      .describe(
        'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
      ),
  }),
})

export type DbaasEndpointDatadogInputUpdate = typeof DbaasEndpointDatadogInputUpdateSchema.infer

export const IngestMeteringRequestSchema = type({
  'flush-id': type('string.uuid').describe(
    'UUID identifying this flush; used for idempotent deduplication',
  ),
  usage: type({ '[string]': ApiKeyUsageEntrySchema }).describe(
    "Map of api-key-uuid to usage entry. Keys are API key UUIDs. Mirrors the router's in-memory accumulator structure directly.",
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ISO-8601 UTC timestamp when the flush snapshot was created (truncated to minute boundary for bucketing)',
  ),
  'router-id': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Router instance identifier that produced this flush'),
}).describe(
  "Router flush payload: the router's full in-memory usage map with flush identity fields",
)

export type IngestMeteringRequest = typeof IngestMeteringRequestSchema.infer

export const CreateAiApiKeyRequestSchema = type({
  name: type('string')
    .and(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Human-readable name for the AI API key'),
  scope: type('string').describe(
    "Key scope: 'public' for all deployments, or a specific deployment UUID",
  ),
}).describe('Request to create a new AI API key')

export type CreateAiApiKeyRequest = typeof CreateAiApiKeyRequestSchema.infer

export const IngestMeteringResponseSchema = type({
  'duplicate?': type('boolean').describe(
    'True if flush-id was already processed (idempotent retry)',
  ),
  upserted: type('number.integer').describe(
    'Number of rows affected (inserted or updated) in usage_minutely; 0 if duplicate flush-id',
  ),
}).describe('Result of a metering ingest operation')

export type IngestMeteringResponse = typeof IngestMeteringResponseSchema.infer

export const DbaasEndpointDatadogSettingsSchema = type({
  'settings?': type({
    'site?': EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
    'datadog-tags?': type(DbaasDatadogTagSchema).array().describe('Custom tags provided by user'),
    'disable-consumer-stats?': type('boolean').describe(
      'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
    ),
    'kafka-consumer-check-instances?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
      .describe(
        'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
      ),
    'kafka-consumer-stats-timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
      .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
      .describe(
        'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
      ),
    'max-partition-contexts?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
      .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
      .describe(
        'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
      ),
  }).describe('External integration DataDog configuration'),
})

export type DbaasEndpointDatadogSettings = typeof DbaasEndpointDatadogSettingsSchema.infer

export const JsonSchemaOpensearchSchema = type({
  'thread_pool_search_throttled_size?': type(
    'number.integer >= 1 & number.integer <= 128',
  ).describe(
    'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
  ),
  'thread_pool_analyze_size?': type('number.integer >= 1 & number.integer <= 128').describe(
    'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
  ),
  'thread_pool_get_size?': type('number.integer >= 1 & number.integer <= 128').describe(
    'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
  ),
  'thread_pool_get_queue_size?': type('number.integer >= 10 & number.integer <= 2000').describe(
    'Size for the thread pool queue. See documentation for exact details.',
  ),
  'indices_memory_max_index_buffer_size?': type(
    'number.integer >= 3 & number.integer <= 2048',
  ).describe(
    "Absolute value. Default is unbound. Doesn't work without indices.memory.index_buffer_size. Maximum amount of heap used for query cache, an absolute indices.memory.index_buffer_size maximum hard limit.",
  ),
  'indices_recovery_max_concurrent_file_chunks?': type(
    'number.integer >= 2 & number.integer <= 5',
  ).describe('Number of file chunks sent in parallel for each recovery. Defaults to 2.'),
  'indices_queries_cache_size?': type('number.integer >= 3 & number.integer <= 40').describe(
    'Percentage value. Default is 10%. Maximum amount of heap used for query cache. This is an expert setting. Too low value will decrease query performance and increase performance for other operations; too high value will cause issues with other OpenSearch functionality.',
  ),
  'search_backpressure?': type({
    'mode?': type("'monitor_only' | 'enforced' | 'disabled'").describe(
      'The search backpressure mode. Valid values are monitor_only, enforced, or disabled. Default is monitor_only',
    ),
    'node_duress?': type({
      'cpu_threshold?': type('number >= 0 & number <= 1').describe(
        'The CPU usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.9',
      ),
      'heap_threshold?': type('number >= 0 & number <= 1').describe(
        'The heap usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.7',
      ),
      'num_successive_breaches?': type('number.integer >= 1').describe(
        'The number of successive limit breaches after which the node is considered to be under duress. Default is 3',
      ),
      '+': 'reject',
    }),
    'search_shard_task?': type({
      'total_heap_percent_threshold?': type('number >= 0 & number <= 1').describe(
        'The heap usage threshold (as a percentage) required for the sum of heap usages of all search shard tasks before cancellation is applied. Default is 0.5',
      ),
      'elapsed_time_millis_threshold?': type('number.integer >= 0').describe(
        'The elapsed time threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 30000',
      ),
      'cancellation_rate?': type('number >= 0').describe(
        'The maximum number of tasks to cancel per millisecond of elapsed time. Default is 0.003',
      ),
      'heap_variance?': type('number >= 0').describe(
        'The minimum variance required for a single search shard task’s heap usage compared to the rolling average of previously completed tasks before it is considered for cancellation. Default is 2.0',
      ),
      'heap_moving_average_window_size?': type('number.integer >= 0').describe(
        'The number of previously completed search shard tasks to consider when calculating the rolling average of heap usage. Default is 100',
      ),
      'cancellation_ratio?': type('number >= 0 & number <= 1').describe(
        'The maximum number of tasks to cancel, as a percentage of successful task completions. Default is 0.1',
      ),
      'heap_percent_threshold?': type('number >= 0 & number <= 1').describe(
        'The heap usage threshold (as a percentage) required for a single search shard task before it is considered for cancellation. Default is 0.5',
      ),
      'cpu_time_millis_threshold?': type('number.integer >= 0').describe(
        'The CPU usage threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 15000',
      ),
      'cancellation_burst?': type('number >= 1').describe(
        'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 10.0',
      ),
      '+': 'reject',
    }),
    'search_task?': type({
      'total_heap_percent_threshold?': type('number >= 0 & number <= 1').describe(
        'The heap usage threshold (as a percentage) required for the sum of heap usages of all search tasks before cancellation is applied. Default is 0.5',
      ),
      'elapsed_time_millis_threshold?': type('number.integer >= 0').describe(
        'The elapsed time threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 45000',
      ),
      'cancellation_rate?': type('number >= 0').describe(
        'The maximum number of search tasks to cancel per millisecond of elapsed time. Default is 0.003',
      ),
      'heap_variance?': type('number >= 0').describe(
        'The heap usage variance required for an individual parent task before it is considered for cancellation. A task is considered for cancellation when taskHeapUsage is greater than or equal to heapUsageMovingAverage * variance. Default is 2.0',
      ),
      'heap_moving_average_window_size?': type('number.integer >= 0').describe(
        'The window size used to calculate the rolling average of the heap usage for the completed parent tasks. Default is 10',
      ),
      'cancellation_ratio?': type('number >= 0 & number <= 1').describe(
        'The maximum number of search tasks to cancel, as a percentage of successful search task completions. Default is 0.1',
      ),
      'heap_percent_threshold?': type('number >= 0 & number <= 1').describe(
        'The heap usage threshold (as a percentage) required for an individual parent task before it is considered for cancellation. Default is 0.2',
      ),
      'cpu_time_millis_threshold?': type('number.integer >= 0').describe(
        'The CPU usage threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 30000',
      ),
      'cancellation_burst?': type('number >= 1').describe(
        'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 5.0',
      ),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  'shard_indexing_pressure?': type({
    'primary_parameter?': type({
      'shard?': type({
        'min_limit?': type('number >= 0').describe(
          'Specify the minimum assigned quota for a new shard in any role (coordinator, primary, or replica). Shard indexing backpressure increases or decreases this allocated quota based on the inflow of traffic for the shard. Default is 0.001',
        ),
        '+': 'reject',
      }),
      'node?': type({
        'soft_limit?': type('number >= 0').describe(
          'Define the percentage of the node-level memory threshold that acts as a soft indicator for strain on a node. Default is 0.7',
        ),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
    'operating_factor?': type({
      'upper?': type('number >= 0').describe(
        'Specify the upper occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is above this limit, shard indexing backpressure increases the current allocated memory for that shard. Default is 0.95',
      ),
      'optimal?': type('number >= 0').describe(
        'Specify the optimal occupancy of the allocated quota of memory for the shard. If the total memory usage of a shard is at this level, shard indexing backpressure doesn’t change the current allocated memory for that shard. Default is 0.85',
      ),
      'lower?': type('number >= 0').describe(
        'Specify the lower occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is below this limit, shard indexing backpressure decreases the current allocated memory for that shard. Default is 0.75',
      ),
      '+': 'reject',
    }),
    'enforced?': type('boolean').describe(
      'Run shard indexing backpressure in shadow mode or enforced mode. In shadow mode (value set as false), shard indexing backpressure tracks all granular-level metrics, but it doesn’t actually reject any indexing requests. In enforced mode (value set as true), shard indexing backpressure rejects any requests to the cluster that might cause a dip in its performance. Default is false',
    ),
    'enabled?': type('boolean').describe(
      'Enable or disable shard indexing backpressure. Default is false',
    ),
    '+': 'reject',
  }),
  'knn_memory_circuit_breaker_enabled?': type('boolean').describe(
    'Enable or disable KNN memory circuit breaker. Defaults to true.',
  ),
  'thread_pool_search_size?': type('number.integer >= 1 & number.integer <= 128').describe(
    'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
  ),
  'indices_memory_min_index_buffer_size?': type(
    'number.integer >= 3 & number.integer <= 2048',
  ).describe(
    "Absolute value. Default is 48mb. Doesn't work without indices.memory.index_buffer_size. Minimum amount of heap used for query cache, an absolute indices.memory.index_buffer_size minimal hard limit.",
  ),
  'indices_recovery_max_bytes_per_sec?': type(
    'number.integer >= 40 & number.integer <= 400',
  ).describe(
    'Limits total inbound and outbound recovery traffic for each node. Applies to both peer recoveries as well as snapshot recoveries (i.e., restores from a snapshot). Defaults to 40mb',
  ),
  'http_max_initial_line_length?': type(
    'number.integer >= 1024 & number.integer <= 65536',
  ).describe('The max length of an HTTP URL, in bytes'),
  'enable_security_audit?': 'boolean',
  'thread_pool_write_queue_size?': type('number.integer >= 10 & number.integer <= 2000').describe(
    'Size for the thread pool queue. See documentation for exact details.',
  ),
  'script_max_compilations_rate?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Script compilation circuit breaker limits the number of inline script compilations within a period of time. Default is use-context',
    ),
  'search_max_buckets?': type('number.integer >= 1 & number.integer <= 1000000 | null').describe(
    'Maximum number of aggregation buckets allowed in a single response. OpenSearch default value is used when this is not defined.',
  ),
  'reindex_remote_whitelist?': type(
    type(
      type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 261 || ctx.mustBe('at most 261 characters'),
          ),
        ).or('null'),
      ).array(),
    ).and(type('unknown[] <= 32')),
  )
    .or('null')
    .describe(
      'Whitelisted addresses for reindexing. Changing this value will cause all OpenSearch instances to restart.',
    ),
  'override_main_response_version?': type('boolean').describe(
    'Compatibility mode sets OpenSearch to report its version as 7.10 so clients continue to work. Default is false',
  ),
  'http_max_header_size?': type('number.integer >= 1024 & number.integer <= 262144').describe(
    'The max size of allowed headers, in bytes',
  ),
  'email-sender?': type({
    email_sender_name: type('string')
      .and(/^[a-zA-Z0-9-_]+$/)
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe('This should be identical to the Sender name defined in Opensearch dashboards'),
    email_sender_password: type('string')
      .and(/^[^\x00-\x1F]+$/)
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
      .describe('Sender password for Opensearch alerts to authenticate with SMTP server'),
    email_sender_username: type('string')
      .and(/^[^\x00-\x1F]+$/)
      .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
  }),
  'indices_fielddata_cache_size?': type(
    'number.integer >= 3 & number.integer <= 100 | null',
  ).describe(
    'Relative amount. Maximum amount of heap memory used for field data cache. This is an expert setting; decreasing the value too much will increase overhead of loading field data; too much memory used for field data cache will decrease amount of heap available for other operations.',
  ),
  'action_destructive_requires_name?': 'boolean | null',
  'plugins_alerting_filter_by_backend_roles?': type('boolean').describe(
    'Enable or disable filtering of alerting by backend roles. Requires Security plugin. Defaults to false',
  ),
  'indices_memory_index_buffer_size?': type('number.integer >= 3 & number.integer <= 40').describe(
    'Percentage value. Default is 10%. Total amount of heap used for indexing buffer, before writing segments to disk. This is an expert setting. Too low value will slow down indexing; too high value will increase indexing performance but causes performance issues for query performance.',
  ),
  'thread_pool_force_merge_size?': type('number.integer >= 1 & number.integer <= 128').describe(
    'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
  ),
  'auth_failure_listeners?': type({
    'internal_authentication_backend_limiting?': type({
      'allowed_tries?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The number of login attempts allowed before login is blocked',
      ),
      'authentication_backend?': type("'internal'").describe(
        'The internal backend. Enter `internal`',
      ),
      'block_expiry_seconds?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The duration of time that login remains blocked after a failed login',
      ),
      'max_blocked_clients?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The maximum number of blocked IP addresses',
      ),
      'max_tracked_clients?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The maximum number of tracked IP addresses that have failed login',
      ),
      'time_window_seconds?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The window of time in which the value for `allowed_tries` is enforced',
      ),
      'type?': type("'username'").describe('The type of rate limiting'),
      '+': 'reject',
    }),
    'ip_rate_limiting?': type({
      'allowed_tries?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
        'The number of login attempts allowed before login is blocked',
      ),
      'block_expiry_seconds?': type('number.integer >= 1 & number.integer <= 36000').describe(
        'The duration of time that login remains blocked after a failed login',
      ),
      'max_blocked_clients?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The maximum number of blocked IP addresses',
      ),
      'max_tracked_clients?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'The maximum number of tracked IP addresses that have failed login',
      ),
      'time_window_seconds?': type('number.integer >= 1 & number.integer <= 36000').describe(
        'The window of time in which the value for `allowed_tries` is enforced',
      ),
      'type?': type("'ip'").describe('The type of rate limiting'),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  'ism-history?': type({
    ism_enabled: 'boolean',
    'ism_history_enabled?': 'boolean',
    'ism_history_max_age?': 'number.integer >= 1 & number.integer <= 2147483647',
    'ism_history_max_docs?': 'number.integer >= 1 & number.integer <= 9223372036854776000',
    'ism_history_rollover_check_period?': 'number.integer >= 1 & number.integer <= 2147483647',
    'ism_history_rollover_retention_period?': 'number.integer >= 1 & number.integer <= 2147483647',
  }),
  'cluster_routing_allocation_node_concurrent_recoveries?': type(
    'number.integer >= 2 & number.integer <= 16',
  ).describe(
    'How many concurrent incoming/outgoing shard recoveries (normally replicas) are allowed to happen on a node. Defaults to 2.',
  ),
  'thread_pool_analyze_queue_size?': type('number.integer >= 10 & number.integer <= 2000').describe(
    'Size for the thread pool queue. See documentation for exact details.',
  ),
  'action_auto_create_index_enabled?': type('boolean').describe(
    'Explicitly allow or block automatic creation of indices. Defaults to true',
  ),
  'http_max_content_length?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Maximum content length for HTTP requests to the OpenSearch HTTP API, in bytes.',
  ),
  'thread_pool_write_size?': type('number.integer >= 1 & number.integer <= 128').describe(
    'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
  ),
  'thread_pool_search_queue_size?': type('number.integer >= 10 & number.integer <= 2000').describe(
    'Size for the thread pool queue. See documentation for exact details.',
  ),
  'knn_memory_circuit_breaker_limit?': type('number.integer >= 3 & number.integer <= 100').describe(
    'Maximum amount of memory that can be used for KNN index. Defaults to 50% of the JVM heap size.',
  ),
  'indices_query_bool_max_clause_count?': type(
    'number.integer >= 64 & number.integer <= 4096',
  ).describe(
    'Maximum number of clauses Lucene BooleanQuery can have. The default value (1024) is relatively high, and increasing it may cause performance issues. Investigate other approaches first before increasing this value.',
  ),
  'thread_pool_search_throttled_queue_size?': type(
    'number.integer >= 10 & number.integer <= 2000',
  ).describe('Size for the thread pool queue. See documentation for exact details.'),
  'cluster_max_shards_per_node?': type('number.integer >= 100 & number.integer <= 10000').describe(
    'Controls the number of shards allowed in the cluster per data node',
  ),
  '+': 'reject',
})

export type JsonSchemaOpensearch = typeof JsonSchemaOpensearchSchema.infer

export const DbaasServiceOpensearchSchema = type({
  'description?': type('string').describe('DbaaS service description'),
  'max-index-count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Maximum number of indexes to keep before deleting the oldest one'),
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'uri?': 'string[]',
    'username?': 'string',
    'password?': 'string',
    'dashboard-uri?': 'string',
  }).describe('Opensearch connection information properties'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  'keep-index-refresh-interval?': type('boolean').describe(
    "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
  ),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'ip-filter?': type('string[]').describe('Allowed CIDR address blocks for incoming connections'),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'index-patterns?': type(
    type({
      'max-index-count?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Maximum number of indexes to keep'),
      'sorting-algorithm?': type("'alphabetical' | 'creation_date'").describe(
        'Deletion sorting algorithm',
      ),
      'pattern?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('fnmatch pattern'),
    }),
  )
    .array()
    .describe(
      "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
    ),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'index-template?': type({
    'mapping-nested-objects-limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000'))
      .describe(
        'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
      ),
    'number-of-replicas?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 29n || ctx.mustBe('at most 29'))
      .describe('The number of replicas each primary shard has.'),
    'number-of-shards?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
      .describe('The number of primary shards that an index should have.'),
  }).describe('Template settings for all new indexes'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'opensearch-settings?': JsonSchemaOpensearchSchema.describe('OpenSearch-specific settings'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'version?': type('string').describe('OpenSearch version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'opensearch-dashboards?': type({
    'opensearch-request-timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 5000n || ctx.mustBe('at least 5000'))
      .narrow((data, ctx) => data <= 120000n || ctx.mustBe('at most 120000'))
      .describe(
        'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
      ),
    'enabled?': type('boolean').describe('Enable or disable OpenSearch Dashboards (default: true)'),
    'max-old-space-size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 64n || ctx.mustBe('at least 64'))
      .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
      .describe(
        'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
      ),
  }).describe('OpenSearch Dashboards settings'),
  'users?': type(type({ 'type?': 'string', 'username?': 'string', 'password?': 'string' }))
    .array()
    .describe('List of service users'),
})

export type DbaasServiceOpensearch = typeof DbaasServiceOpensearchSchema.infer

export const GetAiApiKeyResponseSchema = type({
  'updated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  name: type('string').describe('Human-readable name for the AI API key'),
  scope: type('string').describe(
    "Key scope: 'public' for all deployments, or a specific deployment UUID",
  ),
  id: type('string.uuid').describe('AI API key ID'),
  'org-uuid': type('string.uuid').describe('Organization UUID that owns this key'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
}).describe('Get AI API key response')

export type GetAiApiKeyResponse = typeof GetAiApiKeyResponseSchema.infer

export const EnumMasterLinkStatusSchema = type("'up' | 'down'")

export type EnumMasterLinkStatus = typeof EnumMasterLinkStatusSchema.infer

export const SksClusterRefSchema = type({
  'id?': type('string.uuid').describe('SKS cluster ID'),
}).describe('SKS cluster reference')

export type SksClusterRef = typeof SksClusterRefSchema.infer

export const ListDeploymentsResponseSchema = type({
  deployments: type(ListDeploymentsResponseEntrySchema).array(),
}).describe('AI deployment list')

export type ListDeploymentsResponse = typeof ListDeploymentsResponseSchema.infer

export const AntiAffinityGroupSchema = type({
  'id?': type('string.uuid').describe('Anti-affinity Group ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Anti-affinity Group name'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Anti-affinity Group description'),
  'instances?': type(InstanceSchema).array().describe('Anti-affinity Group instances'),
}).describe('Anti-affinity Group')

export type AntiAffinityGroup = typeof AntiAffinityGroupSchema.infer

export const BlockStorageSnapshotSchema = type({
  'id?': type('string.uuid').describe('Snapshot ID'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Snapshot name'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Snapshot size'),
  'volume-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Original Volume size'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Snapshot creation date'),
  'state?': type(
    "'partially-destroyed' | 'destroying' | 'creating' | 'created' | 'promoting' | 'error' | 'destroyed' | 'allocated'",
  ).describe('Snapshot state'),
  'labels?': LabelsSchema.describe('Resource labels'),
  'block-storage-volume?': BlockStorageVolumeRefSchema.describe('Referenced volume'),
}).describe('Block storage snapshot')

export type BlockStorageSnapshot = typeof BlockStorageSnapshotSchema.infer

export const DbaasExternalEndpointRsyslogOutputSchema = type({
  'name?': type('string').describe('External integration endpoint name'),
  'type?': EnumExternalEndpointTypesSchema.describe('External integration endpoint type'),
  'id?': type('string.uuid').describe('External integration endpoint id'),
  'settings?': DbaasEndpointRsyslogOptionalFieldsSchema.describe(
    'External integration RSyslog configuration',
  ),
})

export type DbaasExternalEndpointRsyslogOutput =
  typeof DbaasExternalEndpointRsyslogOutputSchema.infer

export const GetModelResponseSchema = type({
  'updated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update time'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Model name'),
  state: type("'ready' | 'creating' | 'downloading' | 'error' | 'created'").describe('Model state'),
  id: type('string.uuid').describe('Model ID'),
  'model-size': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Model size in bytes'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time'),
}).describe('AI model')

export type GetModelResponse = typeof GetModelResponseSchema.infer

export const DbaasEndpointElasticsearchInputUpdateSchema = type({
  'settings?': type({
    'ca?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded CA certificate'),
    'url?': type('string')
      .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
      .describe('Elasticsearch connection URL'),
    'index-prefix?': type('string')
      .and(/^[a-z0-9][a-z0-9-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('Elasticsearch index prefix'),
    'index-days-max?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
      .describe('Maximum number of days of logs to keep'),
    'timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
      .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
      .describe('Elasticsearch request timeout limit'),
  }),
})

export type DbaasEndpointElasticsearchInputUpdate =
  typeof DbaasEndpointElasticsearchInputUpdateSchema.infer

export const DbaasUserPostgresSecretsSchema = type({
  'username?': type('string').describe('Postgres username'),
  'password?': type('string').describe('Postgres password'),
}).describe('Postgres User secrets')

export type DbaasUserPostgresSecrets = typeof DbaasUserPostgresSecretsSchema.infer

export const DbaasClickhouseAclConfigSchema = type({
  'users?': type(DbaasClickhouseUserAclConfigSchema).array(),
})

export type DbaasClickhouseAclConfig = typeof DbaasClickhouseAclConfigSchema.infer

export const AiApiKeyValueSchema = type({
  value: type('string').describe('Plaintext AI API key value'),
}).describe('AI API key plaintext value')

export type AiApiKeyValue = typeof AiApiKeyValueSchema.infer

export const ListKmsKeyRotationsResponseEntrySchema = type({
  version: type('number.integer').describe(
    'The absolute increment index referencing this specific historical structural material setup.',
  ),
  'rotated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The UTC timestamp tracking precisely when this historical adjustment pass finished processing.',
  ),
  automatic: type('boolean').describe(
    'Flag stating whether an automation run handled this historic mutation or if manual actor keys initiated it.',
  ),
})

export type ListKmsKeyRotationsResponseEntry = typeof ListKmsKeyRotationsResponseEntrySchema.infer

export const ImpactErrorResponseSchema = type({
  title: 'string',
  status: 'number.integer >= 100 & number.integer <= 599',
  detail: 'string',
}).describe('Error response')

export type ImpactErrorResponse = typeof ImpactErrorResponseSchema.infer

export const DbaasEndpointRsyslogInputCreateSchema = type({
  'settings?': type({
    format: EnumRsyslogFormatSchema.describe('Message format'),
    'key?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded client key'),
    'logline?': type('string')
      .and(/^[ -~\t]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
      .describe('Custom syslog message format'),
    server: type('string')
      .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Rsyslog server IP address or hostname'),
    'ca?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded CA certificate'),
    'cert?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded client certificate'),
    tls: type('boolean').describe('Require TLS'),
    port: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
      .describe('Rsyslog server port'),
    'sd?': type('string')
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
      .describe('Structured data block for log message'),
    'max-message-size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
      .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
      .describe('Rsyslog max message size'),
  }),
})

export type DbaasEndpointRsyslogInputCreate = typeof DbaasEndpointRsyslogInputCreateSchema.infer

export const DbaasEndpointOpensearchInputCreateSchema = type({
  'settings?': type({
    'ca?': type('string')
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
      .describe('PEM encoded CA certificate'),
    url: type('string')
      .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
      .describe('OpenSearch connection URL'),
    'index-prefix': type('string')
      .and(/^[a-z0-9][a-z0-9-_.]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('OpenSearch index prefix'),
    'index-days-max?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
      .describe('Maximum number of days of logs to keep'),
    'timeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
      .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
      .describe('OpenSearch request timeout limit'),
  }),
})

export type DbaasEndpointOpensearchInputCreate =
  typeof DbaasEndpointOpensearchInputCreateSchema.infer

export const GetOrganizationUsageResponseSchema = type({
  gpu: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Total GPU count'),
}).describe('GPU usage for an organization')

export type GetOrganizationUsageResponse = typeof GetOrganizationUsageResponseSchema.infer

export const GetKmsKeyResponseSchema = type({
  'description?': type('string').describe(
    "An optional detailed description providing additional context about the key's intended use case.",
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string').describe('The display name of the KMS key.'),
  'multi-zone': type('boolean').describe('True if this is a multi-zone key.'),
  source: "'exoscale-kms'",
  usage: type('string').describe('The cryptographic operation constraints allowed on this key.'),
  'replicas-status?': type(ReplicaStateSchema)
    .array()
    .describe('Detailed synchronization metrics for each regional replica mirror.'),
  status: "'enabled' | 'disabled' | 'pending-deletion'",
  'status-since': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating exactly when the current key status was last transitioned.'),
  id: type('string.uuid').describe(
    'The globally unique identifier (UUID) of the retrieved KMS key.',
  ),
  'replicas?': type('string[]').describe(
    'A list of availability zones where this specific key has active replica mirrors.',
  ),
  material: KeyMaterialSchema,
  'origin-zone': type('string').describe('The creation zone of the KMS key.'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp showing when the KMS key was originally provisioned.'),
})

export type GetKmsKeyResponse = typeof GetKmsKeyResponseSchema.infer

export const CreateKmsKeyResponseSchema = type({
  'description?': type('string').describe(
    "An optional detailed description providing additional context about the key's intended use case.",
  ),
  revision: RevisionStampSchema,
  name: type('string').describe('The display name assigned to the KMS key.'),
  'multi-zone': type('boolean').describe('True if this is a multi-zone key.'),
  source: "'exoscale-kms'",
  usage: type('string').describe('The cryptographic operation constraints allowed on this key.'),
  status: "'enabled' | 'disabled' | 'pending-deletion'",
  'status-since': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating exactly when the current key status was last transitioned.'),
  id: type('string.uuid').describe(
    'The globally unique identifier (UUID) assigned to the newly created KMS key.',
  ),
  'origin-zone': type('string').describe('The creation zone of the KMS key.'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC timestamp showing when the KMS key was originally provisioned.'),
})

export type CreateKmsKeyResponse = typeof CreateKmsKeyResponseSchema.infer

export const DbaasServiceCommonSchema = type({
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  name: DbaasServiceNameSchema.describe('Service name'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
})

export type DbaasServiceCommon = typeof DbaasServiceCommonSchema.infer

export const DbaasServiceValkeySchema = type({
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service last update timestamp (ISO 8601)'),
  'node-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of service nodes in the active plan'),
  'connection-info?': type({
    'uri?': 'string[]',
    'password?': 'string',
    'slave?': 'string[]',
  }).describe('Valkey connection information properties'),
  'node-cpu-count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Number of CPUs for each node'),
  'prometheus-uri': type({
    'host?': 'string',
    'port?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535')),
  }).describe('Prometheus integration URI'),
  'integrations?': type(DbaasIntegrationSchema).array().describe('Service integrations'),
  'zone?': type('string').describe('The zone where the service is running'),
  'node-states?': type(DbaasNodeStateSchema).array().describe('State of individual service nodes'),
  name: DbaasServiceNameSchema.describe('Service name'),
  type: DbaasServiceTypeNameSchema.describe('Service type code'),
  'state?': EnumServiceStateSchema.describe('State of the service'),
  'valkey-settings?': JsonSchemaValkeySchema.describe('Valkey-specific settings'),
  'ip-filter?': type('string[]').describe('Allowed CIDR address blocks for incoming connections'),
  'backups?': type(DbaasServiceBackupSchema).array().describe('List of backups for the service'),
  'termination-protection?': type('boolean').describe(
    'Service is protected against termination and powering off',
  ),
  'notifications?': type(DbaasServiceNotificationSchema).array().describe('Service notifications'),
  'components?': type(
    type({
      component: type('string').describe('Service component name'),
      host: type('string').describe('DNS name for connecting to the service component'),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Port number for connecting to the service component'),
      route: EnumComponentRouteSchema.describe('Network access route'),
      'ssl?': type('boolean').describe(
        'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
      ),
      usage: EnumComponentUsageSchema.describe('DNS usage name'),
    }),
  )
    .array()
    .describe('Service component information objects'),
  'maintenance?': DbaasServiceMaintenanceSchema.describe('Automatic maintenance settings'),
  'disk-size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT disk space for data storage'),
  'node-memory?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('TODO UNIT of memory for each node'),
  'uri?': type('string').describe('URI for connecting to the service (may be absent)'),
  'uri-params?': type({}).describe('service_uri parameterized into key-value pairs'),
  'version?': type('string').describe('Valkey version'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Service creation timestamp (ISO 8601)'),
  plan: type('string').describe('Subscription plan'),
  'users?': type(
    type({
      'type?': 'string',
      'username?': 'string',
      'password?': 'string',
      'access-control?': type({
        'categories?': 'string[]',
        'channels?': 'string[]',
        'commands?': 'string[]',
        'keys?': 'string[]',
      }),
    }),
  )
    .array()
    .describe('List of service users'),
})

export type DbaasServiceValkey = typeof DbaasServiceValkeySchema.infer

export const SnapshotExportSchema = type({
  'id?': type('string.uuid').describe('Snapshot export ID'),
  'presigned-url?': type('string').describe('Snapshot export presigned url'),
  'md5sum?': type('string').describe('Snapshot export md5 checksum'),
}).describe('Snapshot export information. This data is transient.')

export type SnapshotExport = typeof SnapshotExportSchema.infer

export const DbaasPostgresUsersSchema = type({
  'users?': type(
    type({
      username: DbaasUserUsernameSchema.describe('Username'),
      'allow-replication?': 'boolean',
    }),
  ).array(),
})

export type DbaasPostgresUsers = typeof DbaasPostgresUsersSchema.infer

export const DbaasExternalEndpointSchema = type({
  'name?': type('string').describe('External integration endpoint name'),
  'type?': EnumExternalEndpointTypesSchema.describe('External integration endpoint type'),
  'id?': type('string.uuid').describe('External integration endpoint id'),
})

export type DbaasExternalEndpoint = typeof DbaasExternalEndpointSchema.infer

export const DnsDomainRecordSchema = type({
  'updated-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DNS domain record update date'),
  'content?': type('string').describe('DNS domain record content'),
  'name?': type('string').describe('DNS domain record name'),
  'type?': type(
    "'NS' | 'CAA' | 'NAPTR' | 'POOL' | 'A' | 'HINFO' | 'CNAME' | 'SOA' | 'SSHFP' | 'SRV' | 'AAAA' | 'MX' | 'TXT' | 'ALIAS' | 'URL' | 'SPF'",
  ).describe('DNS domain record type'),
  'ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('DNS domain record TTL'),
  'priority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('DNS domain record priority'),
  'id?': type('string.uuid').describe('DNS domain record ID'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('DNS domain record creation date'),
  'system-record?': type('boolean').describe('DNS domain record system status'),
}).describe('DNS domain record')

export type DnsDomainRecord = typeof DnsDomainRecordSchema.infer

export const OrganizationSchema = type({
  'id?': type('string.uuid').describe('Organization ID'),
  'name?': type('string').describe('Organization name'),
  'address?': type('string').describe('Organization address'),
  'postcode?': type('string').describe('Organization postcode'),
  'city?': type('string').describe('Organization city'),
  'country?': type('string').describe('Organization country'),
  'balance?': type('number').describe(
    'Organization balance. DEPRECATED: use the dedicated `live-balance` endpoint',
  ),
  'currency?': type('string').describe('Organization currency'),
}).describe('Organization')

export type Organization = typeof OrganizationSchema.infer

export const EnableKmsKeyRotationResponseSchema = type({ rotation: KeyRotationConfigSchema })

export type EnableKmsKeyRotationResponse = typeof EnableKmsKeyRotationResponseSchema.infer

export const RotateKmsKeyResponseSchema = type({ rotation: KeyRotationConfigSchema })

export type RotateKmsKeyResponse = typeof RotateKmsKeyResponseSchema.infer

export const DbaasServiceComponentsSchema = type({
  component: type('string').describe('Service component name'),
  host: type('string').describe('DNS name for connecting to the service component'),
  'kafka-authentication-method?': EnumKafkaAuthMethodSchema.describe(
    "Kafka authentication method. This is a value specific to the 'kafka' service component",
  ),
  'path?': type('string').describe(
    'Path component of the service URL (useful only if service component is HTTP or HTTPS endpoint)',
  ),
  port: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
    .describe('Port number for connecting to the service component'),
  route: type("'dynamic' | 'private' | 'public' | 'privatelink'").describe('Network access route'),
  'ssl?': type('boolean').describe(
    'Whether the endpoint is encrypted or accepts plaintext.\n                                           By default endpoints are always encrypted and\n                                           this property is only included for service components that may disable encryption.',
  ),
  usage: type("'primary' | 'replica'").describe('DNS usage name'),
}).describe('Service component information objects')

export type DbaasServiceComponents = typeof DbaasServiceComponentsSchema.infer

export const ListKmsKeyRotationsResponseSchema = type({
  rotations: type(ListKmsKeyRotationsResponseEntrySchema)
    .array()
    .describe(
      'A chronologically ordered collection tracking historical rotation lifecycle occurrences for this resource.',
    ),
})

export type ListKmsKeyRotationsResponse = typeof ListKmsKeyRotationsResponseSchema.infer

export const BlockStorageVolumeSchema = type({
  'labels?': LabelsSchema.describe('Resource labels'),
  'instance?': InstanceRefSchema.describe('Volume attached instance, if any'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Volume name'),
  'state?': type(
    "'snapshotting' | 'deleted' | 'creating' | 'detached' | 'deleting' | 'attaching' | 'error' | 'attached' | 'detaching'",
  ).describe('Volume state'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Volume size'),
  'blocksize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Volume block size'),
  'block-storage-snapshots?': type(BlockStorageSnapshotRefSchema)
    .array()
    .describe('Volume snapshots, if any'),
  'id?': type('string.uuid').describe('Volume ID'),
  'encrypted?': type('boolean').describe('Indicates if the block-storage volume is encrypted'),
  'created-at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Volume creation date'),
}).describe('Block storage volume')

export type BlockStorageVolume = typeof BlockStorageVolumeSchema.infer

export const ReEncryptRequestSchema = type({
  source: type({
    key: type('string.uuid').describe(
      'The ID of the source key currently protecting the data payload.',
    ),
    'encryption-context?': type('string | null').describe(
      'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
    ),
    ciphertext: type('string').describe(
      'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
    ),
  }),
  destination: type({
    key: type('string.uuid').describe(
      'The ID of the target key chosen to encapsulate the newly shifted data translation.',
    ),
    'encryption-context?': type('string | null').describe(
      'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
    ),
  }),
})

export type ReEncryptRequest = typeof ReEncryptRequestSchema.infer

export const CreateDeploymentRequestSchema = type({
  'gpu-count': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Number of GPUs (1-8)'),
  'inference-engine-version?': InferenceEngineVersionSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Deployment name'),
  'gpu-type': type('string').describe('GPU type family (e.g., gpua5000, gpu3080ti)'),
  'product-name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Billing identifier for this deployment. Used by the Router for usage counters and Kafka events.',
    ),
  replicas: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe('Number of replicas (>=1)'),
  'inference-engine-parameters?': type('string[]').describe(
    'Optional extra inference engine server CLI args',
  ),
  model: ModelRefSchema,
}).describe('Deploy an AI model onto a set of GPUs')

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const EnumMigrationMethodSchema = type("'dump' | 'replication'")

export type EnumMigrationMethod = typeof EnumMigrationMethodSchema.infer

export const EnumSortOrderSchema = type("'desc' | 'asc'")

export type EnumSortOrder = typeof EnumSortOrderSchema.infer

export const EnumPgVariantSchema = type("'timescale' | 'aiven'")

export type EnumPgVariant = typeof EnumPgVariantSchema.infer

export const SksAuditCreateSchema = type({
  endpoint: SksAuditEndpointSchema.describe('Target Webserver URL'),
  'bearer-token': SksAuditBearerTokenSchema.describe('Bearer token'),
  'initial-backoff?': SksAuditInitialBackoffSchema.describe("Initial backoff (default '10s')"),
}).describe('Kubernetes Audit parameters')

export type SksAuditCreate = typeof SksAuditCreateSchema.infer

export const UpdateAiApiKeyResponseSchema = type({
  'updated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  name: type('string').describe('Human-readable name for the AI API key'),
  scope: type('string').describe(
    "Key scope: 'public' for all deployments, or a specific deployment UUID",
  ),
  id: type('string.uuid').describe('AI API key ID'),
  'org-uuid': type('string.uuid').describe('Organization UUID that owns this key'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
}).describe('Update AI API key response')

export type UpdateAiApiKeyResponse = typeof UpdateAiApiKeyResponseSchema.infer

export const AiApiKeySchema = type({
  'updated-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  name: type('string').describe('Human-readable name for the AI API key'),
  scope: type('string').describe(
    "Key scope: 'public' for all deployments, or a specific deployment UUID",
  ),
  id: type('string.uuid').describe('AI API key ID'),
  'org-uuid': type('string.uuid').describe('Organization UUID that owns this key'),
  'created-at': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
}).describe('AI API key metadata')

export type AiApiKey = typeof AiApiKeySchema.infer

export const DbaasUserThanosSecretsSchema = type({
  'username?': type('string').describe('Thanos username'),
  'password?': type('string').describe('Thanos password'),
}).describe('Thanos User secrets')

export type DbaasUserThanosSecrets = typeof DbaasUserThanosSecretsSchema.infer

export const ListKmsKeysResponseSchema = type({
  'kms-keys': type(ListKmsKeysResponseEntrySchema)
    .array()
    .describe(
      'An array containing metadata entries for all available keys for your organization in the requested zone.',
    ),
})

export type ListKmsKeysResponse = typeof ListKmsKeysResponseSchema.infer

export const DbaasEndpointPrometheusSchema = type({
  'basic-auth-username?': type('string')
    .and(/^[a-z0-9\-@_]{5,32}$/)
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Prometheus basic authentication username'),
})

export type DbaasEndpointPrometheus = typeof DbaasEndpointPrometheusSchema.infer

export const getLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', 'service-id': 'string.uuid' })['~standard'] },
  response: { '~standard': LoadBalancerServiceSchema['~standard'] },
})

export const putLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', 'service-id': 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service description'),
      'protocol?': type("'tcp' | 'udp'").describe('Network traffic protocol'),
      'strategy?': type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
        'Load balancing strategy',
      ),
      'port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe("Port exposed on the Load Balancer's public IP"),
      'target-port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe(
          'Port on which the network traffic will be forwarded to on the receiving instance',
        ),
      'healthcheck?': LoadBalancerServiceHealthcheckSchema.describe('Healthcheck configuration'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', 'service-id': 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getLoadBalancerHandler = defineHandler({
  response: {
    '~standard': type({ 'load-balancers?': type(LoadBalancerSchema).array() })['~standard'],
  },
})

export const postLoadBalancerHandler = defineHandler({
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer description'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer name'),
      'labels?': LabelsSchema.describe('Load balancer labels'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteLoadBalancerIdFieldHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', field: "'description' | 'labels'" })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteLoadBalancerIdServiceServiceIdFieldHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', 'service-id': 'string.uuid', field: "'description'" })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postLoadBalancerIdServiceHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer Service description'),
      'instance-pool': InstancePoolSchema.describe('Instance Pool to forward traffic to'),
      protocol: type("'tcp' | 'udp'").describe('Network traffic protocol'),
      strategy: type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
        'Load balancing strategy',
      ),
      port: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe("Port exposed on the Load Balancer's public IP"),
      'target-port': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe(
          'Port on which the network traffic will be forwarded to on the receiving instance',
        ),
      healthcheck: LoadBalancerServiceHealthcheckSchema.describe('Healthcheck configuration'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getLoadBalancerIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': LoadBalancerSchema['~standard'] },
})

export const putLoadBalancerIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Load Balancer description'),
      'labels?': LabelsSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteLoadBalancerIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasEndpointOpensearchOutputSchema['~standard'] },
})

export const putDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  json: { '~standard': DbaasEndpointOpensearchInputUpdateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasExternalEndpointOpensearchNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DbaasEndpointOpensearchInputCreateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasOpensearchAclConfigSchema['~standard'] },
})

export const putDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: { '~standard': DbaasOpensearchAclConfigSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasOpensearchServiceNameUserUsernameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasOpensearchServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({ username: DbaasUserUsernameSchema.describe('Username') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasOpensearchServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({ 'password?': DbaasUserPasswordSchema.describe('New password') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasOpensearchNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasOpensearchServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserOpensearchSecretsSchema['~standard'] },
})

export const getDbaasOpensearchNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServiceOpensearchSchema['~standard'] },
})

export const putDbaasOpensearchNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'max-index-count?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Maximum number of indexes to keep before deleting the oldest one'),
      'keep-index-refresh-interval?': type('boolean').describe(
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'index-patterns?': type(
        type({
          'max-index-count?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe('Maximum number of indexes to keep'),
          'sorting-algorithm?': type("'alphabetical' | 'creation_date'").describe(
            'Deletion sorting algorithm',
          ),
          'pattern?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('fnmatch pattern'),
        }),
      )
        .array()
        .describe(
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        ),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'index-template?': type({
        'mapping-nested-objects-limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000')),
        )
          .or('null')
          .describe(
            'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          ),
        'number-of-replicas?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 29n || ctx.mustBe('at most 29')),
        )
          .or('null')
          .describe('The number of replicas each primary shard has.'),
        'number-of-shards?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe('The number of primary shards that an index should have.'),
      }).describe('Template settings for all new indexes'),
      'opensearch-settings?': JsonSchemaOpensearchSchema.describe('OpenSearch-specific settings'),
      'version?': type('string').describe('Version'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'opensearch-dashboards?': type({
        'opensearch-request-timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 5000n || ctx.mustBe('at least 5000'))
          .narrow((data, ctx) => data <= 120000n || ctx.mustBe('at most 120000'))
          .describe(
            'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          ),
        'enabled?': type('boolean').describe(
          'Enable or disable OpenSearch Dashboards (default: true)',
        ),
        'max-old-space-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 64n || ctx.mustBe('at least 64'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
          ),
      }).describe('OpenSearch Dashboards settings'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasOpensearchNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'max-index-count?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Maximum number of indexes to keep before deleting the oldest one'),
      'keep-index-refresh-interval?': type('boolean').describe(
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
      'index-patterns?': type(
        type({
          'max-index-count?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          )
            .or('null')
            .describe('Maximum number of indexes to keep'),
          'sorting-algorithm?': type("'alphabetical' | 'creation_date'").describe(
            'Deletion sorting algorithm',
          ),
          'pattern?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('fnmatch pattern'),
        }),
      )
        .array()
        .describe(
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        ),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'index-template?': type({
        'mapping-nested-objects-limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000')),
        )
          .or('null')
          .describe(
            'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          ),
        'number-of-replicas?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 29n || ctx.mustBe('at most 29')),
        )
          .or('null')
          .describe('The number of replicas each primary shard has.'),
        'number-of-shards?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe('The number of primary shards that an index should have.'),
      }).describe('Template settings for all new indexes'),
      'opensearch-settings?': JsonSchemaOpensearchSchema.describe('OpenSearch-specific settings'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('OpenSearch major version'),
      'recovery-backup-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name of a backup to recover from for services that support backup names'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'opensearch-dashboards?': type({
        'opensearch-request-timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 5000n || ctx.mustBe('at least 5000'))
          .narrow((data, ctx) => data <= 120000n || ctx.mustBe('at most 120000'))
          .describe(
            'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          ),
        'enabled?': type('boolean').describe(
          'Enable or disable OpenSearch Dashboards (default: true)',
        ),
        'max-old-space-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 64n || ctx.mustBe('at least 64'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
          ),
      }).describe('OpenSearch Dashboards settings'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasOpensearchNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstancePoolIdScaleHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Number of managed Instances'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getInstancePoolHandler = defineHandler({
  response: {
    '~standard': type({ 'instance-pools?': type(InstancePoolSchema).array() })['~standard'],
  },
})

export const postInstancePoolHandler = defineHandler({
  json: {
    '~standard': type({
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable application consistent snapshots',
      ),
      'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Pool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool description'),
      'public-ip-assignment?': type("'inet4' | 'dual' | 'none'").describe(
        "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
      ),
      'labels?': LabelsSchema.describe('Instance Pool Labels'),
      'security-groups?': type(SecurityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Pool Security Groups'),
      'elastic-ips?': type(ElasticIpRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instances Elastic IPs'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool name'),
      'instance-type': InstanceTypeRefSchema.describe('Instances type'),
      'min-available?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Minimum number of running Instances'),
      'private-networks?': type(PrivateNetworkRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Pool Private Networks'),
      template: TemplateRefSchema.describe('Instances template'),
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Number of Instances'),
      'ssh-key?': SshKeyRefSchema.describe('Instances SSH key'),
      'instance-prefix?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Prefix to apply to Instances names (default: pool)'),
      'user-data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe('Instances Cloud-init user-data'),
      'deploy-target?': DeployTargetRefSchema.describe('Deploy Target to deploy Instances on'),
      'ipv6-enabled?': type('boolean').describe(
        'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
      ),
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instances disk size in GiB'),
      'ssh-keys?': type(SshKeyRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instances SSH Keys'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getInstancePoolIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InstancePoolSchema['~standard'] },
})

export const putInstancePoolIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable application consistent snapshots',
      ),
      'anti-affinity-groups?': type(
        type(AntiAffinityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instance Pool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool description'),
      'public-ip-assignment?': type("'inet4' | 'dual'").describe(
        'Determines public IP assignment of the Instances.',
      ),
      'labels?': LabelsSchema.describe('Instance Pool Labels'),
      'security-groups?': type(
        type(SecurityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instance Pool Security Groups'),
      'elastic-ips?': type(type(ElasticIpRefSchema).array())
        .or('null')
        .describe('Instances Elastic IPs'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance Pool name'),
      'instance-type?': InstanceTypeRefSchema.describe('Instances type'),
      'min-available?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Minimum number of running Instances'),
      'private-networks?': type(
        type(PrivateNetworkRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instance Pool Private Networks'),
      'template?': TemplateRefSchema.describe('Instances template'),
      'ssh-key?': type(SshKeyRefSchema).or('null').describe('Instances SSH key'),
      'instance-prefix?': type('string | null').describe(
        'Prefix to apply to Instances names (default: pool)',
      ),
      'user-data?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instances Cloud-init user-data'),
      'deploy-target?': type(DeployTargetRefSchema)
        .or('null')
        .describe('Instance Pool Deploy Target'),
      'ipv6-enabled?': type('boolean').describe(
        'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
      ),
      'disk-size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instances disk size in GiB'),
      'ssh-keys?': type(
        type(SshKeyRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('Instances SSH keys'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteInstancePoolIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteInstancePoolIdFieldHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string.uuid',
      field:
        "'anti-affinity-groups' | 'description' | 'labels' | 'security-groups' | 'elastic-ips' | 'private-networks' | 'ssh-key' | 'user-data' | 'deploy-target' | 'ipv6-enabled'",
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstancePoolIdEvictHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': type({ 'instances?': 'string.uuid[]' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postInstanceIdCreateSnapshotHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getInstanceIdPasswordHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InstancePasswordSchema['~standard'] },
})

export const putInstanceIdResizeDiskHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instance disk size in GiB'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdResetPasswordHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdStartHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'rescue-profile?': type("'netboot-efi' | 'netboot'").describe(
        'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postInstanceIdEnableTpmHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdScaleHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ 'instance-type': InstanceTypeRefSchema.describe('Instance Type') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdStopHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdAddProtectionHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteInstanceIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', field: "'labels'" })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdRemoveProtectionHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdResetHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'template?': TemplateRefSchema.describe('Template to recreate Instance from'),
      'disk-size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instance disk size in GiB'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getInstanceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InstanceSchema['~standard'] },
})

export const putInstanceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance name'),
      'user-data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe('Instance Cloud-init user-data (base64 encoded)'),
      'public-ip-assignment?': PublicIpAssignmentSchema.describe(
        'Assign public IP to the Instance',
      ),
      'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable/Disable Application Consistent Snapshot for Instance',
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteInstanceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putInstanceIdRebootHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getInstanceHandler = defineHandler({
  query: {
    '~standard': type({
      'manager-id?': 'string.uuid',
      'manager-type?': "'instance-pool'",
      'ip-address?': 'string',
      'labels?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'instances?': type(
        type({
          'public-ip-assignment?': PublicIpAssignmentSchema.describe(
            'Instance public IP assignment',
          ),
          'labels?': LabelsSchema.describe('Resource labels'),
          'security-groups?': type(SecurityGroupSchema)
            .array()
            .describe('Instance Security Groups'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Instance name'),
          'instance-type?': InstanceTypeSchema.describe('Instance Type'),
          'private-networks?': type(
            type({
              'id?': type('string.uuid').describe('Private Network ID'),
              'mac-address?': type('string').describe('Private Network MAC address'),
            }).describe('Private Network'),
          )
            .array()
            .describe('Instance Private Networks'),
          'template?': TemplateSchema.describe('Instance Template'),
          'state?': InstanceStateSchema.describe('Instance state'),
          'ssh-key?': SshKeySchema.describe('Instance SSH Key'),
          'mac-address?': type('string').describe('Instance MAC address'),
          'manager?': ManagerSchema.describe('Instance manager'),
          'ipv6-address?': type('string').describe('Instance IPv6 address'),
          'id?': type('string.uuid').describe('Instance ID'),
          'ssh-keys?': type(SshKeySchema).array().describe('Instance SSH Keys'),
          'created-at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Instance creation date'),
          'public-ip?': type('string.ip.v4').describe('Instance public IPv4 address'),
        }).describe('Instance'),
      ).array(),
    })['~standard'],
  },
})

export const postInstanceHandler = defineHandler({
  json: {
    '~standard': type({
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable application-consistent snapshot for the instance',
      ),
      'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Anti-affinity Groups'),
      'public-ip-assignment?': PublicIpAssignmentSchema.describe(
        'Assign public IP to the Instance',
      ),
      'labels?': LabelsSchema.describe('Resource labels'),
      'auto-start?': type('boolean').describe('Start Instance on creation (default: true)'),
      'security-groups?': type(SecurityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Security Groups'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance name'),
      'instance-type': InstanceTypeRefSchema.describe('Instance Type'),
      template: TemplateRefSchema.describe('Instance Template'),
      'secureboot-enabled?': type('boolean').describe('Enable secure boot'),
      'ssh-key?': SshKeyRefSchema.describe('Instance SSH Key'),
      'user-data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe('Instance Cloud-init user-data (base64 encoded)'),
      'tpm-enabled?': type('boolean').describe('Enable Trusted Platform Module (TPM)'),
      'deploy-target?': DeployTargetRefSchema.describe('Instance Deploy Target'),
      'ipv6-enabled?': type('boolean').describe(
        'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
      ),
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instance disk size in GiB'),
      'ssh-keys?': type(SshKeyRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance SSH Keys'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postInstanceInstanceIdRevertSnapshotHandler = defineHandler({
  param: { '~standard': type({ 'instance-id': 'string.uuid' })['~standard'] },
  json: { '~standard': type({ id: type('string.uuid').describe('Snapshot ID') })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasValkeyNameMigrationStopHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasValkeyServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({ 'password?': DbaasUserPasswordSchema.describe('New password') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({ 'access-control?': DbaasValkeyUserAccessControlSchema })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasValkeyNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServiceValkeySchema['~standard'] },
})

export const putDbaasValkeyNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Valkey major version'),
      'valkey-settings?': JsonSchemaValkeySchema.describe('Valkey.conf settings'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasValkeyNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'valkey-settings?': JsonSchemaValkeySchema.describe('Valkey.conf settings'),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Valkey major version'),
      'recovery-backup-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name of a backup to recover from for services that support backup names'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasValkeyNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasValkeyNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasValkeyServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserValkeySecretsSchema['~standard'] },
})

export const getDbaasValkeyServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasValkeyUsersSchema['~standard'] },
})

export const postDbaasValkeyServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      username: DbaasUserUsernameSchema.describe('Username'),
      'access-control?': DbaasValkeyUserAccessControlSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getReverseDnsElasticIpIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ReverseDnsRecordSchema['~standard'] },
})

export const postReverseDnsElasticIpIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'domain-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteReverseDnsElasticIpIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getReverseDnsInstanceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ReverseDnsRecordSchema['~standard'] },
})

export const postReverseDnsInstanceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'domain-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteReverseDnsInstanceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAntiAffinityGroupHandler = defineHandler({
  response: {
    '~standard': type({ 'anti-affinity-groups?': type(AntiAffinityGroupSchema).array() })[
      '~standard'
    ],
  },
})

export const postAntiAffinityGroupHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Anti-affinity Group name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Anti-affinity Group description'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAntiAffinityGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': AntiAffinityGroupSchema['~standard'] },
})

export const deleteAntiAffinityGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getUsageReportHandler = defineHandler({
  query: { '~standard': type({ 'period?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usage?': type(
        type({
          'from?': type('string').describe('Period Start Date'),
          'to?': type('string').describe('Period End Date'),
          'product?': type('string').describe('Product'),
          'variable?': type('string').describe('Variable'),
          'description?': type('string').describe('Description'),
          'quantity?': type('string').describe('Quantity'),
          'unit?': type('string').describe('Unit'),
        }).describe('Usage'),
      ).array(),
    })['~standard'],
  },
})

export const getEventHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const deleteSecurityGroupIdRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', 'rule-id': 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSecurityGroupHandler = defineHandler({
  query: { '~standard': type({ 'visibility?': "'private' | 'public'" })['~standard'] },
  response: {
    '~standard': type({ 'security-groups?': type(SecurityGroupSchema).array() })['~standard'],
  },
})

export const postSecurityGroupHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Security Group name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Security Group description'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSecurityGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SecurityGroupSchema['~standard'] },
})

export const deleteSecurityGroupIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSecurityGroupIdAttachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ instance: InstanceSchema.describe('Compute instance') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postSecurityGroupIdRulesHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'flow-direction': type("'ingress' | 'egress'").describe('Network flow direction to match'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Security Group rule description'),
      'network?': type('string').describe('CIDR-formatted network allowed'),
      'security-group?': SecurityGroupResourceSchema.describe('Security Group allowed'),
      protocol: type("'tcp' | 'esp' | 'icmp' | 'udp' | 'gre' | 'ah' | 'ipip' | 'icmpv6'").describe(
        'Network protocol',
      ),
      'icmp?': type({
        'code?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
        ).or('null'),
        'type?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
            .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
        ).or('null'),
      }).describe('ICMP details (default: -1 (ANY))'),
      'start-port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('Start port of the range'),
      'end-port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
        .describe('End port of the range'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSecurityGroupIdRemoveSourceHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ cidr: type('string').describe('CIDR-formatted network to remove') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSecurityGroupIdDetachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ instance: InstanceSchema.describe('Compute instance') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSecurityGroupIdAddSourceHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ cidr: type('string').describe('CIDR-formatted network to add') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasGrafanaNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasGrafanaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserGrafanaSecretsSchema['~standard'] },
})

export const putDbaasGrafanaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({ 'password?': DbaasUserPasswordSchema.describe('New password') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasGrafanaNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServiceGrafanaSchema['~standard'] },
})

export const putDbaasGrafanaNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'grafana-settings?': JsonSchemaGrafanaSchema.describe('Grafana specific settings'),
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasGrafanaNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
      'grafana-settings?': JsonSchemaGrafanaSchema.describe('Grafana specific settings'),
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasGrafanaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postKmsKeyIdDisableKeyRotationHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DisableKmsKeyRotationResponseSchema['~standard'] },
})

export const getKmsKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': GetKmsKeyResponseSchema['~standard'] },
})

export const postKmsKeyIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const getKmsKeyIdListKeyRotationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ListKmsKeyRotationsResponseSchema['~standard'] },
})

export const postKmsKeyIdEnableKeyRotationHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': EnableKmsKeyRotationRequestSchema['~standard'] },
  response: { '~standard': EnableKmsKeyRotationResponseSchema['~standard'] },
})

export const postKmsKeyIdRotateHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': RotateKmsKeyResponseSchema['~standard'] },
})

export const postKmsKeyIdDecryptHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': DecryptRequestSchema['~standard'] },
  response: { '~standard': DecryptResponseSchema['~standard'] },
})

export const postKmsKeyIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postKmsKeyIdEncryptHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': EncryptRequestSchema['~standard'] },
  response: { '~standard': EncryptResponseSchema['~standard'] },
})

export const getKmsKeyHandler = defineHandler({
  response: { '~standard': ListKmsKeysResponseSchema['~standard'] },
})

export const postKmsKeyHandler = defineHandler({
  json: { '~standard': CreateKmsKeyRequestSchema['~standard'] },
  response: { '~standard': CreateKmsKeyResponseSchema['~standard'] },
})

export const postKmsKeyIdScheduleDeletionHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ScheduleKmsKeyDeletionRequestSchema['~standard'] },
  response: { '~standard': ScheduleKmsKeyDeletionResponseSchema['~standard'] },
})

export const postKmsKeyIdReEncryptHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ReEncryptRequestSchema['~standard'] },
  response: { '~standard': ReEncryptResponseSchema['~standard'] },
})

export const postKmsKeyIdReplicateHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ReplicateKmsKeyRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postKmsKeyIdCancelDeletionHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postKmsKeyIdGenerateDataKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': GenerateDataKeyRequestSchema['~standard'] },
  response: { '~standard': GenerateDataKeyResponseSchema['~standard'] },
})

export const postDbaasPostgresServiceUpgradeCheckHandler = defineHandler({
  param: { '~standard': type({ service: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'target-version': DbaasPgTargetVersionsSchema.describe('Target version for upgrade'),
    })['~standard'],
  },
  response: { '~standard': DbaasTaskSchema['~standard'] },
})

export const postDbaasPostgresServiceNameConnectionPoolHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      name: DbaasPgPoolNameSchema.describe('Connection pool name'),
      'database-name': DbaasDatabaseNameSchema.describe('Service database name'),
      'mode?': EnumPgPoolModeSchema.describe('PGBouncer pool mode'),
      'size?': DbaasPgPoolSizeSchema.describe(
        "Size of PGBouncer's PostgreSQL side connection pool",
      ),
      'username?': DbaasPgPoolUsernameSchema.describe('Pool username'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasPostgresServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasPgDatabaseNameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasPostgresNameMigrationStopHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasPostgresServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      username: DbaasUserUsernameSchema.describe('Username'),
      'allow-replication?': 'boolean',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasPostgresServiceNameDatabaseHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'database-name': DbaasDatabaseNameSchema.describe('Service database name'),
      'lc-collate?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Default string sort order (LC_COLLATE) for PostgreSQL database'),
      'lc-ctype?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Default character classification (LC_CTYPE) for PostgreSQL database'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasPostgresServiceNameUserUsernameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasPostgresServiceNameUserUsernameAllowReplicationHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: { '~standard': type({ 'allow-replication?': 'boolean' })['~standard'] },
  response: { '~standard': DbaasPostgresUsersSchema['~standard'] },
})

export const putDbaasPostgresNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({
      'database-name?': DbaasDatabaseNameSchema.describe('Service database name'),
      'mode?': EnumPgPoolModeSchema.describe('PGBouncer pool mode'),
      'size?': DbaasPgPoolSizeSchema.describe(
        "Size of PGBouncer's PostgreSQL side connection pool",
      ),
      'username?': DbaasPgPoolUsernameSchema.describe('Pool username'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      'connection-pool-name': DbaasPgPoolNameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasPostgresServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserPostgresSecretsSchema['~standard'] },
})

export const getDbaasPostgresNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServicePgSchema['~standard'] },
})

export const putDbaasPostgresNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'pgbouncer-settings?': JsonSchemaPgbouncerSchema.describe(
        'PGBouncer connection pooling settings',
      ),
      'backup-schedule?': type({
        'backup-hour?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
        )
          .or('null')
          .describe(
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
        'backup-minute?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
        )
          .or('null')
          .describe(
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
      }),
      'variant?': EnumPgVariantSchema.describe(
        'Variant of the PostgreSQL service, may affect the features that are exposed by default',
      ),
      'timescaledb-settings?': JsonSchemaTimescaledbSchema.describe(
        'TimescaleDB extension configuration values',
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'pgaudit-settings?': JsonSchemaPgauditSchema.describe('PGAudit settings'),
      'synchronous-replication?': EnumPgSynchronousReplicationSchema.describe(
        'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
      ),
      'pglookout-settings?': JsonSchemaPglookoutSchema.describe('PGLookout settings'),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'version?': type('string').describe('Version'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'work-mem?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
        .describe(
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        ),
      'shared-buffers-percentage?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
        .describe(
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        ),
      'pg-settings?': JsonSchemaPgSchema.describe('PostgreSQL-specific settings'),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasPostgresNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'pgbouncer-settings?': JsonSchemaPgbouncerSchema.describe(
        'PGBouncer connection pooling settings',
      ),
      'backup-schedule?': type({
        'backup-hour?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
        )
          .or('null')
          .describe(
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
        'backup-minute?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
        )
          .or('null')
          .describe(
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
      }),
      'variant?': EnumPgVariantSchema.describe(
        'Variant of the PostgreSQL service, may affect the features that are exposed by default',
      ),
      'integrations?': type(
        type({
          type: type("'read_replica'").describe('Integration type'),
          'source-service?': DbaasServiceNameSchema.describe('A source service'),
          'dest-service?': DbaasServiceNameSchema.describe('A destination service'),
          'settings?': type({}).describe('Integration settings'),
        }),
      )
        .array()
        .describe('Service integrations to be enabled when creating the service.'),
      'timescaledb-settings?': JsonSchemaTimescaledbSchema.describe(
        'TimescaleDB extension configuration values',
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'pgaudit-settings?': JsonSchemaPgauditSchema.describe('PGAudit settings'),
      'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
      'synchronous-replication?': EnumPgSynchronousReplicationSchema.describe(
        'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
      ),
      'recovery-backup-time?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ISO time of a backup to recover from for services that support arbitrary times'),
      'pglookout-settings?': JsonSchemaPglookoutSchema.describe('PGLookout settings'),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'admin-username?': type('string')
        .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Custom username for admin user. This must be set only when a new service is being created.',
        ),
      'version?': DbaasPgTargetVersionsSchema.describe('PostgreSQL major version'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'work-mem?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
        .describe(
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
        ),
      'shared-buffers-percentage?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
        .describe(
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
        ),
      'pg-settings?': JsonSchemaPgSchema.describe('PostgreSQL-specific settings'),
      'admin-password?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
        ),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasPostgresNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasPostgresServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({ 'password?': DbaasUserPasswordSchema.describe('New password') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasMysqlServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({
      'password?': DbaasMysqlUserPasswordSchema.describe('New password'),
      'authentication?': EnumMysqlAuthenticationPluginSchema.describe('Authentication method'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasMysqlNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServiceMysqlSchema['~standard'] },
})

export const putDbaasMysqlNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'backup-schedule?': type({
        'backup-hour?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
        )
          .or('null')
          .describe(
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
        'backup-minute?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
        )
          .or('null')
          .describe(
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
      }),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'mysql-settings?': JsonSchemaMysqlSchema.describe('MySQL-specific settings'),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'version?': type('string').describe('MySQL version'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
      'binlog-retention-period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 600n || ctx.mustBe('at least 600'))
        .narrow((data, ctx) => data <= 86400n || ctx.mustBe('at most 86400'))
        .describe(
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
        ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasMysqlNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'backup-schedule?': type({
        'backup-hour?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
        )
          .or('null')
          .describe(
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
        'backup-minute?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
        )
          .or('null')
          .describe(
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          ),
      }),
      'integrations?': type(
        type({
          type: type("'read_replica'").describe('Integration type'),
          'source-service?': DbaasServiceNameSchema.describe('A source service'),
          'dest-service?': DbaasServiceNameSchema.describe('A destination service'),
          'settings?': type({}).describe('Integration settings'),
        }),
      )
        .array()
        .describe('Service integrations to be enabled when creating the service.'),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
      'recovery-backup-time?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ISO time of a backup to recover from for services that support arbitrary times'),
      'mysql-settings?': JsonSchemaMysqlSchema.describe('MySQL-specific settings'),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'admin-username?': type('string')
        .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Custom username for admin user. This must be set only when a new service is being created.',
        ),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('MySQL major version'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'admin-password?': DbaasMysqlUserPasswordSchema.describe(
        'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
      ),
      'migration?': type({
        host: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or IP address of the server where to migrate data from'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Port number of the server where to migrate data from'),
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Password for authentication with the server where to migrate data from'),
        'ssl?': type('boolean').describe(
          'The server where to migrate data from is secured with SSL',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('User name for authentication with the server where to migrate data from'),
        'dbname?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('Database name for bootstrapping the initial connection'),
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
      }).describe('Migrate data from existing server'),
      'binlog-retention-period?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 600n || ctx.mustBe('at least 600'))
        .narrow((data, ctx) => data <= 86400n || ctx.mustBe('at most 86400'))
        .describe(
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
        ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasMysqlNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasMysqlServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      username: DbaasUserUsernameSchema.describe('Username'),
      'authentication?': EnumMysqlAuthenticationPluginSchema.describe('Authentication option'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasMysqlServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      'database-name': DbaasMysqlDatabaseNameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasMysqlNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasMysqlServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserMysqlSecretsSchema['~standard'] },
})

export const putDbaasMysqlNameEnableWritesHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasMysqlNameMigrationStopHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasMysqlServiceNameUserUsernameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasMysqlServiceNameDatabaseHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'database-name': DbaasDatabaseNameSchema.describe('Service database name'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAiHelpInferenceEngineParametersHandler = defineHandler({
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  response: { '~standard': GetInferenceEngineHelpResponseSchema['~standard'] },
})

export const getAiModelHandler = defineHandler({
  response: { '~standard': ListModelsResponseSchema['~standard'] },
})

export const postAiModelHandler = defineHandler({
  json: { '~standard': CreateModelRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postAiDeploymentIdScaleHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': ScaleDeploymentRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAiDeploymentHandler = defineHandler({
  query: { '~standard': type({ 'visibility?': 'string' })['~standard'] },
  response: { '~standard': ListDeploymentsResponseSchema['~standard'] },
})

export const postAiDeploymentHandler = defineHandler({
  json: { '~standard': CreateDeploymentRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAiApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': GetAiApiKeyResponseSchema['~standard'] },
})

export const deleteAiApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchAiApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateAiApiKeyRequestSchema['~standard'] },
  response: { '~standard': UpdateAiApiKeyResponseSchema['~standard'] },
})

export const postAiApiKeyIdRotateHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': RotateAiApiKeyResponseSchema['~standard'] },
})

export const getAiDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': GetDeploymentResponseSchema['~standard'] },
})

export const deleteAiDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchAiDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateDeploymentRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAiInstanceTypeHandler = defineHandler({
  response: { '~standard': ListAiInstanceTypesResponseSchema['~standard'] },
})

export const getAiModelIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': GetModelResponseSchema['~standard'] },
})

export const deleteAiModelIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getAiApiKeyIdRevealHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': RevealAiApiKeyResponseSchema['~standard'] },
})

export const getAiApiKeyHandler = defineHandler({
  response: { '~standard': ListAiApiKeysResponseSchema['~standard'] },
})

export const postAiApiKeyHandler = defineHandler({
  json: { '~standard': CreateAiApiKeyRequestSchema['~standard'] },
  response: { '~standard': CreateAiApiKeyResponseSchema['~standard'] },
})

export const getAiQuotaHandler = defineHandler({
  response: { '~standard': OrgConsumptionQuotaResponseSchema['~standard'] },
})

export const getAiDeploymentIdApiKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': RevealDeploymentApiKeyResponseSchema['~standard'] },
})

export const getAiDeploymentIdLogsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tail?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GetDeploymentLogsResponseSchema['~standard'] },
})

export const putPrivateNetworkIdAttachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'ip?': type('string.ip.v4').describe(
        'Static IP address lease for the corresponding network interface',
      ),
      instance: type({ 'id?': type('string.uuid').describe('Instance ID') }).describe(
        'Compute instance',
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putPrivateNetworkIdUpdateIpHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'ip?': type('string.ip.v4').describe(
        'Static IP address lease for the corresponding network interface',
      ),
      'instance?': type({ id: type('string.uuid').describe('Instance ID') }),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getPrivateNetworkHandler = defineHandler({
  response: {
    '~standard': type({ 'private-networks?': type(PrivateNetworkSchema).array() })['~standard'],
  },
})

export const postPrivateNetworkHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network description'),
      'netmask?': type('string.ip.v4').describe('Private Network netmask'),
      'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
      'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
      'labels?': LabelsSchema.describe('Resource labels'),
      'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putPrivateNetworkIdDetachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ instance: InstanceSchema.describe('Compute instance') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getPrivateNetworkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': PrivateNetworkSchema['~standard'] },
})

export const putPrivateNetworkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Private Network description'),
      'netmask?': type('string.ip.v4').describe('Private Network netmask'),
      'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
      'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
      'labels?': LabelsSchema.describe('Resource labels'),
      'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deletePrivateNetworkIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deletePrivateNetworkIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', field: "'labels'" })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postIamRoleIdAssumeHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      ttl: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe(
          'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'key?': 'string',
      'name?': 'string',
      'org-id?': 'string',
      'role-id?': 'string',
      'secret?': 'string',
      'expires-at?': 'string',
    })['~standard'],
  },
})

export const getIamRoleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': IamRoleSchema['~standard'] },
})

export const putIamRoleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('IAM Role description'),
      'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('IAM Role permissions'),
      'labels?': LabelsSchema.describe('IAM Role labels'),
      'max-session-ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
      'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteIamRoleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putIamRoleIdPolicyHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': IamPolicySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getIamRoleHandler = defineHandler({
  response: { '~standard': type({ 'iam-roles?': type(IamRoleSchema).array() })['~standard'] },
})

export const postIamRoleHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
        .describe('IAM Role name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('IAM Role description'),
      'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('IAM Role permissions'),
      'editable?': type('boolean').describe(
        'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
      ),
      'labels?': LabelsSchema.describe('IAM Role labels'),
      'policy?': IamPolicySchema.describe('IAM Role policy'),
      'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
      'max-session-ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putVpcVpcIdSubnetSubnetIdAttachHandler = defineHandler({
  param: {
    '~standard': type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      instance: InstanceRefSchema.describe('Compute instance'),
      'ipv4?': type('string.ip.v4').describe('Instance IPv4'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getVpcVpcIdRouteHandler = defineHandler({
  param: { '~standard': type({ 'vpc-id': 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'routes?': type(ListRouteEntrySchema).array() })['~standard'] },
})

export const getVpcHandler = defineHandler({
  response: { '~standard': type({ 'vpcs?': type(ListVpcEntrySchema).array() })['~standard'] },
})

export const postVpcHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('VPC name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('VPC description'),
      'labels?': LabelsSchema.describe('Resource labels'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: {
    '~standard': type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })['~standard'],
  },
  response: { '~standard': type({ 'routes?': type(ListRouteEntrySchema).array() })['~standard'] },
})

export const postVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: {
    '~standard': type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Route description'),
      destination: type('string').describe('Route destination CIDR'),
      target: type('string').describe('Route target'),
    })['~standard'],
  },
  response: { '~standard': RouteSchema['~standard'] },
})

export const getVpcVpcIdSubnetHandler = defineHandler({
  param: { '~standard': type({ 'vpc-id': 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'subnets?': type(ListSubnetEntrySchema).array() })['~standard'] },
})

export const postVpcVpcIdSubnetHandler = defineHandler({
  param: { '~standard': type({ 'vpc-id': 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Subnet name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Subnet description'),
      'labels?': LabelsSchema.describe('Resource labels'),
      addressfamily: type("'inet4'").describe('Subnet address family'),
      'address-space': type("'private'").describe('Subnet address space'),
      'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteVpcVpcIdSubnetSubnetIdRouteIdHandler = defineHandler({
  param: {
    '~standard': type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid', id: 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getVpcVpcIdSubnetIdHandler = defineHandler({
  param: { '~standard': type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })['~standard'] },
  response: { '~standard': SubnetSchema['~standard'] },
})

export const putVpcVpcIdSubnetIdHandler = defineHandler({
  param: { '~standard': type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe('Subnet name'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      )
        .or('null')
        .describe('Subnet description'),
      'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      'ipv4-block?': type('string | null').describe('Subnet CIDR'),
    })['~standard'],
  },
  response: { '~standard': SubnetSchema['~standard'] },
})

export const deleteVpcVpcIdSubnetIdHandler = defineHandler({
  param: { '~standard': type({ 'vpc-id': 'string.uuid', id: 'string.uuid' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const putVpcVpcIdSubnetSubnetIdDetachHandler = defineHandler({
  param: {
    '~standard': type({ 'vpc-id': 'string.uuid', 'subnet-id': 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({ instance: InstanceRefSchema.describe('Compute instance') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getVpcIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': VpcSchema['~standard'] },
})

export const putVpcIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe('VPC name'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      )
        .or('null')
        .describe('VPC description'),
      'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
    })['~standard'],
  },
  response: { '~standard': VpcSchema['~standard'] },
})

export const deleteVpcIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const putDbaasThanosNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasThanosServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserThanosSecretsSchema['~standard'] },
})

export const getDbaasThanosNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServiceThanosSchema['~standard'] },
})

export const putDbaasThanosNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
      'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasThanosNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'ip-filter?': type('string[]').describe(
        'Allowed CIDR address blocks for incoming connections',
      ),
      'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasThanosNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasEndpointElasticsearchOutputSchema['~standard'] },
})

export const putDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  json: { '~standard': DbaasEndpointElasticsearchInputUpdateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasExternalEndpointElasticsearchNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DbaasEndpointElasticsearchInputCreateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasServiceTypeHandler = defineHandler({
  response: {
    '~standard': type({ 'dbaas-service-types?': type(DbaasServiceTypeSchema).array() })[
      '~standard'
    ],
  },
})

export const getDbaasServiceTypeServiceTypeNameHandler = defineHandler({
  param: { '~standard': type({ 'service-type-name': 'string' })['~standard'] },
  response: { '~standard': DbaasServiceTypeSchema['~standard'] },
})

export const getInstanceTypeIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': InstanceTypeSchema['~standard'] },
})

export const getInstanceTypeHandler = defineHandler({
  response: {
    '~standard': type({ 'instance-types?': type(InstanceTypeSchema).array() })['~standard'],
  },
})

export const getDbaasClickhouseNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServiceClickhouseSchema['~standard'] },
})

export const putDbaasClickhouseNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ClickHouse major version'),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'clickhouse-settings?': JsonSchemaClickhouseSchema.describe('ClickHouse-specific settings'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasClickhouseNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('ClickHouse major version'),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'clickhouse-settings?': JsonSchemaClickhouseSchema.describe('ClickHouse-specific settings'),
      'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
      'recovery-backup-name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Name of a backup to recover from for services that support backup names'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasClickhouseNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasClickhouseServiceNameRoleHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasClickhouseRolesSchema['~standard'] },
})

export const deleteDbaasClickhouseServiceNameRoleRoleUuidHandler = defineHandler({
  param: {
    '~standard': type({ 'service-name': DbaasServiceNameSchema, 'role-uuid': 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasClickhouseServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({ 'password?': DbaasUserPasswordSchema.describe('New password') })[
      '~standard'
    ],
  },
  response: { '~standard': DbaasUserClickhouseSecretsSchema['~standard'] },
})

export const getDbaasClickhouseServiceNameAclConfigHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasClickhouseAclConfigSchema['~standard'] },
})

export const getDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasClickhouseUsersSchema['~standard'] },
})

export const postDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      username: DbaasUserUsernameSchema.describe('Username'),
      'password?': DbaasUserPasswordSchema.describe('Password'),
      'roles?': type(DbaasClickhouseUserRoleInputSchema)
        .array()
        .describe('ClickHouse roles to grant to the user'),
    })['~standard'],
  },
  response: { '~standard': DbaasUserClickhouseSecretsSchema['~standard'] },
})

export const getDbaasClickhouseServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserClickhouseSecretsSchema['~standard'] },
})

export const deleteDbaasClickhouseServiceNameUserUserUuidHandler = defineHandler({
  param: {
    '~standard': type({ 'service-name': DbaasServiceNameSchema, 'user-uuid': 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasClickhouseNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSksTemplateKubeVersionVariantHandler = defineHandler({
  param: {
    '~standard': type({ 'kube-version': 'string', variant: "'standard' | 'nvidia'" })['~standard'],
  },
  response: { '~standard': type({ 'active-template?': 'string.uuid' })['~standard'] },
})

export const getDbaasServiceHandler = defineHandler({
  response: {
    '~standard': type({ 'dbaas-services?': type(DbaasServiceCommonSchema).array() })['~standard'],
  },
})

export const deleteDbaasServiceNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getElasticIpHandler = defineHandler({
  response: { '~standard': type({ 'elastic-ips?': type(ElasticIpSchema).array() })['~standard'] },
})

export const postElasticIpHandler = defineHandler({
  json: {
    '~standard': type({
      'addressfamily?': type("'inet4' | 'inet6'").describe(
        'Elastic IP address family (default: :inet4)',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Elastic IP description'),
      'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
      'labels?': LabelsSchema.describe('Resource labels'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteElasticIpIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid', field: "'description'" })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putElasticIpIdDetachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ instance: InstanceRefSchema.describe('Compute instance') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putElasticIpIdAttachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ instance: InstanceRefSchema.describe('Compute instance') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getElasticIpIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': ElasticIpSchema['~standard'] },
})

export const putElasticIpIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Elastic IP description'),
      'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
      'labels?': LabelsSchema.describe('Resource labels'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteElasticIpIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getZoneHandler = defineHandler({
  response: { '~standard': type({ 'zones?': type(ZoneSchema).array() })['~standard'] },
})

export const postDbaasExternalEndpointRsyslogNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DbaasEndpointRsyslogInputCreateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasExternalEndpointRsyslogOutputSchema['~standard'] },
})

export const putDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  json: { '~standard': DbaasEndpointRsyslogInputUpdateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postSksClusterKubeconfigIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': SksKubeconfigRequestSchema['~standard'] },
  response: { '~standard': type({ 'kubeconfig?': 'string' })['~standard'] },
})

export const getDnsDomainDomainIdRecordHandler = defineHandler({
  param: { '~standard': type({ 'domain-id': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'dns-domain-records?': type(DnsDomainRecordSchema).array() })['~standard'],
  },
})

export const postDnsDomainDomainIdRecordHandler = defineHandler({
  param: { '~standard': type({ 'domain-id': 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('DNS domain record name'),
      type: type(
        "'NS' | 'CAA' | 'NAPTR' | 'POOL' | 'A' | 'HINFO' | 'CNAME' | 'SSHFP' | 'SRV' | 'AAAA' | 'MX' | 'TXT' | 'ALIAS' | 'URL'",
      ).describe('DNS domain record type'),
      content: type('string').describe('DNS domain record content'),
      'ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('DNS domain record TTL'),
      'priority?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('DNS domain record priority'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDnsDomainHandler = defineHandler({
  response: { '~standard': type({ 'dns-domains?': type(DnsDomainSchema).array() })['~standard'] },
})

export const postDnsDomainHandler = defineHandler({
  json: {
    '~standard': type({ 'unicode-name?': type('string').describe('Domain name') }).describe(
      'DNS Domain',
    )['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: {
    '~standard': type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })['~standard'],
  },
  response: { '~standard': DnsDomainRecordSchema['~standard'] },
})

export const putDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: {
    '~standard': type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('DNS domain record name'),
      'content?': type('string').describe('DNS domain record content'),
      'ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('DNS domain record TTL'),
      'priority?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('DNS domain record priority'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: {
    '~standard': type({ 'domain-id': 'string.uuid', 'record-id': 'string.uuid' })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDnsDomainIdZoneHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'zone-file?': 'string' })['~standard'] },
})

export const getDnsDomainIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DnsDomainSchema['~standard'] },
})

export const deleteDnsDomainIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasCaCertificateHandler = defineHandler({
  response: { '~standard': type({ 'certificate?': 'string' })['~standard'] },
})

export const getDbaasSettingsGrafanaHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'grafana?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Grafana configuration values'),
      }),
    })['~standard'],
  },
})

export const postEnvironmentalImpactEstimateHandler = defineHandler({
  json: { '~standard': type({ sku: 'string', 'metadata?': type({}) })['~standard'] },
  response: {
    '~standard': type({ impact: type({ '[string]': ImpactValueWithUnitSchema }) })['~standard'],
  },
})

export const getEnvironmentalImpactReportHandler = defineHandler({
  query: { '~standard': type({ 'from?': 'string', 'to?': 'string' })['~standard'] },
  response: { '~standard': ImpactBreakdownSchema['~standard'] },
})

export const getDeployTargetHandler = defineHandler({
  response: {
    '~standard': type({ 'deploy-targets?': type(DeployTargetSchema).array() })['~standard'],
  },
})

export const getDeployTargetIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DeployTargetSchema['~standard'] },
})

export const getLiveBalanceHandler = defineHandler({
  response: { '~standard': LiveBalanceSchema['~standard'] },
})

export const putBlockStorageIdAttachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      instance: InstanceRefSchema.describe(
        'Instance to attach to, this can only be done if the volume is not currently attached',
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getBlockStorageIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': BlockStorageVolumeSchema['~standard'] },
})

export const putBlockStorageIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Volume name'),
      'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteBlockStorageIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postBlockStorageIdCreateSnapshotHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Snapshot name'),
      'labels?': LabelsSchema.describe('Resource labels'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putBlockStorageIdResizeVolumeHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Volume size in GiB'),
    })['~standard'],
  },
  response: { '~standard': BlockStorageVolumeSchema['~standard'] },
})

export const putBlockStorageIdDetachHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getBlockStorageHandler = defineHandler({
  query: { '~standard': type({ 'instance-id?': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'block-storage-volumes?': type(BlockStorageVolumeSchema).array() })[
      '~standard'
    ],
  },
})

export const postBlockStorageHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Volume name'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .describe(
          'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
        ),
      'labels?': LabelsSchema.describe('Resource labels'),
      'block-storage-snapshot?': BlockStorageSnapshotRefSchema.describe('Block storage snapshot'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasKafkaNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasServiceKafkaSchema['~standard'] },
})

export const putDbaasKafkaNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'authentication-methods?': type({
        'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
        'sasl?': type('boolean').describe('Enable SASL authentication'),
      }).describe('Kafka authentication methods'),
      'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
      'kafka-connect-enabled?': type('boolean').describe(
        'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'schema-registry-settings?': JsonSchemaSchemaRegistrySchema.describe(
        'Schema Registry configuration',
      ),
      'kafka-rest-settings?': JsonSchemaKafkaRestSchema.describe('Kafka REST configuration'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'kafka-connect-settings?': JsonSchemaKafkaConnectSchema.describe(
        'Kafka Connect configuration values',
      ),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'kafka-settings?': JsonSchemaKafkaSchema.describe('Kafka-specific settings'),
      'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Kafka major version'),
      'plan?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasKafkaNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'authentication-methods?': type({
        'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
        'sasl?': type('boolean').describe('Enable SASL authentication'),
      }).describe('Kafka authentication methods'),
      'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
      'kafka-connect-enabled?': type('boolean').describe(
        'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      ),
      'ip-filter?': type('string[]').describe(
        "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      ),
      'schema-registry-settings?': JsonSchemaSchemaRegistrySchema.describe(
        'Schema Registry configuration',
      ),
      'kafka-rest-settings?': JsonSchemaKafkaRestSchema.describe('Kafka REST configuration'),
      'termination-protection?': type('boolean').describe(
        'Service is protected against termination and powering off',
      ),
      'kafka-connect-settings?': JsonSchemaKafkaConnectSchema.describe(
        'Kafka Connect configuration values',
      ),
      'maintenance?': type({
        dow: type(
          "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
        ).describe('Day of week for installing updates'),
        time: type('string')
          .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
          .describe('Time for installing updates, UTC'),
      }).describe('Automatic maintenance settings'),
      'kafka-settings?': JsonSchemaKafkaSchema.describe('Kafka-specific settings'),
      'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Kafka major version'),
      plan: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Subscription plan'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasKafkaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasKafkaNameSchemaRegistryAclConfigHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: { '~standard': DbaasKafkaSchemaRegistryAclEntrySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasKafkaServiceNameConnectPasswordRevealHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasUserKafkaConnectSecretsSchema['~standard'] },
})

export const postDbaasKafkaServiceNameUserHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({ username: DbaasUserUsernameSchema.describe('Username') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasKafkaNameTopicAclConfigHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  json: { '~standard': DbaasKafkaTopicAclEntrySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasKafkaNameSchemaRegistryAclConfigAclIdHandler = defineHandler({
  param: {
    '~standard': type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasKafkaServiceNameUserUsernameHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasKafkaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  response: { '~standard': DbaasUserKafkaSecretsSchema['~standard'] },
})

export const putDbaasKafkaNameMaintenanceStartHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasKafkaNameAclConfigHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasKafkaAclsSchema['~standard'] },
})

export const putDbaasKafkaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: {
    '~standard': type({
      'service-name': DbaasServiceNameSchema,
      username: DbaasUserUsernameSchema,
    })['~standard'],
  },
  json: {
    '~standard': type({ 'password?': DbaasUserPasswordSchema.describe('New password') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasKafkaNameTopicAclConfigAclIdHandler = defineHandler({
  param: {
    '~standard': type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })['~standard'],
  },
  response: { '~standard': SksNodepoolSchema['~standard'] },
})

export const putSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
        .and(type('unknown[] <= 8'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool description'),
      'public-ip-assignment?': type("'inet4' | 'dual'").describe(
        'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
      ),
      'labels?': SksNodepoolLabelsSchema.describe('Nodepool labels'),
      'taints?': SksNodepoolTaintsSchema.describe('Nodepool taints'),
      'security-groups?': type(type(SecurityGroupRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Security Groups'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool name, lowercase only'),
      'instance-type?': InstanceTypeRefSchema.describe('Nodepool instances type'),
      'private-networks?': type(type(PrivateNetworkRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Private Networks'),
      'kubelet-image-gc?': KubeletImageGcSchema.describe('Kubelet image GC options'),
      'instance-prefix?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Prefix to apply to managed instances names (default: pool), lowercase only'),
      'deploy-target?': type(DeployTargetRefSchema).or('null').describe('Nodepool Deploy Target'),
      'disk-size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Nodepool instances disk size in GiB'),
      'nvidia-mig-profiles?': type(NvidiaMigProfilesSchema)
        .or('null')
        .describe('Nvidia MIG Profiles'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSksClusterIdAuthorityAuthorityCertHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string.uuid',
      authority: "'control-plane' | 'aggregation' | 'kubelet'",
    })['~standard'],
  },
  response: { '~standard': type({ 'cacert?': 'string' })['~standard'] },
})

export const putSksClusterIdNodepoolSksNodepoolIdScaleHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Number of instances'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSksClusterIdUpgradeServiceLevelHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSksClusterIdRotateCsiCredentialsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSksClusterIdNodepoolSksNodepoolIdEvictHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string.uuid', 'sks-nodepool-id': 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      'instances?': type('string.uuid[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSksClusterHandler = defineHandler({
  response: { '~standard': type({ 'sks-clusters?': type(SksClusterSchema).array() })['~standard'] },
})

export const postSksClusterHandler = defineHandler({
  json: {
    '~standard': type({
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Cluster description'),
      'labels?': SksClusterLabelsSchema.describe('Cluster Labels'),
      'cni?': type("'calico' | 'cilium'").describe('Cluster CNI'),
      'auto-upgrade?': type('boolean').describe(
        'Enable auto upgrade of the control plane to the latest patch version available',
      ),
      'networking?': NetworkingSchema.describe('Cluster networking configuration'),
      'oidc?': SksOidcSchema.describe('Cluster OpenID configmap'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Cluster name'),
      'create-default-security-group?': type('boolean | null').describe(
        'Creates an ad-hoc security group based on the choice of the selected CNI',
      ),
      'enable-kube-proxy?': type('boolean').describe(
        'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
      ),
      level: type("'starter' | 'pro'").describe('Cluster service level'),
      'feature-gates?': type('string[]')
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
      'addons?': type(
        "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Cluster addons'),
      'audit?': SksAuditCreateSchema.describe('Kubernetes Audit Log Configuration'),
      version: type('string').describe('Control plane Kubernetes version'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSksClusterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SksClusterSchema['~standard'] },
})

export const putSksClusterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Cluster description'),
      'labels?': SksClusterLabelsSchema.describe('Cluster labels'),
      'auto-upgrade?': type('boolean').describe(
        'Enable auto upgrade of the control plane to the latest patch version available',
      ),
      'oidc?': type(SksOidcSchema).or('null').describe('Cluster OpenID configmap'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Cluster name'),
      'enable-operators-ca?': type('boolean').describe(
        'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
      ),
      'feature-gates?': type(
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
        .or('null')
        .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
      'addons?': type(
        "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Cluster addons'),
      'audit?': SksAuditUpdateSchema.describe('Kubernetes Audit Log Configuration'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteSksClusterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSksClusterIdInspectionHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ '[string]': 'unknown' })['~standard'] },
})

export const putSksClusterIdRotateCcmCredentialsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSksClusterIdGenerateKarpenterNodepoolHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'nodepool?': 'string' })['~standard'] },
})

export const putSksClusterIdGenerateKarpenterExoscaleNodeclassHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'exoscale-nodeclass?': 'string' })['~standard'] },
})

export const postSksClusterIdNodepoolHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
        .and(type('unknown[] <= 8'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Anti-affinity Groups'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool description'),
      'public-ip-assignment?': type("'inet4' | 'dual'").describe(
        'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
      ),
      'labels?': SksNodepoolLabelsSchema.describe('Nodepool labels'),
      'taints?': SksNodepoolTaintsSchema.describe('Nodepool taints'),
      'security-groups?': type(type(SecurityGroupRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Security Groups'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Nodepool name, lowercase only'),
      'instance-type': InstanceTypeRefSchema.describe('Nodepool instances type'),
      'private-networks?': type(type(PrivateNetworkRefSchema).array())
        .and(type('unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool Private Networks'),
      size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Number of instances'),
      'kubelet-image-gc?': KubeletImageGcSchema.describe('Kubelet image GC options'),
      'instance-prefix?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Prefix to apply to instances names (default: pool), lowercase only'),
      'deploy-target?': DeployTargetRefSchema.describe('Nodepool Deploy Target'),
      'addons?': type("'storage-lvm'[]")
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Nodepool addons'),
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Nodepool instances disk size in GiB'),
      'nvidia-mig-profiles?': NvidiaMigProfilesSchema.describe('Nvidia MIG Profiles'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSksClusterIdRotateKarpenterCredentialsHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSksClusterIdRotateOperatorsCaHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putSksClusterIdUpgradeHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ version: type('string').describe('Control plane Kubernetes version') })[
      '~standard'
    ],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getBlockStorageSnapshotIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': BlockStorageSnapshotSchema['~standard'] },
})

export const putBlockStorageSnapshotIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Snapshot name'),
      'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteBlockStorageSnapshotIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getBlockStorageSnapshotHandler = defineHandler({
  response: {
    '~standard': type({ 'block-storage-snapshots?': type(BlockStorageSnapshotSchema).array() })[
      '~standard'
    ],
  },
})

export const getDbaasExternalIntegrationsServiceNameHandler = defineHandler({
  param: { '~standard': type({ 'service-name': DbaasServiceNameSchema })['~standard'] },
  response: {
    '~standard': type({ 'external-integrations?': type(DbaasExternalIntegrationSchema).array() })[
      '~standard'
    ],
  },
})

export const getDbaasExternalIntegrationIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ 'integration-id': 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasExternalIntegrationSchema['~standard'] },
})

export const getDbaasExternalEndpointTypesHandler = defineHandler({
  response: {
    '~standard': type({
      'endpoint-types?': type(
        type({
          'type?': EnumExternalEndpointTypesSchema,
          'service-types?': 'string[]',
          'title?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getOrganizationHandler = defineHandler({
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const postSnapshotIdExportHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSnapshotIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': SnapshotSchema['~standard'] },
})

export const deleteSnapshotIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSnapshotHandler = defineHandler({
  response: { '~standard': type({ 'snapshots?': type(SnapshotSchema).array() })['~standard'] },
})

export const postSnapshotIdPromoteHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Template description'),
      'default-user?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template default user'),
      'ssh-key-enabled?': type('boolean').describe('Enable SSH key-based login in the template'),
      'password-enabled?': type('boolean').describe('Enable password-based login in the template'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getQuotaEntityHandler = defineHandler({
  param: { '~standard': type({ entity: 'string' })['~standard'] },
  response: { '~standard': QuotaSchema['~standard'] },
})

export const getQuotaHandler = defineHandler({
  response: { '~standard': type({ 'quotas?': type(QuotaSchema).array() })['~standard'] },
})

export const getSksClusterDeprecatedResourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': type(SksClusterDeprecatedResourceSchema).array()['~standard'] },
})

export const getDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasEndpointExternalPrometheusOutputSchema['~standard'] },
})

export const putDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  json: { '~standard': DbaasEndpointPrometheusPayloadSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasExternalEndpointPrometheusNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DbaasEndpointPrometheusPayloadSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getApiKeyHandler = defineHandler({
  response: { '~standard': type({ 'api-keys?': type(IamApiKeySchema).array() })['~standard'] },
})

export const postApiKeyHandler = defineHandler({
  json: {
    '~standard': type({
      'role-id': type('string.uuid').describe('IAM API Key Role ID'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('IAM API Key Name'),
    })['~standard'],
  },
  response: { '~standard': IamApiKeyCreatedSchema['~standard'] },
})

export const getApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IamApiKeySchema['~standard'] },
})

export const deleteApiKeyIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ 'integration-id': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'settings?': DbaasIntegrationSettingsDatadogSchema })['~standard'],
  },
})

export const postDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ 'integration-id': 'string.uuid' })['~standard'] },
  json: { '~standard': type({ 'settings?': DbaasIntegrationSettingsDatadogSchema })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasSettingsMysqlHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'mysql?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('mysql.conf configuration values'),
      }),
    })['~standard'],
  },
})

export const getDbaasSettingsValkeyHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'valkey?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Valkey configuration values'),
      }),
    })['~standard'],
  },
})

export const getDbaasSettingsThanosHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'thanos?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Thanos configuration values'),
      }),
    })['~standard'],
  },
})

export const getDbaasSettingsClickhouseHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'clickhouse?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('ClickHouse configuration values'),
      }),
    })['~standard'],
  },
})

export const getDbaasIntegrationTypesHandler = defineHandler({
  response: {
    '~standard': type({ 'dbaas-integration-types?': type(DbaasIntegrationTypeSchema).array() })[
      '~standard'
    ],
  },
})

export const getEnvImpactPeriodHandler = defineHandler({
  param: { '~standard': type({ period: 'string' })['~standard'] },
  response: { '~standard': EnvImpactReportSchema['~standard'] },
})

export const getOperationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getIamOrganizationPolicyHandler = defineHandler({
  response: { '~standard': IamPolicySchema['~standard'] },
})

export const putIamOrganizationPolicyHandler = defineHandler({
  json: { '~standard': IamPolicySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasServiceLogsServiceNameHandler = defineHandler({
  param: { '~standard': type({ 'service-name': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500'))
        .describe('How many log entries to receive at most, up to 500 (default: 100)'),
      'sort-order?': EnumSortOrderSchema.describe('Sort order for log messages (default: desc)'),
      'offset?': type('string').describe('Opaque offset identifier'),
    })['~standard'],
  },
  response: { '~standard': DbaasServiceLogsSchema['~standard'] },
})

export const getTemplateIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': TemplateSchema['~standard'] },
})

export const putTemplateIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template Description'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postTemplateIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({ 'target-zone': ZoneSchema.describe('Target Zone name') })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteTemplateIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getTemplateHandler = defineHandler({
  query: {
    '~standard': type({ 'visibility?': "'private' | 'public'", 'family?': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'templates?': type(TemplateSchema).array() })['~standard'] },
})

export const postTemplateHandler = defineHandler({
  json: {
    '~standard': type({
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Template with support for Application Consistent Snapshots',
      ),
      'maintainer?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template maintainer'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template description'),
      'ssh-key-enabled': type('boolean').describe('Enable SSH key-based login'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template name'),
      'default-user?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template default user'),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Template size'),
      'password-enabled': type('boolean').describe('Enable password-based login'),
      'build?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template build'),
      checksum: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Template MD5 checksum'),
      'boot-mode?': type("'legacy' | 'uefi'").describe('Boot mode (default: legacy)'),
      url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Template source URL'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Template version'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putUserIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': type({ 'role?': IamRoleSchema.describe('IAM Role') })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteUserIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getUserHandler = defineHandler({
  response: { '~standard': type({ 'users?': type(UserSchema).array() })['~standard'] },
})

export const postUserHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe('User Email'),
      'role?': IamRoleSchema.describe('IAM Role'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasExternalEndpointDatadogNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DbaasEndpointDatadogInputCreateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasExternalEndpointDatadogOutputSchema['~standard'] },
})

export const putDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  json: { '~standard': DbaasEndpointDatadogInputUpdateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: { '~standard': type({ 'endpoint-id': 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSosBucketsUsageHandler = defineHandler({
  response: {
    '~standard': type({ 'sos-buckets-usage?': type(SosBucketUsageSchema).array() })['~standard'],
  },
})

export const getSshKeyNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': SshKeySchema['~standard'] },
})

export const deleteSshKeyNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getSshKeyHandler = defineHandler({
  response: { '~standard': type({ 'ssh-keys?': type(SshKeySchema).array() })['~standard'] },
})

export const postSshKeyHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
        .describe('SSH key name'),
      'public-key': type('string').describe('Public key value'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasServiceMetricsServiceNameHandler = defineHandler({
  param: { '~standard': type({ 'service-name': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'period?': type("'hour' | 'week' | 'year' | 'month' | 'day'").describe(
        'Metrics time period (default: hour)',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'metrics?': type({}) })['~standard'] },
})

export const postDbaasTaskMigrationCheckServiceHandler = defineHandler({
  param: { '~standard': type({ service: DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'source-service-uri': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('Service URI of the source MySQL or PostgreSQL database with admin credentials.'),
      'method?': EnumMigrationMethodSchema.describe(
        'The migration method to be used (currently supported only by MySQL service type)',
      ),
      'ignore-dbs?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getConsoleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ 'url?': 'string', 'host?': 'string', 'path?': 'string' })['~standard'],
  },
})

export const getDbaasIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasIntegrationSchema['~standard'] },
})

export const putDbaasIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: { '~standard': type({ settings: type({}).describe('Integration settings') })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteDbaasIntegrationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postDbaasIntegrationHandler = defineHandler({
  json: {
    '~standard': type({
      'integration-type': EnumIntegrationTypesSchema.describe('Integration type'),
      'source-service': DbaasServiceNameSchema.describe('A source service'),
      'dest-service': DbaasServiceNameSchema.describe('A destination service'),
      'settings?': type({}).describe('Integration settings'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeHandler = defineHandler({
  param: {
    '~standard': type({
      'integration-type': 'string',
      'source-type': 'string',
      'dest-type': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'settings?': type({
        'properties?': type({}),
        'additionalProperties?': 'boolean',
        'type?': 'string',
        'title?': 'string',
      }).describe(
        'The JSON schema representing the settings for the given integration type, source, and destination service types.',
      ),
    })['~standard'],
  },
})

export const getDbaasSettingsPgHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'pg?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('postgresql.conf configuration values'),
        'pglookout?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('PGLookout settings'),
        'pgbouncer?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('PGBouncer connection pooling settings'),
        'timescaledb?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('TimescaleDB extension configuration values'),
      }),
    })['~standard'],
  },
})

export const getDbaasExternalEndpointsHandler = defineHandler({
  response: {
    '~standard': type({ 'dbaas-endpoints?': type(DbaasExternalEndpointSchema).array() })[
      '~standard'
    ],
  },
})

export const getDbaasMigrationStatusNameHandler = defineHandler({
  param: { '~standard': type({ name: DbaasServiceNameSchema })['~standard'] },
  response: { '~standard': DbaasMigrationStatusSchema['~standard'] },
})

export const getDbaasSettingsKafkaHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'kafka?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Kafka broker configuration values'),
        'kafka-connect?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Kafka Connect configuration values'),
        'kafka-rest?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Kafka REST configuration'),
        'schema-registry?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Schema Registry configuration'),
      }),
    })['~standard'],
  },
})

export const postIamOrganizationPolicyResetHandler = defineHandler({
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasSettingsOpensearchHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type({
        'opensearch?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('OpenSearch configuration values'),
      }),
    })['~standard'],
  },
})

export const putDbaasExternalEndpointSourceServiceNameAttachHandler = defineHandler({
  param: { '~standard': type({ 'source-service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'dest-endpoint-id': type('string.uuid').describe('External endpoint id'),
      type: EnumExternalEndpointTypesSchema.describe('External endpoint type'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const putDbaasExternalEndpointSourceServiceNameDetachHandler = defineHandler({
  param: { '~standard': type({ 'source-service-name': DbaasServiceNameSchema })['~standard'] },
  json: {
    '~standard': type({
      'integration-id': type('string.uuid').describe('External Integration ID'),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getDbaasTaskServiceIdHandler = defineHandler({
  param: { '~standard': type({ service: DbaasServiceNameSchema, id: 'string.uuid' })['~standard'] },
  response: { '~standard': DbaasTaskSchema['~standard'] },
})

export const getSosBucketPresignedUrlHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: { '~standard': type({ 'key?': 'string' })['~standard'] },
  response: { '~standard': type({ 'url?': 'string' })['~standard'] },
})

export const getSksClusterVersionHandler = defineHandler({
  query: { '~standard': type({ 'include-deprecated?': 'string' })['~standard'] },
  response: { '~standard': type({ 'sks-cluster-versions?': 'string[]' })['~standard'] },
})
