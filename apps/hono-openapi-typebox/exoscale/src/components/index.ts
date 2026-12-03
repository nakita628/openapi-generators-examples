import { Type, type Static } from 'typebox'

export const DbaasNodeStateProgressUpdateSchema = Type.Object(
  {
    completed: Type.Boolean({
      description: 'Indicates whether this phase has been completed or not',
    }),
    current: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Current progress for this phase. May be missing or null.',
      }),
    ),
    max: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Maximum progress value for this phase. May be missing or null. May change.',
      }),
    ),
    min: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Minimum progress value for this phase. May be missing or null.',
      }),
    ),
    phase: Type.Union(
      [
        Type.Literal('stream'),
        Type.Literal('basebackup'),
        Type.Literal('prepare'),
        Type.Literal('finalize'),
      ],
      { description: 'Key identifying this phase' },
    ),
    unit: Type.Optional(
      Type.String({
        description:
          'Unit for current/min/max values. New units may be added.\n                        If null should be treated as generic unit',
      }),
    ),
  },
  {
    ref: 'dbaas-node-state-progress-update',
    description: 'Extra information regarding the progress for current state',
  },
)

export type DbaasNodeStateProgressUpdate = Static<typeof DbaasNodeStateProgressUpdateSchema>

export const DbaasNodeStateSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the service node' }),
    'progress-updates': Type.Optional(
      Type.Array(DbaasNodeStateProgressUpdateSchema, {
        description: 'Extra information regarding the progress for current state',
      }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('standby'), Type.Literal('master'), Type.Literal('read-replica')], {
        description: 'Role of this node. Only returned for a subset of service types',
      }),
    ),
    state: Type.Union(
      [
        Type.Literal('leaving'),
        Type.Literal('running'),
        Type.Literal('syncing_data'),
        Type.Literal('setting_up_vm'),
        Type.Literal('unknown'),
      ],
      { description: 'Current state of the service node' },
    ),
  },
  { ref: 'dbaas-node-state', description: 'Automatic maintenance settings' },
)

export type DbaasNodeState = Static<typeof DbaasNodeStateSchema>

export const EnvImpactDetailSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'Value' })),
    amount: Type.Optional(Type.Number({ description: 'Amount' })),
    unit: Type.Optional(Type.String({ description: 'Unit' })),
  },
  { ref: 'env-impact-detail' },
)

export type EnvImpactDetail = Static<typeof EnvImpactDetailSchema>

export const EnvImpactIndicatorSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'Value' })),
    amount: Type.Optional(Type.Number({ description: 'Amount' })),
    unit: Type.Optional(Type.String({ description: 'Unit' })),
    details: Type.Optional(Type.Array(EnvImpactDetailSchema, { description: 'Details' })),
  },
  { ref: 'env-impact-indicator' },
)

export type EnvImpactIndicator = Static<typeof EnvImpactIndicatorSchema>

export const DbaasEndpointElasticsearchInputCreateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        ca: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' }),
        ),
        url: Type.String({
          minLength: 12,
          maxLength: 2048,
          description: 'Elasticsearch connection URL',
        }),
        'index-prefix': Type.String({
          pattern: '^[a-z0-9][a-z0-9-_.]+$',
          minLength: 1,
          maxLength: 1000,
          description: 'Elasticsearch index prefix',
        }),
        'index-days-max': Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description: 'Maximum number of days of logs to keep',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({
            minimum: 10,
            maximum: 120,
            description: 'Elasticsearch request timeout limit',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-elasticsearch-input-create' },
)

export type DbaasEndpointElasticsearchInputCreate = Static<
  typeof DbaasEndpointElasticsearchInputCreateSchema
>

export const DbaasIntegrationSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the integration' })),
    settings: Type.Optional(Type.Object({}, { description: 'Integration settings' })),
    type: Type.Optional(Type.String({ description: 'Integration type' })),
    'is-enabled': Type.Optional(
      Type.Boolean({ description: 'Whether the integration is enabled or not' }),
    ),
    source: Type.Optional(Type.String({ description: 'Source service name' })),
    'is-active': Type.Optional(
      Type.Boolean({ description: 'Whether the integration is active or not' }),
    ),
    status: Type.Optional(Type.String({ description: 'Integration status' })),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Integration id' })),
    dest: Type.Optional(Type.String({ description: 'Destination service name' })),
  },
  { ref: 'dbaas-integration' },
)

export type DbaasIntegration = Static<typeof DbaasIntegrationSchema>

export const DbaasServiceNameSchema = Type.String({
  ref: 'dbaas-service-name',
  minLength: 0,
  maxLength: 63,
})

export type DbaasServiceName = Static<typeof DbaasServiceNameSchema>

export const DbaasServiceTypeNameSchema = Type.String({
  ref: 'dbaas-service-type-name',
  minLength: 0,
  maxLength: 64,
})

export type DbaasServiceTypeName = Static<typeof DbaasServiceTypeNameSchema>

export const EnumServiceStateSchema = Type.Union(
  [
    Type.Literal('running'),
    Type.Literal('rebuilding'),
    Type.Literal('rebalancing'),
    Type.Literal('poweroff'),
  ],
  { ref: 'enum-service-state' },
)

export type EnumServiceState = Static<typeof EnumServiceStateSchema>

export const DbaasServiceBackupSchema = Type.Object(
  {
    'backup-name': Type.String({ description: 'Internal name of this backup' }),
    'backup-time': Type.String({ format: 'date-time', description: 'Backup timestamp (ISO 8601)' }),
    'data-size': Type.Integer({
      minimum: 0,
      description: "Backup's original size before compression",
    }),
  },
  { ref: 'dbaas-service-backup', description: 'List of backups for the service' },
)

export type DbaasServiceBackup = Static<typeof DbaasServiceBackupSchema>

export const JsonSchemaClickhouseSchema = Type.Object(
  {
    server_settings: Type.Optional(
      Type.Object(
        {
          vector_similarity_index_cache_size: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 0.5,
              description:
                'Fraction of total server memory allocated to the vector similarity index cache. 0 disables the cache. Default is 0.07 (7% of server memory). Only effective on ClickHouse 25.8+.',
              examples: [0.07],
              default: 0.07,
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'ClickHouse server settings, which can be found in the `system.server_settings` table.',
        },
      ),
    ),
    tiered_storage_move_factor: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'The percentage of free disk space required on local storage before data is moved to object storage. A value of 0.2 means data is moved when local storage has less than 20% free space.',
        examples: [0.2],
        default: 0.2,
      }),
    ),
  },
  { ref: 'json-schema-clickhouse' },
)

export type JsonSchemaClickhouse = Static<typeof JsonSchemaClickhouseSchema>

export const DbaasServiceNotificationSchema = Type.Object(
  {
    level: Type.Union([Type.Literal('warning'), Type.Literal('notice')], {
      description: 'Notification level',
    }),
    message: Type.String({
      minLength: 1,
      maxLength: 1024,
      description: 'Human notification message',
    }),
    type: Type.Union(
      [Type.Literal('service_powered_off_removal'), Type.Literal('service_end_of_life')],
      { description: 'Notification type' },
    ),
    metadata: Type.Object({}, { description: 'Notification type' }),
  },
  { ref: 'dbaas-service-notification', description: 'Service notifications' },
)

export type DbaasServiceNotification = Static<typeof DbaasServiceNotificationSchema>

export const EnumComponentRouteSchema = Type.Union(
  [
    Type.Literal('dynamic'),
    Type.Literal('private'),
    Type.Literal('public'),
    Type.Literal('privatelink'),
  ],
  { ref: 'enum-component-route' },
)

export type EnumComponentRoute = Static<typeof EnumComponentRouteSchema>

export const EnumComponentUsageSchema = Type.Union(
  [Type.Literal('primary'), Type.Literal('replica')],
  { ref: 'enum-component-usage' },
)

export type EnumComponentUsage = Static<typeof EnumComponentUsageSchema>

export const DbaasServiceUpdateSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the update' })),
    deadline: Type.Optional(
      Type.String({ format: 'date-time', description: 'Deadline for installing the update' }),
    ),
    'start-after': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The earliest time the update will be automatically applied',
      }),
    ),
    'start-at': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the update will be automatically applied',
      }),
    ),
  },
  { ref: 'dbaas-service-update', description: 'Update waiting to be installed' },
)

export type DbaasServiceUpdate = Static<typeof DbaasServiceUpdateSchema>

export const DbaasServiceMaintenanceSchema = Type.Object(
  {
    dow: Type.Union(
      [
        Type.Literal('saturday'),
        Type.Literal('tuesday'),
        Type.Literal('never'),
        Type.Literal('wednesday'),
        Type.Literal('sunday'),
        Type.Literal('friday'),
        Type.Literal('monday'),
        Type.Literal('thursday'),
      ],
      { description: 'Day of week for installing updates' },
    ),
    time: Type.String({
      minLength: 8,
      maxLength: 8,
      description: 'Time for installing updates, UTC',
    }),
    updates: Type.Array(DbaasServiceUpdateSchema, {
      description: 'List of updates waiting to be installed',
    }),
  },
  { ref: 'dbaas-service-maintenance', description: 'Automatic maintenance settings' },
)

export type DbaasServiceMaintenance = Static<typeof DbaasServiceMaintenanceSchema>

export const DbaasUserUsernameSchema = Type.String({
  ref: 'dbaas-user-username',
  minLength: 1,
  maxLength: 64,
})

export type DbaasUserUsername = Static<typeof DbaasUserUsernameSchema>

export const DbaasClickhouseUserSchema = Type.Object(
  {
    username: DbaasUserUsernameSchema,
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    required: Type.Optional(Type.Boolean()),
  },
  { ref: 'dbaas-clickhouse-user' },
)

export type DbaasClickhouseUser = Static<typeof DbaasClickhouseUserSchema>

export const DbaasServiceClickhouseSchema = Type.Object(
  {
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          uri: Type.Optional(Type.Array(Type.String())),
          'mysql-uri': Type.Optional(Type.String()),
          'arrowflight-uri': Type.Optional(Type.String()),
        },
        { description: 'ClickHouse connection information properties' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Allowed CIDR address blocks for incoming connections',
      }),
    ),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'clickhouse-settings': Type.Optional(JsonSchemaClickhouseSchema),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          ssl: Type.Optional(
            Type.Boolean({
              description:
                'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
            }),
          ),
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    version: Type.Optional(Type.String({ description: 'ClickHouse version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    users: Type.Optional(
      Type.Array(DbaasClickhouseUserSchema, { description: 'List of ClickHouse users' }),
    ),
  },
  { ref: 'dbaas-service-clickhouse' },
)

export type DbaasServiceClickhouse = Static<typeof DbaasServiceClickhouseSchema>

export const EncryptResponseSchema = Type.Object(
  {
    ciphertext: Type.String({
      description: 'The resulting Base64-encoded ciphertext after encryption.',
    }),
  },
  { ref: 'encrypt-response' },
)

export type EncryptResponse = Static<typeof EncryptResponseSchema>

export const PrivateNetworkRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Private network ID' })) },
  { ref: 'private-network-ref', description: 'Private network reference' },
)

export type PrivateNetworkRef = Static<typeof PrivateNetworkRefSchema>

export const SksAuditEndpointSchema = Type.String({
  ref: 'sks-audit-endpoint',
  minLength: 1,
  maxLength: 2000,
})

export type SksAuditEndpoint = Static<typeof SksAuditEndpointSchema>

export const ScheduleKmsKeyDeletionResponseSchema = Type.Object(
  {
    'delete-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of the key deletion' }),
    ),
  },
  { ref: 'schedule-kms-key-deletion-response' },
)

export type ScheduleKmsKeyDeletionResponse = Static<typeof ScheduleKmsKeyDeletionResponseSchema>

export const GetDeploymentLogsEntrySchema = Type.Object(
  {
    time: Type.String({ format: 'date-time', description: 'Timestamp of the log entry' }),
    node: Type.String({ description: 'Node identifier' }),
    message: Type.String({ description: 'Log message content' }),
  },
  { ref: 'get-deployment-logs-entry', description: 'A single log entry' },
)

export type GetDeploymentLogsEntry = Static<typeof GetDeploymentLogsEntrySchema>

export const GetDeploymentLogsResponseSchema = Type.Object(
  { logs: Type.Array(GetDeploymentLogsEntrySchema, { description: 'List of log entries' }) },
  { ref: 'get-deployment-logs-response', description: 'Deployment logs' },
)

export type GetDeploymentLogsResponse = Static<typeof GetDeploymentLogsResponseSchema>

export const JsonSchemaSchemaRegistrySchema = Type.Object(
  {
    leader_eligibility: Type.Optional(
      Type.Boolean({
        description:
          'If true, Karapace / Schema Registry on the service nodes can participate in leader election. It might be needed to disable this when the schemas topic is replicated to a secondary cluster and Karapace / Schema Registry there must not participate in leader election. Defaults to `true`.',
        examples: [true],
      }),
    ),
    topic_name: Type.Optional(
      Type.String({
        pattern: '^(?!\\.$|\\.\\.$)[-_.A-Za-z0-9]+$',
        minLength: 1,
        maxLength: 249,
        description:
          "The durable single partition topic that acts as the durable log for the data. This topic must be compacted to avoid losing data due to retention policy. Please note that changing this configuration in an existing Schema Registry / Karapace setup leads to previous schemas being inaccessible, data encoded with them potentially unreadable and schema ID sequence put out of order. It's only possible to do the switch while Schema Registry / Karapace is disabled. Defaults to `_schemas`.",
        examples: ['_schemas'],
      }),
    ),
  },
  { ref: 'json-schema-schema-registry', additionalProperties: false },
)

export type JsonSchemaSchemaRegistry = Static<typeof JsonSchemaSchemaRegistrySchema>

export const DbaasEndpointOpensearchSchema = Type.Object(
  {
    url: Type.String({ minLength: 12, maxLength: 2048, description: 'OpenSearch connection URL' }),
    'index-prefix': Type.String({
      pattern: '^[a-z0-9][a-z0-9-_.]+$',
      minLength: 1,
      maxLength: 1000,
      description: 'OpenSearch index prefix',
    }),
    'index-days-max': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Maximum number of days of logs to keep',
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({ minimum: 10, maximum: 120, description: 'OpenSearch request timeout limit' }),
    ),
  },
  { ref: 'dbaas-endpoint-opensearch' },
)

export type DbaasEndpointOpensearch = Static<typeof DbaasEndpointOpensearchSchema>

export const ResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Resource ID' })),
    name: Type.Optional(Type.String({ description: 'Resource name' })),
  },
  { ref: 'resource', description: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const DbaasKafkaAclIdSchema = Type.String({
  ref: 'dbaas-kafka-acl-id',
  minLength: 1,
  maxLength: 40,
})

export type DbaasKafkaAclId = Static<typeof DbaasKafkaAclIdSchema>

export const DbaasKafkaTopicAclEntrySchema = Type.Object(
  {
    id: Type.Optional(DbaasKafkaAclIdSchema),
    username: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Kafka username or username pattern',
    }),
    topic: Type.String({
      minLength: 1,
      maxLength: 249,
      description: 'Kafka topic name or pattern',
    }),
    permission: Type.Union(
      [
        Type.Literal('admin'),
        Type.Literal('read'),
        Type.Literal('readwrite'),
        Type.Literal('write'),
      ],
      { description: 'Kafka permission' },
    ),
  },
  { ref: 'dbaas-kafka-topic-acl-entry' },
)

export type DbaasKafkaTopicAclEntry = Static<typeof DbaasKafkaTopicAclEntrySchema>

export const InstanceStateSchema = Type.Union(
  [
    Type.Literal('expunging'),
    Type.Literal('starting'),
    Type.Literal('destroying'),
    Type.Literal('running'),
    Type.Literal('stopping'),
    Type.Literal('stopped'),
    Type.Literal('migrating'),
    Type.Literal('error'),
    Type.Literal('destroyed'),
  ],
  { ref: 'instance-state' },
)

export type InstanceState = Static<typeof InstanceStateSchema>

export const EnumExternalEndpointTypesSchema = Type.Union(
  [
    Type.Literal('prometheus'),
    Type.Literal('opensearch'),
    Type.Literal('rsyslog'),
    Type.Literal('datadog'),
    Type.Literal('elasticsearch'),
  ],
  { ref: 'enum-external-endpoint-types' },
)

export type EnumExternalEndpointTypes = Static<typeof EnumExternalEndpointTypesSchema>

export const OrganizationUsageSchema = Type.Object(
  {
    gpu3: Type.Optional(Type.Integer({ minimum: 0, description: 'GPU3 count' })),
    gpua30: Type.Optional(Type.Integer({ minimum: 0, description: 'GPUA30 count' })),
    gpu3080ti: Type.Optional(Type.Integer({ minimum: 0, description: 'GPU3080TI count' })),
    gpu: Type.Integer({ minimum: 0, description: 'Total GPU count (sum of all GPU types)' }),
    gpua5000: Type.Optional(Type.Integer({ minimum: 0, description: 'GPUA5000 count' })),
    gpurtx6000pro: Type.Optional(Type.Integer({ minimum: 0, description: 'GPURTX6000PRO count' })),
  },
  { ref: 'organization-usage', description: 'Organization GPU usage' },
)

export type OrganizationUsage = Static<typeof OrganizationUsageSchema>

export const GetConfederatioUsageResponseSchema = Type.Object(
  { 'organizations-usages': Type.Record(Type.String(), OrganizationUsageSchema) },
  { ref: 'get-confederatio-usage-response', description: 'GPU usage for all organizations' },
)

export type GetConfederatioUsageResponse = Static<typeof GetConfederatioUsageResponseSchema>

export const ModelRefSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: 'Associated model name' })),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Associated model ID' })),
  },
  {
    ref: 'model-ref',
    minProperties: 1,
    description: 'Model reference. Provide either id or name.',
  },
)

export type ModelRef = Static<typeof ModelRefSchema>

export const DbaasClickhouseUsersSchema = Type.Object(
  { users: Type.Optional(Type.Array(DbaasClickhouseUserSchema)) },
  { ref: 'dbaas-clickhouse-users' },
)

export type DbaasClickhouseUsers = Static<typeof DbaasClickhouseUsersSchema>

export const DbaasPgPoolSizeSchema = Type.Integer({
  ref: 'dbaas-pg-pool-size',
  minimum: 1,
  maximum: 10000,
})

export type DbaasPgPoolSize = Static<typeof DbaasPgPoolSizeSchema>

export const BlockStorageSnapshotRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Block storage snapshot ID' })) },
  { ref: 'block-storage-snapshot-ref', description: 'Target block storage snapshot' },
)

export type BlockStorageSnapshotRef = Static<typeof BlockStorageSnapshotRefSchema>

export const SecurityGroupResourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Security Group ID', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Security Group name' }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('private'), Type.Literal('public')], {
        description:
          'Whether this points to a public security group. This is only valid when in the context of\n                   a rule addition which uses a public security group as a source or destination.',
      }),
    ),
  },
  { ref: 'security-group-resource', description: 'Security Group' },
)

export type SecurityGroupResource = Static<typeof SecurityGroupResourceSchema>

export const SecurityGroupRuleSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Security Group rule description' }),
    ),
    'start-port': Type.Optional(
      Type.Integer({ minimum: 1, maximum: 65535, description: 'Start port of the range' }),
    ),
    protocol: Type.Optional(
      Type.Union(
        [
          Type.Literal('tcp'),
          Type.Literal('esp'),
          Type.Literal('icmp'),
          Type.Literal('udp'),
          Type.Literal('gre'),
          Type.Literal('ah'),
          Type.Literal('ipip'),
          Type.Literal('icmpv6'),
        ],
        { description: 'Network protocol' },
      ),
    ),
    icmp: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(Type.Integer({ minimum: -1, maximum: 254 })),
          type: Type.Optional(Type.Integer({ minimum: -1, maximum: 254 })),
        },
        { description: 'ICMP details' },
      ),
    ),
    'end-port': Type.Optional(
      Type.Integer({ minimum: 1, maximum: 65535, description: 'End port of the range' }),
    ),
    'security-group': Type.Optional(SecurityGroupResourceSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Security Group rule ID', readOnly: true }),
    ),
    network: Type.Optional(Type.String({ description: 'CIDR-formatted network allowed' })),
    'flow-direction': Type.Optional(
      Type.Union([Type.Literal('ingress'), Type.Literal('egress')], {
        description: 'Network flow direction to match',
      }),
    ),
  },
  { ref: 'security-group-rule', description: 'Security Group rule' },
)

export type SecurityGroupRule = Static<typeof SecurityGroupRuleSchema>

export const GenerateDataKeyRequestSchema = Type.Object(
  {
    'key-spec': Type.Optional(Type.Literal('AES-256')),
    'bytes-count': Type.Optional(Type.Integer({ minimum: 1, maximum: 1024 })),
    'encryption-context': Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'generate-data-key-request' },
)

export type GenerateDataKeyRequest = Static<typeof GenerateDataKeyRequestSchema>

export const RecomputeBundleResponseSchema = Type.Object(
  { message: Type.String({ description: 'Status message describing the result' }) },
  { ref: 'recompute-bundle-response', description: 'Response from bundle recompute operation' },
)

export type RecomputeBundleResponse = Static<typeof RecomputeBundleResponseSchema>

export const DbaasEndpointPrometheusPayloadSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        'basic-auth-password': Type.Optional(
          Type.String({
            minLength: 8,
            maxLength: 64,
            description: 'Prometheus basic authentication password',
          }),
        ),
        'basic-auth-username': Type.Optional(
          Type.String({
            pattern: '^[a-z0-9\\-@_]{5,32}$',
            minLength: 5,
            maxLength: 32,
            description: 'Prometheus basic authentication username',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-prometheus-payload' },
)

export type DbaasEndpointPrometheusPayload = Static<typeof DbaasEndpointPrometheusPayloadSchema>

export const SksNodepoolLabelsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'sks-nodepool-labels',
})

export type SksNodepoolLabels = Static<typeof SksNodepoolLabelsSchema>

export const AntiAffinityGroupRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Anti-affinity group ID' })) },
  { ref: 'anti-affinity-group-ref', description: 'Anti-affinity group reference' },
)

export type AntiAffinityGroupRef = Static<typeof AntiAffinityGroupRefSchema>

export const CreateAiApiKeyResponseSchema = Type.Object(
  {
    'updated-at': Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      readOnly: true,
    }),
    name: Type.String({ description: 'Human-readable name for the AI API key' }),
    value: Type.String({ description: 'Plaintext AI API key value' }),
    scope: Type.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: Type.String({ format: 'uuid', description: 'AI API key ID', readOnly: true }),
    'org-uuid': Type.String({
      format: 'uuid',
      description: 'Organization UUID that owns this key',
      readOnly: true,
    }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      readOnly: true,
    }),
  },
  { ref: 'create-ai-api-key-response', description: 'Create AI API key response' },
)

export type CreateAiApiKeyResponse = Static<typeof CreateAiApiKeyResponseSchema>

export const SksAuditBearerTokenSchema = Type.String({
  ref: 'sks-audit-bearer-token',
  minLength: 1,
  maxLength: 2000,
})

export type SksAuditBearerToken = Static<typeof SksAuditBearerTokenSchema>

export const DbaasEndpointOpensearchOptionalFieldsSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({ minLength: 12, maxLength: 2048, description: 'OpenSearch connection URL' }),
    ),
    'index-prefix': Type.Optional(
      Type.String({
        pattern: '^[a-z0-9][a-z0-9-_.]+$',
        minLength: 1,
        maxLength: 1000,
        description: 'OpenSearch index prefix',
      }),
    ),
    'index-days-max': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Maximum number of days of logs to keep',
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({ minimum: 10, maximum: 120, description: 'OpenSearch request timeout limit' }),
    ),
  },
  { ref: 'dbaas-endpoint-opensearch-optional-fields' },
)

export type DbaasEndpointOpensearchOptionalFields = Static<
  typeof DbaasEndpointOpensearchOptionalFieldsSchema
>

export const DbaasEndpointOpensearchOutputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'External integration endpoint name' })),
    type: Type.Optional(EnumExternalEndpointTypesSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'External integration endpoint id' }),
    ),
    settings: Type.Optional(DbaasEndpointOpensearchOptionalFieldsSchema),
  },
  { ref: 'dbaas-endpoint-opensearch-output' },
)

export type DbaasEndpointOpensearchOutput = Static<typeof DbaasEndpointOpensearchOutputSchema>

export const DbaasEndpointElasticsearchOptionalFieldsSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({ minLength: 12, maxLength: 2048, description: 'Elasticsearch connection URL' }),
    ),
    'index-prefix': Type.Optional(
      Type.String({
        pattern: '^[a-z0-9][a-z0-9-_.]+$',
        minLength: 1,
        maxLength: 1000,
        description: 'Elasticsearch index prefix',
      }),
    ),
    'index-days-max': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Maximum number of days of logs to keep',
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 120,
        description: 'Elasticsearch request timeout limit',
      }),
    ),
  },
  { ref: 'dbaas-endpoint-elasticsearch-optional-fields' },
)

export type DbaasEndpointElasticsearchOptionalFields = Static<
  typeof DbaasEndpointElasticsearchOptionalFieldsSchema
>

export const DbaasEndpointElasticsearchOutputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'External integration endpoint name' })),
    type: Type.Optional(EnumExternalEndpointTypesSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'External integration endpoint id' }),
    ),
    settings: Type.Optional(DbaasEndpointElasticsearchOptionalFieldsSchema),
  },
  { ref: 'dbaas-endpoint-elasticsearch-output' },
)

export type DbaasEndpointElasticsearchOutput = Static<typeof DbaasEndpointElasticsearchOutputSchema>

export const InferenceEngineParameterEntrySchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Parameter description' })),
    'allowed-values': Type.Optional(Type.Array(Type.String(), { description: 'Allowed values' })),
    default: Type.Optional(Type.String({ description: 'Default value if nothing is specified' })),
    name: Type.Optional(Type.String({ description: 'Parameter name' })),
    section: Type.Optional(Type.String({ description: 'Section' })),
    type: Type.Optional(Type.String({ description: 'Parameter type' })),
    flags: Type.Optional(Type.Array(Type.String(), { description: 'Flag name' })),
  },
  { ref: 'inference-engine-parameter-entry', description: 'inference-engine parameter definition' },
)

export type InferenceEngineParameterEntry = Static<typeof InferenceEngineParameterEntrySchema>

export const GetInferenceEngineHelpResponseSchema = Type.Object(
  { parameters: Type.Array(InferenceEngineParameterEntrySchema) },
  {
    ref: 'get-inference-engine-help-response',
    description: 'List of allowed inference-engine parameters',
  },
)

export type GetInferenceEngineHelpResponse = Static<typeof GetInferenceEngineHelpResponseSchema>

export const LabelsSchema = Type.Record(Type.String(), Type.String(), { ref: 'labels' })

export type Labels = Static<typeof LabelsSchema>

export const SubnetSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ maxLength: 4096, description: 'Subnet description' })),
    labels: Type.Optional(LabelsSchema),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'Subnet name' })),
    'ipv4-block': Type.Optional(Type.String({ description: 'Subnet ipv4 CIDR' })),
    addressfamily: Type.Optional(
      Type.Union([Type.Literal('inet4'), Type.Literal('dual')], {
        description: 'Subnet address family',
      }),
    ),
    'address-space': Type.Optional(
      Type.Literal('private', { description: 'Subnet address space' }),
    ),
    instances: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.Optional(Type.String({ format: 'uuid', description: 'Instance uuid' })),
            ipv4: Type.Optional(
              Type.String({ format: 'ipv4', description: 'Instance Ipv4 address' }),
            ),
          },
          { description: 'Subnet attachements' },
        ),
        { description: 'Instances attached to the subnet' },
      ),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Subnet ID' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Subnet creation date' }),
    ),
  },
  { ref: 'subnet', description: 'Subnet' },
)

export type Subnet = Static<typeof SubnetSchema>

export const ImpactValueWithUnitSchema = Type.Object(
  { unit: Type.String(), value: Type.Number() },
  { ref: 'impact-value-with-unit' },
)

export type ImpactValueWithUnit = Static<typeof ImpactValueWithUnitSchema>

export const ImpactResourceTreeNodeSchema = Type.Cyclic(
  {
    ImpactResourceTreeNodeSchema: Type.Object(
      {
        impact: Type.Record(Type.String(), ImpactValueWithUnitSchema),
        usage: ImpactValueWithUnitSchema,
        resources: Type.Record(Type.String(), Type.Ref('ImpactResourceTreeNodeSchema')),
      },
      { description: 'Hierarchical breakdown of impact for a given level in the catalog tree' },
    ),
  },
  'ImpactResourceTreeNodeSchema',
  { ref: 'impact-resource-tree-node' },
)

export type ImpactResourceTreeNode = Static<typeof ImpactResourceTreeNodeSchema>

export const ZoneImpactSchema = Type.Object(
  {
    impact: Type.Record(Type.String(), ImpactValueWithUnitSchema),
    resources: Type.Record(Type.String(), ImpactResourceTreeNodeSchema),
  },
  { ref: 'zone-impact', description: 'Hierarchical breakdown of impact in a given zone' },
)

export type ZoneImpact = Static<typeof ZoneImpactSchema>

export const DbaasUserValkeySecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'Valkey username' })),
    password: Type.Optional(Type.String({ description: 'Valkey password' })),
  },
  { ref: 'dbaas-user-valkey-secrets', description: 'Valkey User secrets' },
)

export type DbaasUserValkeySecrets = Static<typeof DbaasUserValkeySecretsSchema>

export const EnumRsyslogFormatSchema = Type.Union(
  [Type.Literal('custom'), Type.Literal('rfc3164'), Type.Literal('rfc5424')],
  { ref: 'enum-rsyslog-format' },
)

export type EnumRsyslogFormat = Static<typeof EnumRsyslogFormatSchema>

export const DbaasEndpointRsyslogInputUpdateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        format: Type.Optional(EnumRsyslogFormatSchema),
        key: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded client key' }),
        ),
        logline: Type.Optional(
          Type.String({
            pattern: '^[ -~\\t]+$',
            minLength: 1,
            maxLength: 512,
            description: 'Custom syslog message format',
          }),
        ),
        server: Type.Optional(
          Type.String({
            minLength: 4,
            maxLength: 255,
            description: 'Rsyslog server IP address or hostname',
          }),
        ),
        ca: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' }),
        ),
        cert: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded client certificate' }),
        ),
        tls: Type.Optional(Type.Boolean({ description: 'Require TLS' })),
        port: Type.Optional(
          Type.Integer({ minimum: 1, maximum: 65535, description: 'Rsyslog server port' }),
        ),
        sd: Type.Optional(
          Type.String({ maxLength: 1024, description: 'Structured data block for log message' }),
        ),
        'max-message-size': Type.Optional(
          Type.Integer({
            minimum: 2048,
            maximum: 2147483647,
            description: 'Rsyslog max message size',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-rsyslog-input-update' },
)

export type DbaasEndpointRsyslogInputUpdate = Static<typeof DbaasEndpointRsyslogInputUpdateSchema>

export const DbaasUserClickhouseSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'ClickHouse username' })),
    password: Type.Optional(Type.String({ description: 'ClickHouse password' })),
  },
  { ref: 'dbaas-user-clickhouse-secrets', description: 'ClickHouse User secrets' },
)

