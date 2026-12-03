import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DbaasNodeStateProgressUpdateSchema = z
  .object({
    completed: z
      .boolean()
      .meta({ description: 'Indicates whether this phase has been completed or not' }),
    current: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Current progress for this phase. May be missing or null.' })
      .exactOptional(),
    max: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({
        description: 'Maximum progress value for this phase. May be missing or null. May change.',
      })
      .exactOptional(),
    min: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Minimum progress value for this phase. May be missing or null.' })
      .exactOptional(),
    phase: z
      .enum(['stream', 'basebackup', 'prepare', 'finalize'])
      .meta({ description: 'Key identifying this phase' }),
    unit: z
      .string()
      .meta({
        description:
          'Unit for current/min/max values. New units may be added.\n                        If null should be treated as generic unit',
      })
      .exactOptional(),
  })
  .meta({ description: 'Extra information regarding the progress for current state' })

export type DbaasNodeStateProgressUpdate = z.infer<typeof DbaasNodeStateProgressUpdateSchema>

export const DbaasNodeStateSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the service node' }),
    'progress-updates': z
      .array(DbaasNodeStateProgressUpdateSchema)
      .meta({ description: 'Extra information regarding the progress for current state' })
      .exactOptional(),
    role: z
      .enum(['standby', 'master', 'read-replica'])
      .meta({ description: 'Role of this node. Only returned for a subset of service types' })
      .exactOptional(),
    state: z
      .enum(['leaving', 'running', 'syncing_data', 'setting_up_vm', 'unknown'])
      .meta({ description: 'Current state of the service node' }),
  })
  .meta({ description: 'Automatic maintenance settings' })

export type DbaasNodeState = z.infer<typeof DbaasNodeStateSchema>

export const EnvImpactDetailSchema = z.object({
  value: z.string().meta({ description: 'Value' }).exactOptional(),
  amount: z.number().meta({ description: 'Amount' }).exactOptional(),
  unit: z.string().meta({ description: 'Unit' }).exactOptional(),
})

export type EnvImpactDetail = z.infer<typeof EnvImpactDetailSchema>

export const EnvImpactIndicatorSchema = z.object({
  value: z.string().meta({ description: 'Value' }).exactOptional(),
  amount: z.number().meta({ description: 'Amount' }).exactOptional(),
  unit: z.string().meta({ description: 'Unit' }).exactOptional(),
  details: z.array(EnvImpactDetailSchema).meta({ description: 'Details' }).exactOptional(),
})

export type EnvImpactIndicator = z.infer<typeof EnvImpactIndicatorSchema>

export const DbaasEndpointElasticsearchInputCreateSchema = z.object({
  settings: z
    .object({
      ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
      url: z.string().min(12).max(2048).meta({ description: 'Elasticsearch connection URL' }),
      'index-prefix': z
        .string()
        .regex(/^[a-z0-9][a-z0-9-_.]+$/)
        .min(1)
        .max(1000)
        .meta({ description: 'Elasticsearch index prefix' }),
      'index-days-max': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(10000n))
        .meta({ description: 'Maximum number of days of logs to keep' })
        .exactOptional(),
      timeout: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(10n).max(120n))
        .meta({ description: 'Elasticsearch request timeout limit' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointElasticsearchInputCreate = z.infer<
  typeof DbaasEndpointElasticsearchInputCreateSchema
>

export const DbaasIntegrationSchema = z.object({
  description: z.string().meta({ description: 'Description of the integration' }).exactOptional(),
  settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
  type: z.string().meta({ description: 'Integration type' }).exactOptional(),
  'is-enabled': z
    .boolean()
    .meta({ description: 'Whether the integration is enabled or not' })
    .exactOptional(),
  source: z.string().meta({ description: 'Source service name' }).exactOptional(),
  'is-active': z
    .boolean()
    .meta({ description: 'Whether the integration is active or not' })
    .exactOptional(),
  status: z.string().meta({ description: 'Integration status' }).exactOptional(),
  id: z.uuid().meta({ description: 'Integration id' }).exactOptional(),
  dest: z.string().meta({ description: 'Destination service name' }).exactOptional(),
})

export type DbaasIntegration = z.infer<typeof DbaasIntegrationSchema>

export const DbaasServiceNameSchema = z.string().min(0).max(63)

export type DbaasServiceName = z.infer<typeof DbaasServiceNameSchema>

export const DbaasServiceTypeNameSchema = z.string().min(0).max(64)

export type DbaasServiceTypeName = z.infer<typeof DbaasServiceTypeNameSchema>

export const EnumServiceStateSchema = z.enum(['running', 'rebuilding', 'rebalancing', 'poweroff'])

export type EnumServiceState = z.infer<typeof EnumServiceStateSchema>

export const DbaasServiceBackupSchema = z
  .object({
    'backup-name': z.string().meta({ description: 'Internal name of this backup' }),
    'backup-time': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Backup timestamp (ISO 8601)' }),
    'data-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: "Backup's original size before compression" }),
  })
  .meta({ description: 'List of backups for the service' })

export type DbaasServiceBackup = z.infer<typeof DbaasServiceBackupSchema>

export const JsonSchemaClickhouseSchema = z.object({
  server_settings: z
    .strictObject({
      vector_similarity_index_cache_size: z
        .number()
        .min(0)
        .max(0.5)
        .default(0.07)
        .meta({
          description:
            'Fraction of total server memory allocated to the vector similarity index cache. 0 disables the cache. Default is 0.07 (7% of server memory). Only effective on ClickHouse 25.8+.',
          examples: [0.07],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'ClickHouse server settings, which can be found in the `system.server_settings` table.',
    })
    .exactOptional(),
  tiered_storage_move_factor: z
    .number()
    .min(0)
    .max(1)
    .default(0.2)
    .meta({
      description:
        'The percentage of free disk space required on local storage before data is moved to object storage. A value of 0.2 means data is moved when local storage has less than 20% free space.',
      examples: [0.2],
    })
    .exactOptional(),
})

export type JsonSchemaClickhouse = z.infer<typeof JsonSchemaClickhouseSchema>

export const DbaasServiceNotificationSchema = z
  .object({
    level: z.enum(['warning', 'notice']).meta({ description: 'Notification level' }),
    message: z.string().min(1).max(1024).meta({ description: 'Human notification message' }),
    type: z
      .enum(['service_powered_off_removal', 'service_end_of_life'])
      .meta({ description: 'Notification type' }),
    metadata: z.object({}).meta({ description: 'Notification type' }),
  })
  .meta({ description: 'Service notifications' })

export type DbaasServiceNotification = z.infer<typeof DbaasServiceNotificationSchema>

export const EnumComponentRouteSchema = z.enum(['dynamic', 'private', 'public', 'privatelink'])

export type EnumComponentRoute = z.infer<typeof EnumComponentRouteSchema>

export const EnumComponentUsageSchema = z.enum(['primary', 'replica'])

export type EnumComponentUsage = z.infer<typeof EnumComponentUsageSchema>

export const DbaasServiceUpdateSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the update' }).exactOptional(),
    deadline: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Deadline for installing the update' })
      .exactOptional(),
    'start-after': z.iso
      .datetime({ offset: true })
      .meta({ description: 'The earliest time the update will be automatically applied' })
      .exactOptional(),
    'start-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the update will be automatically applied' })
      .exactOptional(),
  })
  .meta({ description: 'Update waiting to be installed' })

export type DbaasServiceUpdate = z.infer<typeof DbaasServiceUpdateSchema>

export const DbaasServiceMaintenanceSchema = z
  .object({
    dow: z
      .enum(['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'])
      .meta({ description: 'Day of week for installing updates' }),
    time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
    updates: z
      .array(DbaasServiceUpdateSchema)
      .meta({ description: 'List of updates waiting to be installed' }),
  })
  .meta({ description: 'Automatic maintenance settings' })

export type DbaasServiceMaintenance = z.infer<typeof DbaasServiceMaintenanceSchema>

export const DbaasUserUsernameSchema = z.string().min(1).max(64)

export type DbaasUserUsername = z.infer<typeof DbaasUserUsernameSchema>

export const DbaasClickhouseUserSchema = z.object({
  username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
  uuid: z.uuid().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type DbaasClickhouseUser = z.infer<typeof DbaasClickhouseUserSchema>

export const DbaasServiceClickhouseSchema = z.object({
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      uri: z.array(z.string()).exactOptional(),
      'mysql-uri': z.string().exactOptional(),
      'arrowflight-uri': z.string().exactOptional(),
    })
    .meta({ description: 'ClickHouse connection information properties' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
    .exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  'clickhouse-settings': JsonSchemaClickhouseSchema.meta({
    description: 'ClickHouse-specific settings',
  }).exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        ssl: z
          .boolean()
          .meta({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          })
          .exactOptional(),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  version: z.string().meta({ description: 'ClickHouse version' }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  users: z
    .array(DbaasClickhouseUserSchema)
    .meta({ description: 'List of ClickHouse users' })
    .exactOptional(),
})

export type DbaasServiceClickhouse = z.infer<typeof DbaasServiceClickhouseSchema>

export const EncryptResponseSchema = z.object({
  ciphertext: z
    .string()
    .meta({ description: 'The resulting Base64-encoded ciphertext after encryption.' }),
})

export type EncryptResponse = z.infer<typeof EncryptResponseSchema>

export const PrivateNetworkRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Private network ID' }).exactOptional() })
  .meta({ description: 'Private network reference' })

export type PrivateNetworkRef = z.infer<typeof PrivateNetworkRefSchema>

export const SksAuditEndpointSchema = z.string().min(1).max(2000)

export type SksAuditEndpoint = z.infer<typeof SksAuditEndpointSchema>

export const ScheduleKmsKeyDeletionResponseSchema = z.object({
  'delete-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of the key deletion' })
    .exactOptional(),
})

export type ScheduleKmsKeyDeletionResponse = z.infer<typeof ScheduleKmsKeyDeletionResponseSchema>

export const GetDeploymentLogsEntrySchema = z
  .object({
    time: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the log entry' }),
    node: z.string().meta({ description: 'Node identifier' }),
    message: z.string().meta({ description: 'Log message content' }),
  })
  .meta({ description: 'A single log entry' })

export type GetDeploymentLogsEntry = z.infer<typeof GetDeploymentLogsEntrySchema>

export const GetDeploymentLogsResponseSchema = z
  .object({
    logs: z.array(GetDeploymentLogsEntrySchema).meta({ description: 'List of log entries' }),
  })
  .meta({ description: 'Deployment logs' })

export type GetDeploymentLogsResponse = z.infer<typeof GetDeploymentLogsResponseSchema>

export const JsonSchemaSchemaRegistrySchema = z.strictObject({
  leader_eligibility: z
    .boolean()
    .meta({
      description:
        'If true, Karapace / Schema Registry on the service nodes can participate in leader election. It might be needed to disable this when the schemas topic is replicated to a secondary cluster and Karapace / Schema Registry there must not participate in leader election. Defaults to `true`.',
      examples: [true],
    })
    .exactOptional(),
  topic_name: z
    .string()
    .regex(/^(?!\.$|\.\.$)[-_.A-Za-z0-9]+$/)
    .min(1)
    .max(249)
    .meta({
      description:
        "The durable single partition topic that acts as the durable log for the data. This topic must be compacted to avoid losing data due to retention policy. Please note that changing this configuration in an existing Schema Registry / Karapace setup leads to previous schemas being inaccessible, data encoded with them potentially unreadable and schema ID sequence put out of order. It's only possible to do the switch while Schema Registry / Karapace is disabled. Defaults to `_schemas`.",
      examples: ['_schemas'],
    })
    .exactOptional(),
})

export type JsonSchemaSchemaRegistry = z.infer<typeof JsonSchemaSchemaRegistrySchema>

export const DbaasEndpointOpensearchSchema = z.object({
  url: z.string().min(12).max(2048).meta({ description: 'OpenSearch connection URL' }),
  'index-prefix': z
    .string()
    .regex(/^[a-z0-9][a-z0-9-_.]+$/)
    .min(1)
    .max(1000)
    .meta({ description: 'OpenSearch index prefix' }),
  'index-days-max': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(10000n))
    .meta({ description: 'Maximum number of days of logs to keep' })
    .exactOptional(),
  timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(10n).max(120n))
    .meta({ description: 'OpenSearch request timeout limit' })
    .exactOptional(),
})

export type DbaasEndpointOpensearch = z.infer<typeof DbaasEndpointOpensearchSchema>

export const ResourceSchema = z
  .object({
    id: z.uuid().meta({ description: 'Resource ID' }).exactOptional(),
    name: z.string().meta({ description: 'Resource name' }).exactOptional(),
  })
  .meta({ description: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const DbaasKafkaAclIdSchema = z.string().min(1).max(40)

export type DbaasKafkaAclId = z.infer<typeof DbaasKafkaAclIdSchema>

export const DbaasKafkaTopicAclEntrySchema = z.object({
  id: DbaasKafkaAclIdSchema.meta({ description: 'Kafka ACL ID' }).exactOptional(),
  username: z.string().min(1).max(64).meta({ description: 'Kafka username or username pattern' }),
  topic: z.string().min(1).max(249).meta({ description: 'Kafka topic name or pattern' }),
  permission: z
    .enum(['admin', 'read', 'readwrite', 'write'])
    .meta({ description: 'Kafka permission' }),
})

export type DbaasKafkaTopicAclEntry = z.infer<typeof DbaasKafkaTopicAclEntrySchema>

export const InstanceStateSchema = z.enum([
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

export type InstanceState = z.infer<typeof InstanceStateSchema>

export const EnumExternalEndpointTypesSchema = z.enum([
  'prometheus',
  'opensearch',
  'rsyslog',
  'datadog',
  'elasticsearch',
])

export type EnumExternalEndpointTypes = z.infer<typeof EnumExternalEndpointTypesSchema>

export const OrganizationUsageSchema = z
  .object({
    gpu3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'GPU3 count' })
      .exactOptional(),
    gpua30: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'GPUA30 count' })
      .exactOptional(),
    gpu3080ti: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'GPU3080TI count' })
      .exactOptional(),
    gpu: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Total GPU count (sum of all GPU types)' }),
    gpua5000: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'GPUA5000 count' })
      .exactOptional(),
    gpurtx6000pro: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'GPURTX6000PRO count' })
      .exactOptional(),
  })
  .meta({ description: 'Organization GPU usage' })

export type OrganizationUsage = z.infer<typeof OrganizationUsageSchema>

export const GetConfederatioUsageResponseSchema = z
  .object({ 'organizations-usages': z.record(z.string(), OrganizationUsageSchema) })
  .meta({ description: 'GPU usage for all organizations' })

export type GetConfederatioUsageResponse = z.infer<typeof GetConfederatioUsageResponseSchema>

export const ModelRefSchema = z
  .looseObject({
    name: z.string().min(1).meta({ description: 'Associated model name' }).exactOptional(),
    id: z.uuid().meta({ description: 'Associated model ID' }).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'Model reference. Provide either id or name.' })

export type ModelRef = z.infer<typeof ModelRefSchema>

export const DbaasClickhouseUsersSchema = z.object({
  users: z.array(DbaasClickhouseUserSchema).exactOptional(),
})

export type DbaasClickhouseUsers = z.infer<typeof DbaasClickhouseUsersSchema>

export const DbaasPgPoolSizeSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64().min(1n).max(10000n))

export type DbaasPgPoolSize = z.infer<typeof DbaasPgPoolSizeSchema>

export const BlockStorageSnapshotRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Block storage snapshot ID' }).exactOptional() })
  .meta({ description: 'Target block storage snapshot' })

export type BlockStorageSnapshotRef = z.infer<typeof BlockStorageSnapshotRefSchema>

export const SecurityGroupResourceSchema = z
  .object({
    id: z.uuid().meta({ description: 'Security Group ID', readOnly: true }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Security Group name' }).exactOptional(),
    visibility: z
      .enum(['private', 'public'])
      .meta({
        description:
          'Whether this points to a public security group. This is only valid when in the context of\n                   a rule addition which uses a public security group as a source or destination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Security Group' })

export type SecurityGroupResource = z.infer<typeof SecurityGroupResourceSchema>

export const SecurityGroupRuleSchema = z
  .object({
    description: z
      .string()
      .max(255)
      .meta({ description: 'Security Group rule description' })
      .exactOptional(),
    'start-port': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: 'Start port of the range' })
      .exactOptional(),
    protocol: z
      .enum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'])
      .meta({ description: 'Network protocol' })
      .exactOptional(),
    icmp: z
      .object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n).max(254n))
          .exactOptional(),
        type: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n).max(254n))
          .exactOptional(),
      })
      .meta({ description: 'ICMP details' })
      .exactOptional(),
    'end-port': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: 'End port of the range' })
      .exactOptional(),
    'security-group': SecurityGroupResourceSchema.meta({
      description: 'Security Group allowed',
    }).exactOptional(),
    id: z.uuid().meta({ description: 'Security Group rule ID', readOnly: true }).exactOptional(),
    network: z.string().meta({ description: 'CIDR-formatted network allowed' }).exactOptional(),
    'flow-direction': z
      .enum(['ingress', 'egress'])
      .meta({ description: 'Network flow direction to match' })
      .exactOptional(),
  })
  .meta({ description: 'Security Group rule' })

export type SecurityGroupRule = z.infer<typeof SecurityGroupRuleSchema>

export const GenerateDataKeyRequestSchema = z.object({
  'key-spec': z.literal('AES-256').exactOptional(),
  'bytes-count': z.int().min(1).max(1024).exactOptional(),
  'encryption-context': z
    .string()
    .nullable()
    .meta({
      description:
        'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
    })
    .exactOptional(),
})

export type GenerateDataKeyRequest = z.infer<typeof GenerateDataKeyRequestSchema>

export const RecomputeBundleResponseSchema = z
  .object({ message: z.string().meta({ description: 'Status message describing the result' }) })
  .meta({ description: 'Response from bundle recompute operation' })

export type RecomputeBundleResponse = z.infer<typeof RecomputeBundleResponseSchema>

export const DbaasEndpointPrometheusPayloadSchema = z.object({
  settings: z
    .object({
      'basic-auth-password': z
        .string()
        .min(8)
        .max(64)
        .meta({ description: 'Prometheus basic authentication password' })
        .exactOptional(),
      'basic-auth-username': z
        .string()
        .regex(/^[a-z0-9\-@_]{5,32}$/)
        .min(5)
        .max(32)
        .meta({ description: 'Prometheus basic authentication username' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointPrometheusPayload = z.infer<typeof DbaasEndpointPrometheusPayloadSchema>

export const SksNodepoolLabelsSchema = z.record(z.string(), z.string())

export type SksNodepoolLabels = z.infer<typeof SksNodepoolLabelsSchema>

export const AntiAffinityGroupRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Anti-affinity group ID' }).exactOptional() })
  .meta({ description: 'Anti-affinity group reference' })

export type AntiAffinityGroupRef = z.infer<typeof AntiAffinityGroupRefSchema>

export const CreateAiApiKeyResponseSchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update timestamp', readOnly: true }),
    name: z.string().meta({ description: 'Human-readable name for the AI API key' }),
    value: z.string().meta({ description: 'Plaintext AI API key value' }),
    scope: z
      .string()
      .meta({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    id: z.uuid().meta({ description: 'AI API key ID', readOnly: true }),
    'org-uuid': z
      .uuid()
      .meta({ description: 'Organization UUID that owns this key', readOnly: true }),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', readOnly: true }),
  })
  .meta({ description: 'Create AI API key response' })

export type CreateAiApiKeyResponse = z.infer<typeof CreateAiApiKeyResponseSchema>

export const SksAuditBearerTokenSchema = z.string().min(1).max(2000)

export type SksAuditBearerToken = z.infer<typeof SksAuditBearerTokenSchema>

export const DbaasEndpointOpensearchOptionalFieldsSchema = z.object({
  url: z
    .string()
    .min(12)
    .max(2048)
    .meta({ description: 'OpenSearch connection URL' })
    .exactOptional(),
  'index-prefix': z
    .string()
    .regex(/^[a-z0-9][a-z0-9-_.]+$/)
    .min(1)
    .max(1000)
    .meta({ description: 'OpenSearch index prefix' })
    .exactOptional(),
  'index-days-max': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(10000n))
    .meta({ description: 'Maximum number of days of logs to keep' })
    .exactOptional(),
  timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(10n).max(120n))
    .meta({ description: 'OpenSearch request timeout limit' })
    .exactOptional(),
})

export type DbaasEndpointOpensearchOptionalFields = z.infer<
  typeof DbaasEndpointOpensearchOptionalFieldsSchema
>

export const DbaasEndpointOpensearchOutputSchema = z.object({
  name: z.string().meta({ description: 'External integration endpoint name' }).exactOptional(),
  type: EnumExternalEndpointTypesSchema.meta({
    description: 'External integration endpoint type',
  }).exactOptional(),
  id: z.uuid().meta({ description: 'External integration endpoint id' }).exactOptional(),
  settings: DbaasEndpointOpensearchOptionalFieldsSchema.meta({
    description: 'External integration OpenSearch logs configuration',
  }).exactOptional(),
})

export type DbaasEndpointOpensearchOutput = z.infer<typeof DbaasEndpointOpensearchOutputSchema>

export const DbaasEndpointElasticsearchOptionalFieldsSchema = z.object({
  url: z
    .string()
    .min(12)
    .max(2048)
    .meta({ description: 'Elasticsearch connection URL' })
    .exactOptional(),
  'index-prefix': z
    .string()
    .regex(/^[a-z0-9][a-z0-9-_.]+$/)
    .min(1)
    .max(1000)
    .meta({ description: 'Elasticsearch index prefix' })
    .exactOptional(),
  'index-days-max': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(10000n))
    .meta({ description: 'Maximum number of days of logs to keep' })
    .exactOptional(),
  timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(10n).max(120n))
    .meta({ description: 'Elasticsearch request timeout limit' })
    .exactOptional(),
})

export type DbaasEndpointElasticsearchOptionalFields = z.infer<
  typeof DbaasEndpointElasticsearchOptionalFieldsSchema
>

export const DbaasEndpointElasticsearchOutputSchema = z.object({
  name: z.string().meta({ description: 'External integration endpoint name' }).exactOptional(),
  type: EnumExternalEndpointTypesSchema.meta({
    description: 'External integration endpoint type',
  }).exactOptional(),
  id: z.uuid().meta({ description: 'External integration endpoint id' }).exactOptional(),
  settings: DbaasEndpointElasticsearchOptionalFieldsSchema.meta({
    description: 'External integration ElasticSearch logs configuration',
  }).exactOptional(),
})

export type DbaasEndpointElasticsearchOutput = z.infer<
  typeof DbaasEndpointElasticsearchOutputSchema
>

export const InferenceEngineParameterEntrySchema = z
  .object({
    description: z.string().meta({ description: 'Parameter description' }).exactOptional(),
    'allowed-values': z.array(z.string()).meta({ description: 'Allowed values' }).exactOptional(),
    default: z
      .string()
      .meta({ description: 'Default value if nothing is specified' })
      .exactOptional(),
    name: z.string().meta({ description: 'Parameter name' }).exactOptional(),
    section: z.string().meta({ description: 'Section' }).exactOptional(),
    type: z.string().meta({ description: 'Parameter type' }).exactOptional(),
    flags: z.array(z.string()).meta({ description: 'Flag name' }).exactOptional(),
  })
  .meta({ description: 'inference-engine parameter definition' })

export type InferenceEngineParameterEntry = z.infer<typeof InferenceEngineParameterEntrySchema>

export const GetInferenceEngineHelpResponseSchema = z
  .object({ parameters: z.array(InferenceEngineParameterEntrySchema) })
  .meta({ description: 'List of allowed inference-engine parameters' })

export type GetInferenceEngineHelpResponse = z.infer<typeof GetInferenceEngineHelpResponseSchema>

export const LabelsSchema = z.record(z.string(), z.string())

export type Labels = z.infer<typeof LabelsSchema>

export const SubnetSchema = z
  .object({
    description: z.string().max(4096).meta({ description: 'Subnet description' }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Subnet name' }).exactOptional(),
    'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
    addressfamily: z
      .enum(['inet4', 'dual'])
      .meta({ description: 'Subnet address family' })
      .exactOptional(),
    'address-space': z
      .literal('private')
      .meta({ description: 'Subnet address space' })
      .exactOptional(),
    instances: z
      .array(
        z
          .object({
            id: z.uuid().meta({ description: 'Instance uuid' }).exactOptional(),
            ipv4: z.ipv4().meta({ description: 'Instance Ipv4 address' }).exactOptional(),
          })
          .meta({ description: 'Subnet attachements' }),
      )
      .meta({ description: 'Instances attached to the subnet' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Subnet ID' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Subnet creation date' })
      .exactOptional(),
  })
  .meta({ description: 'Subnet' })

export type Subnet = z.infer<typeof SubnetSchema>

export const ImpactValueWithUnitSchema = z.object({ unit: z.string(), value: z.number() })

export type ImpactValueWithUnit = z.infer<typeof ImpactValueWithUnitSchema>

type ImpactResourceTreeNodeType = {
  impact: { [key: string]: z.infer<typeof ImpactValueWithUnitSchema> }
  usage: z.infer<typeof ImpactValueWithUnitSchema>
  resources: { [key: string]: ImpactResourceTreeNodeType }
}

export const ImpactResourceTreeNodeSchema: z.ZodType<ImpactResourceTreeNodeType> = z
  .object({
    impact: z.record(z.string(), ImpactValueWithUnitSchema),
    usage: ImpactValueWithUnitSchema,
    resources: z.record(
      z.string(),
      z.lazy(() => ImpactResourceTreeNodeSchema),
    ),
  })
  .meta({ description: 'Hierarchical breakdown of impact for a given level in the catalog tree' })

export type ImpactResourceTreeNode = z.infer<typeof ImpactResourceTreeNodeSchema>

export const ZoneImpactSchema = z
  .object({
    impact: z.record(z.string(), ImpactValueWithUnitSchema),
    resources: z.record(z.string(), ImpactResourceTreeNodeSchema),
  })
  .meta({ description: 'Hierarchical breakdown of impact in a given zone' })

export type ZoneImpact = z.infer<typeof ZoneImpactSchema>

export const DbaasUserValkeySecretsSchema = z
  .object({
    username: z.string().meta({ description: 'Valkey username' }).exactOptional(),
    password: z.string().meta({ description: 'Valkey password' }).exactOptional(),
  })
  .meta({ description: 'Valkey User secrets' })

export type DbaasUserValkeySecrets = z.infer<typeof DbaasUserValkeySecretsSchema>

export const EnumRsyslogFormatSchema = z.enum(['custom', 'rfc3164', 'rfc5424'])

export type EnumRsyslogFormat = z.infer<typeof EnumRsyslogFormatSchema>

export const DbaasEndpointRsyslogInputUpdateSchema = z.object({
  settings: z
    .object({
      format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }).exactOptional(),
      key: z.string().max(16384).meta({ description: 'PEM encoded client key' }).exactOptional(),
      logline: z
        .string()
        .regex(/^[ -~\t]+$/)
        .min(1)
        .max(512)
        .meta({ description: 'Custom syslog message format' })
        .exactOptional(),
      server: z
        .string()
        .min(4)
        .max(255)
        .meta({ description: 'Rsyslog server IP address or hostname' })
        .exactOptional(),
      ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
      cert: z
        .string()
        .max(16384)
        .meta({ description: 'PEM encoded client certificate' })
        .exactOptional(),
      tls: z.boolean().meta({ description: 'Require TLS' }).exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({ description: 'Rsyslog server port' })
        .exactOptional(),
      sd: z
        .string()
        .max(1024)
        .meta({ description: 'Structured data block for log message' })
        .exactOptional(),
      'max-message-size': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(2048n).max(2147483647n))
        .meta({ description: 'Rsyslog max message size' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointRsyslogInputUpdate = z.infer<typeof DbaasEndpointRsyslogInputUpdateSchema>

export const DbaasUserClickhouseSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'ClickHouse username' }).exactOptional(),
    password: z.string().meta({ description: 'ClickHouse password' }).exactOptional(),
  })
  .meta({ description: 'ClickHouse User secrets' })

export type DbaasUserClickhouseSecrets = z.infer<typeof DbaasUserClickhouseSecretsSchema>

export const JsonSchemaGrafanaSchema = z.object({
  allow_embedding: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  cookie_samesite: z
    .enum(['lax', 'strict', 'none'])
    .meta({ examples: ['lax'] })
    .exactOptional(),
  dashboard_previews_enabled: z
    .boolean()
    .meta({
      description:
        'This feature is new in Grafana 9 and is quite resource intensive. It may cause low-end plans to work more slowly while the dashboard previews are rendering.',
      examples: [false],
    })
    .exactOptional(),
  metrics_enabled: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  auth_azuread: z
    .strictObject({
      allow_sign_up: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      allowed_domains: z
        .array(
          z
            .string()
            .max(255)
            .meta({ examples: ['mycompany.com'] }),
        )
        .max(50)
        .exactOptional(),
      allowed_groups: z
        .array(
          z
            .string()
            .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
            .max(36)
            .meta({ examples: ['c0ffee15-c01d-0000-1111-012345abcdef'] }),
        )
        .max(50)
        .exactOptional(),
      auth_url: z
        .string()
        .max(2048)
        .meta({
          examples: ['https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/authorize'],
        }),
      client_id: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      client_secret: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      token_url: z
        .string()
        .max(2048)
        .meta({
          examples: ['https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/token'],
        }),
    })
    .exactOptional(),
  alerting_enabled: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  wal: z
    .boolean()
    .meta({
      description:
        'Setting to enable/disable Write-Ahead Logging. The default value is false (disabled).',
      examples: [false],
    })
    .exactOptional(),
  unified_alerting_enabled: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  auth_github: z
    .strictObject({
      allow_sign_up: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      allowed_organizations: z
        .array(
          z
            .string()
            .regex(/^[A-Za-z0-9-]+$/)
            .max(256)
            .meta({ examples: ['aiven'] }),
        )
        .max(50)
        .exactOptional(),
      auto_login: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      client_id: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      client_secret: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      skip_org_role_sync: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      team_ids: z
        .array(
          z
            .int()
            .min(1)
            .max(9223372036854776000)
            .meta({ examples: [150] }),
        )
        .max(50)
        .exactOptional(),
    })
    .exactOptional(),
  user_auto_assign_org: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  dataproxy_send_user_header: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  google_analytics_ua_id: z
    .string()
    .regex(/^(G|UA|YT|MO)-[a-zA-Z0-9-]+$/)
    .max(64)
    .meta({ examples: ['UA-123456-4'] })
    .exactOptional(),
  dashboards_versions_to_keep: z
    .int()
    .min(1)
    .max(100)
    .meta({ examples: [20] })
    .exactOptional(),
  editors_can_admin: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  smtp_server: z
    .strictObject({
      from_address: z
        .string()
        .regex(
          /^[A-Za-z0-9_\-\.+'&]+@(([\da-zA-Z])([_\w-]{0,62})\.){0,127}(([\da-zA-Z])[_\w-]{0,61})?([\da-zA-Z]\.((xn\-\-[a-zA-Z\d]+)|([a-zA-Z\d]{2,})))$/,
        )
        .max(319)
        .meta({ examples: ['yourgrafanauser@yourdomain.example.com'] }),
      from_name: z
        .string()
        .regex(/^[^\x00-\x1F]+$/)
        .max(128)
        .nullable()
        .meta({ examples: ['Company Grafana'] })
        .exactOptional(),
      host: z
        .string()
        .max(255)
        .meta({ examples: ['smtp.example.com'] }),
      password: z
        .string()
        .regex(/^[^\x00-\x1F]+$/)
        .max(255)
        .nullable()
        .meta({ examples: ['ein0eemeev5eeth3Ahfu'] })
        .exactOptional(),
      port: z
        .int()
        .min(1)
        .max(65535)
        .meta({ examples: [25] }),
      skip_verify: z
        .boolean()
        .meta({ examples: ['false'] })
        .exactOptional(),
      starttls_policy: z
        .enum(['OpportunisticStartTLS', 'MandatoryStartTLS', 'NoStartTLS'])
        .meta({ examples: ['NoStartTLS'] })
        .exactOptional(),
      username: z
        .string()
        .regex(/^[^\x00-\x1F]+$/)
        .max(255)
        .nullable()
        .meta({ examples: ['smtpuser'] })
        .exactOptional(),
    })
    .exactOptional(),
  auth_gitlab: z
    .strictObject({
      allow_sign_up: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      allowed_groups: z
        .array(
          z
            .string()
            .regex(/^[a-z0-9-_\/]+$/)
            .max(256)
            .meta({ examples: ['aiven/developers'] }),
        )
        .max(50),
      api_url: z
        .string()
        .max(2048)
        .meta({ examples: ['https://gitlab.com/api/v4'] })
        .exactOptional(),
      auth_url: z
        .string()
        .max(2048)
        .meta({ examples: ['https://gitlab.com/oauth/authorize'] })
        .exactOptional(),
      client_id: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      client_secret: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      token_url: z
        .string()
        .max(2048)
        .meta({ examples: ['https://gitlab.com/oauth/token'] })
        .exactOptional(),
    })
    .exactOptional(),
  alerting_nodata_or_nullvalues: z
    .enum(['alerting', 'no_data', 'keep_state', 'ok'])
    .meta({ examples: ['ok'] })
    .exactOptional(),
  auth_basic_enabled: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  date_formats: z
    .strictObject({
      default_timezone: z
        .string()
        .regex(
          /^([a-zA-Z_]+\/){1,2}[a-zA-Z_-]+$|^(Etc\/)?([Uu][Tt][Cc]|[Gg][Mm][Tt])([+-](\d){1,2})?$|^([Ff][Aa][Cc][Tt][Oo][Rr][Yy])$|^([Bb][Rr][Oo][Ww][Ss][Ee][Rr])$/,
        )
        .max(64)
        .meta({ examples: ['Europe/Helsinki'] })
        .exactOptional(),
      full_date: z
        .string()
        .regex(
          /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
        )
        .max(128)
        .meta({ examples: ['YYYY MM DD'] })
        .exactOptional(),
      interval_day: z
        .string()
        .regex(
          /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
        )
        .max(128)
        .meta({ examples: ['MM/DD'] })
        .exactOptional(),
      interval_hour: z
        .string()
        .regex(
          /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
        )
        .max(128)
        .meta({ examples: ['MM/DD HH:mm'] })
        .exactOptional(),
      interval_minute: z
        .string()
        .regex(
          /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
        )
        .max(128)
        .meta({ examples: ['HH:mm'] })
        .exactOptional(),
      interval_month: z
        .string()
        .regex(
          /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
        )
        .max(128)
        .meta({ examples: ['YYYY-MM'] })
        .exactOptional(),
      interval_second: z
        .string()
        .regex(
          /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
        )
        .max(128)
        .meta({ examples: ['HH:mm:ss'] })
        .exactOptional(),
      interval_year: z
        .string()
        .regex(
          /^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+\/T,;.: ]?)*)$/,
        )
        .max(128)
        .meta({ examples: ['YYYY'] })
        .exactOptional(),
    })
    .exactOptional(),
  service_log: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Store logs for the service so that they are available in the HTTP API and console.',
      examples: [true],
    })
    .exactOptional(),
  disable_gravatar: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  user_auto_assign_org_role: z
    .enum(['Viewer', 'Admin', 'Editor'])
    .meta({ examples: ['Viewer'] })
    .exactOptional(),
  dataproxy_timeout: z
    .int()
    .min(15)
    .max(90)
    .meta({ examples: [30] })
    .exactOptional(),
  viewers_can_edit: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  dashboards_min_refresh_interval: z
    .string()
    .regex(/^[0-9]+(ms|s|m|h|d)$/)
    .max(16)
    .meta({
      description:
        'Signed sequence of decimal numbers, followed by a unit suffix (ms, s, m, h, d), e.g. 30s, 1h',
      examples: ['5s'],
    })
    .exactOptional(),
  auth_google: z
    .strictObject({
      allow_sign_up: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      allowed_domains: z
        .array(
          z
            .string()
            .max(255)
            .meta({ examples: ['example.com'] }),
        )
        .max(64),
      client_id: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      client_secret: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
    })
    .exactOptional(),
  oauth_allow_insecure_email_lookup: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  alerting_max_annotations_to_keep: z
    .int()
    .min(0)
    .max(1000000)
    .meta({ examples: [0] })
    .exactOptional(),
  auth_generic_oauth: z
    .strictObject({
      scopes: z
        .array(
          z
            .string()
            .regex(/^[\S]+$/)
            .max(256)
            .meta({ examples: ['email'] }),
        )
        .max(50)
        .exactOptional(),
      allowed_domains: z
        .array(
          z
            .string()
            .max(255)
            .meta({ examples: ['mycompany.com'] }),
        )
        .max(50)
        .exactOptional(),
      allowed_organizations: z
        .array(
          z
            .string()
            .regex(/^[\S]+$/)
            .max(256)
            .meta({ examples: ['myorg'] }),
        )
        .max(50)
        .exactOptional(),
      token_url: z
        .string()
        .max(2048)
        .meta({ examples: ['https://yourprovider.com/oauth/token'] }),
      name: z
        .string()
        .regex(/^[a-zA-Z0-9_\- ]+$/)
        .max(128)
        .meta({ examples: ['My authentication'] })
        .exactOptional(),
      auth_url: z
        .string()
        .max(2048)
        .meta({ examples: ['https://yourprovider.com/oauth/authorize'] }),
      api_url: z
        .string()
        .max(2048)
        .meta({ examples: ['https://yourprovider.com/api'] }),
      auto_login: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      client_id: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['b1ba0bf54a4c2c0a1c29'] }),
      client_secret: z
        .string()
        .regex(/^[ -~]+$/)
        .max(1024)
        .meta({ examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'] }),
      allow_sign_up: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
    })
    .exactOptional(),
  custom_domain: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'Serve the web frontend using a custom CNAME pointing to the Aiven DNS name',
      examples: ['grafana.example.org'],
    })
    .exactOptional(),
  alerting_error_or_timeout: z
    .enum(['alerting', 'keep_state'])
    .meta({ examples: ['alerting'] })
    .exactOptional(),
})

export type JsonSchemaGrafana = z.infer<typeof JsonSchemaGrafanaSchema>

export const DbaasUserKafkaConnectSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'Kafka Connect username' }).exactOptional(),
    password: z.string().meta({ description: 'Kafka Connect password' }).exactOptional(),
  })
  .meta({ description: 'Kafka Connect secrets' })

export type DbaasUserKafkaConnectSecrets = z.infer<typeof DbaasUserKafkaConnectSecretsSchema>

export const DeleteModelConflictResponseSchema = z
  .object({
    deployments: z
      .array(z.string())
      .meta({ description: 'Deployments using models' })
      .exactOptional(),
  })
  .meta({ description: 'Model is in use: deletion forbidden' })

export type DeleteModelConflictResponse = z.infer<typeof DeleteModelConflictResponseSchema>

export const DbaasBackupConfigSchema = z
  .object({
    'max-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({
        description: 'Maximum number of backups to keep. Zero when no backups are created.',
        readOnly: true,
      })
      .exactOptional(),
    interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({
        description:
          'The interval, in hours, at which backups are generated.\n                                            For some services, like PostgreSQL, this is the interval\n                                            at which full snapshots are taken and continuous incremental\n                                            backup stream is maintained in addition to that.',
        readOnly: true,
      })
      .exactOptional(),
    'recovery-mode': z
      .string()
      .meta({
        description:
          "Mechanism how backups can be restored. 'regular'\n                                            means a backup is restored as is so that the system\n                                            is restored to the state it was when the backup was generated.\n                                            'pitr' means point-in-time-recovery, which allows restoring the system to any state since the first available full snapshot.",
        readOnly: true,
      })
      .exactOptional(),
    'frequent-interval-minutes': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      })
      .exactOptional(),
    'frequent-oldest-age-minutes': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({
        description:
          'Maximum age of the oldest frequent backup in service types supporting different backup schedules',
        readOnly: true,
      })
      .exactOptional(),
    'infrequent-interval-minutes': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      })
      .exactOptional(),
    'infrequent-oldest-age-minutes': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({
        description:
          'Maximum age of the oldest infrequent backup in service types supporting different backup schedules',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'DBaaS plan backup config' })