export type DbaasUserClickhouseSecrets = Static<typeof DbaasUserClickhouseSecretsSchema>

export const JsonSchemaGrafanaSchema = Type.Object(
  {
    allow_embedding: Type.Optional(Type.Boolean({ examples: [false] })),
    cookie_samesite: Type.Optional(
      Type.Union([Type.Literal('lax'), Type.Literal('strict'), Type.Literal('none')], {
        examples: ['lax'],
      }),
    ),
    dashboard_previews_enabled: Type.Optional(
      Type.Boolean({
        description:
          'This feature is new in Grafana 9 and is quite resource intensive. It may cause low-end plans to work more slowly while the dashboard previews are rendering.',
        examples: [false],
      }),
    ),
    metrics_enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    auth_azuread: Type.Optional(
      Type.Object(
        {
          allow_sign_up: Type.Optional(Type.Boolean({ examples: [false] })),
          allowed_domains: Type.Optional(
            Type.Array(Type.String({ maxLength: 255, examples: ['mycompany.com'] }), {
              maxItems: 50,
            }),
          ),
          allowed_groups: Type.Optional(
            Type.Array(
              Type.String({
                pattern:
                  '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
                maxLength: 36,
                examples: ['c0ffee15-c01d-0000-1111-012345abcdef'],
              }),
              { maxItems: 50 },
            ),
          ),
          auth_url: Type.String({
            maxLength: 2048,
            examples: ['https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/authorize'],
          }),
          client_id: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['b1ba0bf54a4c2c0a1c29'],
          }),
          client_secret: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'],
          }),
          token_url: Type.String({
            maxLength: 2048,
            examples: ['https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/token'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    alerting_enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    wal: Type.Optional(
      Type.Boolean({
        description:
          'Setting to enable/disable Write-Ahead Logging. The default value is false (disabled).',
        examples: [false],
      }),
    ),
    unified_alerting_enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    auth_github: Type.Optional(
      Type.Object(
        {
          allow_sign_up: Type.Optional(Type.Boolean({ examples: [false] })),
          allowed_organizations: Type.Optional(
            Type.Array(
              Type.String({ pattern: '^[A-Za-z0-9-]+$', maxLength: 256, examples: ['aiven'] }),
              { maxItems: 50 },
            ),
          ),
          auto_login: Type.Optional(Type.Boolean({ examples: [false] })),
          client_id: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['b1ba0bf54a4c2c0a1c29'],
          }),
          client_secret: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'],
          }),
          skip_org_role_sync: Type.Optional(Type.Boolean({ examples: [false] })),
          team_ids: Type.Optional(
            Type.Array(
              Type.Integer({ minimum: 1, maximum: 9223372036854776000, examples: [150] }),
              { maxItems: 50 },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    user_auto_assign_org: Type.Optional(Type.Boolean({ examples: [false] })),
    dataproxy_send_user_header: Type.Optional(Type.Boolean({ examples: [false] })),
    google_analytics_ua_id: Type.Optional(
      Type.String({
        pattern: '^(G|UA|YT|MO)-[a-zA-Z0-9-]+$',
        maxLength: 64,
        examples: ['UA-123456-4'],
      }),
    ),
    dashboards_versions_to_keep: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 100, examples: [20] }),
    ),
    editors_can_admin: Type.Optional(Type.Boolean({ examples: [false] })),
    smtp_server: Type.Optional(
      Type.Object(
        {
          from_address: Type.String({
            pattern:
              "^[A-Za-z0-9_\\-\\.+'&]+@(([\\da-zA-Z])([_\\w-]{0,62})\\.){0,127}(([\\da-zA-Z])[_\\w-]{0,61})?([\\da-zA-Z]\\.((xn\\-\\-[a-zA-Z\\d]+)|([a-zA-Z\\d]{2,})))$",
            maxLength: 319,
            examples: ['yourgrafanauser@yourdomain.example.com'],
          }),
          from_name: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[^\\x00-\\x1F]+$',
                maxLength: 128,
                examples: ['Company Grafana'],
              }),
              Type.Null(),
            ]),
          ),
          host: Type.String({ maxLength: 255, examples: ['smtp.example.com'] }),
          password: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[^\\x00-\\x1F]+$',
                maxLength: 255,
                examples: ['ein0eemeev5eeth3Ahfu'],
              }),
              Type.Null(),
            ]),
          ),
          port: Type.Integer({ minimum: 1, maximum: 65535, examples: [25] }),
          skip_verify: Type.Optional(Type.Boolean({ examples: ['false'] })),
          starttls_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('OpportunisticStartTLS'),
                Type.Literal('MandatoryStartTLS'),
                Type.Literal('NoStartTLS'),
              ],
              { examples: ['NoStartTLS'] },
            ),
          ),
          username: Type.Optional(
            Type.Union([
              Type.String({ pattern: '^[^\\x00-\\x1F]+$', maxLength: 255, examples: ['smtpuser'] }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    auth_gitlab: Type.Optional(
      Type.Object(
        {
          allow_sign_up: Type.Optional(Type.Boolean({ examples: [false] })),
          allowed_groups: Type.Array(
            Type.String({
              pattern: '^[a-z0-9-_/]+$',
              maxLength: 256,
              examples: ['aiven/developers'],
            }),
            { maxItems: 50 },
          ),
          api_url: Type.Optional(
            Type.String({ maxLength: 2048, examples: ['https://gitlab.com/api/v4'] }),
          ),
          auth_url: Type.Optional(
            Type.String({ maxLength: 2048, examples: ['https://gitlab.com/oauth/authorize'] }),
          ),
          client_id: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['b1ba0bf54a4c2c0a1c29'],
          }),
          client_secret: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'],
          }),
          token_url: Type.Optional(
            Type.String({ maxLength: 2048, examples: ['https://gitlab.com/oauth/token'] }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    alerting_nodata_or_nullvalues: Type.Optional(
      Type.Union(
        [
          Type.Literal('alerting'),
          Type.Literal('no_data'),
          Type.Literal('keep_state'),
          Type.Literal('ok'),
        ],
        { examples: ['ok'] },
      ),
    ),
    auth_basic_enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    date_formats: Type.Optional(
      Type.Object(
        {
          default_timezone: Type.Optional(
            Type.String({
              pattern:
                '^([a-zA-Z_]+/){1,2}[a-zA-Z_-]+$|^(Etc/)?([Uu][Tt][Cc]|[Gg][Mm][Tt])([+-](\\d){1,2})?$|^([Ff][Aa][Cc][Tt][Oo][Rr][Yy])$|^([Bb][Rr][Oo][Ww][Ss][Ee][Rr])$',
              maxLength: 64,
              examples: ['Europe/Helsinki'],
            }),
          ),
          full_date: Type.Optional(
            Type.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              examples: ['YYYY MM DD'],
            }),
          ),
          interval_day: Type.Optional(
            Type.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              examples: ['MM/DD'],
            }),
          ),
          interval_hour: Type.Optional(
            Type.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              examples: ['MM/DD HH:mm'],
            }),
          ),
          interval_minute: Type.Optional(
            Type.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              examples: ['HH:mm'],
            }),
          ),
          interval_month: Type.Optional(
            Type.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              examples: ['YYYY-MM'],
            }),
          ),
          interval_second: Type.Optional(
            Type.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              examples: ['HH:mm:ss'],
            }),
          ),
          interval_year: Type.Optional(
            Type.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              examples: ['YYYY'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    service_log: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Store logs for the service so that they are available in the HTTP API and console.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    disable_gravatar: Type.Optional(Type.Boolean({ examples: [false] })),
    user_auto_assign_org_role: Type.Optional(
      Type.Union([Type.Literal('Viewer'), Type.Literal('Admin'), Type.Literal('Editor')], {
        examples: ['Viewer'],
      }),
    ),
    dataproxy_timeout: Type.Optional(Type.Integer({ minimum: 15, maximum: 90, examples: [30] })),
    viewers_can_edit: Type.Optional(Type.Boolean({ examples: [false] })),
    dashboards_min_refresh_interval: Type.Optional(
      Type.String({
        pattern: '^[0-9]+(ms|s|m|h|d)$',
        maxLength: 16,
        description:
          'Signed sequence of decimal numbers, followed by a unit suffix (ms, s, m, h, d), e.g. 30s, 1h',
        examples: ['5s'],
      }),
    ),
    auth_google: Type.Optional(
      Type.Object(
        {
          allow_sign_up: Type.Optional(Type.Boolean({ examples: [false] })),
          allowed_domains: Type.Array(Type.String({ maxLength: 255, examples: ['example.com'] }), {
            maxItems: 64,
          }),
          client_id: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['b1ba0bf54a4c2c0a1c29'],
          }),
          client_secret: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    oauth_allow_insecure_email_lookup: Type.Optional(Type.Boolean({ examples: [false] })),
    alerting_max_annotations_to_keep: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 1000000, examples: [0] }),
    ),
    auth_generic_oauth: Type.Optional(
      Type.Object(
        {
          scopes: Type.Optional(
            Type.Array(Type.String({ pattern: '^[\\S]+$', maxLength: 256, examples: ['email'] }), {
              maxItems: 50,
            }),
          ),
          allowed_domains: Type.Optional(
            Type.Array(Type.String({ maxLength: 255, examples: ['mycompany.com'] }), {
              maxItems: 50,
            }),
          ),
          allowed_organizations: Type.Optional(
            Type.Array(Type.String({ pattern: '^[\\S]+$', maxLength: 256, examples: ['myorg'] }), {
              maxItems: 50,
            }),
          ),
          token_url: Type.String({
            maxLength: 2048,
            examples: ['https://yourprovider.com/oauth/token'],
          }),
          name: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9_\\- ]+$',
              maxLength: 128,
              examples: ['My authentication'],
            }),
          ),
          auth_url: Type.String({
            maxLength: 2048,
            examples: ['https://yourprovider.com/oauth/authorize'],
          }),
          api_url: Type.String({ maxLength: 2048, examples: ['https://yourprovider.com/api'] }),
          auto_login: Type.Optional(Type.Boolean({ examples: [false] })),
          client_id: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['b1ba0bf54a4c2c0a1c29'],
          }),
          client_secret: Type.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            examples: ['bfa6gea4f129076761dcba8ce5e1e406bd83af7b'],
          }),
          allow_sign_up: Type.Optional(Type.Boolean({ examples: [false] })),
        },
        { additionalProperties: false },
      ),
    ),
    custom_domain: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'Serve the web frontend using a custom CNAME pointing to the Aiven DNS name',
          examples: ['grafana.example.org'],
        }),
        Type.Null(),
      ]),
    ),
    alerting_error_or_timeout: Type.Optional(
      Type.Union([Type.Literal('alerting'), Type.Literal('keep_state')], {
        examples: ['alerting'],
      }),
    ),
  },
  { ref: 'json-schema-grafana' },
)

export type JsonSchemaGrafana = Static<typeof JsonSchemaGrafanaSchema>

export const DbaasUserKafkaConnectSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'Kafka Connect username' })),
    password: Type.Optional(Type.String({ description: 'Kafka Connect password' })),
  },
  { ref: 'dbaas-user-kafka-connect-secrets', description: 'Kafka Connect secrets' },
)

export type DbaasUserKafkaConnectSecrets = Static<typeof DbaasUserKafkaConnectSecretsSchema>

export const DeleteModelConflictResponseSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Array(Type.String(), { description: 'Deployments using models' }),
    ),
  },
  { ref: 'delete-model-conflict-response', description: 'Model is in use: deletion forbidden' },
)

export type DeleteModelConflictResponse = Static<typeof DeleteModelConflictResponseSchema>

export const DbaasBackupConfigSchema = Type.Object(
  {
    'max-count': Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Maximum number of backups to keep. Zero when no backups are created.',
        readOnly: true,
      }),
    ),
    interval: Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description:
          'The interval, in hours, at which backups are generated.\n                                            For some services, like PostgreSQL, this is the interval\n                                            at which full snapshots are taken and continuous incremental\n                                            backup stream is maintained in addition to that.',
        readOnly: true,
      }),
    ),
    'recovery-mode': Type.Optional(
      Type.String({
        description:
          "Mechanism how backups can be restored. 'regular'\n                                            means a backup is restored as is so that the system\n                                            is restored to the state it was when the backup was generated.\n                                            'pitr' means point-in-time-recovery, which allows restoring the system to any state since the first available full snapshot.",
        readOnly: true,
      }),
    ),
    'frequent-interval-minutes': Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
    'frequent-oldest-age-minutes': Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Maximum age of the oldest frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
    'infrequent-interval-minutes': Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
    'infrequent-oldest-age-minutes': Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Maximum age of the oldest infrequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
  },
  { ref: 'dbaas-backup-config', description: 'DBaaS plan backup config' },
)

export type DbaasBackupConfig = Static<typeof DbaasBackupConfigSchema>

export const DbaasPlanSchema = Type.Object(
  {
    'node-count': Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, description: 'DBaaS plan node count', readOnly: true }),
    ),
    'backup-config': Type.Optional(DbaasBackupConfigSchema),
    'node-cpu-count': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description: 'DBaaS plan CPU count per node',
        readOnly: true,
      }),
    ),
    family: Type.Optional(
      Type.String({ description: 'Instance family subset which the service can use' }),
    ),
    'disk-space': Type.Optional(
      Type.Integer({ description: 'DBaaS plan disk space', readOnly: true }),
    ),
    authorized: Type.Optional(
      Type.Boolean({ description: 'Requires authorization or publicly available', readOnly: true }),
    ),
    name: Type.Optional(Type.String({ description: 'DBaaS plan name', readOnly: true })),
    'max-memory-percent': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description: 'DBaaS plan max memory allocated percentage',
        readOnly: true,
      }),
    ),
    zones: Type.Optional(
      Type.Array(Type.String(), { description: 'Zones where the plan is available' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description: 'DBaaS plan memory count per node',
        readOnly: true,
      }),
    ),
  },
  { ref: 'dbaas-plan', description: 'DBaaS plan' },
)

export type DbaasPlan = Static<typeof DbaasPlanSchema>

export const DbaasServiceTypeSchema = Type.Object(
  {
    name: Type.Optional(DbaasServiceTypeNameSchema),
    'available-versions': Type.Optional(
      Type.Array(Type.String(), {
        description: 'DbaaS service available versions',
        readOnly: true,
      }),
    ),
    'default-version': Type.Optional(
      Type.String({ description: 'DbaaS service default version', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'DbaaS service description', readOnly: true }),
    ),
    plans: Type.Optional(
      Type.Array(DbaasPlanSchema, { description: 'DbaaS service plans', readOnly: true }),
    ),
  },
  { ref: 'dbaas-service-type', description: 'DBaaS service' },
)

export type DbaasServiceType = Static<typeof DbaasServiceTypeSchema>

export const JsonSchemaKafkaConnectSchema = Type.Object(
  {
    producer_buffer_memory: Type.Optional(
      Type.Integer({
        minimum: 5242880,
        maximum: 134217728,
        description:
          'The total bytes of memory the producer can use to buffer records waiting to be sent to the broker (defaults to 33554432).',
        examples: [8388608],
      }),
    ),
    consumer_max_poll_interval_ms: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          'The maximum delay in milliseconds between invocations of poll() when using consumer group management (defaults to 300000).',
        examples: [300000],
      }),
    ),
    producer_compression_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('gzip'),
          Type.Literal('snappy'),
          Type.Literal('lz4'),
          Type.Literal('zstd'),
          Type.Literal('none'),
        ],
        {
          description:
            "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
        },
      ),
    ),
    connector_client_config_override_policy: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('All')], {
        description:
          'Defines what client configurations can be overridden by the connector. Default is None',
      }),
    ),
    offset_flush_interval_ms: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100000000,
        description:
          'The interval at which to try committing offsets for tasks (defaults to 60000).',
        examples: [60000],
      }),
    ),
    scheduled_rebalance_max_delay_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 600000,
        description:
          'The maximum delay that is scheduled in order to wait for the return of one or more departed workers before rebalancing and reassigning their connectors and tasks to the group. During this period the connectors and tasks of the departed workers remain unassigned. Defaults to 5 minutes.',
        examples: [300000],
      }),
    ),
    consumer_fetch_max_bytes: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 104857600,
        description:
          'Records are fetched in batches by the consumer, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that the consumer can make progress. As such, this is not a absolute maximum.',
        examples: [52428800],
      }),
    ),
    consumer_max_partition_fetch_bytes: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 104857600,
        description:
          'Records are fetched in batches by the consumer.If the first record batch in the first non-empty partition of the fetch is larger than this limit, the batch will still be returned to ensure that the consumer can make progress. ',
        examples: [1048576],
      }),
    ),
    offset_flush_timeout_ms: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          'Maximum number of milliseconds to wait for records to flush and partition offset data to be committed to offset storage before cancelling the process and restoring the offset data to be committed in a future attempt (defaults to 5000).',
        examples: [5000],
      }),
    ),
    consumer_auto_offset_reset: Type.Optional(
      Type.Union([Type.Literal('earliest'), Type.Literal('latest')], {
        description:
          'What to do when there is no initial offset in Kafka or if the current offset does not exist any more on the server. Default is earliest',
      }),
    ),
    producer_max_request_size: Type.Optional(
      Type.Integer({
        minimum: 131072,
        maximum: 67108864,
        description:
          'This setting will limit the number of record batches the producer will send in a single request to avoid sending huge requests.',
        examples: [1048576],
      }),
    ),
    producer_batch_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 5242880,
        description:
          "This setting gives the upper bound of the batch size to be sent. If there are fewer than this many bytes accumulated for this partition, the producer will 'linger' for the linger.ms time waiting for more records to show up. A batch size of zero will disable batching entirely (defaults to 16384).",
        examples: [1024],
      }),
    ),
    session_timeout_ms: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          'The timeout in milliseconds used to detect failures when using Kafka’s group management facilities (defaults to 10000).',
        examples: [10000],
      }),
    ),
    producer_linger_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 5000,
        description:
          "This setting gives the upper bound on the delay for batching: once there is batch.size worth of records for a partition it will be sent immediately regardless of this setting, however if there are fewer than this many bytes accumulated for this partition the producer will 'linger' for the specified time waiting for more records to show up. Defaults to 0.",
        examples: [100],
      }),
    ),
    consumer_isolation_level: Type.Optional(
      Type.Union([Type.Literal('read_uncommitted'), Type.Literal('read_committed')], {
        description:
          'Transaction read isolation level. read_uncommitted is the default, but read_committed can be used if consume-exactly-once behavior is desired.',
      }),
    ),
    consumer_max_poll_records: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description:
          'The maximum number of records returned in a single call to poll() (defaults to 500).',
        examples: [500],
      }),
    ),
  },
  { ref: 'json-schema-kafka-connect', additionalProperties: false },
)

export type JsonSchemaKafkaConnect = Static<typeof JsonSchemaKafkaConnectSchema>

export const ListAiApiKeysResponseEntrySchema = Type.Object(
  {
    'updated-at': Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      readOnly: true,
    }),
    name: Type.String({ description: 'Human-readable name for the AI API key' }),
    scope: Type.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: Type.String({ format: 'uuid', description: 'AI API key ID', readOnly: true }),
    'org-uuid': Type.String({
      format: 'uuid',
      description: 'Organization UUID that owns this key',
      readOnly: true,
    }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      readOnly: true,
    }),
  },
  { ref: 'list-ai-api-keys-response-entry', description: 'AI API key list entry' },
)

export type ListAiApiKeysResponseEntry = Static<typeof ListAiApiKeysResponseEntrySchema>

export const PrivateNetworkLeaseSchema = Type.Object(
  {
    ip: Type.Optional(
      Type.String({ format: 'ipv4', description: 'Private Network IP address', readOnly: true }),
    ),
    'instance-id': Type.Optional(
      Type.String({ format: 'uuid', description: 'Attached instance ID', readOnly: true }),
    ),
  },
  { ref: 'private-network-lease', description: 'Private Network leased IP address' },
)

export type PrivateNetworkLease = Static<typeof PrivateNetworkLeaseSchema>

export const PrivateNetworkOptionsSchema = Type.Object(
  {
    routers: Type.Optional(Type.Array(Type.String({ format: 'ipv4' }), { description: 'Routers' })),
    'dns-servers': Type.Optional(
      Type.Array(Type.String({ format: 'ipv4' }), { description: 'DNS Servers' }),
    ),
    'ntp-servers': Type.Optional(
      Type.Array(Type.String({ format: 'ipv4' }), { description: 'NTP Servers' }),
    ),
    'domain-search': Type.Optional(
      Type.Array(Type.String(), { description: 'Domain search list, limited to 255 octets' }),
    ),
  },
  { ref: 'private-network-options', description: 'Private Network DHCP Options' },
)

export type PrivateNetworkOptions = Static<typeof PrivateNetworkOptionsSchema>

export const PrivateNetworkSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Private Network description' }),
    ),
    labels: Type.Optional(LabelsSchema),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
    ),
    'start-ip': Type.Optional(
      Type.String({ format: 'ipv4', description: 'Private Network start IP address' }),
    ),
    leases: Type.Optional(
      Type.Array(PrivateNetworkLeaseSchema, {
        description: 'Private Network leased IP addresses',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Private Network ID', readOnly: true }),
    ),
    vni: Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, description: 'Private Network VXLAN ID' }),
    ),
    netmask: Type.Optional(Type.String({ format: 'ipv4', description: 'Private Network netmask' })),
    options: Type.Optional(PrivateNetworkOptionsSchema),
    'end-ip': Type.Optional(
      Type.String({ format: 'ipv4', description: 'Private Network end IP address' }),
    ),
  },
  { ref: 'private-network', description: 'Private Network' },
)

export type PrivateNetwork = Static<typeof PrivateNetworkSchema>

export const DbaasClickhouseUserPrivilegeSchema = Type.Object(
  {
    'access-type': Type.Optional(Type.String()),
    column: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    'grant-option': Type.Optional(Type.Boolean()),
    'partial-revoke': Type.Optional(Type.Boolean()),
    table: Type.Optional(Type.String()),
  },
  { ref: 'dbaas-clickhouse-user-privilege' },
)

export type DbaasClickhouseUserPrivilege = Static<typeof DbaasClickhouseUserPrivilegeSchema>

export const DbaasEndpointRsyslogSchema = Type.Object(
  {
    server: Type.String({
      minLength: 4,
      maxLength: 255,
      description: 'Rsyslog server IP address or hostname',
    }),
    port: Type.Integer({ minimum: 1, maximum: 65535, description: 'Rsyslog server port' }),
    tls: Type.Boolean({ description: 'Require TLS' }),
    format: EnumRsyslogFormatSchema,
    logline: Type.Optional(
      Type.String({
        pattern: '^[ -~\\t]+$',
        minLength: 1,
        maxLength: 512,
        description: 'Custom syslog message format',
      }),
    ),
    sd: Type.Optional(
      Type.String({ maxLength: 1024, description: 'Structured data block for log message' }),
    ),
    'max-message-size': Type.Optional(
      Type.Integer({ minimum: 2048, maximum: 2147483647, description: 'Rsyslog max message size' }),
    ),
  },
  { ref: 'dbaas-endpoint-rsyslog' },
)

export type DbaasEndpointRsyslog = Static<typeof DbaasEndpointRsyslogSchema>

export const JsonSchemaPgauditSchema = Type.Object(
  {
    role: Type.Optional(
      Type.String({
        pattern: '^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$',
        maxLength: 64,
        description: 'Specifies the master role to use for object audit logging.',
      }),
    ),
    log_parameter: Type.Optional(
      Type.Boolean({
        description:
          'Specifies that audit logging should include the parameters that were passed with the statement.',
        default: false,
      }),
    ),
    log_rows: Type.Optional(Type.Boolean({ default: false })),
    log_level: Type.Optional(
      Type.Union(
        [
          Type.Literal('debug1'),
          Type.Literal('debug2'),
          Type.Literal('debug3'),
          Type.Literal('debug4'),
          Type.Literal('debug5'),
          Type.Literal('info'),
          Type.Literal('notice'),
          Type.Literal('warning'),
          Type.Literal('log'),
        ],
        {
          description: 'Specifies the log level that will be used for log entries.',
          default: 'log',
        },
      ),
    ),
    log_relation: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether session audit logging should create a separate log entry\nfor each relation (TABLE, VIEW, etc.) referenced in a SELECT or DML statement.',
        default: false,
      }),
    ),
    log_statement_once: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether logging will include the statement text and parameters with\nthe first log entry for a statement/substatement combination or with every entry.',
        default: false,
      }),
    ),
    log_max_string_length: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 102400,
        description:
          'Crop parameters representation and whole statements if they exceed this threshold.\nA (default) value of -1 disable the truncation.',
        default: -1,
      }),
    ),
    log_catalog: Type.Optional(
      Type.Boolean({
        description:
          'Specifies that session logging should be enabled in the case where all relations\nin a statement are in pg_catalog.',
        default: true,
      }),
    ),
    log_nested_statements: Type.Optional(
      Type.Boolean({
        description:
          'This GUC allows to turn off logging nested statements, that is, statements that are\nexecuted as part of another ExecutorRun.',
        default: true,
      }),
    ),
    log_statement: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether logging will include the statement text and parameters (if enabled).',
        default: true,
      }),
    ),
    log_client: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether log messages will be visible to a client process such as psql.',
        default: false,
      }),
    ),
    feature_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Enable pgaudit extension. When enabled, pgaudit extension will be automatically installed.Otherwise, extension will be uninstalled but auditing configurations will be preserved.',
        default: false,
      }),
    ),
    log: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('all'),
          Type.Literal('ddl'),
          Type.Literal('function'),
          Type.Literal('misc'),
          Type.Literal('misc_set'),
          Type.Literal('read'),
          Type.Literal('role'),
          Type.Literal('write'),
        ]),
        {
          description:
            'Specifies which classes of statements will be logged by session audit logging.',
        },
      ),
    ),
    log_parameter_max_size: Type.Optional(
      Type.Integer({
        description:
          'Specifies that parameter values longer than this setting (in bytes) should not be logged,\nbut replaced with <long param suppressed>.',
        default: 0,
      }),
    ),
  },
  { ref: 'json-schema-pgaudit', description: 'System-wide settings for the pgaudit extension.' },
)

export type JsonSchemaPgaudit = Static<typeof JsonSchemaPgauditSchema>

export const DbaasValkeyUserAccessControlSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use +@<category> to allow and -@<category> to disallow. Separate entries with a single space. Example: +@all -@dangerous.',
      }),
    ),
    channels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Patterns use standard glob syntax and must be separated by a single space. Example: ~* &events.',
      }),
    ),
    commands: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use +<command> to allow and -<command> to disallow. You can also use @<category>. Separate entries with a single space. Example: +@all -flushall.',
      }),
    ),
    keys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Patterns use standard glob syntax and must be separated by a single space. Example: cache:* session:*.',
      }),
    ),
  },
  { ref: 'dbaas-valkey-user-access-control' },
)

export type DbaasValkeyUserAccessControl = Static<typeof DbaasValkeyUserAccessControlSchema>

export const ListSubnetEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Subnet ID' })),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'Subnet name' })),
    description: Type.Optional(Type.String({ maxLength: 4096, description: 'Subnet description' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Subnet creation date' }),
    ),
    addressfamily: Type.Optional(
      Type.Union([Type.Literal('inet4'), Type.Literal('dual')], {
        description: 'Subnet address family',
      }),
    ),
    'address-space': Type.Optional(
      Type.Literal('private', { description: 'Subnet address space' }),
    ),
    'ipv4-block': Type.Optional(Type.String({ description: 'Subnet ipv4 CIDR' })),
    labels: Type.Optional(LabelsSchema),
  },
  { ref: 'list-subnet-entry', description: 'Subnet' },
)

export type ListSubnetEntry = Static<typeof ListSubnetEntrySchema>

export const DbaasServiceLogsSchema = Type.Object(
  {
    offset: Type.Optional(Type.String()),
    'first-log-offset': Type.Optional(Type.String()),
    logs: Type.Optional(
      Type.Array(
        Type.Object({
          unit: Type.Optional(Type.String()),
          time: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          node: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'dbaas-service-logs' },
)

export type DbaasServiceLogs = Static<typeof DbaasServiceLogsSchema>

export const SetOrgConsumptionQuotaRequestSchema = Type.Object(
  {
    'quota-uom-per-minute': Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Pass null to remove the limit. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'set-org-consumption-quota-request',
    description: 'Request to set per-org Unit Of Measurement (UOM) consumption quota',
  },
)

export type SetOrgConsumptionQuotaRequest = Static<typeof SetOrgConsumptionQuotaRequestSchema>

export const VpcSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'VPC ID' })),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'VPC name' })),
    description: Type.Optional(Type.String({ maxLength: 4096, description: 'VPC description' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'VPC creation date' }),
    ),
    labels: Type.Optional(LabelsSchema),
  },
  { ref: 'vpc', description: 'VPC' },
)

export type Vpc = Static<typeof VpcSchema>

export const JsonSchemaThanosSchema = Type.Object(
  {
    compactor: Type.Optional(
      Type.Object(
        {
          'retention.days': Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'Retention time for data in days for each resolution (5m, 1h, raw)',
            }),
          ),
        },
        { description: 'Configuration options for Thanos Compactor.' },
      ),
    ),
    query: Type.Optional(
      Type.Object(
        {
          'query.default-evaluation-interval': Type.Optional(
            Type.String({
              maxLength: 20,
              description: 'Set the default evaluation interval for subqueries.',
              default: '1m',
            }),
          ),
          'query.lookback-delta': Type.Optional(
            Type.String({
              maxLength: 20,
              description:
                'The maximum lookback duration for retrieving metrics during expression evaluations in PromQL. PromQL always evaluates the query for a certain timestamp, and it looks back for the given amount of time to get the latest sample. If it exceeds the maximum lookback delta, it assumes the series is stale and returns none (a gap). The lookback delta should be set to at least 2 times the slowest scrape interval. If unset, it will use the promql default of 5m.',
              default: '5m',
            }),
          ),
          'query.metadata.default-time-range': Type.Optional(
            Type.String({
              maxLength: 20,
              description:
                'The default metadata time range duration for retrieving labels through Labels and Series API when the range parameters are not specified. The zero value means the range covers the time since the beginning.',
              default: '0s',
            }),
          ),
          'query.timeout': Type.Optional(
            Type.String({
              maxLength: 20,
              description: 'Maximum time to process a query by the query node.',
              default: '2m',
            }),
          ),
          'store.limits.request-samples': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 100000000,
              description:
                "The maximum samples allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. NOTE: For efficiency, the limit is internally implemented as 'chunks limit' considering each chunk contains a maximum of 120 samples. The default value is 100 * store.limits.request-series.",
              default: 0,
            }),
          ),
          'store.limits.request-series': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 100000000,
              description:
                'The maximum series allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. The default value is 1000 * cpu_count.',
              default: 0,
            }),
          ),
        },
        { description: 'Configuration options for Thanos Query.' },
      ),
    ),
    'query-frontend': Type.Optional(
      Type.Object(
        {
          'query-range.align-range-with-step': Type.Optional(
            Type.Boolean({
              description:
                'Whether to align the query range boundaries with the step. If enabled, the query range boundaries will be aligned to the step, providing more accurate results for queries with high-resolution data.',
              default: true,
            }),
          ),
        },
        { description: 'Configuration options for Thanos Query Frontend.' },
      ),
    ),
  },
  { ref: 'json-schema-thanos' },
)

export type JsonSchemaThanos = Static<typeof JsonSchemaThanosSchema>

export const InstancePasswordSchema = Type.Object(
  { password: Type.Optional(Type.String({ description: 'Password', readOnly: true })) },
  { ref: 'instance-password', description: 'Instance password' },
)

export type InstancePassword = Static<typeof InstancePasswordSchema>

export const PublicIpAssignmentSchema = Type.Union(
  [Type.Literal('inet4'), Type.Literal('dual'), Type.Literal('none')],
  { ref: 'public-ip-assignment' },
)

export type PublicIpAssignment = Static<typeof PublicIpAssignmentSchema>

export const SecurityGroupRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Security group ID' })) },
  { ref: 'security-group-ref', description: 'Security group reference' },
)

export type SecurityGroupRef = Static<typeof SecurityGroupRefSchema>

export const ElasticIpRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Elastic IP ID' })) },
  { ref: 'elastic-ip-ref', description: 'Elastic IP reference' },
)

export type ElasticIpRef = Static<typeof ElasticIpRefSchema>

export const InstanceTypeRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Instance type ID' })) },
  { ref: 'instance-type-ref', description: 'Instance type reference' },
)

export type InstanceTypeRef = Static<typeof InstanceTypeRefSchema>

export const TemplateRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Template ID' })) },
  { ref: 'template-ref', description: 'Template reference' },
)

export type TemplateRef = Static<typeof TemplateRefSchema>

export const SshKeyRefSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'SSH key name' })),
  },
  { ref: 'ssh-key-ref', description: 'SSH key reference' },
)

export type SshKeyRef = Static<typeof SshKeyRefSchema>

export const ManagerSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Manager ID' })),
    type: Type.Optional(
      Type.Union([Type.Literal('sks-nodepool'), Type.Literal('instance-pool')], {
        description: 'Manager type',
      }),
    ),
  },
  { ref: 'manager', description: 'Resource manager' },
)

export type Manager = Static<typeof ManagerSchema>

export const InstanceRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Instance ID' })) },
  { ref: 'instance-ref', description: 'Target Instance' },
)

export type InstanceRef = Static<typeof InstanceRefSchema>

export const DeployTargetRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Deploy target ID' })) },
  { ref: 'deploy-target-ref', description: 'Deploy target reference' },
)

export type DeployTargetRef = Static<typeof DeployTargetRefSchema>

export const InstancePoolSchema = Type.Object(
  {
    'application-consistent-snapshot-enabled': Type.Optional(
      Type.Boolean({ description: 'Enable application consistent snapshots' }),
    ),
    'anti-affinity-groups': Type.Optional(
      Type.Array(AntiAffinityGroupRefSchema, { description: 'Instance Pool Anti-affinity Groups' }),
    ),
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Instance Pool description' }),
    ),
    'public-ip-assignment': Type.Optional(PublicIpAssignmentSchema),
    labels: Type.Optional(LabelsSchema),
    'security-groups': Type.Optional(
      Type.Array(SecurityGroupRefSchema, { description: 'Instance Pool Security Groups' }),
    ),
    'elastic-ips': Type.Optional(
      Type.Array(ElasticIpRefSchema, { description: 'Instances Elastic IPs' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Instance Pool name' }),
    ),
    'instance-type': Type.Optional(InstanceTypeRefSchema),
    'min-available': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Minimum number of running instances' }),
    ),
    'private-networks': Type.Optional(
      Type.Array(PrivateNetworkRefSchema, { description: 'Instance Pool Private Networks' }),
    ),
    template: Type.Optional(TemplateRefSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('scaling-up'),
          Type.Literal('scaling-down'),
          Type.Literal('destroying'),
          Type.Literal('creating'),
          Type.Literal('suspended'),
          Type.Literal('running'),
          Type.Literal('updating'),
        ],
        { description: 'Instance Pool state', readOnly: true },
      ),
    ),
    size: Type.Optional(Type.Integer({ exclusiveMinimum: 0, description: 'Number of instances' })),
    'ssh-key': Type.Optional(SshKeyRefSchema),
    'instance-prefix': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 30,
        description:
          'The instances created by the Instance Pool will be prefixed with this value (default: pool)',
      }),
    ),
    'user-data': Type.Optional(
      Type.String({ minLength: 1, description: 'Instances Cloud-init user-data' }),
    ),
    manager: Type.Optional(ManagerSchema),
    instances: Type.Optional(
      Type.Array(InstanceRefSchema, { description: 'Instances', readOnly: true }),
    ),
    'deploy-target': Type.Optional(DeployTargetRefSchema),
    'ipv6-enabled': Type.Optional(Type.Boolean({ description: 'Enable IPv6 for instances' })),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Instance Pool ID', readOnly: true }),
    ),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 10, maximum: 51200, description: 'Instances disk size in GiB' }),
    ),
    'ssh-keys': Type.Optional(Type.Array(SshKeyRefSchema, { description: 'Instances SSH keys' })),
  },
  { ref: 'instance-pool', description: 'Instance Pool' },
)

export type InstancePool = Static<typeof InstancePoolSchema>

export const LoadBalancerServiceHealthcheckSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([Type.Literal('tcp'), Type.Literal('http'), Type.Literal('https')], {
        description: 'Healthcheck mode',
      }),
    ),
    interval: Type.Optional(
      Type.Integer({
        minimum: 5,
        maximum: 300,
        description: 'Healthcheck interval (default: 10). Must be greater than or equal to Timeout',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: "An endpoint to use for the HTTP healthcheck, e.g. '/status'",
      }),
    ),
    port: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 65535, description: 'Healthcheck port' }),
    ),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 60,
        description:
          'Healthcheck timeout value (default: 2). Must be lower than or equal to Interval',
      }),
    ),
    retries: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20,
        description: 'Number of retries before considering a Service failed',
      }),
    ),
    'tls-sni': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'SNI domain for HTTPS healthchecks',
      }),
    ),
  },
  { ref: 'load-balancer-service-healthcheck', description: 'Load Balancer Service healthcheck' },
)

export type LoadBalancerServiceHealthcheck = Static<typeof LoadBalancerServiceHealthcheckSchema>

export const LoadBalancerServerStatusSchema = Type.Object(
  {
    'public-ip': Type.Optional(
      Type.String({ format: 'ipv4', description: 'Backend server public IP' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('failure'), Type.Literal('success')], {
        description: "Status of the instance's healthcheck",
      }),
    ),
  },
  { ref: 'load-balancer-server-status', description: 'Load Balancer Service status' },
)

export type LoadBalancerServerStatus = Static<typeof LoadBalancerServerStatusSchema>

export const LoadBalancerServiceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Load Balancer Service description' }),
    ),
    protocol: Type.Optional(
      Type.Union([Type.Literal('tcp'), Type.Literal('udp')], {
        description: 'Network traffic protocol',
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Load Balancer Service name' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('creating'),
          Type.Literal('deleting'),
          Type.Literal('running'),
          Type.Literal('updating'),
          Type.Literal('error'),
        ],
        { description: 'Load Balancer Service state', readOnly: true },
      ),
    ),
    'target-port': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description:
          'Port on which the network traffic will be forwarded to on the receiving instance',
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description: "Port exposed on the Load Balancer's public IP",
      }),
    ),
    'instance-pool': Type.Optional(InstancePoolSchema),
    strategy: Type.Optional(
      Type.Union(
        [Type.Literal('round-robin'), Type.Literal('maglev-hash'), Type.Literal('source-hash')],
        { description: 'Load balancing strategy' },
      ),
    ),
    healthcheck: Type.Optional(LoadBalancerServiceHealthcheckSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Load Balancer Service ID', readOnly: true }),
    ),
    'healthcheck-status': Type.Optional(
      Type.Array(LoadBalancerServerStatusSchema, {
        description: 'Healthcheck status per backend server',
        readOnly: true,
      }),
    ),
  },
  { ref: 'load-balancer-service', description: 'Load Balancer Service' },
)

export type LoadBalancerService = Static<typeof LoadBalancerServiceSchema>

export const LoadBalancerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Load Balancer ID', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Load Balancer description' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('creating'),
          Type.Literal('migrated'),
          Type.Literal('deleting'),
          Type.Literal('running'),
          Type.Literal('migrating'),
          Type.Literal('error'),
        ],
        { description: 'Load Balancer state', readOnly: true },
      ),
    ),
    'created-at': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Load Balancer creation date',
        readOnly: true,
      }),
    ),
    ip: Type.Optional(
      Type.String({ format: 'ipv4', description: 'Load Balancer public IP', readOnly: true }),
    ),
    services: Type.Optional(
      Type.Array(LoadBalancerServiceSchema, { description: 'Load Balancer Services' }),
    ),
    labels: Type.Optional(LabelsSchema),
  },
  { ref: 'load-balancer', description: 'Load Balancer' },
)

export type LoadBalancer = Static<typeof LoadBalancerSchema>

export const SksClusterDeprecatedResourceSchema = Type.Object(
  {
    group: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    resource: Type.Optional(Type.String()),
    subresource: Type.Optional(Type.String()),
    'removed-release': Type.Optional(Type.String()),
  },
  { ref: 'sks-cluster-deprecated-resource' },
)

export type SksClusterDeprecatedResource = Static<typeof SksClusterDeprecatedResourceSchema>

export const ModelUsageCountersSchema = Type.Object(
  {
    'output-uom': Type.Integer({
      minimum: 0,
      description:
        'Total completion/output Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
    }),
    'input-uom': Type.Integer({
      minimum: 0,
      description:
        'Total prompt/input Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
    }),
    'call-count': Type.Integer({
      minimum: 1,
      description: 'Number of inference calls in this flush window',
    }),
  },
  {
    ref: 'model-usage-counters',
    description: 'Accumulated Unit Of Measurement (UOM) counters for one model over a flush window',
  },
)

export type ModelUsageCounters = Static<typeof ModelUsageCountersSchema>

export const ApiKeyUsageEntrySchema = Type.Object(
  {
    'organization-id': Type.String({
      format: 'uuid',
      description: 'Organization that owns this API key',
    }),
    models: Type.Record(Type.String(), ModelUsageCountersSchema, {
      description: 'Map of model-uuid to accumulated counters. Keys are model UUIDs.',
    }),
  },
  { ref: 'api-key-usage-entry', description: 'Usage breakdown for one API key, grouped by model' },
)

export type ApiKeyUsageEntry = Static<typeof ApiKeyUsageEntrySchema>

export const EnableKmsKeyRotationRequestSchema = Type.Object(
  {
    'rotation-period': Type.Optional(
      Type.Integer({
        minimum: 90,
        maximum: 2560,
        description: 'The number of days between each automatic key rotation.',
        default: 365,
      }),
    ),
  },
  { ref: 'enable-kms-key-rotation-request' },
)

export type EnableKmsKeyRotationRequest = Static<typeof EnableKmsKeyRotationRequestSchema>

export const ElasticIpHealthcheckSchema = Type.Object(
  {
    'strikes-ok': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20,
        description: 'Number of attempts before considering the target healthy (default: 2)',
      }),
    ),
    'tls-skip-verify': Type.Optional(Type.Boolean({ description: 'Skip TLS verification' })),
    'tls-sni': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'An optional domain or subdomain to check TLS against',
      }),
    ),
    'strikes-fail': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20,
        description: 'Number of attempts before considering the target unhealthy (default: 3)',
      }),
    ),
    mode: Type.Union([Type.Literal('tcp'), Type.Literal('http'), Type.Literal('https')], {
      description: 'Health check mode',
    }),
    port: Type.Integer({ minimum: 1, maximum: 65535, description: 'Health check port' }),
    uri: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: "An endpoint to use for the health check, for example '/status'",
      }),
    ),
    interval: Type.Optional(
      Type.Integer({
        minimum: 5,
        maximum: 300,
        description: 'Interval between the checks in seconds (default: 10)',
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 60,
        description: 'Health check timeout value in seconds (default: 2)',
      }),
    ),
  },
  { ref: 'elastic-ip-healthcheck', description: 'Elastic IP address healthcheck' },
)

export type ElasticIpHealthcheck = Static<typeof ElasticIpHealthcheckSchema>

export const ElasticIpSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Elastic IP ID', readOnly: true }),
    ),
    ip: Type.Optional(Type.String({ description: 'Elastic IP address', readOnly: true })),
    addressfamily: Type.Optional(
      Type.Union([Type.Literal('inet4'), Type.Literal('inet6')], {
        description: 'Elastic IP address family',
        readOnly: true,
      }),
    ),
    cidr: Type.Optional(Type.String({ description: 'Elastic IP cidr', readOnly: true })),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Elastic IP description' }),
    ),
    healthcheck: Type.Optional(ElasticIpHealthcheckSchema),
    labels: Type.Optional(LabelsSchema),
  },
  { ref: 'elastic-ip', description: 'Elastic IP' },
)

export type ElasticIp = Static<typeof ElasticIpSchema>

export const DomainNameSchema = Type.String({ ref: 'domain-name', minLength: 1, maxLength: 253 })

export type DomainName = Static<typeof DomainNameSchema>

export const CreateModelRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'Model name' }),
    'huggingface-token': Type.Optional(Type.String({ description: 'Huggingface Token' })),
  },
  { ref: 'create-model-request', description: 'AI model' },
)

export type CreateModelRequest = Static<typeof CreateModelRequestSchema>

export const InferenceEngineVersionSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('0.12.0'),
      Type.Literal('0.15.1'),
      Type.Literal('0.16.0'),
      Type.Literal('0.17.0'),
      Type.Literal('0.18.0'),
      Type.Literal('0.18.1'),
      Type.Literal('0.19.0'),
      Type.Literal('0.19.1'),
      Type.Literal('0.20.0'),
      Type.Literal('0.20.1'),
      Type.Literal('0.20.2'),
      Type.Literal('0.21.0'),
      Type.Literal('0.22.0'),
      Type.Literal('0.22.1'),
      Type.Literal('0.23.0'),
      Type.Literal('0.24.0'),
      Type.Literal('0.25.0'),
      Type.Literal('0.25.1'),
      Type.Literal('0.26.0'),
    ],
    { ref: 'inference-engine-version', description: 'Inference engine version', default: '0.26.0' },
  ),
)

export type InferenceEngineVersion = Static<typeof InferenceEngineVersionSchema>

export const DbaasUserOpensearchSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'Opensearch username' })),
    password: Type.Optional(Type.String({ description: 'Opensearch password' })),
  },
  { ref: 'dbaas-user-opensearch-secrets', description: 'Opensearch User secrets' },
)

export type DbaasUserOpensearchSecrets = Static<typeof DbaasUserOpensearchSecretsSchema>

export const AccessKeyResourceSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.Union([Type.Literal('partner'), Type.Literal('sos')], {
        description: 'Resource domain',
      }),
    ),
    'resource-type': Type.Optional(
      Type.Union([Type.Literal('product'), Type.Literal('bucket')], {
        description: 'Resource type',
      }),
    ),
    'resource-name': Type.Optional(Type.String({ description: 'Resource name' })),
  },
  { ref: 'access-key-resource', description: 'Access key resource' },
)

export type AccessKeyResource = Static<typeof AccessKeyResourceSchema>

export const RevealDeploymentApiKeyResponseSchema = Type.Object(
  { 'api-key': Type.String({ description: 'Inference endpoint authentication key' }) },
  {
    ref: 'reveal-deployment-api-key-response',
    description: 'AI deployment inference endpoint authentication key',
  },
)

export type RevealDeploymentApiKeyResponse = Static<typeof RevealDeploymentApiKeyResponseSchema>

export const ReplicateKmsKeyRequestSchema = Type.Object(
  {
    zone: Type.String({
      description: 'The targeted cloud zone where the KMS key should be replicated.',
    }),
  },
  { ref: 'replicate-kms-key-request' },
)

export type ReplicateKmsKeyRequest = Static<typeof ReplicateKmsKeyRequestSchema>

export const JsonSchemaKafkaSchema = Type.Object(
  {
    sasl_oauthbearer_expected_audience: Type.Optional(
      Type.String({
        pattern: '^[^\\r\\n]*$',
        maxLength: 128,
        description:
          'The (optional) comma-delimited setting for the broker to use to verify that the JWT was issued for one of the expected audiences.',
      }),
    ),
    group_max_session_timeout_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1800000,
        description:
          'The maximum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
        examples: [1800000],
      }),
    ),
    log_flush_interval_messages: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description:
          'The number of messages accumulated on a log partition before messages are flushed to disk',
        examples: [9223372036854776000],
      }),
    ),
    sasl_oauthbearer_jwks_endpoint_url: Type.Optional(
      Type.String({
        maxLength: 2048,
        description:
          'OIDC JWKS endpoint URL. By setting this the SASL SSL OAuth2/OIDC authentication is enabled. See also other options for SASL OAuth2/OIDC. ',
      }),
    ),
    max_connections_per_ip: Type.Optional(
      Type.Integer({
        minimum: 256,
        maximum: 2147483647,
        description:
          'The maximum number of connections allowed from each ip address (defaults to 2147483647).',
      }),
    ),
    sasl_oauthbearer_expected_issuer: Type.Optional(
      Type.String({
        pattern: '^[^\\r\\n]*$',
        maxLength: 128,
        description:
          'Optional setting for the broker to use to verify that the JWT was created by the expected issuer.',
      }),
    ),
    log_index_size_max_bytes: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 104857600,
        description: 'The maximum size in bytes of the offset index',
        examples: [10485760],
      }),
    ),
    auto_create_topics_enable: Type.Optional(
      Type.Boolean({ description: 'Enable auto creation of topics', examples: [true] }),
    ),
    log_index_interval_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 104857600,
        description: 'The interval with which Kafka adds an entry to the offset index',
        examples: [4096],
      }),
    ),
    replica_fetch_max_bytes: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 104857600,
        description:
          'The number of bytes of messages to attempt to fetch for each partition (defaults to 1048576). This is not an absolute maximum, if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made.',
      }),
    ),
    num_partitions: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Number of partitions for autocreated topics',
      }),
    ),
    transaction_state_log_segment_bytes: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 2147483647,
        description:
          'The transaction topic segment bytes should be kept relatively small in order to facilitate faster log compaction and cache loads (defaults to 104857600 (100 mebibytes)).',
        examples: [104857600],
      }),
    ),
    replica_fetch_response_max_bytes: Type.Optional(
      Type.Integer({
        minimum: 10485760,
        maximum: 1048576000,
        description:
          'Maximum bytes expected for the entire fetch response (defaults to 10485760). Records are fetched in batches, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made. As such, this is not an absolute maximum.',
      }),
    ),
    log_message_timestamp_type: Type.Optional(
      Type.Union([Type.Literal('CreateTime'), Type.Literal('LogAppendTime')], {
        description:
          'Define whether the timestamp in the message is message create time or log append time.',
      }),
    ),
    connections_max_idle_ms: Type.Optional(
      Type.Integer({
        minimum: 1000,
        maximum: 3600000,
        description:
          'Idle connections timeout: the server socket processor threads close the connections that idle for longer than this.',
        examples: [540000],
      }),
    ),
    log_flush_interval_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9223372036854776000,
        description:
          'The maximum time in ms that a message in any topic is kept in memory before flushed to disk. If not set, the value in log.flush.scheduler.interval.ms is used',
      }),
    ),
    log_preallocate: Type.Optional(
      Type.Boolean({
        description: 'Should pre allocate file when create new segment?',
        examples: [false],
      }),
    ),
    log_segment_delete_delay_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 3600000,
        description: 'The amount of time to wait before deleting a file from the filesystem',
        examples: [60000],
      }),
    ),
    message_max_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100001200,
        description: 'The maximum size of message that the server can receive.',
        examples: [1048588],
      }),
    ),
    group_initial_rebalance_delay_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 300000,
        description:
          'The amount of time, in milliseconds, the group coordinator will wait for more consumers to join a new group before performing the first rebalance. A longer delay means potentially fewer rebalances, but increases the time until processing begins. The default value for this is 3 seconds. During development and testing it might be desirable to set this to 0 in order to not delay test execution time.',
        examples: [3000],
      }),
    ),
    log_local_retention_bytes: Type.Optional(
      Type.Integer({
        minimum: -2,
        maximum: 9223372036854776000,
        description:
          'The maximum size of local log segments that can grow for a partition before it gets eligible for deletion. If set to -2, the value of log.retention.bytes is used. The effective value should always be less than or equal to log.retention.bytes value.',
      }),
    ),
    log_roll_jitter_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9223372036854776000,
        description:
          'The maximum jitter to subtract from logRollTimeMillis (in milliseconds). If not set, the value in log.roll.jitter.hours is used',
      }),
    ),
    transaction_remove_expired_transaction_cleanup_interval_ms: Type.Optional(
      Type.Integer({
        minimum: 600000,
        maximum: 3600000,
        description:
          'The interval at which to remove transactions that have expired due to transactional.id.expiration.ms passing (defaults to 3600000 (1 hour)).',
        examples: [3600000],
      }),
    ),
    transaction_partition_verification_enable: Type.Optional(
      Type.Boolean({
        description:
          'Enable verification that checks that the partition has been added to the transaction before writing transactional records to the partition',
        examples: [true],
      }),
    ),
    default_replication_factor: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: 'Replication factor for autocreated topics',
      }),
    ),
    log_roll_ms: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        description: 'The maximum time before a new log segment is rolled out (in milliseconds).',
      }),
    ),
    producer_purgatory_purge_interval_requests: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 10000,
        description:
          'The purge interval (in number of requests) of the producer request purgatory(defaults to 1000).',
      }),
    ),
    log_retention_bytes: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 9223372036854776000,
        description: 'The maximum size of the log before deleting messages',
      }),
    ),
    min_insync_replicas: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 7,
        description:
          "When a producer sets acks to 'all' (or '-1'), min.insync.replicas specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful.",
        examples: [1],
      }),
    ),
    compression_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('gzip'),
          Type.Literal('snappy'),
          Type.Literal('lz4'),
          Type.Literal('zstd'),
          Type.Literal('uncompressed'),
          Type.Literal('producer'),
        ],
        {
          description:
            "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
        },
      ),
    ),
    log_message_timestamp_difference_max_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 9223372036854776000,
        description:
          'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message',
      }),
    ),
    log_local_retention_ms: Type.Optional(
      Type.Integer({
        minimum: -2,
        maximum: 9223372036854776000,
        description:
          'The number of milliseconds to keep the local log segments before it gets eligible for deletion. If set to -2, the value of log.retention.ms is used. The effective value should always be less than or equal to log.retention.ms value.',
      }),
    ),
    log_message_downconversion_enable: Type.Optional(
      Type.Boolean({
        description:
          'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. ',
        examples: [true],
      }),
    ),
    sasl_oauthbearer_sub_claim_name: Type.Optional(
      Type.String({
        pattern: '^[^\\r\\n]*$',
        maxLength: 128,
        description:
          'Name of the scope from which to extract the subject claim from the JWT. Defaults to sub.',
      }),
    ),
    max_incremental_fetch_session_cache_slots: Type.Optional(
      Type.Integer({
        minimum: 1000,
        maximum: 10000,
        description:
          'The maximum number of incremental fetch sessions that the broker will maintain.',
        examples: [1000],
      }),
    ),
    log_retention_hours: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 2147483647,
        description: 'The number of hours to keep a log file before deleting it',
      }),
    ),
    group_min_session_timeout_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 60000,
        description:
          'The minimum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
        examples: [6000],
      }),
    ),
    socket_request_max_bytes: Type.Optional(
      Type.Integer({
        minimum: 10485760,
        maximum: 209715200,
        description: 'The maximum number of bytes in a socket request (defaults to 104857600).',
      }),
    ),
    log_segment_bytes: Type.Optional(
      Type.Integer({
        minimum: 10485760,
        maximum: 1073741824,
        description: 'The maximum size of a single log file',
      }),
    ),
    'log-cleanup-and-compaction': Type.Optional(
      Type.Object({
        log_cleaner_delete_retention_ms: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 315569260000,
            description: 'How long are delete records retained?',
            examples: [86400000],
          }),
        ),
        log_cleaner_max_compaction_lag_ms: Type.Optional(
          Type.Integer({
            minimum: 30000,
            maximum: 9223372036854776000,
            description:
              'The maximum amount of time message will remain uncompacted. Only applicable for logs that are being compacted',
          }),
        ),
        log_cleaner_min_cleanable_ratio: Type.Optional(
          Type.Number({
            minimum: 0.2,
            maximum: 0.9,
            description:
              'Controls log compactor frequency. Larger value means more frequent compactions but also more space wasted for logs. Consider setting log.cleaner.max.compaction.lag.ms to enforce compactions sooner, instead of setting a very high value for this option.',
            examples: [0.5],
          }),
        ),
        log_cleaner_min_compaction_lag_ms: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 9223372036854776000,
            description:
              'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
          }),
        ),
        log_cleanup_policy: Type.Optional(
          Type.Union(
            [Type.Literal('delete'), Type.Literal('compact'), Type.Literal('compact,delete')],
            {
              description: 'The default cleanup policy for segments beyond the retention window',
              examples: ['delete'],
            },
          ),
        ),
      }),
    ),
    offsets_retention_minutes: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Log retention window in minutes for offsets topic',
        examples: [10080],
      }),
    ),
    log_retention_ms: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 9223372036854776000,
        description:
          'The number of milliseconds to keep a log file before deleting it (in milliseconds), If not set, the value in log.retention.minutes is used. If set to -1, no time limit is applied.',
      }),
    ),
  },
  { ref: 'json-schema-kafka', additionalProperties: false },
)

export type JsonSchemaKafka = Static<typeof JsonSchemaKafkaSchema>

export const NvidiaMigProfileA3024gbSchema = Type.Union(
  [
    Type.Literal('1g.6gb'),
    Type.Literal('1g.6gb+me'),
    Type.Literal('2g.12gb'),
    Type.Literal('2g.12gb+me'),
    Type.Literal('4g.24gb'),
  ],
  { ref: 'nvidia-mig-profile-a30.24gb' },
)

export type NvidiaMigProfileA3024gb = Static<typeof NvidiaMigProfileA3024gbSchema>

export const NvidiaMigProfileRtxpro600096gbSchema = Type.Union(
  [
    Type.Literal('1g.24gb'),
    Type.Literal('1g.24gb+me'),
    Type.Literal('1g.24gb+gfx'),
    Type.Literal('1g.24gb+me.all'),
    Type.Literal('1g.24gb-me'),
    Type.Literal('2g.48gb'),
    Type.Literal('2g.48gb+gfx'),
    Type.Literal('2g.48gb+me.all'),
    Type.Literal('2g.48gb-me'),
    Type.Literal('4g.96gb'),
    Type.Literal('4g.96gb+gfx'),
  ],
  { ref: 'nvidia-mig-profile-rtxpro6000.96gb' },
)

export type NvidiaMigProfileRtxpro600096gb = Static<typeof NvidiaMigProfileRtxpro600096gbSchema>

export const NvidiaMigProfileB300269gbSchema = Type.Union(
  [
    Type.Literal('1g.34gb'),
    Type.Literal('1g.34gb+me'),
    Type.Literal('1g.67gb'),
    Type.Literal('2g.67gb'),
    Type.Literal('3g.135gb'),
    Type.Literal('4g.135gb'),
    Type.Literal('7g.269gb'),
  ],
  { ref: 'nvidia-mig-profile-b300.269gb' },
)

export type NvidiaMigProfileB300269gb = Static<typeof NvidiaMigProfileB300269gbSchema>

export const NvidiaMigProfilesSchema = Type.Object(
  {
    'a30.24gb': Type.Optional(NvidiaMigProfileA3024gbSchema),
    'rtxpro6000.96gb': Type.Optional(NvidiaMigProfileRtxpro600096gbSchema),
    'b300.269gb': Type.Optional(NvidiaMigProfileB300269gbSchema),
  },
  { ref: 'nvidia-mig-profiles', description: 'Nvidia MIG Profiles enabled' },
)

export type NvidiaMigProfiles = Static<typeof NvidiaMigProfilesSchema>

export const DbaasExternalIntegrationSchema = Type.Object(
  {
    description: Type.String({ description: 'Description of the integration' }),
    'dest-endpoint-name': Type.Optional(
      Type.String({ description: 'External destination endpoint name' }),
    ),
    'dest-endpoint-id': Type.Optional(
      Type.String({ description: 'External destination endpoint id' }),
    ),
    'integration-id': Type.Optional(
      Type.String({ format: 'uuid', description: 'Endpoint integration UUID' }),
    ),
    status: Type.Optional(Type.String({ description: 'Integration status' })),
    'source-service-name': Type.String({ description: 'DBaaS source service name' }),
    'source-service-type': DbaasServiceTypeNameSchema,
    type: EnumExternalEndpointTypesSchema,
  },
  { ref: 'dbaas-external-integration', description: 'Integrations with other services' },
)

export type DbaasExternalIntegration = Static<typeof DbaasExternalIntegrationSchema>