export type DbaasBackupConfig = z.infer<typeof DbaasBackupConfigSchema>

export const DbaasPlanSchema = z
  .object({
    'node-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'DBaaS plan node count', readOnly: true })
      .exactOptional(),
    'backup-config': DbaasBackupConfigSchema.meta({
      description: 'DBaaS plan backup config',
      readOnly: true,
    }).exactOptional(),
    'node-cpu-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'DBaaS plan CPU count per node', readOnly: true })
      .exactOptional(),
    family: z
      .string()
      .meta({ description: 'Instance family subset which the service can use' })
      .exactOptional(),
    'disk-space': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'DBaaS plan disk space', readOnly: true })
      .exactOptional(),
    authorized: z
      .boolean()
      .meta({ description: 'Requires authorization or publicly available', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'DBaaS plan name', readOnly: true }).exactOptional(),
    'max-memory-percent': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'DBaaS plan max memory allocated percentage', readOnly: true })
      .exactOptional(),
    zones: z
      .array(z.string())
      .meta({ description: 'Zones where the plan is available' })
      .exactOptional(),
    'node-memory': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'DBaaS plan memory count per node', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'DBaaS plan' })

export type DbaasPlan = z.infer<typeof DbaasPlanSchema>

export const DbaasServiceTypeSchema = z
  .object({
    name: DbaasServiceTypeNameSchema.meta({
      description: 'DbaaS service name',
      readOnly: true,
    }).exactOptional(),
    'available-versions': z
      .array(z.string())
      .meta({ description: 'DbaaS service available versions', readOnly: true })
      .exactOptional(),
    'default-version': z
      .string()
      .meta({ description: 'DbaaS service default version', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'DbaaS service description', readOnly: true })
      .exactOptional(),
    plans: z
      .array(DbaasPlanSchema)
      .meta({ description: 'DbaaS service plans', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'DBaaS service' })

export type DbaasServiceType = z.infer<typeof DbaasServiceTypeSchema>

export const JsonSchemaKafkaConnectSchema = z.strictObject({
  producer_buffer_memory: z
    .int()
    .min(5242880)
    .max(134217728)
    .meta({
      description:
        'The total bytes of memory the producer can use to buffer records waiting to be sent to the broker (defaults to 33554432).',
      examples: [8388608],
    })
    .exactOptional(),
  consumer_max_poll_interval_ms: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description:
        'The maximum delay in milliseconds between invocations of poll() when using consumer group management (defaults to 300000).',
      examples: [300000],
    })
    .exactOptional(),
  producer_compression_type: z
    .enum(['gzip', 'snappy', 'lz4', 'zstd', 'none'])
    .meta({
      description:
        "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
    })
    .exactOptional(),
  connector_client_config_override_policy: z
    .enum(['None', 'All'])
    .meta({
      description:
        'Defines what client configurations can be overridden by the connector. Default is None',
    })
    .exactOptional(),
  offset_flush_interval_ms: z
    .int()
    .min(1)
    .max(100000000)
    .meta({
      description: 'The interval at which to try committing offsets for tasks (defaults to 60000).',
      examples: [60000],
    })
    .exactOptional(),
  scheduled_rebalance_max_delay_ms: z
    .int()
    .min(0)
    .max(600000)
    .meta({
      description:
        'The maximum delay that is scheduled in order to wait for the return of one or more departed workers before rebalancing and reassigning their connectors and tasks to the group. During this period the connectors and tasks of the departed workers remain unassigned. Defaults to 5 minutes.',
      examples: [300000],
    })
    .exactOptional(),
  consumer_fetch_max_bytes: z
    .int()
    .min(1048576)
    .max(104857600)
    .meta({
      description:
        'Records are fetched in batches by the consumer, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that the consumer can make progress. As such, this is not a absolute maximum.',
      examples: [52428800],
    })
    .exactOptional(),
  consumer_max_partition_fetch_bytes: z
    .int()
    .min(1048576)
    .max(104857600)
    .meta({
      description:
        'Records are fetched in batches by the consumer.If the first record batch in the first non-empty partition of the fetch is larger than this limit, the batch will still be returned to ensure that the consumer can make progress. ',
      examples: [1048576],
    })
    .exactOptional(),
  offset_flush_timeout_ms: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description:
        'Maximum number of milliseconds to wait for records to flush and partition offset data to be committed to offset storage before cancelling the process and restoring the offset data to be committed in a future attempt (defaults to 5000).',
      examples: [5000],
    })
    .exactOptional(),
  consumer_auto_offset_reset: z
    .enum(['earliest', 'latest'])
    .meta({
      description:
        'What to do when there is no initial offset in Kafka or if the current offset does not exist any more on the server. Default is earliest',
    })
    .exactOptional(),
  producer_max_request_size: z
    .int()
    .min(131072)
    .max(67108864)
    .meta({
      description:
        'This setting will limit the number of record batches the producer will send in a single request to avoid sending huge requests.',
      examples: [1048576],
    })
    .exactOptional(),
  producer_batch_size: z
    .int()
    .min(0)
    .max(5242880)
    .meta({
      description:
        "This setting gives the upper bound of the batch size to be sent. If there are fewer than this many bytes accumulated for this partition, the producer will 'linger' for the linger.ms time waiting for more records to show up. A batch size of zero will disable batching entirely (defaults to 16384).",
      examples: [1024],
    })
    .exactOptional(),
  session_timeout_ms: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description:
        'The timeout in milliseconds used to detect failures when using Kafka’s group management facilities (defaults to 10000).',
      examples: [10000],
    })
    .exactOptional(),
  producer_linger_ms: z
    .int()
    .min(0)
    .max(5000)
    .meta({
      description:
        "This setting gives the upper bound on the delay for batching: once there is batch.size worth of records for a partition it will be sent immediately regardless of this setting, however if there are fewer than this many bytes accumulated for this partition the producer will 'linger' for the specified time waiting for more records to show up. Defaults to 0.",
      examples: [100],
    })
    .exactOptional(),
  consumer_isolation_level: z
    .enum(['read_uncommitted', 'read_committed'])
    .meta({
      description:
        'Transaction read isolation level. read_uncommitted is the default, but read_committed can be used if consume-exactly-once behavior is desired.',
    })
    .exactOptional(),
  consumer_max_poll_records: z
    .int()
    .min(1)
    .max(10000)
    .meta({
      description:
        'The maximum number of records returned in a single call to poll() (defaults to 500).',
      examples: [500],
    })
    .exactOptional(),
})

export type JsonSchemaKafkaConnect = z.infer<typeof JsonSchemaKafkaConnectSchema>

export const ListAiApiKeysResponseEntrySchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update timestamp', readOnly: true }),
    name: z.string().meta({ description: 'Human-readable name for the AI API key' }),
    scope: z
      .string()
      .meta({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    id: z.uuid().meta({ description: 'AI API key ID', readOnly: true }),
    'org-uuid': z
      .uuid()
      .meta({ description: 'Organization UUID that owns this key', readOnly: true }),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', readOnly: true }),
  })
  .meta({ description: 'AI API key list entry' })

export type ListAiApiKeysResponseEntry = z.infer<typeof ListAiApiKeysResponseEntrySchema>

export const PrivateNetworkLeaseSchema = z
  .object({
    ip: z
      .ipv4()
      .meta({ description: 'Private Network IP address', readOnly: true })
      .exactOptional(),
    'instance-id': z
      .uuid()
      .meta({ description: 'Attached instance ID', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Private Network leased IP address' })

export type PrivateNetworkLease = z.infer<typeof PrivateNetworkLeaseSchema>

export const PrivateNetworkOptionsSchema = z
  .object({
    routers: z.array(z.ipv4()).meta({ description: 'Routers' }).exactOptional(),
    'dns-servers': z.array(z.ipv4()).meta({ description: 'DNS Servers' }).exactOptional(),
    'ntp-servers': z.array(z.ipv4()).meta({ description: 'NTP Servers' }).exactOptional(),
    'domain-search': z
      .array(z.string())
      .meta({ description: 'Domain search list, limited to 255 octets' })
      .exactOptional(),
  })
  .meta({ description: 'Private Network DHCP Options' })

export type PrivateNetworkOptions = z.infer<typeof PrivateNetworkOptionsSchema>

export const PrivateNetworkSchema = z
  .object({
    description: z
      .string()
      .max(255)
      .meta({ description: 'Private Network description' })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Private Network name' }).exactOptional(),
    'start-ip': z.ipv4().meta({ description: 'Private Network start IP address' }).exactOptional(),
    leases: z
      .array(PrivateNetworkLeaseSchema)
      .meta({ description: 'Private Network leased IP addresses', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Private Network ID', readOnly: true }).exactOptional(),
    vni: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Private Network VXLAN ID' })
      .exactOptional(),
    netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
    options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
    'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
  })
  .meta({ description: 'Private Network' })

export type PrivateNetwork = z.infer<typeof PrivateNetworkSchema>

export const DbaasClickhouseUserPrivilegeSchema = z.object({
  'access-type': z.string().exactOptional(),
  column: z.string().exactOptional(),
  database: z.string().exactOptional(),
  'grant-option': z.boolean().exactOptional(),
  'partial-revoke': z.boolean().exactOptional(),
  table: z.string().exactOptional(),
})

export type DbaasClickhouseUserPrivilege = z.infer<typeof DbaasClickhouseUserPrivilegeSchema>

export const DbaasEndpointRsyslogSchema = z.object({
  server: z.string().min(4).max(255).meta({ description: 'Rsyslog server IP address or hostname' }),
  port: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(65535n))
    .meta({ description: 'Rsyslog server port' }),
  tls: z.boolean().meta({ description: 'Require TLS' }),
  format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }),
  logline: z
    .string()
    .regex(/^[ -~\t]+$/)
    .min(1)
    .max(512)
    .meta({ description: 'Custom syslog message format' })
    .exactOptional(),
  sd: z
    .string()
    .max(1024)
    .meta({ description: 'Structured data block for log message' })
    .exactOptional(),
  'max-message-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(2048n).max(2147483647n))
    .meta({ description: 'Rsyslog max message size' })
    .exactOptional(),
})

export type DbaasEndpointRsyslog = z.infer<typeof DbaasEndpointRsyslogSchema>

export const JsonSchemaPgauditSchema = z
  .object({
    role: z
      .string()
      .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
      .max(64)
      .meta({ description: 'Specifies the master role to use for object audit logging.' })
      .exactOptional(),
    log_parameter: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies that audit logging should include the parameters that were passed with the statement.',
      })
      .exactOptional(),
    log_rows: z.boolean().default(false).exactOptional(),
    log_level: z
      .enum(['debug1', 'debug2', 'debug3', 'debug4', 'debug5', 'info', 'notice', 'warning', 'log'])
      .default('log')
      .meta({ description: 'Specifies the log level that will be used for log entries.' })
      .exactOptional(),
    log_relation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether session audit logging should create a separate log entry\nfor each relation (TABLE, VIEW, etc.) referenced in a SELECT or DML statement.',
      })
      .exactOptional(),
    log_statement_once: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether logging will include the statement text and parameters with\nthe first log entry for a statement/substatement combination or with every entry.',
      })
      .exactOptional(),
    log_max_string_length: z
      .int()
      .min(-1)
      .max(102400)
      .default(-1)
      .meta({
        description:
          'Crop parameters representation and whole statements if they exceed this threshold.\nA (default) value of -1 disable the truncation.',
      })
      .exactOptional(),
    log_catalog: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Specifies that session logging should be enabled in the case where all relations\nin a statement are in pg_catalog.',
      })
      .exactOptional(),
    log_nested_statements: z
      .boolean()
      .default(true)
      .meta({
        description:
          'This GUC allows to turn off logging nested statements, that is, statements that are\nexecuted as part of another ExecutorRun.',
      })
      .exactOptional(),
    log_statement: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Specifies whether logging will include the statement text and parameters (if enabled).',
      })
      .exactOptional(),
    log_client: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Specifies whether log messages will be visible to a client process such as psql.',
      })
      .exactOptional(),
    feature_enabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enable pgaudit extension. When enabled, pgaudit extension will be automatically installed.Otherwise, extension will be uninstalled but auditing configurations will be preserved.',
      })
      .exactOptional(),
    log: z
      .array(z.enum(['all', 'ddl', 'function', 'misc', 'misc_set', 'read', 'role', 'write']))
      .meta({
        description:
          'Specifies which classes of statements will be logged by session audit logging.',
      })
      .exactOptional(),
    log_parameter_max_size: z
      .int()
      .default(0)
      .meta({
        description:
          'Specifies that parameter values longer than this setting (in bytes) should not be logged,\nbut replaced with <long param suppressed>.',
      })
      .exactOptional(),
  })
  .meta({ description: 'System-wide settings for the pgaudit extension.' })

export type JsonSchemaPgaudit = z.infer<typeof JsonSchemaPgauditSchema>

export const DbaasValkeyUserAccessControlSchema = z.object({
  categories: z
    .array(z.string())
    .meta({
      description:
        'Use +@<category> to allow and -@<category> to disallow. Separate entries with a single space. Example: +@all -@dangerous.',
    })
    .exactOptional(),
  channels: z
    .array(z.string())
    .meta({
      description:
        'Patterns use standard glob syntax and must be separated by a single space. Example: ~* &events.',
    })
    .exactOptional(),
  commands: z
    .array(z.string())
    .meta({
      description:
        'Use +<command> to allow and -<command> to disallow. You can also use @<category>. Separate entries with a single space. Example: +@all -flushall.',
    })
    .exactOptional(),
  keys: z
    .array(z.string())
    .meta({
      description:
        'Patterns use standard glob syntax and must be separated by a single space. Example: cache:* session:*.',
    })
    .exactOptional(),
})

export type DbaasValkeyUserAccessControl = z.infer<typeof DbaasValkeyUserAccessControlSchema>

export const ListSubnetEntrySchema = z
  .object({
    id: z.uuid().meta({ description: 'Subnet ID' }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Subnet name' }).exactOptional(),
    description: z.string().max(4096).meta({ description: 'Subnet description' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Subnet creation date' })
      .exactOptional(),
    addressfamily: z
      .enum(['inet4', 'dual'])
      .meta({ description: 'Subnet address family' })
      .exactOptional(),
    'address-space': z
      .literal('private')
      .meta({ description: 'Subnet address space' })
      .exactOptional(),
    'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  })
  .meta({ description: 'Subnet' })

export type ListSubnetEntry = z.infer<typeof ListSubnetEntrySchema>

export const DbaasServiceLogsSchema = z.object({
  offset: z.string().exactOptional(),
  'first-log-offset': z.string().exactOptional(),
  logs: z
    .array(
      z.object({
        unit: z.string().exactOptional(),
        time: z.string().exactOptional(),
        message: z.string().exactOptional(),
        node: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type DbaasServiceLogs = z.infer<typeof DbaasServiceLogsSchema>

export const SetOrgConsumptionQuotaRequestSchema = z
  .object({
    'quota-uom-per-minute': z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Pass null to remove the limit. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to set per-org Unit Of Measurement (UOM) consumption quota' })

export type SetOrgConsumptionQuotaRequest = z.infer<typeof SetOrgConsumptionQuotaRequestSchema>

export const VpcSchema = z
  .object({
    id: z.uuid().meta({ description: 'VPC ID' }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'VPC name' }).exactOptional(),
    description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'VPC creation date' })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  })
  .meta({ description: 'VPC' })

export type Vpc = z.infer<typeof VpcSchema>

export const JsonSchemaThanosSchema = z.object({
  compactor: z
    .object({
      'retention.days': z
        .int()
        .min(0)
        .meta({ description: 'Retention time for data in days for each resolution (5m, 1h, raw)' })
        .exactOptional(),
    })
    .meta({ description: 'Configuration options for Thanos Compactor.' })
    .exactOptional(),
  query: z
    .object({
      'query.default-evaluation-interval': z
        .string()
        .max(20)
        .default('1m')
        .meta({ description: 'Set the default evaluation interval for subqueries.' })
        .exactOptional(),
      'query.lookback-delta': z
        .string()
        .max(20)
        .default('5m')
        .meta({
          description:
            'The maximum lookback duration for retrieving metrics during expression evaluations in PromQL. PromQL always evaluates the query for a certain timestamp, and it looks back for the given amount of time to get the latest sample. If it exceeds the maximum lookback delta, it assumes the series is stale and returns none (a gap). The lookback delta should be set to at least 2 times the slowest scrape interval. If unset, it will use the promql default of 5m.',
        })
        .exactOptional(),
      'query.metadata.default-time-range': z
        .string()
        .max(20)
        .default('0s')
        .meta({
          description:
            'The default metadata time range duration for retrieving labels through Labels and Series API when the range parameters are not specified. The zero value means the range covers the time since the beginning.',
        })
        .exactOptional(),
      'query.timeout': z
        .string()
        .max(20)
        .default('2m')
        .meta({ description: 'Maximum time to process a query by the query node.' })
        .exactOptional(),
      'store.limits.request-samples': z
        .int()
        .min(0)
        .max(100000000)
        .default(0)
        .meta({
          description:
            "The maximum samples allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. NOTE: For efficiency, the limit is internally implemented as 'chunks limit' considering each chunk contains a maximum of 120 samples. The default value is 100 * store.limits.request-series.",
        })
        .exactOptional(),
      'store.limits.request-series': z
        .int()
        .min(0)
        .max(100000000)
        .default(0)
        .meta({
          description:
            'The maximum series allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. The default value is 1000 * cpu_count.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Configuration options for Thanos Query.' })
    .exactOptional(),
  'query-frontend': z
    .object({
      'query-range.align-range-with-step': z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether to align the query range boundaries with the step. If enabled, the query range boundaries will be aligned to the step, providing more accurate results for queries with high-resolution data.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Configuration options for Thanos Query Frontend.' })
    .exactOptional(),
})

export type JsonSchemaThanos = z.infer<typeof JsonSchemaThanosSchema>

export const InstancePasswordSchema = z
  .object({
    password: z.string().meta({ description: 'Password', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Instance password' })

export type InstancePassword = z.infer<typeof InstancePasswordSchema>

export const PublicIpAssignmentSchema = z.enum(['inet4', 'dual', 'none'])

export type PublicIpAssignment = z.infer<typeof PublicIpAssignmentSchema>

export const SecurityGroupRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Security group ID' }).exactOptional() })
  .meta({ description: 'Security group reference' })

export type SecurityGroupRef = z.infer<typeof SecurityGroupRefSchema>

export const ElasticIpRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Elastic IP ID' }).exactOptional() })
  .meta({ description: 'Elastic IP reference' })

export type ElasticIpRef = z.infer<typeof ElasticIpRefSchema>

export const InstanceTypeRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Instance type ID' }).exactOptional() })
  .meta({ description: 'Instance type reference' })

export type InstanceTypeRef = z.infer<typeof InstanceTypeRefSchema>

export const TemplateRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Template ID' }).exactOptional() })
  .meta({ description: 'Template reference' })

export type TemplateRef = z.infer<typeof TemplateRefSchema>

export const SshKeyRefSchema = z
  .object({
    name: z.string().min(1).max(255).meta({ description: 'SSH key name' }).exactOptional(),
  })
  .meta({ description: 'SSH key reference' })

export type SshKeyRef = z.infer<typeof SshKeyRefSchema>

export const ManagerSchema = z
  .object({
    id: z.uuid().meta({ description: 'Manager ID' }).exactOptional(),
    type: z
      .enum(['sks-nodepool', 'instance-pool'])
      .meta({ description: 'Manager type' })
      .exactOptional(),
  })
  .meta({ description: 'Resource manager' })

export type Manager = z.infer<typeof ManagerSchema>

export const InstanceRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Instance ID' }).exactOptional() })
  .meta({ description: 'Target Instance' })

export type InstanceRef = z.infer<typeof InstanceRefSchema>

export const DeployTargetRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Deploy target ID' }).exactOptional() })
  .meta({ description: 'Deploy target reference' })

export type DeployTargetRef = z.infer<typeof DeployTargetRefSchema>

export const InstancePoolSchema = z
  .object({
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({ description: 'Enable application consistent snapshots' })
      .exactOptional(),
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .meta({ description: 'Instance Pool Anti-affinity Groups' })
      .exactOptional(),
    description: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Instance Pool description' })
      .exactOptional(),
    'public-ip-assignment': PublicIpAssignmentSchema.meta({
      description: 'Instance Pool public IP assignment',
    }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Instance Pool Labels' }).exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .meta({ description: 'Instance Pool Security Groups' })
      .exactOptional(),
    'elastic-ips': z
      .array(ElasticIpRefSchema)
      .meta({ description: 'Instances Elastic IPs' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Instance Pool name' }).exactOptional(),
    'instance-type': InstanceTypeRefSchema.meta({ description: 'Instances type' }).exactOptional(),
    'min-available': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Minimum number of running instances' })
      .exactOptional(),
    'private-networks': z
      .array(PrivateNetworkRefSchema)
      .meta({ description: 'Instance Pool Private Networks' })
      .exactOptional(),
    template: TemplateRefSchema.meta({ description: 'Instances template' }).exactOptional(),
    state: z
      .enum([
        'scaling-up',
        'scaling-down',
        'destroying',
        'creating',
        'suspended',
        'running',
        'updating',
      ])
      .meta({ description: 'Instance Pool state', readOnly: true })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Number of instances' })
      .exactOptional(),
    'ssh-key': SshKeyRefSchema.meta({ description: 'Instances SSH key' }).exactOptional(),
    'instance-prefix': z
      .string()
      .min(1)
      .max(30)
      .meta({
        description:
          'The instances created by the Instance Pool will be prefixed with this value (default: pool)',
      })
      .exactOptional(),
    'user-data': z
      .string()
      .min(1)
      .meta({ description: 'Instances Cloud-init user-data' })
      .exactOptional(),
    manager: ManagerSchema.meta({
      description: 'Instance Pool manager',
      readOnly: true,
    }).exactOptional(),
    instances: z
      .array(InstanceRefSchema)
      .meta({ description: 'Instances', readOnly: true })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.meta({
      description: 'Instance Pool Deploy Target',
    }).exactOptional(),
    'ipv6-enabled': z.boolean().meta({ description: 'Enable IPv6 for instances' }).exactOptional(),
    id: z.uuid().meta({ description: 'Instance Pool ID', readOnly: true }).exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Instances disk size in GiB' })
      .exactOptional(),
    'ssh-keys': z
      .array(SshKeyRefSchema)
      .meta({ description: 'Instances SSH keys' })
      .exactOptional(),
  })
  .meta({ description: 'Instance Pool' })

export type InstancePool = z.infer<typeof InstancePoolSchema>

export const LoadBalancerServiceHealthcheckSchema = z
  .object({
    mode: z
      .enum(['tcp', 'http', 'https'])
      .meta({ description: 'Healthcheck mode' })
      .exactOptional(),
    interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(5n).max(300n))
      .meta({
        description: 'Healthcheck interval (default: 10). Must be greater than or equal to Timeout',
      })
      .exactOptional(),
    uri: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: "An endpoint to use for the HTTP healthcheck, e.g. '/status'" })
      .exactOptional(),
    port: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: 'Healthcheck port' })
      .exactOptional(),
    timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(2n).max(60n))
      .meta({
        description:
          'Healthcheck timeout value (default: 2). Must be lower than or equal to Interval',
      })
      .exactOptional(),
    retries: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(20n))
      .meta({ description: 'Number of retries before considering a Service failed' })
      .exactOptional(),
    'tls-sni': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'SNI domain for HTTPS healthchecks' })
      .exactOptional(),
  })
  .meta({ description: 'Load Balancer Service healthcheck' })

export type LoadBalancerServiceHealthcheck = z.infer<typeof LoadBalancerServiceHealthcheckSchema>

export const LoadBalancerServerStatusSchema = z
  .object({
    'public-ip': z.ipv4().meta({ description: 'Backend server public IP' }).exactOptional(),
    status: z
      .enum(['failure', 'success'])
      .meta({ description: "Status of the instance's healthcheck" })
      .exactOptional(),
  })
  .meta({ description: 'Load Balancer Service status' })

export type LoadBalancerServerStatus = z.infer<typeof LoadBalancerServerStatusSchema>

export const LoadBalancerServiceSchema = z
  .object({
    description: z
      .string()
      .max(255)
      .meta({ description: 'Load Balancer Service description' })
      .exactOptional(),
    protocol: z
      .enum(['tcp', 'udp'])
      .meta({ description: 'Network traffic protocol' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Load Balancer Service name' })
      .exactOptional(),
    state: z
      .enum(['creating', 'deleting', 'running', 'updating', 'error'])
      .meta({ description: 'Load Balancer Service state', readOnly: true })
      .exactOptional(),
    'target-port': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({
        description:
          'Port on which the network traffic will be forwarded to on the receiving instance',
      })
      .exactOptional(),
    port: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: "Port exposed on the Load Balancer's public IP" })
      .exactOptional(),
    'instance-pool': InstancePoolSchema.meta({
      description: 'Instance Pool to forward network traffic to',
    }).exactOptional(),
    strategy: z
      .enum(['round-robin', 'maglev-hash', 'source-hash'])
      .meta({ description: 'Load balancing strategy' })
      .exactOptional(),
    healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
      description: 'Healthcheck configuration',
    }).exactOptional(),
    id: z.uuid().meta({ description: 'Load Balancer Service ID', readOnly: true }).exactOptional(),
    'healthcheck-status': z
      .array(LoadBalancerServerStatusSchema)
      .meta({ description: 'Healthcheck status per backend server', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Load Balancer Service' })

export type LoadBalancerService = z.infer<typeof LoadBalancerServiceSchema>

export const LoadBalancerSchema = z
  .object({
    id: z.uuid().meta({ description: 'Load Balancer ID', readOnly: true }).exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Load Balancer description' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }).exactOptional(),
    state: z
      .enum(['creating', 'migrated', 'deleting', 'running', 'migrating', 'error'])
      .meta({ description: 'Load Balancer state', readOnly: true })
      .exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Load Balancer creation date', readOnly: true })
      .exactOptional(),
    ip: z.ipv4().meta({ description: 'Load Balancer public IP', readOnly: true }).exactOptional(),
    services: z
      .array(LoadBalancerServiceSchema)
      .meta({ description: 'Load Balancer Services' })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Load Balancer Labels' }).exactOptional(),
  })
  .meta({ description: 'Load Balancer' })

export type LoadBalancer = z.infer<typeof LoadBalancerSchema>

export const SksClusterDeprecatedResourceSchema = z.object({
  group: z.string().exactOptional(),
  version: z.string().exactOptional(),
  resource: z.string().exactOptional(),
  subresource: z.string().exactOptional(),
  'removed-release': z.string().exactOptional(),
})

export type SksClusterDeprecatedResource = z.infer<typeof SksClusterDeprecatedResourceSchema>

export const ModelUsageCountersSchema = z
  .object({
    'output-uom': z
      .int()
      .min(0)
      .meta({
        description:
          'Total completion/output Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
      }),
    'input-uom': z
      .int()
      .min(0)
      .meta({
        description:
          'Total prompt/input Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
      }),
    'call-count': z
      .int()
      .min(1)
      .meta({ description: 'Number of inference calls in this flush window' }),
  })
  .meta({
    description: 'Accumulated Unit Of Measurement (UOM) counters for one model over a flush window',
  })

export type ModelUsageCounters = z.infer<typeof ModelUsageCountersSchema>

export const ApiKeyUsageEntrySchema = z
  .object({
    'organization-id': z.uuid().meta({ description: 'Organization that owns this API key' }),
    models: z
      .record(z.string(), ModelUsageCountersSchema)
      .meta({ description: 'Map of model-uuid to accumulated counters. Keys are model UUIDs.' }),
  })
  .meta({ description: 'Usage breakdown for one API key, grouped by model' })

export type ApiKeyUsageEntry = z.infer<typeof ApiKeyUsageEntrySchema>

export const EnableKmsKeyRotationRequestSchema = z.object({
  'rotation-period': z
    .int()
    .min(90)
    .max(2560)
    .default(365)
    .meta({ description: 'The number of days between each automatic key rotation.' })
    .exactOptional(),
})

export type EnableKmsKeyRotationRequest = z.infer<typeof EnableKmsKeyRotationRequestSchema>

export const ElasticIpHealthcheckSchema = z
  .object({
    'strikes-ok': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(20n))
      .meta({
        description: 'Number of attempts before considering the target healthy (default: 2)',
      })
      .exactOptional(),
    'tls-skip-verify': z.boolean().meta({ description: 'Skip TLS verification' }).exactOptional(),
    'tls-sni': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'An optional domain or subdomain to check TLS against' })
      .exactOptional(),
    'strikes-fail': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(20n))
      .meta({
        description: 'Number of attempts before considering the target unhealthy (default: 3)',
      })
      .exactOptional(),
    mode: z.enum(['tcp', 'http', 'https']).meta({ description: 'Health check mode' }),
    port: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: 'Health check port' }),
    uri: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: "An endpoint to use for the health check, for example '/status'" })
      .exactOptional(),
    interval: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(5n).max(300n))
      .meta({ description: 'Interval between the checks in seconds (default: 10)' })
      .exactOptional(),
    timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(2n).max(60n))
      .meta({ description: 'Health check timeout value in seconds (default: 2)' })
      .exactOptional(),
  })
  .meta({ description: 'Elastic IP address healthcheck' })

export type ElasticIpHealthcheck = z.infer<typeof ElasticIpHealthcheckSchema>

export const ElasticIpSchema = z
  .object({
    id: z.uuid().meta({ description: 'Elastic IP ID', readOnly: true }).exactOptional(),
    ip: z.string().meta({ description: 'Elastic IP address', readOnly: true }).exactOptional(),
    addressfamily: z
      .enum(['inet4', 'inet6'])
      .meta({ description: 'Elastic IP address family', readOnly: true })
      .exactOptional(),
    cidr: z.string().meta({ description: 'Elastic IP cidr', readOnly: true }).exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Elastic IP description' })
      .exactOptional(),
    healthcheck: ElasticIpHealthcheckSchema.meta({
      description: 'Elastic IP healthcheck',
    }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  })
  .meta({ description: 'Elastic IP' })

export type ElasticIp = z.infer<typeof ElasticIpSchema>

export const DomainNameSchema = z.string().min(1).max(253)

export type DomainName = z.infer<typeof DomainNameSchema>

export const CreateModelRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: 'Model name' }),
    'huggingface-token': z.string().meta({ description: 'Huggingface Token' }).exactOptional(),
  })
  .meta({ description: 'AI model' })

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const InferenceEngineVersionSchema = z
  .enum([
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
  .default('0.26.0')
  .meta({ description: 'Inference engine version' })

export type InferenceEngineVersion = z.infer<typeof InferenceEngineVersionSchema>

export const DbaasUserOpensearchSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'Opensearch username' }).exactOptional(),
    password: z.string().meta({ description: 'Opensearch password' }).exactOptional(),
  })
  .meta({ description: 'Opensearch User secrets' })

export type DbaasUserOpensearchSecrets = z.infer<typeof DbaasUserOpensearchSecretsSchema>

export const AccessKeyResourceSchema = z
  .object({
    domain: z.enum(['partner', 'sos']).meta({ description: 'Resource domain' }).exactOptional(),
    'resource-type': z
      .enum(['product', 'bucket'])
      .meta({ description: 'Resource type' })
      .exactOptional(),
    'resource-name': z.string().meta({ description: 'Resource name' }).exactOptional(),
  })
  .meta({ description: 'Access key resource' })

export type AccessKeyResource = z.infer<typeof AccessKeyResourceSchema>

export const RevealDeploymentApiKeyResponseSchema = z
  .object({ 'api-key': z.string().meta({ description: 'Inference endpoint authentication key' }) })
  .meta({ description: 'AI deployment inference endpoint authentication key' })

export type RevealDeploymentApiKeyResponse = z.infer<typeof RevealDeploymentApiKeyResponseSchema>

export const ReplicateKmsKeyRequestSchema = z.object({
  zone: z
    .string()
    .meta({ description: 'The targeted cloud zone where the KMS key should be replicated.' }),
})

export type ReplicateKmsKeyRequest = z.infer<typeof ReplicateKmsKeyRequestSchema>