export const JsonSchemaPgSchema = Type.Object(
  {
    track_activity_query_size: Type.Optional(
      Type.Integer({
        minimum: 1024,
        maximum: 10240,
        description:
          'Specifies the number of bytes reserved to track the currently executing command for each active session. Changing this parameter causes a service restart.',
        examples: [1024],
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        pattern: '^[\\w/]*$',
        maxLength: 64,
        description: 'PostgreSQL service timezone',
        examples: ['Europe/Helsinki'],
      }),
    ),
    track_io_timing: Type.Optional(
      Type.Union([Type.Literal('off'), Type.Literal('on')], {
        description:
          'Enables timing of database I/O calls. The default is `off`. When on, it will repeatedly query the operating system for the current time, which may cause significant overhead on some platforms.',
        examples: ['off'],
      }),
    ),
    'pg_stat_monitor.pgsm_enable_query_plan': Type.Optional(
      Type.Boolean({
        description:
          'Enables or disables query plan monitoring. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
        examples: [false],
      }),
    ),
    max_files_per_process: Type.Optional(
      Type.Integer({
        minimum: 1000,
        maximum: 4096,
        description:
          'PostgreSQL maximum number of files that can be open per process. The default is `1000` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    'pg_stat_monitor.pgsm_max_buckets': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description:
          'Sets the maximum number of buckets. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
        examples: [10],
      }),
    ),
    io_max_concurrency: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 1024,
        description:
          'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
        default: -1,
      }),
    ),
    wal: Type.Optional(
      Type.Object({
        max_slot_wal_keep_size: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 2147483647,
            description:
              'PostgreSQL maximum WAL size (MB) reserved for replication slots. If `-1` is specified, replication slots may retain an unlimited amount of WAL files. The default is `-1` (upstream default). wal_keep_size minimum WAL size setting takes precedence over this.',
          }),
        ),
        max_wal_senders: Type.Optional(
          Type.Integer({
            minimum: 20,
            maximum: 256,
            description:
              'PostgreSQL maximum WAL senders. The default is `20`. Changing this parameter causes a service restart.',
          }),
        ),
        wal_sender_timeout: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 10800000,
            description:
              'Terminate replication connections that are inactive for longer than this amount of time, in milliseconds.',
          }),
        ),
        wal_writer_delay: Type.Optional(
          Type.Integer({
            minimum: 10,
            maximum: 200,
            description:
              'WAL flush interval in milliseconds. The default is `200`. Setting this parameter to a lower value may negatively impact performance.',
            examples: [50],
          }),
        ),
      }),
    ),
    default_toast_compression: Type.Optional(
      Type.Union([Type.Literal('lz4'), Type.Literal('pglz')], {
        description:
          'Specifies the default TOAST compression method for values of compressible columns. The default is `lz4`. Only available for PostgreSQL 14+.',
        examples: ['lz4'],
      }),
    ),
    deadlock_timeout: Type.Optional(
      Type.Integer({
        minimum: 500,
        maximum: 1800000,
        description:
          'This is the amount of time, in milliseconds, to wait on a lock before checking to see if there is a deadlock condition. The default is `1000` (upstream default).',
        examples: [1000],
      }),
    ),
    idle_in_transaction_session_timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 604800000,
        description: 'Time out sessions with open transactions after this number of milliseconds',
      }),
    ),
    max_pred_locks_per_transaction: Type.Optional(
      Type.Integer({
        minimum: 64,
        maximum: 5120,
        description:
          'PostgreSQL maximum predicate locks per transaction. The default is `64` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    max_replication_slots: Type.Optional(
      Type.Integer({
        minimum: 8,
        maximum: 256,
        description:
          'PostgreSQL maximum replication slots. The default is `20`. Changing this parameter causes a service restart.',
      }),
    ),
    max_sync_workers_per_subscription: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 8,
        description:
          'Maximum number of synchronization workers per subscription. The default is `2`.',
      }),
    ),
    autovacuum: Type.Optional(
      Type.Object({
        log_autovacuum_min_duration: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 2147483647,
            description:
              'Causes each action executed by autovacuum to be logged if it ran for at least the specified number of milliseconds. Setting this to zero logs all autovacuum actions. Minus-one disables logging autovacuum actions. The default is `1000`.',
          }),
        ),
        autovacuum_vacuum_cost_limit: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 10000,
            description:
              'Specifies the cost limit value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_limit value will be used. The default is `-1` (upstream default).',
          }),
        ),
        autovacuum_max_workers: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 20,
            description:
              'Specifies the maximum number of autovacuum processes (other than the autovacuum launcher) that may be running at any one time. The default is `3`. Changing this parameter causes a service restart.',
          }),
        ),
        autovacuum_vacuum_threshold: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description:
              'Specifies the minimum number of updated or deleted tuples needed to trigger a VACUUM in any one table. The default is `50`.',
          }),
        ),
        autovacuum_naptime: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 86400,
            description:
              'Specifies the minimum delay between autovacuum runs on any given database. The delay is measured in seconds. The default is `60`.',
          }),
        ),
        autovacuum_vacuum_scale_factor: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              'Specifies a fraction of the table size to add to autovacuum_vacuum_threshold when deciding whether to trigger a VACUUM (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
          }),
        ),
        autovacuum_vacuum_cost_delay: Type.Optional(
          Type.Integer({
            minimum: -1,
            maximum: 100,
            description:
              'Specifies the cost delay value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_delay value will be used. The default is `2` (upstream default).',
          }),
        ),
        autovacuum_analyze_scale_factor: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              'Specifies a fraction of the table size to add to autovacuum_analyze_threshold when deciding whether to trigger an ANALYZE (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
          }),
        ),
        autovacuum_analyze_threshold: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2147483647,
            description:
              'Specifies the minimum number of inserted, updated or deleted tuples needed to trigger an ANALYZE in any one table. The default is `50`.',
          }),
        ),
        autovacuum_freeze_max_age: Type.Optional(
          Type.Integer({
            minimum: 200000000,
            maximum: 1500000000,
            description:
              "Specifies the maximum age (in transactions) that a table's pg_class.relfrozenxid field can attain before a VACUUM operation is forced to prevent transaction ID wraparound within the table. The system launches autovacuum processes to prevent wraparound even when autovacuum is otherwise disabled. Changing this parameter causes a service restart.",
            examples: [200000000],
          }),
        ),
      }),
    ),
    max_parallel_workers_per_gather: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 96,
        description:
          'Sets the maximum number of workers that can be started by a single Gather or Gather Merge node. The default is `2` (upstream default).',
      }),
    ),
    io_combine_limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 32,
        description:
          'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units. Version 17 and up only.',
        default: 16,
      }),
    ),
    password_encryption: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('md5'), Type.Literal('scram-sha-256')], {
          description: 'Chooses the algorithm for encrypting passwords.',
          examples: ['scram-sha-256'],
        }),
        Type.Null(),
      ]),
    ),
    io_workers: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 32,
        description:
          'EXPERIMENTAL: Number of IO worker processes, for io_method=worker. Version 18 and up only. Changing this parameter causes a service restart.',
        default: 3,
      }),
    ),
    'pg_partman_bgw.interval': Type.Optional(
      Type.Integer({
        minimum: 3600,
        maximum: 604800,
        description:
          "Sets the time interval in seconds to run pg_partman's scheduled tasks. The default is `3600`.",
        examples: [3600],
      }),
    ),
    log_line_prefix: Type.Optional(
      Type.Union(
        [
          Type.Literal("'pid=%p,user=%u,db=%d,app=%a,client=%h '"),
          Type.Literal("'pid=%p,user=%u,db=%d,app=%a,client=%h,txid=%x,qid=%Q '"),
          Type.Literal("'%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '"),
          Type.Literal("'%m [%p] %q[user=%u,db=%d,app=%a] '"),
        ],
        { description: 'Choose from one of the available log formats.' },
      ),
    ),
    log_temp_files: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 2147483647,
        description:
          'Log statements for each temporary file created larger than this number of kilobytes, -1 disables',
      }),
    ),
    max_locks_per_transaction: Type.Optional(
      Type.Integer({
        minimum: 64,
        maximum: 6400,
        description:
          'PostgreSQL maximum locks per transaction. Changing this parameter causes a service restart.',
      }),
    ),
    track_commit_timestamp: Type.Optional(
      Type.Union([Type.Literal('off'), Type.Literal('on')], {
        description:
          'Record commit time of transactions. Changing this parameter causes a service restart.',
        examples: ['off'],
      }),
    ),
    track_functions: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('pl'), Type.Literal('none')], {
        description: 'Enables tracking of function call counts and time used.',
      }),
    ),
    io_max_combine_limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units, and silently limits the user-settable parameter io_combine_limit. Version 18 and up only. Changing this parameter causes a service restart.',
        default: 16,
      }),
    ),
    io_method: Type.Optional(
      Type.Union([Type.Literal('worker'), Type.Literal('sync'), Type.Literal('io_uring')], {
        description:
          'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
        default: 'worker',
      }),
    ),
    max_stack_depth: Type.Optional(
      Type.Integer({
        minimum: 2097152,
        maximum: 6291456,
        description:
          'Maximum depth of the stack in bytes. The default is `2097152` (upstream default).',
      }),
    ),
    max_parallel_workers: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 96,
        description:
          'Sets the maximum number of workers that the system can support for parallel queries. The default is `8` (upstream default).',
      }),
    ),
    'pg_partman_bgw.role': Type.Optional(
      Type.String({
        pattern: '^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$',
        maxLength: 64,
        description: "Controls which role to use for pg_partman's scheduled background tasks.",
        examples: ['myrolename'],
      }),
    ),
    max_logical_replication_workers: Type.Optional(
      Type.Integer({
        minimum: 4,
        maximum: 256,
        description:
          'PostgreSQL maximum logical replication workers (taken from the pool of max_parallel_workers). The default is `4` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    max_prepared_transactions: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description:
          'PostgreSQL maximum prepared transactions. The default is `0`. Changing this parameter causes a service restart.',
      }),
    ),
    max_worker_processes: Type.Optional(
      Type.Integer({
        minimum: 8,
        maximum: 288,
        description:
          'Sets the maximum number of background processes that the system can support. The default is `8`. Changing this parameter causes a service restart.',
      }),
    ),
    'pg_stat_statements.track': Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('top'), Type.Literal('none')], {
        description:
          'Controls which statements are counted. Specify top to track top-level statements (those issued directly by clients), all to also track nested statements (such as statements invoked within functions), or none to disable statement statistics collection. The default is `top`.',
      }),
    ),
    temp_file_limit: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 2147483647,
        description: 'PostgreSQL temporary file limit in KiB, -1 for unlimited',
        examples: [5000000],
      }),
    ),
    log_error_verbosity: Type.Optional(
      Type.Union([Type.Literal('TERSE'), Type.Literal('DEFAULT'), Type.Literal('VERBOSE')], {
        description:
          'Controls the amount of detail written in the server log for each message that is logged.',
      }),
    ),
    log_min_duration_statement: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 86400000,
        description:
          'Log statements that take more than this number of milliseconds to run, -1 disables',
      }),
    ),
    max_standby_streaming_delay: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 43200000,
        description:
          'Max standby streaming delay in milliseconds. The default is `30000` (upstream default).',
      }),
    ),
    jit: Type.Optional(
      Type.Boolean({
        description: 'Controls system-wide use of Just-in-Time Compilation (JIT).',
        examples: [true],
      }),
    ),
    max_standby_archive_delay: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 43200000,
        description:
          'Max standby archive delay in milliseconds. The default is `30000` (upstream default).',
      }),
    ),
    'bg-writer': Type.Optional(
      Type.Object({
        bgwriter_delay: Type.Optional(
          Type.Integer({
            minimum: 10,
            maximum: 10000,
            description:
              'Specifies the delay between activity rounds for the background writer in milliseconds. The default is `200`.',
            examples: [200],
          }),
        ),
        bgwriter_flush_after: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 2048,
            description:
              'Whenever more than bgwriter_flush_after bytes have been written by the background writer, attempt to force the OS to issue these writes to the underlying storage. Specified in kilobytes. Setting of 0 disables forced writeback. The default is `512`.',
            examples: [512],
          }),
        ),
        bgwriter_lru_maxpages: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 1073741823,
            description:
              'In each round, no more than this many buffers will be written by the background writer. Setting this to zero disables background writing. The default is `100`.',
            examples: [100],
          }),
        ),
        bgwriter_lru_multiplier: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 10,
            description:
              'The average recent need for new buffers is multiplied by bgwriter_lru_multiplier to arrive at an estimate of the number that will be needed during the next round, (up to bgwriter_lru_maxpages). 1.0 represents a “just in time” policy of writing exactly the number of buffers predicted to be needed. Larger values provide some cushion against spikes in demand, while smaller values intentionally leave writes to be done by server processes. The default is `2.0`.',
            examples: [2],
          }),
        ),
      }),
    ),
  },
  { ref: 'json-schema-pg', additionalProperties: false },
)

export type JsonSchemaPg = Static<typeof JsonSchemaPgSchema>

export const DnsDomainSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'DNS domain ID', readOnly: true }),
    ),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'DNS domain creation date', readOnly: true }),
    ),
    'unicode-name': Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'DNS domain unicode name' }),
    ),
  },
  { ref: 'dns-domain', description: 'DNS domain' },
)

export type DnsDomain = Static<typeof DnsDomainSchema>

export const SksKubeconfigRequestSchema = Type.Object(
  {
    ttl: Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description: 'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
      }),
    ),
    user: Type.String({
      description:
        'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
    }),
    groups: Type.Array(Type.String(), {
      description:
        'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
    }),
  },
  { ref: 'sks-kubeconfig-request', description: 'Kubeconfig request for a SKS cluster' },
)

export type SksKubeconfigRequest = Static<typeof SksKubeconfigRequestSchema>

export const JsonSchemaMysqlSchema = Type.Object(
  {
    net_write_timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 3600,
        description:
          'The number of seconds to wait for a block to be written to a connection before aborting the write.',
        examples: [30],
      }),
    ),
    internal_tmp_mem_storage_engine: Type.Optional(
      Type.Union([Type.Literal('TempTable'), Type.Literal('MEMORY')], {
        description: 'The storage engine for in-memory internal temporary tables.',
        examples: ['TempTable'],
      }),
    ),
    sql_mode: Type.Optional(
      Type.String({
        pattern: '^[A-Z_]*(,[A-Z_]+)*$',
        maxLength: 1024,
        description:
          'Global SQL mode. Set to empty to use MySQL server defaults. When creating a new service and not setting this field Aiven default SQL mode (strict, SQL standard compliant) will be assigned.',
        examples: ['ANSI,TRADITIONAL'],
      }),
    ),
    information_schema_stats_expiry: Type.Optional(
      Type.Integer({
        minimum: 900,
        maximum: 31536000,
        description: 'The time, in seconds, before cached statistics expire',
        examples: [86400],
      }),
    ),
    sort_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 32768,
        maximum: 1073741824,
        description:
          'Sort buffer size in bytes for ORDER BY optimization. Default is 262144 (256K)',
        examples: [262144],
      }),
    ),
    innodb_thread_concurrency: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 1000,
        description:
          'Defines the maximum number of threads permitted inside of InnoDB. Default is 0 (infinite concurrency - no limit)',
        examples: [10],
      }),
    ),
    innodb_write_io_threads: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description:
          'The number of I/O threads for write operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
        examples: [10],
      }),
    ),
    innodb_ft_min_token_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 16,
        description:
          'Minimum length of words that are stored in an InnoDB FULLTEXT index. Changing this parameter will lead to a restart of the MySQL service.',
        examples: [3],
      }),
    ),
    innodb_change_buffer_max_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 50,
        description:
          'Maximum size for the InnoDB change buffer, as a percentage of the total size of the buffer pool. Default is 25',
        examples: [30],
      }),
    ),
    innodb_flush_neighbors: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2,
        description:
          'Specifies whether flushing a page from the InnoDB buffer pool also flushes other dirty pages in the same extent (default is 1): 0 - dirty pages in the same extent are not flushed, 1 - flush contiguous dirty pages in the same extent, 2 - flush dirty pages in the same extent',
        examples: [0],
      }),
    ),
    tmp_table_size: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 1073741824,
        description:
          'Limits the size of internal in-memory tables. Also set max_heap_table_size. Default is 16777216 (16M)',
        examples: [16777216],
      }),
    ),
    slow_query_log: Type.Optional(
      Type.Boolean({
        description:
          'Slow query log enables capturing of slow queries. Setting slow_query_log to false also truncates the mysql.slow_log table. Default is off',
        examples: [true],
      }),
    ),
    connect_timeout: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 3600,
        description:
          'The number of seconds that the mysqld server waits for a connect packet before responding with Bad handshake',
        examples: [10],
      }),
    ),
    log_output: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSIGHTS'),
          Type.Literal('INSIGHTS,TABLE'),
          Type.Literal('NONE'),
          Type.Literal('TABLE'),
        ],
        {
          description:
            'The slow log output destination when slow_query_log is ON. To enable MySQL AI Insights, choose INSIGHTS. To use MySQL AI Insights and the mysql.slow_log table at the same time, choose INSIGHTS,TABLE. To only use the mysql.slow_log table, choose TABLE. To silence slow logs, choose NONE.',
          examples: ['INSIGHTS'],
        },
      ),
    ),
    net_read_timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 3600,
        description:
          'The number of seconds to wait for more data from a connection before aborting the read.',
        examples: [30],
      }),
    ),
    innodb_lock_wait_timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 3600,
        description:
          'The length of time in seconds an InnoDB transaction waits for a row lock before giving up. Default is 120.',
        examples: [50],
      }),
    ),
    wait_timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483,
        description:
          'The number of seconds the server waits for activity on a noninteractive connection before closing it.',
        examples: [28800],
      }),
    ),
    innodb_rollback_on_timeout: Type.Optional(
      Type.Boolean({
        description:
          'When enabled a transaction timeout causes InnoDB to abort and roll back the entire transaction. Changing this parameter will lead to a restart of the MySQL service.',
        examples: [true],
      }),
    ),
    group_concat_max_len: Type.Optional(
      Type.Integer({
        minimum: 4,
        maximum: 18446744073709552000,
        description:
          'The maximum permitted result length in bytes for the GROUP_CONCAT() function.',
        examples: [1024],
      }),
    ),
    net_buffer_length: Type.Optional(
      Type.Integer({
        minimum: 1024,
        maximum: 1048576,
        description:
          'Start sizes of connection buffer and result buffer. Default is 16384 (16K). Changing this parameter will lead to a restart of the MySQL service.',
        examples: [16384],
      }),
    ),
    innodb_print_all_deadlocks: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, information about all deadlocks in InnoDB user transactions is recorded in the error log. Disabled by default.',
        examples: [true],
      }),
    ),
    innodb_online_alter_log_max_size: Type.Optional(
      Type.Integer({
        minimum: 65536,
        maximum: 1099511627776,
        description:
          'The upper limit in bytes on the size of the temporary log files used during online DDL operations for InnoDB tables.',
        examples: [134217728],
      }),
    ),
    interactive_timeout: Type.Optional(
      Type.Integer({
        minimum: 30,
        maximum: 604800,
        description:
          'The number of seconds the server waits for activity on an interactive connection before closing it.',
        examples: [3600],
      }),
    ),
    innodb_log_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 4294967295,
        description:
          'The size in bytes of the buffer that InnoDB uses to write to the log files on disk.',
        examples: [16777216],
      }),
    ),
    max_allowed_packet: Type.Optional(
      Type.Integer({
        minimum: 102400,
        maximum: 1073741824,
        description:
          'Size of the largest message in bytes that can be received by the server. Default is 67108864 (64M)',
        examples: [67108864],
      }),
    ),
    max_heap_table_size: Type.Optional(
      Type.Integer({
        minimum: 1048576,
        maximum: 1073741824,
        description:
          'Limits the size of internal in-memory tables. Also set tmp_table_size. Default is 16777216 (16M)',
        examples: [16777216],
      }),
    ),
    innodb_ft_server_stopword_table: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^.+/.+$',
          maxLength: 1024,
          description:
            'This option is used to specify your own InnoDB FULLTEXT index stopword list for all InnoDB tables.',
          examples: ['db_name/table_name'],
        }),
        Type.Null(),
      ]),
    ),
    innodb_read_io_threads: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description:
          'The number of I/O threads for read operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
        examples: [10],
      }),
    ),
    sql_require_primary_key: Type.Optional(
      Type.Boolean({
        description:
          'Require primary key to be defined for new tables or old tables modified with ALTER TABLE and fail if missing. It is recommended to always have primary keys because various functionality may break if any large table is missing them.',
        examples: [true],
      }),
    ),
    default_time_zone: Type.Optional(
      Type.String({
        pattern: '^([-+][\\d:]*|[\\w/]*)$',
        minLength: 2,
        maxLength: 100,
        description:
          "Default server time zone as an offset from UTC (from -12:00 to +12:00), a time zone name, or 'SYSTEM' to use the MySQL server default.",
        examples: ['+03:00'],
      }),
    ),
    long_query_time: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 3600,
        description:
          'The slow_query_logs work as SQL statements that take more than long_query_time seconds to execute. Default is 10s',
        examples: [10],
      }),
    ),
  },
  { ref: 'json-schema-mysql', additionalProperties: false },
)

export type JsonSchemaMysql = Static<typeof JsonSchemaMysqlSchema>

export const DbaasPgDatabaseNameSchema = Type.String({
  ref: 'dbaas-pg-database-name',
  minLength: 1,
  maxLength: 63,
})

export type DbaasPgDatabaseName = Static<typeof DbaasPgDatabaseNameSchema>

export const DbaasPgTargetVersionsSchema = Type.Union(
  [
    Type.Literal('14'),
    Type.Literal('17'),
    Type.Literal('15'),
    Type.Literal('18'),
    Type.Literal('13'),
    Type.Literal('16'),
  ],
  { ref: 'dbaas-pg-target-versions' },
)

export type DbaasPgTargetVersions = Static<typeof DbaasPgTargetVersionsSchema>

export const ZoneNameSchema = Type.Union(
  [
    Type.Literal('ch-dk-2'),
    Type.Literal('de-muc-1'),
    Type.Literal('ch-gva-2'),
    Type.Literal('at-vie-1'),
    Type.Literal('de-fra-1'),
    Type.Literal('bg-sof-1'),
    Type.Literal('at-vie-2'),
    Type.Literal('hr-zag-1'),
  ],
  { ref: 'zone-name' },
)

export type ZoneName = Static<typeof ZoneNameSchema>

export const InstanceTypeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Instance type ID', readOnly: true }),
    ),
    size: Type.Optional(
      Type.Union(
        [
          Type.Literal('large'),
          Type.Literal('huge'),
          Type.Literal('jumbo'),
          Type.Literal('medium'),
          Type.Literal('mega'),
          Type.Literal('small'),
          Type.Literal('extra-large'),
          Type.Literal('titan48c'),
          Type.Literal('titan'),
          Type.Literal('micro'),
          Type.Literal('colossus'),
          Type.Literal('tiny'),
        ],
        { description: 'Instance type size', readOnly: true },
      ),
    ),
    family: Type.Optional(
      Type.Union(
        [
          Type.Literal('gpu3'),
          Type.Literal('gpua30'),
          Type.Literal('gpu3080ti'),
          Type.Literal('gpu2'),
          Type.Literal('gpu'),
          Type.Literal('memory'),
          Type.Literal('gpua5000'),
          Type.Literal('gpub300'),
          Type.Literal('gpurtx6000pro'),
          Type.Literal('storage'),
          Type.Literal('standard'),
          Type.Literal('colossus'),
          Type.Literal('cpu'),
        ],
        { description: 'Instance type family', readOnly: true },
      ),
    ),
    cpus: Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, description: 'CPU count', readOnly: true }),
    ),
    gpus: Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, description: 'GPU count', readOnly: true }),
    ),
    authorized: Type.Optional(
      Type.Boolean({ description: 'Requires authorization or publicly available', readOnly: true }),
    ),
    memory: Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, description: 'Available memory', readOnly: true }),
    ),
    zones: Type.Optional(
      Type.Array(ZoneNameSchema, { description: 'Instance Type available zones', readOnly: true }),
    ),
  },
  { ref: 'instance-type', description: 'Compute instance type' },
)

export type InstanceType = Static<typeof InstanceTypeSchema>

export const JsonSchemaPgbouncerSchema = Type.Object(
  {
    min_pool_size: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 10000, examples: [0], default: 0 }),
    ),
    ignore_startup_parameters: Type.Optional(
      Type.Array(Type.Union([Type.Literal('extra_float_digits'), Type.Literal('search_path')]), {
        maxItems: 32,
        examples: [['extra_float_digits', 'search_path']],
      }),
    ),
    server_lifetime: Type.Optional(
      Type.Integer({ minimum: 60, maximum: 86400, examples: [3600], default: 3600 }),
    ),
    autodb_pool_mode: Type.Optional(
      Type.Union(
        [Type.Literal('transaction'), Type.Literal('session'), Type.Literal('statement')],
        { examples: ['session'], default: 'transaction' },
      ),
    ),
    server_idle_timeout: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 86400, examples: [600], default: 600 }),
    ),
    autodb_max_db_connections: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, examples: [0] }),
    ),
    max_prepared_statements: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 3000, examples: [100], default: 100 }),
    ),
    server_reset_query_always: Type.Optional(Type.Boolean({ examples: [false], default: false })),
    autodb_pool_size: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 10000, examples: [0], default: 0 }),
    ),
    autodb_idle_timeout: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 86400, examples: [3600], default: 3600 }),
    ),
  },
  { ref: 'json-schema-pgbouncer', description: 'System-wide settings for pgbouncer.' },
)

export type JsonSchemaPgbouncer = Static<typeof JsonSchemaPgbouncerSchema>

export const IamServicePolicyRuleSchema = Type.Object(
  {
    action: Type.Optional(Type.Union([Type.Literal('allow'), Type.Literal('deny')])),
    expression: Type.Optional(Type.String()),
    resources: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'iam-service-policy-rule' },
)

export type IamServicePolicyRule = Static<typeof IamServicePolicyRuleSchema>

export const IamAssumeRolePolicySchema = Type.Object(
  {
    rules: Type.Optional(
      Type.Array(IamServicePolicyRuleSchema, { description: 'IAM Assume Role Policy rules' }),
    ),
  },
  { ref: 'iam-assume-role-policy', description: 'Assume Role Policy' },
)

export type IamAssumeRolePolicy = Static<typeof IamAssumeRolePolicySchema>

export const IamServicePolicySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('rules'), Type.Literal('allow'), Type.Literal('deny')]),
    ),
    rules: Type.Optional(Type.Array(IamServicePolicyRuleSchema)),
  },
  { ref: 'iam-service-policy' },
)

export type IamServicePolicy = Static<typeof IamServicePolicySchema>

export const IamPolicySchema = Type.Object(
  {
    'default-service-strategy': Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
      description: 'IAM default service strategy',
    }),
    services: Type.Record(Type.String(), IamServicePolicySchema, { description: 'IAM services' }),
  },
  { ref: 'iam-policy', description: 'Policy' },
)

export type IamPolicy = Static<typeof IamPolicySchema>

export const IamRoleSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'IAM Role description' }),
    ),
    labels: Type.Optional(LabelsSchema),
    permissions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('bypass-governance-retention'),
          Type.Literal('reset-iam-organization-policy'),
        ]),
        { uniqueItems: true, description: 'IAM Role permissions' },
      ),
    ),
    'assume-role-policy': Type.Optional(IamAssumeRolePolicySchema),
    editable: Type.Optional(Type.Boolean({ description: 'IAM Role mutability' })),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'IAM Role name' }),
    ),
    'max-session-ttl': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description: 'Maximum TTL requester is allowed to ask for when assuming a role',
      }),
    ),
    policy: Type.Optional(IamPolicySchema),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'IAM Role ID', readOnly: true })),
  },
  { ref: 'iam-role', description: 'IAM Role' },
)

export type IamRole = Static<typeof IamRoleSchema>

export const UserSchema = Type.Object(
  {
    sso: Type.Optional(Type.Boolean({ description: 'SSO enabled' })),
    'two-factor-authentication': Type.Optional(
      Type.Boolean({ description: 'Two Factor Authentication enabled' }),
    ),
    email: Type.String({ description: 'User Email', readOnly: true }),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'User ID', readOnly: true })),
    role: IamRoleSchema,
    pending: Type.Optional(
      Type.Boolean({
        description: 'True if the user has not yet created an Exoscale account',
        readOnly: true,
      }),
    ),
  },
  { ref: 'user', description: 'User' },
)

export type User = Static<typeof UserSchema>

export const DbaasMysqlDatabaseNameSchema = Type.String({
  ref: 'dbaas-mysql-database-name',
  minLength: 1,
  maxLength: 64,
})

export type DbaasMysqlDatabaseName = Static<typeof DbaasMysqlDatabaseNameSchema>

export const DbaasServiceMysqlSchema = Type.Object(
  {
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          uri: Type.Optional(Type.Array(Type.String())),
          params: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
          standby: Type.Optional(Type.Array(Type.String())),
        },
        { description: 'MySQL connection information properties' },
      ),
    ),
    'backup-schedule': Type.Optional(
      Type.Object(
        {
          'backup-hour': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 23,
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
          'backup-minute': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 59,
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
        },
        { description: 'Backup schedule' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    databases: Type.Optional(
      Type.Array(DbaasMysqlDatabaseNameSchema, { description: 'List of MySQL databases' }),
    ),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Allowed CIDR address blocks for incoming connections',
      }),
    ),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    'mysql-settings': Type.Optional(JsonSchemaMysqlSchema),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    version: Type.Optional(Type.String({ description: 'MySQL version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    users: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          authentication: Type.Optional(Type.String()),
        }),
        { description: 'List of service users' },
      ),
    ),
    'binlog-retention-period': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description:
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
      }),
    ),
  },
  { ref: 'dbaas-service-mysql' },
)

export type DbaasServiceMysql = Static<typeof DbaasServiceMysqlSchema>

export const JsonSchemaKafkaRestSchema = Type.Object(
  {
    producer_compression_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('gzip'),
          Type.Literal('snappy'),
          Type.Literal('lz4'),
          Type.Literal('zstd'),
          Type.Literal('none'),
        ],
        {
          description:
            "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
        },
      ),
    ),
    name_strategy_validation: Type.Optional(
      Type.Boolean({
        description:
          'If true, validate that given schema is registered under expected subject name by the used name strategy when producing messages.',
        default: true,
      }),
    ),
    name_strategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('topic_name'),
          Type.Literal('record_name'),
          Type.Literal('topic_record_name'),
        ],
        {
          description: 'Name strategy to use when selecting subject for storing schemas',
          default: 'topic_name',
        },
      ),
    ),
    consumer_enable_auto_commit: Type.Optional(
      Type.Boolean({
        description:
          "If true the consumer's offset will be periodically committed to Kafka in the background",
        default: true,
      }),
    ),
    producer_acks: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('-1'), Type.Literal('0'), Type.Literal('1')], {
        description:
          "The number of acknowledgments the producer requires the leader to have received before considering a request complete. If set to 'all' or '-1', the leader will wait for the full set of in-sync replicas to acknowledge the record.",
        default: '1',
      }),
    ),
    consumer_request_max_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 671088640,
        description:
          'Maximum number of bytes in unencoded message keys and values by a single request',
        default: 67108864,
      }),
    ),
    producer_max_request_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The maximum size of a request in bytes. Note that Kafka broker can also cap the record batch size.',
        default: 1048576,
      }),
    ),
    simpleconsumer_pool_size_max: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 250,
        description: 'Maximum number of SimpleConsumers that can be instantiated per broker',
        default: 25,
      }),
    ),
    producer_linger_ms: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 5000,
        description: 'Wait for up to the given delay to allow batching records together',
        default: 0,
      }),
    ),
    consumer_request_timeout_ms: Type.Optional(
      Type.Union([Type.Literal(1000), Type.Literal(15000), Type.Literal(30000)], {
        description:
          'The maximum total time to wait for messages for a request if the maximum number of messages has not yet been reached',
        default: 1000,
      }),
    ),
  },
  { ref: 'json-schema-kafka-rest', additionalProperties: false },
)

export type JsonSchemaKafkaRest = Static<typeof JsonSchemaKafkaRestSchema>

export const EnumKafkaAuthMethodSchema = Type.Union(
  [Type.Literal('certificate'), Type.Literal('sasl')],
  { ref: 'enum-kafka-auth-method' },
)

export type EnumKafkaAuthMethod = Static<typeof EnumKafkaAuthMethodSchema>

export const DbaasServiceKafkaSchema = Type.Object(
  {
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'authentication-methods': Type.Optional(
      Type.Object(
        {
          certificate: Type.Optional(
            Type.Boolean({ description: 'Whether certificate/SSL authentication is enabled' }),
          ),
          sasl: Type.Optional(
            Type.Boolean({ description: 'Whether SASL authentication is enabled' }),
          ),
        },
        { description: 'Kafka authentication methods' },
      ),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          nodes: Type.Optional(Type.Array(Type.String())),
          'access-cert': Type.Optional(Type.String()),
          'access-key': Type.Optional(Type.String()),
          'connect-uri': Type.Optional(Type.String()),
          'rest-uri': Type.Optional(Type.String()),
          'registry-uri': Type.Optional(Type.String()),
        },
        { description: 'Kafka connection information properties' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'kafka-rest-enabled': Type.Optional(
      Type.Boolean({ description: 'Whether Kafka REST is enabled' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    'kafka-connect-enabled': Type.Optional(
      Type.Boolean({ description: 'Whether Kafka Connect is enabled' }),
    ),
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'schema-registry-settings': Type.Optional(JsonSchemaSchemaRegistrySchema),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'kafka-rest-settings': Type.Optional(JsonSchemaKafkaRestSchema),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    'kafka-connect-settings': Type.Optional(JsonSchemaKafkaConnectSchema),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          'kafka-authentication-method': Type.Optional(EnumKafkaAuthMethodSchema),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'kafka-settings': Type.Optional(JsonSchemaKafkaSchema),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    'schema-registry-enabled': Type.Optional(
      Type.Boolean({ description: 'Whether Schema-Registry is enabled' }),
    ),
    version: Type.Optional(Type.String({ description: 'Kafka version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    users: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          'access-cert': Type.Optional(Type.String()),
          'access-cert-expiry': Type.Optional(Type.String({ format: 'date-time' })),
          'access-key': Type.Optional(Type.String()),
        }),
        { description: 'List of service users' },
      ),
    ),
  },
  { ref: 'dbaas-service-kafka' },
)

export type DbaasServiceKafka = Static<typeof DbaasServiceKafkaSchema>

export const RouteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Route ID' })),
    kind: Type.Optional(
      Type.Union([Type.Literal('Subnet'), Type.Literal('Vpc')], { description: 'Route kind' }),
    ),
    description: Type.Optional(Type.String({ maxLength: 4096, description: 'Route description' })),
    destination: Type.Optional(Type.String({ description: 'Route destination CIDR' })),
    target: Type.Optional(Type.String({ description: 'Route target' })),
  },
  { ref: 'route', description: 'Route' },
)

export type Route = Static<typeof RouteSchema>

export const JsonSchemaValkeySchema = Type.Object(
  {
    ssl: Type.Optional(Type.Boolean({ default: true })),
    lfu_log_factor: Type.Optional(Type.Integer({ minimum: 0, maximum: 100, default: 10 })),
    frequent_snapshots: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, Valkey will create frequent local RDB snapshots. When disabled, Valkey will only take RDB snapshots when a backup is created, based on the backup schedule. This setting is ignored when `valkey_persistence` is set to `off`.',
        default: true,
      }),
    ),
    maxmemory_policy: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('noeviction'),
            Type.Literal('allkeys-lru'),
            Type.Literal('volatile-lru'),
            Type.Literal('allkeys-random'),
            Type.Literal('volatile-random'),
            Type.Literal('volatile-ttl'),
            Type.Literal('volatile-lfu'),
            Type.Literal('allkeys-lfu'),
          ],
          { default: 'noeviction' },
        ),
        Type.Null(),
      ]),
    ),
    io_threads: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 32,
        description:
          'Set Valkey IO thread count. Changing this will cause a restart of the Valkey service.',
        examples: [1],
      }),
    ),
    lfu_decay_time: Type.Optional(Type.Integer({ minimum: 1, maximum: 120, default: 1 })),
    pubsub_client_output_buffer_limit: Type.Optional(
      Type.Integer({
        minimum: 32,
        maximum: 512,
        description:
          'Set output buffer limit for pub / sub clients in MB. The value is the hard limit, the soft limit is 1/4 of the hard limit. When setting the limit, be mindful of the available memory in the selected service plan.',
        examples: [64],
      }),
    ),
    active_expire_effort: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description:
          'Valkey reclaims expired keys both when accessed and in the background. The background process scans for expired keys to free memory. Increasing the active-expire-effort setting (default 1, max 10) uses more CPU to reclaim expired keys faster, reducing memory usage but potentially increasing latency.',
        default: 1,
      }),
    ),
    notify_keyspace_events: Type.Optional(
      Type.String({ pattern: '^[KEg\\$lshzxentdmA]*$', maxLength: 32, default: '' }),
    ),
    persistence: Type.Optional(
      Type.Union([Type.Literal('off'), Type.Literal('rdb')], {
        description:
          "When persistence is 'rdb', Valkey does RDB dumps each 10 minutes if any key is changed. Also RDB dumps are done according to backup schedule for backup purposes. When persistence is 'off', no RDB dumps and backups are done, so data can be lost at any moment if service is restarted for any reason, or if service is powered off. Also service can't be forked.",
      }),
    ),
    timeout: Type.Optional(Type.Integer({ minimum: 0, maximum: 31536000, default: 300 })),
    acl_channels_default: Type.Optional(
      Type.Union([Type.Literal('allchannels'), Type.Literal('resetchannels')], {
        description:
          "Determines default pub/sub channels' ACL for new users if ACL is not supplied. When this option is not defined, all_channels is assumed to keep backward compatibility. This option doesn't affect Valkey configuration acl-pubsub-default.",
      }),
    ),
    number_of_databases: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'Set number of Valkey databases. Changing this will cause a restart of the Valkey service.',
        examples: [16],
      }),
    ),
  },
  { ref: 'json-schema-valkey' },
)

export type JsonSchemaValkey = Static<typeof JsonSchemaValkeySchema>

export const DbaasEndpointExternalPrometheusOutputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'External integration endpoint name' })),
    type: Type.Optional(EnumExternalEndpointTypesSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'External integration endpoint id' }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          'basic-auth-username': Type.Optional(
            Type.String({
              pattern: '^[a-z0-9\\-@_]{5,32}$',
              minLength: 5,
              maxLength: 32,
              description: 'Prometheus basic authentication username',
            }),
          ),
        },
        { description: 'External integration Prometheus configuration' },
      ),
    ),
  },
  { ref: 'dbaas-endpoint-external-prometheus-output' },
)

export type DbaasEndpointExternalPrometheusOutput = Static<
  typeof DbaasEndpointExternalPrometheusOutputSchema
>

export const DbaasUserPasswordSchema = Type.String({
  ref: 'dbaas-user-password',
  minLength: 8,
  maxLength: 256,
})

export type DbaasUserPassword = Static<typeof DbaasUserPasswordSchema>

export const KeyRotationConfigSchema = Type.Object(
  {
    'manual-count': Type.Integer({
      description:
        "Total running tally of manual key rotation tasks executed by users over this key resource's lifecycle.",
    }),
    automatic: Type.Boolean({
      description:
        'When set to true, dictates that the system automatically rotates material periodically.',
    }),
    'rotation-period': Type.Integer({
      description:
        'The set frequency period (measured in days) for triggers monitoring auto-rotation loops.',
    }),
    'next-at': Type.String({
      format: 'date-time',
      description:
        'Scheduled deadline calculation pinpointing the next automated rotational iteration target date.',
    }),
  },
  { ref: 'key-rotation-config' },
)

export type KeyRotationConfig = Static<typeof KeyRotationConfigSchema>

export const DisableKmsKeyRotationResponseSchema = Type.Object(
  { rotation: KeyRotationConfigSchema },
  { ref: 'disable-kms-key-rotation-response' },
)

export type DisableKmsKeyRotationResponse = Static<typeof DisableKmsKeyRotationResponseSchema>

export const DbaasClickhouseRolePrivilegeSchema = Type.Object(
  {
    name: DbaasUserUsernameSchema,
    database: Type.Optional(Type.String({ description: 'Database' })),
    table: Type.Optional(Type.String({ description: 'Table' })),
    'grant-option': Type.Optional(Type.Boolean()),
    column: Type.Optional(Type.String({ description: 'Column' })),
    'is-partial-revoke': Type.Optional(Type.Boolean()),
  },
  { ref: 'dbaas-clickhouse-role-privilege' },
)

export type DbaasClickhouseRolePrivilege = Static<typeof DbaasClickhouseRolePrivilegeSchema>

export const ReplicaFailureSchema = Type.Object(
  {
    'attempted-watermark': Type.Integer({
      description: 'The target sync sequence watermark that triggered the replication failure.',
    }),
    error: Type.String({
      description:
        'A descriptive message containing error logs or system details regarding the sync failure.',
    }),
    'failed-at': Type.String({
      format: 'date-time',
      description: 'The UTC timestamp showing exactly when the replication sync window failed.',
    }),
  },
  { ref: 'replica-failure' },
)

export type ReplicaFailure = Static<typeof ReplicaFailureSchema>

export const EnvMetadataEntrySchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'Value' })),
    amount: Type.Optional(Type.Number({ description: 'Amount' })),
    unit: Type.Optional(Type.String({ description: 'Unit' })),
  },
  { ref: 'env-metadata-entry' },
)

export type EnvMetadataEntry = Static<typeof EnvMetadataEntrySchema>

export const EnvProductSchema = Type.Object(
  {
    value: Type.Optional(Type.String({ description: 'Value' })),
    metadata: Type.Optional(Type.Array(EnvMetadataEntrySchema, { description: 'Metadata' })),
    impacts: Type.Optional(Type.Array(EnvImpactIndicatorSchema, { description: 'Impacts' })),
  },
  { ref: 'env-product' },
)

export type EnvProduct = Static<typeof EnvProductSchema>

export const QuotaSchema = Type.Object(
  {
    resource: Type.Optional(Type.String({ description: 'Resource Name' })),
    usage: Type.Optional(Type.Integer({ description: 'Resource Usage' })),
    limit: Type.Optional(Type.Integer({ description: 'Resource Limit. -1 for Unlimited' })),
  },
  { ref: 'quota', description: 'Organization Quota' },
)

export type Quota = Static<typeof QuotaSchema>

export const SksAuditInitialBackoffSchema = Type.String({
  ref: 'sks-audit-initial-backoff',
  minLength: 1,
  maxLength: 10,
})

export type SksAuditInitialBackoff = Static<typeof SksAuditInitialBackoffSchema>

export const DbaasPgPoolNameSchema = Type.String({
  ref: 'dbaas-pg-pool-name',
  minLength: 1,
  maxLength: 63,
})

export type DbaasPgPoolName = Static<typeof DbaasPgPoolNameSchema>

export const EnumDatadogSiteSchema = Type.Union(
  [
    Type.Literal('us3.datadoghq.com'),
    Type.Literal('ddog-gov.com'),
    Type.Literal('datadoghq.eu'),
    Type.Literal('us5.datadoghq.com'),
    Type.Literal('ap1.datadoghq.com'),
    Type.Literal('datadoghq.com'),
  ],
  { ref: 'enum-datadog-site' },
)

export type EnumDatadogSite = Static<typeof EnumDatadogSiteSchema>

export const SksNodepoolTaintSchema = Type.Object(
  {
    value: Type.String({ minLength: 1, maxLength: 255, description: 'Nodepool taint value' }),
    effect: Type.Union(
      [Type.Literal('NoExecute'), Type.Literal('NoSchedule'), Type.Literal('PreferNoSchedule')],
      { description: 'Nodepool taint effect' },
    ),
  },
  { ref: 'sks-nodepool-taint', description: 'Nodepool taint' },
)

export type SksNodepoolTaint = Static<typeof SksNodepoolTaintSchema>

export const DeployTargetSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Deploy Target ID' }),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Deploy Target name' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('edge'), Type.Literal('dedicated')], {
        description: 'Deploy Target type',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Deploy Target description' }),
    ),
  },
  { ref: 'deploy-target', description: 'Deploy target' },
)

export type DeployTarget = Static<typeof DeployTargetSchema>

export const RevisionStampSchema = Type.Object(
  {
    at: Type.String({
      format: 'date-time',
      description:
        'The timestamp recording exactly when this specific revision iteration occurred.',
    }),
    seq: Type.Integer({
      minimum: 0,
      description:
        'Monotonically increasing sequencing value utilized for optimistic concurrency control locks.',
    }),
  },
  { ref: 'revision-stamp' },
)

export type RevisionStamp = Static<typeof RevisionStampSchema>

export const TemplateSchema = Type.Object(
  {
    'application-consistent-snapshot-enabled': Type.Optional(
      Type.Boolean({
        description: 'Template with Qemu Guest Agent installed for application consistent snapshot',
      }),
    ),
    maintainer: Type.Optional(Type.String({ description: 'Template maintainer', readOnly: true })),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Template description' }),
    ),
    'ssh-key-enabled': Type.Optional(Type.Boolean({ description: 'Enable SSH key-based login' })),
    family: Type.Optional(Type.String({ description: 'Template family', readOnly: true })),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
    ),
    'default-user': Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Template default user' }),
    ),
    size: Type.Optional(Type.Integer({ exclusiveMinimum: 0, description: 'Template size' })),
    'password-enabled': Type.Optional(Type.Boolean({ description: 'Enable password-based login' })),
    build: Type.Optional(Type.String({ description: 'Template build', readOnly: true })),
    checksum: Type.Optional(Type.String({ description: 'Template MD5 checksum' })),
    'boot-mode': Type.Optional(
      Type.Union([Type.Literal('legacy'), Type.Literal('uefi')], {
        description: 'Boot mode (default: legacy)',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Template ID', readOnly: true })),
    zones: Type.Optional(Type.Array(ZoneNameSchema, { description: 'Zones availability' })),
    url: Type.Optional(Type.String({ description: 'Template source URL' })),
    version: Type.Optional(Type.String({ description: 'Template version', readOnly: true })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Template creation date', readOnly: true }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('private'), Type.Literal('public')], {
        description: 'Template visibility',
        readOnly: true,
      }),
    ),
  },
  { ref: 'template', description: 'Instance template' },
)

export type Template = Static<typeof TemplateSchema>

export const SshKeySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'SSH key name' })),
    fingerprint: Type.Optional(Type.String({ description: 'SSH key fingerprint', readOnly: true })),
  },
  { ref: 'ssh-key', description: 'SSH key' },
)

export type SshKey = Static<typeof SshKeySchema>

export const SnapshotRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Snapshot ID' })) },
  { ref: 'snapshot-ref', description: 'Snapshot reference' },
)

export type SnapshotRef = Static<typeof SnapshotRefSchema>

export const InstanceSchema = Type.Object(
  {
    'application-consistent-snapshot-enabled': Type.Optional(
      Type.Boolean({
        description: 'Indicates if the instance will take application-consistent snapshots',
      }),
    ),
    'anti-affinity-groups': Type.Optional(
      Type.Array(AntiAffinityGroupRefSchema, { description: 'Instance Anti-affinity Groups' }),
    ),
    'public-ip-assignment': Type.Optional(PublicIpAssignmentSchema),
    labels: Type.Optional(LabelsSchema),
    'security-groups': Type.Optional(
      Type.Array(SecurityGroupRefSchema, { description: 'Instance Security Groups' }),
    ),
    'elastic-ips': Type.Optional(
      Type.Array(ElasticIpRefSchema, { description: 'Instance Elastic IPs' }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Instance name' }),
    ),
    'instance-type': Type.Optional(InstanceTypeSchema),
    'private-networks': Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.Optional(Type.String({ format: 'uuid', description: 'Private Network ID' })),
            'mac-address': Type.Optional(
              Type.String({ description: 'Private Network MAC address' }),
            ),
          },
          { description: 'Private Network' },
        ),
        { description: 'Instance Private Networks' },
      ),
    ),
    template: Type.Optional(TemplateSchema),
    state: Type.Optional(InstanceStateSchema),
    'secureboot-enabled': Type.Optional(
      Type.Boolean({ description: 'Indicates if the instance has secure boot enabled' }),
    ),
    'ssh-key': Type.Optional(SshKeySchema),
    'user-data': Type.Optional(
      Type.String({ minLength: 1, description: 'Instance Cloud-init user-data (base64 encoded)' }),
    ),
    'mac-address': Type.Optional(
      Type.String({ description: 'Instance MAC address', readOnly: true }),
    ),
    manager: Type.Optional(ManagerSchema),
    'tpm-enabled': Type.Optional(
      Type.Boolean({ description: 'Indicates if the instance has tpm enabled' }),
    ),
    'deploy-target': Type.Optional(DeployTargetRefSchema),
    'ipv6-address': Type.Optional(
      Type.String({ description: 'Instance IPv6 address', readOnly: true }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Instance ID', readOnly: true })),
    snapshots: Type.Optional(Type.Array(SnapshotRefSchema, { description: 'Instance Snapshots' })),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 10, maximum: 51200, description: 'Instance disk size in GiB' }),
    ),
    'disk-encrypted': Type.Optional(
      Type.Boolean({
        description: 'Indicates if the root volume of the instance is encrypted',
        readOnly: true,
      }),
    ),
    'ssh-keys': Type.Optional(Type.Array(SshKeySchema, { description: 'Instance SSH Keys' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Instance creation date', readOnly: true }),
    ),
    'public-ip': Type.Optional(
      Type.String({ format: 'ipv4', description: 'Instance public IPv4 address', readOnly: true }),
    ),
  },
  { ref: 'instance', description: 'Instance' },
)

export type Instance = Static<typeof InstanceSchema>

export const SnapshotSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Snapshot ID', readOnly: true })),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Snapshot name' }),
    ),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Snapshot creation date', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('snapshotting'),
          Type.Literal('deleted'),
          Type.Literal('exporting'),
          Type.Literal('ready'),
          Type.Literal('deleting'),
          Type.Literal('error'),
          Type.Literal('exported'),
        ],
        { description: 'Snapshot state' },
      ),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 51200,
        description: 'Snapshot size in GiB',
        readOnly: true,
      }),
    ),
    export: Type.Optional(
      Type.Object(
        {
          'presigned-url': Type.Optional(
            Type.String({ description: 'Exported snapshot disk file pre-signed URL' }),
          ),
          md5sum: Type.Optional(
            Type.String({ description: 'Exported snapshot disk file MD5 checksum' }),
          ),
        },
        { description: 'Exported snapshot information' },
      ),
    ),
    instance: Type.Optional(InstanceSchema),
    'application-consistent': Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the snapshot was taken using an application-consistent method',
        readOnly: true,
      }),
    ),
  },
  { ref: 'snapshot', description: 'Snapshot' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const DbaasClickhouseGrantedRoleSchema = Type.Object(
  {
    name: Type.String({ description: 'Granted role name' }),
    uuid: Type.Optional(Type.String()),
    'is-default': Type.Optional(Type.Boolean()),
    'with-admin-option': Type.Optional(Type.Boolean()),
  },
  { ref: 'dbaas-clickhouse-granted-role' },
)

export type DbaasClickhouseGrantedRole = Static<typeof DbaasClickhouseGrantedRoleSchema>

export const DbaasClickhouseRoleSchema = Type.Object(
  {
    name: DbaasUserUsernameSchema,
    uuid: Type.Optional(Type.String()),
    privileges: Type.Optional(Type.Array(DbaasClickhouseRolePrivilegeSchema)),
    'granted-roles': Type.Optional(Type.Array(DbaasClickhouseGrantedRoleSchema)),
  },
  { ref: 'dbaas-clickhouse-role' },
)

export type DbaasClickhouseRole = Static<typeof DbaasClickhouseRoleSchema>

export const DbaasClickhouseRolesSchema = Type.Object(
  { roles: Type.Optional(Type.Array(DbaasClickhouseRoleSchema)) },
  { ref: 'dbaas-clickhouse-roles' },
)

export type DbaasClickhouseRoles = Static<typeof DbaasClickhouseRolesSchema>

export const ListVpcEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'VPC ID' })),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'VPC name' })),
    description: Type.Optional(Type.String({ maxLength: 4096, description: 'VPC description' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'VPC creation date' }),
    ),
    labels: Type.Optional(LabelsSchema),
  },
  { ref: 'list-vpc-entry', description: 'VPC' },
)

export type ListVpcEntry = Static<typeof ListVpcEntrySchema>

export const DbaasEndpointRsyslogSecretsSchema = Type.Object(
  {
    ca: Type.Optional(Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
    cert: Type.Optional(
      Type.String({ maxLength: 16384, description: 'PEM encoded client certificate' }),
    ),
    key: Type.Optional(Type.String({ maxLength: 16384, description: 'PEM encoded client key' })),
  },
  { ref: 'dbaas-endpoint-rsyslog-secrets' },
)

export type DbaasEndpointRsyslogSecrets = Static<typeof DbaasEndpointRsyslogSecretsSchema>

export const DbaasUserKafkaSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'Kafka username' })),
    password: Type.Optional(Type.String({ description: 'Kafka password' })),
    'access-cert': Type.Optional(Type.String({ description: 'Kafka certificate' })),
    'access-cert-expiry': Type.Optional(Type.String({ format: 'date-time' })),
    'access-key': Type.Optional(Type.String({ description: 'Kafka access key' })),
  },
  { ref: 'dbaas-user-kafka-secrets', description: 'Kafka User secrets' },
)

export type DbaasUserKafkaSecrets = Static<typeof DbaasUserKafkaSecretsSchema>

export const DbaasEndpointPrometheusSecretsSchema = Type.Object(
  {
    'basic-auth-password': Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 64,
        description: 'Prometheus basic authentication password',
      }),
    ),
  },
  { ref: 'dbaas-endpoint-prometheus-secrets' },
)

export type DbaasEndpointPrometheusSecrets = Static<typeof DbaasEndpointPrometheusSecretsSchema>

export const IamApiKeySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'IAM API Key name' })),
    key: Type.Optional(Type.String({ description: 'IAM API Key' })),
    'role-id': Type.Optional(Type.String({ format: 'uuid', description: 'IAM API Key Role ID' })),
  },
  { ref: 'iam-api-key', description: 'IAM API Key' },
)

export type IamApiKey = Static<typeof IamApiKeySchema>

export const EventSchema = Type.Object(
  {
    'iam-user': Type.Optional(UserSchema),
    'request-id': Type.Optional(Type.String({ description: 'Operation unique identifier' })),
    'iam-role': Type.Optional(IamRoleSchema),
    zone: Type.Optional(Type.String({ description: 'Operation targeted zone' })),
    'get-params': Type.Optional(
      Type.Object({}, { description: 'Query string parameters (free form map)' }),
    ),
    'body-params': Type.Optional(
      Type.Object({}, { description: 'Body parameters (free form map)' }),
    ),
    status: Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, description: 'Operation HTTP status' }),
    ),
    'source-ip': Type.Optional(Type.String({ description: 'Client IP address' })),
    'iam-api-key': Type.Optional(IamApiKeySchema),
    uri: Type.Optional(Type.String({ description: 'Operation request URI' })),
    'elapsed-ms': Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, description: 'Operation processing time' }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time at which the event happened, millisecond resolution',
      }),
    ),
    'path-params': Type.Optional(
      Type.Object({}, { description: 'URI path parameters (free form map)' }),
    ),
    handler: Type.Optional(Type.String({ description: 'Operation handler name' })),
    message: Type.Optional(Type.String({ description: 'Operation message' })),
  },
  { ref: 'event', description: 'A notable Mutation Event which happened on the infrastructure' },
)

export type Event = Static<typeof EventSchema>

export const ImpactBreakdownSchema = Type.Object(
  {
    impact: Type.Record(Type.String(), ImpactValueWithUnitSchema),
    zones: Type.Record(Type.String(), ZoneImpactSchema),
  },
  { ref: 'impact-breakdown' },
)

export type ImpactBreakdown = Static<typeof ImpactBreakdownSchema>

export const DbaasKafkaSchemaRegistryAclEntrySchema = Type.Object(
  {
    id: Type.Optional(DbaasKafkaAclIdSchema),
    username: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Kafka username or username pattern',
    }),
    resource: Type.String({
      minLength: 1,
      maxLength: 249,
      description: 'Kafka Schema Registry name or pattern',
    }),
    permission: Type.Union(
      [Type.Literal('schema_registry_read'), Type.Literal('schema_registry_write')],
      { description: 'Kafka Schema Registry permission' },
    ),
  },
  { ref: 'dbaas-kafka-schema-registry-acl-entry' },
)

export type DbaasKafkaSchemaRegistryAclEntry = Static<typeof DbaasKafkaSchemaRegistryAclEntrySchema>

export const EnumMysqlAuthenticationPluginSchema = Type.Union(
  [Type.Literal('caching_sha2_password'), Type.Literal('mysql_native_password')],
  { ref: 'enum-mysql-authentication-plugin' },
)

export type EnumMysqlAuthenticationPlugin = Static<typeof EnumMysqlAuthenticationPluginSchema>

export const GenerateDataKeyResponseSchema = Type.Object(
  {
    plaintext: Type.String({
      description:
        'The Base64-encoded raw symmetric data key payload. Expose only securely during active application setups.',
    }),
    ciphertext: Type.String({
      description:
        'The identical symmetric data key, returned safely wrapped/encrypted using the designated root parent KMS key.',
    }),
  },
  { ref: 'generate-data-key-response' },
)

export type GenerateDataKeyResponse = Static<typeof GenerateDataKeyResponseSchema>

export const AccessKeyOperationSchema = Type.Object(
  {
    operation: Type.Optional(Type.String({ description: 'Name of the operation' })),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags associated with the operation' }),
    ),
  },
  { ref: 'access-key-operation', description: 'Access key operation' },
)

export type AccessKeyOperation = Static<typeof AccessKeyOperationSchema>

export const RevealAiApiKeyResponseSchema = Type.Object(
  { value: Type.String({ description: 'Plaintext AI API key value' }) },
  { ref: 'reveal-ai-api-key-response', description: 'Reveal AI API key response' },
)

export type RevealAiApiKeyResponse = Static<typeof RevealAiApiKeyResponseSchema>

export const AccessKeySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'IAM Access Key name' })),
    key: Type.Optional(Type.String({ description: 'IAM Access Key' })),
    secret: Type.Optional(Type.String({ description: 'IAM Access Key Secret', readOnly: true })),
    type: Type.Optional(
      Type.Union([Type.Literal('restricted'), Type.Literal('unrestricted')], {
        description: 'IAM Access Key type',
        readOnly: true,
      }),
    ),
    version: Type.Optional(
      Type.Union([Type.Literal('v2'), Type.Literal('v1')], {
        description: 'IAM Access Key version',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'IAM Access Key tags' })),
    operations: Type.Optional(
      Type.Array(Type.String(), { description: 'IAM Access Key operations' }),
    ),
    resources: Type.Optional(
      Type.Array(AccessKeyResourceSchema, { description: 'IAM Access Key Resources' }),
    ),
  },
  { ref: 'access-key', description: 'IAM Access Key' },
)

export type AccessKey = Static<typeof AccessKeySchema>

export const DbaasClickhouseUserRoleSchema = Type.Object(
  {
    default: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    'with-admin-option': Type.Optional(Type.Boolean()),
  },
  { ref: 'dbaas-clickhouse-user-role' },
)

export type DbaasClickhouseUserRole = Static<typeof DbaasClickhouseUserRoleSchema>

export const ListAiApiKeysResponseSchema = Type.Object(
  { 'ai-api-keys': Type.Array(ListAiApiKeysResponseEntrySchema) },
  {
    ref: 'list-ai-api-keys-response',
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
  },
)

export type ListAiApiKeysResponse = Static<typeof ListAiApiKeysResponseSchema>

export const DbaasClickhouseUserAclConfigSchema = Type.Object(
  {
    username: DbaasUserUsernameSchema,
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    roles: Type.Optional(Type.Array(DbaasClickhouseUserRoleSchema)),
    privileges: Type.Optional(Type.Array(DbaasClickhouseUserPrivilegeSchema)),
  },
  { ref: 'dbaas-clickhouse-user-acl-config' },
)

export type DbaasClickhouseUserAclConfig = Static<typeof DbaasClickhouseUserAclConfigSchema>

export const InstanceTypeEntrySchema = Type.Object(
  {
    family: Type.String({ description: 'GPU family name' }),
    authorized: Type.Boolean({
      description: 'Whether this instance type is authorized based on server availability',
    }),
  },
  { ref: 'instance-type-entry', description: 'Instance type with authorization status' },
)

export type InstanceTypeEntry = Static<typeof InstanceTypeEntrySchema>

export const ListAiInstanceTypesResponseSchema = Type.Object(
  { 'instance-types': Type.Array(InstanceTypeEntrySchema) },
  {
    ref: 'list-ai-instance-types-response',
    description: 'List of available instance types with authorization status',
  },
)

export type ListAiInstanceTypesResponse = Static<typeof ListAiInstanceTypesResponseSchema>

export const DbaasEndpointOpensearchSecretsSchema = Type.Object(
  {
    ca: Type.Optional(Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
  },
  { ref: 'dbaas-endpoint-opensearch-secrets' },
)

export type DbaasEndpointOpensearchSecrets = Static<typeof DbaasEndpointOpensearchSecretsSchema>

export const ErrorResponseSchema = Type.Object(
  {
    type: Type.String({
      description:
        'An absolute or relative URI reference pointing to human-readable documentation concerning the specific problem type encountered.',
    }),
    title: Type.String({
      description:
        'A brief summary defining the class of failure, optimal for quick user interface groupings.',
    }),
    status: Type.Integer({ minimum: 100, maximum: 599 }),
    detail: Type.String({
      description:
        'A highly contextual, readable explanation breaking down explicitly what triggered this error scenario.',
    }),
  },
  { ref: 'error-response', description: 'RFC 9457 Problem Details error response' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const JsonSchemaPglookoutSchema = Type.Object(
  {
    max_failover_replication_time_lag: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 9223372036854776000,
        description:
          'Number of seconds of master unavailability before triggering database failover to standby',
        default: 60,
      }),
    ),
  },
  { ref: 'json-schema-pglookout', description: 'System-wide settings for pglookout.' },
)