export const JsonSchemaKafkaSchema = z.strictObject({
  sasl_oauthbearer_expected_audience: z
    .string()
    .regex(/^[^\r\n]*$/)
    .max(128)
    .meta({
      description:
        'The (optional) comma-delimited setting for the broker to use to verify that the JWT was issued for one of the expected audiences.',
    })
    .exactOptional(),
  group_max_session_timeout_ms: z
    .int()
    .min(0)
    .max(1800000)
    .meta({
      description:
        'The maximum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
      examples: [1800000],
    })
    .exactOptional(),
  log_flush_interval_messages: z
    .int()
    .min(1)
    .max(9223372036854776000)
    .meta({
      description:
        'The number of messages accumulated on a log partition before messages are flushed to disk',
      examples: [9223372036854776000],
    })
    .exactOptional(),
  sasl_oauthbearer_jwks_endpoint_url: z
    .string()
    .max(2048)
    .meta({
      description:
        'OIDC JWKS endpoint URL. By setting this the SASL SSL OAuth2/OIDC authentication is enabled. See also other options for SASL OAuth2/OIDC. ',
    })
    .exactOptional(),
  max_connections_per_ip: z
    .int()
    .min(256)
    .max(2147483647)
    .meta({
      description:
        'The maximum number of connections allowed from each ip address (defaults to 2147483647).',
    })
    .exactOptional(),
  sasl_oauthbearer_expected_issuer: z
    .string()
    .regex(/^[^\r\n]*$/)
    .max(128)
    .meta({
      description:
        'Optional setting for the broker to use to verify that the JWT was created by the expected issuer.',
    })
    .exactOptional(),
  log_index_size_max_bytes: z
    .int()
    .min(1048576)
    .max(104857600)
    .meta({ description: 'The maximum size in bytes of the offset index', examples: [10485760] })
    .exactOptional(),
  auto_create_topics_enable: z
    .boolean()
    .meta({ description: 'Enable auto creation of topics', examples: [true] })
    .exactOptional(),
  log_index_interval_bytes: z
    .int()
    .min(0)
    .max(104857600)
    .meta({
      description: 'The interval with which Kafka adds an entry to the offset index',
      examples: [4096],
    })
    .exactOptional(),
  replica_fetch_max_bytes: z
    .int()
    .min(1048576)
    .max(104857600)
    .meta({
      description:
        'The number of bytes of messages to attempt to fetch for each partition (defaults to 1048576). This is not an absolute maximum, if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made.',
    })
    .exactOptional(),
  num_partitions: z
    .int()
    .min(1)
    .max(1000)
    .meta({ description: 'Number of partitions for autocreated topics' })
    .exactOptional(),
  transaction_state_log_segment_bytes: z
    .int()
    .min(1048576)
    .max(2147483647)
    .meta({
      description:
        'The transaction topic segment bytes should be kept relatively small in order to facilitate faster log compaction and cache loads (defaults to 104857600 (100 mebibytes)).',
      examples: [104857600],
    })
    .exactOptional(),
  replica_fetch_response_max_bytes: z
    .int()
    .min(10485760)
    .max(1048576000)
    .meta({
      description:
        'Maximum bytes expected for the entire fetch response (defaults to 10485760). Records are fetched in batches, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made. As such, this is not an absolute maximum.',
    })
    .exactOptional(),
  log_message_timestamp_type: z
    .enum(['CreateTime', 'LogAppendTime'])
    .meta({
      description:
        'Define whether the timestamp in the message is message create time or log append time.',
    })
    .exactOptional(),
  connections_max_idle_ms: z
    .int()
    .min(1000)
    .max(3600000)
    .meta({
      description:
        'Idle connections timeout: the server socket processor threads close the connections that idle for longer than this.',
      examples: [540000],
    })
    .exactOptional(),
  log_flush_interval_ms: z
    .int()
    .min(0)
    .max(9223372036854776000)
    .meta({
      description:
        'The maximum time in ms that a message in any topic is kept in memory before flushed to disk. If not set, the value in log.flush.scheduler.interval.ms is used',
    })
    .exactOptional(),
  log_preallocate: z
    .boolean()
    .meta({ description: 'Should pre allocate file when create new segment?', examples: [false] })
    .exactOptional(),
  log_segment_delete_delay_ms: z
    .int()
    .min(0)
    .max(3600000)
    .meta({
      description: 'The amount of time to wait before deleting a file from the filesystem',
      examples: [60000],
    })
    .exactOptional(),
  message_max_bytes: z
    .int()
    .min(0)
    .max(100001200)
    .meta({
      description: 'The maximum size of message that the server can receive.',
      examples: [1048588],
    })
    .exactOptional(),
  group_initial_rebalance_delay_ms: z
    .int()
    .min(0)
    .max(300000)
    .meta({
      description:
        'The amount of time, in milliseconds, the group coordinator will wait for more consumers to join a new group before performing the first rebalance. A longer delay means potentially fewer rebalances, but increases the time until processing begins. The default value for this is 3 seconds. During development and testing it might be desirable to set this to 0 in order to not delay test execution time.',
      examples: [3000],
    })
    .exactOptional(),
  log_local_retention_bytes: z
    .int()
    .min(-2)
    .max(9223372036854776000)
    .meta({
      description:
        'The maximum size of local log segments that can grow for a partition before it gets eligible for deletion. If set to -2, the value of log.retention.bytes is used. The effective value should always be less than or equal to log.retention.bytes value.',
    })
    .exactOptional(),
  log_roll_jitter_ms: z
    .int()
    .min(0)
    .max(9223372036854776000)
    .meta({
      description:
        'The maximum jitter to subtract from logRollTimeMillis (in milliseconds). If not set, the value in log.roll.jitter.hours is used',
    })
    .exactOptional(),
  transaction_remove_expired_transaction_cleanup_interval_ms: z
    .int()
    .min(600000)
    .max(3600000)
    .meta({
      description:
        'The interval at which to remove transactions that have expired due to transactional.id.expiration.ms passing (defaults to 3600000 (1 hour)).',
      examples: [3600000],
    })
    .exactOptional(),
  transaction_partition_verification_enable: z
    .boolean()
    .meta({
      description:
        'Enable verification that checks that the partition has been added to the transaction before writing transactional records to the partition',
      examples: [true],
    })
    .exactOptional(),
  default_replication_factor: z
    .int()
    .min(1)
    .max(10)
    .meta({ description: 'Replication factor for autocreated topics' })
    .exactOptional(),
  log_roll_ms: z
    .int()
    .min(1)
    .max(9223372036854776000)
    .meta({
      description: 'The maximum time before a new log segment is rolled out (in milliseconds).',
    })
    .exactOptional(),
  producer_purgatory_purge_interval_requests: z
    .int()
    .min(10)
    .max(10000)
    .meta({
      description:
        'The purge interval (in number of requests) of the producer request purgatory(defaults to 1000).',
    })
    .exactOptional(),
  log_retention_bytes: z
    .int()
    .min(-1)
    .max(9223372036854776000)
    .meta({ description: 'The maximum size of the log before deleting messages' })
    .exactOptional(),
  min_insync_replicas: z
    .int()
    .min(1)
    .max(7)
    .meta({
      description:
        "When a producer sets acks to 'all' (or '-1'), min.insync.replicas specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful.",
      examples: [1],
    })
    .exactOptional(),
  compression_type: z
    .enum(['gzip', 'snappy', 'lz4', 'zstd', 'uncompressed', 'producer'])
    .meta({
      description:
        "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
    })
    .exactOptional(),
  log_message_timestamp_difference_max_ms: z
    .int()
    .min(0)
    .max(9223372036854776000)
    .meta({
      description:
        'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message',
    })
    .exactOptional(),
  log_local_retention_ms: z
    .int()
    .min(-2)
    .max(9223372036854776000)
    .meta({
      description:
        'The number of milliseconds to keep the local log segments before it gets eligible for deletion. If set to -2, the value of log.retention.ms is used. The effective value should always be less than or equal to log.retention.ms value.',
    })
    .exactOptional(),
  log_message_downconversion_enable: z
    .boolean()
    .meta({
      description:
        'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. ',
      examples: [true],
    })
    .exactOptional(),
  sasl_oauthbearer_sub_claim_name: z
    .string()
    .regex(/^[^\r\n]*$/)
    .max(128)
    .meta({
      description:
        'Name of the scope from which to extract the subject claim from the JWT. Defaults to sub.',
    })
    .exactOptional(),
  max_incremental_fetch_session_cache_slots: z
    .int()
    .min(1000)
    .max(10000)
    .meta({
      description:
        'The maximum number of incremental fetch sessions that the broker will maintain.',
      examples: [1000],
    })
    .exactOptional(),
  log_retention_hours: z
    .int()
    .min(-1)
    .max(2147483647)
    .meta({ description: 'The number of hours to keep a log file before deleting it' })
    .exactOptional(),
  group_min_session_timeout_ms: z
    .int()
    .min(0)
    .max(60000)
    .meta({
      description:
        'The minimum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
      examples: [6000],
    })
    .exactOptional(),
  socket_request_max_bytes: z
    .int()
    .min(10485760)
    .max(209715200)
    .meta({
      description: 'The maximum number of bytes in a socket request (defaults to 104857600).',
    })
    .exactOptional(),
  log_segment_bytes: z
    .int()
    .min(10485760)
    .max(1073741824)
    .meta({ description: 'The maximum size of a single log file' })
    .exactOptional(),
  'log-cleanup-and-compaction': z
    .object({
      log_cleaner_delete_retention_ms: z
        .int()
        .min(0)
        .max(315569260000)
        .meta({ description: 'How long are delete records retained?', examples: [86400000] })
        .exactOptional(),
      log_cleaner_max_compaction_lag_ms: z
        .int()
        .min(30000)
        .max(9223372036854776000)
        .meta({
          description:
            'The maximum amount of time message will remain uncompacted. Only applicable for logs that are being compacted',
        })
        .exactOptional(),
      log_cleaner_min_cleanable_ratio: z
        .number()
        .min(0.2)
        .max(0.9)
        .meta({
          description:
            'Controls log compactor frequency. Larger value means more frequent compactions but also more space wasted for logs. Consider setting log.cleaner.max.compaction.lag.ms to enforce compactions sooner, instead of setting a very high value for this option.',
          examples: [0.5],
        })
        .exactOptional(),
      log_cleaner_min_compaction_lag_ms: z
        .int()
        .min(0)
        .max(9223372036854776000)
        .meta({
          description:
            'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
        })
        .exactOptional(),
      log_cleanup_policy: z
        .enum(['delete', 'compact', 'compact,delete'])
        .meta({
          description: 'The default cleanup policy for segments beyond the retention window',
          examples: ['delete'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  offsets_retention_minutes: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({ description: 'Log retention window in minutes for offsets topic', examples: [10080] })
    .exactOptional(),
  log_retention_ms: z
    .int()
    .min(-1)
    .max(9223372036854776000)
    .meta({
      description:
        'The number of milliseconds to keep a log file before deleting it (in milliseconds), If not set, the value in log.retention.minutes is used. If set to -1, no time limit is applied.',
    })
    .exactOptional(),
})

export type JsonSchemaKafka = z.infer<typeof JsonSchemaKafkaSchema>

export const NvidiaMigProfileA3024gbSchema = z.enum([
  '1g.6gb',
  '1g.6gb+me',
  '2g.12gb',
  '2g.12gb+me',
  '4g.24gb',
])

export type NvidiaMigProfileA3024gb = z.infer<typeof NvidiaMigProfileA3024gbSchema>

export const NvidiaMigProfileRtxpro600096gbSchema = z.enum([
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

export type NvidiaMigProfileRtxpro600096gb = z.infer<typeof NvidiaMigProfileRtxpro600096gbSchema>

export const NvidiaMigProfileB300269gbSchema = z.enum([
  '1g.34gb',
  '1g.34gb+me',
  '1g.67gb',
  '2g.67gb',
  '3g.135gb',
  '4g.135gb',
  '7g.269gb',
])

export type NvidiaMigProfileB300269gb = z.infer<typeof NvidiaMigProfileB300269gbSchema>

export const NvidiaMigProfilesSchema = z
  .object({
    'a30.24gb': NvidiaMigProfileA3024gbSchema.meta({
      description: 'Nvidia A30 MIG Profile',
    }).exactOptional(),
    'rtxpro6000.96gb': NvidiaMigProfileRtxpro600096gbSchema.meta({
      description: 'Nvidia RTXPRO6000 MIG Profile',
    }).exactOptional(),
    'b300.269gb': NvidiaMigProfileB300269gbSchema.meta({
      description: 'Nvidia B300 MIG Profile',
    }).exactOptional(),
  })
  .meta({ description: 'Nvidia MIG Profiles enabled' })

export type NvidiaMigProfiles = z.infer<typeof NvidiaMigProfilesSchema>

export const DbaasExternalIntegrationSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the integration' }),
    'dest-endpoint-name': z
      .string()
      .meta({ description: 'External destination endpoint name' })
      .exactOptional(),
    'dest-endpoint-id': z
      .string()
      .meta({ description: 'External destination endpoint id' })
      .exactOptional(),
    'integration-id': z.uuid().meta({ description: 'Endpoint integration UUID' }).exactOptional(),
    status: z.string().meta({ description: 'Integration status' }).exactOptional(),
    'source-service-name': z.string().meta({ description: 'DBaaS source service name' }),
    'source-service-type': DbaasServiceTypeNameSchema.meta({ description: 'DBaaS service type' }),
    type: EnumExternalEndpointTypesSchema.meta({ description: 'Integration Type' }),
  })
  .meta({ description: 'Integrations with other services' })

export type DbaasExternalIntegration = z.infer<typeof DbaasExternalIntegrationSchema>

export const JsonSchemaPgSchema = z.strictObject({
  track_activity_query_size: z
    .int()
    .min(1024)
    .max(10240)
    .meta({
      description:
        'Specifies the number of bytes reserved to track the currently executing command for each active session. Changing this parameter causes a service restart.',
      examples: [1024],
    })
    .exactOptional(),
  timezone: z
    .string()
    .regex(/^[\w\/]*$/)
    .max(64)
    .meta({ description: 'PostgreSQL service timezone', examples: ['Europe/Helsinki'] })
    .exactOptional(),
  track_io_timing: z
    .enum(['off', 'on'])
    .meta({
      description:
        'Enables timing of database I/O calls. The default is `off`. When on, it will repeatedly query the operating system for the current time, which may cause significant overhead on some platforms.',
      examples: ['off'],
    })
    .exactOptional(),
  'pg_stat_monitor.pgsm_enable_query_plan': z
    .boolean()
    .meta({
      description:
        'Enables or disables query plan monitoring. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
      examples: [false],
    })
    .exactOptional(),
  max_files_per_process: z
    .int()
    .min(1000)
    .max(4096)
    .meta({
      description:
        'PostgreSQL maximum number of files that can be open per process. The default is `1000` (upstream default). Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  'pg_stat_monitor.pgsm_max_buckets': z
    .int()
    .min(1)
    .max(10)
    .meta({
      description:
        'Sets the maximum number of buckets. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
      examples: [10],
    })
    .exactOptional(),
  io_max_concurrency: z
    .int()
    .min(-1)
    .max(1024)
    .default(-1)
    .meta({
      description:
        'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  wal: z
    .object({
      max_slot_wal_keep_size: z
        .int()
        .min(-1)
        .max(2147483647)
        .meta({
          description:
            'PostgreSQL maximum WAL size (MB) reserved for replication slots. If `-1` is specified, replication slots may retain an unlimited amount of WAL files. The default is `-1` (upstream default). wal_keep_size minimum WAL size setting takes precedence over this.',
        })
        .exactOptional(),
      max_wal_senders: z
        .int()
        .min(20)
        .max(256)
        .meta({
          description:
            'PostgreSQL maximum WAL senders. The default is `20`. Changing this parameter causes a service restart.',
        })
        .exactOptional(),
      wal_sender_timeout: z
        .int()
        .min(0)
        .max(10800000)
        .meta({
          description:
            'Terminate replication connections that are inactive for longer than this amount of time, in milliseconds.',
        })
        .exactOptional(),
      wal_writer_delay: z
        .int()
        .min(10)
        .max(200)
        .meta({
          description:
            'WAL flush interval in milliseconds. The default is `200`. Setting this parameter to a lower value may negatively impact performance.',
          examples: [50],
        })
        .exactOptional(),
    })
    .exactOptional(),
  default_toast_compression: z
    .enum(['lz4', 'pglz'])
    .meta({
      description:
        'Specifies the default TOAST compression method for values of compressible columns. The default is `lz4`. Only available for PostgreSQL 14+.',
      examples: ['lz4'],
    })
    .exactOptional(),
  deadlock_timeout: z
    .int()
    .min(500)
    .max(1800000)
    .meta({
      description:
        'This is the amount of time, in milliseconds, to wait on a lock before checking to see if there is a deadlock condition. The default is `1000` (upstream default).',
      examples: [1000],
    })
    .exactOptional(),
  idle_in_transaction_session_timeout: z
    .int()
    .min(0)
    .max(604800000)
    .meta({
      description: 'Time out sessions with open transactions after this number of milliseconds',
    })
    .exactOptional(),
  max_pred_locks_per_transaction: z
    .int()
    .min(64)
    .max(5120)
    .meta({
      description:
        'PostgreSQL maximum predicate locks per transaction. The default is `64` (upstream default). Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  max_replication_slots: z
    .int()
    .min(8)
    .max(256)
    .meta({
      description:
        'PostgreSQL maximum replication slots. The default is `20`. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  max_sync_workers_per_subscription: z
    .int()
    .min(2)
    .max(8)
    .meta({
      description:
        'Maximum number of synchronization workers per subscription. The default is `2`.',
    })
    .exactOptional(),
  autovacuum: z
    .object({
      log_autovacuum_min_duration: z
        .int()
        .min(-1)
        .max(2147483647)
        .meta({
          description:
            'Causes each action executed by autovacuum to be logged if it ran for at least the specified number of milliseconds. Setting this to zero logs all autovacuum actions. Minus-one disables logging autovacuum actions. The default is `1000`.',
        })
        .exactOptional(),
      autovacuum_vacuum_cost_limit: z
        .int()
        .min(-1)
        .max(10000)
        .meta({
          description:
            'Specifies the cost limit value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_limit value will be used. The default is `-1` (upstream default).',
        })
        .exactOptional(),
      autovacuum_max_workers: z
        .int()
        .min(1)
        .max(20)
        .meta({
          description:
            'Specifies the maximum number of autovacuum processes (other than the autovacuum launcher) that may be running at any one time. The default is `3`. Changing this parameter causes a service restart.',
        })
        .exactOptional(),
      autovacuum_vacuum_threshold: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'Specifies the minimum number of updated or deleted tuples needed to trigger a VACUUM in any one table. The default is `50`.',
        })
        .exactOptional(),
      autovacuum_naptime: z
        .int()
        .min(1)
        .max(86400)
        .meta({
          description:
            'Specifies the minimum delay between autovacuum runs on any given database. The delay is measured in seconds. The default is `60`.',
        })
        .exactOptional(),
      autovacuum_vacuum_scale_factor: z
        .number()
        .min(0)
        .max(1)
        .meta({
          description:
            'Specifies a fraction of the table size to add to autovacuum_vacuum_threshold when deciding whether to trigger a VACUUM (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
        })
        .exactOptional(),
      autovacuum_vacuum_cost_delay: z
        .int()
        .min(-1)
        .max(100)
        .meta({
          description:
            'Specifies the cost delay value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_delay value will be used. The default is `2` (upstream default).',
        })
        .exactOptional(),
      autovacuum_analyze_scale_factor: z
        .number()
        .min(0)
        .max(1)
        .meta({
          description:
            'Specifies a fraction of the table size to add to autovacuum_analyze_threshold when deciding whether to trigger an ANALYZE (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
        })
        .exactOptional(),
      autovacuum_analyze_threshold: z
        .int()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'Specifies the minimum number of inserted, updated or deleted tuples needed to trigger an ANALYZE in any one table. The default is `50`.',
        })
        .exactOptional(),
      autovacuum_freeze_max_age: z
        .int()
        .min(200000000)
        .max(1500000000)
        .meta({
          description:
            "Specifies the maximum age (in transactions) that a table's pg_class.relfrozenxid field can attain before a VACUUM operation is forced to prevent transaction ID wraparound within the table. The system launches autovacuum processes to prevent wraparound even when autovacuum is otherwise disabled. Changing this parameter causes a service restart.",
          examples: [200000000],
        })
        .exactOptional(),
    })
    .exactOptional(),
  max_parallel_workers_per_gather: z
    .int()
    .min(0)
    .max(96)
    .meta({
      description:
        'Sets the maximum number of workers that can be started by a single Gather or Gather Merge node. The default is `2` (upstream default).',
    })
    .exactOptional(),
  io_combine_limit: z
    .int()
    .min(1)
    .max(32)
    .default(16)
    .meta({
      description:
        'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units. Version 17 and up only.',
    })
    .exactOptional(),
  password_encryption: z
    .enum(['md5', 'scram-sha-256'])
    .nullable()
    .meta({
      description: 'Chooses the algorithm for encrypting passwords.',
      examples: ['scram-sha-256'],
    })
    .exactOptional(),
  io_workers: z
    .int()
    .min(1)
    .max(32)
    .default(3)
    .meta({
      description:
        'EXPERIMENTAL: Number of IO worker processes, for io_method=worker. Version 18 and up only. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  'pg_partman_bgw.interval': z
    .int()
    .min(3600)
    .max(604800)
    .meta({
      description:
        "Sets the time interval in seconds to run pg_partman's scheduled tasks. The default is `3600`.",
      examples: [3600],
    })
    .exactOptional(),
  log_line_prefix: z
    .enum([
      "'pid=%p,user=%u,db=%d,app=%a,client=%h '",
      "'pid=%p,user=%u,db=%d,app=%a,client=%h,txid=%x,qid=%Q '",
      "'%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '",
      "'%m [%p] %q[user=%u,db=%d,app=%a] '",
    ])
    .meta({ description: 'Choose from one of the available log formats.' })
    .exactOptional(),
  log_temp_files: z
    .int()
    .min(-1)
    .max(2147483647)
    .meta({
      description:
        'Log statements for each temporary file created larger than this number of kilobytes, -1 disables',
    })
    .exactOptional(),
  max_locks_per_transaction: z
    .int()
    .min(64)
    .max(6400)
    .meta({
      description:
        'PostgreSQL maximum locks per transaction. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  track_commit_timestamp: z
    .enum(['off', 'on'])
    .meta({
      description:
        'Record commit time of transactions. Changing this parameter causes a service restart.',
      examples: ['off'],
    })
    .exactOptional(),
  track_functions: z
    .enum(['all', 'pl', 'none'])
    .meta({ description: 'Enables tracking of function call counts and time used.' })
    .exactOptional(),
  io_max_combine_limit: z
    .int()
    .min(1)
    .max(128)
    .default(16)
    .meta({
      description:
        'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units, and silently limits the user-settable parameter io_combine_limit. Version 18 and up only. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  io_method: z
    .enum(['worker', 'sync', 'io_uring'])
    .default('worker')
    .meta({
      description:
        'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  max_stack_depth: z
    .int()
    .min(2097152)
    .max(6291456)
    .meta({
      description:
        'Maximum depth of the stack in bytes. The default is `2097152` (upstream default).',
    })
    .exactOptional(),
  max_parallel_workers: z
    .int()
    .min(0)
    .max(96)
    .meta({
      description:
        'Sets the maximum number of workers that the system can support for parallel queries. The default is `8` (upstream default).',
    })
    .exactOptional(),
  'pg_partman_bgw.role': z
    .string()
    .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
    .max(64)
    .meta({
      description: "Controls which role to use for pg_partman's scheduled background tasks.",
      examples: ['myrolename'],
    })
    .exactOptional(),
  max_logical_replication_workers: z
    .int()
    .min(4)
    .max(256)
    .meta({
      description:
        'PostgreSQL maximum logical replication workers (taken from the pool of max_parallel_workers). The default is `4` (upstream default). Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  max_prepared_transactions: z
    .int()
    .min(0)
    .max(10000)
    .meta({
      description:
        'PostgreSQL maximum prepared transactions. The default is `0`. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  max_worker_processes: z
    .int()
    .min(8)
    .max(288)
    .meta({
      description:
        'Sets the maximum number of background processes that the system can support. The default is `8`. Changing this parameter causes a service restart.',
    })
    .exactOptional(),
  'pg_stat_statements.track': z
    .enum(['all', 'top', 'none'])
    .meta({
      description:
        'Controls which statements are counted. Specify top to track top-level statements (those issued directly by clients), all to also track nested statements (such as statements invoked within functions), or none to disable statement statistics collection. The default is `top`.',
    })
    .exactOptional(),
  temp_file_limit: z
    .int()
    .min(-1)
    .max(2147483647)
    .meta({
      description: 'PostgreSQL temporary file limit in KiB, -1 for unlimited',
      examples: [5000000],
    })
    .exactOptional(),
  log_error_verbosity: z
    .enum(['TERSE', 'DEFAULT', 'VERBOSE'])
    .meta({
      description:
        'Controls the amount of detail written in the server log for each message that is logged.',
    })
    .exactOptional(),
  log_min_duration_statement: z
    .int()
    .min(-1)
    .max(86400000)
    .meta({
      description:
        'Log statements that take more than this number of milliseconds to run, -1 disables',
    })
    .exactOptional(),
  max_standby_streaming_delay: z
    .int()
    .min(1)
    .max(43200000)
    .meta({
      description:
        'Max standby streaming delay in milliseconds. The default is `30000` (upstream default).',
    })
    .exactOptional(),
  jit: z
    .boolean()
    .meta({
      description: 'Controls system-wide use of Just-in-Time Compilation (JIT).',
      examples: [true],
    })
    .exactOptional(),
  max_standby_archive_delay: z
    .int()
    .min(1)
    .max(43200000)
    .meta({
      description:
        'Max standby archive delay in milliseconds. The default is `30000` (upstream default).',
    })
    .exactOptional(),
  'bg-writer': z
    .object({
      bgwriter_delay: z
        .int()
        .min(10)
        .max(10000)
        .meta({
          description:
            'Specifies the delay between activity rounds for the background writer in milliseconds. The default is `200`.',
          examples: [200],
        })
        .exactOptional(),
      bgwriter_flush_after: z
        .int()
        .min(0)
        .max(2048)
        .meta({
          description:
            'Whenever more than bgwriter_flush_after bytes have been written by the background writer, attempt to force the OS to issue these writes to the underlying storage. Specified in kilobytes. Setting of 0 disables forced writeback. The default is `512`.',
          examples: [512],
        })
        .exactOptional(),
      bgwriter_lru_maxpages: z
        .int()
        .min(0)
        .max(1073741823)
        .meta({
          description:
            'In each round, no more than this many buffers will be written by the background writer. Setting this to zero disables background writing. The default is `100`.',
          examples: [100],
        })
        .exactOptional(),
      bgwriter_lru_multiplier: z
        .number()
        .min(0)
        .max(10)
        .meta({
          description:
            'The average recent need for new buffers is multiplied by bgwriter_lru_multiplier to arrive at an estimate of the number that will be needed during the next round, (up to bgwriter_lru_maxpages). 1.0 represents a “just in time” policy of writing exactly the number of buffers predicted to be needed. Larger values provide some cushion against spikes in demand, while smaller values intentionally leave writes to be done by server processes. The default is `2.0`.',
          examples: [2],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type JsonSchemaPg = z.infer<typeof JsonSchemaPgSchema>

export const DnsDomainSchema = z
  .object({
    id: z.uuid().meta({ description: 'DNS domain ID', readOnly: true }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'DNS domain creation date', readOnly: true })
      .exactOptional(),
    'unicode-name': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'DNS domain unicode name' })
      .exactOptional(),
  })
  .meta({ description: 'DNS domain' })

export type DnsDomain = z.infer<typeof DnsDomainSchema>

export const SksKubeconfigRequestSchema = z
  .object({
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({
        description: 'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
      }),
    groups: z
      .array(z.string())
      .meta({
        description:
          'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
      }),
  })
  .meta({ description: 'Kubeconfig request for a SKS cluster' })

export type SksKubeconfigRequest = z.infer<typeof SksKubeconfigRequestSchema>

export const JsonSchemaMysqlSchema = z.strictObject({
  net_write_timeout: z
    .int()
    .min(1)
    .max(3600)
    .meta({
      description:
        'The number of seconds to wait for a block to be written to a connection before aborting the write.',
      examples: [30],
    })
    .exactOptional(),
  internal_tmp_mem_storage_engine: z
    .enum(['TempTable', 'MEMORY'])
    .meta({
      description: 'The storage engine for in-memory internal temporary tables.',
      examples: ['TempTable'],
    })
    .exactOptional(),
  sql_mode: z
    .string()
    .regex(/^[A-Z_]*(,[A-Z_]+)*$/)
    .max(1024)
    .meta({
      description:
        'Global SQL mode. Set to empty to use MySQL server defaults. When creating a new service and not setting this field Aiven default SQL mode (strict, SQL standard compliant) will be assigned.',
      examples: ['ANSI,TRADITIONAL'],
    })
    .exactOptional(),
  information_schema_stats_expiry: z
    .int()
    .min(900)
    .max(31536000)
    .meta({
      description: 'The time, in seconds, before cached statistics expire',
      examples: [86400],
    })
    .exactOptional(),
  sort_buffer_size: z
    .int()
    .min(32768)
    .max(1073741824)
    .meta({
      description: 'Sort buffer size in bytes for ORDER BY optimization. Default is 262144 (256K)',
      examples: [262144],
    })
    .exactOptional(),
  innodb_thread_concurrency: z
    .int()
    .min(0)
    .max(1000)
    .meta({
      description:
        'Defines the maximum number of threads permitted inside of InnoDB. Default is 0 (infinite concurrency - no limit)',
      examples: [10],
    })
    .exactOptional(),
  innodb_write_io_threads: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description:
        'The number of I/O threads for write operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
      examples: [10],
    })
    .exactOptional(),
  innodb_ft_min_token_size: z
    .int()
    .min(0)
    .max(16)
    .meta({
      description:
        'Minimum length of words that are stored in an InnoDB FULLTEXT index. Changing this parameter will lead to a restart of the MySQL service.',
      examples: [3],
    })
    .exactOptional(),
  innodb_change_buffer_max_size: z
    .int()
    .min(0)
    .max(50)
    .meta({
      description:
        'Maximum size for the InnoDB change buffer, as a percentage of the total size of the buffer pool. Default is 25',
      examples: [30],
    })
    .exactOptional(),
  innodb_flush_neighbors: z
    .int()
    .min(0)
    .max(2)
    .meta({
      description:
        'Specifies whether flushing a page from the InnoDB buffer pool also flushes other dirty pages in the same extent (default is 1): 0 - dirty pages in the same extent are not flushed, 1 - flush contiguous dirty pages in the same extent, 2 - flush dirty pages in the same extent',
      examples: [0],
    })
    .exactOptional(),
  tmp_table_size: z
    .int()
    .min(1048576)
    .max(1073741824)
    .meta({
      description:
        'Limits the size of internal in-memory tables. Also set max_heap_table_size. Default is 16777216 (16M)',
      examples: [16777216],
    })
    .exactOptional(),
  slow_query_log: z
    .boolean()
    .meta({
      description:
        'Slow query log enables capturing of slow queries. Setting slow_query_log to false also truncates the mysql.slow_log table. Default is off',
      examples: [true],
    })
    .exactOptional(),
  connect_timeout: z
    .int()
    .min(2)
    .max(3600)
    .meta({
      description:
        'The number of seconds that the mysqld server waits for a connect packet before responding with Bad handshake',
      examples: [10],
    })
    .exactOptional(),
  log_output: z
    .enum(['INSIGHTS', 'INSIGHTS,TABLE', 'NONE', 'TABLE'])
    .meta({
      description:
        'The slow log output destination when slow_query_log is ON. To enable MySQL AI Insights, choose INSIGHTS. To use MySQL AI Insights and the mysql.slow_log table at the same time, choose INSIGHTS,TABLE. To only use the mysql.slow_log table, choose TABLE. To silence slow logs, choose NONE.',
      examples: ['INSIGHTS'],
    })
    .exactOptional(),
  net_read_timeout: z
    .int()
    .min(1)
    .max(3600)
    .meta({
      description:
        'The number of seconds to wait for more data from a connection before aborting the read.',
      examples: [30],
    })
    .exactOptional(),
  innodb_lock_wait_timeout: z
    .int()
    .min(1)
    .max(3600)
    .meta({
      description:
        'The length of time in seconds an InnoDB transaction waits for a row lock before giving up. Default is 120.',
      examples: [50],
    })
    .exactOptional(),
  wait_timeout: z
    .int()
    .min(1)
    .max(2147483)
    .meta({
      description:
        'The number of seconds the server waits for activity on a noninteractive connection before closing it.',
      examples: [28800],
    })
    .exactOptional(),
  innodb_rollback_on_timeout: z
    .boolean()
    .meta({
      description:
        'When enabled a transaction timeout causes InnoDB to abort and roll back the entire transaction. Changing this parameter will lead to a restart of the MySQL service.',
      examples: [true],
    })
    .exactOptional(),
  group_concat_max_len: z
    .int()
    .min(4)
    .max(18446744073709552000)
    .meta({
      description: 'The maximum permitted result length in bytes for the GROUP_CONCAT() function.',
      examples: [1024],
    })
    .exactOptional(),
  net_buffer_length: z
    .int()
    .min(1024)
    .max(1048576)
    .meta({
      description:
        'Start sizes of connection buffer and result buffer. Default is 16384 (16K). Changing this parameter will lead to a restart of the MySQL service.',
      examples: [16384],
    })
    .exactOptional(),
  innodb_print_all_deadlocks: z
    .boolean()
    .meta({
      description:
        'When enabled, information about all deadlocks in InnoDB user transactions is recorded in the error log. Disabled by default.',
      examples: [true],
    })
    .exactOptional(),
  innodb_online_alter_log_max_size: z
    .int()
    .min(65536)
    .max(1099511627776)
    .meta({
      description:
        'The upper limit in bytes on the size of the temporary log files used during online DDL operations for InnoDB tables.',
      examples: [134217728],
    })
    .exactOptional(),
  interactive_timeout: z
    .int()
    .min(30)
    .max(604800)
    .meta({
      description:
        'The number of seconds the server waits for activity on an interactive connection before closing it.',
      examples: [3600],
    })
    .exactOptional(),
  innodb_log_buffer_size: z
    .int()
    .min(1048576)
    .max(4294967295)
    .meta({
      description:
        'The size in bytes of the buffer that InnoDB uses to write to the log files on disk.',
      examples: [16777216],
    })
    .exactOptional(),
  max_allowed_packet: z
    .int()
    .min(102400)
    .max(1073741824)
    .meta({
      description:
        'Size of the largest message in bytes that can be received by the server. Default is 67108864 (64M)',
      examples: [67108864],
    })
    .exactOptional(),
  max_heap_table_size: z
    .int()
    .min(1048576)
    .max(1073741824)
    .meta({
      description:
        'Limits the size of internal in-memory tables. Also set tmp_table_size. Default is 16777216 (16M)',
      examples: [16777216],
    })
    .exactOptional(),
  innodb_ft_server_stopword_table: z
    .string()
    .regex(/^.+\/.+$/)
    .max(1024)
    .nullable()
    .meta({
      description:
        'This option is used to specify your own InnoDB FULLTEXT index stopword list for all InnoDB tables.',
      examples: ['db_name/table_name'],
    })
    .exactOptional(),
  innodb_read_io_threads: z
    .int()
    .min(1)
    .max(64)
    .meta({
      description:
        'The number of I/O threads for read operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
      examples: [10],
    })
    .exactOptional(),
  sql_require_primary_key: z
    .boolean()
    .meta({
      description:
        'Require primary key to be defined for new tables or old tables modified with ALTER TABLE and fail if missing. It is recommended to always have primary keys because various functionality may break if any large table is missing them.',
      examples: [true],
    })
    .exactOptional(),
  default_time_zone: z
    .string()
    .regex(/^([-+][\d:]*|[\w\/]*)$/)
    .min(2)
    .max(100)
    .meta({
      description:
        "Default server time zone as an offset from UTC (from -12:00 to +12:00), a time zone name, or 'SYSTEM' to use the MySQL server default.",
      examples: ['+03:00'],
    })
    .exactOptional(),
  long_query_time: z
    .number()
    .min(0)
    .max(3600)
    .meta({
      description:
        'The slow_query_logs work as SQL statements that take more than long_query_time seconds to execute. Default is 10s',
      examples: [10],
    })
    .exactOptional(),
})

export type JsonSchemaMysql = z.infer<typeof JsonSchemaMysqlSchema>

export const DbaasPgDatabaseNameSchema = z.string().min(1).max(63)

export type DbaasPgDatabaseName = z.infer<typeof DbaasPgDatabaseNameSchema>

export const DbaasPgTargetVersionsSchema = z.enum(['14', '17', '15', '18', '13', '16'])

export type DbaasPgTargetVersions = z.infer<typeof DbaasPgTargetVersionsSchema>

export const ZoneNameSchema = z.enum([
  'ch-dk-2',
  'de-muc-1',
  'ch-gva-2',
  'at-vie-1',
  'de-fra-1',
  'bg-sof-1',
  'at-vie-2',
  'hr-zag-1',
])

export type ZoneName = z.infer<typeof ZoneNameSchema>

export const InstanceTypeSchema = z
  .object({
    id: z.uuid().meta({ description: 'Instance type ID', readOnly: true }).exactOptional(),
    size: z
      .enum([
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
      ])
      .meta({ description: 'Instance type size', readOnly: true })
      .exactOptional(),
    family: z
      .enum([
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
      ])
      .meta({ description: 'Instance type family', readOnly: true })
      .exactOptional(),
    cpus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'CPU count', readOnly: true })
      .exactOptional(),
    gpus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'GPU count', readOnly: true })
      .exactOptional(),
    authorized: z
      .boolean()
      .meta({ description: 'Requires authorization or publicly available', readOnly: true })
      .exactOptional(),
    memory: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Available memory', readOnly: true })
      .exactOptional(),
    zones: z
      .array(ZoneNameSchema)
      .meta({ description: 'Instance Type available zones', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Compute instance type' })

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const JsonSchemaPgbouncerSchema = z
  .object({
    min_pool_size: z
      .int()
      .min(0)
      .max(10000)
      .default(0)
      .meta({ examples: [0] })
      .exactOptional(),
    ignore_startup_parameters: z
      .array(z.enum(['extra_float_digits', 'search_path']))
      .max(32)
      .meta({ examples: [['extra_float_digits', 'search_path']] })
      .exactOptional(),
    server_lifetime: z
      .int()
      .min(60)
      .max(86400)
      .default(3600)
      .meta({ examples: [3600] })
      .exactOptional(),
    autodb_pool_mode: z
      .enum(['transaction', 'session', 'statement'])
      .default('transaction')
      .meta({ examples: ['session'] })
      .exactOptional(),
    server_idle_timeout: z
      .int()
      .min(0)
      .max(86400)
      .default(600)
      .meta({ examples: [600] })
      .exactOptional(),
    autodb_max_db_connections: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ examples: [0] })
      .exactOptional(),
    max_prepared_statements: z
      .int()
      .min(0)
      .max(3000)
      .default(100)
      .meta({ examples: [100] })
      .exactOptional(),
    server_reset_query_always: z
      .boolean()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    autodb_pool_size: z
      .int()
      .min(0)
      .max(10000)
      .default(0)
      .meta({ examples: [0] })
      .exactOptional(),
    autodb_idle_timeout: z
      .int()
      .min(0)
      .max(86400)
      .default(3600)
      .meta({ examples: [3600] })
      .exactOptional(),
  })
  .meta({ description: 'System-wide settings for pgbouncer.' })

export type JsonSchemaPgbouncer = z.infer<typeof JsonSchemaPgbouncerSchema>

export const IamServicePolicyRuleSchema = z.object({
  action: z.enum(['allow', 'deny']).exactOptional(),
  expression: z.string().exactOptional(),
  resources: z.array(z.string()).exactOptional(),
})

export type IamServicePolicyRule = z.infer<typeof IamServicePolicyRuleSchema>

export const IamAssumeRolePolicySchema = z
  .object({
    rules: z
      .array(IamServicePolicyRuleSchema)
      .meta({ description: 'IAM Assume Role Policy rules' })
      .exactOptional(),
  })
  .meta({ description: 'Assume Role Policy' })

export type IamAssumeRolePolicy = z.infer<typeof IamAssumeRolePolicySchema>

export const IamServicePolicySchema = z.object({
  type: z.enum(['rules', 'allow', 'deny']).exactOptional(),
  rules: z.array(IamServicePolicyRuleSchema).exactOptional(),
})

export type IamServicePolicy = z.infer<typeof IamServicePolicySchema>

export const IamPolicySchema = z
  .object({
    'default-service-strategy': z
      .enum(['allow', 'deny'])
      .meta({ description: 'IAM default service strategy' }),
    services: z.record(z.string(), IamServicePolicySchema).meta({ description: 'IAM services' }),
  })
  .meta({ description: 'Policy' })

export type IamPolicy = z.infer<typeof IamPolicySchema>

export const IamRoleSchema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'IAM Role description' })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'IAM Role Labels' }).exactOptional(),
    permissions: z
      .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IAM Role permissions' })
      .exactOptional(),
    'assume-role-policy': IamAssumeRolePolicySchema.meta({
      description: 'IAM Assume Role Policy',
    }).exactOptional(),
    editable: z.boolean().meta({ description: 'IAM Role mutability' }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'IAM Role name' }).exactOptional(),
    'max-session-ttl': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
      .exactOptional(),
    policy: IamPolicySchema.meta({ description: 'IAM Role Policy' }).exactOptional(),
    id: z.uuid().meta({ description: 'IAM Role ID', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'IAM Role' })

export type IamRole = z.infer<typeof IamRoleSchema>

export const UserSchema = z
  .object({
    sso: z.boolean().meta({ description: 'SSO enabled' }).exactOptional(),
    'two-factor-authentication': z
      .boolean()
      .meta({ description: 'Two Factor Authentication enabled' })
      .exactOptional(),
    email: z.string().meta({ description: 'User Email', readOnly: true }),
    id: z.uuid().meta({ description: 'User ID', readOnly: true }).exactOptional(),
    role: IamRoleSchema.meta({ description: 'IAM Role' }),
    pending: z
      .boolean()
      .meta({
        description: 'True if the user has not yet created an Exoscale account',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'User' })

export type User = z.infer<typeof UserSchema>

export const DbaasMysqlDatabaseNameSchema = z.string().min(1).max(64)

export type DbaasMysqlDatabaseName = z.infer<typeof DbaasMysqlDatabaseNameSchema>

export const DbaasServiceMysqlSchema = z.object({
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      uri: z.array(z.string()).exactOptional(),
      params: z.array(z.record(z.string(), z.string())).exactOptional(),
      standby: z.array(z.string()).exactOptional(),
    })
    .meta({ description: 'MySQL connection information properties' })
    .exactOptional(),
  'backup-schedule': z
    .object({
      'backup-hour': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(23n))
        .meta({
          description:
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
        })
        .exactOptional(),
      'backup-minute': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(59n))
        .meta({
          description:
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Backup schedule' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  databases: z
    .array(DbaasMysqlDatabaseNameSchema)
    .meta({ description: 'List of MySQL databases' })
    .exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
    .exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  'mysql-settings': JsonSchemaMysqlSchema.meta({
    description: 'MySQL-specific settings',
  }).exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  version: z.string().meta({ description: 'MySQL version' }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  users: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        authentication: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'List of service users' })
    .exactOptional(),
  'binlog-retention-period': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().positive())
    .meta({
      description:
        'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
    })
    .exactOptional(),
})

export type DbaasServiceMysql = z.infer<typeof DbaasServiceMysqlSchema>

export const JsonSchemaKafkaRestSchema = z.strictObject({
  producer_compression_type: z
    .enum(['gzip', 'snappy', 'lz4', 'zstd', 'none'])
    .meta({
      description:
        "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
    })
    .exactOptional(),
  name_strategy_validation: z
    .boolean()
    .default(true)
    .meta({
      description:
        'If true, validate that given schema is registered under expected subject name by the used name strategy when producing messages.',
    })
    .exactOptional(),
  name_strategy: z
    .enum(['topic_name', 'record_name', 'topic_record_name'])
    .default('topic_name')
    .meta({ description: 'Name strategy to use when selecting subject for storing schemas' })
    .exactOptional(),
  consumer_enable_auto_commit: z
    .boolean()
    .default(true)
    .meta({
      description:
        "If true the consumer's offset will be periodically committed to Kafka in the background",
    })
    .exactOptional(),
  producer_acks: z
    .enum(['all', '-1', '0', '1'])
    .default('1')
    .meta({
      description:
        "The number of acknowledgments the producer requires the leader to have received before considering a request complete. If set to 'all' or '-1', the leader will wait for the full set of in-sync replicas to acknowledge the record.",
    })
    .exactOptional(),
  consumer_request_max_bytes: z
    .int()
    .min(0)
    .max(671088640)
    .default(67108864)
    .meta({
      description:
        'Maximum number of bytes in unencoded message keys and values by a single request',
    })
    .exactOptional(),
  producer_max_request_size: z
    .int()
    .min(0)
    .max(2147483647)
    .default(1048576)
    .meta({
      description:
        'The maximum size of a request in bytes. Note that Kafka broker can also cap the record batch size.',
    })
    .exactOptional(),
  simpleconsumer_pool_size_max: z
    .int()
    .min(10)
    .max(250)
    .default(25)
    .meta({ description: 'Maximum number of SimpleConsumers that can be instantiated per broker' })
    .exactOptional(),
  producer_linger_ms: z
    .int()
    .min(0)
    .max(5000)
    .default(0)
    .meta({ description: 'Wait for up to the given delay to allow batching records together' })
    .exactOptional(),
  consumer_request_timeout_ms: z
    .union([z.literal(1000), z.literal(15000), z.literal(30000)])
    .default(1000)
    .meta({
      description:
        'The maximum total time to wait for messages for a request if the maximum number of messages has not yet been reached',
    })
    .exactOptional(),
})

export type JsonSchemaKafkaRest = z.infer<typeof JsonSchemaKafkaRestSchema>

export const EnumKafkaAuthMethodSchema = z.enum(['certificate', 'sasl'])

export type EnumKafkaAuthMethod = z.infer<typeof EnumKafkaAuthMethodSchema>

export const DbaasServiceKafkaSchema = z.object({
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'authentication-methods': z
    .object({
      certificate: z
        .boolean()
        .meta({ description: 'Whether certificate/SSL authentication is enabled' })
        .exactOptional(),
      sasl: z
        .boolean()
        .meta({ description: 'Whether SASL authentication is enabled' })
        .exactOptional(),
    })
    .meta({ description: 'Kafka authentication methods' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      nodes: z.array(z.string()).exactOptional(),
      'access-cert': z.string().exactOptional(),
      'access-key': z.string().exactOptional(),
      'connect-uri': z.string().exactOptional(),
      'rest-uri': z.string().exactOptional(),
      'registry-uri': z.string().exactOptional(),
    })
    .meta({ description: 'Kafka connection information properties' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'kafka-rest-enabled': z
    .boolean()
    .meta({ description: 'Whether Kafka REST is enabled' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  'kafka-connect-enabled': z
    .boolean()
    .meta({ description: 'Whether Kafka Connect is enabled' })
    .exactOptional(),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({
      description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
    })
    .exactOptional(),
  'schema-registry-settings': JsonSchemaSchemaRegistrySchema.meta({
    description: 'Schema Registry configuration',
  }).exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'kafka-rest-settings': JsonSchemaKafkaRestSchema.meta({
    description: 'Kafka REST configuration',
  }).exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  'kafka-connect-settings': JsonSchemaKafkaConnectSchema.meta({
    description: 'Kafka Connect configuration values',
  }).exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        'kafka-authentication-method': EnumKafkaAuthMethodSchema.meta({
          description:
            "Kafka authentication method. This is a value specific to the 'kafka' service component",
        }).exactOptional(),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'kafka-settings': JsonSchemaKafkaSchema.meta({
    description: 'Kafka-specific settings',
  }).exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  'schema-registry-enabled': z
    .boolean()
    .meta({ description: 'Whether Schema-Registry is enabled' })
    .exactOptional(),
  version: z.string().meta({ description: 'Kafka version' }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  users: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        'access-cert': z.string().exactOptional(),
        'access-cert-expiry': z.iso.datetime({ offset: true }).exactOptional(),
        'access-key': z.string().exactOptional(),
      }),
    )
    .meta({ description: 'List of service users' })
    .exactOptional(),
})

export type DbaasServiceKafka = z.infer<typeof DbaasServiceKafkaSchema>

export const RouteSchema = z
  .object({
    id: z.uuid().meta({ description: 'Route ID' }).exactOptional(),
    kind: z.enum(['Subnet', 'Vpc']).meta({ description: 'Route kind' }).exactOptional(),
    description: z.string().max(4096).meta({ description: 'Route description' }).exactOptional(),
    destination: z.string().meta({ description: 'Route destination CIDR' }).exactOptional(),
    target: z.string().meta({ description: 'Route target' }).exactOptional(),
  })
  .meta({ description: 'Route' })

export type Route = z.infer<typeof RouteSchema>

export const JsonSchemaValkeySchema = z.object({
  ssl: z.boolean().default(true).exactOptional(),
  lfu_log_factor: z.int().min(0).max(100).default(10).exactOptional(),
  frequent_snapshots: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When enabled, Valkey will create frequent local RDB snapshots. When disabled, Valkey will only take RDB snapshots when a backup is created, based on the backup schedule. This setting is ignored when `valkey_persistence` is set to `off`.',
    })
    .exactOptional(),
  maxmemory_policy: z
    .enum([
      'noeviction',
      'allkeys-lru',
      'volatile-lru',
      'allkeys-random',
      'volatile-random',
      'volatile-ttl',
      'volatile-lfu',
      'allkeys-lfu',
    ])
    .nullable()
    .default('noeviction')
    .exactOptional(),
  io_threads: z
    .int()
    .min(1)
    .max(32)
    .meta({
      description:
        'Set Valkey IO thread count. Changing this will cause a restart of the Valkey service.',
      examples: [1],
    })
    .exactOptional(),
  lfu_decay_time: z.int().min(1).max(120).default(1).exactOptional(),
  pubsub_client_output_buffer_limit: z
    .int()
    .min(32)
    .max(512)
    .meta({
      description:
        'Set output buffer limit for pub / sub clients in MB. The value is the hard limit, the soft limit is 1/4 of the hard limit. When setting the limit, be mindful of the available memory in the selected service plan.',
      examples: [64],
    })
    .exactOptional(),
  active_expire_effort: z
    .int()
    .min(1)
    .max(10)
    .default(1)
    .meta({
      description:
        'Valkey reclaims expired keys both when accessed and in the background. The background process scans for expired keys to free memory. Increasing the active-expire-effort setting (default 1, max 10) uses more CPU to reclaim expired keys faster, reducing memory usage but potentially increasing latency.',
    })
    .exactOptional(),
  notify_keyspace_events: z
    .string()
    .regex(/^[KEg\$lshzxentdmA]*$/)
    .max(32)
    .default('')
    .exactOptional(),
  persistence: z
    .enum(['off', 'rdb'])
    .meta({
      description:
        "When persistence is 'rdb', Valkey does RDB dumps each 10 minutes if any key is changed. Also RDB dumps are done according to backup schedule for backup purposes. When persistence is 'off', no RDB dumps and backups are done, so data can be lost at any moment if service is restarted for any reason, or if service is powered off. Also service can't be forked.",
    })
    .exactOptional(),
  timeout: z.int().min(0).max(31536000).default(300).exactOptional(),
  acl_channels_default: z
    .enum(['allchannels', 'resetchannels'])
    .meta({
      description:
        "Determines default pub/sub channels' ACL for new users if ACL is not supplied. When this option is not defined, all_channels is assumed to keep backward compatibility. This option doesn't affect Valkey configuration acl-pubsub-default.",
    })
    .exactOptional(),
  number_of_databases: z
    .int()
    .min(1)
    .max(128)
    .meta({
      description:
        'Set number of Valkey databases. Changing this will cause a restart of the Valkey service.',
      examples: [16],
    })
    .exactOptional(),
})

export type JsonSchemaValkey = z.infer<typeof JsonSchemaValkeySchema>

export const DbaasEndpointExternalPrometheusOutputSchema = z.object({
  name: z.string().meta({ description: 'External integration endpoint name' }).exactOptional(),
  type: EnumExternalEndpointTypesSchema.meta({
    description: 'External integration endpoint type',
  }).exactOptional(),
  id: z.uuid().meta({ description: 'External integration endpoint id' }).exactOptional(),
  settings: z
    .object({
      'basic-auth-username': z
        .string()
        .regex(/^[a-z0-9\-@_]{5,32}$/)
        .min(5)
        .max(32)
        .meta({ description: 'Prometheus basic authentication username' })
        .exactOptional(),
    })
    .meta({ description: 'External integration Prometheus configuration' })
    .exactOptional(),
})

export type DbaasEndpointExternalPrometheusOutput = z.infer<
  typeof DbaasEndpointExternalPrometheusOutputSchema
>

export const DbaasUserPasswordSchema = z.string().min(8).max(256)

export type DbaasUserPassword = z.infer<typeof DbaasUserPasswordSchema>

export const KeyRotationConfigSchema = z.object({
  'manual-count': z
    .int()
    .meta({
      description:
        "Total running tally of manual key rotation tasks executed by users over this key resource's lifecycle.",
    }),
  automatic: z
    .boolean()
    .meta({
      description:
        'When set to true, dictates that the system automatically rotates material periodically.',
    }),
  'rotation-period': z
    .int()
    .meta({
      description:
        'The set frequency period (measured in days) for triggers monitoring auto-rotation loops.',
    }),
  'next-at': z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Scheduled deadline calculation pinpointing the next automated rotational iteration target date.',
    }),
})

export type KeyRotationConfig = z.infer<typeof KeyRotationConfigSchema>

export const DisableKmsKeyRotationResponseSchema = z.object({ rotation: KeyRotationConfigSchema })

export type DisableKmsKeyRotationResponse = z.infer<typeof DisableKmsKeyRotationResponseSchema>

export const DbaasClickhouseRolePrivilegeSchema = z.object({
  name: DbaasUserUsernameSchema.meta({ description: 'Access type' }),
  database: z.string().meta({ description: 'Database' }).exactOptional(),
  table: z.string().meta({ description: 'Table' }).exactOptional(),
  'grant-option': z.boolean().exactOptional(),
  column: z.string().meta({ description: 'Column' }).exactOptional(),
  'is-partial-revoke': z.boolean().exactOptional(),
})

export type DbaasClickhouseRolePrivilege = z.infer<typeof DbaasClickhouseRolePrivilegeSchema>

export const ReplicaFailureSchema = z.object({
  'attempted-watermark': z
    .int()
    .meta({
      description: 'The target sync sequence watermark that triggered the replication failure.',
    }),
  error: z
    .string()
    .meta({
      description:
        'A descriptive message containing error logs or system details regarding the sync failure.',
    }),
  'failed-at': z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC timestamp showing exactly when the replication sync window failed.',
    }),
})

export type ReplicaFailure = z.infer<typeof ReplicaFailureSchema>

export const EnvMetadataEntrySchema = z.object({
  value: z.string().meta({ description: 'Value' }).exactOptional(),
  amount: z.number().meta({ description: 'Amount' }).exactOptional(),
  unit: z.string().meta({ description: 'Unit' }).exactOptional(),
})

export type EnvMetadataEntry = z.infer<typeof EnvMetadataEntrySchema>

export const EnvProductSchema = z.object({
  value: z.string().meta({ description: 'Value' }).exactOptional(),
  metadata: z.array(EnvMetadataEntrySchema).meta({ description: 'Metadata' }).exactOptional(),
  impacts: z.array(EnvImpactIndicatorSchema).meta({ description: 'Impacts' }).exactOptional(),
})

export type EnvProduct = z.infer<typeof EnvProductSchema>

export const QuotaSchema = z
  .object({
    resource: z.string().meta({ description: 'Resource Name' }).exactOptional(),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Resource Usage' })
      .exactOptional(),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Resource Limit. -1 for Unlimited' })
      .exactOptional(),
  })
  .meta({ description: 'Organization Quota' })

export type Quota = z.infer<typeof QuotaSchema>

export const SksAuditInitialBackoffSchema = z.string().min(1).max(10)

export type SksAuditInitialBackoff = z.infer<typeof SksAuditInitialBackoffSchema>

export const DbaasPgPoolNameSchema = z.string().min(1).max(63)

export type DbaasPgPoolName = z.infer<typeof DbaasPgPoolNameSchema>

export const EnumDatadogSiteSchema = z.enum([
  'us3.datadoghq.com',
  'ddog-gov.com',
  'datadoghq.eu',
  'us5.datadoghq.com',
  'ap1.datadoghq.com',
  'datadoghq.com',
])

export type EnumDatadogSite = z.infer<typeof EnumDatadogSiteSchema>

export const SksNodepoolTaintSchema = z
  .object({
    value: z.string().min(1).max(255).meta({ description: 'Nodepool taint value' }),
    effect: z
      .enum(['NoExecute', 'NoSchedule', 'PreferNoSchedule'])
      .meta({ description: 'Nodepool taint effect' }),
  })
  .meta({ description: 'Nodepool taint' })

export type SksNodepoolTaint = z.infer<typeof SksNodepoolTaintSchema>

export const DeployTargetSchema = z
  .object({
    id: z.uuid().meta({ description: 'Deploy Target ID' }),
    name: z.string().min(1).max(255).meta({ description: 'Deploy Target name' }).exactOptional(),
    type: z.enum(['edge', 'dedicated']).meta({ description: 'Deploy Target type' }).exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Deploy Target description' })
      .exactOptional(),
  })
  .meta({ description: 'Deploy target' })

export type DeployTarget = z.infer<typeof DeployTargetSchema>

export const RevisionStampSchema = z.object({
  at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The timestamp recording exactly when this specific revision iteration occurred.',
    }),
  seq: z
    .int()
    .min(0)
    .meta({
      description:
        'Monotonically increasing sequencing value utilized for optimistic concurrency control locks.',
    }),
})

export type RevisionStamp = z.infer<typeof RevisionStampSchema>

export const TemplateSchema = z
  .object({
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({
        description: 'Template with Qemu Guest Agent installed for application consistent snapshot',
      })
      .exactOptional(),
    maintainer: z
      .string()
      .meta({ description: 'Template maintainer', readOnly: true })
      .exactOptional(),
    description: z.string().max(255).meta({ description: 'Template description' }).exactOptional(),
    'ssh-key-enabled': z
      .boolean()
      .meta({ description: 'Enable SSH key-based login' })
      .exactOptional(),
    family: z.string().meta({ description: 'Template family', readOnly: true }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Template name' }).exactOptional(),
    'default-user': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Template default user' })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Template size' })
      .exactOptional(),
    'password-enabled': z
      .boolean()
      .meta({ description: 'Enable password-based login' })
      .exactOptional(),
    build: z.string().meta({ description: 'Template build', readOnly: true }).exactOptional(),
    checksum: z.string().meta({ description: 'Template MD5 checksum' }).exactOptional(),
    'boot-mode': z
      .enum(['legacy', 'uefi'])
      .meta({ description: 'Boot mode (default: legacy)' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Template ID', readOnly: true }).exactOptional(),
    zones: z.array(ZoneNameSchema).meta({ description: 'Zones availability' }).exactOptional(),
    url: z.string().meta({ description: 'Template source URL' }).exactOptional(),
    version: z.string().meta({ description: 'Template version', readOnly: true }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Template creation date', readOnly: true })
      .exactOptional(),
    visibility: z
      .enum(['private', 'public'])
      .meta({ description: 'Template visibility', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Instance template' })

export type Template = z.infer<typeof TemplateSchema>

export const SshKeySchema = z
  .object({
    name: z.string().min(1).max(255).meta({ description: 'SSH key name' }).exactOptional(),
    fingerprint: z
      .string()
      .meta({ description: 'SSH key fingerprint', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'SSH key' })

export type SshKey = z.infer<typeof SshKeySchema>

export const SnapshotRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Snapshot ID' }).exactOptional() })
  .meta({ description: 'Snapshot reference' })

export type SnapshotRef = z.infer<typeof SnapshotRefSchema>

export const InstanceSchema = z
  .object({
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({ description: 'Indicates if the instance will take application-consistent snapshots' })
      .exactOptional(),
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .meta({ description: 'Instance Anti-affinity Groups' })
      .exactOptional(),
    'public-ip-assignment': PublicIpAssignmentSchema.meta({
      description: 'Instance public IP assignment',
    }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .meta({ description: 'Instance Security Groups' })
      .exactOptional(),
    'elastic-ips': z
      .array(ElasticIpRefSchema)
      .meta({ description: 'Instance Elastic IPs' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
    'instance-type': InstanceTypeSchema.meta({ description: 'Instance Type' }).exactOptional(),
    'private-networks': z
      .array(
        z
          .object({
            id: z.uuid().meta({ description: 'Private Network ID' }).exactOptional(),
            'mac-address': z
              .string()
              .meta({ description: 'Private Network MAC address' })
              .exactOptional(),
          })
          .meta({ description: 'Private Network' }),
      )
      .meta({ description: 'Instance Private Networks' })
      .exactOptional(),
    template: TemplateSchema.meta({ description: 'Instance Template' }).exactOptional(),
    state: InstanceStateSchema.meta({
      description: 'Instance state',
      readOnly: true,
    }).exactOptional(),
    'secureboot-enabled': z
      .boolean()
      .meta({ description: 'Indicates if the instance has secure boot enabled' })
      .exactOptional(),
    'ssh-key': SshKeySchema.meta({ description: 'Instance SSH Key' }).exactOptional(),
    'user-data': z
      .string()
      .min(1)
      .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
      .exactOptional(),
    'mac-address': z
      .string()
      .meta({ description: 'Instance MAC address', readOnly: true })
      .exactOptional(),
    manager: ManagerSchema.meta({
      description: 'Instance manager',
      readOnly: true,
    }).exactOptional(),
    'tpm-enabled': z
      .boolean()
      .meta({ description: 'Indicates if the instance has tpm enabled' })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.meta({
      description: 'Instance Deploy Target',
    }).exactOptional(),
    'ipv6-address': z
      .string()
      .meta({ description: 'Instance IPv6 address', readOnly: true })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Instance ID', readOnly: true }).exactOptional(),
    snapshots: z
      .array(SnapshotRefSchema)
      .meta({ description: 'Instance Snapshots' })
      .exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Instance disk size in GiB' })
      .exactOptional(),
    'disk-encrypted': z
      .boolean()
      .meta({
        description: 'Indicates if the root volume of the instance is encrypted',
        readOnly: true,
      })
      .exactOptional(),
    'ssh-keys': z.array(SshKeySchema).meta({ description: 'Instance SSH Keys' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Instance creation date', readOnly: true })
      .exactOptional(),
    'public-ip': z
      .ipv4()
      .meta({ description: 'Instance public IPv4 address', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Instance' })

export type Instance = z.infer<typeof InstanceSchema>

export const SnapshotSchema = z
  .object({
    id: z.uuid().meta({ description: 'Snapshot ID', readOnly: true }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Snapshot name' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Snapshot creation date', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['snapshotting', 'deleted', 'exporting', 'ready', 'deleting', 'error', 'exported'])
      .meta({ description: 'Snapshot state' })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Snapshot size in GiB', readOnly: true })
      .exactOptional(),
    export: z
      .object({
        'presigned-url': z
          .string()
          .meta({ description: 'Exported snapshot disk file pre-signed URL' })
          .exactOptional(),
        md5sum: z
          .string()
          .meta({ description: 'Exported snapshot disk file MD5 checksum' })
          .exactOptional(),
      })
      .meta({ description: 'Exported snapshot information' })
      .exactOptional(),
    instance: InstanceSchema.meta({ description: 'Compute Instance snapshotted' }).exactOptional(),
    'application-consistent': z
      .boolean()
      .meta({
        description:
          'Indicates whether the snapshot was taken using an application-consistent method',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Snapshot' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const DbaasClickhouseGrantedRoleSchema = z.object({
  name: z.string().meta({ description: 'Granted role name' }),
  uuid: z.string().exactOptional(),
  'is-default': z.boolean().exactOptional(),
  'with-admin-option': z.boolean().exactOptional(),
})

export type DbaasClickhouseGrantedRole = z.infer<typeof DbaasClickhouseGrantedRoleSchema>

export const DbaasClickhouseRoleSchema = z.object({
  name: DbaasUserUsernameSchema.meta({ description: 'Role name' }),
  uuid: z.string().exactOptional(),
  privileges: z.array(DbaasClickhouseRolePrivilegeSchema).exactOptional(),
  'granted-roles': z.array(DbaasClickhouseGrantedRoleSchema).exactOptional(),
})

export type DbaasClickhouseRole = z.infer<typeof DbaasClickhouseRoleSchema>

export const DbaasClickhouseRolesSchema = z.object({
  roles: z.array(DbaasClickhouseRoleSchema).exactOptional(),
})

export type DbaasClickhouseRoles = z.infer<typeof DbaasClickhouseRolesSchema>

export const ListVpcEntrySchema = z
  .object({
    id: z.uuid().meta({ description: 'VPC ID' }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'VPC name' }).exactOptional(),
    description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'VPC creation date' })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  })
  .meta({ description: 'VPC' })

export type ListVpcEntry = z.infer<typeof ListVpcEntrySchema>

export const DbaasEndpointRsyslogSecretsSchema = z.object({
  ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
  cert: z
    .string()
    .max(16384)
    .meta({ description: 'PEM encoded client certificate' })
    .exactOptional(),
  key: z.string().max(16384).meta({ description: 'PEM encoded client key' }).exactOptional(),
})

export type DbaasEndpointRsyslogSecrets = z.infer<typeof DbaasEndpointRsyslogSecretsSchema>

export const DbaasUserKafkaSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'Kafka username' }).exactOptional(),
    password: z.string().meta({ description: 'Kafka password' }).exactOptional(),
    'access-cert': z.string().meta({ description: 'Kafka certificate' }).exactOptional(),
    'access-cert-expiry': z.iso.datetime({ offset: true }).exactOptional(),
    'access-key': z.string().meta({ description: 'Kafka access key' }).exactOptional(),
  })
  .meta({ description: 'Kafka User secrets' })

export type DbaasUserKafkaSecrets = z.infer<typeof DbaasUserKafkaSecretsSchema>

export const DbaasEndpointPrometheusSecretsSchema = z.object({
  'basic-auth-password': z
    .string()
    .min(8)
    .max(64)
    .meta({ description: 'Prometheus basic authentication password' })
    .exactOptional(),
})

export type DbaasEndpointPrometheusSecrets = z.infer<typeof DbaasEndpointPrometheusSecretsSchema>

export const IamApiKeySchema = z
  .object({
    name: z.string().meta({ description: 'IAM API Key name' }).exactOptional(),
    key: z.string().meta({ description: 'IAM API Key' }).exactOptional(),
    'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }).exactOptional(),
  })
  .meta({ description: 'IAM API Key' })

export type IamApiKey = z.infer<typeof IamApiKeySchema>

export const EventSchema = z
  .object({
    'iam-user': UserSchema.meta({ description: 'Details about the IAM User' }).exactOptional(),
    'request-id': z.string().meta({ description: 'Operation unique identifier' }).exactOptional(),
    'iam-role': IamRoleSchema.meta({ description: 'Details about the IAM Role' }).exactOptional(),
    zone: z.string().meta({ description: 'Operation targeted zone' }).exactOptional(),
    'get-params': z
      .object({})
      .meta({ description: 'Query string parameters (free form map)' })
      .exactOptional(),
    'body-params': z
      .object({})
      .meta({ description: 'Body parameters (free form map)' })
      .exactOptional(),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Operation HTTP status' })
      .exactOptional(),
    'source-ip': z.string().meta({ description: 'Client IP address' }).exactOptional(),
    'iam-api-key': IamApiKeySchema.meta({
      description: 'Details about the IAM API Key',
    }).exactOptional(),
    uri: z.string().meta({ description: 'Operation request URI' }).exactOptional(),
    'elapsed-ms': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Operation processing time' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time at which the event happened, millisecond resolution' })
      .exactOptional(),
    'path-params': z
      .object({})
      .meta({ description: 'URI path parameters (free form map)' })
      .exactOptional(),
    handler: z.string().meta({ description: 'Operation handler name' }).exactOptional(),
    message: z.string().meta({ description: 'Operation message' }).exactOptional(),
  })
  .meta({ description: 'A notable Mutation Event which happened on the infrastructure' })

export type Event = z.infer<typeof EventSchema>

export const ImpactBreakdownSchema = z.object({
  impact: z.record(z.string(), ImpactValueWithUnitSchema),
  zones: z.record(z.string(), ZoneImpactSchema),
})

export type ImpactBreakdown = z.infer<typeof ImpactBreakdownSchema>

export const DbaasKafkaSchemaRegistryAclEntrySchema = z.object({
  id: DbaasKafkaAclIdSchema.meta({ description: 'Kafka ACL ID' }).exactOptional(),
  username: z.string().min(1).max(64).meta({ description: 'Kafka username or username pattern' }),
  resource: z
    .string()
    .min(1)
    .max(249)
    .meta({ description: 'Kafka Schema Registry name or pattern' }),
  permission: z
    .enum(['schema_registry_read', 'schema_registry_write'])
    .meta({ description: 'Kafka Schema Registry permission' }),
})

export type DbaasKafkaSchemaRegistryAclEntry = z.infer<
  typeof DbaasKafkaSchemaRegistryAclEntrySchema
>

export const EnumMysqlAuthenticationPluginSchema = z.enum([
  'caching_sha2_password',
  'mysql_native_password',
])

export type EnumMysqlAuthenticationPlugin = z.infer<typeof EnumMysqlAuthenticationPluginSchema>

export const GenerateDataKeyResponseSchema = z.object({
  plaintext: z
    .string()
    .meta({
      description:
        'The Base64-encoded raw symmetric data key payload. Expose only securely during active application setups.',
    }),
  ciphertext: z
    .string()
    .meta({
      description:
        'The identical symmetric data key, returned safely wrapped/encrypted using the designated root parent KMS key.',
    }),
})

export type GenerateDataKeyResponse = z.infer<typeof GenerateDataKeyResponseSchema>

export const AccessKeyOperationSchema = z
  .object({
    operation: z.string().meta({ description: 'Name of the operation' }).exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the operation' })
      .exactOptional(),
  })
  .meta({ description: 'Access key operation' })

export type AccessKeyOperation = z.infer<typeof AccessKeyOperationSchema>

export const RevealAiApiKeyResponseSchema = z
  .object({ value: z.string().meta({ description: 'Plaintext AI API key value' }) })
  .meta({ description: 'Reveal AI API key response' })

export type RevealAiApiKeyResponse = z.infer<typeof RevealAiApiKeyResponseSchema>

export const AccessKeySchema = z
  .object({
    name: z.string().meta({ description: 'IAM Access Key name' }).exactOptional(),
    key: z.string().meta({ description: 'IAM Access Key' }).exactOptional(),
    secret: z
      .string()
      .meta({ description: 'IAM Access Key Secret', readOnly: true })
      .exactOptional(),
    type: z
      .enum(['restricted', 'unrestricted'])
      .meta({ description: 'IAM Access Key type', readOnly: true })
      .exactOptional(),
    version: z.enum(['v2', 'v1']).meta({ description: 'IAM Access Key version' }).exactOptional(),
    tags: z.array(z.string()).meta({ description: 'IAM Access Key tags' }).exactOptional(),
    operations: z
      .array(z.string())
      .meta({ description: 'IAM Access Key operations' })
      .exactOptional(),
    resources: z
      .array(AccessKeyResourceSchema)
      .meta({ description: 'IAM Access Key Resources' })
      .exactOptional(),
  })
  .meta({ description: 'IAM Access Key' })

export type AccessKey = z.infer<typeof AccessKeySchema>

export const DbaasClickhouseUserRoleSchema = z.object({
  default: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  uuid: z.uuid().exactOptional(),
  'with-admin-option': z.boolean().exactOptional(),
})

export type DbaasClickhouseUserRole = z.infer<typeof DbaasClickhouseUserRoleSchema>

export const ListAiApiKeysResponseSchema = z
  .object({ 'ai-api-keys': z.array(ListAiApiKeysResponseEntrySchema) })
  .meta({
    description: 'List of AI API keys',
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
  })

export type ListAiApiKeysResponse = z.infer<typeof ListAiApiKeysResponseSchema>

export const DbaasClickhouseUserAclConfigSchema = z.object({
  username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
  uuid: z.uuid().exactOptional(),
  roles: z.array(DbaasClickhouseUserRoleSchema).exactOptional(),
  privileges: z.array(DbaasClickhouseUserPrivilegeSchema).exactOptional(),
})

export type DbaasClickhouseUserAclConfig = z.infer<typeof DbaasClickhouseUserAclConfigSchema>

export const InstanceTypeEntrySchema = z
  .object({
    family: z.string().meta({ description: 'GPU family name' }),
    authorized: z
      .boolean()
      .meta({
        description: 'Whether this instance type is authorized based on server availability',
      }),
  })
  .meta({ description: 'Instance type with authorization status' })

export type InstanceTypeEntry = z.infer<typeof InstanceTypeEntrySchema>

export const ListAiInstanceTypesResponseSchema = z
  .object({ 'instance-types': z.array(InstanceTypeEntrySchema) })
  .meta({ description: 'List of available instance types with authorization status' })

export type ListAiInstanceTypesResponse = z.infer<typeof ListAiInstanceTypesResponseSchema>

export const DbaasEndpointOpensearchSecretsSchema = z.object({
  ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
})

export type DbaasEndpointOpensearchSecrets = z.infer<typeof DbaasEndpointOpensearchSecretsSchema>

export const ErrorResponseSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'An absolute or relative URI reference pointing to human-readable documentation concerning the specific problem type encountered.',
      }),
    title: z
      .string()
      .meta({
        description:
          'A brief summary defining the class of failure, optimal for quick user interface groupings.',
      }),
    status: z.int().min(100).max(599),
    detail: z
      .string()
      .meta({
        description:
          'A highly contextual, readable explanation breaking down explicitly what triggered this error scenario.',
      }),
  })
  .meta({ description: 'RFC 9457 Problem Details error response' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const JsonSchemaPglookoutSchema = z
  .object({
    max_failover_replication_time_lag: z
      .int()
      .min(10)
      .max(9223372036854776000)
      .default(60)
      .meta({
        description:
          'Number of seconds of master unavailability before triggering database failover to standby',
      })
      .exactOptional(),
  })
  .meta({ description: 'System-wide settings for pglookout.' })

export type JsonSchemaPglookout = z.infer<typeof JsonSchemaPglookoutSchema>

export const DbaasEndpointOpensearchInputUpdateSchema = z.object({
  settings: z
    .object({
      ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
      url: z
        .string()
        .min(12)
        .max(2048)
        .meta({ description: 'OpenSearch connection URL' })
        .exactOptional(),
      'index-prefix': z
        .string()
        .regex(/^[a-z0-9][a-z0-9-_.]+$/)
        .min(1)
        .max(1000)
        .meta({ description: 'OpenSearch index prefix' })
        .exactOptional(),
      'index-days-max': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(10000n))
        .meta({ description: 'Maximum number of days of logs to keep' })
        .exactOptional(),
      timeout: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(10n).max(120n))
        .meta({ description: 'OpenSearch request timeout limit' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointOpensearchInputUpdate = z.infer<
  typeof DbaasEndpointOpensearchInputUpdateSchema
>

export const SuccessResponseSchema = z.object({
  status: z.enum(['success', 'target-registered', 'already-applied']).default('success'),
})

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>

export const OrgConsumptionQuotaResponseSchema = z
  .object({
    'quota-uom-per-minute': z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Per-org Unit Of Measurement (UOM) consumption quota response' })

export type OrgConsumptionQuotaResponse = z.infer<typeof OrgConsumptionQuotaResponseSchema>

export const SksAuditUpdateSchema = z
  .object({
    endpoint: SksAuditEndpointSchema.meta({ description: 'Target Webserver URL' }).exactOptional(),
    'bearer-token': SksAuditBearerTokenSchema.meta({ description: 'Bearer token' }).exactOptional(),
    'initial-backoff': SksAuditInitialBackoffSchema.meta({
      description: "Initial backoff (default '10s')",
    }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Enable or Disable Kubernetes Audit' })
      .exactOptional(),
  })
  .meta({ description: 'Kubernetes Audit parameters' })

export type SksAuditUpdate = z.infer<typeof SksAuditUpdateSchema>

export const UpdateDeploymentRequestSchema = z
  .object({
    'inference-engine-version': InferenceEngineVersionSchema.exactOptional(),
    name: z.string().min(1).meta({ description: 'Deployment name' }).exactOptional(),
    'inference-engine-parameters': z
      .array(z.string())
      .meta({ description: 'Optional extra inference engine server CLI args' })
      .exactOptional(),
  })
  .meta({ description: 'Update AI deployment' })

export type UpdateDeploymentRequest = z.infer<typeof UpdateDeploymentRequestSchema>

export const DbaasKafkaAclsSchema = z.object({
  'topic-acl': z.array(DbaasKafkaTopicAclEntrySchema).exactOptional(),
  'schema-registry-acl': z.array(DbaasKafkaSchemaRegistryAclEntrySchema).exactOptional(),
})

export type DbaasKafkaAcls = z.infer<typeof DbaasKafkaAclsSchema>

export const RateLimitedSchema = z
  .object({
    error: z.string().meta({ description: 'The error message' }).exactOptional(),
    retry_after: z
      .number()
      .meta({ description: 'The time in seconds to wait before the next request' })
      .exactOptional(),
  })
  .meta({ description: 'Rate Limit' })

export type RateLimited = z.infer<typeof RateLimitedSchema>

export const DbaasDatabaseNameSchema = z.string().min(1).max(40)

export type DbaasDatabaseName = z.infer<typeof DbaasDatabaseNameSchema>

export const EnumPgPoolModeSchema = z.enum(['transaction', 'statement', 'session'])

export type EnumPgPoolMode = z.infer<typeof EnumPgPoolModeSchema>

export const DbaasPgPoolUsernameSchema = z.string().min(1).max(64)

export type DbaasPgPoolUsername = z.infer<typeof DbaasPgPoolUsernameSchema>

export const JsonSchemaTimescaledbSchema = z
  .object({
    max_background_workers: z
      .int()
      .min(1)
      .max(4096)
      .default(16)
      .meta({
        description:
          'The number of background workers for timescaledb operations. You should configure this setting to the sum of your number of databases and the total number of concurrent background workers you want running at any given point in time. Changing this parameter causes a service restart.',
        examples: [8],
      })
      .exactOptional(),
  })
  .meta({ description: 'System-wide settings for the timescaledb extension' })

export type JsonSchemaTimescaledb = z.infer<typeof JsonSchemaTimescaledbSchema>

export const EnumPgSynchronousReplicationSchema = z.enum(['quorum', 'off'])

export type EnumPgSynchronousReplication = z.infer<typeof EnumPgSynchronousReplicationSchema>

export const DbaasServicePgSchema = z.object({
  'pgbouncer-settings': JsonSchemaPgbouncerSchema.meta({
    description: 'PGBouncer connection pooling settings',
  }).exactOptional(),
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      uri: z.array(z.string()).exactOptional(),
      params: z.array(z.record(z.string(), z.string())).exactOptional(),
      standby: z.array(z.string()).exactOptional(),
      syncing: z.array(z.string()).exactOptional(),
    })
    .meta({ description: 'PG connection information properties' })
    .exactOptional(),
  'backup-schedule': z
    .object({
      'backup-hour': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(23n))
        .meta({
          description:
            'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
        })
        .exactOptional(),
      'backup-minute': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(59n))
        .meta({
          description:
            'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Backup schedule' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  'connection-pools': z
    .array(
      z.object({
        'connection-uri': z.string().meta({ description: 'Connection URI for the DB pool' }),
        database: DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
        mode: EnumPgPoolModeSchema.meta({ description: 'PGBouncer pool mode' }),
        name: DbaasPgPoolNameSchema.meta({ description: 'Connection pool name' }),
        size: DbaasPgPoolSizeSchema.meta({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }),
        username: DbaasPgPoolUsernameSchema.meta({ description: 'Pool username' }),
      }),
    )
    .meta({ description: 'PostgreSQL PGBouncer connection pools' })
    .exactOptional(),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'timescaledb-settings': JsonSchemaTimescaledbSchema.meta({
    description: 'TimescaleDB extension configuration values',
  }).exactOptional(),
  databases: z
    .array(DbaasDatabaseNameSchema)
    .meta({ description: 'List of PostgreSQL databases' })
    .exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
    .exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  'pgaudit-settings': JsonSchemaPgauditSchema.meta({
    description: 'PGAudit settings',
  }).exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  'synchronous-replication': EnumPgSynchronousReplicationSchema.meta({
    description:
      'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
  }).exactOptional(),
  'pglookout-settings': JsonSchemaPglookoutSchema.meta({
    description: 'PGLookout settings',
  }).exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  version: z.string().meta({ description: 'PostgreSQL version' }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  'work-mem': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1024n))
    .meta({
      description:
        'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
    })
    .exactOptional(),
  'shared-buffers-percentage': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(20n).max(60n))
    .meta({
      description:
        'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
    })
    .exactOptional(),
  'pg-settings': JsonSchemaPgSchema.meta({
    description: 'PostgreSQL-specific settings',
  }).exactOptional(),
  'max-connections': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().positive())
    .meta({ description: 'Maximum number of connections allowed to an instance' })
    .exactOptional(),
  users: z
    .array(
      z
        .object({
          type: z.string().meta({ description: 'Account type' }),
          username: z.string().meta({ description: 'Account username' }),
          password: z
            .string()
            .meta({
              description:
                'Account password. A missing field indicates a user overridden password.',
            })
            .exactOptional(),
          'allow-replication': z.boolean().exactOptional(),
        })
        .meta({ description: 'List of service users' }),
    )
    .meta({ description: 'List of service users' })
    .exactOptional(),
})

export type DbaasServicePg = z.infer<typeof DbaasServicePgSchema>

export const EncryptRequestSchema = z.object({
  'encryption-context': z
    .string()
    .nullable()
    .meta({
      description:
        'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
    })
    .exactOptional(),
  plaintext: z
    .string()
    .meta({ description: 'The Base64-encoded plaintext data you wish to encrypt.' }),
})

export type EncryptRequest = z.infer<typeof EncryptRequestSchema>

export const EnvImpactReportSchema = z.object({
  metadata: z.array(EnvMetadataEntrySchema).meta({ description: 'Metadata' }).exactOptional(),
  products: z.array(EnvProductSchema).meta({ description: 'Products' }).exactOptional(),
})

export type EnvImpactReport = z.infer<typeof EnvImpactReportSchema>

export const SksOidcSchema = z
  .object({
    'client-id': z.string().min(1).max(255).meta({ description: 'OpenID client ID' }),
    'issuer-url': z.string().min(1).max(255).meta({ description: 'OpenID provider URL' }),
    'username-claim': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'JWT claim to use as the user name' })
      .exactOptional(),
    'username-prefix': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Prefix prepended to username claims' })
      .exactOptional(),
    'groups-claim': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: "JWT claim to use as the user's group" })
      .exactOptional(),
    'groups-prefix': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Prefix prepended to group claims' })
      .exactOptional(),
    'required-claim': z
      .record(z.string(), z.string())
      .meta({ description: 'A key value map that describes a required claim in the ID Token' })
      .exactOptional(),
  })
  .meta({ description: 'SKS Cluster OpenID config map' })

export type SksOidc = z.infer<typeof SksOidcSchema>

export const DbaasTaskSchema = z.object({
  id: z.uuid().exactOptional(),
  'create-time': z.iso.datetime({ offset: true }).exactOptional(),
  result: z.string().exactOptional(),
  'result-codes': z
    .array(z.object({ code: z.string().exactOptional(), dbname: z.string().exactOptional() }))
    .exactOptional(),
  success: z.boolean().exactOptional(),
  'task-type': z.string().exactOptional(),
})

export type DbaasTask = z.infer<typeof DbaasTaskSchema>

export const DbaasEndpointRsyslogOptionalFieldsSchema = z.object({
  server: z
    .string()
    .min(4)
    .max(255)
    .meta({ description: 'Rsyslog server IP address or hostname' })
    .exactOptional(),
  port: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(65535n))
    .meta({ description: 'Rsyslog server port' })
    .exactOptional(),
  tls: z.boolean().meta({ description: 'Require TLS' }).exactOptional(),
  format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }).exactOptional(),
  logline: z
    .string()
    .regex(/^[ -~\t]+$/)
    .min(1)
    .max(512)
    .meta({ description: 'Custom syslog message format' })
    .exactOptional(),
  sd: z
    .string()
    .max(1024)
    .meta({ description: 'Structured data block for log message' })
    .exactOptional(),
  'max-message-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(2048n).max(2147483647n))
    .meta({ description: 'Rsyslog max message size' })
    .exactOptional(),
})

export type DbaasEndpointRsyslogOptionalFields = z.infer<
  typeof DbaasEndpointRsyslogOptionalFieldsSchema
>

export const OperationSchema = z
  .object({
    id: z.uuid().meta({ description: 'Operation ID', readOnly: true }).exactOptional(),
    reason: z
      .enum([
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
      ])
      .meta({ description: 'Operation failure reason', readOnly: true })
      .exactOptional(),
    reference: z
      .object({
        id: z.uuid().meta({ description: 'Reference ID' }).exactOptional(),
        link: z
          .string()
          .meta({ description: 'Link to the referenced resource', readOnly: true })
          .exactOptional(),
        command: z.string().meta({ description: 'Command name' }).exactOptional(),
      })
      .meta({ description: 'Related resource reference', readOnly: true })
      .exactOptional(),
    message: z.string().meta({ description: 'Operation message', readOnly: true }).exactOptional(),
    state: z
      .enum(['failure', 'pending', 'success', 'timeout'])
      .meta({ description: 'Operation status', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Operation' })

export type Operation = z.infer<typeof OperationSchema>

export const IamApiKeyCreatedSchema = z
  .object({
    name: z.string().meta({ description: 'IAM API Key name' }).exactOptional(),
    key: z.string().meta({ description: 'IAM API Key' }).exactOptional(),
    secret: z.string().meta({ description: 'IAM API Key Secret', readOnly: true }).exactOptional(),
    'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }).exactOptional(),
  })
  .meta({ description: 'IAM API Key' })

export type IamApiKeyCreated = z.infer<typeof IamApiKeyCreatedSchema>

export const GetDeploymentResponseSchema = z
  .object({
    'gpu-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Number of GPUs' })
      .exactOptional(),
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update time', readOnly: true })
      .exactOptional(),
    'deployment-url': z.string().meta({ description: 'Deployment inference endpoint URL' }),
    'service-level': z.string().min(1).meta({ description: 'Service level' }).exactOptional(),
    'inference-engine-version': InferenceEngineVersionSchema.exactOptional(),
    name: z.string().min(1).meta({ description: 'Deployment name' }),
    state: z
      .enum(['ready', 'creating', 'preparing', 'error', 'deploying', 'scaling', 'updating'])
      .meta({ description: 'Deployment state' }),
    'gpu-type': z.string().min(1).meta({ description: 'GPU type family' }).exactOptional(),
    id: z.uuid().meta({ description: 'Deployment ID', readOnly: true }).exactOptional(),
    replicas: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Number of replicas (>=0)' })
      .exactOptional(),
    'state-details': z.string().meta({ description: 'Deployment state details' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time', readOnly: true })
      .exactOptional(),
    visibility: z
      .enum(['public', 'private'])
      .meta({
        description:
          "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
      }),
    'inference-engine-parameters': z
      .array(z.string())
      .meta({ description: 'Optional extra inference engine server CLI args' })
      .exactOptional(),
    model: ModelRefSchema,
  })
  .meta({ description: 'AI deployment' })

export type GetDeploymentResponse = z.infer<typeof GetDeploymentResponseSchema>

export const ListRouteEntrySchema = z
  .object({
    id: z.uuid().meta({ description: 'Route ID' }).exactOptional(),
    kind: z.enum(['Subnet', 'Vpc']).meta({ description: 'Route kind' }).exactOptional(),
    description: z.string().max(4096).meta({ description: 'Route description' }).exactOptional(),
    destination: z.string().meta({ description: 'Route destination CIDR' }).exactOptional(),
    target: z.string().meta({ description: 'Route target' }).exactOptional(),
  })
  .meta({ description: 'Route' })

export type ListRouteEntry = z.infer<typeof ListRouteEntrySchema>

export const LiveBalanceSchema = z
  .object({
    balance: z
      .number()
      .meta({ description: 'Organization live balance', readOnly: true })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Organization currency', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Live balance' })

export type LiveBalance = z.infer<typeof LiveBalanceSchema>

export const ReplicaStateSchema = z.object({
  zone: z
    .string()
    .meta({ description: 'The destination target zone tracking this specific replica instance.' }),
  'last-applied-watermark': z
    .int()
    .meta({
      description:
        'The latest logical sequence number or state watermark successfully synced to this regional replica.',
    }),
  'last-failure': ReplicaFailureSchema.exactOptional(),
})

export type ReplicaState = z.infer<typeof ReplicaStateSchema>

export const ReverseDnsRecordSchema = z.object({ 'domain-name': DomainNameSchema.exactOptional() })

export type ReverseDnsRecord = z.infer<typeof ReverseDnsRecordSchema>

export const EnumMigrationStatusSchema = z.enum(['running', 'syncing', 'failed', 'done'])

export type EnumMigrationStatus = z.infer<typeof EnumMigrationStatusSchema>

export const DbaasMigrationStatusSchema = z.object({
  error: z
    .string()
    .meta({ description: 'Error message in case that migration has failed' })
    .exactOptional(),
  method: z
    .string()
    .meta({ description: 'Migration method. Empty in case of multiple methods or error' })
    .exactOptional(),
  status: z.string().meta({ description: 'Migration status' }).exactOptional(),
  details: z
    .array(
      z.object({
        dbname: z.string().meta({ description: 'Migrated db name' }).exactOptional(),
        error: z
          .string()
          .meta({ description: 'Error message in case that migration has failed' })
          .exactOptional(),
        method: z.string().meta({ description: 'Migration method' }).exactOptional(),
        status: EnumMigrationStatusSchema.meta({ description: 'Migration status' }).exactOptional(),
      }),
    )
    .meta({ description: 'Migration status per database' })
    .exactOptional(),
})

export type DbaasMigrationStatus = z.infer<typeof DbaasMigrationStatusSchema>

export const ReEncryptResponseSchema = z.object({
  ciphertext: z
    .string()
    .meta({
      description:
        'The new Base64-encoded ciphertext block safely wrapped by the chosen destination key parameters.',
    }),
})

export type ReEncryptResponse = z.infer<typeof ReEncryptResponseSchema>

export const DecryptRequestSchema = z.object({
  'encryption-context': z
    .string()
    .nullable()
    .meta({
      description:
        'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
    })
    .exactOptional(),
  ciphertext: z
    .string()
    .meta({ description: 'The Base64-encoded ciphertext payload to be decrypted.' }),
})

export type DecryptRequest = z.infer<typeof DecryptRequestSchema>

export const UpdateAiApiKeyRequestSchema = z
  .looseObject({
    name: z
      .string()
      .regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
      .min(1)
      .max(50)
      .meta({ description: 'Human-readable name for the AI API key' })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ description: 'Request to update an AI API key (at least one property required)' })

export type UpdateAiApiKeyRequest = z.infer<typeof UpdateAiApiKeyRequestSchema>

export const DbaasServiceThanosSchema = z.object({
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      'query-frontend-uri': z.string().exactOptional(),
      'query-uri': z.string().exactOptional(),
      'receiver-remote-write-uri': z.string().exactOptional(),
      'ruler-uri': z.string().exactOptional(),
    })
    .meta({ description: 'Thanos connection information properties' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
    .exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        ssl: z
          .boolean()
          .meta({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          })
          .exactOptional(),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  'thanos-settings': JsonSchemaThanosSchema.meta({
    description: 'Thanos specific settings',
  }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  users: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'List of service users' })
    .exactOptional(),
})

export type DbaasServiceThanos = z.infer<typeof DbaasServiceThanosSchema>

export const DbaasEndpointElasticsearchSchema = z.object({
  url: z.string().min(12).max(2048).meta({ description: 'Elasticsearch connection URL' }),
  'index-prefix': z
    .string()
    .regex(/^[a-z0-9][a-z0-9-_.]+$/)
    .min(1)
    .max(1000)
    .meta({ description: 'Elasticsearch index prefix' }),
  'index-days-max': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(10000n))
    .meta({ description: 'Maximum number of days of logs to keep' })
    .exactOptional(),
  timeout: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(10n).max(120n))
    .meta({ description: 'Elasticsearch request timeout limit' })
    .exactOptional(),
})

export type DbaasEndpointElasticsearch = z.infer<typeof DbaasEndpointElasticsearchSchema>

export const DbaasClickhouseUserRoleInputSchema = z.object({
  uuid: z.uuid().meta({ description: 'Role UUID' }),
})

export type DbaasClickhouseUserRoleInput = z.infer<typeof DbaasClickhouseUserRoleInputSchema>

export const DecryptResponseSchema = z.object({
  plaintext: z
    .string()
    .meta({ description: 'The recovered Base64-encoded original plaintext payload.' }),
})

export type DecryptResponse = z.infer<typeof DecryptResponseSchema>

export const ScheduleKmsKeyDeletionRequestSchema = z.object({
  'delay-days': z
    .int()
    .min(7)
    .max(30)
    .default(30)
    .meta({ description: 'Number of days to wait until deletion is final.' })
    .exactOptional(),
})

export type ScheduleKmsKeyDeletionRequest = z.infer<typeof ScheduleKmsKeyDeletionRequestSchema>

export const DbaasDatadogTagSchema = z.object({
  comment: z.string().max(1024).meta({ description: 'Optional tag explanation' }).exactOptional(),
  tag: z.string().min(1).max(200).meta({ description: 'Tag value' }),
})

export type DbaasDatadogTag = z.infer<typeof DbaasDatadogTagSchema>

export const DbaasExternalEndpointDatadogOutputSchema = z.object({
  name: z.string().meta({ description: 'External integration endpoint name' }).exactOptional(),
  type: EnumExternalEndpointTypesSchema.meta({
    description: 'External integration endpoint type',
  }).exactOptional(),
  id: z.uuid().meta({ description: 'External integration endpoint id' }).exactOptional(),
  settings: z
    .object({
      site: EnumDatadogSiteSchema.meta({
        description: 'Datadog intake site. Defaults to datadoghq.com',
      }).exactOptional(),
      'datadog-tags': z
        .array(DbaasDatadogTagSchema)
        .meta({ description: 'Custom tags provided by user' })
        .exactOptional(),
      'disable-consumer-stats': z
        .boolean()
        .meta({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-check-instances': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(100n))
        .meta({
          description:
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-stats-timeout': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(2n).max(300n))
        .meta({
          description:
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'max-partition-contexts': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(200n).max(200000n))
        .meta({
          description:
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
        })
        .exactOptional(),
    })
    .meta({ description: 'External integration DataDog configuration' })
    .exactOptional(),
})

export type DbaasExternalEndpointDatadogOutput = z.infer<
  typeof DbaasExternalEndpointDatadogOutputSchema
>

export const EmptySchema = z.object({}).meta({ description: 'An empty map response' })

export type Empty = z.infer<typeof EmptySchema>

export const ListModelsResponseEntrySchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update time', readOnly: true }),
    name: z.string().min(1).meta({ description: 'Model name' }),
    state: z
      .enum(['ready', 'creating', 'downloading', 'error', 'created'])
      .meta({ description: 'Model state' }),
    id: z.uuid().meta({ description: 'Model ID', readOnly: true }),
    'model-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Model size in bytes' }),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time', readOnly: true }),
  })
  .meta({ description: 'AI model' })

export type ListModelsResponseEntry = z.infer<typeof ListModelsResponseEntrySchema>

export const ListModelsResponseSchema = z
  .object({ models: z.array(ListModelsResponseEntrySchema) })
  .meta({ description: 'AI model list' })

export type ListModelsResponse = z.infer<typeof ListModelsResponseSchema>

export const InstancePoolRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Instance Pool ID' }).exactOptional() })
  .meta({ description: 'Target Instance Pool' })

export type InstancePoolRef = z.infer<typeof InstancePoolRefSchema>

export const SosBucketUsageSchema = z
  .object({
    name: z.string().meta({ description: 'SOS Bucket name' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'SOS Bucket creation date', readOnly: true })
      .exactOptional(),
    'zone-name': ZoneNameSchema.meta({
      description: 'SOS Bucket zone',
      readOnly: true,
    }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'SOS Bucket size in B', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'SOS Bucket usage' })

export type SosBucketUsage = z.infer<typeof SosBucketUsageSchema>

export const KubeletImageGcSchema = z
  .object({
    'high-threshold': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .exactOptional(),
    'low-threshold': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .exactOptional(),
    'min-age': z.string().exactOptional(),
  })
  .meta({ description: 'Kubelet image GC options' })

export type KubeletImageGc = z.infer<typeof KubeletImageGcSchema>

export const DbaasEndpointDatadogInputCreateSchema = z.object({
  settings: z
    .object({
      'datadog-api-key': z
        .string()
        .regex(/^[A-Za-z0-9]{1,256}$/)
        .min(1)
        .max(256)
        .meta({ description: 'Datadog API key' }),
      site: EnumDatadogSiteSchema.meta({
        description: 'Datadog intake site. Defaults to datadoghq.com',
      }),
      'datadog-tags': z
        .array(DbaasDatadogTagSchema)
        .meta({ description: 'Custom tags provided by user' })
        .exactOptional(),
      'disable-consumer-stats': z
        .boolean()
        .meta({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-check-instances': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(100n))
        .meta({
          description:
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-stats-timeout': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(2n).max(300n))
        .meta({
          description:
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'max-partition-contexts': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(200n).max(200000n))
        .meta({
          description:
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointDatadogInputCreate = z.infer<typeof DbaasEndpointDatadogInputCreateSchema>

export const CreateKmsKeyRequestSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'A human-readable display name uniquely identifying the KMS key within the tenant space.',
    }),
  description: z
    .string()
    .meta({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    })
    .exactOptional(),
  usage: z.literal('encrypt-decrypt').default('encrypt-decrypt').exactOptional(),
  'multi-zone': z
    .boolean()
    .default(false)
    .meta({ description: 'True if this is a multi-zone key.' })
    .exactOptional(),
})

export type CreateKmsKeyRequest = z.infer<typeof CreateKmsKeyRequestSchema>

export const DbaasUserMysqlSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'MySQL username' }).exactOptional(),
    password: z.string().meta({ description: 'MySQL password' }).exactOptional(),
  })
  .meta({ description: 'MySQL User secrets' })

export type DbaasUserMysqlSecrets = z.infer<typeof DbaasUserMysqlSecretsSchema>

export const ListDeploymentsResponseEntrySchema = z
  .object({
    'gpu-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Number of GPUs' })
      .exactOptional(),
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update time', readOnly: true })
      .exactOptional(),
    'deployment-url': z.string().meta({ description: 'Deployment inference endpoint URL' }),
    'service-level': z.string().min(1).meta({ description: 'Service level' }).exactOptional(),
    name: z.string().min(1).meta({ description: 'Deployment name' }),
    state: z
      .enum(['ready', 'creating', 'preparing', 'error', 'deploying', 'scaling', 'updating'])
      .meta({ description: 'Deployment state' }),
    'gpu-type': z.string().min(1).meta({ description: 'GPU type family' }).exactOptional(),
    id: z.uuid().meta({ description: 'Deployment ID', readOnly: true }).exactOptional(),
    replicas: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Number of replicas (>=0)' })
      .exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time', readOnly: true })
      .exactOptional(),
    visibility: z
      .enum(['public', 'private'])
      .meta({
        description:
          "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
      }),
    model: ModelRefSchema,
  })
  .meta({ description: 'AI deployment' })

export type ListDeploymentsResponseEntry = z.infer<typeof ListDeploymentsResponseEntrySchema>

export const DbaasEndpointElasticsearchSecretsSchema = z.object({
  ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
})

export type DbaasEndpointElasticsearchSecrets = z.infer<
  typeof DbaasEndpointElasticsearchSecretsSchema
>

export const NetworkingSchema = z
  .object({
    'cluster-cidr': z
      .string()
      .meta({
        description:
          'CIDR Range for Pods in cluster. This must not overlap with any IP ranges assigned to pods. Max of two, comma-separated, dual-stack CIDRs is allowed.\n              If not specified, defaults to 192.168.0.0/16.',
      })
      .exactOptional(),
    'service-cluster-ip-range': z
      .string()
      .meta({
        description:
          'CIDR range for service cluster IPs. This must not overlap with any IP ranges assigned to nodes or pods. Max of two, comma-separated, dual-stack CIDRs is allowed. The IPv6 range must be no larger than a /108 (upstream Kubernetes apiserver limit).\n              If not specified, defaults to 10.96.0.0/12.',
      })
      .exactOptional(),
    'node-cidr-mask-size-ipv4': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 24',
      })
      .exactOptional(),
    'node-cidr-mask-size-ipv6': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 64',
      })
      .exactOptional(),
  })
  .meta({ description: 'EXPERIMENTAL: Cluster networking configuration.' })

export type Networking = z.infer<typeof NetworkingSchema>

export const DbaasUserGrafanaSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'Grafana username' }).exactOptional(),
    password: z.string().meta({ description: 'Grafana password' }).exactOptional(),
  })
  .meta({ description: 'Grafana User secrets' })

export type DbaasUserGrafanaSecrets = z.infer<typeof DbaasUserGrafanaSecretsSchema>

export const SksClusterLabelsSchema = z.record(z.string(), z.string())

export type SksClusterLabels = z.infer<typeof SksClusterLabelsSchema>

export const SksNodepoolTaintsSchema = z.record(z.string(), SksNodepoolTaintSchema)

export type SksNodepoolTaints = z.infer<typeof SksNodepoolTaintsSchema>

export const SksNodepoolSchema = z
  .object({
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .max(8)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Anti-affinity Groups' })
      .exactOptional(),
    description: z.string().max(255).meta({ description: 'Nodepool description' }).exactOptional(),
    'public-ip-assignment': z
      .enum(['inet4', 'dual'])
      .meta({
        description:
          'Nodepool public IP assignment of the Instances:\n\n* IPv4 (`inet4`) addressing only;\n* IPv4 and IPv6 (`dual`) addressing.',
      })
      .exactOptional(),
    labels: SksNodepoolLabelsSchema.meta({ description: 'Nodepool labels' }).exactOptional(),
    taints: SksNodepoolTaintsSchema.meta({ description: 'Nodepool taints' }).exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .max(16)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Security Groups' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Nodepool name' }).exactOptional(),
    'instance-type': InstanceTypeRefSchema.meta({
      description: 'Nodepool Instances type',
    }).exactOptional(),
    'private-networks': z
      .array(PrivateNetworkRefSchema)
      .max(16)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Private Networks' })
      .exactOptional(),
    template: TemplateRefSchema.meta({
      description: 'Nodepool Instance template',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum([
        'renewing-token',
        'creating',
        'deleting',
        'running',
        'degraded',
        'scaling',
        'updating',
        'error',
      ])
      .meta({ description: 'Nodepool state', readOnly: true })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Number of instances' })
      .exactOptional(),
    'kubelet-image-gc': KubeletImageGcSchema.meta({
      description: 'Kubelet image GC options',
    }).exactOptional(),
    'instance-pool': InstancePoolRefSchema.meta({
      description: 'Instance Pool managed by the Nodepool',
      readOnly: true,
    }).exactOptional(),
    'instance-prefix': z
      .string()
      .min(1)
      .max(30)
      .meta({
        description:
          'The instances created by the Nodepool will be prefixed with this value (default: pool)',
      })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.meta({
      description: 'Instance Pool Deploy Target',
    }).exactOptional(),
    addons: z
      .array(z.literal('storage-lvm'))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool addons' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Nodepool ID', readOnly: true }).exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(20n).max(51200n))
      .meta({ description: 'Nodepool instances disk size in GiB' })
      .exactOptional(),
    version: z.string().meta({ description: 'Nodepool version', readOnly: true }).exactOptional(),
    'nvidia-mig-profiles': NvidiaMigProfilesSchema.meta({
      description: 'Nvidia MIG Profiles',
    }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Nodepool creation date', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'SKS Nodepool' })

export type SksNodepool = z.infer<typeof SksNodepoolSchema>

export const SksAuditSchema = z
  .object({
    endpoint: SksAuditEndpointSchema.meta({ description: 'Target Webserver URL' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
    'initial-backoff': SksAuditInitialBackoffSchema.meta({
      description: "Initial Backoff (default '10s')",
    }).exactOptional(),
  })
  .meta({ description: 'Kubernetes Audit parameters' })

export type SksAudit = z.infer<typeof SksAuditSchema>

export const SksClusterSchema = z
  .object({
    description: z.string().max(255).meta({ description: 'Cluster description' }).exactOptional(),
    labels: SksClusterLabelsSchema.meta({ description: 'Cluster labels' }).exactOptional(),
    cni: z.enum(['calico', 'cilium']).meta({ description: 'Cluster CNI' }).exactOptional(),
    'auto-upgrade': z
      .boolean()
      .meta({
        description:
          'Enable auto upgrade of the control plane to the latest patch version available',
      })
      .exactOptional(),
    oidc: SksOidcSchema.nullable()
      .meta({ description: 'Cluster OpenID configmap' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Cluster name' }).exactOptional(),
    'enable-operators-ca': z
      .boolean()
      .meta({
        description:
          'Indicates whether to add operators certificate authority (CA) as part of trusted CAs for the API server.',
      })
      .exactOptional(),
    'default-security-group-id': z
      .uuid()
      .nullable()
      .meta({ description: 'Cluster default Security Group ID', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'Cluster state', readOnly: true })
      .exactOptional(),
    'enable-kube-proxy': z
      .boolean()
      .meta({ description: 'Indicates whether to deploy the Kubernetes network proxy.' })
      .exactOptional(),
    nodepools: z
      .array(SksNodepoolSchema)
      .max(16)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Cluster Nodepools', readOnly: true })
      .exactOptional(),
    level: z.enum(['starter', 'pro']).meta({ description: 'Cluster level' }).exactOptional(),
    'feature-gates': z
      .array(z.string())
      .meta({
        description: 'A list of Kubernetes-only Alpha features to enable for API server component',
      })
      .exactOptional(),
    addons: z
      .array(
        z.enum([
          'exoscale-cloud-controller',
          'exoscale-container-storage-interface',
          'metrics-server',
          'karpenter',
        ]),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Cluster addons' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Cluster ID', readOnly: true }).exactOptional(),
    audit: SksAuditSchema.meta({ description: 'Kubernetes Audit' }).exactOptional(),
    version: z.string().meta({ description: 'Control plane Kubernetes version' }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Cluster creation date', readOnly: true })
      .exactOptional(),
    endpoint: z.string().meta({ description: 'Cluster endpoint', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'SKS Cluster' })

export type SksCluster = z.infer<typeof SksClusterSchema>

export const DbaasValkeyUserSchema = z.object({
  username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
  type: z.string().exactOptional(),
  'access-control': DbaasValkeyUserAccessControlSchema.exactOptional(),
})

export type DbaasValkeyUser = z.infer<typeof DbaasValkeyUserSchema>

export const DbaasValkeyUsersSchema = z.object({
  users: z.array(DbaasValkeyUserSchema).exactOptional(),
})

export type DbaasValkeyUsers = z.infer<typeof DbaasValkeyUsersSchema>

export const BlockStorageVolumeRefSchema = z
  .object({ id: z.uuid().meta({ description: 'Block storage volume ID' }).exactOptional() })
  .meta({ description: 'Target block storage volume' })

export type BlockStorageVolumeRef = z.infer<typeof BlockStorageVolumeRefSchema>

export const ScaleDeploymentRequestSchema = z
  .object({
    replicas: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Number of replicas (>=0)' }),
  })
  .meta({ description: 'Scale AI deployment' })

export type ScaleDeploymentRequest = z.infer<typeof ScaleDeploymentRequestSchema>

export const DbaasIntegrationTypeSchema = z.object({
  type: z.string().meta({ description: 'The type of the integration.' }).exactOptional(),
  'source-description': z
    .string()
    .meta({ description: 'The description of the source service types.' })
    .exactOptional(),
  'source-service-types': z
    .array(z.string())
    .meta({ description: 'A list of the source service types the integration supports.' })
    .exactOptional(),
  'dest-description': z
    .string()
    .meta({ description: 'The description of the destination service types.' })
    .exactOptional(),
  'dest-service-types': z
    .array(z.string())
    .meta({ description: 'A list of the destination service types the integration supports.' })
    .exactOptional(),
  settings: z
    .object({
      properties: z.object({}).exactOptional(),
      additionalProperties: z.boolean().exactOptional(),
      type: z.string().exactOptional(),
      title: z.string().exactOptional(),
    })
    .meta({ description: 'A JSON schema of additional settings of the integration.' })
    .exactOptional(),
})

export type DbaasIntegrationType = z.infer<typeof DbaasIntegrationTypeSchema>

export const DbaasEndpointDatadogCommonSchema = z.object({
  'datadog-tags': z
    .array(DbaasDatadogTagSchema)
    .meta({ description: 'Custom tags provided by user' })
    .exactOptional(),
  'disable-consumer-stats': z
    .boolean()
    .meta({
      description:
        'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
    })
    .exactOptional(),
  'kafka-consumer-check-instances': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(100n))
    .meta({
      description:
        'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
    })
    .exactOptional(),
  'kafka-consumer-stats-timeout': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(2n).max(300n))
    .meta({
      description:
        'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
    })
    .exactOptional(),
  'max-partition-contexts': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(200n).max(200000n))
    .meta({
      description:
        'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
    })
    .exactOptional(),
})

export type DbaasEndpointDatadogCommon = z.infer<typeof DbaasEndpointDatadogCommonSchema>

export const KeyMaterialSchema = z.object({
  version: z
    .int()
    .meta({
      description:
        'The incremental index tracing internal key rotation cycles for the key material.',
    }),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC date-time indicating when this particular generation of physical cryptographic material was seeded.',
    }),
  automatic: z
    .boolean()
    .meta({
      description:
        'A boolean flag indicating whether this specific material version was created during an automated system rotation window.',
    }),
})

export type KeyMaterial = z.infer<typeof KeyMaterialSchema>

export const ListKmsKeysResponseEntrySchema = z.object({
  description: z
    .string()
    .meta({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    })
    .exactOptional(),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().meta({ description: 'The display name of the KMS key.' }),
  'multi-zone': z.boolean().meta({ description: 'True if this is a multi-zone key.' }),
  source: z.literal('exoscale-kms'),
  usage: z
    .string()
    .meta({ description: 'The cryptographic operation constraints allowed on this key.' }),
  status: z.enum(['enabled', 'disabled', 'pending-deletion']),
  'status-since': z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The precise time when the key entered its current configuration phase.',
    }),
  id: z
    .uuid()
    .meta({ description: 'The globally unique identifier (UUID) tracking this key entity.' }),
  replicas: z
    .array(z.string())
    .meta({ description: 'Array tracking target zones currently maintaining copies of this item.' })
    .exactOptional(),
  material: KeyMaterialSchema,
  'origin-zone': z.string().meta({ description: 'The creation zone of the KMS key.' }),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
    }),
})

export type ListKmsKeysResponseEntry = z.infer<typeof ListKmsKeysResponseEntrySchema>

export const RotateAiApiKeyResponseSchema = z
  .object({ value: z.string().meta({ description: 'Plaintext AI API key value' }) })
  .meta({ description: 'Rotate AI API key response' })

export type RotateAiApiKeyResponse = z.infer<typeof RotateAiApiKeyResponseSchema>

export const EnumIntegrationTypesSchema = z.enum(['datasource', 'logs', 'metrics'])

export type EnumIntegrationTypes = z.infer<typeof EnumIntegrationTypesSchema>

export const DbaasIntegrationSettingsDatadogSchema = z.object({
  'datadog-dbm-enabled': z
    .boolean()
    .meta({
      description:
        'Database monitoring: view query metrics, explain plans, and execution details. Correlate queries with host metrics.',
    })
    .exactOptional(),
  'datadog-pgbouncer-enabled': z
    .boolean()
    .meta({
      description:
        'Integrate PgBouncer with Datadog to track connection pool metrics and monitor application traffic.',
    })
    .exactOptional(),
})

export type DbaasIntegrationSettingsDatadog = z.infer<typeof DbaasIntegrationSettingsDatadogSchema>

export const DbaasServiceGrafanaSchema = z.object({
  description: z.string().meta({ description: 'DbaaS service description' }).exactOptional(),
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      uri: z.string().exactOptional(),
      username: z.string().exactOptional(),
      password: z.string().exactOptional(),
    })
    .meta({ description: 'Grafana connection information properties' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'grafana-settings': JsonSchemaGrafanaSchema.meta({
    description: 'Grafana specific settings',
  }).exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
    .exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  version: z.string().meta({ description: 'Grafana version' }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  users: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'List of service users' })
    .exactOptional(),
})

export type DbaasServiceGrafana = z.infer<typeof DbaasServiceGrafanaSchema>

export const EnumOpensearchRulePermissionSchema = z.enum([
  'admin',
  'read',
  'deny',
  'readwrite',
  'write',
])

export type EnumOpensearchRulePermission = z.infer<typeof EnumOpensearchRulePermissionSchema>

export const SecurityGroupSchema = z
  .object({
    id: z.uuid().meta({ description: 'Security Group ID', readOnly: true }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Security Group name' }).exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Security Group description' })
      .exactOptional(),
    'external-sources': z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Security Group external sources' })
      .exactOptional(),
    rules: z
      .array(SecurityGroupRuleSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Security Group rules', writeOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Security Group' })

export type SecurityGroup = z.infer<typeof SecurityGroupSchema>

export const ZoneSchema = z
  .object({
    name: ZoneNameSchema.meta({ description: 'Zone short name', readOnly: true }).exactOptional(),
    'api-endpoint': z
      .string()
      .meta({ description: 'Zone API endpoint', readOnly: true })
      .exactOptional(),
    'sos-endpoint': z
      .string()
      .meta({ description: 'Zone SOS endpoint', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Zone' })

export type Zone = z.infer<typeof ZoneSchema>

export const DbaasMysqlUserPasswordSchema = z
  .string()
  .regex(/^[a-zA-Z0-9!#%^*_+={}()<>|.,;~?-]+$/)
  .min(8)
  .max(256)

export type DbaasMysqlUserPassword = z.infer<typeof DbaasMysqlUserPasswordSchema>

export const DbaasOpensearchAclConfigSchema = z.object({
  acls: z
    .array(
      z.object({
        rules: z
          .array(
            z.object({
              index: z.string().max(249).meta({ description: 'OpenSearch index pattern' }),
              permission: EnumOpensearchRulePermissionSchema.meta({
                description: 'OpenSearch permission',
              }).exactOptional(),
            }),
          )
          .exactOptional(),
        username: DbaasUserUsernameSchema.exactOptional(),
      }),
    )
    .meta({ description: 'List of OpenSearch ACLs' })
    .exactOptional(),
  'acl-enabled': z
    .boolean()
    .meta({
      description:
        'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
    })
    .exactOptional(),
  'extended-acl-enabled': z
    .boolean()
    .meta({
      description:
        'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
    })
    .exactOptional(),
})

export type DbaasOpensearchAclConfig = z.infer<typeof DbaasOpensearchAclConfigSchema>

export const DbaasEndpointDatadogInputUpdateSchema = z.object({
  settings: z
    .object({
      'datadog-api-key': z
        .string()
        .regex(/^[A-Za-z0-9]{1,256}$/)
        .min(1)
        .max(256)
        .meta({ description: 'Datadog API key' }),
      site: EnumDatadogSiteSchema.meta({
        description: 'Datadog intake site. Defaults to datadoghq.com',
      }).exactOptional(),
      'datadog-tags': z
        .array(DbaasDatadogTagSchema)
        .meta({ description: 'Custom tags provided by user' })
        .exactOptional(),
      'disable-consumer-stats': z
        .boolean()
        .meta({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-check-instances': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(100n))
        .meta({
          description:
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-stats-timeout': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(2n).max(300n))
        .meta({
          description:
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'max-partition-contexts': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(200n).max(200000n))
        .meta({
          description:
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointDatadogInputUpdate = z.infer<typeof DbaasEndpointDatadogInputUpdateSchema>

export const IngestMeteringRequestSchema = z
  .object({
    'flush-id': z
      .uuid()
      .meta({ description: 'UUID identifying this flush; used for idempotent deduplication' }),
    usage: z
      .record(z.string(), ApiKeyUsageEntrySchema)
      .meta({
        description:
          "Map of api-key-uuid to usage entry. Keys are API key UUIDs. Mirrors the router's in-memory accumulator structure directly.",
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ISO-8601 UTC timestamp when the flush snapshot was created (truncated to minute boundary for bucketing)',
      }),
    'router-id': z
      .string()
      .min(1)
      .meta({ description: 'Router instance identifier that produced this flush' }),
  })
  .meta({
    description:
      "Router flush payload: the router's full in-memory usage map with flush identity fields",
  })

export type IngestMeteringRequest = z.infer<typeof IngestMeteringRequestSchema>

export const CreateAiApiKeyRequestSchema = z
  .object({
    name: z
      .string()
      .regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
      .min(1)
      .max(50)
      .meta({ description: 'Human-readable name for the AI API key' }),
    scope: z
      .string()
      .meta({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
  })
  .meta({ description: 'Request to create a new AI API key' })

export type CreateAiApiKeyRequest = z.infer<typeof CreateAiApiKeyRequestSchema>

export const IngestMeteringResponseSchema = z
  .object({
    duplicate: z
      .boolean()
      .meta({ description: 'True if flush-id was already processed (idempotent retry)' })
      .exactOptional(),
    upserted: z
      .int()
      .meta({
        description:
          'Number of rows affected (inserted or updated) in usage_minutely; 0 if duplicate flush-id',
      }),
  })
  .meta({ description: 'Result of a metering ingest operation' })

export type IngestMeteringResponse = z.infer<typeof IngestMeteringResponseSchema>

export const DbaasEndpointDatadogSettingsSchema = z.object({
  settings: z
    .object({
      site: EnumDatadogSiteSchema.meta({
        description: 'Datadog intake site. Defaults to datadoghq.com',
      }).exactOptional(),
      'datadog-tags': z
        .array(DbaasDatadogTagSchema)
        .meta({ description: 'Custom tags provided by user' })
        .exactOptional(),
      'disable-consumer-stats': z
        .boolean()
        .meta({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-check-instances': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(100n))
        .meta({
          description:
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'kafka-consumer-stats-timeout': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(2n).max(300n))
        .meta({
          description:
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
        })
        .exactOptional(),
      'max-partition-contexts': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(200n).max(200000n))
        .meta({
          description:
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
        })
        .exactOptional(),
    })
    .meta({ description: 'External integration DataDog configuration' })
    .exactOptional(),
})

export type DbaasEndpointDatadogSettings = z.infer<typeof DbaasEndpointDatadogSettingsSchema>

export const JsonSchemaOpensearchSchema = z.strictObject({
  thread_pool_search_throttled_size: z
    .int()
    .min(1)
    .max(128)
    .meta({
      description:
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
    })
    .exactOptional(),
  thread_pool_analyze_size: z
    .int()
    .min(1)
    .max(128)
    .meta({
      description:
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
    })
    .exactOptional(),
  thread_pool_get_size: z
    .int()
    .min(1)
    .max(128)
    .meta({
      description:
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
    })
    .exactOptional(),
  thread_pool_get_queue_size: z
    .int()
    .min(10)
    .max(2000)
    .meta({ description: 'Size for the thread pool queue. See documentation for exact details.' })
    .exactOptional(),
  indices_memory_max_index_buffer_size: z
    .int()
    .min(3)
    .max(2048)
    .meta({
      description:
        "Absolute value. Default is unbound. Doesn't work without indices.memory.index_buffer_size. Maximum amount of heap used for query cache, an absolute indices.memory.index_buffer_size maximum hard limit.",
    })
    .exactOptional(),
  indices_recovery_max_concurrent_file_chunks: z
    .int()
    .min(2)
    .max(5)
    .meta({
      description: 'Number of file chunks sent in parallel for each recovery. Defaults to 2.',
    })
    .exactOptional(),
  indices_queries_cache_size: z
    .int()
    .min(3)
    .max(40)
    .meta({
      description:
        'Percentage value. Default is 10%. Maximum amount of heap used for query cache. This is an expert setting. Too low value will decrease query performance and increase performance for other operations; too high value will cause issues with other OpenSearch functionality.',
    })
    .exactOptional(),
  search_backpressure: z
    .strictObject({
      mode: z
        .enum(['monitor_only', 'enforced', 'disabled'])
        .meta({
          description:
            'The search backpressure mode. Valid values are monitor_only, enforced, or disabled. Default is monitor_only',
        })
        .exactOptional(),
      node_duress: z
        .strictObject({
          cpu_threshold: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The CPU usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.9',
            })
            .exactOptional(),
          heap_threshold: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The heap usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.7',
            })
            .exactOptional(),
          num_successive_breaches: z
            .int()
            .min(1)
            .meta({
              description:
                'The number of successive limit breaches after which the node is considered to be under duress. Default is 3',
            })
            .exactOptional(),
        })
        .exactOptional(),
      search_shard_task: z
        .strictObject({
          total_heap_percent_threshold: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The heap usage threshold (as a percentage) required for the sum of heap usages of all search shard tasks before cancellation is applied. Default is 0.5',
            })
            .exactOptional(),
          elapsed_time_millis_threshold: z
            .int()
            .min(0)
            .meta({
              description:
                'The elapsed time threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 30000',
            })
            .exactOptional(),
          cancellation_rate: z
            .number()
            .min(0)
            .meta({
              description:
                'The maximum number of tasks to cancel per millisecond of elapsed time. Default is 0.003',
            })
            .exactOptional(),
          heap_variance: z
            .number()
            .min(0)
            .meta({
              description:
                'The minimum variance required for a single search shard task’s heap usage compared to the rolling average of previously completed tasks before it is considered for cancellation. Default is 2.0',
            })
            .exactOptional(),
          heap_moving_average_window_size: z
            .int()
            .min(0)
            .meta({
              description:
                'The number of previously completed search shard tasks to consider when calculating the rolling average of heap usage. Default is 100',
            })
            .exactOptional(),
          cancellation_ratio: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The maximum number of tasks to cancel, as a percentage of successful task completions. Default is 0.1',
            })
            .exactOptional(),
          heap_percent_threshold: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The heap usage threshold (as a percentage) required for a single search shard task before it is considered for cancellation. Default is 0.5',
            })
            .exactOptional(),
          cpu_time_millis_threshold: z
            .int()
            .min(0)
            .meta({
              description:
                'The CPU usage threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 15000',
            })
            .exactOptional(),
          cancellation_burst: z
            .number()
            .min(1)
            .meta({
              description:
                'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 10.0',
            })
            .exactOptional(),
        })
        .exactOptional(),
      search_task: z
        .strictObject({
          total_heap_percent_threshold: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The heap usage threshold (as a percentage) required for the sum of heap usages of all search tasks before cancellation is applied. Default is 0.5',
            })
            .exactOptional(),
          elapsed_time_millis_threshold: z
            .int()
            .min(0)
            .meta({
              description:
                'The elapsed time threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 45000',
            })
            .exactOptional(),
          cancellation_rate: z
            .number()
            .min(0)
            .meta({
              description:
                'The maximum number of search tasks to cancel per millisecond of elapsed time. Default is 0.003',
            })
            .exactOptional(),
          heap_variance: z
            .number()
            .min(0)
            .meta({
              description:
                'The heap usage variance required for an individual parent task before it is considered for cancellation. A task is considered for cancellation when taskHeapUsage is greater than or equal to heapUsageMovingAverage * variance. Default is 2.0',
            })
            .exactOptional(),
          heap_moving_average_window_size: z
            .int()
            .min(0)
            .meta({
              description:
                'The window size used to calculate the rolling average of the heap usage for the completed parent tasks. Default is 10',
            })
            .exactOptional(),
          cancellation_ratio: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The maximum number of search tasks to cancel, as a percentage of successful search task completions. Default is 0.1',
            })
            .exactOptional(),
          heap_percent_threshold: z
            .number()
            .min(0)
            .max(1)
            .meta({
              description:
                'The heap usage threshold (as a percentage) required for an individual parent task before it is considered for cancellation. Default is 0.2',
            })
            .exactOptional(),
          cpu_time_millis_threshold: z
            .int()
            .min(0)
            .meta({
              description:
                'The CPU usage threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 30000',
            })
            .exactOptional(),
          cancellation_burst: z
            .number()
            .min(1)
            .meta({
              description:
                'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 5.0',
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  shard_indexing_pressure: z
    .strictObject({
      primary_parameter: z
        .strictObject({
          shard: z
            .strictObject({
              min_limit: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Specify the minimum assigned quota for a new shard in any role (coordinator, primary, or replica). Shard indexing backpressure increases or decreases this allocated quota based on the inflow of traffic for the shard. Default is 0.001',
                })
                .exactOptional(),
            })
            .exactOptional(),
          node: z
            .strictObject({
              soft_limit: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Define the percentage of the node-level memory threshold that acts as a soft indicator for strain on a node. Default is 0.7',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      operating_factor: z
        .strictObject({
          upper: z
            .number()
            .min(0)
            .meta({
              description:
                'Specify the upper occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is above this limit, shard indexing backpressure increases the current allocated memory for that shard. Default is 0.95',
            })
            .exactOptional(),
          optimal: z
            .number()
            .min(0)
            .meta({
              description:
                'Specify the optimal occupancy of the allocated quota of memory for the shard. If the total memory usage of a shard is at this level, shard indexing backpressure doesn’t change the current allocated memory for that shard. Default is 0.85',
            })
            .exactOptional(),
          lower: z
            .number()
            .min(0)
            .meta({
              description:
                'Specify the lower occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is below this limit, shard indexing backpressure decreases the current allocated memory for that shard. Default is 0.75',
            })
            .exactOptional(),
        })
        .exactOptional(),
      enforced: z
        .boolean()
        .meta({
          description:
            'Run shard indexing backpressure in shadow mode or enforced mode. In shadow mode (value set as false), shard indexing backpressure tracks all granular-level metrics, but it doesn’t actually reject any indexing requests. In enforced mode (value set as true), shard indexing backpressure rejects any requests to the cluster that might cause a dip in its performance. Default is false',
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Enable or disable shard indexing backpressure. Default is false' })
        .exactOptional(),
    })
    .exactOptional(),
  knn_memory_circuit_breaker_enabled: z
    .boolean()
    .meta({
      description: 'Enable or disable KNN memory circuit breaker. Defaults to true.',
      examples: [true],
    })
    .exactOptional(),
  thread_pool_search_size: z
    .int()
    .min(1)
    .max(128)
    .meta({
      description:
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
    })
    .exactOptional(),
  indices_memory_min_index_buffer_size: z
    .int()
    .min(3)
    .max(2048)
    .meta({
      description:
        "Absolute value. Default is 48mb. Doesn't work without indices.memory.index_buffer_size. Minimum amount of heap used for query cache, an absolute indices.memory.index_buffer_size minimal hard limit.",
    })
    .exactOptional(),
  indices_recovery_max_bytes_per_sec: z
    .int()
    .min(40)
    .max(400)
    .meta({
      description:
        'Limits total inbound and outbound recovery traffic for each node. Applies to both peer recoveries as well as snapshot recoveries (i.e., restores from a snapshot). Defaults to 40mb',
    })
    .exactOptional(),
  http_max_initial_line_length: z
    .int()
    .min(1024)
    .max(65536)
    .meta({ description: 'The max length of an HTTP URL, in bytes', examples: [4096] })
    .exactOptional(),
  enable_security_audit: z
    .boolean()
    .default(false)
    .meta({ examples: [true] })
    .exactOptional(),
  thread_pool_write_queue_size: z
    .int()
    .min(10)
    .max(2000)
    .meta({ description: 'Size for the thread pool queue. See documentation for exact details.' })
    .exactOptional(),
  script_max_compilations_rate: z
    .string()
    .max(1024)
    .meta({
      description:
        'Script compilation circuit breaker limits the number of inline script compilations within a period of time. Default is use-context',
      examples: ['75/5m'],
    })
    .exactOptional(),
  search_max_buckets: z
    .int()
    .min(1)
    .max(1000000)
    .nullable()
    .meta({
      description:
        'Maximum number of aggregation buckets allowed in a single response. OpenSearch default value is used when this is not defined.',
      examples: [10000],
    })
    .exactOptional(),
  reindex_remote_whitelist: z
    .array(
      z
        .string()
        .max(261)
        .nullable()
        .meta({ examples: ['anotherservice.aivencloud.com:12398'] }),
    )
    .max(32)
    .nullable()
    .meta({
      description:
        'Whitelisted addresses for reindexing. Changing this value will cause all OpenSearch instances to restart.',
    })
    .exactOptional(),
  override_main_response_version: z
    .boolean()
    .meta({
      description:
        'Compatibility mode sets OpenSearch to report its version as 7.10 so clients continue to work. Default is false',
      examples: [true],
    })
    .exactOptional(),
  http_max_header_size: z
    .int()
    .min(1024)
    .max(262144)
    .meta({ description: 'The max size of allowed headers, in bytes', examples: [8192] })
    .exactOptional(),
  'email-sender': z
    .object({
      email_sender_name: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .max(40)
        .meta({
          description:
            'This should be identical to the Sender name defined in Opensearch dashboards',
          examples: ['alert-sender'],
        }),
      email_sender_password: z
        .string()
        .regex(/^[^\x00-\x1F]+$/)
        .max(1024)
        .meta({
          description: 'Sender password for Opensearch alerts to authenticate with SMTP server',
          examples: ['very-secure-mail-password'],
        }),
      email_sender_username: z
        .string()
        .regex(/^[^\x00-\x1F]+$/)
        .max(320)
        .meta({ examples: ['jane@example.com'] }),
    })
    .exactOptional(),
  indices_fielddata_cache_size: z
    .int()
    .min(3)
    .max(100)
    .nullable()
    .default(null)
    .meta({
      description:
        'Relative amount. Maximum amount of heap memory used for field data cache. This is an expert setting; decreasing the value too much will increase overhead of loading field data; too much memory used for field data cache will decrease amount of heap available for other operations.',
    })
    .exactOptional(),
  action_destructive_requires_name: z
    .boolean()
    .nullable()
    .meta({ examples: [true] })
    .exactOptional(),
  plugins_alerting_filter_by_backend_roles: z
    .boolean()
    .meta({
      description:
        'Enable or disable filtering of alerting by backend roles. Requires Security plugin. Defaults to false',
      examples: [false],
    })
    .exactOptional(),
  indices_memory_index_buffer_size: z
    .int()
    .min(3)
    .max(40)
    .meta({
      description:
        'Percentage value. Default is 10%. Total amount of heap used for indexing buffer, before writing segments to disk. This is an expert setting. Too low value will slow down indexing; too high value will increase indexing performance but causes performance issues for query performance.',
    })
    .exactOptional(),
  thread_pool_force_merge_size: z
    .int()
    .min(1)
    .max(128)
    .meta({
      description:
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
    })
    .exactOptional(),
  auth_failure_listeners: z
    .strictObject({
      internal_authentication_backend_limiting: z
        .strictObject({
          allowed_tries: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description: 'The number of login attempts allowed before login is blocked',
              examples: [10],
            })
            .exactOptional(),
          authentication_backend: z
            .literal('internal')
            .meta({ description: 'The internal backend. Enter `internal`', examples: ['internal'] })
            .exactOptional(),
          block_expiry_seconds: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description: 'The duration of time that login remains blocked after a failed login',
              examples: [600],
            })
            .exactOptional(),
          max_blocked_clients: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({ description: 'The maximum number of blocked IP addresses', examples: [100000] })
            .exactOptional(),
          max_tracked_clients: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description: 'The maximum number of tracked IP addresses that have failed login',
              examples: [100000],
            })
            .exactOptional(),
          time_window_seconds: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description: 'The window of time in which the value for `allowed_tries` is enforced',
              examples: [3600],
            })
            .exactOptional(),
          type: z
            .literal('username')
            .meta({ description: 'The type of rate limiting', examples: ['username'] })
            .exactOptional(),
        })
        .exactOptional(),
      ip_rate_limiting: z
        .strictObject({
          allowed_tries: z
            .int()
            .min(1)
            .max(2147483647)
            .meta({
              description: 'The number of login attempts allowed before login is blocked',
              examples: [10],
            })
            .exactOptional(),
          block_expiry_seconds: z
            .int()
            .min(1)
            .max(36000)
            .meta({
              description: 'The duration of time that login remains blocked after a failed login',
              examples: [600],
            })
            .exactOptional(),
          max_blocked_clients: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({ description: 'The maximum number of blocked IP addresses', examples: [100000] })
            .exactOptional(),
          max_tracked_clients: z
            .int()
            .min(0)
            .max(2147483647)
            .meta({
              description: 'The maximum number of tracked IP addresses that have failed login',
              examples: [100000],
            })
            .exactOptional(),
          time_window_seconds: z
            .int()
            .min(1)
            .max(36000)
            .meta({
              description: 'The window of time in which the value for `allowed_tries` is enforced',
              examples: [3600],
            })
            .exactOptional(),
          type: z
            .literal('ip')
            .meta({ description: 'The type of rate limiting', examples: ['ip'] })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  'ism-history': z
    .object({
      ism_enabled: z
        .boolean()
        .default(true)
        .meta({ examples: [true] }),
      ism_history_enabled: z
        .boolean()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
      ism_history_max_age: z
        .int()
        .min(1)
        .max(2147483647)
        .default(24)
        .meta({ examples: [24] })
        .exactOptional(),
      ism_history_max_docs: z
        .int()
        .min(1)
        .max(9223372036854776000)
        .default(2500000)
        .meta({ examples: [2500000] })
        .exactOptional(),
      ism_history_rollover_check_period: z
        .int()
        .min(1)
        .max(2147483647)
        .default(8)
        .meta({ examples: [8] })
        .exactOptional(),
      ism_history_rollover_retention_period: z
        .int()
        .min(1)
        .max(2147483647)
        .default(30)
        .meta({ examples: [30] })
        .exactOptional(),
    })
    .exactOptional(),
  cluster_routing_allocation_node_concurrent_recoveries: z
    .int()
    .min(2)
    .max(16)
    .meta({
      description:
        'How many concurrent incoming/outgoing shard recoveries (normally replicas) are allowed to happen on a node. Defaults to 2.',
    })
    .exactOptional(),
  thread_pool_analyze_queue_size: z
    .int()
    .min(10)
    .max(2000)
    .meta({ description: 'Size for the thread pool queue. See documentation for exact details.' })
    .exactOptional(),
  action_auto_create_index_enabled: z
    .boolean()
    .meta({
      description: 'Explicitly allow or block automatic creation of indices. Defaults to true',
      examples: [false],
    })
    .exactOptional(),
  http_max_content_length: z
    .int()
    .min(1)
    .max(2147483647)
    .meta({
      description: 'Maximum content length for HTTP requests to the OpenSearch HTTP API, in bytes.',
    })
    .exactOptional(),
  thread_pool_write_size: z
    .int()
    .min(1)
    .max(128)
    .meta({
      description:
        'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
    })
    .exactOptional(),
  thread_pool_search_queue_size: z
    .int()
    .min(10)
    .max(2000)
    .meta({ description: 'Size for the thread pool queue. See documentation for exact details.' })
    .exactOptional(),
  knn_memory_circuit_breaker_limit: z
    .int()
    .min(3)
    .max(100)
    .meta({
      description:
        'Maximum amount of memory that can be used for KNN index. Defaults to 50% of the JVM heap size.',
      examples: [50],
    })
    .exactOptional(),
  indices_query_bool_max_clause_count: z
    .int()
    .min(64)
    .max(4096)
    .meta({
      description:
        'Maximum number of clauses Lucene BooleanQuery can have. The default value (1024) is relatively high, and increasing it may cause performance issues. Investigate other approaches first before increasing this value.',
    })
    .exactOptional(),
  thread_pool_search_throttled_queue_size: z
    .int()
    .min(10)
    .max(2000)
    .meta({ description: 'Size for the thread pool queue. See documentation for exact details.' })
    .exactOptional(),
  cluster_max_shards_per_node: z
    .int()
    .min(100)
    .max(10000)
    .meta({
      description: 'Controls the number of shards allowed in the cluster per data node',
      examples: [1000],
    })
    .exactOptional(),
})

export type JsonSchemaOpensearch = z.infer<typeof JsonSchemaOpensearchSchema>

export const DbaasServiceOpensearchSchema = z.object({
  description: z.string().meta({ description: 'DbaaS service description' }).exactOptional(),
  'max-index-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .nullable()
    .meta({ description: 'Maximum number of indexes to keep before deleting the oldest one' })
    .exactOptional(),
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      uri: z.array(z.string()).exactOptional(),
      username: z.string().exactOptional(),
      password: z.string().exactOptional(),
      'dashboard-uri': z.string().exactOptional(),
    })
    .meta({ description: 'Opensearch connection information properties' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  'keep-index-refresh-interval': z
    .boolean()
    .meta({
      description:
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
    })
    .exactOptional(),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
    .exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  'index-patterns': z
    .array(
      z.object({
        'max-index-count': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .nullable()
          .meta({ description: 'Maximum number of indexes to keep' })
          .exactOptional(),
        'sorting-algorithm': z
          .enum(['alphabetical', 'creation_date'])
          .meta({ description: 'Deletion sorting algorithm' })
          .exactOptional(),
        pattern: z.string().max(1024).meta({ description: 'fnmatch pattern' }).exactOptional(),
      }),
    )
    .meta({
      description:
        "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
    })
    .exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'index-template': z
    .object({
      'mapping-nested-objects-limit': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(100000n))
        .meta({
          description:
            'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
        })
        .exactOptional(),
      'number-of-replicas': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(29n))
        .meta({ description: 'The number of replicas each primary shard has.' })
        .exactOptional(),
      'number-of-shards': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(1024n))
        .meta({ description: 'The number of primary shards that an index should have.' })
        .exactOptional(),
    })
    .meta({ description: 'Template settings for all new indexes' })
    .exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'opensearch-settings': JsonSchemaOpensearchSchema.meta({
    description: 'OpenSearch-specific settings',
  }).exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  version: z.string().meta({ description: 'OpenSearch version' }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  'opensearch-dashboards': z
    .object({
      'opensearch-request-timeout': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(5000n).max(120000n))
        .meta({
          description:
            'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Enable or disable OpenSearch Dashboards (default: true)' })
        .exactOptional(),
      'max-old-space-size': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(64n).max(1024n))
        .meta({
          description:
            'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
        })
        .exactOptional(),
    })
    .meta({ description: 'OpenSearch Dashboards settings' })
    .exactOptional(),
  users: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'List of service users' })
    .exactOptional(),
})

export type DbaasServiceOpensearch = z.infer<typeof DbaasServiceOpensearchSchema>

export const GetAiApiKeyResponseSchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update timestamp', readOnly: true }),
    name: z.string().meta({ description: 'Human-readable name for the AI API key' }),
    scope: z
      .string()
      .meta({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    id: z.uuid().meta({ description: 'AI API key ID', readOnly: true }),
    'org-uuid': z
      .uuid()
      .meta({ description: 'Organization UUID that owns this key', readOnly: true }),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', readOnly: true }),
  })
  .meta({ description: 'Get AI API key response' })

export type GetAiApiKeyResponse = z.infer<typeof GetAiApiKeyResponseSchema>

export const EnumMasterLinkStatusSchema = z.enum(['up', 'down'])

export type EnumMasterLinkStatus = z.infer<typeof EnumMasterLinkStatusSchema>

export const SksClusterRefSchema = z
  .object({ id: z.uuid().meta({ description: 'SKS cluster ID' }).exactOptional() })
  .meta({ description: 'SKS cluster reference' })

export type SksClusterRef = z.infer<typeof SksClusterRefSchema>

export const ListDeploymentsResponseSchema = z
  .object({ deployments: z.array(ListDeploymentsResponseEntrySchema) })
  .meta({ description: 'AI deployment list' })

export type ListDeploymentsResponse = z.infer<typeof ListDeploymentsResponseSchema>

export const AntiAffinityGroupSchema = z
  .object({
    id: z.uuid().meta({ description: 'Anti-affinity Group ID', readOnly: true }).exactOptional(),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Anti-affinity Group name' })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Anti-affinity Group description' })
      .exactOptional(),
    instances: z
      .array(InstanceSchema)
      .meta({ description: 'Anti-affinity Group instances', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Anti-affinity Group' })

export type AntiAffinityGroup = z.infer<typeof AntiAffinityGroupSchema>

export const BlockStorageSnapshotSchema = z
  .object({
    id: z.uuid().meta({ description: 'Snapshot ID', readOnly: true }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Snapshot name' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Snapshot size' })
      .exactOptional(),
    'volume-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Original Volume size' })
      .exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Snapshot creation date', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'partially-destroyed',
        'destroying',
        'creating',
        'created',
        'promoting',
        'error',
        'destroyed',
        'allocated',
      ])
      .meta({ description: 'Snapshot state', readOnly: true })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    'block-storage-volume': BlockStorageVolumeRefSchema.meta({
      description: 'Referenced volume',
    }).exactOptional(),
  })
  .meta({ description: 'Block storage snapshot' })

export type BlockStorageSnapshot = z.infer<typeof BlockStorageSnapshotSchema>

export const DbaasExternalEndpointRsyslogOutputSchema = z.object({
  name: z.string().meta({ description: 'External integration endpoint name' }).exactOptional(),
  type: EnumExternalEndpointTypesSchema.meta({
    description: 'External integration endpoint type',
  }).exactOptional(),
  id: z.uuid().meta({ description: 'External integration endpoint id' }).exactOptional(),
  settings: DbaasEndpointRsyslogOptionalFieldsSchema.meta({
    description: 'External integration RSyslog configuration',
  }).exactOptional(),
})

export type DbaasExternalEndpointRsyslogOutput = z.infer<
  typeof DbaasExternalEndpointRsyslogOutputSchema
>

export const GetModelResponseSchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Update time', readOnly: true }),
    name: z.string().min(1).meta({ description: 'Model name' }),
    state: z
      .enum(['ready', 'creating', 'downloading', 'error', 'created'])
      .meta({ description: 'Model state' }),
    id: z.uuid().meta({ description: 'Model ID', readOnly: true }),
    'model-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Model size in bytes' }),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time', readOnly: true }),
  })
  .meta({ description: 'AI model' })

export type GetModelResponse = z.infer<typeof GetModelResponseSchema>

export const DbaasEndpointElasticsearchInputUpdateSchema = z.object({
  settings: z
    .object({
      ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
      url: z
        .string()
        .min(12)
        .max(2048)
        .meta({ description: 'Elasticsearch connection URL' })
        .exactOptional(),
      'index-prefix': z
        .string()
        .regex(/^[a-z0-9][a-z0-9-_.]+$/)
        .min(1)
        .max(1000)
        .meta({ description: 'Elasticsearch index prefix' })
        .exactOptional(),
      'index-days-max': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(10000n))
        .meta({ description: 'Maximum number of days of logs to keep' })
        .exactOptional(),
      timeout: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(10n).max(120n))
        .meta({ description: 'Elasticsearch request timeout limit' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointElasticsearchInputUpdate = z.infer<
  typeof DbaasEndpointElasticsearchInputUpdateSchema
>

export const DbaasUserPostgresSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'Postgres username' }).exactOptional(),
    password: z.string().meta({ description: 'Postgres password' }).exactOptional(),
  })
  .meta({ description: 'Postgres User secrets' })

export type DbaasUserPostgresSecrets = z.infer<typeof DbaasUserPostgresSecretsSchema>

export const DbaasClickhouseAclConfigSchema = z.object({
  users: z.array(DbaasClickhouseUserAclConfigSchema).exactOptional(),
})

export type DbaasClickhouseAclConfig = z.infer<typeof DbaasClickhouseAclConfigSchema>

export const AiApiKeyValueSchema = z
  .object({ value: z.string().meta({ description: 'Plaintext AI API key value' }) })
  .meta({ description: 'AI API key plaintext value' })

export type AiApiKeyValue = z.infer<typeof AiApiKeyValueSchema>

export const ListKmsKeyRotationsResponseEntrySchema = z.object({
  version: z
    .int()
    .meta({
      description:
        'The absolute increment index referencing this specific historical structural material setup.',
    }),
  'rotated-at': z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The UTC timestamp tracking precisely when this historical adjustment pass finished processing.',
    }),
  automatic: z
    .boolean()
    .meta({
      description:
        'Flag stating whether an automation run handled this historic mutation or if manual actor keys initiated it.',
    }),
})

export type ListKmsKeyRotationsResponseEntry = z.infer<
  typeof ListKmsKeyRotationsResponseEntrySchema
>

export const ImpactErrorResponseSchema = z
  .object({ title: z.string(), status: z.int().min(100).max(599), detail: z.string() })
  .meta({ description: 'Error response' })

export type ImpactErrorResponse = z.infer<typeof ImpactErrorResponseSchema>

export const DbaasEndpointRsyslogInputCreateSchema = z.object({
  settings: z
    .object({
      format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }),
      key: z.string().max(16384).meta({ description: 'PEM encoded client key' }).exactOptional(),
      logline: z
        .string()
        .regex(/^[ -~\t]+$/)
        .min(1)
        .max(512)
        .meta({ description: 'Custom syslog message format' })
        .exactOptional(),
      server: z
        .string()
        .min(4)
        .max(255)
        .meta({ description: 'Rsyslog server IP address or hostname' }),
      ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
      cert: z
        .string()
        .max(16384)
        .meta({ description: 'PEM encoded client certificate' })
        .exactOptional(),
      tls: z.boolean().meta({ description: 'Require TLS' }),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(65535n))
        .meta({ description: 'Rsyslog server port' }),
      sd: z
        .string()
        .max(1024)
        .meta({ description: 'Structured data block for log message' })
        .exactOptional(),
      'max-message-size': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(2048n).max(2147483647n))
        .meta({ description: 'Rsyslog max message size' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointRsyslogInputCreate = z.infer<typeof DbaasEndpointRsyslogInputCreateSchema>

export const DbaasEndpointOpensearchInputCreateSchema = z.object({
  settings: z
    .object({
      ca: z.string().max(16384).meta({ description: 'PEM encoded CA certificate' }).exactOptional(),
      url: z.string().min(12).max(2048).meta({ description: 'OpenSearch connection URL' }),
      'index-prefix': z
        .string()
        .regex(/^[a-z0-9][a-z0-9-_.]+$/)
        .min(1)
        .max(1000)
        .meta({ description: 'OpenSearch index prefix' }),
      'index-days-max': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(10000n))
        .meta({ description: 'Maximum number of days of logs to keep' })
        .exactOptional(),
      timeout: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(10n).max(120n))
        .meta({ description: 'OpenSearch request timeout limit' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DbaasEndpointOpensearchInputCreate = z.infer<
  typeof DbaasEndpointOpensearchInputCreateSchema
>

export const GetOrganizationUsageResponseSchema = z
  .object({
    gpu: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({ description: 'Total GPU count', readOnly: true }),
  })
  .meta({ description: 'GPU usage for an organization' })

export type GetOrganizationUsageResponse = z.infer<typeof GetOrganizationUsageResponseSchema>

export const GetKmsKeyResponseSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    })
    .exactOptional(),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().meta({ description: 'The display name of the KMS key.' }),
  'multi-zone': z.boolean().meta({ description: 'True if this is a multi-zone key.' }),
  source: z.literal('exoscale-kms'),
  usage: z
    .string()
    .meta({ description: 'The cryptographic operation constraints allowed on this key.' }),
  'replicas-status': z
    .array(ReplicaStateSchema)
    .meta({ description: 'Detailed synchronization metrics for each regional replica mirror.' })
    .exactOptional(),
  status: z.enum(['enabled', 'disabled', 'pending-deletion']),
  'status-since': z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The timestamp indicating exactly when the current key status was last transitioned.',
    }),
  id: z
    .uuid()
    .meta({ description: 'The globally unique identifier (UUID) of the retrieved KMS key.' }),
  replicas: z
    .array(z.string())
    .meta({
      description:
        'A list of availability zones where this specific key has active replica mirrors.',
    })
    .exactOptional(),
  material: KeyMaterialSchema,
  'origin-zone': z.string().meta({ description: 'The creation zone of the KMS key.' }),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
    }),
})

export type GetKmsKeyResponse = z.infer<typeof GetKmsKeyResponseSchema>

export const CreateKmsKeyResponseSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    })
    .exactOptional(),
  revision: RevisionStampSchema,
  name: z.string().meta({ description: 'The display name assigned to the KMS key.' }),
  'multi-zone': z.boolean().meta({ description: 'True if this is a multi-zone key.' }),
  source: z.literal('exoscale-kms'),
  usage: z
    .string()
    .meta({ description: 'The cryptographic operation constraints allowed on this key.' }),
  status: z.enum(['enabled', 'disabled', 'pending-deletion']),
  'status-since': z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The timestamp indicating exactly when the current key status was last transitioned.',
    }),
  id: z
    .uuid()
    .meta({
      description: 'The globally unique identifier (UUID) assigned to the newly created KMS key.',
    }),
  'origin-zone': z.string().meta({ description: 'The creation zone of the KMS key.' }),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
    }),
})