export type JsonSchemaPglookout = Static<typeof JsonSchemaPglookoutSchema>

export const DbaasEndpointOpensearchInputUpdateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        ca: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' }),
        ),
        url: Type.Optional(
          Type.String({ minLength: 12, maxLength: 2048, description: 'OpenSearch connection URL' }),
        ),
        'index-prefix': Type.Optional(
          Type.String({
            pattern: '^[a-z0-9][a-z0-9-_.]+$',
            minLength: 1,
            maxLength: 1000,
            description: 'OpenSearch index prefix',
          }),
        ),
        'index-days-max': Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description: 'Maximum number of days of logs to keep',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({
            minimum: 10,
            maximum: 120,
            description: 'OpenSearch request timeout limit',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-opensearch-input-update' },
)

export type DbaasEndpointOpensearchInputUpdate = Static<
  typeof DbaasEndpointOpensearchInputUpdateSchema
>

export const SuccessResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('success'),
          Type.Literal('target-registered'),
          Type.Literal('already-applied'),
        ],
        { default: 'success' },
      ),
    ),
  },
  { ref: 'success-response' },
)

export type SuccessResponse = Static<typeof SuccessResponseSchema>

export const OrgConsumptionQuotaResponseSchema = Type.Object(
  {
    'quota-uom-per-minute': Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'org-consumption-quota-response',
    description: 'Per-org Unit Of Measurement (UOM) consumption quota response',
  },
)

export type OrgConsumptionQuotaResponse = Static<typeof OrgConsumptionQuotaResponseSchema>

export const SksAuditUpdateSchema = Type.Object(
  {
    endpoint: Type.Optional(SksAuditEndpointSchema),
    'bearer-token': Type.Optional(SksAuditBearerTokenSchema),
    'initial-backoff': Type.Optional(SksAuditInitialBackoffSchema),
    enabled: Type.Optional(Type.Boolean({ description: 'Enable or Disable Kubernetes Audit' })),
  },
  { ref: 'sks-audit-update', description: 'Kubernetes Audit parameters' },
)

export type SksAuditUpdate = Static<typeof SksAuditUpdateSchema>

export const UpdateDeploymentRequestSchema = Type.Object(
  {
    'inference-engine-version': Type.Optional(InferenceEngineVersionSchema),
    name: Type.Optional(Type.String({ minLength: 1, description: 'Deployment name' })),
    'inference-engine-parameters': Type.Optional(
      Type.Array(Type.String(), { description: 'Optional extra inference engine server CLI args' }),
    ),
  },
  { ref: 'update-deployment-request', description: 'Update AI deployment' },
)

export type UpdateDeploymentRequest = Static<typeof UpdateDeploymentRequestSchema>

export const DbaasKafkaAclsSchema = Type.Object(
  {
    'topic-acl': Type.Optional(Type.Array(DbaasKafkaTopicAclEntrySchema)),
    'schema-registry-acl': Type.Optional(Type.Array(DbaasKafkaSchemaRegistryAclEntrySchema)),
  },
  { ref: 'dbaas-kafka-acls' },
)

export type DbaasKafkaAcls = Static<typeof DbaasKafkaAclsSchema>

export const RateLimitedSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'The error message' })),
    retry_after: Type.Optional(
      Type.Number({ description: 'The time in seconds to wait before the next request' }),
    ),
  },
  { ref: 'rate-limited', description: 'Rate Limit' },
)

export type RateLimited = Static<typeof RateLimitedSchema>

export const DbaasDatabaseNameSchema = Type.String({
  ref: 'dbaas-database-name',
  minLength: 1,
  maxLength: 40,
})

export type DbaasDatabaseName = Static<typeof DbaasDatabaseNameSchema>

export const EnumPgPoolModeSchema = Type.Union(
  [Type.Literal('transaction'), Type.Literal('statement'), Type.Literal('session')],
  { ref: 'enum-pg-pool-mode' },
)

export type EnumPgPoolMode = Static<typeof EnumPgPoolModeSchema>

export const DbaasPgPoolUsernameSchema = Type.String({
  ref: 'dbaas-pg-pool-username',
  minLength: 1,
  maxLength: 64,
})

export type DbaasPgPoolUsername = Static<typeof DbaasPgPoolUsernameSchema>

export const JsonSchemaTimescaledbSchema = Type.Object(
  {
    max_background_workers: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 4096,
        description:
          'The number of background workers for timescaledb operations. You should configure this setting to the sum of your number of databases and the total number of concurrent background workers you want running at any given point in time. Changing this parameter causes a service restart.',
        examples: [8],
        default: 16,
      }),
    ),
  },
  {
    ref: 'json-schema-timescaledb',
    description: 'System-wide settings for the timescaledb extension',
  },
)

export type JsonSchemaTimescaledb = Static<typeof JsonSchemaTimescaledbSchema>

export const EnumPgSynchronousReplicationSchema = Type.Union(
  [Type.Literal('quorum'), Type.Literal('off')],
  { ref: 'enum-pg-synchronous-replication' },
)

export type EnumPgSynchronousReplication = Static<typeof EnumPgSynchronousReplicationSchema>

export const DbaasServicePgSchema = Type.Object(
  {
    'pgbouncer-settings': Type.Optional(JsonSchemaPgbouncerSchema),
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          uri: Type.Optional(Type.Array(Type.String())),
          params: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
          standby: Type.Optional(Type.Array(Type.String())),
          syncing: Type.Optional(Type.Array(Type.String())),
        },
        { description: 'PG connection information properties' },
      ),
    ),
    'backup-schedule': Type.Optional(
      Type.Object(
        {
          'backup-hour': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 23,
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
          'backup-minute': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 59,
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
          ),
        },
        { description: 'Backup schedule' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    'connection-pools': Type.Optional(
      Type.Array(
        Type.Object({
          'connection-uri': Type.String({ description: 'Connection URI for the DB pool' }),
          database: DbaasDatabaseNameSchema,
          mode: EnumPgPoolModeSchema,
          name: DbaasPgPoolNameSchema,
          size: DbaasPgPoolSizeSchema,
          username: DbaasPgPoolUsernameSchema,
        }),
        { description: 'PostgreSQL PGBouncer connection pools' },
      ),
    ),
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'timescaledb-settings': Type.Optional(JsonSchemaTimescaledbSchema),
    databases: Type.Optional(
      Type.Array(DbaasDatabaseNameSchema, { description: 'List of PostgreSQL databases' }),
    ),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Allowed CIDR address blocks for incoming connections',
      }),
    ),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'pgaudit-settings': Type.Optional(JsonSchemaPgauditSchema),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    'synchronous-replication': Type.Optional(EnumPgSynchronousReplicationSchema),
    'pglookout-settings': Type.Optional(JsonSchemaPglookoutSchema),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    version: Type.Optional(Type.String({ description: 'PostgreSQL version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    'work-mem': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1024,
        description:
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
      }),
    ),
    'shared-buffers-percentage': Type.Optional(
      Type.Integer({
        minimum: 20,
        maximum: 60,
        description:
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
      }),
    ),
    'pg-settings': Type.Optional(JsonSchemaPgSchema),
    'max-connections': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description: 'Maximum number of connections allowed to an instance',
      }),
    ),
    users: Type.Optional(
      Type.Array(
        Type.Object(
          {
            type: Type.String({ description: 'Account type' }),
            username: Type.String({ description: 'Account username' }),
            password: Type.Optional(
              Type.String({
                description:
                  'Account password. A missing field indicates a user overridden password.',
              }),
            ),
            'allow-replication': Type.Optional(Type.Boolean()),
          },
          { description: 'List of service users' },
        ),
        { description: 'List of service users' },
      ),
    ),
  },
  { ref: 'dbaas-service-pg' },
)

export type DbaasServicePg = Static<typeof DbaasServicePgSchema>

export const EncryptRequestSchema = Type.Object(
  {
    'encryption-context': Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
        }),
        Type.Null(),
      ]),
    ),
    plaintext: Type.String({
      description: 'The Base64-encoded plaintext data you wish to encrypt.',
    }),
  },
  { ref: 'encrypt-request' },
)

export type EncryptRequest = Static<typeof EncryptRequestSchema>

export const EnvImpactReportSchema = Type.Object(
  {
    metadata: Type.Optional(Type.Array(EnvMetadataEntrySchema, { description: 'Metadata' })),
    products: Type.Optional(Type.Array(EnvProductSchema, { description: 'Products' })),
  },
  { ref: 'env-impact-report' },
)

export type EnvImpactReport = Static<typeof EnvImpactReportSchema>

export const SksOidcSchema = Type.Object(
  {
    'client-id': Type.String({ minLength: 1, maxLength: 255, description: 'OpenID client ID' }),
    'issuer-url': Type.String({ minLength: 1, maxLength: 255, description: 'OpenID provider URL' }),
    'username-claim': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'JWT claim to use as the user name',
      }),
    ),
    'username-prefix': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'Prefix prepended to username claims',
      }),
    ),
    'groups-claim': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: "JWT claim to use as the user's group",
      }),
    ),
    'groups-prefix': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'Prefix prepended to group claims',
      }),
    ),
    'required-claim': Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A key value map that describes a required claim in the ID Token',
      }),
    ),
  },
  { ref: 'sks-oidc', description: 'SKS Cluster OpenID config map' },
)

export type SksOidc = Static<typeof SksOidcSchema>

export const DbaasTaskSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    'create-time': Type.Optional(Type.String({ format: 'date-time' })),
    result: Type.Optional(Type.String()),
    'result-codes': Type.Optional(
      Type.Array(
        Type.Object({ code: Type.Optional(Type.String()), dbname: Type.Optional(Type.String()) }),
      ),
    ),
    success: Type.Optional(Type.Boolean()),
    'task-type': Type.Optional(Type.String()),
  },
  { ref: 'dbaas-task' },
)

export type DbaasTask = Static<typeof DbaasTaskSchema>

export const DbaasEndpointRsyslogOptionalFieldsSchema = Type.Object(
  {
    server: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 255,
        description: 'Rsyslog server IP address or hostname',
      }),
    ),
    port: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 65535, description: 'Rsyslog server port' }),
    ),
    tls: Type.Optional(Type.Boolean({ description: 'Require TLS' })),
    format: Type.Optional(EnumRsyslogFormatSchema),
    logline: Type.Optional(
      Type.String({
        pattern: '^[ -~\\t]+$',
        minLength: 1,
        maxLength: 512,
        description: 'Custom syslog message format',
      }),
    ),
    sd: Type.Optional(
      Type.String({ maxLength: 1024, description: 'Structured data block for log message' }),
    ),
    'max-message-size': Type.Optional(
      Type.Integer({ minimum: 2048, maximum: 2147483647, description: 'Rsyslog max message size' }),
    ),
  },
  { ref: 'dbaas-endpoint-rsyslog-optional-fields' },
)

export type DbaasEndpointRsyslogOptionalFields = Static<
  typeof DbaasEndpointRsyslogOptionalFieldsSchema
>

export const OperationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Operation ID', readOnly: true })),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('incorrect'),
          Type.Literal('unknown'),
          Type.Literal('unavailable'),
          Type.Literal('forbidden'),
          Type.Literal('busy'),
          Type.Literal('fault'),
          Type.Literal('partial'),
          Type.Literal('not-found'),
          Type.Literal('interrupted'),
          Type.Literal('unsupported'),
          Type.Literal('conflict'),
        ],
        { description: 'Operation failure reason', readOnly: true },
      ),
    ),
    reference: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String({ format: 'uuid', description: 'Reference ID' })),
          link: Type.Optional(
            Type.String({ description: 'Link to the referenced resource', readOnly: true }),
          ),
          command: Type.Optional(Type.String({ description: 'Command name' })),
        },
        { description: 'Related resource reference', readOnly: true },
      ),
    ),
    message: Type.Optional(Type.String({ description: 'Operation message', readOnly: true })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('failure'),
          Type.Literal('pending'),
          Type.Literal('success'),
          Type.Literal('timeout'),
        ],
        { description: 'Operation status', readOnly: true },
      ),
    ),
  },
  { ref: 'operation', description: 'Operation' },
)

export type Operation = Static<typeof OperationSchema>

export const IamApiKeyCreatedSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'IAM API Key name' })),
    key: Type.Optional(Type.String({ description: 'IAM API Key' })),
    secret: Type.Optional(Type.String({ description: 'IAM API Key Secret', readOnly: true })),
    'role-id': Type.Optional(Type.String({ format: 'uuid', description: 'IAM API Key Role ID' })),
  },
  { ref: 'iam-api-key-created', description: 'IAM API Key' },
)

export type IamApiKeyCreated = Static<typeof IamApiKeyCreatedSchema>

export const GetDeploymentResponseSchema = Type.Object(
  {
    'gpu-count': Type.Optional(Type.Integer({ minimum: 1, description: 'Number of GPUs' })),
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Update time', readOnly: true }),
    ),
    'deployment-url': Type.String({ description: 'Deployment inference endpoint URL' }),
    'service-level': Type.Optional(Type.String({ minLength: 1, description: 'Service level' })),
    'inference-engine-version': Type.Optional(InferenceEngineVersionSchema),
    name: Type.String({ minLength: 1, description: 'Deployment name' }),
    state: Type.Union(
      [
        Type.Literal('ready'),
        Type.Literal('creating'),
        Type.Literal('preparing'),
        Type.Literal('error'),
        Type.Literal('deploying'),
        Type.Literal('scaling'),
        Type.Literal('updating'),
      ],
      { description: 'Deployment state' },
    ),
    'gpu-type': Type.Optional(Type.String({ minLength: 1, description: 'GPU type family' })),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Deployment ID', readOnly: true }),
    ),
    replicas: Type.Optional(Type.Integer({ minimum: 0, description: 'Number of replicas (>=0)' })),
    'state-details': Type.Optional(Type.String({ description: 'Deployment state details' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation time', readOnly: true }),
    ),
    visibility: Type.Union([Type.Literal('public'), Type.Literal('private')], {
      description:
        "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
    }),
    'inference-engine-parameters': Type.Optional(
      Type.Array(Type.String(), { description: 'Optional extra inference engine server CLI args' }),
    ),
    model: ModelRefSchema,
  },
  { ref: 'get-deployment-response', description: 'AI deployment' },
)

export type GetDeploymentResponse = Static<typeof GetDeploymentResponseSchema>

export const ListRouteEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Route ID' })),
    kind: Type.Optional(
      Type.Union([Type.Literal('Subnet'), Type.Literal('Vpc')], { description: 'Route kind' }),
    ),
    description: Type.Optional(Type.String({ maxLength: 4096, description: 'Route description' })),
    destination: Type.Optional(Type.String({ description: 'Route destination CIDR' })),
    target: Type.Optional(Type.String({ description: 'Route target' })),
  },
  { ref: 'list-route-entry', description: 'Route' },
)

export type ListRouteEntry = Static<typeof ListRouteEntrySchema>

export const LiveBalanceSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Number({ description: 'Organization live balance', readOnly: true }),
    ),
    currency: Type.Optional(Type.String({ description: 'Organization currency', readOnly: true })),
  },
  { ref: 'live-balance', description: 'Live balance' },
)

export type LiveBalance = Static<typeof LiveBalanceSchema>

export const ReplicaStateSchema = Type.Object(
  {
    zone: Type.String({
      description: 'The destination target zone tracking this specific replica instance.',
    }),
    'last-applied-watermark': Type.Integer({
      description:
        'The latest logical sequence number or state watermark successfully synced to this regional replica.',
    }),
    'last-failure': Type.Optional(ReplicaFailureSchema),
  },
  { ref: 'replica-state' },
)

export type ReplicaState = Static<typeof ReplicaStateSchema>

export const ReverseDnsRecordSchema = Type.Object(
  { 'domain-name': Type.Optional(DomainNameSchema) },
  { ref: 'reverse-dns-record' },
)

export type ReverseDnsRecord = Static<typeof ReverseDnsRecordSchema>

export const EnumMigrationStatusSchema = Type.Union(
  [Type.Literal('running'), Type.Literal('syncing'), Type.Literal('failed'), Type.Literal('done')],
  { ref: 'enum-migration-status' },
)

export type EnumMigrationStatus = Static<typeof EnumMigrationStatusSchema>

export const DbaasMigrationStatusSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error message in case that migration has failed' }),
    ),
    method: Type.Optional(
      Type.String({ description: 'Migration method. Empty in case of multiple methods or error' }),
    ),
    status: Type.Optional(Type.String({ description: 'Migration status' })),
    details: Type.Optional(
      Type.Array(
        Type.Object({
          dbname: Type.Optional(Type.String({ description: 'Migrated db name' })),
          error: Type.Optional(
            Type.String({ description: 'Error message in case that migration has failed' }),
          ),
          method: Type.Optional(Type.String({ description: 'Migration method' })),
          status: Type.Optional(EnumMigrationStatusSchema),
        }),
        { description: 'Migration status per database' },
      ),
    ),
  },
  { ref: 'dbaas-migration-status' },
)

export type DbaasMigrationStatus = Static<typeof DbaasMigrationStatusSchema>

export const ReEncryptResponseSchema = Type.Object(
  {
    ciphertext: Type.String({
      description:
        'The new Base64-encoded ciphertext block safely wrapped by the chosen destination key parameters.',
    }),
  },
  { ref: 're-encrypt-response' },
)

export type ReEncryptResponse = Static<typeof ReEncryptResponseSchema>

export const DecryptRequestSchema = Type.Object(
  {
    'encryption-context': Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
        }),
        Type.Null(),
      ]),
    ),
    ciphertext: Type.String({
      description: 'The Base64-encoded ciphertext payload to be decrypted.',
    }),
  },
  { ref: 'decrypt-request' },
)

export type DecryptRequest = Static<typeof DecryptRequestSchema>

export const UpdateAiApiKeyRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: "^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$",
        minLength: 1,
        maxLength: 50,
        description: 'Human-readable name for the AI API key',
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    ),
  },
  {
    ref: 'update-ai-api-key-request',
    minProperties: 1,
    description: 'Request to update an AI API key (at least one property required)',
  },
)

export type UpdateAiApiKeyRequest = Static<typeof UpdateAiApiKeyRequestSchema>

export const DbaasServiceThanosSchema = Type.Object(
  {
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          'query-frontend-uri': Type.Optional(Type.String()),
          'query-uri': Type.Optional(Type.String()),
          'receiver-remote-write-uri': Type.Optional(Type.String()),
          'ruler-uri': Type.Optional(Type.String()),
        },
        { description: 'Thanos connection information properties' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Allowed CIDR address blocks for incoming connections',
      }),
    ),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          ssl: Type.Optional(
            Type.Boolean({
              description:
                'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
            }),
          ),
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    'thanos-settings': Type.Optional(JsonSchemaThanosSchema),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    users: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
        }),
        { description: 'List of service users' },
      ),
    ),
  },
  { ref: 'dbaas-service-thanos' },
)

export type DbaasServiceThanos = Static<typeof DbaasServiceThanosSchema>

export const DbaasEndpointElasticsearchSchema = Type.Object(
  {
    url: Type.String({
      minLength: 12,
      maxLength: 2048,
      description: 'Elasticsearch connection URL',
    }),
    'index-prefix': Type.String({
      pattern: '^[a-z0-9][a-z0-9-_.]+$',
      minLength: 1,
      maxLength: 1000,
      description: 'Elasticsearch index prefix',
    }),
    'index-days-max': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Maximum number of days of logs to keep',
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 120,
        description: 'Elasticsearch request timeout limit',
      }),
    ),
  },
  { ref: 'dbaas-endpoint-elasticsearch' },
)

export type DbaasEndpointElasticsearch = Static<typeof DbaasEndpointElasticsearchSchema>

export const DbaasClickhouseUserRoleInputSchema = Type.Object(
  { uuid: Type.String({ format: 'uuid', description: 'Role UUID' }) },
  { ref: 'dbaas-clickhouse-user-role-input' },
)

export type DbaasClickhouseUserRoleInput = Static<typeof DbaasClickhouseUserRoleInputSchema>

export const DecryptResponseSchema = Type.Object(
  {
    plaintext: Type.String({
      description: 'The recovered Base64-encoded original plaintext payload.',
    }),
  },
  { ref: 'decrypt-response' },
)

export type DecryptResponse = Static<typeof DecryptResponseSchema>

export const ScheduleKmsKeyDeletionRequestSchema = Type.Object(
  {
    'delay-days': Type.Optional(
      Type.Integer({
        minimum: 7,
        maximum: 30,
        description: 'Number of days to wait until deletion is final.',
        default: 30,
      }),
    ),
  },
  { ref: 'schedule-kms-key-deletion-request' },
)

export type ScheduleKmsKeyDeletionRequest = Static<typeof ScheduleKmsKeyDeletionRequestSchema>

export const DbaasDatadogTagSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({ maxLength: 1024, description: 'Optional tag explanation' }),
    ),
    tag: Type.String({ minLength: 1, maxLength: 200, description: 'Tag value' }),
  },
  { ref: 'dbaas-datadog-tag' },
)

export type DbaasDatadogTag = Static<typeof DbaasDatadogTagSchema>

export const DbaasExternalEndpointDatadogOutputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'External integration endpoint name' })),
    type: Type.Optional(EnumExternalEndpointTypesSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'External integration endpoint id' }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          site: Type.Optional(EnumDatadogSiteSchema),
          'datadog-tags': Type.Optional(
            Type.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
          ),
          'disable-consumer-stats': Type.Optional(
            Type.Boolean({
              description:
                'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
            }),
          ),
          'kafka-consumer-check-instances': Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description:
                'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            }),
          ),
          'kafka-consumer-stats-timeout': Type.Optional(
            Type.Integer({
              minimum: 2,
              maximum: 300,
              description:
                'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            }),
          ),
          'max-partition-contexts': Type.Optional(
            Type.Integer({
              minimum: 200,
              maximum: 200000,
              description:
                'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            }),
          ),
        },
        { description: 'External integration DataDog configuration' },
      ),
    ),
  },
  { ref: 'dbaas-external-endpoint-datadog-output' },
)

export type DbaasExternalEndpointDatadogOutput = Static<
  typeof DbaasExternalEndpointDatadogOutputSchema
>

export const EmptySchema = Type.Object({}, { ref: 'empty', description: 'An empty map response' })

export type Empty = Static<typeof EmptySchema>

export const ListModelsResponseEntrySchema = Type.Object(
  {
    'updated-at': Type.String({ format: 'date-time', description: 'Update time', readOnly: true }),
    name: Type.String({ minLength: 1, description: 'Model name' }),
    state: Type.Union(
      [
        Type.Literal('ready'),
        Type.Literal('creating'),
        Type.Literal('downloading'),
        Type.Literal('error'),
        Type.Literal('created'),
      ],
      { description: 'Model state' },
    ),
    id: Type.String({ format: 'uuid', description: 'Model ID', readOnly: true }),
    'model-size': Type.Integer({ minimum: 0, description: 'Model size in bytes' }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'Creation time',
      readOnly: true,
    }),
  },
  { ref: 'list-models-response-entry', description: 'AI model' },
)

export type ListModelsResponseEntry = Static<typeof ListModelsResponseEntrySchema>

export const ListModelsResponseSchema = Type.Object(
  { models: Type.Array(ListModelsResponseEntrySchema) },
  { ref: 'list-models-response', description: 'AI model list' },
)

export type ListModelsResponse = Static<typeof ListModelsResponseSchema>

export const InstancePoolRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Instance Pool ID' })) },
  { ref: 'instance-pool-ref', description: 'Target Instance Pool' },
)

export type InstancePoolRef = Static<typeof InstancePoolRefSchema>

export const SosBucketUsageSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'SOS Bucket name' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'SOS Bucket creation date', readOnly: true }),
    ),
    'zone-name': Type.Optional(ZoneNameSchema),
    size: Type.Optional(
      Type.Integer({ minimum: 0, description: 'SOS Bucket size in B', readOnly: true }),
    ),
  },
  { ref: 'sos-bucket-usage', description: 'SOS Bucket usage' },
)

export type SosBucketUsage = Static<typeof SosBucketUsageSchema>

export const KubeletImageGcSchema = Type.Object(
  {
    'high-threshold': Type.Optional(Type.Integer({ minimum: 0 })),
    'low-threshold': Type.Optional(Type.Integer({ minimum: 0 })),
    'min-age': Type.Optional(Type.String()),
  },
  { ref: 'kubelet-image-gc', description: 'Kubelet image GC options' },
)

export type KubeletImageGc = Static<typeof KubeletImageGcSchema>

export const DbaasEndpointDatadogInputCreateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        'datadog-api-key': Type.String({
          pattern: '^[A-Za-z0-9]{1,256}$',
          minLength: 1,
          maxLength: 256,
          description: 'Datadog API key',
        }),
        site: EnumDatadogSiteSchema,
        'datadog-tags': Type.Optional(
          Type.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
        ),
        'disable-consumer-stats': Type.Optional(
          Type.Boolean({
            description:
              'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-check-instances': Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-stats-timeout': Type.Optional(
          Type.Integer({
            minimum: 2,
            maximum: 300,
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
        ),
        'max-partition-contexts': Type.Optional(
          Type.Integer({
            minimum: 200,
            maximum: 200000,
            description:
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-datadog-input-create' },
)

export type DbaasEndpointDatadogInputCreate = Static<typeof DbaasEndpointDatadogInputCreateSchema>

export const CreateKmsKeyRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        'A human-readable display name uniquely identifying the KMS key within the tenant space.',
    }),
    description: Type.Optional(
      Type.String({
        description:
          "An optional detailed description providing additional context about the key's intended use case.",
      }),
    ),
    usage: Type.Optional(Type.Literal('encrypt-decrypt', { default: 'encrypt-decrypt' })),
    'multi-zone': Type.Optional(
      Type.Boolean({ description: 'True if this is a multi-zone key.', default: false }),
    ),
  },
  { ref: 'create-kms-key-request' },
)

export type CreateKmsKeyRequest = Static<typeof CreateKmsKeyRequestSchema>

export const DbaasUserMysqlSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'MySQL username' })),
    password: Type.Optional(Type.String({ description: 'MySQL password' })),
  },
  { ref: 'dbaas-user-mysql-secrets', description: 'MySQL User secrets' },
)

export type DbaasUserMysqlSecrets = Static<typeof DbaasUserMysqlSecretsSchema>

export const ListDeploymentsResponseEntrySchema = Type.Object(
  {
    'gpu-count': Type.Optional(Type.Integer({ minimum: 1, description: 'Number of GPUs' })),
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Update time', readOnly: true }),
    ),
    'deployment-url': Type.String({ description: 'Deployment inference endpoint URL' }),
    'service-level': Type.Optional(Type.String({ minLength: 1, description: 'Service level' })),
    name: Type.String({ minLength: 1, description: 'Deployment name' }),
    state: Type.Union(
      [
        Type.Literal('ready'),
        Type.Literal('creating'),
        Type.Literal('preparing'),
        Type.Literal('error'),
        Type.Literal('deploying'),
        Type.Literal('scaling'),
        Type.Literal('updating'),
      ],
      { description: 'Deployment state' },
    ),
    'gpu-type': Type.Optional(Type.String({ minLength: 1, description: 'GPU type family' })),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Deployment ID', readOnly: true }),
    ),
    replicas: Type.Optional(Type.Integer({ minimum: 0, description: 'Number of replicas (>=0)' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation time', readOnly: true }),
    ),
    visibility: Type.Union([Type.Literal('public'), Type.Literal('private')], {
      description:
        "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
    }),
    model: ModelRefSchema,
  },
  { ref: 'list-deployments-response-entry', description: 'AI deployment' },
)

export type ListDeploymentsResponseEntry = Static<typeof ListDeploymentsResponseEntrySchema>

export const DbaasEndpointElasticsearchSecretsSchema = Type.Object(
  {
    ca: Type.Optional(Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
  },
  { ref: 'dbaas-endpoint-elasticsearch-secrets' },
)

export type DbaasEndpointElasticsearchSecrets = Static<
  typeof DbaasEndpointElasticsearchSecretsSchema
>

export const NetworkingSchema = Type.Object(
  {
    'cluster-cidr': Type.Optional(
      Type.String({
        description:
          'CIDR Range for Pods in cluster. This must not overlap with any IP ranges assigned to pods. Max of two, comma-separated, dual-stack CIDRs is allowed.\n              If not specified, defaults to 192.168.0.0/16.',
      }),
    ),
    'service-cluster-ip-range': Type.Optional(
      Type.String({
        description:
          'CIDR range for service cluster IPs. This must not overlap with any IP ranges assigned to nodes or pods. Max of two, comma-separated, dual-stack CIDRs is allowed. The IPv6 range must be no larger than a /108 (upstream Kubernetes apiserver limit).\n              If not specified, defaults to 10.96.0.0/12.',
      }),
    ),
    'node-cidr-mask-size-ipv4': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 24',
      }),
    ),
    'node-cidr-mask-size-ipv6': Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 64',
      }),
    ),
  },
  { ref: 'networking', description: 'EXPERIMENTAL: Cluster networking configuration.' },
)

export type Networking = Static<typeof NetworkingSchema>

export const DbaasUserGrafanaSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'Grafana username' })),
    password: Type.Optional(Type.String({ description: 'Grafana password' })),
  },
  { ref: 'dbaas-user-grafana-secrets', description: 'Grafana User secrets' },
)

export type DbaasUserGrafanaSecrets = Static<typeof DbaasUserGrafanaSecretsSchema>

export const SksClusterLabelsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'sks-cluster-labels',
})

export type SksClusterLabels = Static<typeof SksClusterLabelsSchema>

export const SksNodepoolTaintsSchema = Type.Record(Type.String(), SksNodepoolTaintSchema, {
  ref: 'sks-nodepool-taints',
})

export type SksNodepoolTaints = Static<typeof SksNodepoolTaintsSchema>