export type CreateKmsKeyResponse = z.infer<typeof CreateKmsKeyResponseSchema>

export const DbaasServiceCommonSchema = z.object({
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
})

export type DbaasServiceCommon = z.infer<typeof DbaasServiceCommonSchema>

export const DbaasServiceValkeySchema = z.object({
  'updated-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service last update timestamp (ISO 8601)' })
    .exactOptional(),
  'node-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of service nodes in the active plan' })
    .exactOptional(),
  'connection-info': z
    .object({
      uri: z.array(z.string()).exactOptional(),
      password: z.string().exactOptional(),
      slave: z.array(z.string()).exactOptional(),
    })
    .meta({ description: 'Valkey connection information properties' })
    .exactOptional(),
  'node-cpu-count': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'Number of CPUs for each node' })
    .exactOptional(),
  'prometheus-uri': z
    .object({
      host: z.string().exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().nonnegative().max(65535n))
        .exactOptional(),
    })
    .meta({ description: 'Prometheus integration URI' }),
  integrations: z
    .array(DbaasIntegrationSchema)
    .meta({ description: 'Service integrations' })
    .exactOptional(),
  zone: z.string().meta({ description: 'The zone where the service is running' }).exactOptional(),
  'node-states': z
    .array(DbaasNodeStateSchema)
    .meta({ description: 'State of individual service nodes' })
    .exactOptional(),
  name: DbaasServiceNameSchema.meta({ description: 'Service name' }),
  type: DbaasServiceTypeNameSchema.meta({ description: 'Service type code' }),
  state: EnumServiceStateSchema.meta({ description: 'State of the service' }).exactOptional(),
  'valkey-settings': JsonSchemaValkeySchema.meta({
    description: 'Valkey-specific settings',
  }).exactOptional(),
  'ip-filter': z
    .array(z.string())
    .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
    .exactOptional(),
  backups: z
    .array(DbaasServiceBackupSchema)
    .meta({ description: 'List of backups for the service' })
    .exactOptional(),
  'termination-protection': z
    .boolean()
    .meta({ description: 'Service is protected against termination and powering off' })
    .exactOptional(),
  notifications: z
    .array(DbaasServiceNotificationSchema)
    .meta({ description: 'Service notifications' })
    .exactOptional(),
  components: z
    .array(
      z.object({
        component: z.string().meta({ description: 'Service component name' }),
        host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(65535n))
          .meta({ description: 'Port number for connecting to the service component' }),
        route: EnumComponentRouteSchema.meta({ description: 'Network access route' }),
        ssl: z
          .boolean()
          .meta({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          })
          .exactOptional(),
        usage: EnumComponentUsageSchema.meta({ description: 'DNS usage name' }),
      }),
    )
    .meta({ description: 'Service component information objects' })
    .exactOptional(),
  maintenance: DbaasServiceMaintenanceSchema.meta({
    description: 'Automatic maintenance settings',
  }).exactOptional(),
  'disk-size': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT disk space for data storage' })
    .exactOptional(),
  'node-memory': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().nonnegative())
    .meta({ description: 'TODO UNIT of memory for each node' })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'URI for connecting to the service (may be absent)' })
    .exactOptional(),
  'uri-params': z
    .object({})
    .meta({ description: 'service_uri parameterized into key-value pairs' })
    .exactOptional(),
  version: z.string().meta({ description: 'Valkey version' }).exactOptional(),
  'created-at': z.iso
    .datetime({ offset: true })
    .meta({ description: 'Service creation timestamp (ISO 8601)' })
    .exactOptional(),
  plan: z.string().meta({ description: 'Subscription plan' }),
  users: z
    .array(
      z.object({
        type: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        'access-control': z
          .object({
            categories: z.array(z.string()).exactOptional(),
            channels: z.array(z.string()).exactOptional(),
            commands: z.array(z.string()).exactOptional(),
            keys: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of service users' })
    .exactOptional(),
})

export type DbaasServiceValkey = z.infer<typeof DbaasServiceValkeySchema>

export const SnapshotExportSchema = z
  .object({
    id: z.uuid().meta({ description: 'Snapshot export ID', readOnly: true }).exactOptional(),
    'presigned-url': z
      .string()
      .meta({ description: 'Snapshot export presigned url' })
      .exactOptional(),
    md5sum: z.string().meta({ description: 'Snapshot export md5 checksum' }).exactOptional(),
  })
  .meta({ description: 'Snapshot export information. This data is transient.' })

export type SnapshotExport = z.infer<typeof SnapshotExportSchema>

export const DbaasPostgresUsersSchema = z.object({
  users: z
    .array(
      z.object({
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
        'allow-replication': z.boolean().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type DbaasPostgresUsers = z.infer<typeof DbaasPostgresUsersSchema>

export const DbaasExternalEndpointSchema = z.object({
  name: z.string().meta({ description: 'External integration endpoint name' }).exactOptional(),
  type: EnumExternalEndpointTypesSchema.meta({
    description: 'External integration endpoint type',
  }).exactOptional(),
  id: z.uuid().meta({ description: 'External integration endpoint id' }).exactOptional(),
})

export type DbaasExternalEndpoint = z.infer<typeof DbaasExternalEndpointSchema>

export const DnsDomainRecordSchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'DNS domain record update date', readOnly: true })
      .exactOptional(),
    content: z.string().meta({ description: 'DNS domain record content' }).exactOptional(),
    name: z.string().meta({ description: 'DNS domain record name' }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'DNS domain record type' })
      .exactOptional(),
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'DNS domain record TTL' })
      .exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'DNS domain record priority' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'DNS domain record ID', readOnly: true }).exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'DNS domain record creation date', readOnly: true })
      .exactOptional(),
    'system-record': z
      .boolean()
      .meta({ description: 'DNS domain record system status', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'DNS domain record' })