export const SksNodepoolSchema = Type.Object(
  {
    'anti-affinity-groups': Type.Optional(
      Type.Array(AntiAffinityGroupRefSchema, {
        maxItems: 8,
        uniqueItems: true,
        description: 'Nodepool Anti-affinity Groups',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Nodepool description' }),
    ),
    'public-ip-assignment': Type.Optional(
      Type.Union([Type.Literal('inet4'), Type.Literal('dual')], {
        description:
          'Nodepool public IP assignment of the Instances:\n\n* IPv4 (`inet4`) addressing only;\n* IPv4 and IPv6 (`dual`) addressing.',
      }),
    ),
    labels: Type.Optional(SksNodepoolLabelsSchema),
    taints: Type.Optional(SksNodepoolTaintsSchema),
    'security-groups': Type.Optional(
      Type.Array(SecurityGroupRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Security Groups',
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Nodepool name' }),
    ),
    'instance-type': Type.Optional(InstanceTypeRefSchema),
    'private-networks': Type.Optional(
      Type.Array(PrivateNetworkRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Private Networks',
      }),
    ),
    template: Type.Optional(TemplateRefSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('renewing-token'),
          Type.Literal('creating'),
          Type.Literal('deleting'),
          Type.Literal('running'),
          Type.Literal('degraded'),
          Type.Literal('scaling'),
          Type.Literal('updating'),
          Type.Literal('error'),
        ],
        { description: 'Nodepool state', readOnly: true },
      ),
    ),
    size: Type.Optional(Type.Integer({ minimum: 0, description: 'Number of instances' })),
    'kubelet-image-gc': Type.Optional(KubeletImageGcSchema),
    'instance-pool': Type.Optional(InstancePoolRefSchema),
    'instance-prefix': Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 30,
        description:
          'The instances created by the Nodepool will be prefixed with this value (default: pool)',
      }),
    ),
    'deploy-target': Type.Optional(DeployTargetRefSchema),
    addons: Type.Optional(
      Type.Array(Type.Literal('storage-lvm'), {
        uniqueItems: true,
        description: 'Nodepool addons',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Nodepool ID', readOnly: true })),
    'disk-size': Type.Optional(
      Type.Integer({
        minimum: 20,
        maximum: 51200,
        description: 'Nodepool instances disk size in GiB',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Nodepool version', readOnly: true })),
    'nvidia-mig-profiles': Type.Optional(NvidiaMigProfilesSchema),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Nodepool creation date', readOnly: true }),
    ),
  },
  { ref: 'sks-nodepool', description: 'SKS Nodepool' },
)

export type SksNodepool = Static<typeof SksNodepoolSchema>

export const SksAuditSchema = Type.Object(
  {
    endpoint: Type.Optional(SksAuditEndpointSchema),
    enabled: Type.Optional(Type.Boolean({ description: 'Enabled' })),
    'initial-backoff': Type.Optional(SksAuditInitialBackoffSchema),
  },
  { ref: 'sks-audit', description: 'Kubernetes Audit parameters' },
)

export type SksAudit = Static<typeof SksAuditSchema>

export const SksClusterSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ maxLength: 255, description: 'Cluster description' })),
    labels: Type.Optional(SksClusterLabelsSchema),
    cni: Type.Optional(
      Type.Union([Type.Literal('calico'), Type.Literal('cilium')], { description: 'Cluster CNI' }),
    ),
    'auto-upgrade': Type.Optional(
      Type.Boolean({
        description:
          'Enable auto upgrade of the control plane to the latest patch version available',
      }),
    ),
    oidc: Type.Optional(Type.Union([SksOidcSchema, Type.Null()])),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'Cluster name' })),
    'enable-operators-ca': Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to add operators certificate authority (CA) as part of trusted CAs for the API server.',
      }),
    ),
    'default-security-group-id': Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Cluster default Security Group ID',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('rotating-csi-credentials'),
          Type.Literal('rotating-ccm-credentials'),
          Type.Literal('creating'),
          Type.Literal('upgrading'),
          Type.Literal('deleting'),
          Type.Literal('running'),
          Type.Literal('suspending'),
          Type.Literal('updating'),
          Type.Literal('error'),
          Type.Literal('rotating-karpenter-credentials'),
          Type.Literal('resuming'),
        ],
        { description: 'Cluster state', readOnly: true },
      ),
    ),
    'enable-kube-proxy': Type.Optional(
      Type.Boolean({ description: 'Indicates whether to deploy the Kubernetes network proxy.' }),
    ),
    nodepools: Type.Optional(
      Type.Array(SksNodepoolSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Cluster Nodepools',
        readOnly: true,
      }),
    ),
    level: Type.Optional(
      Type.Union([Type.Literal('starter'), Type.Literal('pro')], { description: 'Cluster level' }),
    ),
    'feature-gates': Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of Kubernetes-only Alpha features to enable for API server component',
      }),
    ),
    addons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('exoscale-cloud-controller'),
          Type.Literal('exoscale-container-storage-interface'),
          Type.Literal('metrics-server'),
          Type.Literal('karpenter'),
        ]),
        { uniqueItems: true, description: 'Cluster addons' },
      ),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Cluster ID', readOnly: true })),
    audit: Type.Optional(SksAuditSchema),
    version: Type.Optional(Type.String({ description: 'Control plane Kubernetes version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Cluster creation date', readOnly: true }),
    ),
    endpoint: Type.Optional(Type.String({ description: 'Cluster endpoint', readOnly: true })),
  },
  { ref: 'sks-cluster', description: 'SKS Cluster' },
)

export type SksCluster = Static<typeof SksClusterSchema>

export const DbaasValkeyUserSchema = Type.Object(
  {
    username: DbaasUserUsernameSchema,
    type: Type.Optional(Type.String()),
    'access-control': Type.Optional(DbaasValkeyUserAccessControlSchema),
  },
  { ref: 'dbaas-valkey-user' },
)

export type DbaasValkeyUser = Static<typeof DbaasValkeyUserSchema>

export const DbaasValkeyUsersSchema = Type.Object(
  { users: Type.Optional(Type.Array(DbaasValkeyUserSchema)) },
  { ref: 'dbaas-valkey-users' },
)

export type DbaasValkeyUsers = Static<typeof DbaasValkeyUsersSchema>

export const BlockStorageVolumeRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'Block storage volume ID' })) },
  { ref: 'block-storage-volume-ref', description: 'Target block storage volume' },
)

export type BlockStorageVolumeRef = Static<typeof BlockStorageVolumeRefSchema>

export const ScaleDeploymentRequestSchema = Type.Object(
  { replicas: Type.Integer({ minimum: 0, description: 'Number of replicas (>=0)' }) },
  { ref: 'scale-deployment-request', description: 'Scale AI deployment' },
)

export type ScaleDeploymentRequest = Static<typeof ScaleDeploymentRequestSchema>

export const DbaasIntegrationTypeSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'The type of the integration.' })),
    'source-description': Type.Optional(
      Type.String({ description: 'The description of the source service types.' }),
    ),
    'source-service-types': Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of the source service types the integration supports.',
      }),
    ),
    'dest-description': Type.Optional(
      Type.String({ description: 'The description of the destination service types.' }),
    ),
    'dest-service-types': Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of the destination service types the integration supports.',
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          properties: Type.Optional(Type.Object({})),
          additionalProperties: Type.Optional(Type.Boolean()),
          type: Type.Optional(Type.String()),
          title: Type.Optional(Type.String()),
        },
        { description: 'A JSON schema of additional settings of the integration.' },
      ),
    ),
  },
  { ref: 'dbaas-integration-type' },
)

export type DbaasIntegrationType = Static<typeof DbaasIntegrationTypeSchema>

export const DbaasEndpointDatadogCommonSchema = Type.Object(
  {
    'datadog-tags': Type.Optional(
      Type.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
    ),
    'disable-consumer-stats': Type.Optional(
      Type.Boolean({
        description:
          'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
      }),
    ),
    'kafka-consumer-check-instances': Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
      }),
    ),
    'kafka-consumer-stats-timeout': Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 300,
        description:
          'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
      }),
    ),
    'max-partition-contexts': Type.Optional(
      Type.Integer({
        minimum: 200,
        maximum: 200000,
        description:
          'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
      }),
    ),
  },
  { ref: 'dbaas-endpoint-datadog-common' },
)

export type DbaasEndpointDatadogCommon = Static<typeof DbaasEndpointDatadogCommonSchema>

export const KeyMaterialSchema = Type.Object(
  {
    version: Type.Integer({
      description:
        'The incremental index tracing internal key rotation cycles for the key material.',
    }),
    'created-at': Type.String({
      format: 'date-time',
      description:
        'The UTC date-time indicating when this particular generation of physical cryptographic material was seeded.',
    }),
    automatic: Type.Boolean({
      description:
        'A boolean flag indicating whether this specific material version was created during an automated system rotation window.',
    }),
  },
  { ref: 'key-material' },
)

export type KeyMaterial = Static<typeof KeyMaterialSchema>

export const ListKmsKeysResponseEntrySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          "An optional detailed description providing additional context about the key's intended use case.",
      }),
    ),
    rotation: KeyRotationConfigSchema,
    revision: RevisionStampSchema,
    'delete-at': Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.String({ description: 'The display name of the KMS key.' }),
    'multi-zone': Type.Boolean({ description: 'True if this is a multi-zone key.' }),
    source: Type.Literal('exoscale-kms'),
    usage: Type.String({
      description: 'The cryptographic operation constraints allowed on this key.',
    }),
    status: Type.Union([
      Type.Literal('enabled'),
      Type.Literal('disabled'),
      Type.Literal('pending-deletion'),
    ]),
    'status-since': Type.String({
      format: 'date-time',
      description: 'The precise time when the key entered its current configuration phase.',
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The globally unique identifier (UUID) tracking this key entity.',
    }),
    replicas: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array tracking target zones currently maintaining copies of this item.',
      }),
    ),
    material: KeyMaterialSchema,
    'origin-zone': Type.String({ description: 'The creation zone of the KMS key.' }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
    }),
  },
  { ref: 'list-kms-keys-response-entry' },
)

export type ListKmsKeysResponseEntry = Static<typeof ListKmsKeysResponseEntrySchema>

export const RotateAiApiKeyResponseSchema = Type.Object(
  { value: Type.String({ description: 'Plaintext AI API key value' }) },
  { ref: 'rotate-ai-api-key-response', description: 'Rotate AI API key response' },
)

export type RotateAiApiKeyResponse = Static<typeof RotateAiApiKeyResponseSchema>

export const EnumIntegrationTypesSchema = Type.Union(
  [Type.Literal('datasource'), Type.Literal('logs'), Type.Literal('metrics')],
  { ref: 'enum-integration-types' },
)

export type EnumIntegrationTypes = Static<typeof EnumIntegrationTypesSchema>

export const DbaasIntegrationSettingsDatadogSchema = Type.Object(
  {
    'datadog-dbm-enabled': Type.Optional(
      Type.Boolean({
        description:
          'Database monitoring: view query metrics, explain plans, and execution details. Correlate queries with host metrics.',
      }),
    ),
    'datadog-pgbouncer-enabled': Type.Optional(
      Type.Boolean({
        description:
          'Integrate PgBouncer with Datadog to track connection pool metrics and monitor application traffic.',
      }),
    ),
  },
  { ref: 'dbaas-integration-settings-datadog' },
)

export type DbaasIntegrationSettingsDatadog = Static<typeof DbaasIntegrationSettingsDatadogSchema>

export const DbaasServiceGrafanaSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'DbaaS service description' })),
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          uri: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
        },
        { description: 'Grafana connection information properties' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'grafana-settings': Type.Optional(JsonSchemaGrafanaSchema),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Allowed CIDR address blocks for incoming connections',
      }),
    ),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    version: Type.Optional(Type.String({ description: 'Grafana version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    users: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
        }),
        { description: 'List of service users' },
      ),
    ),
  },
  { ref: 'dbaas-service-grafana' },
)

export type DbaasServiceGrafana = Static<typeof DbaasServiceGrafanaSchema>

export const EnumOpensearchRulePermissionSchema = Type.Union(
  [
    Type.Literal('admin'),
    Type.Literal('read'),
    Type.Literal('deny'),
    Type.Literal('readwrite'),
    Type.Literal('write'),
  ],
  { ref: 'enum-opensearch-rule-permission' },
)

export type EnumOpensearchRulePermission = Static<typeof EnumOpensearchRulePermissionSchema>

export const SecurityGroupSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Security Group ID', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Security Group name' }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Security Group description' }),
    ),
    'external-sources': Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description: 'Security Group external sources',
      }),
    ),
    rules: Type.Optional(
      Type.Array(SecurityGroupRuleSchema, {
        uniqueItems: true,
        description: 'Security Group rules',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'security-group', description: 'Security Group' },
)

export type SecurityGroup = Static<typeof SecurityGroupSchema>

export const ZoneSchema = Type.Object(
  {
    name: Type.Optional(ZoneNameSchema),
    'api-endpoint': Type.Optional(
      Type.String({ description: 'Zone API endpoint', readOnly: true }),
    ),
    'sos-endpoint': Type.Optional(
      Type.String({ description: 'Zone SOS endpoint', readOnly: true }),
    ),
  },
  { ref: 'zone', description: 'Zone' },
)

export type Zone = Static<typeof ZoneSchema>

export const DbaasMysqlUserPasswordSchema = Type.String({
  ref: 'dbaas-mysql-user-password',
  pattern: '^[a-zA-Z0-9!#%^*_+={}()<>|.,;~?-]+$',
  minLength: 8,
  maxLength: 256,
})

export type DbaasMysqlUserPassword = Static<typeof DbaasMysqlUserPasswordSchema>

export const DbaasOpensearchAclConfigSchema = Type.Object(
  {
    acls: Type.Optional(
      Type.Array(
        Type.Object({
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                index: Type.String({ maxLength: 249, description: 'OpenSearch index pattern' }),
                permission: Type.Optional(EnumOpensearchRulePermissionSchema),
              }),
            ),
          ),
          username: Type.Optional(DbaasUserUsernameSchema),
        }),
        { description: 'List of OpenSearch ACLs' },
      ),
    ),
    'acl-enabled': Type.Optional(
      Type.Boolean({
        description:
          'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
      }),
    ),
    'extended-acl-enabled': Type.Optional(
      Type.Boolean({
        description:
          'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
      }),
    ),
  },
  { ref: 'dbaas-opensearch-acl-config' },
)

export type DbaasOpensearchAclConfig = Static<typeof DbaasOpensearchAclConfigSchema>

export const DbaasEndpointDatadogInputUpdateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        'datadog-api-key': Type.String({
          pattern: '^[A-Za-z0-9]{1,256}$',
          minLength: 1,
          maxLength: 256,
          description: 'Datadog API key',
        }),
        site: Type.Optional(EnumDatadogSiteSchema),
        'datadog-tags': Type.Optional(
          Type.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
        ),
        'disable-consumer-stats': Type.Optional(
          Type.Boolean({
            description:
              'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-check-instances': Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-stats-timeout': Type.Optional(
          Type.Integer({
            minimum: 2,
            maximum: 300,
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
        ),
        'max-partition-contexts': Type.Optional(
          Type.Integer({
            minimum: 200,
            maximum: 200000,
            description:
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-datadog-input-update' },
)

export type DbaasEndpointDatadogInputUpdate = Static<typeof DbaasEndpointDatadogInputUpdateSchema>

export const IngestMeteringRequestSchema = Type.Object(
  {
    'flush-id': Type.String({
      format: 'uuid',
      description: 'UUID identifying this flush; used for idempotent deduplication',
    }),
    usage: Type.Record(Type.String(), ApiKeyUsageEntrySchema, {
      description:
        "Map of api-key-uuid to usage entry. Keys are API key UUIDs. Mirrors the router's in-memory accumulator structure directly.",
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'ISO-8601 UTC timestamp when the flush snapshot was created (truncated to minute boundary for bucketing)',
    }),
    'router-id': Type.String({
      minLength: 1,
      description: 'Router instance identifier that produced this flush',
    }),
  },
  {
    ref: 'ingest-metering-request',
    description:
      "Router flush payload: the router's full in-memory usage map with flush identity fields",
  },
)

export type IngestMeteringRequest = Static<typeof IngestMeteringRequestSchema>

export const CreateAiApiKeyRequestSchema = Type.Object(
  {
    name: Type.String({
      pattern: "^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$",
      minLength: 1,
      maxLength: 50,
      description: 'Human-readable name for the AI API key',
    }),
    scope: Type.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
  },
  { ref: 'create-ai-api-key-request', description: 'Request to create a new AI API key' },
)

export type CreateAiApiKeyRequest = Static<typeof CreateAiApiKeyRequestSchema>

export const IngestMeteringResponseSchema = Type.Object(
  {
    duplicate: Type.Optional(
      Type.Boolean({ description: 'True if flush-id was already processed (idempotent retry)' }),
    ),
    upserted: Type.Integer({
      description:
        'Number of rows affected (inserted or updated) in usage_minutely; 0 if duplicate flush-id',
    }),
  },
  { ref: 'ingest-metering-response', description: 'Result of a metering ingest operation' },
)

export type IngestMeteringResponse = Static<typeof IngestMeteringResponseSchema>

export const DbaasEndpointDatadogSettingsSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object(
        {
          site: Type.Optional(EnumDatadogSiteSchema),
          'datadog-tags': Type.Optional(
            Type.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
          ),
          'disable-consumer-stats': Type.Optional(
            Type.Boolean({
              description:
                'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
            }),
          ),
          'kafka-consumer-check-instances': Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description:
                'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            }),
          ),
          'kafka-consumer-stats-timeout': Type.Optional(
            Type.Integer({
              minimum: 2,
              maximum: 300,
              description:
                'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            }),
          ),
          'max-partition-contexts': Type.Optional(
            Type.Integer({
              minimum: 200,
              maximum: 200000,
              description:
                'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            }),
          ),
        },
        { description: 'External integration DataDog configuration' },
      ),
    ),
  },
  { ref: 'dbaas-endpoint-datadog-settings' },
)

export type DbaasEndpointDatadogSettings = Static<typeof DbaasEndpointDatadogSettingsSchema>

export const JsonSchemaOpensearchSchema = Type.Object(
  {
    thread_pool_search_throttled_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_analyze_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_get_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_get_queue_size: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 2000,
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    indices_memory_max_index_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 3,
        maximum: 2048,
        description:
          "Absolute value. Default is unbound. Doesn't work without indices.memory.index_buffer_size. Maximum amount of heap used for query cache, an absolute indices.memory.index_buffer_size maximum hard limit.",
      }),
    ),
    indices_recovery_max_concurrent_file_chunks: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 5,
        description: 'Number of file chunks sent in parallel for each recovery. Defaults to 2.',
      }),
    ),
    indices_queries_cache_size: Type.Optional(
      Type.Integer({
        minimum: 3,
        maximum: 40,
        description:
          'Percentage value. Default is 10%. Maximum amount of heap used for query cache. This is an expert setting. Too low value will decrease query performance and increase performance for other operations; too high value will cause issues with other OpenSearch functionality.',
      }),
    ),
    search_backpressure: Type.Optional(
      Type.Object(
        {
          mode: Type.Optional(
            Type.Union(
              [Type.Literal('monitor_only'), Type.Literal('enforced'), Type.Literal('disabled')],
              {
                description:
                  'The search backpressure mode. Valid values are monitor_only, enforced, or disabled. Default is monitor_only',
              },
            ),
          ),
          node_duress: Type.Optional(
            Type.Object(
              {
                cpu_threshold: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The CPU usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.9',
                  }),
                ),
                heap_threshold: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The heap usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.7',
                  }),
                ),
                num_successive_breaches: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      'The number of successive limit breaches after which the node is considered to be under duress. Default is 3',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          search_shard_task: Type.Optional(
            Type.Object(
              {
                total_heap_percent_threshold: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search shard tasks before cancellation is applied. Default is 0.5',
                  }),
                ),
                elapsed_time_millis_threshold: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'The elapsed time threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 30000',
                  }),
                ),
                cancellation_rate: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'The maximum number of tasks to cancel per millisecond of elapsed time. Default is 0.003',
                  }),
                ),
                heap_variance: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'The minimum variance required for a single search shard task’s heap usage compared to the rolling average of previously completed tasks before it is considered for cancellation. Default is 2.0',
                  }),
                ),
                heap_moving_average_window_size: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'The number of previously completed search shard tasks to consider when calculating the rolling average of heap usage. Default is 100',
                  }),
                ),
                cancellation_ratio: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The maximum number of tasks to cancel, as a percentage of successful task completions. Default is 0.1',
                  }),
                ),
                heap_percent_threshold: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The heap usage threshold (as a percentage) required for a single search shard task before it is considered for cancellation. Default is 0.5',
                  }),
                ),
                cpu_time_millis_threshold: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'The CPU usage threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 15000',
                  }),
                ),
                cancellation_burst: Type.Optional(
                  Type.Number({
                    minimum: 1,
                    description:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 10.0',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          search_task: Type.Optional(
            Type.Object(
              {
                total_heap_percent_threshold: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search tasks before cancellation is applied. Default is 0.5',
                  }),
                ),
                elapsed_time_millis_threshold: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'The elapsed time threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 45000',
                  }),
                ),
                cancellation_rate: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'The maximum number of search tasks to cancel per millisecond of elapsed time. Default is 0.003',
                  }),
                ),
                heap_variance: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'The heap usage variance required for an individual parent task before it is considered for cancellation. A task is considered for cancellation when taskHeapUsage is greater than or equal to heapUsageMovingAverage * variance. Default is 2.0',
                  }),
                ),
                heap_moving_average_window_size: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'The window size used to calculate the rolling average of the heap usage for the completed parent tasks. Default is 10',
                  }),
                ),
                cancellation_ratio: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The maximum number of search tasks to cancel, as a percentage of successful search task completions. Default is 0.1',
                  }),
                ),
                heap_percent_threshold: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description:
                      'The heap usage threshold (as a percentage) required for an individual parent task before it is considered for cancellation. Default is 0.2',
                  }),
                ),
                cpu_time_millis_threshold: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description:
                      'The CPU usage threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 30000',
                  }),
                ),
                cancellation_burst: Type.Optional(
                  Type.Number({
                    minimum: 1,
                    description:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 5.0',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    shard_indexing_pressure: Type.Optional(
      Type.Object(
        {
          primary_parameter: Type.Optional(
            Type.Object(
              {
                shard: Type.Optional(
                  Type.Object(
                    {
                      min_limit: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description:
                            'Specify the minimum assigned quota for a new shard in any role (coordinator, primary, or replica). Shard indexing backpressure increases or decreases this allocated quota based on the inflow of traffic for the shard. Default is 0.001',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                node: Type.Optional(
                  Type.Object(
                    {
                      soft_limit: Type.Optional(
                        Type.Number({
                          minimum: 0,
                          description:
                            'Define the percentage of the node-level memory threshold that acts as a soft indicator for strain on a node. Default is 0.7',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          operating_factor: Type.Optional(
            Type.Object(
              {
                upper: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Specify the upper occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is above this limit, shard indexing backpressure increases the current allocated memory for that shard. Default is 0.95',
                  }),
                ),
                optimal: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Specify the optimal occupancy of the allocated quota of memory for the shard. If the total memory usage of a shard is at this level, shard indexing backpressure doesn’t change the current allocated memory for that shard. Default is 0.85',
                  }),
                ),
                lower: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description:
                      'Specify the lower occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is below this limit, shard indexing backpressure decreases the current allocated memory for that shard. Default is 0.75',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          enforced: Type.Optional(
            Type.Boolean({
              description:
                'Run shard indexing backpressure in shadow mode or enforced mode. In shadow mode (value set as false), shard indexing backpressure tracks all granular-level metrics, but it doesn’t actually reject any indexing requests. In enforced mode (value set as true), shard indexing backpressure rejects any requests to the cluster that might cause a dip in its performance. Default is false',
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({
              description: 'Enable or disable shard indexing backpressure. Default is false',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    knn_memory_circuit_breaker_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enable or disable KNN memory circuit breaker. Defaults to true.',
        examples: [true],
      }),
    ),
    thread_pool_search_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    indices_memory_min_index_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 3,
        maximum: 2048,
        description:
          "Absolute value. Default is 48mb. Doesn't work without indices.memory.index_buffer_size. Minimum amount of heap used for query cache, an absolute indices.memory.index_buffer_size minimal hard limit.",
      }),
    ),
    indices_recovery_max_bytes_per_sec: Type.Optional(
      Type.Integer({
        minimum: 40,
        maximum: 400,
        description:
          'Limits total inbound and outbound recovery traffic for each node. Applies to both peer recoveries as well as snapshot recoveries (i.e., restores from a snapshot). Defaults to 40mb',
      }),
    ),
    http_max_initial_line_length: Type.Optional(
      Type.Integer({
        minimum: 1024,
        maximum: 65536,
        description: 'The max length of an HTTP URL, in bytes',
        examples: [4096],
      }),
    ),
    enable_security_audit: Type.Optional(Type.Boolean({ examples: [true], default: false })),
    thread_pool_write_queue_size: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 2000,
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    script_max_compilations_rate: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          'Script compilation circuit breaker limits the number of inline script compilations within a period of time. Default is use-context',
        examples: ['75/5m'],
      }),
    ),
    search_max_buckets: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 1000000,
          description:
            'Maximum number of aggregation buckets allowed in a single response. OpenSearch default value is used when this is not defined.',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
    reindex_remote_whitelist: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.String({ maxLength: 261, examples: ['anotherservice.aivencloud.com:12398'] }),
            Type.Null(),
          ]),
          {
            maxItems: 32,
            description:
              'Whitelisted addresses for reindexing. Changing this value will cause all OpenSearch instances to restart.',
          },
        ),
        Type.Null(),
      ]),
    ),
    override_main_response_version: Type.Optional(
      Type.Boolean({
        description:
          'Compatibility mode sets OpenSearch to report its version as 7.10 so clients continue to work. Default is false',
        examples: [true],
      }),
    ),
    http_max_header_size: Type.Optional(
      Type.Integer({
        minimum: 1024,
        maximum: 262144,
        description: 'The max size of allowed headers, in bytes',
        examples: [8192],
      }),
    ),
    'email-sender': Type.Optional(
      Type.Object({
        email_sender_name: Type.String({
          pattern: '^[a-zA-Z0-9-_]+$',
          maxLength: 40,
          description:
            'This should be identical to the Sender name defined in Opensearch dashboards',
          examples: ['alert-sender'],
        }),
        email_sender_password: Type.String({
          pattern: '^[^\\x00-\\x1F]+$',
          maxLength: 1024,
          description: 'Sender password for Opensearch alerts to authenticate with SMTP server',
          examples: ['very-secure-mail-password'],
        }),
        email_sender_username: Type.String({
          pattern: '^[^\\x00-\\x1F]+$',
          maxLength: 320,
          examples: ['jane@example.com'],
        }),
      }),
    ),
    indices_fielddata_cache_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 3,
          maximum: 100,
          description:
            'Relative amount. Maximum amount of heap memory used for field data cache. This is an expert setting; decreasing the value too much will increase overhead of loading field data; too much memory used for field data cache will decrease amount of heap available for other operations.',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    action_destructive_requires_name: Type.Optional(
      Type.Union([Type.Boolean({ examples: [true] }), Type.Null()]),
    ),
    plugins_alerting_filter_by_backend_roles: Type.Optional(
      Type.Boolean({
        description:
          'Enable or disable filtering of alerting by backend roles. Requires Security plugin. Defaults to false',
        examples: [false],
      }),
    ),
    indices_memory_index_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 3,
        maximum: 40,
        description:
          'Percentage value. Default is 10%. Total amount of heap used for indexing buffer, before writing segments to disk. This is an expert setting. Too low value will slow down indexing; too high value will increase indexing performance but causes performance issues for query performance.',
      }),
    ),
    thread_pool_force_merge_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    auth_failure_listeners: Type.Optional(
      Type.Object(
        {
          internal_authentication_backend_limiting: Type.Optional(
            Type.Object(
              {
                allowed_tries: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description: 'The number of login attempts allowed before login is blocked',
                    examples: [10],
                  }),
                ),
                authentication_backend: Type.Optional(
                  Type.Literal('internal', {
                    description: 'The internal backend. Enter `internal`',
                    examples: ['internal'],
                  }),
                ),
                block_expiry_seconds: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'The duration of time that login remains blocked after a failed login',
                    examples: [600],
                  }),
                ),
                max_blocked_clients: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description: 'The maximum number of blocked IP addresses',
                    examples: [100000],
                  }),
                ),
                max_tracked_clients: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'The maximum number of tracked IP addresses that have failed login',
                    examples: [100000],
                  }),
                ),
                time_window_seconds: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'The window of time in which the value for `allowed_tries` is enforced',
                    examples: [3600],
                  }),
                ),
                type: Type.Optional(
                  Type.Literal('username', {
                    description: 'The type of rate limiting',
                    examples: ['username'],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          ip_rate_limiting: Type.Optional(
            Type.Object(
              {
                allowed_tries: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 2147483647,
                    description: 'The number of login attempts allowed before login is blocked',
                    examples: [10],
                  }),
                ),
                block_expiry_seconds: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 36000,
                    description:
                      'The duration of time that login remains blocked after a failed login',
                    examples: [600],
                  }),
                ),
                max_blocked_clients: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description: 'The maximum number of blocked IP addresses',
                    examples: [100000],
                  }),
                ),
                max_tracked_clients: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'The maximum number of tracked IP addresses that have failed login',
                    examples: [100000],
                  }),
                ),
                time_window_seconds: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 36000,
                    description:
                      'The window of time in which the value for `allowed_tries` is enforced',
                    examples: [3600],
                  }),
                ),
                type: Type.Optional(
                  Type.Literal('ip', {
                    description: 'The type of rate limiting',
                    examples: ['ip'],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    'ism-history': Type.Optional(
      Type.Object({
        ism_enabled: Type.Optional(Type.Boolean({ examples: [true], default: true })),
        ism_history_enabled: Type.Optional(Type.Boolean({ examples: [true], default: true })),
        ism_history_max_age: Type.Optional(
          Type.Integer({ minimum: 1, maximum: 2147483647, examples: [24], default: 24 }),
        ),
        ism_history_max_docs: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 9223372036854776000,
            examples: [2500000],
            default: 2500000,
          }),
        ),
        ism_history_rollover_check_period: Type.Optional(
          Type.Integer({ minimum: 1, maximum: 2147483647, examples: [8], default: 8 }),
        ),
        ism_history_rollover_retention_period: Type.Optional(
          Type.Integer({ minimum: 1, maximum: 2147483647, examples: [30], default: 30 }),
        ),
      }),
    ),
    cluster_routing_allocation_node_concurrent_recoveries: Type.Optional(
      Type.Integer({
        minimum: 2,
        maximum: 16,
        description:
          'How many concurrent incoming/outgoing shard recoveries (normally replicas) are allowed to happen on a node. Defaults to 2.',
      }),
    ),
    thread_pool_analyze_queue_size: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 2000,
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    action_auto_create_index_enabled: Type.Optional(
      Type.Boolean({
        description: 'Explicitly allow or block automatic creation of indices. Defaults to true',
        examples: [false],
      }),
    ),
    http_max_content_length: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description:
          'Maximum content length for HTTP requests to the OpenSearch HTTP API, in bytes.',
      }),
    ),
    thread_pool_write_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 128,
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_search_queue_size: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 2000,
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    knn_memory_circuit_breaker_limit: Type.Optional(
      Type.Integer({
        minimum: 3,
        maximum: 100,
        description:
          'Maximum amount of memory that can be used for KNN index. Defaults to 50% of the JVM heap size.',
        examples: [50],
      }),
    ),
    indices_query_bool_max_clause_count: Type.Optional(
      Type.Integer({
        minimum: 64,
        maximum: 4096,
        description:
          'Maximum number of clauses Lucene BooleanQuery can have. The default value (1024) is relatively high, and increasing it may cause performance issues. Investigate other approaches first before increasing this value.',
      }),
    ),
    thread_pool_search_throttled_queue_size: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 2000,
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    cluster_max_shards_per_node: Type.Optional(
      Type.Integer({
        minimum: 100,
        maximum: 10000,
        description: 'Controls the number of shards allowed in the cluster per data node',
        examples: [1000],
      }),
    ),
  },
  { ref: 'json-schema-opensearch', additionalProperties: false },
)