export type DnsDomainRecord = z.infer<typeof DnsDomainRecordSchema>

export const OrganizationSchema = z
  .object({
    id: z.uuid().meta({ description: 'Organization ID', readOnly: true }).exactOptional(),
    name: z.string().meta({ description: 'Organization name', readOnly: true }).exactOptional(),
    address: z
      .string()
      .meta({ description: 'Organization address', readOnly: true })
      .exactOptional(),
    postcode: z
      .string()
      .meta({ description: 'Organization postcode', readOnly: true })
      .exactOptional(),
    city: z.string().meta({ description: 'Organization city', readOnly: true }).exactOptional(),
    country: z
      .string()
      .meta({ description: 'Organization country', readOnly: true })
      .exactOptional(),
    balance: z
      .number()
      .meta({
        description: 'Organization balance. DEPRECATED: use the dedicated `live-balance` endpoint',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Organization currency', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const EnableKmsKeyRotationResponseSchema = z.object({ rotation: KeyRotationConfigSchema })

export type EnableKmsKeyRotationResponse = z.infer<typeof EnableKmsKeyRotationResponseSchema>

export const RotateKmsKeyResponseSchema = z.object({ rotation: KeyRotationConfigSchema })

export type RotateKmsKeyResponse = z.infer<typeof RotateKmsKeyResponseSchema>

export const DbaasServiceComponentsSchema = z
  .object({
    component: z.string().meta({ description: 'Service component name' }),
    host: z.string().meta({ description: 'DNS name for connecting to the service component' }),
    'kafka-authentication-method': EnumKafkaAuthMethodSchema.meta({
      description:
        "Kafka authentication method. This is a value specific to the 'kafka' service component",
    }).exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Path component of the service URL (useful only if service component is HTTP or HTTPS endpoint)',
      })
      .exactOptional(),
    port: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative().max(65535n))
      .meta({ description: 'Port number for connecting to the service component' }),
    route: z
      .enum(['dynamic', 'private', 'public', 'privatelink'])
      .meta({ description: 'Network access route' }),
    ssl: z
      .boolean()
      .meta({
        description:
          'Whether the endpoint is encrypted or accepts plaintext.\n                                           By default endpoints are always encrypted and\n                                           this property is only included for service components that may disable encryption.',
      })
      .exactOptional(),
    usage: z.enum(['primary', 'replica']).meta({ description: 'DNS usage name' }),
  })
  .meta({ description: 'Service component information objects' })

export type DbaasServiceComponents = z.infer<typeof DbaasServiceComponentsSchema>

export const ListKmsKeyRotationsResponseSchema = z.object({
  rotations: z
    .array(ListKmsKeyRotationsResponseEntrySchema)
    .meta({
      description:
        'A chronologically ordered collection tracking historical rotation lifecycle occurrences for this resource.',
    }),
})

export type ListKmsKeyRotationsResponse = z.infer<typeof ListKmsKeyRotationsResponseSchema>

export const BlockStorageVolumeSchema = z
  .object({
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    instance: InstanceRefSchema.meta({
      description: 'Volume attached instance, if any',
    }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Volume name' }).exactOptional(),
    state: z
      .enum([
        'snapshotting',
        'deleted',
        'creating',
        'detached',
        'deleting',
        'attaching',
        'error',
        'attached',
        'detaching',
      ])
      .meta({ description: 'Volume state', readOnly: true })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Volume size' })
      .exactOptional(),
    blocksize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Volume block size', readOnly: true })
      .exactOptional(),
    'block-storage-snapshots': z
      .array(BlockStorageSnapshotRefSchema)
      .meta({ description: 'Volume snapshots, if any' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Volume ID', readOnly: true }).exactOptional(),
    encrypted: z
      .boolean()
      .meta({ description: 'Indicates if the block-storage volume is encrypted', readOnly: true })
      .exactOptional(),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Volume creation date', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Block storage volume' })

export type BlockStorageVolume = z.infer<typeof BlockStorageVolumeSchema>

export const ReEncryptRequestSchema = z.object({
  source: z.object({
    key: z
      .uuid()
      .meta({ description: 'The ID of the source key currently protecting the data payload.' }),
    'encryption-context': z
      .string()
      .nullable()
      .meta({
        description:
          'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
      })
      .exactOptional(),
    ciphertext: z
      .string()
      .meta({
        description:
          'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
      }),
  }),
  destination: z.object({
    key: z
      .uuid()
      .meta({
        description:
          'The ID of the target key chosen to encapsulate the newly shifted data translation.',
      }),
    'encryption-context': z
      .string()
      .nullable()
      .meta({
        description:
          'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
      })
      .exactOptional(),
  }),
})

export type ReEncryptRequest = z.infer<typeof ReEncryptRequestSchema>

export const CreateDeploymentRequestSchema = z
  .object({
    'gpu-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Number of GPUs (1-8)' }),
    'inference-engine-version': InferenceEngineVersionSchema.exactOptional(),
    name: z.string().min(1).meta({ description: 'Deployment name' }),
    'gpu-type': z.string().meta({ description: 'GPU type family (e.g., gpua5000, gpu3080ti)' }),
    'product-name': z
      .string()
      .min(1)
      .meta({
        description:
          'Billing identifier for this deployment. Used by the Router for usage counters and Kafka events.',
      })
      .exactOptional(),
    replicas: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({ description: 'Number of replicas (>=1)' }),
    'inference-engine-parameters': z
      .array(z.string())
      .meta({ description: 'Optional extra inference engine server CLI args' })
      .exactOptional(),
    model: ModelRefSchema,
  })
  .meta({ description: 'Deploy an AI model onto a set of GPUs' })

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const EnumMigrationMethodSchema = z.enum(['dump', 'replication'])

export type EnumMigrationMethod = z.infer<typeof EnumMigrationMethodSchema>

export const EnumSortOrderSchema = z.enum(['desc', 'asc'])

export type EnumSortOrder = z.infer<typeof EnumSortOrderSchema>

export const EnumPgVariantSchema = z.enum(['timescale', 'aiven'])

export type EnumPgVariant = z.infer<typeof EnumPgVariantSchema>

export const SksAuditCreateSchema = z
  .object({
    endpoint: SksAuditEndpointSchema.meta({ description: 'Target Webserver URL' }),
    'bearer-token': SksAuditBearerTokenSchema.meta({ description: 'Bearer token' }),
    'initial-backoff': SksAuditInitialBackoffSchema.meta({
      description: "Initial backoff (default '10s')",
    }).exactOptional(),
  })
  .meta({ description: 'Kubernetes Audit parameters' })

export type SksAuditCreate = z.infer<typeof SksAuditCreateSchema>

export const UpdateAiApiKeyResponseSchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update timestamp', readOnly: true }),
    name: z.string().meta({ description: 'Human-readable name for the AI API key' }),
    scope: z
      .string()
      .meta({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    id: z.uuid().meta({ description: 'AI API key ID', readOnly: true }),
    'org-uuid': z
      .uuid()
      .meta({ description: 'Organization UUID that owns this key', readOnly: true }),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', readOnly: true }),
  })
  .meta({ description: 'Update AI API key response' })

export type UpdateAiApiKeyResponse = z.infer<typeof UpdateAiApiKeyResponseSchema>

export const AiApiKeySchema = z
  .object({
    'updated-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update timestamp', readOnly: true }),
    name: z.string().meta({ description: 'Human-readable name for the AI API key' }),
    scope: z
      .string()
      .meta({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    id: z.uuid().meta({ description: 'AI API key ID', readOnly: true }),
    'org-uuid': z
      .uuid()
      .meta({ description: 'Organization UUID that owns this key', readOnly: true }),
    'created-at': z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', readOnly: true }),
  })
  .meta({ description: 'AI API key metadata' })

export type AiApiKey = z.infer<typeof AiApiKeySchema>

export const DbaasUserThanosSecretsSchema = z
  .object({
    username: z.string().meta({ description: 'Thanos username' }).exactOptional(),
    password: z.string().meta({ description: 'Thanos password' }).exactOptional(),
  })
  .meta({ description: 'Thanos User secrets' })

export type DbaasUserThanosSecrets = z.infer<typeof DbaasUserThanosSecretsSchema>

export const ListKmsKeysResponseSchema = z.object({
  'kms-keys': z
    .array(ListKmsKeysResponseEntrySchema)
    .meta({
      description:
        'An array containing metadata entries for all available keys for your organization in the requested zone.',
    }),
})

export type ListKmsKeysResponse = z.infer<typeof ListKmsKeysResponseSchema>

export const DbaasEndpointPrometheusSchema = z.object({
  'basic-auth-username': z
    .string()
    .regex(/^[a-z0-9\-@_]{5,32}$/)
    .min(5)
    .max(32)
    .meta({ description: 'Prometheus basic authentication username' })
    .exactOptional(),
})

export type DbaasEndpointPrometheus = z.infer<typeof DbaasEndpointPrometheusSchema>

export const getLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'service-id': z.uuid() }),
  response: LoadBalancerServiceSchema,
})

export const putLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'service-id': z.uuid() }),
  json: z.object({
    name: z.string().max(255).meta({ description: 'Load Balancer Service name' }).exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Load Balancer Service description' })
      .exactOptional(),
    protocol: z
      .enum(['tcp', 'udp'])
      .meta({ description: 'Network traffic protocol' })
      .exactOptional(),
    strategy: z
      .enum(['round-robin', 'maglev-hash', 'source-hash'])
      .meta({ description: 'Load balancing strategy' })
      .exactOptional(),
    port: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: "Port exposed on the Load Balancer's public IP" })
      .exactOptional(),
    'target-port': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({
        description:
          'Port on which the network traffic will be forwarded to on the receiving instance',
      })
      .exactOptional(),
    healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
      description: 'Healthcheck configuration',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteLoadBalancerIdServiceServiceIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'service-id': z.uuid() }),
  response: OperationSchema,
})

export const getLoadBalancerHandler = defineHandler({
  response: z.object({ 'load-balancers': z.array(LoadBalancerSchema).exactOptional() }),
})

export const postLoadBalancerHandler = defineHandler({
  json: z.object({
    description: z
      .string()
      .max(255)
      .meta({ description: 'Load Balancer description' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }),
    labels: LabelsSchema.meta({ description: 'Load balancer labels' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteLoadBalancerIdFieldHandler = defineHandler({
  param: z.object({ id: z.uuid(), field: z.enum(['description', 'labels']) }),
  response: OperationSchema,
})

export const deleteLoadBalancerIdServiceServiceIdFieldHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'service-id': z.uuid(), field: z.literal('description') }),
  response: OperationSchema,
})

export const postLoadBalancerIdServiceHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Load Balancer Service name' }),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Load Balancer Service description' })
      .exactOptional(),
    'instance-pool': InstancePoolSchema.meta({
      description: 'Instance Pool to forward traffic to',
    }),
    protocol: z.enum(['tcp', 'udp']).meta({ description: 'Network traffic protocol' }),
    strategy: z
      .enum(['round-robin', 'maglev-hash', 'source-hash'])
      .meta({ description: 'Load balancing strategy' }),
    port: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: "Port exposed on the Load Balancer's public IP" }),
    'target-port': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({
        description:
          'Port on which the network traffic will be forwarded to on the receiving instance',
      }),
    healthcheck: LoadBalancerServiceHealthcheckSchema.meta({
      description: 'Healthcheck configuration',
    }),
  }),
  response: OperationSchema,
})