export type JsonSchemaOpensearch = Static<typeof JsonSchemaOpensearchSchema>

export const DbaasServiceOpensearchSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'DbaaS service description' })),
    'max-index-count': Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Maximum number of indexes to keep before deleting the oldest one',
        }),
        Type.Null(),
      ]),
    ),
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          uri: Type.Optional(Type.Array(Type.String())),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          'dashboard-uri': Type.Optional(Type.String()),
        },
        { description: 'Opensearch connection information properties' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    'keep-index-refresh-interval': Type.Optional(
      Type.Boolean({
        description:
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
      }),
    ),
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Allowed CIDR address blocks for incoming connections',
      }),
    ),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    'index-patterns': Type.Optional(
      Type.Array(
        Type.Object({
          'max-index-count': Type.Optional(
            Type.Union([
              Type.Integer({ minimum: 0, description: 'Maximum number of indexes to keep' }),
              Type.Null(),
            ]),
          ),
          'sorting-algorithm': Type.Optional(
            Type.Union([Type.Literal('alphabetical'), Type.Literal('creation_date')], {
              description: 'Deletion sorting algorithm',
            }),
          ),
          pattern: Type.Optional(Type.String({ maxLength: 1024, description: 'fnmatch pattern' })),
        }),
        {
          description:
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
        },
      ),
    ),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'index-template': Type.Optional(
      Type.Object(
        {
          'mapping-nested-objects-limit': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 100000,
              description:
                'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
            }),
          ),
          'number-of-replicas': Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 29,
              description: 'The number of replicas each primary shard has.',
            }),
          ),
          'number-of-shards': Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 1024,
              description: 'The number of primary shards that an index should have.',
            }),
          ),
        },
        { description: 'Template settings for all new indexes' },
      ),
    ),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'opensearch-settings': Type.Optional(JsonSchemaOpensearchSchema),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    version: Type.Optional(Type.String({ description: 'OpenSearch version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    'opensearch-dashboards': Type.Optional(
      Type.Object(
        {
          'opensearch-request-timeout': Type.Optional(
            Type.Integer({
              minimum: 5000,
              maximum: 120000,
              description:
                'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({
              description: 'Enable or disable OpenSearch Dashboards (default: true)',
            }),
          ),
          'max-old-space-size': Type.Optional(
            Type.Integer({
              minimum: 64,
              maximum: 1024,
              description:
                'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
            }),
          ),
        },
        { description: 'OpenSearch Dashboards settings' },
      ),
    ),
    users: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
        }),
        { description: 'List of service users' },
      ),
    ),
  },
  { ref: 'dbaas-service-opensearch' },
)

export type DbaasServiceOpensearch = Static<typeof DbaasServiceOpensearchSchema>

export const GetAiApiKeyResponseSchema = Type.Object(
  {
    'updated-at': Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      readOnly: true,
    }),
    name: Type.String({ description: 'Human-readable name for the AI API key' }),
    scope: Type.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: Type.String({ format: 'uuid', description: 'AI API key ID', readOnly: true }),
    'org-uuid': Type.String({
      format: 'uuid',
      description: 'Organization UUID that owns this key',
      readOnly: true,
    }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      readOnly: true,
    }),
  },
  { ref: 'get-ai-api-key-response', description: 'Get AI API key response' },
)

export type GetAiApiKeyResponse = Static<typeof GetAiApiKeyResponseSchema>

export const EnumMasterLinkStatusSchema = Type.Union([Type.Literal('up'), Type.Literal('down')], {
  ref: 'enum-master-link-status',
})

export type EnumMasterLinkStatus = Static<typeof EnumMasterLinkStatusSchema>

export const SksClusterRefSchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid', description: 'SKS cluster ID' })) },
  { ref: 'sks-cluster-ref', description: 'SKS cluster reference' },
)

export type SksClusterRef = Static<typeof SksClusterRefSchema>

export const ListDeploymentsResponseSchema = Type.Object(
  { deployments: Type.Array(ListDeploymentsResponseEntrySchema) },
  { ref: 'list-deployments-response', description: 'AI deployment list' },
)

export type ListDeploymentsResponse = Static<typeof ListDeploymentsResponseSchema>

export const AntiAffinityGroupSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Anti-affinity Group ID', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Anti-affinity Group name' }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 255, description: 'Anti-affinity Group description' }),
    ),
    instances: Type.Optional(
      Type.Array(InstanceSchema, { description: 'Anti-affinity Group instances', readOnly: true }),
    ),
  },
  { ref: 'anti-affinity-group', description: 'Anti-affinity Group' },
)

export type AntiAffinityGroup = Static<typeof AntiAffinityGroupSchema>

export const BlockStorageSnapshotSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Snapshot ID', readOnly: true })),
    name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'Snapshot name' }),
    ),
    size: Type.Optional(Type.Integer({ minimum: 1, description: 'Snapshot size' })),
    'volume-size': Type.Optional(Type.Integer({ minimum: 0, description: 'Original Volume size' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Snapshot creation date', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('partially-destroyed'),
          Type.Literal('destroying'),
          Type.Literal('creating'),
          Type.Literal('created'),
          Type.Literal('promoting'),
          Type.Literal('error'),
          Type.Literal('destroyed'),
          Type.Literal('allocated'),
        ],
        { description: 'Snapshot state', readOnly: true },
      ),
    ),
    labels: Type.Optional(LabelsSchema),
    'block-storage-volume': Type.Optional(BlockStorageVolumeRefSchema),
  },
  { ref: 'block-storage-snapshot', description: 'Block storage snapshot' },
)

export type BlockStorageSnapshot = Static<typeof BlockStorageSnapshotSchema>

export const DbaasExternalEndpointRsyslogOutputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'External integration endpoint name' })),
    type: Type.Optional(EnumExternalEndpointTypesSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'External integration endpoint id' }),
    ),
    settings: Type.Optional(DbaasEndpointRsyslogOptionalFieldsSchema),
  },
  { ref: 'dbaas-external-endpoint-rsyslog-output' },
)

export type DbaasExternalEndpointRsyslogOutput = Static<
  typeof DbaasExternalEndpointRsyslogOutputSchema
>

export const GetModelResponseSchema = Type.Object(
  {
    'updated-at': Type.String({ format: 'date-time', description: 'Update time', readOnly: true }),
    name: Type.String({ minLength: 1, description: 'Model name' }),
    state: Type.Union(
      [
        Type.Literal('ready'),
        Type.Literal('creating'),
        Type.Literal('downloading'),
        Type.Literal('error'),
        Type.Literal('created'),
      ],
      { description: 'Model state' },
    ),
    id: Type.String({ format: 'uuid', description: 'Model ID', readOnly: true }),
    'model-size': Type.Integer({ minimum: 0, description: 'Model size in bytes' }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'Creation time',
      readOnly: true,
    }),
  },
  { ref: 'get-model-response', description: 'AI model' },
)

export type GetModelResponse = Static<typeof GetModelResponseSchema>

export const DbaasEndpointElasticsearchInputUpdateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        ca: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' }),
        ),
        url: Type.Optional(
          Type.String({
            minLength: 12,
            maxLength: 2048,
            description: 'Elasticsearch connection URL',
          }),
        ),
        'index-prefix': Type.Optional(
          Type.String({
            pattern: '^[a-z0-9][a-z0-9-_.]+$',
            minLength: 1,
            maxLength: 1000,
            description: 'Elasticsearch index prefix',
          }),
        ),
        'index-days-max': Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description: 'Maximum number of days of logs to keep',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({
            minimum: 10,
            maximum: 120,
            description: 'Elasticsearch request timeout limit',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-elasticsearch-input-update' },
)

export type DbaasEndpointElasticsearchInputUpdate = Static<
  typeof DbaasEndpointElasticsearchInputUpdateSchema
>

export const DbaasUserPostgresSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'Postgres username' })),
    password: Type.Optional(Type.String({ description: 'Postgres password' })),
  },
  { ref: 'dbaas-user-postgres-secrets', description: 'Postgres User secrets' },
)

export type DbaasUserPostgresSecrets = Static<typeof DbaasUserPostgresSecretsSchema>

export const DbaasClickhouseAclConfigSchema = Type.Object(
  { users: Type.Optional(Type.Array(DbaasClickhouseUserAclConfigSchema)) },
  { ref: 'dbaas-clickhouse-acl-config' },
)

export type DbaasClickhouseAclConfig = Static<typeof DbaasClickhouseAclConfigSchema>

export const AiApiKeyValueSchema = Type.Object(
  { value: Type.String({ description: 'Plaintext AI API key value' }) },
  { ref: 'ai-api-key-value', description: 'AI API key plaintext value' },
)

export type AiApiKeyValue = Static<typeof AiApiKeyValueSchema>

export const ListKmsKeyRotationsResponseEntrySchema = Type.Object(
  {
    version: Type.Integer({
      description:
        'The absolute increment index referencing this specific historical structural material setup.',
    }),
    'rotated-at': Type.String({
      format: 'date-time',
      description:
        'The UTC timestamp tracking precisely when this historical adjustment pass finished processing.',
    }),
    automatic: Type.Boolean({
      description:
        'Flag stating whether an automation run handled this historic mutation or if manual actor keys initiated it.',
    }),
  },
  { ref: 'list-kms-key-rotations-response-entry' },
)

export type ListKmsKeyRotationsResponseEntry = Static<typeof ListKmsKeyRotationsResponseEntrySchema>

export const ImpactErrorResponseSchema = Type.Object(
  {
    title: Type.String(),
    status: Type.Integer({ minimum: 100, maximum: 599 }),
    detail: Type.String(),
  },
  { ref: 'impact-error-response', description: 'Error response' },
)

export type ImpactErrorResponse = Static<typeof ImpactErrorResponseSchema>

export const DbaasEndpointRsyslogInputCreateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        format: EnumRsyslogFormatSchema,
        key: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded client key' }),
        ),
        logline: Type.Optional(
          Type.String({
            pattern: '^[ -~\\t]+$',
            minLength: 1,
            maxLength: 512,
            description: 'Custom syslog message format',
          }),
        ),
        server: Type.String({
          minLength: 4,
          maxLength: 255,
          description: 'Rsyslog server IP address or hostname',
        }),
        ca: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' }),
        ),
        cert: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded client certificate' }),
        ),
        tls: Type.Boolean({ description: 'Require TLS' }),
        port: Type.Integer({ minimum: 1, maximum: 65535, description: 'Rsyslog server port' }),
        sd: Type.Optional(
          Type.String({ maxLength: 1024, description: 'Structured data block for log message' }),
        ),
        'max-message-size': Type.Optional(
          Type.Integer({
            minimum: 2048,
            maximum: 2147483647,
            description: 'Rsyslog max message size',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-rsyslog-input-create' },
)

export type DbaasEndpointRsyslogInputCreate = Static<typeof DbaasEndpointRsyslogInputCreateSchema>

export const DbaasEndpointOpensearchInputCreateSchema = Type.Object(
  {
    settings: Type.Optional(
      Type.Object({
        ca: Type.Optional(
          Type.String({ maxLength: 16384, description: 'PEM encoded CA certificate' }),
        ),
        url: Type.String({
          minLength: 12,
          maxLength: 2048,
          description: 'OpenSearch connection URL',
        }),
        'index-prefix': Type.String({
          pattern: '^[a-z0-9][a-z0-9-_.]+$',
          minLength: 1,
          maxLength: 1000,
          description: 'OpenSearch index prefix',
        }),
        'index-days-max': Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 10000,
            description: 'Maximum number of days of logs to keep',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({
            minimum: 10,
            maximum: 120,
            description: 'OpenSearch request timeout limit',
          }),
        ),
      }),
    ),
  },
  { ref: 'dbaas-endpoint-opensearch-input-create' },
)

export type DbaasEndpointOpensearchInputCreate = Static<
  typeof DbaasEndpointOpensearchInputCreateSchema
>

export const GetOrganizationUsageResponseSchema = Type.Object(
  { gpu: Type.Integer({ minimum: 0, description: 'Total GPU count', readOnly: true }) },
  { ref: 'get-organization-usage-response', description: 'GPU usage for an organization' },
)

export type GetOrganizationUsageResponse = Static<typeof GetOrganizationUsageResponseSchema>

export const GetKmsKeyResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          "An optional detailed description providing additional context about the key's intended use case.",
      }),
    ),
    rotation: KeyRotationConfigSchema,
    revision: RevisionStampSchema,
    'delete-at': Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.String({ description: 'The display name of the KMS key.' }),
    'multi-zone': Type.Boolean({ description: 'True if this is a multi-zone key.' }),
    source: Type.Literal('exoscale-kms'),
    usage: Type.String({
      description: 'The cryptographic operation constraints allowed on this key.',
    }),
    'replicas-status': Type.Optional(
      Type.Array(ReplicaStateSchema, {
        description: 'Detailed synchronization metrics for each regional replica mirror.',
      }),
    ),
    status: Type.Union([
      Type.Literal('enabled'),
      Type.Literal('disabled'),
      Type.Literal('pending-deletion'),
    ]),
    'status-since': Type.String({
      format: 'date-time',
      description:
        'The timestamp indicating exactly when the current key status was last transitioned.',
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The globally unique identifier (UUID) of the retrieved KMS key.',
    }),
    replicas: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of availability zones where this specific key has active replica mirrors.',
      }),
    ),
    material: KeyMaterialSchema,
    'origin-zone': Type.String({ description: 'The creation zone of the KMS key.' }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
    }),
  },
  { ref: 'get-kms-key-response' },
)

export type GetKmsKeyResponse = Static<typeof GetKmsKeyResponseSchema>

export const CreateKmsKeyResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          "An optional detailed description providing additional context about the key's intended use case.",
      }),
    ),
    revision: RevisionStampSchema,
    name: Type.String({ description: 'The display name assigned to the KMS key.' }),
    'multi-zone': Type.Boolean({ description: 'True if this is a multi-zone key.' }),
    source: Type.Literal('exoscale-kms'),
    usage: Type.String({
      description: 'The cryptographic operation constraints allowed on this key.',
    }),
    status: Type.Union([
      Type.Literal('enabled'),
      Type.Literal('disabled'),
      Type.Literal('pending-deletion'),
    ]),
    'status-since': Type.String({
      format: 'date-time',
      description:
        'The timestamp indicating exactly when the current key status was last transitioned.',
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The globally unique identifier (UUID) assigned to the newly created KMS key.',
    }),
    'origin-zone': Type.String({ description: 'The creation zone of the KMS key.' }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
    }),
  },
  { ref: 'create-kms-key-response' },
)

export type CreateKmsKeyResponse = Static<typeof CreateKmsKeyResponseSchema>

export const DbaasServiceCommonSchema = Type.Object(
  {
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    name: DbaasServiceNameSchema,
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
  },
  { ref: 'dbaas-service-common' },
)

export type DbaasServiceCommon = Static<typeof DbaasServiceCommonSchema>

export const DbaasServiceValkeySchema = Type.Object(
  {
    'updated-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service last update timestamp (ISO 8601)' }),
    ),
    'node-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of service nodes in the active plan' }),
    ),
    'connection-info': Type.Optional(
      Type.Object(
        {
          uri: Type.Optional(Type.Array(Type.String())),
          password: Type.Optional(Type.String()),
          slave: Type.Optional(Type.Array(Type.String())),
        },
        { description: 'Valkey connection information properties' },
      ),
    ),
    'node-cpu-count': Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of CPUs for each node' }),
    ),
    'prometheus-uri': Type.Object(
      {
        host: Type.Optional(Type.String()),
        port: Type.Optional(Type.Integer({ minimum: 0, maximum: 65535 })),
      },
      { description: 'Prometheus integration URI' },
    ),
    integrations: Type.Optional(
      Type.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone where the service is running' })),
    'node-states': Type.Optional(
      Type.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
    ),
    name: DbaasServiceNameSchema,
    type: DbaasServiceTypeNameSchema,
    state: Type.Optional(EnumServiceStateSchema),
    'valkey-settings': Type.Optional(JsonSchemaValkeySchema),
    'ip-filter': Type.Optional(
      Type.Array(Type.String(), {
        description: 'Allowed CIDR address blocks for incoming connections',
      }),
    ),
    backups: Type.Optional(
      Type.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
    ),
    'termination-protection': Type.Optional(
      Type.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    notifications: Type.Optional(
      Type.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
    ),
    components: Type.Optional(
      Type.Array(
        Type.Object({
          component: Type.String({ description: 'Service component name' }),
          host: Type.String({ description: 'DNS name for connecting to the service component' }),
          port: Type.Integer({
            minimum: 0,
            maximum: 65535,
            description: 'Port number for connecting to the service component',
          }),
          route: EnumComponentRouteSchema,
          ssl: Type.Optional(
            Type.Boolean({
              description:
                'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
            }),
          ),
          usage: EnumComponentUsageSchema,
        }),
        { description: 'Service component information objects' },
      ),
    ),
    maintenance: Type.Optional(DbaasServiceMaintenanceSchema),
    'disk-size': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT disk space for data storage' }),
    ),
    'node-memory': Type.Optional(
      Type.Integer({ minimum: 0, description: 'TODO UNIT of memory for each node' }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'URI for connecting to the service (may be absent)' }),
    ),
    'uri-params': Type.Optional(
      Type.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
    ),
    version: Type.Optional(Type.String({ description: 'Valkey version' })),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Service creation timestamp (ISO 8601)' }),
    ),
    plan: Type.String({ description: 'Subscription plan' }),
    users: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          password: Type.Optional(Type.String()),
          'access-control': Type.Optional(
            Type.Object({
              categories: Type.Optional(Type.Array(Type.String())),
              channels: Type.Optional(Type.Array(Type.String())),
              commands: Type.Optional(Type.Array(Type.String())),
              keys: Type.Optional(Type.Array(Type.String())),
            }),
          ),
        }),
        { description: 'List of service users' },
      ),
    ),
  },
  { ref: 'dbaas-service-valkey' },
)

export type DbaasServiceValkey = Static<typeof DbaasServiceValkeySchema>

export const SnapshotExportSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Snapshot export ID', readOnly: true }),
    ),
    'presigned-url': Type.Optional(Type.String({ description: 'Snapshot export presigned url' })),
    md5sum: Type.Optional(Type.String({ description: 'Snapshot export md5 checksum' })),
  },
  { ref: 'snapshot-export', description: 'Snapshot export information. This data is transient.' },
)

export type SnapshotExport = Static<typeof SnapshotExportSchema>

export const DbaasPostgresUsersSchema = Type.Object(
  {
    users: Type.Optional(
      Type.Array(
        Type.Object({
          username: DbaasUserUsernameSchema,
          'allow-replication': Type.Optional(Type.Boolean()),
        }),
      ),
    ),
  },
  { ref: 'dbaas-postgres-users' },
)

export type DbaasPostgresUsers = Static<typeof DbaasPostgresUsersSchema>

export const DbaasExternalEndpointSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'External integration endpoint name' })),
    type: Type.Optional(EnumExternalEndpointTypesSchema),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'External integration endpoint id' }),
    ),
  },
  { ref: 'dbaas-external-endpoint' },
)

export type DbaasExternalEndpoint = Static<typeof DbaasExternalEndpointSchema>

export const DnsDomainRecordSchema = Type.Object(
  {
    'updated-at': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'DNS domain record update date',
        readOnly: true,
      }),
    ),
    content: Type.Optional(Type.String({ description: 'DNS domain record content' })),
    name: Type.Optional(Type.String({ description: 'DNS domain record name' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('NS'),
          Type.Literal('CAA'),
          Type.Literal('NAPTR'),
          Type.Literal('POOL'),
          Type.Literal('A'),
          Type.Literal('HINFO'),
          Type.Literal('CNAME'),
          Type.Literal('SOA'),
          Type.Literal('SSHFP'),
          Type.Literal('SRV'),
          Type.Literal('AAAA'),
          Type.Literal('MX'),
          Type.Literal('TXT'),
          Type.Literal('ALIAS'),
          Type.Literal('URL'),
          Type.Literal('SPF'),
        ],
        { description: 'DNS domain record type' },
      ),
    ),
    ttl: Type.Optional(Type.Integer({ minimum: 0, description: 'DNS domain record TTL' })),
    priority: Type.Optional(
      Type.Integer({ minimum: 0, description: 'DNS domain record priority' }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'DNS domain record ID', readOnly: true }),
    ),
    'created-at': Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'DNS domain record creation date',
        readOnly: true,
      }),
    ),
    'system-record': Type.Optional(
      Type.Boolean({ description: 'DNS domain record system status', readOnly: true }),
    ),
  },
  { ref: 'dns-domain-record', description: 'DNS domain record' },
)

export type DnsDomainRecord = Static<typeof DnsDomainRecordSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Organization ID', readOnly: true }),
    ),
    name: Type.Optional(Type.String({ description: 'Organization name', readOnly: true })),
    address: Type.Optional(Type.String({ description: 'Organization address', readOnly: true })),
    postcode: Type.Optional(Type.String({ description: 'Organization postcode', readOnly: true })),
    city: Type.Optional(Type.String({ description: 'Organization city', readOnly: true })),
    country: Type.Optional(Type.String({ description: 'Organization country', readOnly: true })),
    balance: Type.Optional(
      Type.Number({
        description: 'Organization balance. DEPRECATED: use the dedicated `live-balance` endpoint',
        deprecated: true,
        readOnly: true,
      }),
    ),
    currency: Type.Optional(Type.String({ description: 'Organization currency', readOnly: true })),
  },
  { ref: 'organization', description: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const EnableKmsKeyRotationResponseSchema = Type.Object(
  { rotation: KeyRotationConfigSchema },
  { ref: 'enable-kms-key-rotation-response' },
)

export type EnableKmsKeyRotationResponse = Static<typeof EnableKmsKeyRotationResponseSchema>

export const RotateKmsKeyResponseSchema = Type.Object(
  { rotation: KeyRotationConfigSchema },
  { ref: 'rotate-kms-key-response' },
)

export type RotateKmsKeyResponse = Static<typeof RotateKmsKeyResponseSchema>

export const DbaasServiceComponentsSchema = Type.Object(
  {
    component: Type.String({ description: 'Service component name' }),
    host: Type.String({ description: 'DNS name for connecting to the service component' }),
    'kafka-authentication-method': Type.Optional(EnumKafkaAuthMethodSchema),
    path: Type.Optional(
      Type.String({
        description:
          'Path component of the service URL (useful only if service component is HTTP or HTTPS endpoint)',
      }),
    ),
    port: Type.Integer({
      minimum: 0,
      maximum: 65535,
      description: 'Port number for connecting to the service component',
    }),
    route: Type.Union(
      [
        Type.Literal('dynamic'),
        Type.Literal('private'),
        Type.Literal('public'),
        Type.Literal('privatelink'),
      ],
      { description: 'Network access route' },
    ),
    ssl: Type.Optional(
      Type.Boolean({
        description:
          'Whether the endpoint is encrypted or accepts plaintext.\n                                           By default endpoints are always encrypted and\n                                           this property is only included for service components that may disable encryption.',
      }),
    ),
    usage: Type.Union([Type.Literal('primary'), Type.Literal('replica')], {
      description: 'DNS usage name',
    }),
  },
  { ref: 'dbaas-service-components', description: 'Service component information objects' },
)

export type DbaasServiceComponents = Static<typeof DbaasServiceComponentsSchema>

export const ListKmsKeyRotationsResponseSchema = Type.Object(
  {
    rotations: Type.Array(ListKmsKeyRotationsResponseEntrySchema, {
      description:
        'A chronologically ordered collection tracking historical rotation lifecycle occurrences for this resource.',
    }),
  },
  { ref: 'list-kms-key-rotations-response' },
)

export type ListKmsKeyRotationsResponse = Static<typeof ListKmsKeyRotationsResponseSchema>

export const BlockStorageVolumeSchema = Type.Object(
  {
    labels: Type.Optional(LabelsSchema),
    instance: Type.Optional(InstanceRefSchema),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255, description: 'Volume name' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('snapshotting'),
          Type.Literal('deleted'),
          Type.Literal('creating'),
          Type.Literal('detached'),
          Type.Literal('deleting'),
          Type.Literal('attaching'),
          Type.Literal('error'),
          Type.Literal('attached'),
          Type.Literal('detaching'),
        ],
        { description: 'Volume state', readOnly: true },
      ),
    ),
    size: Type.Optional(Type.Integer({ minimum: 1, description: 'Volume size' })),
    blocksize: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Volume block size', readOnly: true }),
    ),
    'block-storage-snapshots': Type.Optional(
      Type.Array(BlockStorageSnapshotRefSchema, { description: 'Volume snapshots, if any' }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Volume ID', readOnly: true })),
    encrypted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the block-storage volume is encrypted',
        readOnly: true,
      }),
    ),
    'created-at': Type.Optional(
      Type.String({ format: 'date-time', description: 'Volume creation date', readOnly: true }),
    ),
  },
  { ref: 'block-storage-volume', description: 'Block storage volume' },
)

export type BlockStorageVolume = Static<typeof BlockStorageVolumeSchema>

export const ReEncryptRequestSchema = Type.Object(
  {
    source: Type.Object({
      key: Type.String({
        format: 'uuid',
        description: 'The ID of the source key currently protecting the data payload.',
      }),
      'encryption-context': Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
          }),
          Type.Null(),
        ]),
      ),
      ciphertext: Type.String({
        description:
          'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
      }),
    }),
    destination: Type.Object({
      key: Type.String({
        format: 'uuid',
        description:
          'The ID of the target key chosen to encapsulate the newly shifted data translation.',
      }),
      'encryption-context': Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 're-encrypt-request' },
)

export type ReEncryptRequest = Static<typeof ReEncryptRequestSchema>

export const CreateDeploymentRequestSchema = Type.Object(
  {
    'gpu-count': Type.Integer({ minimum: 1, description: 'Number of GPUs (1-8)' }),
    'inference-engine-version': Type.Optional(InferenceEngineVersionSchema),
    name: Type.String({ minLength: 1, description: 'Deployment name' }),
    'gpu-type': Type.String({ description: 'GPU type family (e.g., gpua5000, gpu3080ti)' }),
    'product-name': Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Billing identifier for this deployment. Used by the Router for usage counters and Kafka events.',
      }),
    ),
    replicas: Type.Integer({ minimum: 1, description: 'Number of replicas (>=1)' }),
    'inference-engine-parameters': Type.Optional(
      Type.Array(Type.String(), { description: 'Optional extra inference engine server CLI args' }),
    ),
    model: ModelRefSchema,
  },
  { ref: 'create-deployment-request', description: 'Deploy an AI model onto a set of GPUs' },
)

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const EnumMigrationMethodSchema = Type.Union(
  [Type.Literal('dump'), Type.Literal('replication')],
  { ref: 'enum-migration-method' },
)

export type EnumMigrationMethod = Static<typeof EnumMigrationMethodSchema>

export const EnumSortOrderSchema = Type.Union([Type.Literal('desc'), Type.Literal('asc')], {
  ref: 'enum-sort-order',
})

export type EnumSortOrder = Static<typeof EnumSortOrderSchema>

export const EnumPgVariantSchema = Type.Union([Type.Literal('timescale'), Type.Literal('aiven')], {
  ref: 'enum-pg-variant',
})

export type EnumPgVariant = Static<typeof EnumPgVariantSchema>

export const SksAuditCreateSchema = Type.Object(
  {
    endpoint: SksAuditEndpointSchema,
    'bearer-token': SksAuditBearerTokenSchema,
    'initial-backoff': Type.Optional(SksAuditInitialBackoffSchema),
  },
  { ref: 'sks-audit-create', description: 'Kubernetes Audit parameters' },
)

export type SksAuditCreate = Static<typeof SksAuditCreateSchema>

export const UpdateAiApiKeyResponseSchema = Type.Object(
  {
    'updated-at': Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      readOnly: true,
    }),
    name: Type.String({ description: 'Human-readable name for the AI API key' }),
    scope: Type.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: Type.String({ format: 'uuid', description: 'AI API key ID', readOnly: true }),
    'org-uuid': Type.String({
      format: 'uuid',
      description: 'Organization UUID that owns this key',
      readOnly: true,
    }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      readOnly: true,
    }),
  },
  { ref: 'update-ai-api-key-response', description: 'Update AI API key response' },
)

export type UpdateAiApiKeyResponse = Static<typeof UpdateAiApiKeyResponseSchema>

export const AiApiKeySchema = Type.Object(
  {
    'updated-at': Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      readOnly: true,
    }),
    name: Type.String({ description: 'Human-readable name for the AI API key' }),
    scope: Type.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: Type.String({ format: 'uuid', description: 'AI API key ID', readOnly: true }),
    'org-uuid': Type.String({
      format: 'uuid',
      description: 'Organization UUID that owns this key',
      readOnly: true,
    }),
    'created-at': Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      readOnly: true,
    }),
  },
  { ref: 'ai-api-key', description: 'AI API key metadata' },
)

export type AiApiKey = Static<typeof AiApiKeySchema>

export const DbaasUserThanosSecretsSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'Thanos username' })),
    password: Type.Optional(Type.String({ description: 'Thanos password' })),
  },
  { ref: 'dbaas-user-thanos-secrets', description: 'Thanos User secrets' },
)

export type DbaasUserThanosSecrets = Static<typeof DbaasUserThanosSecretsSchema>

export const ListKmsKeysResponseSchema = Type.Object(
  {
    'kms-keys': Type.Array(ListKmsKeysResponseEntrySchema, {
      description:
        'An array containing metadata entries for all available keys for your organization in the requested zone.',
    }),
  },
  { ref: 'list-kms-keys-response' },
)

export type ListKmsKeysResponse = Static<typeof ListKmsKeysResponseSchema>

export const DbaasEndpointPrometheusSchema = Type.Object(
  {
    'basic-auth-username': Type.Optional(
      Type.String({
        pattern: '^[a-z0-9\\-@_]{5,32}$',
        minLength: 5,
        maxLength: 32,
        description: 'Prometheus basic authentication username',
      }),
    ),
  },
  { ref: 'dbaas-endpoint-prometheus' },
)

export type DbaasEndpointPrometheus = Static<typeof DbaasEndpointPrometheusSchema>