export const getLoadBalancerIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: LoadBalancerSchema,
})

export const putLoadBalancerIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }).exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Load Balancer description' })
      .exactOptional(),
    labels: LabelsSchema.exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteLoadBalancerIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: DbaasEndpointOpensearchOutputSchema,
})

export const putDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  json: DbaasEndpointOpensearchInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointOpensearchEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointOpensearchNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: DbaasEndpointOpensearchInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasOpensearchAclConfigSchema,
})

export const putDbaasOpensearchNameAclConfigHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: DbaasOpensearchAclConfigSchema,
  response: OperationSchema,
})

export const deleteDbaasOpensearchServiceNameUserUsernameHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const postDbaasOpensearchServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({ username: DbaasUserUsernameSchema.meta({ description: 'Username' }) }),
  response: OperationSchema,
})

export const putDbaasOpensearchServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({
    password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const putDbaasOpensearchNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasOpensearchServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserOpensearchSecretsSchema,
})

export const getDbaasOpensearchNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceOpensearchSchema,
})

export const putDbaasOpensearchNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'max-index-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .nullable()
      .meta({ description: 'Maximum number of indexes to keep before deleting the oldest one' })
      .exactOptional(),
    'keep-index-refresh-interval': z
      .boolean()
      .meta({
        description:
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'index-patterns': z
      .array(
        z.object({
          'max-index-count': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().nonnegative())
            .nullable()
            .meta({ description: 'Maximum number of indexes to keep' })
            .exactOptional(),
          'sorting-algorithm': z
            .enum(['alphabetical', 'creation_date'])
            .meta({ description: 'Deletion sorting algorithm' })
            .exactOptional(),
          pattern: z.string().max(1024).meta({ description: 'fnmatch pattern' }).exactOptional(),
        }),
      )
      .meta({
        description:
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
      })
      .exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    'index-template': z
      .object({
        'mapping-nested-objects-limit': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(100000n))
          .nullable()
          .meta({
            description:
              'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          })
          .exactOptional(),
        'number-of-replicas': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(29n))
          .nullable()
          .meta({ description: 'The number of replicas each primary shard has.' })
          .exactOptional(),
        'number-of-shards': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1024n))
          .meta({ description: 'The number of primary shards that an index should have.' })
          .exactOptional(),
      })
      .meta({ description: 'Template settings for all new indexes' })
      .exactOptional(),
    'opensearch-settings': JsonSchemaOpensearchSchema.meta({
      description: 'OpenSearch-specific settings',
    }).exactOptional(),
    version: z.string().meta({ description: 'Version' }).exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    'opensearch-dashboards': z
      .object({
        'opensearch-request-timeout': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(5000n).max(120000n))
          .meta({
            description:
              'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable OpenSearch Dashboards (default: true)' })
          .exactOptional(),
        'max-old-space-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(64n).max(1024n))
          .meta({
            description:
              'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
          })
          .exactOptional(),
      })
      .meta({ description: 'OpenSearch Dashboards settings' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasOpensearchNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'max-index-count': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .nullable()
      .meta({ description: 'Maximum number of indexes to keep before deleting the oldest one' })
      .exactOptional(),
    'keep-index-refresh-interval': z
      .boolean()
      .meta({
        description:
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'fork-from-service': DbaasServiceNameSchema.meta({
      description: 'Service to fork from',
    }).exactOptional(),
    'index-patterns': z
      .array(
        z.object({
          'max-index-count': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().nonnegative())
            .nullable()
            .meta({ description: 'Maximum number of indexes to keep' })
            .exactOptional(),
          'sorting-algorithm': z
            .enum(['alphabetical', 'creation_date'])
            .meta({ description: 'Deletion sorting algorithm' })
            .exactOptional(),
          pattern: z.string().max(1024).meta({ description: 'fnmatch pattern' }).exactOptional(),
        }),
      )
      .meta({
        description:
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
      })
      .exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    'index-template': z
      .object({
        'mapping-nested-objects-limit': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(100000n))
          .nullable()
          .meta({
            description:
              'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          })
          .exactOptional(),
        'number-of-replicas': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(29n))
          .nullable()
          .meta({ description: 'The number of replicas each primary shard has.' })
          .exactOptional(),
        'number-of-shards': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1024n))
          .meta({ description: 'The number of primary shards that an index should have.' })
          .exactOptional(),
      })
      .meta({ description: 'Template settings for all new indexes' })
      .exactOptional(),
    'opensearch-settings': JsonSchemaOpensearchSchema.meta({
      description: 'OpenSearch-specific settings',
    }).exactOptional(),
    version: z.string().min(1).meta({ description: 'OpenSearch major version' }).exactOptional(),
    'recovery-backup-name': z
      .string()
      .min(1)
      .meta({
        description: 'Name of a backup to recover from for services that support backup names',
      })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    'opensearch-dashboards': z
      .object({
        'opensearch-request-timeout': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(5000n).max(120000n))
          .meta({
            description:
              'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable OpenSearch Dashboards (default: true)' })
          .exactOptional(),
        'max-old-space-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(64n).max(1024n))
          .meta({
            description:
              'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
          })
          .exactOptional(),
      })
      .meta({ description: 'OpenSearch Dashboards settings' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasOpensearchNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const putInstancePoolIdScaleHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Number of managed Instances' }),
  }),
  response: OperationSchema,
})

export const getInstancePoolHandler = defineHandler({
  response: z.object({ 'instance-pools': z.array(InstancePoolSchema).exactOptional() }),
})

export const postInstancePoolHandler = defineHandler({
  json: z.object({
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({ description: 'Enable application consistent snapshots' })
      .exactOptional(),
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instance Pool Anti-affinity Groups' })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Instance Pool description' })
      .exactOptional(),
    'public-ip-assignment': z
      .enum(['inet4', 'dual', 'none'])
      .meta({
        description:
          "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
      })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Instance Pool Labels' }).exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instance Pool Security Groups' })
      .exactOptional(),
    'elastic-ips': z
      .array(ElasticIpRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instances Elastic IPs' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Instance Pool name' }),
    'instance-type': InstanceTypeRefSchema.meta({ description: 'Instances type' }),
    'min-available': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Minimum number of running Instances' })
      .exactOptional(),
    'private-networks': z
      .array(PrivateNetworkRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instance Pool Private Networks' })
      .exactOptional(),
    template: TemplateRefSchema.meta({ description: 'Instances template' }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Number of Instances' }),
    'ssh-key': SshKeyRefSchema.meta({ description: 'Instances SSH key' }).exactOptional(),
    'instance-prefix': z
      .string()
      .min(1)
      .max(30)
      .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
      .exactOptional(),
    'user-data': z
      .string()
      .min(1)
      .max(32768)
      .meta({ description: 'Instances Cloud-init user-data' })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.meta({
      description: 'Deploy Target to deploy Instances on',
    }).exactOptional(),
    'ipv6-enabled': z
      .boolean()
      .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
      .exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Instances disk size in GiB' }),
    'ssh-keys': z
      .array(SshKeyRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instances SSH Keys' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getInstancePoolIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InstancePoolSchema,
})

export const putInstancePoolIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({ description: 'Enable application consistent snapshots' })
      .exactOptional(),
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ description: 'Instance Pool Anti-affinity Groups' })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Instance Pool description' })
      .exactOptional(),
    'public-ip-assignment': z
      .enum(['inet4', 'dual'])
      .meta({ description: 'Determines public IP assignment of the Instances.' })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Instance Pool Labels' }).exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ description: 'Instance Pool Security Groups' })
      .exactOptional(),
    'elastic-ips': z
      .array(ElasticIpRefSchema)
      .nullable()
      .meta({ description: 'Instances Elastic IPs' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Instance Pool name' }).exactOptional(),
    'instance-type': InstanceTypeRefSchema.meta({ description: 'Instances type' }).exactOptional(),
    'min-available': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .nullable()
      .meta({ description: 'Minimum number of running Instances' })
      .exactOptional(),
    'private-networks': z
      .array(PrivateNetworkRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ description: 'Instance Pool Private Networks' })
      .exactOptional(),
    template: TemplateRefSchema.meta({ description: 'Instances template' }).exactOptional(),
    'ssh-key': SshKeyRefSchema.nullable()
      .meta({ description: 'Instances SSH key' })
      .exactOptional(),
    'instance-prefix': z
      .string()
      .nullable()
      .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
      .exactOptional(),
    'user-data': z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'Instances Cloud-init user-data' })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.nullable()
      .meta({ description: 'Instance Pool Deploy Target' })
      .exactOptional(),
    'ipv6-enabled': z
      .boolean()
      .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
      .exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Instances disk size in GiB' })
      .exactOptional(),
    'ssh-keys': z
      .array(SshKeyRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({ description: 'Instances SSH keys' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteInstancePoolIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const deleteInstancePoolIdFieldHandler = defineHandler({
  param: z.object({
    id: z.uuid(),
    field: z.enum([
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
  param: z.object({ id: z.uuid() }),
  json: z.object({ instances: z.array(z.uuid()).exactOptional() }),
  response: OperationSchema,
})

export const postInstanceIdCreateSnapshotHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getInstanceIdPasswordHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InstancePasswordSchema,
})

export const putInstanceIdResizeDiskHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Instance disk size in GiB' }),
  }),
  response: OperationSchema,
})

export const putInstanceIdResetPasswordHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putInstanceIdStartHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    'rescue-profile': z
      .enum(['netboot-efi', 'netboot'])
      .meta({
        description: 'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
      })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const postInstanceIdEnableTpmHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putInstanceIdScaleHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ 'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }) }),
  response: OperationSchema,
})

export const putInstanceIdStopHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putInstanceIdAddProtectionHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const deleteInstanceIdFieldHandler = defineHandler({
  param: z.object({ id: z.uuid(), field: z.literal('labels') }),
  response: OperationSchema,
})

export const putInstanceIdRemoveProtectionHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putInstanceIdResetHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    template: TemplateRefSchema.meta({
      description: 'Template to recreate Instance from',
    }).exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Instance disk size in GiB' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getInstanceIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InstanceSchema,
})

export const putInstanceIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
    'user-data': z
      .string()
      .min(1)
      .max(32768)
      .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
      .exactOptional(),
    'public-ip-assignment': PublicIpAssignmentSchema.meta({
      description: 'Assign public IP to the Instance',
    }).exactOptional(),
    labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({ description: 'Enable/Disable Application Consistent Snapshot for Instance' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteInstanceIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putInstanceIdRebootHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getInstanceHandler = defineHandler({
  query: z.object({
    'manager-id': z.uuid().exactOptional(),
    'manager-type': z.literal('instance-pool').exactOptional(),
    'ip-address': z.string().exactOptional(),
    labels: z.string().exactOptional(),
  }),
  response: z.object({
    instances: z
      .array(
        z
          .object({
            'public-ip-assignment': PublicIpAssignmentSchema.meta({
              description: 'Instance public IP assignment',
            }).exactOptional(),
            labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
            'security-groups': z
              .array(SecurityGroupSchema)
              .meta({ description: 'Instance Security Groups' })
              .exactOptional(),
            name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
            'instance-type': InstanceTypeSchema.meta({
              description: 'Instance Type',
            }).exactOptional(),
            'private-networks': z
              .array(
                z
                  .object({
                    id: z.uuid().meta({ description: 'Private Network ID' }).exactOptional(),
                    'mac-address': z
                      .string()
                      .meta({ description: 'Private Network MAC address' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Private Network' }),
              )
              .meta({ description: 'Instance Private Networks' })
              .exactOptional(),
            template: TemplateSchema.meta({ description: 'Instance Template' }).exactOptional(),
            state: InstanceStateSchema.meta({ description: 'Instance state' }).exactOptional(),
            'ssh-key': SshKeySchema.meta({ description: 'Instance SSH Key' }).exactOptional(),
            'mac-address': z.string().meta({ description: 'Instance MAC address' }).exactOptional(),
            manager: ManagerSchema.meta({ description: 'Instance manager' }).exactOptional(),
            'ipv6-address': z
              .string()
              .meta({ description: 'Instance IPv6 address' })
              .exactOptional(),
            id: z.uuid().meta({ description: 'Instance ID' }).exactOptional(),
            'ssh-keys': z
              .array(SshKeySchema)
              .meta({ description: 'Instance SSH Keys' })
              .exactOptional(),
            'created-at': z.iso
              .datetime({ offset: true })
              .meta({ description: 'Instance creation date' })
              .exactOptional(),
            'public-ip': z
              .ipv4()
              .meta({ description: 'Instance public IPv4 address' })
              .exactOptional(),
          })
          .meta({ description: 'Instance' }),
      )
      .exactOptional(),
  }),
})

export const postInstanceHandler = defineHandler({
  json: z.object({
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({ description: 'Enable application-consistent snapshot for the instance' })
      .exactOptional(),
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instance Anti-affinity Groups' })
      .exactOptional(),
    'public-ip-assignment': PublicIpAssignmentSchema.meta({
      description: 'Assign public IP to the Instance',
    }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    'auto-start': z
      .boolean()
      .meta({ description: 'Start Instance on creation (default: true)' })
      .exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instance Security Groups' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
    'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }),
    template: TemplateRefSchema.meta({ description: 'Instance Template' }),
    'secureboot-enabled': z.boolean().meta({ description: 'Enable secure boot' }).exactOptional(),
    'ssh-key': SshKeyRefSchema.meta({
      description: 'Instance SSH Key',
      deprecated: true,
    }).exactOptional(),
    'user-data': z
      .string()
      .min(1)
      .max(32768)
      .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
      .exactOptional(),
    'tpm-enabled': z
      .boolean()
      .meta({ description: 'Enable Trusted Platform Module (TPM)' })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.meta({
      description: 'Instance Deploy Target',
    }).exactOptional(),
    'ipv6-enabled': z
      .boolean()
      .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
      .exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(10n).max(51200n))
      .meta({ description: 'Instance disk size in GiB' }),
    'ssh-keys': z
      .array(SshKeyRefSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Instance SSH Keys' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const postInstanceInstanceIdRevertSnapshotHandler = defineHandler({
  param: z.object({ 'instance-id': z.uuid() }),
  json: z.object({ id: z.uuid().meta({ description: 'Snapshot ID' }) }),
  response: OperationSchema,
})

export const postDbaasValkeyNameMigrationStopHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const putDbaasValkeyServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({
    password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const putDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({ 'access-control': DbaasValkeyUserAccessControlSchema.exactOptional() }),
  response: OperationSchema,
})

export const deleteDbaasValkeyServiceNameUserUsernameHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const getDbaasValkeyNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceValkeySchema,
})

export const putDbaasValkeyNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    migration: z
      .object({
        host: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Hostname or IP address of the server where to migrate data from' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Port number of the server where to migrate data from' }),
        password: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'Password for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        ssl: z
          .boolean()
          .meta({ description: 'The server where to migrate data from is secured with SSL' })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'User name for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        dbname: z
          .string()
          .min(1)
          .max(63)
          .meta({ description: 'Database name for bootstrapping the initial connection' })
          .exactOptional(),
        'ignore-dbs': z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          })
          .exactOptional(),
        method: EnumMigrationMethodSchema.meta({
          description: 'The migration method to be used',
        }).exactOptional(),
      })
      .meta({ description: 'Migrate data from existing server' })
      .exactOptional(),
    version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
    'valkey-settings': JsonSchemaValkeySchema.meta({
      description: 'Valkey.conf settings',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasValkeyNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'valkey-settings': JsonSchemaValkeySchema.meta({
      description: 'Valkey.conf settings',
    }).exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'fork-from-service': DbaasServiceNameSchema.meta({
      description: 'Service to fork from',
    }).exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
    'recovery-backup-name': z
      .string()
      .min(1)
      .meta({
        description: 'Name of a backup to recover from for services that support backup names',
      })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    migration: z
      .object({
        host: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Hostname or IP address of the server where to migrate data from' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Port number of the server where to migrate data from' }),
        password: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'Password for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        ssl: z
          .boolean()
          .meta({ description: 'The server where to migrate data from is secured with SSL' })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'User name for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        dbname: z
          .string()
          .min(1)
          .max(63)
          .meta({ description: 'Database name for bootstrapping the initial connection' })
          .exactOptional(),
        'ignore-dbs': z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          })
          .exactOptional(),
        method: EnumMigrationMethodSchema.meta({
          description: 'The migration method to be used',
        }).exactOptional(),
      })
      .meta({ description: 'Migrate data from existing server' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasValkeyNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const putDbaasValkeyNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasValkeyServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserValkeySecretsSchema,
})

export const getDbaasValkeyServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasValkeyUsersSchema,
})

export const postDbaasValkeyServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({
    username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
    'access-control': DbaasValkeyUserAccessControlSchema.exactOptional(),
  }),
  response: OperationSchema,
})

export const getReverseDnsElasticIpIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ReverseDnsRecordSchema,
})

export const postReverseDnsElasticIpIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ 'domain-name': z.string().min(1).max(253).exactOptional() }),
  response: OperationSchema,
})

export const deleteReverseDnsElasticIpIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getReverseDnsInstanceIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ReverseDnsRecordSchema,
})

export const postReverseDnsInstanceIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ 'domain-name': z.string().min(1).max(253).exactOptional() }),
  response: OperationSchema,
})

export const deleteReverseDnsInstanceIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getAntiAffinityGroupHandler = defineHandler({
  response: z.object({ 'anti-affinity-groups': z.array(AntiAffinityGroupSchema).exactOptional() }),
})

export const postAntiAffinityGroupHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Anti-affinity Group name' }),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Anti-affinity Group description' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getAntiAffinityGroupIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: AntiAffinityGroupSchema,
})

export const deleteAntiAffinityGroupIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getUsageReportHandler = defineHandler({
  query: z.object({ period: z.string().exactOptional() }),
  response: z.object({
    usage: z
      .array(
        z
          .object({
            from: z
              .string()
              .meta({ description: 'Period Start Date', readOnly: true })
              .exactOptional(),
            to: z.string().meta({ description: 'Period End Date', readOnly: true }).exactOptional(),
            product: z.string().meta({ description: 'Product', readOnly: true }).exactOptional(),
            variable: z.string().meta({ description: 'Variable', readOnly: true }).exactOptional(),
            description: z
              .string()
              .meta({ description: 'Description', readOnly: true })
              .exactOptional(),
            quantity: z.string().meta({ description: 'Quantity', readOnly: true }).exactOptional(),
            unit: z.string().meta({ description: 'Unit', readOnly: true }).exactOptional(),
          })
          .meta({ description: 'Usage' }),
      )
      .exactOptional(),
  }),
})

export const getEventHandler = defineHandler({
  query: z.object({
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(EventSchema),
})

export const deleteSecurityGroupIdRulesRuleIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'rule-id': z.uuid() }),
  response: OperationSchema,
})

export const getSecurityGroupHandler = defineHandler({
  query: z.object({ visibility: z.enum(['private', 'public']).exactOptional() }),
  response: z.object({ 'security-groups': z.array(SecurityGroupSchema).exactOptional() }),
})

export const postSecurityGroupHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Security Group name' }),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Security Group description' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getSecurityGroupIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SecurityGroupSchema,
})

export const deleteSecurityGroupIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putSecurityGroupIdAttachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
  response: OperationSchema,
})

export const postSecurityGroupIdRulesHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    'flow-direction': z
      .enum(['ingress', 'egress'])
      .meta({ description: 'Network flow direction to match' }),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Security Group rule description' })
      .exactOptional(),
    network: z.string().meta({ description: 'CIDR-formatted network allowed' }).exactOptional(),
    'security-group': SecurityGroupResourceSchema.meta({
      description: 'Security Group allowed',
    }).exactOptional(),
    protocol: z
      .enum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'])
      .meta({ description: 'Network protocol' }),
    icmp: z
      .object({
        code: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n).max(254n))
          .nullable()
          .exactOptional(),
        type: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n).max(254n))
          .nullable()
          .exactOptional(),
      })
      .meta({ description: 'ICMP details (default: -1 (ANY))' })
      .exactOptional(),
    'start-port': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: 'Start port of the range' })
      .exactOptional(),
    'end-port': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(65535n))
      .meta({ description: 'End port of the range' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const putSecurityGroupIdRemoveSourceHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ cidr: z.string().meta({ description: 'CIDR-formatted network to remove' }) }),
  response: OperationSchema,
})

export const putSecurityGroupIdDetachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
  response: OperationSchema,
})

export const putSecurityGroupIdAddSourceHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ cidr: z.string().meta({ description: 'CIDR-formatted network to add' }) }),
  response: OperationSchema,
})

export const putDbaasGrafanaNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasGrafanaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserGrafanaSecretsSchema,
})

export const putDbaasGrafanaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({
    password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const getDbaasGrafanaNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceGrafanaSchema,
})

export const putDbaasGrafanaNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'grafana-settings': JsonSchemaGrafanaSchema.meta({
      description: 'Grafana specific settings',
    }).exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasGrafanaNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'fork-from-service': DbaasServiceNameSchema.meta({
      description: 'Service to fork from',
    }).exactOptional(),
    'grafana-settings': JsonSchemaGrafanaSchema.meta({
      description: 'Grafana specific settings',
    }).exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasGrafanaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const postKmsKeyIdDisableKeyRotationHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DisableKmsKeyRotationResponseSchema,
})

export const getKmsKeyIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: GetKmsKeyResponseSchema,
})

export const postKmsKeyIdEnableHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SuccessResponseSchema,
})

export const getKmsKeyIdListKeyRotationsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ListKmsKeyRotationsResponseSchema,
})

export const postKmsKeyIdEnableKeyRotationHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: EnableKmsKeyRotationRequestSchema,
  response: EnableKmsKeyRotationResponseSchema,
})

export const postKmsKeyIdRotateHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: RotateKmsKeyResponseSchema,
})

export const postKmsKeyIdDecryptHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: DecryptRequestSchema,
  response: DecryptResponseSchema,
})

export const postKmsKeyIdDisableHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SuccessResponseSchema,
})

export const postKmsKeyIdEncryptHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: EncryptRequestSchema,
  response: EncryptResponseSchema,
})

export const getKmsKeyHandler = defineHandler({ response: ListKmsKeysResponseSchema })

export const postKmsKeyHandler = defineHandler({
  json: CreateKmsKeyRequestSchema,
  response: CreateKmsKeyResponseSchema,
})

export const postKmsKeyIdScheduleDeletionHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ScheduleKmsKeyDeletionRequestSchema,
  response: ScheduleKmsKeyDeletionResponseSchema,
})

export const postKmsKeyIdReEncryptHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ReEncryptRequestSchema,
  response: ReEncryptResponseSchema,
})

export const postKmsKeyIdReplicateHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ReplicateKmsKeyRequestSchema,
  response: SuccessResponseSchema,
})

export const postKmsKeyIdCancelDeletionHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SuccessResponseSchema,
})

export const postKmsKeyIdGenerateDataKeyHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: GenerateDataKeyRequestSchema,
  response: GenerateDataKeyResponseSchema,
})

export const postDbaasPostgresServiceUpgradeCheckHandler = defineHandler({
  param: z.object({ service: DbaasServiceNameSchema }),
  json: z.object({
    'target-version': DbaasPgTargetVersionsSchema.meta({
      description: 'Target version for upgrade',
    }),
  }),
  response: DbaasTaskSchema,
})

export const postDbaasPostgresServiceNameConnectionPoolHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({
    name: DbaasPgPoolNameSchema.meta({ description: 'Connection pool name' }),
    'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
    mode: EnumPgPoolModeSchema.meta({ description: 'PGBouncer pool mode' }).exactOptional(),
    size: DbaasPgPoolSizeSchema.meta({
      description: "Size of PGBouncer's PostgreSQL side connection pool",
    }).exactOptional(),
    username: DbaasPgPoolUsernameSchema.meta({ description: 'Pool username' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasPostgresServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: z.object({
    'service-name': DbaasServiceNameSchema,
    'database-name': DbaasPgDatabaseNameSchema,
  }),
  response: OperationSchema,
})

export const postDbaasPostgresNameMigrationStopHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const postDbaasPostgresServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({
    username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
    'allow-replication': z.boolean().exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasPostgresServiceNameDatabaseHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({
    'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
    'lc-collate': z
      .string()
      .max(128)
      .meta({ description: 'Default string sort order (LC_COLLATE) for PostgreSQL database' })
      .exactOptional(),
    'lc-ctype': z
      .string()
      .max(128)
      .meta({ description: 'Default character classification (LC_CTYPE) for PostgreSQL database' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasPostgresServiceNameUserUsernameHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const putDbaasPostgresServiceNameUserUsernameAllowReplicationHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({ 'allow-replication': z.boolean().exactOptional() }),
  response: DbaasPostgresUsersSchema,
})

export const putDbaasPostgresNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const putDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: z.object({
    'service-name': DbaasServiceNameSchema,
    'connection-pool-name': DbaasPgPoolNameSchema,
  }),
  json: z.object({
    'database-name': DbaasDatabaseNameSchema.meta({
      description: 'Service database name',
    }).exactOptional(),
    mode: EnumPgPoolModeSchema.meta({ description: 'PGBouncer pool mode' }).exactOptional(),
    size: DbaasPgPoolSizeSchema.meta({
      description: "Size of PGBouncer's PostgreSQL side connection pool",
    }).exactOptional(),
    username: DbaasPgPoolUsernameSchema.meta({ description: 'Pool username' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler = defineHandler({
  param: z.object({
    'service-name': DbaasServiceNameSchema,
    'connection-pool-name': DbaasPgPoolNameSchema,
  }),
  response: OperationSchema,
})

export const getDbaasPostgresServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserPostgresSecretsSchema,
})

export const getDbaasPostgresNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServicePgSchema,
})

export const putDbaasPostgresNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'pgbouncer-settings': JsonSchemaPgbouncerSchema.meta({
      description: 'PGBouncer connection pooling settings',
    }).exactOptional(),
    'backup-schedule': z
      .object({
        'backup-hour': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(23n))
          .nullable()
          .meta({
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
        'backup-minute': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(59n))
          .nullable()
          .meta({
            description:
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    variant: EnumPgVariantSchema.meta({
      description:
        'Variant of the PostgreSQL service, may affect the features that are exposed by default',
    }).exactOptional(),
    'timescaledb-settings': JsonSchemaTimescaledbSchema.meta({
      description: 'TimescaleDB extension configuration values',
    }).exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'pgaudit-settings': JsonSchemaPgauditSchema.meta({
      description: 'PGAudit settings',
    }).exactOptional(),
    'synchronous-replication': EnumPgSynchronousReplicationSchema.meta({
      description:
        'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
    }).exactOptional(),
    'pglookout-settings': JsonSchemaPglookoutSchema.meta({
      description: 'PGLookout settings',
    }).exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    version: z.string().meta({ description: 'Version' }).exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    'work-mem': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(1024n))
      .meta({
        description:
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
      })
      .exactOptional(),
    'shared-buffers-percentage': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(20n).max(60n))
      .meta({
        description:
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
      })
      .exactOptional(),
    'pg-settings': JsonSchemaPgSchema.meta({
      description: 'PostgreSQL-specific settings',
    }).exactOptional(),
    migration: z
      .object({
        host: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Hostname or IP address of the server where to migrate data from' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Port number of the server where to migrate data from' }),
        password: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'Password for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        ssl: z
          .boolean()
          .meta({ description: 'The server where to migrate data from is secured with SSL' })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'User name for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        dbname: z
          .string()
          .min(1)
          .max(63)
          .meta({ description: 'Database name for bootstrapping the initial connection' })
          .exactOptional(),
        'ignore-dbs': z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          })
          .exactOptional(),
        method: EnumMigrationMethodSchema.meta({
          description: 'The migration method to be used',
        }).exactOptional(),
      })
      .meta({ description: 'Migrate data from existing server' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasPostgresNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'pgbouncer-settings': JsonSchemaPgbouncerSchema.meta({
      description: 'PGBouncer connection pooling settings',
    }).exactOptional(),
    'backup-schedule': z
      .object({
        'backup-hour': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(23n))
          .nullable()
          .meta({
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
        'backup-minute': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(59n))
          .nullable()
          .meta({
            description:
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    variant: EnumPgVariantSchema.meta({
      description:
        'Variant of the PostgreSQL service, may affect the features that are exposed by default',
    }).exactOptional(),
    integrations: z
      .array(
        z.object({
          type: z.literal('read_replica').meta({ description: 'Integration type' }),
          'source-service': DbaasServiceNameSchema.meta({
            description: 'A source service',
          }).exactOptional(),
          'dest-service': DbaasServiceNameSchema.meta({
            description: 'A destination service',
          }).exactOptional(),
          settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
        }),
      )
      .meta({ description: 'Service integrations to be enabled when creating the service.' })
      .exactOptional(),
    'timescaledb-settings': JsonSchemaTimescaledbSchema.meta({
      description: 'TimescaleDB extension configuration values',
    }).exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'pgaudit-settings': JsonSchemaPgauditSchema.meta({
      description: 'PGAudit settings',
    }).exactOptional(),
    'fork-from-service': DbaasServiceNameSchema.meta({
      description: 'Service to fork from',
    }).exactOptional(),
    'synchronous-replication': EnumPgSynchronousReplicationSchema.meta({
      description:
        'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
    }).exactOptional(),
    'recovery-backup-time': z
      .string()
      .min(1)
      .meta({
        description:
          'ISO time of a backup to recover from for services that support arbitrary times',
      })
      .exactOptional(),
    'pglookout-settings': JsonSchemaPglookoutSchema.meta({
      description: 'PGLookout settings',
    }).exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    'admin-username': z
      .string()
      .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Custom username for admin user. This must be set only when a new service is being created.',
      })
      .exactOptional(),
    version: DbaasPgTargetVersionsSchema.meta({
      description: 'PostgreSQL major version',
    }).exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    'work-mem': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(1024n))
      .meta({
        description:
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
      })
      .exactOptional(),
    'shared-buffers-percentage': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(20n).max(60n))
      .meta({
        description:
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
      })
      .exactOptional(),
    'pg-settings': JsonSchemaPgSchema.meta({
      description: 'PostgreSQL-specific settings',
    }).exactOptional(),
    'admin-password': z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(8)
      .max(256)
      .meta({
        description:
          'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
      })
      .exactOptional(),
    migration: z
      .object({
        host: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Hostname or IP address of the server where to migrate data from' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Port number of the server where to migrate data from' }),
        password: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'Password for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        ssl: z
          .boolean()
          .meta({ description: 'The server where to migrate data from is secured with SSL' })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'User name for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        dbname: z
          .string()
          .min(1)
          .max(63)
          .meta({ description: 'Database name for bootstrapping the initial connection' })
          .exactOptional(),
        'ignore-dbs': z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          })
          .exactOptional(),
        method: EnumMigrationMethodSchema.meta({
          description: 'The migration method to be used',
        }).exactOptional(),
      })
      .meta({ description: 'Migrate data from existing server' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasPostgresNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const putDbaasPostgresServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({
    password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const putDbaasMysqlServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({
    password: DbaasMysqlUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
    authentication: EnumMysqlAuthenticationPluginSchema.meta({
      description: 'Authentication method',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const getDbaasMysqlNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceMysqlSchema,
})

export const putDbaasMysqlNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'backup-schedule': z
      .object({
        'backup-hour': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(23n))
          .nullable()
          .meta({
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
        'backup-minute': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(59n))
          .nullable()
          .meta({
            description:
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'mysql-settings': JsonSchemaMysqlSchema.meta({
      description: 'MySQL-specific settings',
    }).exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    version: z.string().meta({ description: 'MySQL version' }).exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    migration: z
      .object({
        host: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Hostname or IP address of the server where to migrate data from' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Port number of the server where to migrate data from' }),
        password: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'Password for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        ssl: z
          .boolean()
          .meta({ description: 'The server where to migrate data from is secured with SSL' })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'User name for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        dbname: z
          .string()
          .min(1)
          .max(63)
          .meta({ description: 'Database name for bootstrapping the initial connection' })
          .exactOptional(),
        'ignore-dbs': z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          })
          .exactOptional(),
        method: EnumMigrationMethodSchema.meta({
          description: 'The migration method to be used',
        }).exactOptional(),
      })
      .meta({ description: 'Migrate data from existing server' })
      .exactOptional(),
    'binlog-retention-period': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(600n).max(86400n))
      .meta({
        description:
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
      })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasMysqlNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'backup-schedule': z
      .object({
        'backup-hour': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(23n))
          .nullable()
          .meta({
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
        'backup-minute': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative().max(59n))
          .nullable()
          .meta({
            description:
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    integrations: z
      .array(
        z.object({
          type: z.literal('read_replica').meta({ description: 'Integration type' }),
          'source-service': DbaasServiceNameSchema.meta({
            description: 'A source service',
          }).exactOptional(),
          'dest-service': DbaasServiceNameSchema.meta({
            description: 'A destination service',
          }).exactOptional(),
          settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
        }),
      )
      .meta({ description: 'Service integrations to be enabled when creating the service.' })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'fork-from-service': DbaasServiceNameSchema.meta({
      description: 'Service to fork from',
    }).exactOptional(),
    'recovery-backup-time': z
      .string()
      .min(1)
      .meta({
        description:
          'ISO time of a backup to recover from for services that support arbitrary times',
      })
      .exactOptional(),
    'mysql-settings': JsonSchemaMysqlSchema.meta({
      description: 'MySQL-specific settings',
    }).exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    'admin-username': z
      .string()
      .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Custom username for admin user. This must be set only when a new service is being created.',
      })
      .exactOptional(),
    version: z.string().min(1).meta({ description: 'MySQL major version' }).exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    'admin-password': DbaasMysqlUserPasswordSchema.meta({
      description:
        'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
    }).exactOptional(),
    migration: z
      .object({
        host: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Hostname or IP address of the server where to migrate data from' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Port number of the server where to migrate data from' }),
        password: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'Password for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        ssl: z
          .boolean()
          .meta({ description: 'The server where to migrate data from is secured with SSL' })
          .exactOptional(),
        username: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'User name for authentication with the server where to migrate data from',
          })
          .exactOptional(),
        dbname: z
          .string()
          .min(1)
          .max(63)
          .meta({ description: 'Database name for bootstrapping the initial connection' })
          .exactOptional(),
        'ignore-dbs': z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          })
          .exactOptional(),
        method: EnumMigrationMethodSchema.meta({
          description: 'The migration method to be used',
        }).exactOptional(),
      })
      .meta({ description: 'Migrate data from existing server' })
      .exactOptional(),
    'binlog-retention-period': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(600n).max(86400n))
      .meta({
        description:
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
      })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasMysqlNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const postDbaasMysqlServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({
    username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
    authentication: EnumMysqlAuthenticationPluginSchema.meta({
      description: 'Authentication option',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasMysqlServiceNameDatabaseDatabaseNameHandler = defineHandler({
  param: z.object({
    'service-name': DbaasServiceNameSchema,
    'database-name': DbaasMysqlDatabaseNameSchema,
  }),
  response: OperationSchema,
})

export const putDbaasMysqlNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasMysqlServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserMysqlSecretsSchema,
})

export const putDbaasMysqlNameEnableWritesHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const postDbaasMysqlNameMigrationStopHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const deleteDbaasMysqlServiceNameUserUsernameHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const postDbaasMysqlServiceNameDatabaseHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({
    'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
  }),
  response: OperationSchema,
})

export const getAiHelpInferenceEngineParametersHandler = defineHandler({
  query: z.object({ version: z.string().exactOptional() }),
  response: GetInferenceEngineHelpResponseSchema,
})

export const getAiModelHandler = defineHandler({ response: ListModelsResponseSchema })

export const postAiModelHandler = defineHandler({
  json: CreateModelRequestSchema,
  response: OperationSchema,
})

export const postAiDeploymentIdScaleHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: ScaleDeploymentRequestSchema,
  response: OperationSchema,
})

export const getAiDeploymentHandler = defineHandler({
  query: z.object({ visibility: z.string().exactOptional() }),
  response: ListDeploymentsResponseSchema,
})

export const postAiDeploymentHandler = defineHandler({
  json: CreateDeploymentRequestSchema,
  response: OperationSchema,
})

export const getAiApiKeyIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: GetAiApiKeyResponseSchema,
})

export const deleteAiApiKeyIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const patchAiApiKeyIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: UpdateAiApiKeyRequestSchema,
  response: UpdateAiApiKeyResponseSchema,
})

export const postAiApiKeyIdRotateHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: RotateAiApiKeyResponseSchema,
})

export const getAiDeploymentIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: GetDeploymentResponseSchema,
})

export const deleteAiDeploymentIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const patchAiDeploymentIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: UpdateDeploymentRequestSchema,
  response: OperationSchema,
})

export const getAiInstanceTypeHandler = defineHandler({
  response: ListAiInstanceTypesResponseSchema,
})

export const getAiModelIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: GetModelResponseSchema,
})

export const deleteAiModelIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getAiApiKeyIdRevealHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: RevealAiApiKeyResponseSchema,
})

export const getAiApiKeyHandler = defineHandler({ response: ListAiApiKeysResponseSchema })

export const postAiApiKeyHandler = defineHandler({
  json: CreateAiApiKeyRequestSchema,
  response: CreateAiApiKeyResponseSchema,
})

export const getAiQuotaHandler = defineHandler({ response: OrgConsumptionQuotaResponseSchema })

export const getAiDeploymentIdApiKeyHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: RevealDeploymentApiKeyResponseSchema,
})

export const getAiDeploymentIdLogsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  query: z.object({
    stream: z.stringbool().exactOptional(),
    tail: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetDeploymentLogsResponseSchema,
})

export const putPrivateNetworkIdAttachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    ip: z
      .ipv4()
      .meta({ description: 'Static IP address lease for the corresponding network interface' })
      .exactOptional(),
    instance: z
      .object({ id: z.uuid().meta({ description: 'Instance ID' }).exactOptional() })
      .meta({ description: 'Compute instance' }),
  }),
  response: OperationSchema,
})

export const putPrivateNetworkIdUpdateIpHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    ip: z
      .ipv4()
      .meta({ description: 'Static IP address lease for the corresponding network interface' })
      .exactOptional(),
    instance: z.object({ id: z.uuid().meta({ description: 'Instance ID' }) }).exactOptional(),
  }),
  response: OperationSchema,
})

export const getPrivateNetworkHandler = defineHandler({
  response: z.object({ 'private-networks': z.array(PrivateNetworkSchema).exactOptional() }),
})

export const postPrivateNetworkHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Private Network name' }),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Private Network description' })
      .exactOptional(),
    netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
    'start-ip': z.ipv4().meta({ description: 'Private Network start IP address' }).exactOptional(),
    'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const putPrivateNetworkIdDetachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
  response: OperationSchema,
})

export const getPrivateNetworkIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: PrivateNetworkSchema,
})

export const putPrivateNetworkIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Private Network name' }).exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Private Network description' })
      .exactOptional(),
    netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
    'start-ip': z.ipv4().meta({ description: 'Private Network start IP address' }).exactOptional(),
    'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deletePrivateNetworkIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const deletePrivateNetworkIdFieldHandler = defineHandler({
  param: z.object({ id: z.uuid(), field: z.literal('labels') }),
  response: OperationSchema,
})

export const postIamRoleIdAssumeHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({
        description:
          'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
      }),
  }),
  response: z.object({
    key: z.string().exactOptional(),
    name: z.string().exactOptional(),
    'org-id': z.string().exactOptional(),
    'role-id': z.string().exactOptional(),
    secret: z.string().exactOptional(),
    'expires-at': z.string().exactOptional(),
  }),
})

export const getIamRoleIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: IamRoleSchema,
})

export const putIamRoleIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    description: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'IAM Role description' })
      .exactOptional(),
    permissions: z
      .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IAM Role permissions' })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'IAM Role labels' }).exactOptional(),
    'max-session-ttl': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
      .exactOptional(),
    'assume-role-policy': IamAssumeRolePolicySchema.meta({
      description: 'IAM Assume role policy',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteIamRoleIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putIamRoleIdPolicyHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: IamPolicySchema,
  response: OperationSchema,
})

export const getIamRoleHandler = defineHandler({
  response: z.object({ 'iam-roles': z.array(IamRoleSchema).exactOptional() }),
})

export const postIamRoleHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(191).meta({ description: 'IAM Role name' }),
    description: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'IAM Role description' })
      .exactOptional(),
    permissions: z
      .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'IAM Role permissions' })
      .exactOptional(),
    editable: z
      .boolean()
      .meta({
        description:
          'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
      })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'IAM Role labels' }).exactOptional(),
    policy: IamPolicySchema.meta({ description: 'IAM Role policy' }).exactOptional(),
    'assume-role-policy': IamAssumeRolePolicySchema.meta({
      description: 'IAM Assume role policy',
    }).exactOptional(),
    'max-session-ttl': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const putVpcVpcIdSubnetSubnetIdAttachHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() }),
  json: z.object({
    instance: InstanceRefSchema.meta({ description: 'Compute instance' }),
    ipv4: z.ipv4().meta({ description: 'Instance IPv4' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const getVpcVpcIdRouteHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid() }),
  response: z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() }),
})

export const getVpcHandler = defineHandler({
  response: z.object({ vpcs: z.array(ListVpcEntrySchema).exactOptional() }),
})

export const postVpcHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'VPC name' }),
    description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const getVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() }),
  response: z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() }),
})

export const postVpcVpcIdSubnetSubnetIdRouteHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() }),
  json: z.object({
    description: z.string().max(4096).meta({ description: 'Route description' }).exactOptional(),
    destination: z.string().meta({ description: 'Route destination CIDR' }),
    target: z.string().meta({ description: 'Route target' }),
  }),
  response: RouteSchema,
})

export const getVpcVpcIdSubnetHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid() }),
  response: z.object({ subnets: z.array(ListSubnetEntrySchema).exactOptional() }),
})

export const postVpcVpcIdSubnetHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Subnet name' }),
    description: z.string().max(4096).meta({ description: 'Subnet description' }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    addressfamily: z.literal('inet4').meta({ description: 'Subnet address family' }),
    'address-space': z.literal('private').meta({ description: 'Subnet address space' }),
    'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteVpcVpcIdSubnetSubnetIdRouteIdHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), id: z.uuid() }),
  response: EmptySchema,
})

export const getVpcVpcIdSubnetIdHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), id: z.uuid() }),
  response: SubnetSchema,
})

export const putVpcVpcIdSubnetIdHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), id: z.uuid() }),
  json: z.object({
    name: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ description: 'Subnet name' })
      .exactOptional(),
    description: z
      .string()
      .max(4096)
      .nullable()
      .meta({ description: 'Subnet description' })
      .exactOptional(),
    labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
    'ipv4-block': z.string().nullable().meta({ description: 'Subnet CIDR' }).exactOptional(),
  }),
  response: SubnetSchema,
})

export const deleteVpcVpcIdSubnetIdHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), id: z.uuid() }),
  response: EmptySchema,
})

export const putVpcVpcIdSubnetSubnetIdDetachHandler = defineHandler({
  param: z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() }),
  json: z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
  response: OperationSchema,
})

export const getVpcIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: VpcSchema,
})

export const putVpcIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).nullable().meta({ description: 'VPC name' }).exactOptional(),
    description: z
      .string()
      .max(4096)
      .nullable()
      .meta({ description: 'VPC description' })
      .exactOptional(),
    labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
  }),
  response: VpcSchema,
})

export const deleteVpcIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: EmptySchema,
})

export const putDbaasThanosNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasThanosServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserThanosSecretsSchema,
})

export const getDbaasThanosNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceThanosSchema,
})

export const putDbaasThanosNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
      .exactOptional(),
    'thanos-settings': JsonSchemaThanosSchema.meta({
      description: 'Thanos specific settings',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasThanosNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
      .exactOptional(),
    'thanos-settings': JsonSchemaThanosSchema.meta({
      description: 'Thanos specific settings',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasThanosNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const getDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: DbaasEndpointElasticsearchOutputSchema,
})

export const putDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  json: DbaasEndpointElasticsearchInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointElasticsearchEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointElasticsearchNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: DbaasEndpointElasticsearchInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasServiceTypeHandler = defineHandler({
  response: z.object({ 'dbaas-service-types': z.array(DbaasServiceTypeSchema).exactOptional() }),
})

export const getDbaasServiceTypeServiceTypeNameHandler = defineHandler({
  param: z.object({ 'service-type-name': z.string() }),
  response: DbaasServiceTypeSchema,
})

export const getInstanceTypeIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: InstanceTypeSchema,
})

export const getInstanceTypeHandler = defineHandler({
  response: z.object({ 'instance-types': z.array(InstanceTypeSchema).exactOptional() }),
})

export const getDbaasClickhouseNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceClickhouseSchema,
})

export const putDbaasClickhouseNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    version: z.string().min(1).meta({ description: 'ClickHouse major version' }).exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'clickhouse-settings': JsonSchemaClickhouseSchema.meta({
      description: 'ClickHouse-specific settings',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasClickhouseNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    version: z.string().min(1).meta({ description: 'ClickHouse major version' }).exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'clickhouse-settings': JsonSchemaClickhouseSchema.meta({
      description: 'ClickHouse-specific settings',
    }).exactOptional(),
    'fork-from-service': DbaasServiceNameSchema.meta({
      description: 'Service to fork from',
    }).exactOptional(),
    'recovery-backup-name': z
      .string()
      .min(1)
      .meta({
        description: 'Name of a backup to recover from for services that support backup names',
      })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasClickhouseNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const getDbaasClickhouseServiceNameRoleHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasClickhouseRolesSchema,
})

export const deleteDbaasClickhouseServiceNameRoleRoleUuidHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, 'role-uuid': z.uuid() }),
  response: OperationSchema,
})

export const putDbaasClickhouseServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({
    password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
  }),
  response: DbaasUserClickhouseSecretsSchema,
})

export const getDbaasClickhouseServiceNameAclConfigHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasClickhouseAclConfigSchema,
})

export const getDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasClickhouseUsersSchema,
})

export const postDbaasClickhouseServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({
    username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
    password: DbaasUserPasswordSchema.meta({ description: 'Password' }).exactOptional(),
    roles: z
      .array(DbaasClickhouseUserRoleInputSchema)
      .meta({ description: 'ClickHouse roles to grant to the user' })
      .exactOptional(),
  }),
  response: DbaasUserClickhouseSecretsSchema,
})

export const getDbaasClickhouseServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserClickhouseSecretsSchema,
})

export const deleteDbaasClickhouseServiceNameUserUserUuidHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, 'user-uuid': z.uuid() }),
  response: OperationSchema,
})

export const putDbaasClickhouseNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getSksTemplateKubeVersionVariantHandler = defineHandler({
  param: z.object({ 'kube-version': z.string(), variant: z.enum(['standard', 'nvidia']) }),
  response: z.object({ 'active-template': z.uuid().exactOptional() }),
})

export const getDbaasServiceHandler = defineHandler({
  response: z.object({ 'dbaas-services': z.array(DbaasServiceCommonSchema).exactOptional() }),
})

export const deleteDbaasServiceNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const getElasticIpHandler = defineHandler({
  response: z.object({ 'elastic-ips': z.array(ElasticIpSchema).exactOptional() }),
})

export const postElasticIpHandler = defineHandler({
  json: z.object({
    addressfamily: z
      .enum(['inet4', 'inet6'])
      .meta({ description: 'Elastic IP address family (default: :inet4)' })
      .exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Elastic IP description' })
      .exactOptional(),
    healthcheck: ElasticIpHealthcheckSchema.meta({
      description: 'Elastic IP healthcheck',
    }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteElasticIpIdFieldHandler = defineHandler({
  param: z.object({ id: z.uuid(), field: z.literal('description') }),
  response: OperationSchema,
})

export const putElasticIpIdDetachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
  response: OperationSchema,
})

export const putElasticIpIdAttachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ instance: InstanceRefSchema.meta({ description: 'Compute instance' }) }),
  response: OperationSchema,
})

export const getElasticIpIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ElasticIpSchema,
})

export const putElasticIpIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    description: z
      .string()
      .max(255)
      .meta({ description: 'Elastic IP description' })
      .exactOptional(),
    healthcheck: ElasticIpHealthcheckSchema.meta({
      description: 'Elastic IP healthcheck',
    }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteElasticIpIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getZoneHandler = defineHandler({
  response: z.object({ zones: z.array(ZoneSchema).exactOptional() }),
})

export const postDbaasExternalEndpointRsyslogNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: DbaasEndpointRsyslogInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: DbaasExternalEndpointRsyslogOutputSchema,
})

export const putDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  json: DbaasEndpointRsyslogInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointRsyslogEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: OperationSchema,
})

export const postSksClusterKubeconfigIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: SksKubeconfigRequestSchema,
  response: z.object({ kubeconfig: z.string().exactOptional() }),
})

export const getDnsDomainDomainIdRecordHandler = defineHandler({
  param: z.object({ 'domain-id': z.uuid() }),
  response: z.object({ 'dns-domain-records': z.array(DnsDomainRecordSchema).exactOptional() }),
})

export const postDnsDomainDomainIdRecordHandler = defineHandler({
  param: z.object({ 'domain-id': z.uuid() }),
  json: z.object({
    name: z.string().meta({ description: 'DNS domain record name' }),
    type: z
      .enum([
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
      ])
      .meta({ description: 'DNS domain record type' }),
    content: z.string().meta({ description: 'DNS domain record content' }),
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'DNS domain record TTL' })
      .exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'DNS domain record priority' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getDnsDomainHandler = defineHandler({
  response: z.object({ 'dns-domains': z.array(DnsDomainSchema).exactOptional() }),
})

export const postDnsDomainHandler = defineHandler({
  json: z
    .object({ 'unicode-name': z.string().meta({ description: 'Domain name' }).exactOptional() })
    .meta({ description: 'DNS Domain' }),
  response: OperationSchema,
})

export const getDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }),
  response: DnsDomainRecordSchema,
})

export const putDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }),
  json: z.object({
    name: z.string().meta({ description: 'DNS domain record name' }).exactOptional(),
    content: z.string().meta({ description: 'DNS domain record content' }).exactOptional(),
    ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'DNS domain record TTL' })
      .exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'DNS domain record priority' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDnsDomainDomainIdRecordRecordIdHandler = defineHandler({
  param: z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }),
  response: OperationSchema,
})

export const getDnsDomainIdZoneHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({ 'zone-file': z.string().exactOptional() }),
})

export const getDnsDomainIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DnsDomainSchema,
})

export const deleteDnsDomainIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getDbaasCaCertificateHandler = defineHandler({
  response: z.object({ certificate: z.string().exactOptional() }),
})

export const getDbaasSettingsGrafanaHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        grafana: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'Grafana configuration values' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postEnvironmentalImpactEstimateHandler = defineHandler({
  json: z.object({ sku: z.string(), metadata: z.object({}).exactOptional() }),
  response: z.object({ impact: z.record(z.string(), ImpactValueWithUnitSchema) }),
})

export const getEnvironmentalImpactReportHandler = defineHandler({
  query: z.object({ from: z.string().exactOptional(), to: z.string().exactOptional() }),
  response: ImpactBreakdownSchema,
})

export const getDeployTargetHandler = defineHandler({
  response: z.object({ 'deploy-targets': z.array(DeployTargetSchema).exactOptional() }),
})

export const getDeployTargetIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DeployTargetSchema,
})

export const getLiveBalanceHandler = defineHandler({ response: LiveBalanceSchema })

export const putBlockStorageIdAttachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    instance: InstanceRefSchema.meta({
      description:
        'Instance to attach to, this can only be done if the volume is not currently attached',
    }),
  }),
  response: OperationSchema,
})

export const getBlockStorageIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: BlockStorageVolumeSchema,
})

export const putBlockStorageIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().max(255).nullable().meta({ description: 'Volume name' }).exactOptional(),
    labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteBlockStorageIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const postBlockStorageIdCreateSnapshotHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Snapshot name' }).exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const putBlockStorageIdResizeVolumeHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Volume size in GiB' }),
  }),
  response: BlockStorageVolumeSchema,
})

export const putBlockStorageIdDetachHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getBlockStorageHandler = defineHandler({
  query: z.object({ 'instance-id': z.uuid().exactOptional() }),
  response: z.object({
    'block-storage-volumes': z.array(BlockStorageVolumeSchema).exactOptional(),
  }),
})

export const postBlockStorageHandler = defineHandler({
  json: z.object({
    name: z.string().max(255).meta({ description: 'Volume name' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
      })
      .exactOptional(),
    labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
    'block-storage-snapshot': BlockStorageSnapshotRefSchema.meta({
      description: 'Block storage snapshot',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const getDbaasKafkaNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasServiceKafkaSchema,
})

export const putDbaasKafkaNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'authentication-methods': z
      .object({
        certificate: z
          .boolean()
          .meta({ description: 'Enable certificate/SSL authentication' })
          .exactOptional(),
        sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
      })
      .meta({ description: 'Kafka authentication methods' })
      .exactOptional(),
    'kafka-rest-enabled': z
      .boolean()
      .meta({ description: 'Enable Kafka-REST service' })
      .exactOptional(),
    'kafka-connect-enabled': z
      .boolean()
      .meta({
        description:
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'schema-registry-settings': JsonSchemaSchemaRegistrySchema.meta({
      description: 'Schema Registry configuration',
    }).exactOptional(),
    'kafka-rest-settings': JsonSchemaKafkaRestSchema.meta({
      description: 'Kafka REST configuration',
    }).exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'kafka-connect-settings': JsonSchemaKafkaConnectSchema.meta({
      description: 'Kafka Connect configuration values',
    }).exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    'kafka-settings': JsonSchemaKafkaSchema.meta({
      description: 'Kafka-specific settings',
    }).exactOptional(),
    'schema-registry-enabled': z
      .boolean()
      .meta({ description: 'Enable Schema-Registry service' })
      .exactOptional(),
    version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasKafkaNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: z.object({
    'authentication-methods': z
      .object({
        certificate: z
          .boolean()
          .meta({ description: 'Enable certificate/SSL authentication' })
          .exactOptional(),
        sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
      })
      .meta({ description: 'Kafka authentication methods' })
      .exactOptional(),
    'kafka-rest-enabled': z
      .boolean()
      .meta({ description: 'Enable Kafka-REST service' })
      .exactOptional(),
    'kafka-connect-enabled': z
      .boolean()
      .meta({
        description:
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
      })
      .exactOptional(),
    'ip-filter': z
      .array(z.string())
      .meta({
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      })
      .exactOptional(),
    'schema-registry-settings': JsonSchemaSchemaRegistrySchema.meta({
      description: 'Schema Registry configuration',
    }).exactOptional(),
    'kafka-rest-settings': JsonSchemaKafkaRestSchema.meta({
      description: 'Kafka REST configuration',
    }).exactOptional(),
    'termination-protection': z
      .boolean()
      .meta({ description: 'Service is protected against termination and powering off' })
      .exactOptional(),
    'kafka-connect-settings': JsonSchemaKafkaConnectSchema.meta({
      description: 'Kafka Connect configuration values',
    }).exactOptional(),
    maintenance: z
      .object({
        dow: z
          .enum([
            'saturday',
            'tuesday',
            'never',
            'wednesday',
            'sunday',
            'friday',
            'monday',
            'thursday',
          ])
          .meta({ description: 'Day of week for installing updates' }),
        time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
      })
      .meta({ description: 'Automatic maintenance settings' })
      .exactOptional(),
    'kafka-settings': JsonSchemaKafkaSchema.meta({
      description: 'Kafka-specific settings',
    }).exactOptional(),
    'schema-registry-enabled': z
      .boolean()
      .meta({ description: 'Enable Schema-Registry service' })
      .exactOptional(),
    version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
    plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
  }),
  response: OperationSchema,
})

export const deleteDbaasKafkaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const postDbaasKafkaNameSchemaRegistryAclConfigHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: DbaasKafkaSchemaRegistryAclEntrySchema,
  response: OperationSchema,
})

export const getDbaasKafkaServiceNameConnectPasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  response: DbaasUserKafkaConnectSecretsSchema,
})

export const postDbaasKafkaServiceNameUserHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  json: z.object({ username: DbaasUserUsernameSchema.meta({ description: 'Username' }) }),
  response: OperationSchema,
})

export const postDbaasKafkaNameTopicAclConfigHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  json: DbaasKafkaTopicAclEntrySchema,
  response: OperationSchema,
})

export const deleteDbaasKafkaNameSchemaRegistryAclConfigAclIdHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
  response: OperationSchema,
})

export const deleteDbaasKafkaServiceNameUserUsernameHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: OperationSchema,
})

export const getDbaasKafkaServiceNameUserUsernamePasswordRevealHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  response: DbaasUserKafkaSecretsSchema,
})

export const putDbaasKafkaNameMaintenanceStartHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: OperationSchema,
})

export const getDbaasKafkaNameAclConfigHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasKafkaAclsSchema,
})

export const putDbaasKafkaServiceNameUserUsernamePasswordResetHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
  json: z.object({
    password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteDbaasKafkaNameTopicAclConfigAclIdHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }),
  response: OperationSchema,
})

export const getSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }),
  response: SksNodepoolSchema,
})

export const putSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }),
  json: z.object({
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .max(8)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Anti-affinity Groups' })
      .exactOptional(),
    description: z.string().max(255).meta({ description: 'Nodepool description' }).exactOptional(),
    'public-ip-assignment': z
      .enum(['inet4', 'dual'])
      .meta({
        description:
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
      })
      .exactOptional(),
    labels: SksNodepoolLabelsSchema.meta({ description: 'Nodepool labels' }).exactOptional(),
    taints: SksNodepoolTaintsSchema.meta({ description: 'Nodepool taints' }).exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .max(16)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Security Groups' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Nodepool name, lowercase only' })
      .exactOptional(),
    'instance-type': InstanceTypeRefSchema.meta({
      description: 'Nodepool instances type',
    }).exactOptional(),
    'private-networks': z
      .array(PrivateNetworkRefSchema)
      .max(16)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Private Networks' })
      .exactOptional(),
    'kubelet-image-gc': KubeletImageGcSchema.meta({
      description: 'Kubelet image GC options',
    }).exactOptional(),
    'instance-prefix': z
      .string()
      .min(1)
      .max(30)
      .meta({
        description: 'Prefix to apply to managed instances names (default: pool), lowercase only',
      })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.nullable()
      .meta({ description: 'Nodepool Deploy Target' })
      .exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(20n).max(51200n))
      .meta({ description: 'Nodepool instances disk size in GiB' })
      .exactOptional(),
    'nvidia-mig-profiles': NvidiaMigProfilesSchema.nullable()
      .meta({ description: 'Nvidia MIG Profiles' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteSksClusterIdNodepoolSksNodepoolIdHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }),
  response: OperationSchema,
})

export const getSksClusterIdAuthorityAuthorityCertHandler = defineHandler({
  param: z.object({ id: z.uuid(), authority: z.enum(['control-plane', 'aggregation', 'kubelet']) }),
  response: z.object({ cacert: z.string().exactOptional() }),
})

export const putSksClusterIdNodepoolSksNodepoolIdScaleHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }),
  json: z.object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().nonnegative())
      .meta({ description: 'Number of instances' }),
  }),
  response: OperationSchema,
})

export const putSksClusterIdUpgradeServiceLevelHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putSksClusterIdRotateCsiCredentialsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putSksClusterIdNodepoolSksNodepoolIdEvictHandler = defineHandler({
  param: z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }),
  json: z.object({
    instances: z
      .array(z.uuid())
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getSksClusterHandler = defineHandler({
  response: z.object({ 'sks-clusters': z.array(SksClusterSchema).exactOptional() }),
})

export const postSksClusterHandler = defineHandler({
  json: z.object({
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'Cluster description' })
      .exactOptional(),
    labels: SksClusterLabelsSchema.meta({ description: 'Cluster Labels' }).exactOptional(),
    cni: z.enum(['calico', 'cilium']).meta({ description: 'Cluster CNI' }).exactOptional(),
    'auto-upgrade': z
      .boolean()
      .meta({
        description:
          'Enable auto upgrade of the control plane to the latest patch version available',
      })
      .exactOptional(),
    networking: NetworkingSchema.meta({
      description: 'Cluster networking configuration',
    }).exactOptional(),
    oidc: SksOidcSchema.meta({ description: 'Cluster OpenID configmap' }).exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Cluster name' }),
    'create-default-security-group': z
      .boolean()
      .nullable()
      .meta({
        description: 'Creates an ad-hoc security group based on the choice of the selected CNI',
      })
      .exactOptional(),
    'enable-kube-proxy': z
      .boolean()
      .meta({
        description:
          'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
      })
      .exactOptional(),
    level: z.enum(['starter', 'pro']).meta({ description: 'Cluster service level' }),
    'feature-gates': z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'A list of Kubernetes-only Alpha features to enable for API server component',
      })
      .exactOptional(),
    addons: z
      .array(
        z.enum([
          'exoscale-cloud-controller',
          'exoscale-container-storage-interface',
          'metrics-server',
          'karpenter',
        ]),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Cluster addons' })
      .exactOptional(),
    audit: SksAuditCreateSchema.meta({
      description: 'Kubernetes Audit Log Configuration',
    }).exactOptional(),
    version: z.string().meta({ description: 'Control plane Kubernetes version' }),
  }),
  response: OperationSchema,
})

export const getSksClusterIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SksClusterSchema,
})

export const putSksClusterIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    description: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'Cluster description' })
      .exactOptional(),
    labels: SksClusterLabelsSchema.meta({ description: 'Cluster labels' }).exactOptional(),
    'auto-upgrade': z
      .boolean()
      .meta({
        description:
          'Enable auto upgrade of the control plane to the latest patch version available',
      })
      .exactOptional(),
    oidc: SksOidcSchema.nullable()
      .meta({ description: 'Cluster OpenID configmap' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Cluster name' }).exactOptional(),
    'enable-operators-ca': z
      .boolean()
      .meta({
        description:
          'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
      })
      .exactOptional(),
    'feature-gates': z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .nullable()
      .meta({
        description: 'A list of Kubernetes-only Alpha features to enable for API server component',
      })
      .exactOptional(),
    addons: z
      .array(
        z.enum([
          'exoscale-cloud-controller',
          'exoscale-container-storage-interface',
          'metrics-server',
          'karpenter',
        ]),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Cluster addons' })
      .exactOptional(),
    audit: SksAuditUpdateSchema.meta({
      description: 'Kubernetes Audit Log Configuration',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteSksClusterIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getSksClusterIdInspectionHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.record(z.string(), z.any()),
})

export const putSksClusterIdRotateCcmCredentialsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putSksClusterIdGenerateKarpenterNodepoolHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({ nodepool: z.string().exactOptional() }),
})

export const putSksClusterIdGenerateKarpenterExoscaleNodeclassHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({ 'exoscale-nodeclass': z.string().exactOptional() }),
})

export const postSksClusterIdNodepoolHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    'anti-affinity-groups': z
      .array(AntiAffinityGroupRefSchema)
      .max(8)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Anti-affinity Groups' })
      .exactOptional(),
    description: z.string().max(255).meta({ description: 'Nodepool description' }).exactOptional(),
    'public-ip-assignment': z
      .enum(['inet4', 'dual'])
      .meta({
        description:
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
      })
      .exactOptional(),
    labels: SksNodepoolLabelsSchema.meta({ description: 'Nodepool labels' }).exactOptional(),
    taints: SksNodepoolTaintsSchema.meta({ description: 'Nodepool taints' }).exactOptional(),
    'security-groups': z
      .array(SecurityGroupRefSchema)
      .max(16)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Security Groups' })
      .exactOptional(),
    name: z.string().min(1).max(255).meta({ description: 'Nodepool name, lowercase only' }),
    'instance-type': InstanceTypeRefSchema.meta({ description: 'Nodepool instances type' }),
    'private-networks': z
      .array(PrivateNetworkRefSchema)
      .max(16)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool Private Networks' })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Number of instances' }),
    'kubelet-image-gc': KubeletImageGcSchema.meta({
      description: 'Kubelet image GC options',
    }).exactOptional(),
    'instance-prefix': z
      .string()
      .min(1)
      .max(30)
      .meta({ description: 'Prefix to apply to instances names (default: pool), lowercase only' })
      .exactOptional(),
    'deploy-target': DeployTargetRefSchema.meta({
      description: 'Nodepool Deploy Target',
    }).exactOptional(),
    addons: z
      .array(z.literal('storage-lvm'))
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Nodepool addons' })
      .exactOptional(),
    'disk-size': z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(20n).max(51200n))
      .meta({ description: 'Nodepool instances disk size in GiB' }),
    'nvidia-mig-profiles': NvidiaMigProfilesSchema.meta({
      description: 'Nvidia MIG Profiles',
    }).exactOptional(),
  }),
  response: OperationSchema,
})

export const putSksClusterIdRotateKarpenterCredentialsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putSksClusterIdRotateOperatorsCaHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const putSksClusterIdUpgradeHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ version: z.string().meta({ description: 'Control plane Kubernetes version' }) }),
  response: OperationSchema,
})

export const getBlockStorageSnapshotIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: BlockStorageSnapshotSchema,
})

export const putBlockStorageSnapshotIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().max(255).nullable().meta({ description: 'Snapshot name' }).exactOptional(),
    labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteBlockStorageSnapshotIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getBlockStorageSnapshotHandler = defineHandler({
  response: z.object({
    'block-storage-snapshots': z.array(BlockStorageSnapshotSchema).exactOptional(),
  }),
})

export const getDbaasExternalIntegrationsServiceNameHandler = defineHandler({
  param: z.object({ 'service-name': DbaasServiceNameSchema }),
  response: z.object({
    'external-integrations': z.array(DbaasExternalIntegrationSchema).exactOptional(),
  }),
})

export const getDbaasExternalIntegrationIntegrationIdHandler = defineHandler({
  param: z.object({ 'integration-id': z.uuid() }),
  response: DbaasExternalIntegrationSchema,
})

export const getDbaasExternalEndpointTypesHandler = defineHandler({
  response: z.object({
    'endpoint-types': z
      .array(
        z.object({
          type: EnumExternalEndpointTypesSchema.exactOptional(),
          'service-types': z.array(z.string()).exactOptional(),
          title: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getOrganizationHandler = defineHandler({ response: OrganizationSchema })

export const postSnapshotIdExportHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getSnapshotIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: SnapshotSchema,
})

export const deleteSnapshotIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getSnapshotHandler = defineHandler({
  response: z.object({ snapshots: z.array(SnapshotSchema).exactOptional() }),
})

export const postSnapshotIdPromoteHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Template name' }),
    description: z.string().max(4096).meta({ description: 'Template description' }).exactOptional(),
    'default-user': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Template default user' })
      .exactOptional(),
    'ssh-key-enabled': z
      .boolean()
      .meta({ description: 'Enable SSH key-based login in the template' })
      .exactOptional(),
    'password-enabled': z
      .boolean()
      .meta({ description: 'Enable password-based login in the template' })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getQuotaEntityHandler = defineHandler({
  param: z.object({ entity: z.string() }),
  response: QuotaSchema,
})

export const getQuotaHandler = defineHandler({
  response: z.object({ quotas: z.array(QuotaSchema).exactOptional() }),
})

export const getSksClusterDeprecatedResourcesIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.array(SksClusterDeprecatedResourceSchema),
})

export const getDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: DbaasEndpointExternalPrometheusOutputSchema,
})

export const putDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  json: DbaasEndpointPrometheusPayloadSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointPrometheusEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointPrometheusNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: DbaasEndpointPrometheusPayloadSchema,
  response: OperationSchema,
})

export const getApiKeyHandler = defineHandler({
  response: z.object({ 'api-keys': z.array(IamApiKeySchema).exactOptional() }),
})

export const postApiKeyHandler = defineHandler({
  json: z.object({
    'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }),
    name: z.string().min(1).max(255).meta({ description: 'IAM API Key Name' }),
  }),
  response: IamApiKeyCreatedSchema,
})

export const getApiKeyIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IamApiKeySchema,
})

export const deleteApiKeyIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: OperationSchema,
})

export const getDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: z.object({ 'integration-id': z.uuid() }),
  response: z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() }),
})

export const postDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler = defineHandler({
  param: z.object({ 'integration-id': z.uuid() }),
  json: z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() }),
  response: OperationSchema,
})

export const getDbaasSettingsMysqlHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        mysql: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'mysql.conf configuration values' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getDbaasSettingsValkeyHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        valkey: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'Valkey configuration values' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getDbaasSettingsThanosHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        thanos: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'Thanos configuration values' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getDbaasSettingsClickhouseHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        clickhouse: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'ClickHouse configuration values' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getDbaasIntegrationTypesHandler = defineHandler({
  response: z.object({
    'dbaas-integration-types': z.array(DbaasIntegrationTypeSchema).exactOptional(),
  }),
})

export const getEnvImpactPeriodHandler = defineHandler({
  param: z.object({ period: z.string() }),
  response: EnvImpactReportSchema,
})

export const getOperationIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getIamOrganizationPolicyHandler = defineHandler({ response: IamPolicySchema })

export const putIamOrganizationPolicyHandler = defineHandler({
  json: IamPolicySchema,
  response: OperationSchema,
})

export const postDbaasServiceLogsServiceNameHandler = defineHandler({
  param: z.object({ 'service-name': z.string() }),
  json: z.object({
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(500n))
      .meta({ description: 'How many log entries to receive at most, up to 500 (default: 100)' })
      .exactOptional(),
    'sort-order': EnumSortOrderSchema.meta({
      description: 'Sort order for log messages (default: desc)',
    }).exactOptional(),
    offset: z.string().meta({ description: 'Opaque offset identifier' }).exactOptional(),
  }),
  response: DbaasServiceLogsSchema,
})

export const getTemplateIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: TemplateSchema,
})

export const putTemplateIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({
    name: z.string().min(1).max(255).meta({ description: 'Template name' }).exactOptional(),
    description: z.string().max(255).meta({ description: 'Template Description' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const postTemplateIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ 'target-zone': ZoneSchema.meta({ description: 'Target Zone name' }) }),
  response: OperationSchema,
})

export const deleteTemplateIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getTemplateHandler = defineHandler({
  query: z.object({
    visibility: z.enum(['private', 'public']).exactOptional(),
    family: z.string().exactOptional(),
  }),
  response: z.object({ templates: z.array(TemplateSchema).exactOptional() }),
})

export const postTemplateHandler = defineHandler({
  json: z.object({
    'application-consistent-snapshot-enabled': z
      .boolean()
      .meta({ description: 'Template with support for Application Consistent Snapshots' })
      .exactOptional(),
    maintainer: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Template maintainer' })
      .exactOptional(),
    description: z.string().max(255).meta({ description: 'Template description' }).exactOptional(),
    'ssh-key-enabled': z.boolean().meta({ description: 'Enable SSH key-based login' }),
    name: z.string().min(1).max(255).meta({ description: 'Template name' }),
    'default-user': z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Template default user' })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().positive())
      .meta({ description: 'Template size' })
      .exactOptional(),
    'password-enabled': z.boolean().meta({ description: 'Enable password-based login' }),
    build: z.string().min(1).max(255).meta({ description: 'Template build' }).exactOptional(),
    checksum: z.string().min(1).meta({ description: 'Template MD5 checksum' }),
    'boot-mode': z
      .enum(['legacy', 'uefi'])
      .meta({ description: 'Boot mode (default: legacy)' })
      .exactOptional(),
    url: z.string().min(1).meta({ description: 'Template source URL' }),
    version: z.string().min(1).max(255).meta({ description: 'Template version' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const putUserIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional() }),
  response: OperationSchema,
})

export const deleteUserIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const getUserHandler = defineHandler({
  response: z.object({ users: z.array(UserSchema).exactOptional() }),
})

export const postUserHandler = defineHandler({
  json: z.object({
    email: z.string().meta({ description: 'User Email' }),
    role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const postDbaasExternalEndpointDatadogNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: DbaasEndpointDatadogInputCreateSchema,
  response: OperationSchema,
})

export const getDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: DbaasExternalEndpointDatadogOutputSchema,
})

export const putDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  json: DbaasEndpointDatadogInputUpdateSchema,
  response: OperationSchema,
})

export const deleteDbaasExternalEndpointDatadogEndpointIdHandler = defineHandler({
  param: z.object({ 'endpoint-id': z.uuid() }),
  response: OperationSchema,
})

export const getSosBucketsUsageHandler = defineHandler({
  response: z.object({ 'sos-buckets-usage': z.array(SosBucketUsageSchema).exactOptional() }),
})

export const getSshKeyNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: SshKeySchema,
})

export const deleteSshKeyNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: OperationSchema,
})

export const getSshKeyHandler = defineHandler({
  response: z.object({ 'ssh-keys': z.array(SshKeySchema).exactOptional() }),
})

export const postSshKeyHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
      .meta({ description: 'SSH key name' }),
    'public-key': z.string().meta({ description: 'Public key value' }),
  }),
  response: OperationSchema,
})

export const postDbaasServiceMetricsServiceNameHandler = defineHandler({
  param: z.object({ 'service-name': z.string() }),
  json: z.object({
    period: z
      .enum(['hour', 'week', 'year', 'month', 'day'])
      .meta({ description: 'Metrics time period (default: hour)' })
      .exactOptional(),
  }),
  response: z.object({ metrics: z.object({}).exactOptional() }),
})

export const postDbaasTaskMigrationCheckServiceHandler = defineHandler({
  param: z.object({ service: DbaasServiceNameSchema }),
  json: z.object({
    'source-service-uri': z
      .string()
      .min(1)
      .max(512)
      .meta({
        description:
          'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
      }),
    method: EnumMigrationMethodSchema.meta({
      description:
        'The migration method to be used (currently supported only by MySQL service type)',
    }).exactOptional(),
    'ignore-dbs': z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description:
          'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
      })
      .exactOptional(),
  }),
  response: OperationSchema,
})

export const getConsoleIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    url: z.string().exactOptional(),
    host: z.string().exactOptional(),
    path: z.string().exactOptional(),
  }),
})

export const getDbaasIntegrationIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: DbaasIntegrationSchema,
})

export const putDbaasIntegrationIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z.object({ settings: z.object({}).meta({ description: 'Integration settings' }) }),
  response: OperationSchema,
})

export const deleteDbaasIntegrationIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: OperationSchema,
})

export const postDbaasIntegrationHandler = defineHandler({
  json: z.object({
    'integration-type': EnumIntegrationTypesSchema.meta({ description: 'Integration type' }),
    'source-service': DbaasServiceNameSchema.meta({ description: 'A source service' }),
    'dest-service': DbaasServiceNameSchema.meta({ description: 'A destination service' }),
    settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
  }),
  response: OperationSchema,
})

export const getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeHandler = defineHandler({
  param: z.object({
    'integration-type': z.string(),
    'source-type': z.string(),
    'dest-type': z.string(),
  }),
  response: z.object({
    settings: z
      .object({
        properties: z.object({}).exactOptional(),
        additionalProperties: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        title: z.string().exactOptional(),
      })
      .meta({
        description:
          'The JSON schema representing the settings for the given integration type, source, and destination service types.',
      })
      .exactOptional(),
  }),
})

export const getDbaasSettingsPgHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        pg: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'postgresql.conf configuration values' })
          .exactOptional(),
        pglookout: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'PGLookout settings' })
          .exactOptional(),
        pgbouncer: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'PGBouncer connection pooling settings' })
          .exactOptional(),
        timescaledb: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'TimescaleDB extension configuration values' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getDbaasExternalEndpointsHandler = defineHandler({
  response: z.object({ 'dbaas-endpoints': z.array(DbaasExternalEndpointSchema).exactOptional() }),
})

export const getDbaasMigrationStatusNameHandler = defineHandler({
  param: z.object({ name: DbaasServiceNameSchema }),
  response: DbaasMigrationStatusSchema,
})

export const getDbaasSettingsKafkaHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        kafka: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'Kafka broker configuration values' })
          .exactOptional(),
        'kafka-connect': z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'Kafka Connect configuration values' })
          .exactOptional(),
        'kafka-rest': z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'Kafka REST configuration' })
          .exactOptional(),
        'schema-registry': z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'Schema Registry configuration' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postIamOrganizationPolicyResetHandler = defineHandler({ response: OperationSchema })

export const getDbaasSettingsOpensearchHandler = defineHandler({
  response: z.object({
    settings: z
      .object({
        opensearch: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({ description: 'OpenSearch configuration values' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putDbaasExternalEndpointSourceServiceNameAttachHandler = defineHandler({
  param: z.object({ 'source-service-name': DbaasServiceNameSchema }),
  json: z.object({
    'dest-endpoint-id': z.uuid().meta({ description: 'External endpoint id' }),
    type: EnumExternalEndpointTypesSchema.meta({ description: 'External endpoint type' }),
  }),
  response: OperationSchema,
})

export const putDbaasExternalEndpointSourceServiceNameDetachHandler = defineHandler({
  param: z.object({ 'source-service-name': DbaasServiceNameSchema }),
  json: z.object({ 'integration-id': z.uuid().meta({ description: 'External Integration ID' }) }),
  response: OperationSchema,
})

export const getDbaasTaskServiceIdHandler = defineHandler({
  param: z.object({ service: DbaasServiceNameSchema, id: z.uuid() }),
  response: DbaasTaskSchema,
})

export const getSosBucketPresignedUrlHandler = defineHandler({
  param: z.object({ bucket: z.string() }),
  query: z.object({ key: z.string().exactOptional() }),
  response: z.object({ url: z.string().exactOptional() }),
})

export const getSksClusterVersionHandler = defineHandler({
  query: z.object({ 'include-deprecated': z.string().exactOptional() }),
  response: z.object({ 'sks-cluster-versions': z.array(z.string()).exactOptional() }),
})
