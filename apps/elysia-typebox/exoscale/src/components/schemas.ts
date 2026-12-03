import { t } from 'elysia'

export const DbaasNodeStateProgressUpdateSchema = t.Object(
  {
    completed: t.Boolean({ description: 'Indicates whether this phase has been completed or not' }),
    current: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Current progress for this phase. May be missing or null.',
      }),
    ),
    max: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Maximum progress value for this phase. May be missing or null. May change.',
      }),
    ),
    min: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Minimum progress value for this phase. May be missing or null.',
      }),
    ),
    phase: t.UnionEnum(['stream', 'basebackup', 'prepare', 'finalize'], {
      description: 'Key identifying this phase',
      default: undefined,
    }),
    unit: t.Optional(
      t.String({
        description:
          'Unit for current/min/max values. New units may be added.\n                        If null should be treated as generic unit',
      }),
    ),
  },
  { description: 'Extra information regarding the progress for current state' },
)

export const DbaasNodeStateSchema = t.Object(
  {
    name: t.String({ description: 'Name of the service node' }),
    'progress-updates': t.Optional(
      t.Array(DbaasNodeStateProgressUpdateSchema, {
        description: 'Extra information regarding the progress for current state',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['standby', 'master', 'read-replica'], {
        description: 'Role of this node. Only returned for a subset of service types',
        default: undefined,
      }),
    ),
    state: t.UnionEnum(['leaving', 'running', 'syncing_data', 'setting_up_vm', 'unknown'], {
      description: 'Current state of the service node',
      default: undefined,
    }),
  },
  { description: 'Automatic maintenance settings' },
)

export const EnvImpactDetailSchema = t.Object({
  value: t.Optional(t.String({ description: 'Value' })),
  amount: t.Optional(t.Number({ description: 'Amount' })),
  unit: t.Optional(t.String({ description: 'Unit' })),
})

export const EnvImpactIndicatorSchema = t.Object({
  value: t.Optional(t.String({ description: 'Value' })),
  amount: t.Optional(t.Number({ description: 'Amount' })),
  unit: t.Optional(t.String({ description: 'Unit' })),
  details: t.Optional(t.Array(EnvImpactDetailSchema, { description: 'Details' })),
})

export const DbaasEndpointElasticsearchInputCreateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
      url: t.String({
        minLength: 12,
        maxLength: 2048,
        description: 'Elasticsearch connection URL',
      }),
      'index-prefix': t.String({
        pattern: '^[a-z0-9][a-z0-9-_.]+$',
        minLength: 1,
        maxLength: 1000,
        description: 'Elasticsearch index prefix',
      }),
      'index-days-max': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 10000,
          description: 'Maximum number of days of logs to keep',
        }),
      ),
      timeout: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 10,
          maximum: 120,
          description: 'Elasticsearch request timeout limit',
        }),
      ),
    }),
  ),
})

export const DbaasIntegrationSchema = t.Object({
  description: t.Optional(t.String({ description: 'Description of the integration' })),
  settings: t.Optional(t.Object({}, { description: 'Integration settings' })),
  type: t.Optional(t.String({ description: 'Integration type' })),
  'is-enabled': t.Optional(t.Boolean({ description: 'Whether the integration is enabled or not' })),
  source: t.Optional(t.String({ description: 'Source service name' })),
  'is-active': t.Optional(t.Boolean({ description: 'Whether the integration is active or not' })),
  status: t.Optional(t.String({ description: 'Integration status' })),
  id: t.Optional(t.String({ format: 'uuid', description: 'Integration id' })),
  dest: t.Optional(t.String({ description: 'Destination service name' })),
})

export const DbaasServiceNameSchema = t.String({ minLength: 0, maxLength: 63 })

export const DbaasServiceTypeNameSchema = t.String({ minLength: 0, maxLength: 64 })

export const EnumServiceStateSchema = t.UnionEnum(
  ['running', 'rebuilding', 'rebalancing', 'poweroff'],
  { default: undefined },
)

export const DbaasServiceBackupSchema = t.Object(
  {
    'backup-name': t.String({ description: 'Internal name of this backup' }),
    'backup-time': t.Date({ description: 'Backup timestamp (ISO 8601)' }),
    'data-size': t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: "Backup's original size before compression",
    }),
  },
  { description: 'List of backups for the service' },
)

export const JsonSchemaClickhouseSchema = t.Object(
  {
    server_settings: t.Optional(
      t.Object(
        {
          vector_similarity_index_cache_size: t.Optional(
            t.Number({
              minimum: 0,
              maximum: 0.5,
              example: 0.07,
              title: 'vector_similarity_index_cache_size',
              description:
                'Fraction of total server memory allocated to the vector similarity index cache. 0 disables the cache. Default is 0.07 (7% of server memory). Only effective on ClickHouse 25.8+.',
              default: 0.07,
            }),
          ),
        },
        {
          additionalProperties: false,
          title: 'ClickHouse server settings',
          description:
            'ClickHouse server settings, which can be found in the `system.server_settings` table.',
        },
      ),
    ),
    tiered_storage_move_factor: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 1,
        example: 0.2,
        title: 'Tiered storage move factor',
        description:
          'The percentage of free disk space required on local storage before data is moved to object storage. A value of 0.2 means data is moved when local storage has less than 20% free space.',
        default: 0.2,
      }),
    ),
  },
  { title: 'ClickHouse settings' },
)

export const DbaasServiceNotificationSchema = t.Object(
  {
    level: t.UnionEnum(['warning', 'notice'], {
      description: 'Notification level',
      default: undefined,
    }),
    message: t.String({ minLength: 1, maxLength: 1024, description: 'Human notification message' }),
    type: t.UnionEnum(['service_powered_off_removal', 'service_end_of_life'], {
      description: 'Notification type',
      default: undefined,
    }),
    metadata: t.Object({}, { description: 'Notification type' }),
  },
  { description: 'Service notifications' },
)

export const EnumComponentRouteSchema = t.UnionEnum(
  ['dynamic', 'private', 'public', 'privatelink'],
  { default: undefined },
)

export const EnumComponentUsageSchema = t.UnionEnum(['primary', 'replica'], { default: undefined })

export const DbaasServiceUpdateSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the update' })),
    deadline: t.Optional(t.Date({ description: 'Deadline for installing the update' })),
    'start-after': t.Optional(
      t.Date({ description: 'The earliest time the update will be automatically applied' }),
    ),
    'start-at': t.Optional(
      t.Date({ description: 'The time when the update will be automatically applied' }),
    ),
  },
  { description: 'Update waiting to be installed' },
)

export const DbaasServiceMaintenanceSchema = t.Object(
  {
    dow: t.UnionEnum(
      ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
      { description: 'Day of week for installing updates', default: undefined },
    ),
    time: t.String({ minLength: 8, maxLength: 8, description: 'Time for installing updates, UTC' }),
    updates: t.Array(DbaasServiceUpdateSchema, {
      description: 'List of updates waiting to be installed',
    }),
  },
  { description: 'Automatic maintenance settings' },
)

export const DbaasUserUsernameSchema = t.String({ minLength: 1, maxLength: 64 })

export const DbaasClickhouseUserSchema = t.Object({
  username: DbaasUserUsernameSchema,
  uuid: t.Optional(t.String({ format: 'uuid' })),
  required: t.Optional(t.Boolean()),
})

export const DbaasServiceClickhouseSchema = t.Object({
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        uri: t.Optional(t.Array(t.String())),
        'mysql-uri': t.Optional(t.String()),
        'arrowflight-uri': t.Optional(t.String()),
      },
      { description: 'ClickHouse connection information properties' },
    ),
  ),
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  'ip-filter': t.Optional(
    t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
  ),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  'clickhouse-settings': t.Optional(JsonSchemaClickhouseSchema),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        port: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 65535,
          description: 'Port number for connecting to the service component',
        }),
        route: EnumComponentRouteSchema,
        ssl: t.Optional(
          t.Boolean({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          }),
        ),
        usage: EnumComponentUsageSchema,
      }),
      { description: 'Service component information objects' },
    ),
  ),
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: t.Optional(t.String({ description: 'ClickHouse version' })),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  users: t.Optional(
    t.Array(DbaasClickhouseUserSchema, { description: 'List of ClickHouse users' }),
  ),
})

export const EncryptResponseSchema = t.Object({
  ciphertext: t.String({
    format: 'byte',
    description: 'The resulting Base64-encoded ciphertext after encryption.',
  }),
})

export const PrivateNetworkRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Private network ID' })) },
  { description: 'Private network reference' },
)

export const SksAuditEndpointSchema = t.String({ minLength: 1, maxLength: 2000 })

export const ScheduleKmsKeyDeletionResponseSchema = t.Object({
  'delete-at': t.Optional(t.Date({ description: 'Timestamp of the key deletion' })),
})

export const GetDeploymentLogsEntrySchema = t.Object(
  {
    time: t.Date({ description: 'Timestamp of the log entry' }),
    node: t.String({ description: 'Node identifier' }),
    message: t.String({ description: 'Log message content' }),
  },
  { description: 'A single log entry' },
)

export const GetDeploymentLogsResponseSchema = t.Object(
  { logs: t.Array(GetDeploymentLogsEntrySchema, { description: 'List of log entries' }) },
  { description: 'Deployment logs' },
)

export const JsonSchemaSchemaRegistrySchema = t.Object(
  {
    leader_eligibility: t.Optional(
      t.Boolean({
        example: true,
        title: 'leader_eligibility',
        description:
          'If true, Karapace / Schema Registry on the service nodes can participate in leader election. It might be needed to disable this when the schemas topic is replicated to a secondary cluster and Karapace / Schema Registry there must not participate in leader election. Defaults to `true`.',
      }),
    ),
    topic_name: t.Optional(
      t.String({
        pattern: '^(?!\\.$|\\.\\.$)[-_.A-Za-z0-9]+$',
        minLength: 1,
        maxLength: 249,
        example: '_schemas',
        title: 'topic_name',
        description:
          "The durable single partition topic that acts as the durable log for the data. This topic must be compacted to avoid losing data due to retention policy. Please note that changing this configuration in an existing Schema Registry / Karapace setup leads to previous schemas being inaccessible, data encoded with them potentially unreadable and schema ID sequence put out of order. It's only possible to do the switch while Schema Registry / Karapace is disabled. Defaults to `_schemas`.",
      }),
    ),
  },
  { additionalProperties: false, title: 'Schema Registry configuration' },
)

export const DbaasEndpointOpensearchSchema = t.Object({
  url: t.String({ minLength: 12, maxLength: 2048, description: 'OpenSearch connection URL' }),
  'index-prefix': t.String({
    pattern: '^[a-z0-9][a-z0-9-_.]+$',
    minLength: 1,
    maxLength: 1000,
    description: 'OpenSearch index prefix',
  }),
  'index-days-max': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 10000,
      description: 'Maximum number of days of logs to keep',
    }),
  ),
  timeout: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 10,
      maximum: 120,
      description: 'OpenSearch request timeout limit',
    }),
  ),
})

export const ResourceSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Resource ID' })),
    name: t.Optional(t.String({ description: 'Resource name' })),
  },
  { description: 'Resource' },
)

export const DbaasKafkaAclIdSchema = t.String({ minLength: 1, maxLength: 40 })

export const DbaasKafkaTopicAclEntrySchema = t.Object({
  id: t.Optional(DbaasKafkaAclIdSchema),
  username: t.String({
    minLength: 1,
    maxLength: 64,
    description: 'Kafka username or username pattern',
  }),
  topic: t.String({ minLength: 1, maxLength: 249, description: 'Kafka topic name or pattern' }),
  permission: t.UnionEnum(['admin', 'read', 'readwrite', 'write'], {
    description: 'Kafka permission',
    default: undefined,
  }),
})

export const InstanceStateSchema = t.UnionEnum(
  [
    'expunging',
    'starting',
    'destroying',
    'running',
    'stopping',
    'stopped',
    'migrating',
    'error',
    'destroyed',
  ],
  { default: undefined },
)

export const EnumExternalEndpointTypesSchema = t.UnionEnum(
  ['prometheus', 'opensearch', 'rsyslog', 'datadog', 'elasticsearch'],
  { default: undefined },
)

export const OrganizationUsageSchema = t.Object(
  {
    gpu3: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'GPU3 count',
      }),
    ),
    gpua30: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'GPUA30 count',
      }),
    ),
    gpu3080ti: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'GPU3080TI count',
      }),
    ),
    gpu: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total GPU count (sum of all GPU types)',
    }),
    gpua5000: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'GPUA5000 count',
      }),
    ),
    gpurtx6000pro: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'GPURTX6000PRO count',
      }),
    ),
  },
  { description: 'Organization GPU usage' },
)

export const GetConfederatioUsageResponseSchema = t.Object(
  { 'organizations-usages': t.Record(t.String(), OrganizationUsageSchema) },
  { description: 'GPU usage for all organizations' },
)

export const ModelRefSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: 'Associated model name' })),
    id: t.Optional(t.String({ format: 'uuid', description: 'Associated model ID' })),
  },
  { minProperties: 1, description: 'Model reference. Provide either id or name.' },
)

export const DbaasClickhouseUsersSchema = t.Object({
  users: t.Optional(t.Array(DbaasClickhouseUserSchema)),
})

export const DbaasPgPoolSizeSchema = t.Integer({ format: 'int64', minimum: 1, maximum: 10000 })

export const BlockStorageSnapshotRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Block storage snapshot ID' })) },
  { description: 'Target block storage snapshot' },
)

export const SecurityGroupResourceSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Security Group ID', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Security Group name' }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['private', 'public'], {
        description:
          'Whether this points to a public security group. This is only valid when in the context of\n                   a rule addition which uses a public security group as a source or destination.',
        default: undefined,
      }),
    ),
  },
  { description: 'Security Group' },
)

export const SecurityGroupRuleSchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Security Group rule description' }),
    ),
    'start-port': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 65535,
        description: 'Start port of the range',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'], {
        description: 'Network protocol',
        default: undefined,
      }),
    ),
    icmp: t.Optional(
      t.Object(
        {
          code: t.Optional(t.Integer({ format: 'int64', minimum: -1, maximum: 254 })),
          type: t.Optional(t.Integer({ format: 'int64', minimum: -1, maximum: 254 })),
        },
        { description: 'ICMP details' },
      ),
    ),
    'end-port': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 65535,
        description: 'End port of the range',
      }),
    ),
    'security-group': t.Optional(SecurityGroupResourceSchema),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Security Group rule ID', readOnly: true }),
    ),
    network: t.Optional(t.String({ description: 'CIDR-formatted network allowed' })),
    'flow-direction': t.Optional(
      t.UnionEnum(['ingress', 'egress'], {
        description: 'Network flow direction to match',
        default: undefined,
      }),
    ),
  },
  { description: 'Security Group rule' },
)

export const GenerateDataKeyRequestSchema = t.Object({
  'key-spec': t.Optional(t.Literal('AES-256')),
  'bytes-count': t.Optional(t.Integer({ minimum: 1, maximum: 1024 })),
  'encryption-context': t.Optional(
    t.Union([
      t.String({
        format: 'byte',
        description:
          'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
      }),
      t.Null(),
    ]),
  ),
})

export const RecomputeBundleResponseSchema = t.Object(
  { message: t.String({ description: 'Status message describing the result' }) },
  { description: 'Response from bundle recompute operation' },
)

export const DbaasEndpointPrometheusPayloadSchema = t.Object({
  settings: t.Optional(
    t.Object({
      'basic-auth-password': t.Optional(
        t.String({
          minLength: 8,
          maxLength: 64,
          description: 'Prometheus basic authentication password',
        }),
      ),
      'basic-auth-username': t.Optional(
        t.String({
          pattern: '^[a-z0-9\\-@_]{5,32}$',
          minLength: 5,
          maxLength: 32,
          description: 'Prometheus basic authentication username',
        }),
      ),
    }),
  ),
})

export const SksNodepoolLabelsSchema = t.Record(t.String(), t.String())

export const AntiAffinityGroupRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Anti-affinity group ID' })) },
  { description: 'Anti-affinity group reference' },
)

export const CreateAiApiKeyResponseSchema = t.Object(
  {
    'updated-at': t.Readonly(t.Date({ description: 'Last update timestamp', readOnly: true })),
    name: t.String({ description: 'Human-readable name for the AI API key' }),
    value: t.String({ description: 'Plaintext AI API key value' }),
    scope: t.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: t.Readonly(t.String({ format: 'uuid', description: 'AI API key ID', readOnly: true })),
    'org-uuid': t.Readonly(
      t.String({
        format: 'uuid',
        description: 'Organization UUID that owns this key',
        readOnly: true,
      }),
    ),
    'created-at': t.Readonly(t.Date({ description: 'Creation timestamp', readOnly: true })),
  },
  { description: 'Create AI API key response' },
)

export const SksAuditBearerTokenSchema = t.String({ minLength: 1, maxLength: 2000 })

export const DbaasEndpointOpensearchOptionalFieldsSchema = t.Object({
  url: t.Optional(
    t.String({ minLength: 12, maxLength: 2048, description: 'OpenSearch connection URL' }),
  ),
  'index-prefix': t.Optional(
    t.String({
      pattern: '^[a-z0-9][a-z0-9-_.]+$',
      minLength: 1,
      maxLength: 1000,
      description: 'OpenSearch index prefix',
    }),
  ),
  'index-days-max': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 10000,
      description: 'Maximum number of days of logs to keep',
    }),
  ),
  timeout: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 10,
      maximum: 120,
      description: 'OpenSearch request timeout limit',
    }),
  ),
})

export const DbaasEndpointOpensearchOutputSchema = t.Object({
  name: t.Optional(t.String({ description: 'External integration endpoint name' })),
  type: t.Optional(EnumExternalEndpointTypesSchema),
  id: t.Optional(t.String({ format: 'uuid', description: 'External integration endpoint id' })),
  settings: t.Optional(DbaasEndpointOpensearchOptionalFieldsSchema),
})

export const DbaasEndpointElasticsearchOptionalFieldsSchema = t.Object({
  url: t.Optional(
    t.String({ minLength: 12, maxLength: 2048, description: 'Elasticsearch connection URL' }),
  ),
  'index-prefix': t.Optional(
    t.String({
      pattern: '^[a-z0-9][a-z0-9-_.]+$',
      minLength: 1,
      maxLength: 1000,
      description: 'Elasticsearch index prefix',
    }),
  ),
  'index-days-max': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 10000,
      description: 'Maximum number of days of logs to keep',
    }),
  ),
  timeout: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 10,
      maximum: 120,
      description: 'Elasticsearch request timeout limit',
    }),
  ),
})

export const DbaasEndpointElasticsearchOutputSchema = t.Object({
  name: t.Optional(t.String({ description: 'External integration endpoint name' })),
  type: t.Optional(EnumExternalEndpointTypesSchema),
  id: t.Optional(t.String({ format: 'uuid', description: 'External integration endpoint id' })),
  settings: t.Optional(DbaasEndpointElasticsearchOptionalFieldsSchema),
})

export const InferenceEngineParameterEntrySchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Parameter description' })),
    'allowed-values': t.Optional(t.Array(t.String(), { description: 'Allowed values' })),
    default: t.Optional(t.String({ description: 'Default value if nothing is specified' })),
    name: t.Optional(t.String({ description: 'Parameter name' })),
    section: t.Optional(t.String({ description: 'Section' })),
    type: t.Optional(t.String({ description: 'Parameter type' })),
    flags: t.Optional(t.Array(t.String(), { description: 'Flag name' })),
  },
  { description: 'inference-engine parameter definition' },
)

export const GetInferenceEngineHelpResponseSchema = t.Object(
  { parameters: t.Array(InferenceEngineParameterEntrySchema) },
  { description: 'List of allowed inference-engine parameters' },
)

export const LabelsSchema = t.Record(t.String(), t.String())

export const SubnetSchema = t.Object(
  {
    description: t.Optional(t.String({ maxLength: 4096, description: 'Subnet description' })),
    labels: t.Optional(LabelsSchema),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Subnet name' })),
    'ipv4-block': t.Optional(t.String({ description: 'Subnet ipv4 CIDR' })),
    addressfamily: t.Optional(
      t.UnionEnum(['inet4', 'dual'], { description: 'Subnet address family', default: undefined }),
    ),
    'address-space': t.Optional(t.Literal('private', { description: 'Subnet address space' })),
    instances: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ format: 'uuid', description: 'Instance uuid' })),
            ipv4: t.Optional(t.String({ format: 'ipv4', description: 'Instance Ipv4 address' })),
          },
          { description: 'Subnet attachements' },
        ),
        { description: 'Instances attached to the subnet' },
      ),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Subnet ID' })),
    'created-at': t.Optional(t.Date({ description: 'Subnet creation date' })),
  },
  { description: 'Subnet' },
)

export const ImpactValueWithUnitSchema = t.Object({
  unit: t.String(),
  value: t.Number({ format: 'double' }),
})

export const ImpactResourceTreeNodeSchema = t.Recursive((Self) =>
  t.Object(
    {
      impact: t.Record(t.String(), ImpactValueWithUnitSchema),
      usage: ImpactValueWithUnitSchema,
      resources: t.Record(t.String(), Self),
    },
    { description: 'Hierarchical breakdown of impact for a given level in the catalog tree' },
  ),
)

export const ZoneImpactSchema = t.Object(
  {
    impact: t.Record(t.String(), ImpactValueWithUnitSchema),
    resources: t.Record(t.String(), ImpactResourceTreeNodeSchema),
  },
  { description: 'Hierarchical breakdown of impact in a given zone' },
)

export const DbaasUserValkeySecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'Valkey username' })),
    password: t.Optional(t.String({ description: 'Valkey password' })),
  },
  { description: 'Valkey User secrets' },
)

export const EnumRsyslogFormatSchema = t.UnionEnum(['custom', 'rfc3164', 'rfc5424'], {
  default: undefined,
})

export const DbaasEndpointRsyslogInputUpdateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      format: t.Optional(EnumRsyslogFormatSchema),
      key: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded client key' })),
      logline: t.Optional(
        t.String({
          pattern: '^[ -~\\t]+$',
          minLength: 1,
          maxLength: 512,
          description: 'Custom syslog message format',
        }),
      ),
      server: t.Optional(
        t.String({
          minLength: 4,
          maxLength: 255,
          description: 'Rsyslog server IP address or hostname',
        }),
      ),
      ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
      cert: t.Optional(
        t.String({ maxLength: 16384, description: 'PEM encoded client certificate' }),
      ),
      tls: t.Optional(t.Boolean({ description: 'Require TLS' })),
      port: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 65535,
          description: 'Rsyslog server port',
        }),
      ),
      sd: t.Optional(
        t.String({ maxLength: 1024, description: 'Structured data block for log message' }),
      ),
      'max-message-size': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 2048,
          maximum: 2147483647,
          description: 'Rsyslog max message size',
        }),
      ),
    }),
  ),
})

export const DbaasUserClickhouseSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'ClickHouse username' })),
    password: t.Optional(t.String({ description: 'ClickHouse password' })),
  },
  { description: 'ClickHouse User secrets' },
)

export const JsonSchemaGrafanaSchema = t.Object(
  {
    allow_embedding: t.Optional(
      t.Boolean({
        example: false,
        title:
          'Allow embedding Grafana dashboards with iframe/frame/object/embed tags. Disabled by default to limit impact of clickjacking',
      }),
    ),
    cookie_samesite: t.Optional(
      t.UnionEnum(['lax', 'strict', 'none'], {
        example: 'lax',
        title:
          "Cookie SameSite attribute: 'strict' prevents sending cookie for cross-site requests, effectively disabling direct linking from other sites to Grafana. 'lax' is the default value.",
        default: undefined,
      }),
    ),
    dashboard_previews_enabled: t.Optional(
      t.Boolean({
        example: false,
        title: 'Enable browsing of dashboards in grid (pictures) mode',
        description:
          'This feature is new in Grafana 9 and is quite resource intensive. It may cause low-end plans to work more slowly while the dashboard previews are rendering.',
      }),
    ),
    metrics_enabled: t.Optional(
      t.Boolean({ example: true, title: 'Enable Grafana /metrics endpoint' }),
    ),
    auth_azuread: t.Optional(
      t.Object(
        {
          allow_sign_up: t.Optional(
            t.Boolean({
              example: false,
              title: 'Automatically sign-up users on successful sign-in',
            }),
          ),
          allowed_domains: t.Optional(
            t.Array(
              t.String({ maxLength: 255, example: 'mycompany.com', title: 'Allowed domain' }),
              { maxItems: 50, title: 'Allowed domains' },
            ),
          ),
          allowed_groups: t.Optional(
            t.Array(
              t.String({
                pattern:
                  '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
                maxLength: 36,
                example: 'c0ffee15-c01d-0000-1111-012345abcdef',
                title: 'Group Object ID from Azure AD',
              }),
              { maxItems: 50, title: 'Require users to belong to one of given groups' },
            ),
          ),
          auth_url: t.String({
            maxLength: 2048,
            example: 'https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/authorize',
            title: 'Authorization URL',
          }),
          client_id: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'b1ba0bf54a4c2c0a1c29',
            title: 'Client ID from provider',
          }),
          client_secret: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'bfa6gea4f129076761dcba8ce5e1e406bd83af7b',
            title: 'Client secret from provider',
          }),
          token_url: t.String({
            maxLength: 2048,
            example: 'https://login.microsoftonline.com/<AZURE_TENANT_ID>/oauth2/v2.0/token',
            title: 'Token URL',
          }),
        },
        { additionalProperties: false, title: 'Azure AD OAuth integration' },
      ),
    ),
    alerting_enabled: t.Optional(
      t.Boolean({
        example: true,
        title:
          'Enable or disable Grafana legacy alerting functionality. This should not be enabled with unified_alerting_enabled.',
      }),
    ),
    wal: t.Optional(
      t.Boolean({
        example: false,
        title: 'Write-Ahead Logging',
        description:
          'Setting to enable/disable Write-Ahead Logging. The default value is false (disabled).',
      }),
    ),
    unified_alerting_enabled: t.Optional(
      t.Boolean({
        example: true,
        title:
          'Enable or disable Grafana unified alerting functionality. By default this is enabled and any legacy alerts will be migrated on upgrade to Grafana 9+. To stay on legacy alerting, set unified_alerting_enabled to false and alerting_enabled to true. See https://grafana.com/docs/grafana/latest/alerting/set-up/migrating-alerts/ for more details.',
      }),
    ),
    auth_github: t.Optional(
      t.Object(
        {
          allow_sign_up: t.Optional(
            t.Boolean({
              example: false,
              title: 'Automatically sign-up users on successful sign-in',
            }),
          ),
          allowed_organizations: t.Optional(
            t.Array(
              t.String({
                pattern: '^[A-Za-z0-9-]+$',
                maxLength: 256,
                example: 'aiven',
                title: 'Organization name',
              }),
              { maxItems: 50, title: 'Require users to belong to one of given organizations' },
            ),
          ),
          auto_login: t.Optional(
            t.Boolean({
              example: false,
              title: 'Allow users to bypass the login screen and automatically log in',
            }),
          ),
          client_id: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'b1ba0bf54a4c2c0a1c29',
            title: 'Client ID from provider',
          }),
          client_secret: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'bfa6gea4f129076761dcba8ce5e1e406bd83af7b',
            title: 'Client secret from provider',
          }),
          skip_org_role_sync: t.Optional(
            t.Boolean({ example: false, title: 'Stop automatically syncing user roles' }),
          ),
          team_ids: t.Optional(
            t.Array(
              t.Integer({
                minimum: 1,
                maximum: 9223372036854776000,
                example: 150,
                title: 'Team ID',
              }),
              { maxItems: 50, title: 'Require users to belong to one of given team IDs' },
            ),
          ),
        },
        { additionalProperties: false, title: 'Github Auth integration' },
      ),
    ),
    user_auto_assign_org: t.Optional(
      t.Boolean({
        example: false,
        title: 'Auto-assign new users on signup to main organization. Defaults to false',
      }),
    ),
    dataproxy_send_user_header: t.Optional(
      t.Boolean({ example: false, title: "Send 'X-Grafana-User' header to data source" }),
    ),
    google_analytics_ua_id: t.Optional(
      t.String({
        pattern: '^(G|UA|YT|MO)-[a-zA-Z0-9-]+$',
        maxLength: 64,
        example: 'UA-123456-4',
        title: 'Google Analytics ID',
      }),
    ),
    dashboards_versions_to_keep: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        example: 20,
        title: 'Dashboard versions to keep per dashboard',
      }),
    ),
    editors_can_admin: t.Optional(
      t.Boolean({
        example: false,
        title: 'Editors can manage folders, teams and dashboards created by them',
      }),
    ),
    smtp_server: t.Optional(
      t.Object(
        {
          from_address: t.String({
            pattern:
              "^[A-Za-z0-9_\\-\\.+'&]+@(([\\da-zA-Z])([_\\w-]{0,62})\\.){0,127}(([\\da-zA-Z])[_\\w-]{0,61})?([\\da-zA-Z]\\.((xn\\-\\-[a-zA-Z\\d]+)|([a-zA-Z\\d]{2,})))$",
            maxLength: 319,
            example: 'yourgrafanauser@yourdomain.example.com',
            title: 'Address used for sending emails',
          }),
          from_name: t.Optional(
            t.Union([
              t.String({
                pattern: '^[^\\x00-\\x1F]+$',
                maxLength: 128,
                example: 'Company Grafana',
                title: 'Name used in outgoing emails, defaults to Grafana',
              }),
              t.Null(),
            ]),
          ),
          host: t.String({
            maxLength: 255,
            example: 'smtp.example.com',
            title: 'Server hostname or IP',
          }),
          password: t.Optional(
            t.Union([
              t.String({
                pattern: '^[^\\x00-\\x1F]+$',
                maxLength: 255,
                example: 'ein0eemeev5eeth3Ahfu',
                title: 'Password for SMTP authentication',
              }),
              t.Null(),
            ]),
          ),
          port: t.Integer({ minimum: 1, maximum: 65535, example: 25, title: 'SMTP server port' }),
          skip_verify: t.Optional(
            t.Boolean({
              example: 'false',
              title: 'Skip verifying server certificate. Defaults to false',
            }),
          ),
          starttls_policy: t.Optional(
            t.UnionEnum(['OpportunisticStartTLS', 'MandatoryStartTLS', 'NoStartTLS'], {
              example: 'NoStartTLS',
              title:
                'Either OpportunisticStartTLS, MandatoryStartTLS or NoStartTLS. Default is OpportunisticStartTLS.',
              default: undefined,
            }),
          ),
          username: t.Optional(
            t.Union([
              t.String({
                pattern: '^[^\\x00-\\x1F]+$',
                maxLength: 255,
                example: 'smtpuser',
                title: 'Username for SMTP authentication',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, title: 'SMTP server settings' },
      ),
    ),
    auth_gitlab: t.Optional(
      t.Object(
        {
          allow_sign_up: t.Optional(
            t.Boolean({
              example: false,
              title: 'Automatically sign-up users on successful sign-in',
            }),
          ),
          allowed_groups: t.Array(
            t.String({
              pattern: '^[a-z0-9-_/]+$',
              maxLength: 256,
              example: 'aiven/developers',
              title: 'Group or subgroup name',
            }),
            { maxItems: 50, title: 'Require users to belong to one of given groups' },
          ),
          api_url: t.Optional(
            t.String({
              maxLength: 2048,
              example: 'https://gitlab.com/api/v4',
              title: 'API URL. This only needs to be set when using self hosted GitLab',
            }),
          ),
          auth_url: t.Optional(
            t.String({
              maxLength: 2048,
              example: 'https://gitlab.com/oauth/authorize',
              title: 'Authorization URL. This only needs to be set when using self hosted GitLab',
            }),
          ),
          client_id: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'b1ba0bf54a4c2c0a1c29',
            title: 'Client ID from provider',
          }),
          client_secret: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'bfa6gea4f129076761dcba8ce5e1e406bd83af7b',
            title: 'Client secret from provider',
          }),
          token_url: t.Optional(
            t.String({
              maxLength: 2048,
              example: 'https://gitlab.com/oauth/token',
              title: 'Token URL. This only needs to be set when using self hosted GitLab',
            }),
          ),
        },
        { additionalProperties: false, title: 'GitLab Auth integration' },
      ),
    ),
    alerting_nodata_or_nullvalues: t.Optional(
      t.UnionEnum(['alerting', 'no_data', 'keep_state', 'ok'], {
        example: 'ok',
        title: "Default value for 'no data or null values' for new alerting rules",
        default: undefined,
      }),
    ),
    auth_basic_enabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'Enable or disable basic authentication form, used by Grafana built-in login',
      }),
    ),
    date_formats: t.Optional(
      t.Object(
        {
          default_timezone: t.Optional(
            t.String({
              pattern:
                '^([a-zA-Z_]+/){1,2}[a-zA-Z_-]+$|^(Etc/)?([Uu][Tt][Cc]|[Gg][Mm][Tt])([+-](\\d){1,2})?$|^([Ff][Aa][Cc][Tt][Oo][Rr][Yy])$|^([Bb][Rr][Oo][Ww][Ss][Ee][Rr])$',
              maxLength: 64,
              example: 'Europe/Helsinki',
              title:
                "Default time zone for user preferences. Value 'browser' uses browser local time zone.",
            }),
          ),
          full_date: t.Optional(
            t.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              example: 'YYYY MM DD',
              title: 'Moment.js style format string for cases where full date is shown',
            }),
          ),
          interval_day: t.Optional(
            t.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              example: 'MM/DD',
              title:
                'Moment.js style format string used when a time requiring day accuracy is shown',
            }),
          ),
          interval_hour: t.Optional(
            t.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              example: 'MM/DD HH:mm',
              title:
                'Moment.js style format string used when a time requiring hour accuracy is shown',
            }),
          ),
          interval_minute: t.Optional(
            t.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              example: 'HH:mm',
              title:
                'Moment.js style format string used when a time requiring minute accuracy is shown',
            }),
          ),
          interval_month: t.Optional(
            t.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              example: 'YYYY-MM',
              title:
                'Moment.js style format string used when a time requiring month accuracy is shown',
            }),
          ),
          interval_second: t.Optional(
            t.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              example: 'HH:mm:ss',
              title:
                'Moment.js style format string used when a time requiring second accuracy is shown',
            }),
          ),
          interval_year: t.Optional(
            t.String({
              pattern:
                '^(([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|LTS|LT|LL?L?L?|l{1,4}|[-+/T,;.: ]?)*)$',
              maxLength: 128,
              example: 'YYYY',
              title:
                'Moment.js style format string used when a time requiring year accuracy is shown',
            }),
          ),
        },
        { additionalProperties: false, title: 'Grafana date format specifications' },
      ),
    ),
    service_log: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Service logging',
          description:
            'Store logs for the service so that they are available in the HTTP API and console.',
        }),
        t.Null(),
      ]),
    ),
    disable_gravatar: t.Optional(
      t.Boolean({
        example: false,
        title: 'Set to true to disable gravatar. Defaults to false (gravatar is enabled)',
      }),
    ),
    user_auto_assign_org_role: t.Optional(
      t.UnionEnum(['Viewer', 'Admin', 'Editor'], {
        example: 'Viewer',
        title: 'Set role for new signups. Defaults to Viewer',
        default: undefined,
      }),
    ),
    dataproxy_timeout: t.Optional(
      t.Integer({
        minimum: 15,
        maximum: 90,
        example: 30,
        title: 'Timeout for data proxy requests in seconds',
      }),
    ),
    viewers_can_edit: t.Optional(
      t.Boolean({
        example: false,
        title: 'Users with view-only permission can edit but not save dashboards',
      }),
    ),
    dashboards_min_refresh_interval: t.Optional(
      t.String({
        pattern: '^[0-9]+(ms|s|m|h|d)$',
        maxLength: 16,
        example: '5s',
        title: 'Minimum refresh interval',
        description:
          'Signed sequence of decimal numbers, followed by a unit suffix (ms, s, m, h, d), e.g. 30s, 1h',
      }),
    ),
    auth_google: t.Optional(
      t.Object(
        {
          allow_sign_up: t.Optional(
            t.Boolean({
              example: false,
              title: 'Automatically sign-up users on successful sign-in',
            }),
          ),
          allowed_domains: t.Array(
            t.String({ maxLength: 255, example: 'example.com', title: 'Domain' }),
            { maxItems: 64, title: 'Domains allowed to sign-in to this Grafana' },
          ),
          client_id: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'b1ba0bf54a4c2c0a1c29',
            title: 'Client ID from provider',
          }),
          client_secret: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'bfa6gea4f129076761dcba8ce5e1e406bd83af7b',
            title: 'Client secret from provider',
          }),
        },
        { additionalProperties: false, title: 'Google Auth integration' },
      ),
    ),
    oauth_allow_insecure_email_lookup: t.Optional(
      t.Boolean({
        example: false,
        title: 'Enforce user lookup based on email instead of the unique ID provided by the IdP',
      }),
    ),
    alerting_max_annotations_to_keep: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1000000,
        example: 0,
        title:
          'Max number of alert annotations that Grafana stores. 0 (default) keeps all alert annotations.',
      }),
    ),
    auth_generic_oauth: t.Optional(
      t.Object(
        {
          scopes: t.Optional(
            t.Array(
              t.String({
                pattern: '^[\\S]+$',
                maxLength: 256,
                example: 'email',
                title: 'OAuth scope',
              }),
              { maxItems: 50, title: 'OAuth scopes' },
            ),
          ),
          allowed_domains: t.Optional(
            t.Array(
              t.String({ maxLength: 255, example: 'mycompany.com', title: 'Allowed domain' }),
              { maxItems: 50, title: 'Allowed domains' },
            ),
          ),
          allowed_organizations: t.Optional(
            t.Array(
              t.String({
                pattern: '^[\\S]+$',
                maxLength: 256,
                example: 'myorg',
                title: 'Allowed organization',
              }),
              {
                maxItems: 50,
                title: 'Require user to be member of one of the listed organizations',
              },
            ),
          ),
          token_url: t.String({
            maxLength: 2048,
            example: 'https://yourprovider.com/oauth/token',
            title: 'Token URL',
          }),
          name: t.Optional(
            t.String({
              pattern: '^[a-zA-Z0-9_\\- ]+$',
              maxLength: 128,
              example: 'My authentication',
              title: 'Name of the OAuth integration',
            }),
          ),
          auth_url: t.String({
            maxLength: 2048,
            example: 'https://yourprovider.com/oauth/authorize',
            title: 'Authorization URL',
          }),
          api_url: t.String({
            maxLength: 2048,
            example: 'https://yourprovider.com/api',
            title: 'API URL',
          }),
          auto_login: t.Optional(
            t.Boolean({
              example: false,
              title: 'Allow users to bypass the login screen and automatically log in',
            }),
          ),
          client_id: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'b1ba0bf54a4c2c0a1c29',
            title: 'Client ID from provider',
          }),
          client_secret: t.String({
            pattern: '^[ -~]+$',
            maxLength: 1024,
            example: 'bfa6gea4f129076761dcba8ce5e1e406bd83af7b',
            title: 'Client secret from provider',
          }),
          allow_sign_up: t.Optional(
            t.Boolean({
              example: false,
              title: 'Automatically sign-up users on successful sign-in',
            }),
          ),
        },
        { additionalProperties: false, title: 'Generic OAuth integration' },
      ),
    ),
    custom_domain: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'grafana.example.org',
          title: 'Custom domain',
          description: 'Serve the web frontend using a custom CNAME pointing to the Aiven DNS name',
        }),
        t.Null(),
      ]),
    ),
    alerting_error_or_timeout: t.Optional(
      t.UnionEnum(['alerting', 'keep_state'], {
        example: 'alerting',
        title: 'Default error or timeout setting for new alerting rules',
        default: undefined,
      }),
    ),
  },
  { title: 'Grafana settings' },
)

export const DbaasUserKafkaConnectSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'Kafka Connect username' })),
    password: t.Optional(t.String({ description: 'Kafka Connect password' })),
  },
  { description: 'Kafka Connect secrets' },
)

export const DeleteModelConflictResponseSchema = t.Object(
  { deployments: t.Optional(t.Array(t.String(), { description: 'Deployments using models' })) },
  { description: 'Model is in use: deletion forbidden' },
)

export const DbaasBackupConfigSchema = t.Object(
  {
    'max-count': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Maximum number of backups to keep. Zero when no backups are created.',
        readOnly: true,
      }),
    ),
    interval: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description:
          'The interval, in hours, at which backups are generated.\n                                            For some services, like PostgreSQL, this is the interval\n                                            at which full snapshots are taken and continuous incremental\n                                            backup stream is maintained in addition to that.',
        readOnly: true,
      }),
    ),
    'recovery-mode': t.ReadonlyOptional(
      t.String({
        description:
          "Mechanism how backups can be restored. 'regular'\n                                            means a backup is restored as is so that the system\n                                            is restored to the state it was when the backup was generated.\n                                            'pitr' means point-in-time-recovery, which allows restoring the system to any state since the first available full snapshot.",
        readOnly: true,
      }),
    ),
    'frequent-interval-minutes': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
    'frequent-oldest-age-minutes': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum age of the oldest frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
    'infrequent-interval-minutes': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Interval of taking a frequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
    'infrequent-oldest-age-minutes': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Maximum age of the oldest infrequent backup in service types supporting different backup schedules',
        readOnly: true,
      }),
    ),
  },
  { description: 'DBaaS plan backup config' },
)

export const DbaasPlanSchema = t.Object(
  {
    'node-count': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'DBaaS plan node count',
        readOnly: true,
      }),
    ),
    'backup-config': t.ReadonlyOptional(DbaasBackupConfigSchema),
    'node-cpu-count': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'DBaaS plan CPU count per node',
        readOnly: true,
      }),
    ),
    family: t.Optional(
      t.String({ description: 'Instance family subset which the service can use' }),
    ),
    'disk-space': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'DBaaS plan disk space',
        readOnly: true,
      }),
    ),
    authorized: t.ReadonlyOptional(
      t.Boolean({ description: 'Requires authorization or publicly available', readOnly: true }),
    ),
    name: t.ReadonlyOptional(t.String({ description: 'DBaaS plan name', readOnly: true })),
    'max-memory-percent': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'DBaaS plan max memory allocated percentage',
        readOnly: true,
      }),
    ),
    zones: t.Optional(t.Array(t.String(), { description: 'Zones where the plan is available' })),
    'node-memory': t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'DBaaS plan memory count per node',
        readOnly: true,
      }),
    ),
  },
  { description: 'DBaaS plan' },
)

export const DbaasServiceTypeSchema = t.Object(
  {
    name: t.ReadonlyOptional(DbaasServiceTypeNameSchema),
    'available-versions': t.ReadonlyOptional(
      t.Array(t.String(), { description: 'DbaaS service available versions', readOnly: true }),
    ),
    'default-version': t.ReadonlyOptional(
      t.String({ description: 'DbaaS service default version', readOnly: true }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'DbaaS service description', readOnly: true }),
    ),
    plans: t.ReadonlyOptional(
      t.Array(DbaasPlanSchema, { description: 'DbaaS service plans', readOnly: true }),
    ),
  },
  { description: 'DBaaS service' },
)

export const JsonSchemaKafkaConnectSchema = t.Object(
  {
    producer_buffer_memory: t.Optional(
      t.Integer({
        minimum: 5242880,
        maximum: 134217728,
        example: 8388608,
        title:
          'The total bytes of memory the producer can use to buffer records waiting to be sent to the broker',
        description:
          'The total bytes of memory the producer can use to buffer records waiting to be sent to the broker (defaults to 33554432).',
      }),
    ),
    consumer_max_poll_interval_ms: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        example: 300000,
        title: 'The maximum delay between polls when using consumer group management',
        description:
          'The maximum delay in milliseconds between invocations of poll() when using consumer group management (defaults to 300000).',
      }),
    ),
    producer_compression_type: t.Optional(
      t.UnionEnum(['gzip', 'snappy', 'lz4', 'zstd', 'none'], {
        title: 'The default compression type for producers',
        description:
          "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
        default: undefined,
      }),
    ),
    connector_client_config_override_policy: t.Optional(
      t.UnionEnum(['None', 'All'], {
        title: 'Client config override policy',
        description:
          'Defines what client configurations can be overridden by the connector. Default is None',
        default: undefined,
      }),
    ),
    offset_flush_interval_ms: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100000000,
        example: 60000,
        title: 'The interval at which to try committing offsets for tasks',
        description:
          'The interval at which to try committing offsets for tasks (defaults to 60000).',
      }),
    ),
    scheduled_rebalance_max_delay_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 600000,
        example: 300000,
        title: 'The maximum delay of rebalancing connector workers',
        description:
          'The maximum delay that is scheduled in order to wait for the return of one or more departed workers before rebalancing and reassigning their connectors and tasks to the group. During this period the connectors and tasks of the departed workers remain unassigned. Defaults to 5 minutes.',
      }),
    ),
    consumer_fetch_max_bytes: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 104857600,
        example: 52428800,
        title: 'The maximum amount of data the server should return for a fetch request',
        description:
          'Records are fetched in batches by the consumer, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that the consumer can make progress. As such, this is not a absolute maximum.',
      }),
    ),
    consumer_max_partition_fetch_bytes: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 104857600,
        example: 1048576,
        title: 'The maximum amount of data per-partition the server will return.',
        description:
          'Records are fetched in batches by the consumer.If the first record batch in the first non-empty partition of the fetch is larger than this limit, the batch will still be returned to ensure that the consumer can make progress. ',
      }),
    ),
    offset_flush_timeout_ms: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        example: 5000,
        title: 'Offset flush timeout',
        description:
          'Maximum number of milliseconds to wait for records to flush and partition offset data to be committed to offset storage before cancelling the process and restoring the offset data to be committed in a future attempt (defaults to 5000).',
      }),
    ),
    consumer_auto_offset_reset: t.Optional(
      t.UnionEnum(['earliest', 'latest'], {
        title: 'Consumer auto offset reset',
        description:
          'What to do when there is no initial offset in Kafka or if the current offset does not exist any more on the server. Default is earliest',
        default: undefined,
      }),
    ),
    producer_max_request_size: t.Optional(
      t.Integer({
        minimum: 131072,
        maximum: 67108864,
        example: 1048576,
        title: 'The maximum size of a request in bytes',
        description:
          'This setting will limit the number of record batches the producer will send in a single request to avoid sending huge requests.',
      }),
    ),
    producer_batch_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 5242880,
        example: 1024,
        title:
          'The batch size in bytes the producer will attempt to collect for the same partition before publishing to broker',
        description:
          "This setting gives the upper bound of the batch size to be sent. If there are fewer than this many bytes accumulated for this partition, the producer will 'linger' for the linger.ms time waiting for more records to show up. A batch size of zero will disable batching entirely (defaults to 16384).",
      }),
    ),
    session_timeout_ms: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        example: 10000,
        title: 'The timeout used to detect failures when using Kafka’s group management facilities',
        description:
          'The timeout in milliseconds used to detect failures when using Kafka’s group management facilities (defaults to 10000).',
      }),
    ),
    producer_linger_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 5000,
        example: 100,
        title: 'Wait for up to the given delay to allow batching records together',
        description:
          "This setting gives the upper bound on the delay for batching: once there is batch.size worth of records for a partition it will be sent immediately regardless of this setting, however if there are fewer than this many bytes accumulated for this partition the producer will 'linger' for the specified time waiting for more records to show up. Defaults to 0.",
      }),
    ),
    consumer_isolation_level: t.Optional(
      t.UnionEnum(['read_uncommitted', 'read_committed'], {
        title: 'Consumer isolation level',
        description:
          'Transaction read isolation level. read_uncommitted is the default, but read_committed can be used if consume-exactly-once behavior is desired.',
        default: undefined,
      }),
    ),
    consumer_max_poll_records: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        example: 500,
        title: 'The maximum number of records returned by a single poll',
        description:
          'The maximum number of records returned in a single call to poll() (defaults to 500).',
      }),
    ),
  },
  { additionalProperties: false, title: 'Kafka Connect configuration values' },
)

export const ListAiApiKeysResponseEntrySchema = t.Object(
  {
    'updated-at': t.Readonly(t.Date({ description: 'Last update timestamp', readOnly: true })),
    name: t.String({ description: 'Human-readable name for the AI API key' }),
    scope: t.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: t.Readonly(t.String({ format: 'uuid', description: 'AI API key ID', readOnly: true })),
    'org-uuid': t.Readonly(
      t.String({
        format: 'uuid',
        description: 'Organization UUID that owns this key',
        readOnly: true,
      }),
    ),
    'created-at': t.Readonly(t.Date({ description: 'Creation timestamp', readOnly: true })),
  },
  { description: 'AI API key list entry' },
)

export const PrivateNetworkLeaseSchema = t.Object(
  {
    ip: t.ReadonlyOptional(
      t.String({ format: 'ipv4', description: 'Private Network IP address', readOnly: true }),
    ),
    'instance-id': t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Attached instance ID', readOnly: true }),
    ),
  },
  { description: 'Private Network leased IP address' },
)

export const PrivateNetworkOptionsSchema = t.Object(
  {
    routers: t.Optional(t.Array(t.String({ format: 'ipv4' }), { description: 'Routers' })),
    'dns-servers': t.Optional(
      t.Array(t.String({ format: 'ipv4' }), { description: 'DNS Servers' }),
    ),
    'ntp-servers': t.Optional(
      t.Array(t.String({ format: 'ipv4' }), { description: 'NTP Servers' }),
    ),
    'domain-search': t.Optional(
      t.Array(t.String(), { description: 'Domain search list, limited to 255 octets' }),
    ),
  },
  { description: 'Private Network DHCP Options' },
)

export const PrivateNetworkSchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Private Network description' }),
    ),
    labels: t.Optional(LabelsSchema),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Private Network name' }),
    ),
    'start-ip': t.Optional(
      t.String({ format: 'ipv4', description: 'Private Network start IP address' }),
    ),
    leases: t.ReadonlyOptional(
      t.Array(PrivateNetworkLeaseSchema, {
        description: 'Private Network leased IP addresses',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Private Network ID', readOnly: true }),
    ),
    vni: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Private Network VXLAN ID',
      }),
    ),
    netmask: t.Optional(t.String({ format: 'ipv4', description: 'Private Network netmask' })),
    options: t.Optional(PrivateNetworkOptionsSchema),
    'end-ip': t.Optional(
      t.String({ format: 'ipv4', description: 'Private Network end IP address' }),
    ),
  },
  { description: 'Private Network' },
)

export const DbaasClickhouseUserPrivilegeSchema = t.Object({
  'access-type': t.Optional(t.String()),
  column: t.Optional(t.String()),
  database: t.Optional(t.String()),
  'grant-option': t.Optional(t.Boolean()),
  'partial-revoke': t.Optional(t.Boolean()),
  table: t.Optional(t.String()),
})

export const DbaasEndpointRsyslogSchema = t.Object({
  server: t.String({
    minLength: 4,
    maxLength: 255,
    description: 'Rsyslog server IP address or hostname',
  }),
  port: t.Integer({
    format: 'int64',
    minimum: 1,
    maximum: 65535,
    description: 'Rsyslog server port',
  }),
  tls: t.Boolean({ description: 'Require TLS' }),
  format: EnumRsyslogFormatSchema,
  logline: t.Optional(
    t.String({
      pattern: '^[ -~\\t]+$',
      minLength: 1,
      maxLength: 512,
      description: 'Custom syslog message format',
    }),
  ),
  sd: t.Optional(
    t.String({ maxLength: 1024, description: 'Structured data block for log message' }),
  ),
  'max-message-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 2048,
      maximum: 2147483647,
      description: 'Rsyslog max message size',
    }),
  ),
})

export const JsonSchemaPgauditSchema = t.Object(
  {
    role: t.Optional(
      t.String({
        pattern: '^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$',
        maxLength: 64,
        title: 'Role',
        description: 'Specifies the master role to use for object audit logging.',
      }),
    ),
    log_parameter: t.Optional(
      t.Boolean({
        title: 'Log Parameter',
        description:
          'Specifies that audit logging should include the parameters that were passed with the statement.',
        default: false,
      }),
    ),
    log_rows: t.Optional(t.Boolean({ title: 'Log Rows', default: false })),
    log_level: t.Optional(
      t.UnionEnum(
        ['debug1', 'debug2', 'debug3', 'debug4', 'debug5', 'info', 'notice', 'warning', 'log'],
        {
          title: 'Log level',
          description: 'Specifies the log level that will be used for log entries.',
          default: 'log',
        },
      ),
    ),
    log_relation: t.Optional(
      t.Boolean({
        title: 'Log Relation',
        description:
          'Specifies whether session audit logging should create a separate log entry\nfor each relation (TABLE, VIEW, etc.) referenced in a SELECT or DML statement.',
        default: false,
      }),
    ),
    log_statement_once: t.Optional(
      t.Boolean({
        title: 'Log Statement Once',
        description:
          'Specifies whether logging will include the statement text and parameters with\nthe first log entry for a statement/substatement combination or with every entry.',
        default: false,
      }),
    ),
    log_max_string_length: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 102400,
        title: 'Log Max String Length',
        description:
          'Crop parameters representation and whole statements if they exceed this threshold.\nA (default) value of -1 disable the truncation.',
        default: -1,
      }),
    ),
    log_catalog: t.Optional(
      t.Boolean({
        title: 'Log Catalog',
        description:
          'Specifies that session logging should be enabled in the case where all relations\nin a statement are in pg_catalog.',
        default: true,
      }),
    ),
    log_nested_statements: t.Optional(
      t.Boolean({
        title: 'Log Nested Statements',
        description:
          'This GUC allows to turn off logging nested statements, that is, statements that are\nexecuted as part of another ExecutorRun.',
        default: true,
      }),
    ),
    log_statement: t.Optional(
      t.Boolean({
        title: 'Log Statement',
        description:
          'Specifies whether logging will include the statement text and parameters (if enabled).',
        default: true,
      }),
    ),
    log_client: t.Optional(
      t.Boolean({
        title: 'Log Client',
        description:
          'Specifies whether log messages will be visible to a client process such as psql.',
        default: false,
      }),
    ),
    feature_enabled: t.Optional(
      t.Boolean({
        title: 'Enable pgaudit extension.',
        description:
          'Enable pgaudit extension. When enabled, pgaudit extension will be automatically installed.Otherwise, extension will be uninstalled but auditing configurations will be preserved.',
        default: false,
      }),
    ),
    log: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'ddl', 'function', 'misc', 'misc_set', 'read', 'role', 'write'], {
          default: undefined,
        }),
        {
          title: 'Log',
          description:
            'Specifies which classes of statements will be logged by session audit logging.',
        },
      ),
    ),
    log_parameter_max_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Log Parameter Max Size',
        description:
          'Specifies that parameter values longer than this setting (in bytes) should not be logged,\nbut replaced with <long param suppressed>.',
        default: 0,
      }),
    ),
  },
  { title: 'PGAudit settings', description: 'System-wide settings for the pgaudit extension.' },
)

export const DbaasValkeyUserAccessControlSchema = t.Object({
  categories: t.Optional(
    t.Array(t.String(), {
      description:
        'Use +@<category> to allow and -@<category> to disallow. Separate entries with a single space. Example: +@all -@dangerous.',
    }),
  ),
  channels: t.Optional(
    t.Array(t.String(), {
      description:
        'Patterns use standard glob syntax and must be separated by a single space. Example: ~* &events.',
    }),
  ),
  commands: t.Optional(
    t.Array(t.String(), {
      description:
        'Use +<command> to allow and -<command> to disallow. You can also use @<category>. Separate entries with a single space. Example: +@all -flushall.',
    }),
  ),
  keys: t.Optional(
    t.Array(t.String(), {
      description:
        'Patterns use standard glob syntax and must be separated by a single space. Example: cache:* session:*.',
    }),
  ),
})

export const ListSubnetEntrySchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Subnet ID' })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Subnet name' })),
    description: t.Optional(t.String({ maxLength: 4096, description: 'Subnet description' })),
    'created-at': t.Optional(t.Date({ description: 'Subnet creation date' })),
    addressfamily: t.Optional(
      t.UnionEnum(['inet4', 'dual'], { description: 'Subnet address family', default: undefined }),
    ),
    'address-space': t.Optional(t.Literal('private', { description: 'Subnet address space' })),
    'ipv4-block': t.Optional(t.String({ description: 'Subnet ipv4 CIDR' })),
    labels: t.Optional(LabelsSchema),
  },
  { description: 'Subnet' },
)

export const DbaasServiceLogsSchema = t.Object({
  offset: t.Optional(t.String()),
  'first-log-offset': t.Optional(t.String()),
  logs: t.Optional(
    t.Array(
      t.Object({
        unit: t.Optional(t.String()),
        time: t.Optional(t.String()),
        message: t.Optional(t.String()),
        node: t.Optional(t.String()),
      }),
    ),
  ),
})

export const SetOrgConsumptionQuotaRequestSchema = t.Object(
  {
    'quota-uom-per-minute': t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Pass null to remove the limit. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Request to set per-org Unit Of Measurement (UOM) consumption quota' },
)

export const VpcSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'VPC ID' })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'VPC name' })),
    description: t.Optional(t.String({ maxLength: 4096, description: 'VPC description' })),
    'created-at': t.Optional(t.Date({ description: 'VPC creation date' })),
    labels: t.Optional(LabelsSchema),
  },
  { description: 'VPC' },
)

export const JsonSchemaThanosSchema = t.Object(
  {
    compactor: t.Optional(
      t.Object(
        {
          'retention.days': t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              title: 'Retention time for data in days',
              description: 'Retention time for data in days for each resolution (5m, 1h, raw)',
            }),
          ),
        },
        {
          title: 'ThanosCompactorUserConfig',
          description: 'Configuration options for Thanos Compactor.',
        },
      ),
    ),
    query: t.Optional(
      t.Object(
        {
          'query.default-evaluation-interval': t.Optional(
            t.String({
              maxLength: 20,
              title: 'Set the default evaluation interval for subqueries.',
              description: 'Set the default evaluation interval for subqueries.',
              default: '1m',
            }),
          ),
          'query.lookback-delta': t.Optional(
            t.String({
              maxLength: 20,
              title:
                'Maximum lookback duration for retrieving metrics during expression evaluations in PromQL',
              description:
                'The maximum lookback duration for retrieving metrics during expression evaluations in PromQL. PromQL always evaluates the query for a certain timestamp, and it looks back for the given amount of time to get the latest sample. If it exceeds the maximum lookback delta, it assumes the series is stale and returns none (a gap). The lookback delta should be set to at least 2 times the slowest scrape interval. If unset, it will use the promql default of 5m.',
              default: '5m',
            }),
          ),
          'query.metadata.default-time-range': t.Optional(
            t.String({
              maxLength: 20,
              title: 'Default metadata time range duration for retrieving labels',
              description:
                'The default metadata time range duration for retrieving labels through Labels and Series API when the range parameters are not specified. The zero value means the range covers the time since the beginning.',
              default: '0s',
            }),
          ),
          'query.timeout': t.Optional(
            t.String({
              maxLength: 20,
              title: 'Maximum time to process a query by the query node.',
              description: 'Maximum time to process a query by the query node.',
              default: '2m',
            }),
          ),
          'store.limits.request-samples': t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 100000000,
              title: 'Store.Limits.Request-Samples',
              description:
                "The maximum samples allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. NOTE: For efficiency, the limit is internally implemented as 'chunks limit' considering each chunk contains a maximum of 120 samples. The default value is 100 * store.limits.request-series.",
              default: 0,
            }),
          ),
          'store.limits.request-series': t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 100000000,
              title: 'Store.Limits.Request-Series',
              description:
                'The maximum series allowed for a single Series request. The Series call fails if this limit is exceeded. Set to 0 for no limit. The default value is 1000 * cpu_count.',
              default: 0,
            }),
          ),
        },
        { title: 'ThanosQueryUserConfig', description: 'Configuration options for Thanos Query.' },
      ),
    ),
    'query-frontend': t.Optional(
      t.Object(
        {
          'query-range.align-range-with-step': t.Optional(
            t.Boolean({
              title: 'Whether to align the query range boundaries with the step.',
              description:
                'Whether to align the query range boundaries with the step. If enabled, the query range boundaries will be aligned to the step, providing more accurate results for queries with high-resolution data.',
              default: true,
            }),
          ),
        },
        {
          title: 'ThanosQueryFrontendUserConfig',
          description: 'Configuration options for Thanos Query Frontend.',
        },
      ),
    ),
  },
  { title: 'Thanos settings' },
)

export const InstancePasswordSchema = t.Object(
  { password: t.ReadonlyOptional(t.String({ description: 'Password', readOnly: true })) },
  { description: 'Instance password' },
)

export const PublicIpAssignmentSchema = t.UnionEnum(['inet4', 'dual', 'none'], {
  default: undefined,
})

export const SecurityGroupRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Security group ID' })) },
  { description: 'Security group reference' },
)

export const ElasticIpRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Elastic IP ID' })) },
  { description: 'Elastic IP reference' },
)

export const InstanceTypeRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Instance type ID' })) },
  { description: 'Instance type reference' },
)

export const TemplateRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Template ID' })) },
  { description: 'Template reference' },
)

export const SshKeyRefSchema = t.Object(
  { name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'SSH key name' })) },
  { description: 'SSH key reference' },
)

export const ManagerSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Manager ID' })),
    type: t.Optional(
      t.UnionEnum(['sks-nodepool', 'instance-pool'], {
        description: 'Manager type',
        default: undefined,
      }),
    ),
  },
  { description: 'Resource manager' },
)

export const InstanceRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Instance ID' })) },
  { description: 'Target Instance' },
)

export const DeployTargetRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Deploy target ID' })) },
  { description: 'Deploy target reference' },
)

export const InstancePoolSchema = t.Object(
  {
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({ description: 'Enable application consistent snapshots' }),
    ),
    'anti-affinity-groups': t.Optional(
      t.Array(AntiAffinityGroupRefSchema, { description: 'Instance Pool Anti-affinity Groups' }),
    ),
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Instance Pool description' }),
    ),
    'public-ip-assignment': t.Optional(PublicIpAssignmentSchema),
    labels: t.Optional(LabelsSchema),
    'security-groups': t.Optional(
      t.Array(SecurityGroupRefSchema, { description: 'Instance Pool Security Groups' }),
    ),
    'elastic-ips': t.Optional(
      t.Array(ElasticIpRefSchema, { description: 'Instances Elastic IPs' }),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Instance Pool name' })),
    'instance-type': t.Optional(InstanceTypeRefSchema),
    'min-available': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Minimum number of running instances',
      }),
    ),
    'private-networks': t.Optional(
      t.Array(PrivateNetworkRefSchema, { description: 'Instance Pool Private Networks' }),
    ),
    template: t.Optional(TemplateRefSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'scaling-up',
          'scaling-down',
          'destroying',
          'creating',
          'suspended',
          'running',
          'updating',
        ],
        { description: 'Instance Pool state', readOnly: true, default: undefined },
      ),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Number of instances',
      }),
    ),
    'ssh-key': t.Optional(SshKeyRefSchema),
    'instance-prefix': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description:
          'The instances created by the Instance Pool will be prefixed with this value (default: pool)',
      }),
    ),
    'user-data': t.Optional(
      t.String({ minLength: 1, description: 'Instances Cloud-init user-data' }),
    ),
    manager: t.ReadonlyOptional(ManagerSchema),
    instances: t.ReadonlyOptional(
      t.Array(InstanceRefSchema, { description: 'Instances', readOnly: true }),
    ),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    'ipv6-enabled': t.Optional(t.Boolean({ description: 'Enable IPv6 for instances' })),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Instance Pool ID', readOnly: true }),
    ),
    'disk-size': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 10,
        maximum: 51200,
        description: 'Instances disk size in GiB',
      }),
    ),
    'ssh-keys': t.Optional(t.Array(SshKeyRefSchema, { description: 'Instances SSH keys' })),
  },
  { description: 'Instance Pool' },
)

export const LoadBalancerServiceHealthcheckSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['tcp', 'http', 'https'], {
        description: 'Healthcheck mode',
        default: undefined,
      }),
    ),
    interval: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 5,
        maximum: 300,
        description: 'Healthcheck interval (default: 10). Must be greater than or equal to Timeout',
      }),
    ),
    uri: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: "An endpoint to use for the HTTP healthcheck, e.g. '/status'",
      }),
    ),
    port: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 65535, description: 'Healthcheck port' }),
    ),
    timeout: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 2,
        maximum: 60,
        description:
          'Healthcheck timeout value (default: 2). Must be lower than or equal to Interval',
      }),
    ),
    retries: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 20,
        description: 'Number of retries before considering a Service failed',
      }),
    ),
    'tls-sni': t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'SNI domain for HTTPS healthchecks' }),
    ),
  },
  { description: 'Load Balancer Service healthcheck' },
)

export const LoadBalancerServerStatusSchema = t.Object(
  {
    'public-ip': t.Optional(t.String({ format: 'ipv4', description: 'Backend server public IP' })),
    status: t.Optional(
      t.UnionEnum(['failure', 'success'], {
        description: "Status of the instance's healthcheck",
        default: undefined,
      }),
    ),
  },
  { description: 'Load Balancer Service status' },
)

export const LoadBalancerServiceSchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Load Balancer Service description' }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['tcp', 'udp'], { description: 'Network traffic protocol', default: undefined }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Load Balancer Service name' }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['creating', 'deleting', 'running', 'updating', 'error'], {
        description: 'Load Balancer Service state',
        readOnly: true,
        default: undefined,
      }),
    ),
    'target-port': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description:
          'Port on which the network traffic will be forwarded to on the receiving instance',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: "Port exposed on the Load Balancer's public IP",
      }),
    ),
    'instance-pool': t.Optional(InstancePoolSchema),
    strategy: t.Optional(
      t.UnionEnum(['round-robin', 'maglev-hash', 'source-hash'], {
        description: 'Load balancing strategy',
        default: undefined,
      }),
    ),
    healthcheck: t.Optional(LoadBalancerServiceHealthcheckSchema),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Load Balancer Service ID', readOnly: true }),
    ),
    'healthcheck-status': t.ReadonlyOptional(
      t.Array(LoadBalancerServerStatusSchema, {
        description: 'Healthcheck status per backend server',
        readOnly: true,
      }),
    ),
  },
  { description: 'Load Balancer Service' },
)

export const LoadBalancerSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Load Balancer ID', readOnly: true }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Load Balancer description' })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Load Balancer name' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(['creating', 'migrated', 'deleting', 'running', 'migrating', 'error'], {
        description: 'Load Balancer state',
        readOnly: true,
        default: undefined,
      }),
    ),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Load Balancer creation date', readOnly: true }),
    ),
    ip: t.ReadonlyOptional(
      t.String({ format: 'ipv4', description: 'Load Balancer public IP', readOnly: true }),
    ),
    services: t.Optional(
      t.Array(LoadBalancerServiceSchema, { description: 'Load Balancer Services' }),
    ),
    labels: t.Optional(LabelsSchema),
  },
  { description: 'Load Balancer' },
)

export const SksClusterDeprecatedResourceSchema = t.Object({
  group: t.Optional(t.String()),
  version: t.Optional(t.String()),
  resource: t.Optional(t.String()),
  subresource: t.Optional(t.String()),
  'removed-release': t.Optional(t.String()),
})

export const ModelUsageCountersSchema = t.Object(
  {
    'output-uom': t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Total completion/output Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
    }),
    'input-uom': t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Total prompt/input Unit Of Measurement (UOM) across all calls in this flush window (e.g., tokens for LLMs, minutes for TTS, pages for OCR)',
    }),
    'call-count': t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of inference calls in this flush window',
    }),
  },
  {
    description: 'Accumulated Unit Of Measurement (UOM) counters for one model over a flush window',
  },
)

export const ApiKeyUsageEntrySchema = t.Object(
  {
    'organization-id': t.String({
      format: 'uuid',
      description: 'Organization that owns this API key',
    }),
    models: t.Record(t.String(), ModelUsageCountersSchema, {
      description: 'Map of model-uuid to accumulated counters. Keys are model UUIDs.',
    }),
  },
  { description: 'Usage breakdown for one API key, grouped by model' },
)

export const EnableKmsKeyRotationRequestSchema = t.Object({
  'rotation-period': t.Optional(
    t.Integer({
      minimum: 90,
      maximum: 2560,
      description: 'The number of days between each automatic key rotation.',
      default: 365,
    }),
  ),
})

export const ElasticIpHealthcheckSchema = t.Object(
  {
    'strikes-ok': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 20,
        description: 'Number of attempts before considering the target healthy (default: 2)',
      }),
    ),
    'tls-skip-verify': t.Optional(t.Boolean({ description: 'Skip TLS verification' })),
    'tls-sni': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'An optional domain or subdomain to check TLS against',
      }),
    ),
    'strikes-fail': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 20,
        description: 'Number of attempts before considering the target unhealthy (default: 3)',
      }),
    ),
    mode: t.UnionEnum(['tcp', 'http', 'https'], {
      description: 'Health check mode',
      default: undefined,
    }),
    port: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 65535,
      description: 'Health check port',
    }),
    uri: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: "An endpoint to use for the health check, for example '/status'",
      }),
    ),
    interval: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 5,
        maximum: 300,
        description: 'Interval between the checks in seconds (default: 10)',
      }),
    ),
    timeout: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 2,
        maximum: 60,
        description: 'Health check timeout value in seconds (default: 2)',
      }),
    ),
  },
  { description: 'Elastic IP address healthcheck' },
)

export const ElasticIpSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Elastic IP ID', readOnly: true }),
    ),
    ip: t.ReadonlyOptional(t.String({ description: 'Elastic IP address', readOnly: true })),
    addressfamily: t.ReadonlyOptional(
      t.UnionEnum(['inet4', 'inet6'], {
        description: 'Elastic IP address family',
        readOnly: true,
        default: undefined,
      }),
    ),
    cidr: t.ReadonlyOptional(t.String({ description: 'Elastic IP cidr', readOnly: true })),
    description: t.Optional(t.String({ maxLength: 255, description: 'Elastic IP description' })),
    healthcheck: t.Optional(ElasticIpHealthcheckSchema),
    labels: t.Optional(LabelsSchema),
  },
  { description: 'Elastic IP' },
)

export const DomainNameSchema = t.String({ minLength: 1, maxLength: 253 })

export const CreateModelRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: 'Model name' }),
    'huggingface-token': t.Optional(t.String({ description: 'Huggingface Token' })),
  },
  { description: 'AI model' },
)

export const InferenceEngineVersionSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Inference engine version', default: '0.26.0' },
)

export const DbaasUserOpensearchSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'Opensearch username' })),
    password: t.Optional(t.String({ description: 'Opensearch password' })),
  },
  { description: 'Opensearch User secrets' },
)

export const AccessKeyResourceSchema = t.Object(
  {
    domain: t.Optional(
      t.UnionEnum(['partner', 'sos'], { description: 'Resource domain', default: undefined }),
    ),
    'resource-type': t.Optional(
      t.UnionEnum(['product', 'bucket'], { description: 'Resource type', default: undefined }),
    ),
    'resource-name': t.Optional(t.String({ description: 'Resource name' })),
  },
  { description: 'Access key resource' },
)

export const RevealDeploymentApiKeyResponseSchema = t.Object(
  { 'api-key': t.String({ description: 'Inference endpoint authentication key' }) },
  { description: 'AI deployment inference endpoint authentication key' },
)

export const ReplicateKmsKeyRequestSchema = t.Object({
  zone: t.String({
    description: 'The targeted cloud zone where the KMS key should be replicated.',
  }),
})

export const JsonSchemaKafkaSchema = t.Object(
  {
    sasl_oauthbearer_expected_audience: t.Optional(
      t.String({
        pattern: '^[^\\r\\n]*$',
        maxLength: 128,
        title: 'sasl.oauthbearer.expected.audience',
        description:
          'The (optional) comma-delimited setting for the broker to use to verify that the JWT was issued for one of the expected audiences.',
      }),
    ),
    group_max_session_timeout_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1800000,
        example: 1800000,
        title: 'group.max.session.timeout.ms',
        description:
          'The maximum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
      }),
    ),
    log_flush_interval_messages: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        example: 9223372036854776000,
        title: 'log.flush.interval.messages',
        description:
          'The number of messages accumulated on a log partition before messages are flushed to disk',
      }),
    ),
    sasl_oauthbearer_jwks_endpoint_url: t.Optional(
      t.String({
        maxLength: 2048,
        title: 'sasl.oauthbearer.jwks.endpoint.url',
        description:
          'OIDC JWKS endpoint URL. By setting this the SASL SSL OAuth2/OIDC authentication is enabled. See also other options for SASL OAuth2/OIDC. ',
      }),
    ),
    max_connections_per_ip: t.Optional(
      t.Integer({
        minimum: 256,
        maximum: 2147483647,
        title: 'max.connections.per.ip',
        description:
          'The maximum number of connections allowed from each ip address (defaults to 2147483647).',
      }),
    ),
    sasl_oauthbearer_expected_issuer: t.Optional(
      t.String({
        pattern: '^[^\\r\\n]*$',
        maxLength: 128,
        title: 'sasl.oauthbearer.expected.issuer',
        description:
          'Optional setting for the broker to use to verify that the JWT was created by the expected issuer.',
      }),
    ),
    log_index_size_max_bytes: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 104857600,
        example: 10485760,
        title: 'log.index.size.max.bytes',
        description: 'The maximum size in bytes of the offset index',
      }),
    ),
    auto_create_topics_enable: t.Optional(
      t.Boolean({
        example: true,
        title: 'auto.create.topics.enable',
        description: 'Enable auto creation of topics',
      }),
    ),
    log_index_interval_bytes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 104857600,
        example: 4096,
        title: 'log.index.interval.bytes',
        description: 'The interval with which Kafka adds an entry to the offset index',
      }),
    ),
    replica_fetch_max_bytes: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 104857600,
        title: 'replica.fetch.max.bytes',
        description:
          'The number of bytes of messages to attempt to fetch for each partition (defaults to 1048576). This is not an absolute maximum, if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made.',
      }),
    ),
    num_partitions: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        title: 'num.partitions',
        description: 'Number of partitions for autocreated topics',
      }),
    ),
    transaction_state_log_segment_bytes: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 2147483647,
        example: 104857600,
        title: 'transaction.state.log.segment.bytes',
        description:
          'The transaction topic segment bytes should be kept relatively small in order to facilitate faster log compaction and cache loads (defaults to 104857600 (100 mebibytes)).',
      }),
    ),
    replica_fetch_response_max_bytes: t.Optional(
      t.Integer({
        minimum: 10485760,
        maximum: 1048576000,
        title: 'replica.fetch.response.max.bytes',
        description:
          'Maximum bytes expected for the entire fetch response (defaults to 10485760). Records are fetched in batches, and if the first record batch in the first non-empty partition of the fetch is larger than this value, the record batch will still be returned to ensure that progress can be made. As such, this is not an absolute maximum.',
      }),
    ),
    log_message_timestamp_type: t.Optional(
      t.UnionEnum(['CreateTime', 'LogAppendTime'], {
        title: 'log.message.timestamp.type',
        description:
          'Define whether the timestamp in the message is message create time or log append time.',
        default: undefined,
      }),
    ),
    connections_max_idle_ms: t.Optional(
      t.Integer({
        minimum: 1000,
        maximum: 3600000,
        example: 540000,
        title: 'connections.max.idle.ms',
        description:
          'Idle connections timeout: the server socket processor threads close the connections that idle for longer than this.',
      }),
    ),
    log_flush_interval_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9223372036854776000,
        title: 'log.flush.interval.ms',
        description:
          'The maximum time in ms that a message in any topic is kept in memory before flushed to disk. If not set, the value in log.flush.scheduler.interval.ms is used',
      }),
    ),
    log_preallocate: t.Optional(
      t.Boolean({
        example: false,
        title: 'log.preallocate',
        description: 'Should pre allocate file when create new segment?',
      }),
    ),
    log_segment_delete_delay_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 3600000,
        example: 60000,
        title: 'log.segment.delete.delay.ms',
        description: 'The amount of time to wait before deleting a file from the filesystem',
      }),
    ),
    message_max_bytes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100001200,
        example: 1048588,
        title: 'message.max.bytes',
        description: 'The maximum size of message that the server can receive.',
      }),
    ),
    group_initial_rebalance_delay_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 300000,
        example: 3000,
        title: 'group.initial.rebalance.delay.ms',
        description:
          'The amount of time, in milliseconds, the group coordinator will wait for more consumers to join a new group before performing the first rebalance. A longer delay means potentially fewer rebalances, but increases the time until processing begins. The default value for this is 3 seconds. During development and testing it might be desirable to set this to 0 in order to not delay test execution time.',
      }),
    ),
    log_local_retention_bytes: t.Optional(
      t.Integer({
        minimum: -2,
        maximum: 9223372036854776000,
        title: 'log.local.retention.bytes',
        description:
          'The maximum size of local log segments that can grow for a partition before it gets eligible for deletion. If set to -2, the value of log.retention.bytes is used. The effective value should always be less than or equal to log.retention.bytes value.',
      }),
    ),
    log_roll_jitter_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9223372036854776000,
        title: 'log.roll.jitter.ms',
        description:
          'The maximum jitter to subtract from logRollTimeMillis (in milliseconds). If not set, the value in log.roll.jitter.hours is used',
      }),
    ),
    transaction_remove_expired_transaction_cleanup_interval_ms: t.Optional(
      t.Integer({
        minimum: 600000,
        maximum: 3600000,
        example: 3600000,
        title: 'transaction.remove.expired.transaction.cleanup.interval.ms',
        description:
          'The interval at which to remove transactions that have expired due to transactional.id.expiration.ms passing (defaults to 3600000 (1 hour)).',
      }),
    ),
    transaction_partition_verification_enable: t.Optional(
      t.Boolean({
        example: true,
        title: 'transaction.partition.verification.enable',
        description:
          'Enable verification that checks that the partition has been added to the transaction before writing transactional records to the partition',
      }),
    ),
    default_replication_factor: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        title: 'default.replication.factor',
        description: 'Replication factor for autocreated topics',
      }),
    ),
    log_roll_ms: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9223372036854776000,
        title: 'log.roll.ms',
        description: 'The maximum time before a new log segment is rolled out (in milliseconds).',
      }),
    ),
    producer_purgatory_purge_interval_requests: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 10000,
        title: 'producer.purgatory.purge.interval.requests',
        description:
          'The purge interval (in number of requests) of the producer request purgatory(defaults to 1000).',
      }),
    ),
    log_retention_bytes: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 9223372036854776000,
        title: 'log.retention.bytes',
        description: 'The maximum size of the log before deleting messages',
      }),
    ),
    min_insync_replicas: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 7,
        example: 1,
        title: 'min.insync.replicas',
        description:
          "When a producer sets acks to 'all' (or '-1'), min.insync.replicas specifies the minimum number of replicas that must acknowledge a write for the write to be considered successful.",
      }),
    ),
    compression_type: t.Optional(
      t.UnionEnum(['gzip', 'snappy', 'lz4', 'zstd', 'uncompressed', 'producer'], {
        title: 'compression.type',
        description:
          "Specify the final compression type for a given topic. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'uncompressed' which is equivalent to no compression; and 'producer' which means retain the original compression codec set by the producer.",
        default: undefined,
      }),
    ),
    log_message_timestamp_difference_max_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9223372036854776000,
        title: 'log.message.timestamp.difference.max.ms',
        description:
          'The maximum difference allowed between the timestamp when a broker receives a message and the timestamp specified in the message',
      }),
    ),
    log_local_retention_ms: t.Optional(
      t.Integer({
        minimum: -2,
        maximum: 9223372036854776000,
        title: 'log.local.retention.ms',
        description:
          'The number of milliseconds to keep the local log segments before it gets eligible for deletion. If set to -2, the value of log.retention.ms is used. The effective value should always be less than or equal to log.retention.ms value.',
      }),
    ),
    log_message_downconversion_enable: t.Optional(
      t.Boolean({
        example: true,
        title: 'log.message.downconversion.enable',
        description:
          'This configuration controls whether down-conversion of message formats is enabled to satisfy consume requests. ',
      }),
    ),
    sasl_oauthbearer_sub_claim_name: t.Optional(
      t.String({
        pattern: '^[^\\r\\n]*$',
        maxLength: 128,
        title: 'sasl.oauthbearer.sub.claim.name',
        description:
          'Name of the scope from which to extract the subject claim from the JWT. Defaults to sub.',
      }),
    ),
    max_incremental_fetch_session_cache_slots: t.Optional(
      t.Integer({
        minimum: 1000,
        maximum: 10000,
        example: 1000,
        title: 'max.incremental.fetch.session.cache.slots',
        description:
          'The maximum number of incremental fetch sessions that the broker will maintain.',
      }),
    ),
    log_retention_hours: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 2147483647,
        title: 'log.retention.hours',
        description: 'The number of hours to keep a log file before deleting it',
      }),
    ),
    group_min_session_timeout_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 60000,
        example: 6000,
        title: 'group.min.session.timeout.ms',
        description:
          'The minimum allowed session timeout for registered consumers. Longer timeouts give consumers more time to process messages in between heartbeats at the cost of a longer time to detect failures.',
      }),
    ),
    socket_request_max_bytes: t.Optional(
      t.Integer({
        minimum: 10485760,
        maximum: 209715200,
        title: 'socket.request.max.bytes',
        description: 'The maximum number of bytes in a socket request (defaults to 104857600).',
      }),
    ),
    log_segment_bytes: t.Optional(
      t.Integer({
        minimum: 10485760,
        maximum: 1073741824,
        title: 'log.segment.bytes',
        description: 'The maximum size of a single log file',
      }),
    ),
    'log-cleanup-and-compaction': t.Optional(
      t.Object(
        {
          log_cleaner_delete_retention_ms: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 315569260000,
              example: 86400000,
              title: 'log.cleaner.delete.retention.ms',
              description: 'How long are delete records retained?',
            }),
          ),
          log_cleaner_max_compaction_lag_ms: t.Optional(
            t.Integer({
              minimum: 30000,
              maximum: 9223372036854776000,
              title: 'log.cleaner.max.compaction.lag.ms',
              description:
                'The maximum amount of time message will remain uncompacted. Only applicable for logs that are being compacted',
            }),
          ),
          log_cleaner_min_cleanable_ratio: t.Optional(
            t.Number({
              minimum: 0.2,
              maximum: 0.9,
              example: 0.5,
              title: 'log.cleaner.min.cleanable.ratio',
              description:
                'Controls log compactor frequency. Larger value means more frequent compactions but also more space wasted for logs. Consider setting log.cleaner.max.compaction.lag.ms to enforce compactions sooner, instead of setting a very high value for this option.',
            }),
          ),
          log_cleaner_min_compaction_lag_ms: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9223372036854776000,
              title: 'log.cleaner.min.compaction.lag.ms',
              description:
                'The minimum time a message will remain uncompacted in the log. Only applicable for logs that are being compacted.',
            }),
          ),
          log_cleanup_policy: t.Optional(
            t.UnionEnum(['delete', 'compact', 'compact,delete'], {
              example: 'delete',
              title: 'log.cleanup.policy',
              description: 'The default cleanup policy for segments beyond the retention window',
              default: undefined,
            }),
          ),
        },
        { title: 'Configure log cleaner for topic compaction' },
      ),
    ),
    offsets_retention_minutes: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        example: 10080,
        title: 'offsets.retention.minutes',
        description: 'Log retention window in minutes for offsets topic',
      }),
    ),
    log_retention_ms: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 9223372036854776000,
        title: 'log.retention.ms',
        description:
          'The number of milliseconds to keep a log file before deleting it (in milliseconds), If not set, the value in log.retention.minutes is used. If set to -1, no time limit is applied.',
      }),
    ),
  },
  { additionalProperties: false, title: 'Kafka broker configuration values' },
)

export const NvidiaMigProfileA3024gbSchema = t.UnionEnum(
  ['1g.6gb', '1g.6gb+me', '2g.12gb', '2g.12gb+me', '4g.24gb'],
  { default: undefined },
)

export const NvidiaMigProfileRtxpro600096gbSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const NvidiaMigProfileB300269gbSchema = t.UnionEnum(
  ['1g.34gb', '1g.34gb+me', '1g.67gb', '2g.67gb', '3g.135gb', '4g.135gb', '7g.269gb'],
  { default: undefined },
)

export const NvidiaMigProfilesSchema = t.Object(
  {
    'a30.24gb': t.Optional(NvidiaMigProfileA3024gbSchema),
    'rtxpro6000.96gb': t.Optional(NvidiaMigProfileRtxpro600096gbSchema),
    'b300.269gb': t.Optional(NvidiaMigProfileB300269gbSchema),
  },
  { description: 'Nvidia MIG Profiles enabled' },
)

export const DbaasExternalIntegrationSchema = t.Object(
  {
    description: t.String({ description: 'Description of the integration' }),
    'dest-endpoint-name': t.Optional(
      t.String({ description: 'External destination endpoint name' }),
    ),
    'dest-endpoint-id': t.Optional(t.String({ description: 'External destination endpoint id' })),
    'integration-id': t.Optional(
      t.String({ format: 'uuid', description: 'Endpoint integration UUID' }),
    ),
    status: t.Optional(t.String({ description: 'Integration status' })),
    'source-service-name': t.String({ description: 'DBaaS source service name' }),
    'source-service-type': DbaasServiceTypeNameSchema,
    type: EnumExternalEndpointTypesSchema,
  },
  { description: 'Integrations with other services' },
)

export const JsonSchemaPgSchema = t.Object(
  {
    track_activity_query_size: t.Optional(
      t.Integer({
        minimum: 1024,
        maximum: 10240,
        example: 1024,
        title: 'track_activity_query_size',
        description:
          'Specifies the number of bytes reserved to track the currently executing command for each active session. Changing this parameter causes a service restart.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        pattern: '^[\\w/]*$',
        maxLength: 64,
        example: 'Europe/Helsinki',
        title: 'timezone',
        description: 'PostgreSQL service timezone',
      }),
    ),
    track_io_timing: t.Optional(
      t.UnionEnum(['off', 'on'], {
        example: 'off',
        title: 'track_io_timing',
        description:
          'Enables timing of database I/O calls. The default is `off`. When on, it will repeatedly query the operating system for the current time, which may cause significant overhead on some platforms.',
        default: undefined,
      }),
    ),
    'pg_stat_monitor.pgsm_enable_query_plan': t.Optional(
      t.Boolean({
        example: false,
        title: 'pg_stat_monitor.pgsm_enable_query_plan',
        description:
          'Enables or disables query plan monitoring. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
      }),
    ),
    max_files_per_process: t.Optional(
      t.Integer({
        minimum: 1000,
        maximum: 4096,
        title: 'max_files_per_process',
        description:
          'PostgreSQL maximum number of files that can be open per process. The default is `1000` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    'pg_stat_monitor.pgsm_max_buckets': t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        example: 10,
        title: 'pg_stat_monitor.pgsm_max_buckets',
        description:
          'Sets the maximum number of buckets. Changing this parameter causes a service restart. Only available for PostgreSQL 13+.',
      }),
    ),
    io_max_concurrency: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 1024,
        title: 'io_max_concurrency',
        description:
          'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
        default: -1,
      }),
    ),
    wal: t.Optional(
      t.Object(
        {
          max_slot_wal_keep_size: t.Optional(
            t.Integer({
              minimum: -1,
              maximum: 2147483647,
              title: 'max_slot_wal_keep_size',
              description:
                'PostgreSQL maximum WAL size (MB) reserved for replication slots. If `-1` is specified, replication slots may retain an unlimited amount of WAL files. The default is `-1` (upstream default). wal_keep_size minimum WAL size setting takes precedence over this.',
            }),
          ),
          max_wal_senders: t.Optional(
            t.Integer({
              minimum: 20,
              maximum: 256,
              title: 'max_wal_senders',
              description:
                'PostgreSQL maximum WAL senders. The default is `20`. Changing this parameter causes a service restart.',
            }),
          ),
          wal_sender_timeout: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 10800000,
              title:
                'A value of 0 disables the timeout. Otherwise between 5000 and 10800000 millis',
              description:
                'Terminate replication connections that are inactive for longer than this amount of time, in milliseconds.',
            }),
          ),
          wal_writer_delay: t.Optional(
            t.Integer({
              minimum: 10,
              maximum: 200,
              example: 50,
              title: 'wal_writer_delay',
              description:
                'WAL flush interval in milliseconds. The default is `200`. Setting this parameter to a lower value may negatively impact performance.',
            }),
          ),
        },
        { title: 'Write-ahead log (WAL) settings' },
      ),
    ),
    default_toast_compression: t.Optional(
      t.UnionEnum(['lz4', 'pglz'], {
        example: 'lz4',
        title: 'default_toast_compression',
        description:
          'Specifies the default TOAST compression method for values of compressible columns. The default is `lz4`. Only available for PostgreSQL 14+.',
        default: undefined,
      }),
    ),
    deadlock_timeout: t.Optional(
      t.Integer({
        minimum: 500,
        maximum: 1800000,
        example: 1000,
        title: 'deadlock_timeout',
        description:
          'This is the amount of time, in milliseconds, to wait on a lock before checking to see if there is a deadlock condition. The default is `1000` (upstream default).',
      }),
    ),
    idle_in_transaction_session_timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 604800000,
        title: 'idle_in_transaction_session_timeout',
        description: 'Time out sessions with open transactions after this number of milliseconds',
      }),
    ),
    max_pred_locks_per_transaction: t.Optional(
      t.Integer({
        minimum: 64,
        maximum: 5120,
        title: 'max_pred_locks_per_transaction',
        description:
          'PostgreSQL maximum predicate locks per transaction. The default is `64` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    max_replication_slots: t.Optional(
      t.Integer({
        minimum: 8,
        maximum: 256,
        title: 'max_replication_slots',
        description:
          'PostgreSQL maximum replication slots. The default is `20`. Changing this parameter causes a service restart.',
      }),
    ),
    max_sync_workers_per_subscription: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 8,
        title: 'max_sync_workers_per_subscription',
        description:
          'Maximum number of synchronization workers per subscription. The default is `2`.',
      }),
    ),
    autovacuum: t.Optional(
      t.Object(
        {
          log_autovacuum_min_duration: t.Optional(
            t.Integer({
              minimum: -1,
              maximum: 2147483647,
              title: 'log_autovacuum_min_duration',
              description:
                'Causes each action executed by autovacuum to be logged if it ran for at least the specified number of milliseconds. Setting this to zero logs all autovacuum actions. Minus-one disables logging autovacuum actions. The default is `1000`.',
            }),
          ),
          autovacuum_vacuum_cost_limit: t.Optional(
            t.Integer({
              minimum: -1,
              maximum: 10000,
              title: 'autovacuum_vacuum_cost_limit',
              description:
                'Specifies the cost limit value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_limit value will be used. The default is `-1` (upstream default).',
            }),
          ),
          autovacuum_max_workers: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 20,
              title: 'autovacuum_max_workers',
              description:
                'Specifies the maximum number of autovacuum processes (other than the autovacuum launcher) that may be running at any one time. The default is `3`. Changing this parameter causes a service restart.',
            }),
          ),
          autovacuum_vacuum_threshold: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 2147483647,
              title: 'autovacuum_vacuum_threshold',
              description:
                'Specifies the minimum number of updated or deleted tuples needed to trigger a VACUUM in any one table. The default is `50`.',
            }),
          ),
          autovacuum_naptime: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 86400,
              title: 'autovacuum_naptime',
              description:
                'Specifies the minimum delay between autovacuum runs on any given database. The delay is measured in seconds. The default is `60`.',
            }),
          ),
          autovacuum_vacuum_scale_factor: t.Optional(
            t.Number({
              minimum: 0,
              maximum: 1,
              title: 'autovacuum_vacuum_scale_factor',
              description:
                'Specifies a fraction of the table size to add to autovacuum_vacuum_threshold when deciding whether to trigger a VACUUM (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
            }),
          ),
          autovacuum_vacuum_cost_delay: t.Optional(
            t.Integer({
              minimum: -1,
              maximum: 100,
              title: 'autovacuum_vacuum_cost_delay',
              description:
                'Specifies the cost delay value that will be used in automatic VACUUM operations. If `-1` is specified, the regular vacuum_cost_delay value will be used. The default is `2` (upstream default).',
            }),
          ),
          autovacuum_analyze_scale_factor: t.Optional(
            t.Number({
              minimum: 0,
              maximum: 1,
              title: 'autovacuum_analyze_scale_factor',
              description:
                'Specifies a fraction of the table size to add to autovacuum_analyze_threshold when deciding whether to trigger an ANALYZE (e.g. `0.2` for 20% of the table size). The default is `0.2`.',
            }),
          ),
          autovacuum_analyze_threshold: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 2147483647,
              title: 'autovacuum_analyze_threshold',
              description:
                'Specifies the minimum number of inserted, updated or deleted tuples needed to trigger an ANALYZE in any one table. The default is `50`.',
            }),
          ),
          autovacuum_freeze_max_age: t.Optional(
            t.Integer({
              minimum: 200000000,
              maximum: 1500000000,
              example: 200000000,
              title: 'autovacuum_freeze_max_age',
              description:
                "Specifies the maximum age (in transactions) that a table's pg_class.relfrozenxid field can attain before a VACUUM operation is forced to prevent transaction ID wraparound within the table. The system launches autovacuum processes to prevent wraparound even when autovacuum is otherwise disabled. Changing this parameter causes a service restart.",
            }),
          ),
        },
        { title: 'Autovacuum settings' },
      ),
    ),
    max_parallel_workers_per_gather: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 96,
        title: 'max_parallel_workers_per_gather',
        description:
          'Sets the maximum number of workers that can be started by a single Gather or Gather Merge node. The default is `2` (upstream default).',
      }),
    ),
    io_combine_limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 32,
        title: 'io_combine_limit',
        description:
          'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units. Version 17 and up only.',
        default: 16,
      }),
    ),
    password_encryption: t.Optional(
      t.Union([
        t.UnionEnum(['md5', 'scram-sha-256'], {
          example: 'scram-sha-256',
          title: 'password_encryption',
          description: 'Chooses the algorithm for encrypting passwords.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    io_workers: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 32,
        title: 'io_max_concurrency',
        description:
          'EXPERIMENTAL: Number of IO worker processes, for io_method=worker. Version 18 and up only. Changing this parameter causes a service restart.',
        default: 3,
      }),
    ),
    'pg_partman_bgw.interval': t.Optional(
      t.Integer({
        minimum: 3600,
        maximum: 604800,
        example: 3600,
        title: 'pg_partman_bgw.interval',
        description:
          "Sets the time interval in seconds to run pg_partman's scheduled tasks. The default is `3600`.",
      }),
    ),
    log_line_prefix: t.Optional(
      t.UnionEnum(
        [
          "'pid=%p,user=%u,db=%d,app=%a,client=%h '",
          "'pid=%p,user=%u,db=%d,app=%a,client=%h,txid=%x,qid=%Q '",
          "'%t [%p]: [%l-1] user=%u,db=%d,app=%a,client=%h '",
          "'%m [%p] %q[user=%u,db=%d,app=%a] '",
        ],
        {
          title: 'log_line_prefix',
          description: 'Choose from one of the available log formats.',
          default: undefined,
        },
      ),
    ),
    log_temp_files: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 2147483647,
        title: 'log_temp_files',
        description:
          'Log statements for each temporary file created larger than this number of kilobytes, -1 disables',
      }),
    ),
    max_locks_per_transaction: t.Optional(
      t.Integer({
        minimum: 64,
        maximum: 6400,
        title: 'max_locks_per_transaction',
        description:
          'PostgreSQL maximum locks per transaction. Changing this parameter causes a service restart.',
      }),
    ),
    track_commit_timestamp: t.Optional(
      t.UnionEnum(['off', 'on'], {
        example: 'off',
        title: 'track_commit_timestamp',
        description:
          'Record commit time of transactions. Changing this parameter causes a service restart.',
        default: undefined,
      }),
    ),
    track_functions: t.Optional(
      t.UnionEnum(['all', 'pl', 'none'], {
        title: 'track_functions',
        description: 'Enables tracking of function call counts and time used.',
        default: undefined,
      }),
    ),
    io_max_combine_limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        title: 'io_max_combine_limit',
        description:
          'EXPERIMENTAL: Controls the largest I/O size in operations that combine I/O in 8kB units, and silently limits the user-settable parameter io_combine_limit. Version 18 and up only. Changing this parameter causes a service restart.',
        default: 16,
      }),
    ),
    io_method: t.Optional(
      t.UnionEnum(['worker', 'sync', 'io_uring'], {
        title: 'io_method',
        description:
          'EXPERIMENTAL: Controls the maximum number of I/O operations that one process can execute simultaneously. Version 18 and up only. Changing this parameter causes a service restart.',
        default: 'worker',
      }),
    ),
    max_stack_depth: t.Optional(
      t.Integer({
        minimum: 2097152,
        maximum: 6291456,
        title: 'max_stack_depth',
        description:
          'Maximum depth of the stack in bytes. The default is `2097152` (upstream default).',
      }),
    ),
    max_parallel_workers: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 96,
        title: 'max_parallel_workers',
        description:
          'Sets the maximum number of workers that the system can support for parallel queries. The default is `8` (upstream default).',
      }),
    ),
    'pg_partman_bgw.role': t.Optional(
      t.String({
        pattern: '^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$',
        maxLength: 64,
        example: 'myrolename',
        title: 'pg_partman_bgw.role',
        description: "Controls which role to use for pg_partman's scheduled background tasks.",
      }),
    ),
    max_logical_replication_workers: t.Optional(
      t.Integer({
        minimum: 4,
        maximum: 256,
        title: 'max_logical_replication_workers',
        description:
          'PostgreSQL maximum logical replication workers (taken from the pool of max_parallel_workers). The default is `4` (upstream default). Changing this parameter causes a service restart.',
      }),
    ),
    max_prepared_transactions: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        title: 'max_prepared_transactions',
        description:
          'PostgreSQL maximum prepared transactions. The default is `0`. Changing this parameter causes a service restart.',
      }),
    ),
    max_worker_processes: t.Optional(
      t.Integer({
        minimum: 8,
        maximum: 288,
        title: 'max_worker_processes',
        description:
          'Sets the maximum number of background processes that the system can support. The default is `8`. Changing this parameter causes a service restart.',
      }),
    ),
    'pg_stat_statements.track': t.Optional(
      t.UnionEnum(['all', 'top', 'none'], {
        title: 'pg_stat_statements.track',
        description:
          'Controls which statements are counted. Specify top to track top-level statements (those issued directly by clients), all to also track nested statements (such as statements invoked within functions), or none to disable statement statistics collection. The default is `top`.',
        default: undefined,
      }),
    ),
    temp_file_limit: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 2147483647,
        example: 5000000,
        title: 'temp_file_limit',
        description: 'PostgreSQL temporary file limit in KiB, -1 for unlimited',
      }),
    ),
    log_error_verbosity: t.Optional(
      t.UnionEnum(['TERSE', 'DEFAULT', 'VERBOSE'], {
        title: 'log_error_verbosity',
        description:
          'Controls the amount of detail written in the server log for each message that is logged.',
        default: undefined,
      }),
    ),
    log_min_duration_statement: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 86400000,
        title: 'log_min_duration_statement',
        description:
          'Log statements that take more than this number of milliseconds to run, -1 disables',
      }),
    ),
    max_standby_streaming_delay: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 43200000,
        title: 'max_standby_streaming_delay',
        description:
          'Max standby streaming delay in milliseconds. The default is `30000` (upstream default).',
      }),
    ),
    jit: t.Optional(
      t.Boolean({
        example: true,
        title: 'jit',
        description: 'Controls system-wide use of Just-in-Time Compilation (JIT).',
      }),
    ),
    max_standby_archive_delay: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 43200000,
        title: 'max_standby_archive_delay',
        description:
          'Max standby archive delay in milliseconds. The default is `30000` (upstream default).',
      }),
    ),
    'bg-writer': t.Optional(
      t.Object(
        {
          bgwriter_delay: t.Optional(
            t.Integer({
              minimum: 10,
              maximum: 10000,
              example: 200,
              title: 'bgwriter_delay',
              description:
                'Specifies the delay between activity rounds for the background writer in milliseconds. The default is `200`.',
            }),
          ),
          bgwriter_flush_after: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 2048,
              example: 512,
              title: 'bgwriter_flush_after',
              description:
                'Whenever more than bgwriter_flush_after bytes have been written by the background writer, attempt to force the OS to issue these writes to the underlying storage. Specified in kilobytes. Setting of 0 disables forced writeback. The default is `512`.',
            }),
          ),
          bgwriter_lru_maxpages: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 1073741823,
              example: 100,
              title: 'bgwriter_lru_maxpages',
              description:
                'In each round, no more than this many buffers will be written by the background writer. Setting this to zero disables background writing. The default is `100`.',
            }),
          ),
          bgwriter_lru_multiplier: t.Optional(
            t.Number({
              minimum: 0,
              maximum: 10,
              example: 2,
              title: 'bgwriter_lru_multiplier',
              description:
                'The average recent need for new buffers is multiplied by bgwriter_lru_multiplier to arrive at an estimate of the number that will be needed during the next round, (up to bgwriter_lru_maxpages). 1.0 represents a “just in time” policy of writing exactly the number of buffers predicted to be needed. Larger values provide some cushion against spikes in demand, while smaller values intentionally leave writes to be done by server processes. The default is `2.0`.',
            }),
          ),
        },
        { title: 'Background (BG) writer settings' },
      ),
    ),
  },
  { additionalProperties: false, title: 'postgresql.conf configuration values' },
)

export const DnsDomainSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'DNS domain ID', readOnly: true }),
    ),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'DNS domain creation date', readOnly: true }),
    ),
    'unicode-name': t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'DNS domain unicode name' }),
    ),
  },
  { description: 'DNS domain' },
)

export const SksKubeconfigRequestSchema = t.Object(
  {
    ttl: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
      }),
    ),
    user: t.String({
      description:
        'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
    }),
    groups: t.Array(t.String(), {
      description:
        'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
    }),
  },
  { description: 'Kubeconfig request for a SKS cluster' },
)

export const JsonSchemaMysqlSchema = t.Object(
  {
    net_write_timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 3600,
        example: 30,
        title: 'net_write_timeout',
        description:
          'The number of seconds to wait for a block to be written to a connection before aborting the write.',
      }),
    ),
    internal_tmp_mem_storage_engine: t.Optional(
      t.UnionEnum(['TempTable', 'MEMORY'], {
        example: 'TempTable',
        title: 'internal_tmp_mem_storage_engine',
        description: 'The storage engine for in-memory internal temporary tables.',
        default: undefined,
      }),
    ),
    sql_mode: t.Optional(
      t.String({
        pattern: '^[A-Z_]*(,[A-Z_]+)*$',
        maxLength: 1024,
        example: 'ANSI,TRADITIONAL',
        title: 'sql_mode',
        description:
          'Global SQL mode. Set to empty to use MySQL server defaults. When creating a new service and not setting this field Aiven default SQL mode (strict, SQL standard compliant) will be assigned.',
      }),
    ),
    information_schema_stats_expiry: t.Optional(
      t.Integer({
        minimum: 900,
        maximum: 31536000,
        example: 86400,
        title: 'information_schema_stats_expiry',
        description: 'The time, in seconds, before cached statistics expire',
      }),
    ),
    sort_buffer_size: t.Optional(
      t.Integer({
        minimum: 32768,
        maximum: 1073741824,
        example: 262144,
        title: 'sort_buffer_size',
        description:
          'Sort buffer size in bytes for ORDER BY optimization. Default is 262144 (256K)',
      }),
    ),
    innodb_thread_concurrency: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1000,
        example: 10,
        title: 'innodb_thread_concurrency',
        description:
          'Defines the maximum number of threads permitted inside of InnoDB. Default is 0 (infinite concurrency - no limit)',
      }),
    ),
    innodb_write_io_threads: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 64,
        example: 10,
        title: 'innodb_write_io_threads',
        description:
          'The number of I/O threads for write operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
      }),
    ),
    innodb_ft_min_token_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 16,
        example: 3,
        title: 'innodb_ft_min_token_size',
        description:
          'Minimum length of words that are stored in an InnoDB FULLTEXT index. Changing this parameter will lead to a restart of the MySQL service.',
      }),
    ),
    innodb_change_buffer_max_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 50,
        example: 30,
        title: 'innodb_change_buffer_max_size',
        description:
          'Maximum size for the InnoDB change buffer, as a percentage of the total size of the buffer pool. Default is 25',
      }),
    ),
    innodb_flush_neighbors: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2,
        example: 0,
        title: 'innodb_flush_neighbors',
        description:
          'Specifies whether flushing a page from the InnoDB buffer pool also flushes other dirty pages in the same extent (default is 1): 0 - dirty pages in the same extent are not flushed, 1 - flush contiguous dirty pages in the same extent, 2 - flush dirty pages in the same extent',
      }),
    ),
    tmp_table_size: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 1073741824,
        example: 16777216,
        title: 'tmp_table_size',
        description:
          'Limits the size of internal in-memory tables. Also set max_heap_table_size. Default is 16777216 (16M)',
      }),
    ),
    slow_query_log: t.Optional(
      t.Boolean({
        example: true,
        title: 'slow_query_log',
        description:
          'Slow query log enables capturing of slow queries. Setting slow_query_log to false also truncates the mysql.slow_log table. Default is off',
      }),
    ),
    connect_timeout: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 3600,
        example: 10,
        title: 'connect_timeout',
        description:
          'The number of seconds that the mysqld server waits for a connect packet before responding with Bad handshake',
      }),
    ),
    log_output: t.Optional(
      t.UnionEnum(['INSIGHTS', 'INSIGHTS,TABLE', 'NONE', 'TABLE'], {
        example: 'INSIGHTS',
        title: 'log_output',
        description:
          'The slow log output destination when slow_query_log is ON. To enable MySQL AI Insights, choose INSIGHTS. To use MySQL AI Insights and the mysql.slow_log table at the same time, choose INSIGHTS,TABLE. To only use the mysql.slow_log table, choose TABLE. To silence slow logs, choose NONE.',
        default: undefined,
      }),
    ),
    net_read_timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 3600,
        example: 30,
        title: 'net_read_timeout',
        description:
          'The number of seconds to wait for more data from a connection before aborting the read.',
      }),
    ),
    innodb_lock_wait_timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 3600,
        example: 50,
        title: 'innodb_lock_wait_timeout',
        description:
          'The length of time in seconds an InnoDB transaction waits for a row lock before giving up. Default is 120.',
      }),
    ),
    wait_timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483,
        example: 28800,
        title: 'wait_timeout',
        description:
          'The number of seconds the server waits for activity on a noninteractive connection before closing it.',
      }),
    ),
    innodb_rollback_on_timeout: t.Optional(
      t.Boolean({
        example: true,
        title: 'innodb_rollback_on_timeout',
        description:
          'When enabled a transaction timeout causes InnoDB to abort and roll back the entire transaction. Changing this parameter will lead to a restart of the MySQL service.',
      }),
    ),
    group_concat_max_len: t.Optional(
      t.Integer({
        minimum: 4,
        maximum: 18446744073709552000,
        example: 1024,
        title: 'group_concat_max_len',
        description:
          'The maximum permitted result length in bytes for the GROUP_CONCAT() function.',
      }),
    ),
    net_buffer_length: t.Optional(
      t.Integer({
        minimum: 1024,
        maximum: 1048576,
        example: 16384,
        title: 'net_buffer_length',
        description:
          'Start sizes of connection buffer and result buffer. Default is 16384 (16K). Changing this parameter will lead to a restart of the MySQL service.',
      }),
    ),
    innodb_print_all_deadlocks: t.Optional(
      t.Boolean({
        example: true,
        title: 'innodb_print_all_deadlocks',
        description:
          'When enabled, information about all deadlocks in InnoDB user transactions is recorded in the error log. Disabled by default.',
      }),
    ),
    innodb_online_alter_log_max_size: t.Optional(
      t.Integer({
        minimum: 65536,
        maximum: 1099511627776,
        example: 134217728,
        title: 'innodb_online_alter_log_max_size',
        description:
          'The upper limit in bytes on the size of the temporary log files used during online DDL operations for InnoDB tables.',
      }),
    ),
    interactive_timeout: t.Optional(
      t.Integer({
        minimum: 30,
        maximum: 604800,
        example: 3600,
        title: 'interactive_timeout',
        description:
          'The number of seconds the server waits for activity on an interactive connection before closing it.',
      }),
    ),
    innodb_log_buffer_size: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 4294967295,
        example: 16777216,
        title: 'innodb_log_buffer_size',
        description:
          'The size in bytes of the buffer that InnoDB uses to write to the log files on disk.',
      }),
    ),
    max_allowed_packet: t.Optional(
      t.Integer({
        minimum: 102400,
        maximum: 1073741824,
        example: 67108864,
        title: 'max_allowed_packet',
        description:
          'Size of the largest message in bytes that can be received by the server. Default is 67108864 (64M)',
      }),
    ),
    max_heap_table_size: t.Optional(
      t.Integer({
        minimum: 1048576,
        maximum: 1073741824,
        example: 16777216,
        title: 'max_heap_table_size',
        description:
          'Limits the size of internal in-memory tables. Also set tmp_table_size. Default is 16777216 (16M)',
      }),
    ),
    innodb_ft_server_stopword_table: t.Optional(
      t.Union([
        t.String({
          pattern: '^.+/.+$',
          maxLength: 1024,
          example: 'db_name/table_name',
          title: 'innodb_ft_server_stopword_table',
          description:
            'This option is used to specify your own InnoDB FULLTEXT index stopword list for all InnoDB tables.',
        }),
        t.Null(),
      ]),
    ),
    innodb_read_io_threads: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 64,
        example: 10,
        title: 'innodb_read_io_threads',
        description:
          'The number of I/O threads for read operations in InnoDB. Default is 4. Changing this parameter will lead to a restart of the MySQL service.',
      }),
    ),
    sql_require_primary_key: t.Optional(
      t.Boolean({
        example: true,
        title: 'sql_require_primary_key',
        description:
          'Require primary key to be defined for new tables or old tables modified with ALTER TABLE and fail if missing. It is recommended to always have primary keys because various functionality may break if any large table is missing them.',
      }),
    ),
    default_time_zone: t.Optional(
      t.String({
        pattern: '^([-+][\\d:]*|[\\w/]*)$',
        minLength: 2,
        maxLength: 100,
        example: '+03:00',
        title: 'default_time_zone',
        description:
          "Default server time zone as an offset from UTC (from -12:00 to +12:00), a time zone name, or 'SYSTEM' to use the MySQL server default.",
      }),
    ),
    long_query_time: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 3600,
        example: 10,
        title: 'long_query_time',
        description:
          'The slow_query_logs work as SQL statements that take more than long_query_time seconds to execute. Default is 10s',
      }),
    ),
  },
  { additionalProperties: false, title: 'mysql.conf configuration values' },
)

export const DbaasPgDatabaseNameSchema = t.String({ minLength: 1, maxLength: 63 })

export const DbaasPgTargetVersionsSchema = t.UnionEnum(['14', '17', '15', '18', '13', '16'], {
  default: undefined,
})

export const ZoneNameSchema = t.UnionEnum(
  ['ch-dk-2', 'de-muc-1', 'ch-gva-2', 'at-vie-1', 'de-fra-1', 'bg-sof-1', 'at-vie-2', 'hr-zag-1'],
  { default: undefined },
)

export const InstanceTypeSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Instance type ID', readOnly: true }),
    ),
    size: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Instance type size', readOnly: true, default: undefined },
      ),
    ),
    family: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Instance type family', readOnly: true, default: undefined },
      ),
    ),
    cpus: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'CPU count',
        readOnly: true,
      }),
    ),
    gpus: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'GPU count',
        readOnly: true,
      }),
    ),
    authorized: t.ReadonlyOptional(
      t.Boolean({ description: 'Requires authorization or publicly available', readOnly: true }),
    ),
    memory: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Available memory',
        readOnly: true,
      }),
    ),
    zones: t.ReadonlyOptional(
      t.Array(ZoneNameSchema, { description: 'Instance Type available zones', readOnly: true }),
    ),
  },
  { description: 'Compute instance type' },
)

export const JsonSchemaPgbouncerSchema = t.Object(
  {
    min_pool_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        example: 0,
        title:
          'Add more server connections to pool if below this number. Improves behavior when usual load comes suddenly back after period of total inactivity. The value is effectively capped at the pool size.',
        default: 0,
      }),
    ),
    ignore_startup_parameters: t.Optional(
      t.Array(t.UnionEnum(['extra_float_digits', 'search_path'], { default: undefined }), {
        maxItems: 32,
        example: ['extra_float_digits', 'search_path'],
        title: 'List of parameters to ignore when given in startup packet',
      }),
    ),
    server_lifetime: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 86400,
        example: 3600,
        title:
          'The pooler will close an unused server connection that has been connected longer than this. [seconds]',
        default: 3600,
      }),
    ),
    autodb_pool_mode: t.Optional(
      t.UnionEnum(['transaction', 'session', 'statement'], {
        example: 'session',
        title: 'PGBouncer pool mode',
        default: 'transaction',
      }),
    ),
    server_idle_timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 86400,
        example: 600,
        title:
          'If a server connection has been idle more than this many seconds it will be dropped. If 0 then timeout is disabled. [seconds]',
        default: 600,
      }),
    ),
    autodb_max_db_connections: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        example: 0,
        title:
          'Do not allow more than this many server connections per database (regardless of user). Setting it to 0 means unlimited.',
      }),
    ),
    max_prepared_statements: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 3000,
        example: 100,
        title:
          'PgBouncer tracks protocol-level named prepared statements related commands sent by the client in transaction and statement pooling modes when max_prepared_statements is set to a non-zero value. Setting it to 0 disables prepared statements. max_prepared_statements defaults to 100, and its maximum is 3000.',
        default: 100,
      }),
    ),
    server_reset_query_always: t.Optional(
      t.Boolean({
        example: false,
        title: 'Run server_reset_query (DISCARD ALL) in all pooling modes',
        default: false,
      }),
    ),
    autodb_pool_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10000,
        example: 0,
        title:
          "If non-zero then create automatically a pool of that size per user when a pool doesn't exist.",
        default: 0,
      }),
    ),
    autodb_idle_timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 86400,
        example: 3600,
        title:
          'If the automatically created database pools have been unused this many seconds, they are freed. If 0 then timeout is disabled. [seconds]',
        default: 3600,
      }),
    ),
  },
  {
    title: 'PGBouncer connection pooling settings',
    description: 'System-wide settings for pgbouncer.',
  },
)

export const IamServicePolicyRuleSchema = t.Object({
  action: t.Optional(t.UnionEnum(['allow', 'deny'], { default: undefined })),
  expression: t.Optional(t.String()),
  resources: t.Optional(t.Array(t.String())),
})

export const IamAssumeRolePolicySchema = t.Object(
  {
    rules: t.Optional(
      t.Array(IamServicePolicyRuleSchema, { description: 'IAM Assume Role Policy rules' }),
    ),
  },
  { description: 'Assume Role Policy' },
)

export const IamServicePolicySchema = t.Object({
  type: t.Optional(t.UnionEnum(['rules', 'allow', 'deny'], { default: undefined })),
  rules: t.Optional(t.Array(IamServicePolicyRuleSchema)),
})

export const IamPolicySchema = t.Object(
  {
    'default-service-strategy': t.UnionEnum(['allow', 'deny'], {
      description: 'IAM default service strategy',
      default: undefined,
    }),
    services: t.Record(t.String(), IamServicePolicySchema, { description: 'IAM services' }),
  },
  { description: 'Policy' },
)

export const IamRoleSchema = t.Object(
  {
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'IAM Role description' }),
    ),
    labels: t.Optional(LabelsSchema),
    permissions: t.Optional(
      t.Array(
        t.UnionEnum(['bypass-governance-retention', 'reset-iam-organization-policy'], {
          default: undefined,
        }),
        { uniqueItems: true, description: 'IAM Role permissions' },
      ),
    ),
    'assume-role-policy': t.Optional(IamAssumeRolePolicySchema),
    editable: t.Optional(t.Boolean({ description: 'IAM Role mutability' })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'IAM Role name' })),
    'max-session-ttl': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Maximum TTL requester is allowed to ask for when assuming a role',
      }),
    ),
    policy: t.Optional(IamPolicySchema),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'IAM Role ID', readOnly: true }),
    ),
  },
  { description: 'IAM Role' },
)

export const UserSchema = t.Object(
  {
    sso: t.Optional(t.Boolean({ description: 'SSO enabled' })),
    'two-factor-authentication': t.Optional(
      t.Boolean({ description: 'Two Factor Authentication enabled' }),
    ),
    email: t.Readonly(t.String({ description: 'User Email', readOnly: true })),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', description: 'User ID', readOnly: true })),
    role: IamRoleSchema,
    pending: t.ReadonlyOptional(
      t.Boolean({
        description: 'True if the user has not yet created an Exoscale account',
        readOnly: true,
      }),
    ),
  },
  { description: 'User' },
)

export const DbaasMysqlDatabaseNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const DbaasServiceMysqlSchema = t.Object({
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        uri: t.Optional(t.Array(t.String())),
        params: t.Optional(t.Array(t.Record(t.String(), t.String()))),
        standby: t.Optional(t.Array(t.String())),
      },
      { description: 'MySQL connection information properties' },
    ),
  ),
  'backup-schedule': t.Optional(
    t.Object(
      {
        'backup-hour': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 23,
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          }),
        ),
        'backup-minute': t.Optional(
          t.Integer({
            format: 'int64',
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
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  databases: t.Optional(
    t.Array(DbaasMysqlDatabaseNameSchema, { description: 'List of MySQL databases' }),
  ),
  'ip-filter': t.Optional(
    t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
  ),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        port: t.Integer({
          format: 'int64',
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
  'mysql-settings': t.Optional(JsonSchemaMysqlSchema),
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: t.Optional(t.String({ description: 'MySQL version' })),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  users: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
        authentication: t.Optional(t.String()),
      }),
      { description: 'List of service users' },
    ),
  ),
  'binlog-retention-period': t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description:
        'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
    }),
  ),
})

export const JsonSchemaKafkaRestSchema = t.Object(
  {
    producer_compression_type: t.Optional(
      t.UnionEnum(['gzip', 'snappy', 'lz4', 'zstd', 'none'], {
        title: 'producer.compression.type',
        description:
          "Specify the default compression type for producers. This configuration accepts the standard compression codecs ('gzip', 'snappy', 'lz4', 'zstd'). It additionally accepts 'none' which is the default and equivalent to no compression.",
        default: undefined,
      }),
    ),
    name_strategy_validation: t.Optional(
      t.Boolean({
        title: 'name.strategy.validation',
        description:
          'If true, validate that given schema is registered under expected subject name by the used name strategy when producing messages.',
        default: true,
      }),
    ),
    name_strategy: t.Optional(
      t.UnionEnum(['topic_name', 'record_name', 'topic_record_name'], {
        title: 'name.strategy',
        description: 'Name strategy to use when selecting subject for storing schemas',
        default: 'topic_name',
      }),
    ),
    consumer_enable_auto_commit: t.Optional(
      t.Boolean({
        title: 'consumer.enable.auto.commit',
        description:
          "If true the consumer's offset will be periodically committed to Kafka in the background",
        default: true,
      }),
    ),
    producer_acks: t.Optional(
      t.UnionEnum(['all', '-1', '0', '1'], {
        title: 'producer.acks',
        description:
          "The number of acknowledgments the producer requires the leader to have received before considering a request complete. If set to 'all' or '-1', the leader will wait for the full set of in-sync replicas to acknowledge the record.",
        default: '1',
      }),
    ),
    consumer_request_max_bytes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 671088640,
        title: 'consumer.request.max.bytes',
        description:
          'Maximum number of bytes in unencoded message keys and values by a single request',
        default: 67108864,
      }),
    ),
    producer_max_request_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        title: 'producer.max.request.size',
        description:
          'The maximum size of a request in bytes. Note that Kafka broker can also cap the record batch size.',
        default: 1048576,
      }),
    ),
    simpleconsumer_pool_size_max: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 250,
        title: 'simpleconsumer.pool.size.max',
        description: 'Maximum number of SimpleConsumers that can be instantiated per broker',
        default: 25,
      }),
    ),
    producer_linger_ms: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 5000,
        title: 'producer.linger.ms',
        description: 'Wait for up to the given delay to allow batching records together',
        default: 0,
      }),
    ),
    consumer_request_timeout_ms: t.Optional(
      t.UnionEnum([1000, 15000, 30000], {
        title: 'consumer.request.timeout.ms',
        description:
          'The maximum total time to wait for messages for a request if the maximum number of messages has not yet been reached',
        default: 1000,
      }),
    ),
  },
  { additionalProperties: false, title: 'Kafka REST configuration' },
)

export const EnumKafkaAuthMethodSchema = t.UnionEnum(['certificate', 'sasl'], {
  default: undefined,
})

export const DbaasServiceKafkaSchema = t.Object({
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'authentication-methods': t.Optional(
    t.Object(
      {
        certificate: t.Optional(
          t.Boolean({ description: 'Whether certificate/SSL authentication is enabled' }),
        ),
        sasl: t.Optional(t.Boolean({ description: 'Whether SASL authentication is enabled' })),
      },
      { description: 'Kafka authentication methods' },
    ),
  ),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        nodes: t.Optional(t.Array(t.String())),
        'access-cert': t.Optional(t.String()),
        'access-key': t.Optional(t.String()),
        'connect-uri': t.Optional(t.String()),
        'rest-uri': t.Optional(t.String()),
        'registry-uri': t.Optional(t.String()),
      },
      { description: 'Kafka connection information properties' },
    ),
  ),
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'kafka-rest-enabled': t.Optional(t.Boolean({ description: 'Whether Kafka REST is enabled' })),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  'kafka-connect-enabled': t.Optional(
    t.Boolean({ description: 'Whether Kafka Connect is enabled' }),
  ),
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  'ip-filter': t.Optional(
    t.Array(t.String(), {
      description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
    }),
  ),
  'schema-registry-settings': t.Optional(JsonSchemaSchemaRegistrySchema),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'kafka-rest-settings': t.Optional(JsonSchemaKafkaRestSchema),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  'kafka-connect-settings': t.Optional(JsonSchemaKafkaConnectSchema),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        'kafka-authentication-method': t.Optional(EnumKafkaAuthMethodSchema),
        port: t.Integer({
          format: 'int64',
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
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'kafka-settings': t.Optional(JsonSchemaKafkaSchema),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  'schema-registry-enabled': t.Optional(
    t.Boolean({ description: 'Whether Schema-Registry is enabled' }),
  ),
  version: t.Optional(t.String({ description: 'Kafka version' })),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  users: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
        'access-cert': t.Optional(t.String()),
        'access-cert-expiry': t.Optional(t.Date()),
        'access-key': t.Optional(t.String()),
      }),
      { description: 'List of service users' },
    ),
  ),
})

export const RouteSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Route ID' })),
    kind: t.Optional(
      t.UnionEnum(['Subnet', 'Vpc'], { description: 'Route kind', default: undefined }),
    ),
    description: t.Optional(t.String({ maxLength: 4096, description: 'Route description' })),
    destination: t.Optional(t.String({ description: 'Route destination CIDR' })),
    target: t.Optional(t.String({ description: 'Route target' })),
  },
  { description: 'Route' },
)

export const JsonSchemaValkeySchema = t.Object(
  {
    ssl: t.Optional(t.Boolean({ title: 'Require SSL to access Valkey', default: true })),
    lfu_log_factor: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        title: 'Counter logarithm factor for volatile-lfu and allkeys-lfu maxmemory-policies',
        default: 10,
      }),
    ),
    frequent_snapshots: t.Optional(
      t.Boolean({
        title: 'Frequent RDB snapshots',
        description:
          'When enabled, Valkey will create frequent local RDB snapshots. When disabled, Valkey will only take RDB snapshots when a backup is created, based on the backup schedule. This setting is ignored when `valkey_persistence` is set to `off`.',
        default: true,
      }),
    ),
    maxmemory_policy: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'noeviction',
            'allkeys-lru',
            'volatile-lru',
            'allkeys-random',
            'volatile-random',
            'volatile-ttl',
            'volatile-lfu',
            'allkeys-lfu',
          ],
          { title: 'Valkey maxmemory-policy', default: 'noeviction' },
        ),
        t.Null(),
      ]),
    ),
    io_threads: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 32,
        example: 1,
        title: 'Valkey IO thread count',
        description:
          'Set Valkey IO thread count. Changing this will cause a restart of the Valkey service.',
      }),
    ),
    lfu_decay_time: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 120,
        title: 'LFU maxmemory-policy counter decay time in minutes',
        default: 1,
      }),
    ),
    pubsub_client_output_buffer_limit: t.Optional(
      t.Integer({
        minimum: 32,
        maximum: 512,
        example: 64,
        title: 'Pub/sub client output buffer hard limit in MB',
        description:
          'Set output buffer limit for pub / sub clients in MB. The value is the hard limit, the soft limit is 1/4 of the hard limit. When setting the limit, be mindful of the available memory in the selected service plan.',
      }),
    ),
    active_expire_effort: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10,
        title: 'Active expire effort',
        description:
          'Valkey reclaims expired keys both when accessed and in the background. The background process scans for expired keys to free memory. Increasing the active-expire-effort setting (default 1, max 10) uses more CPU to reclaim expired keys faster, reducing memory usage but potentially increasing latency.',
        default: 1,
      }),
    ),
    notify_keyspace_events: t.Optional(
      t.String({
        pattern: '^[KEg\\$lshzxentdmA]*$',
        maxLength: 32,
        title: 'Set notify-keyspace-events option',
        default: '',
      }),
    ),
    persistence: t.Optional(
      t.UnionEnum(['off', 'rdb'], {
        title: 'Valkey persistence',
        description:
          "When persistence is 'rdb', Valkey does RDB dumps each 10 minutes if any key is changed. Also RDB dumps are done according to backup schedule for backup purposes. When persistence is 'off', no RDB dumps and backups are done, so data can be lost at any moment if service is restarted for any reason, or if service is powered off. Also service can't be forked.",
        default: undefined,
      }),
    ),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 31536000,
        title: 'Valkey idle connection timeout in seconds',
        default: 300,
      }),
    ),
    acl_channels_default: t.Optional(
      t.UnionEnum(['allchannels', 'resetchannels'], {
        title: 'Default ACL for pub/sub channels used when Valkey user is created',
        description:
          "Determines default pub/sub channels' ACL for new users if ACL is not supplied. When this option is not defined, all_channels is assumed to keep backward compatibility. This option doesn't affect Valkey configuration acl-pubsub-default.",
        default: undefined,
      }),
    ),
    number_of_databases: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        example: 16,
        title: 'Number of Valkey databases',
        description:
          'Set number of Valkey databases. Changing this will cause a restart of the Valkey service.',
      }),
    ),
  },
  { title: 'Valkey settings' },
)

export const DbaasEndpointExternalPrometheusOutputSchema = t.Object({
  name: t.Optional(t.String({ description: 'External integration endpoint name' })),
  type: t.Optional(EnumExternalEndpointTypesSchema),
  id: t.Optional(t.String({ format: 'uuid', description: 'External integration endpoint id' })),
  settings: t.Optional(
    t.Object(
      {
        'basic-auth-username': t.Optional(
          t.String({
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
})

export const DbaasUserPasswordSchema = t.String({ minLength: 8, maxLength: 256 })

export const KeyRotationConfigSchema = t.Object({
  'manual-count': t.Integer({
    maximum: 9007199254740991,
    description:
      "Total running tally of manual key rotation tasks executed by users over this key resource's lifecycle.",
  }),
  automatic: t.Boolean({
    description:
      'When set to true, dictates that the system automatically rotates material periodically.',
  }),
  'rotation-period': t.Integer({
    maximum: 9007199254740991,
    description:
      'The set frequency period (measured in days) for triggers monitoring auto-rotation loops.',
  }),
  'next-at': t.Date({
    description:
      'Scheduled deadline calculation pinpointing the next automated rotational iteration target date.',
  }),
})

export const DisableKmsKeyRotationResponseSchema = t.Object({ rotation: KeyRotationConfigSchema })

export const DbaasClickhouseRolePrivilegeSchema = t.Object({
  name: DbaasUserUsernameSchema,
  database: t.Optional(t.String({ description: 'Database' })),
  table: t.Optional(t.String({ description: 'Table' })),
  'grant-option': t.Optional(t.Boolean()),
  column: t.Optional(t.String({ description: 'Column' })),
  'is-partial-revoke': t.Optional(t.Boolean()),
})

export const ReplicaFailureSchema = t.Object({
  'attempted-watermark': t.Integer({
    maximum: 9007199254740991,
    description: 'The target sync sequence watermark that triggered the replication failure.',
  }),
  error: t.String({
    description:
      'A descriptive message containing error logs or system details regarding the sync failure.',
  }),
  'failed-at': t.Date({
    description: 'The UTC timestamp showing exactly when the replication sync window failed.',
  }),
})

export const EnvMetadataEntrySchema = t.Object({
  value: t.Optional(t.String({ description: 'Value' })),
  amount: t.Optional(t.Number({ description: 'Amount' })),
  unit: t.Optional(t.String({ description: 'Unit' })),
})

export const EnvProductSchema = t.Object({
  value: t.Optional(t.String({ description: 'Value' })),
  metadata: t.Optional(t.Array(EnvMetadataEntrySchema, { description: 'Metadata' })),
  impacts: t.Optional(t.Array(EnvImpactIndicatorSchema, { description: 'Impacts' })),
})

export const QuotaSchema = t.Object(
  {
    resource: t.Optional(t.String({ description: 'Resource Name' })),
    usage: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Resource Usage' }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Resource Limit. -1 for Unlimited',
      }),
    ),
  },
  { description: 'Organization Quota' },
)

export const SksAuditInitialBackoffSchema = t.String({ minLength: 1, maxLength: 10 })

export const DbaasPgPoolNameSchema = t.String({ minLength: 1, maxLength: 63 })

export const EnumDatadogSiteSchema = t.UnionEnum(
  [
    'us3.datadoghq.com',
    'ddog-gov.com',
    'datadoghq.eu',
    'us5.datadoghq.com',
    'ap1.datadoghq.com',
    'datadoghq.com',
  ],
  { default: undefined },
)

export const SksNodepoolTaintSchema = t.Object(
  {
    value: t.String({ minLength: 1, maxLength: 255, description: 'Nodepool taint value' }),
    effect: t.UnionEnum(['NoExecute', 'NoSchedule', 'PreferNoSchedule'], {
      description: 'Nodepool taint effect',
      default: undefined,
    }),
  },
  { description: 'Nodepool taint' },
)

export const DeployTargetSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Deploy Target ID' }),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Deploy Target name' })),
    type: t.Optional(
      t.UnionEnum(['edge', 'dedicated'], { description: 'Deploy Target type', default: undefined }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Deploy Target description' })),
  },
  { description: 'Deploy target' },
)

export const RevisionStampSchema = t.Object({
  at: t.Date({
    description: 'The timestamp recording exactly when this specific revision iteration occurred.',
  }),
  seq: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description:
      'Monotonically increasing sequencing value utilized for optimistic concurrency control locks.',
  }),
})

export const TemplateSchema = t.Object(
  {
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({
        description: 'Template with Qemu Guest Agent installed for application consistent snapshot',
      }),
    ),
    maintainer: t.ReadonlyOptional(
      t.String({ description: 'Template maintainer', readOnly: true }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Template description' })),
    'ssh-key-enabled': t.Optional(t.Boolean({ description: 'Enable SSH key-based login' })),
    family: t.ReadonlyOptional(t.String({ description: 'Template family', readOnly: true })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Template name' })),
    'default-user': t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Template default user' }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Template size',
      }),
    ),
    'password-enabled': t.Optional(t.Boolean({ description: 'Enable password-based login' })),
    build: t.ReadonlyOptional(t.String({ description: 'Template build', readOnly: true })),
    checksum: t.Optional(t.String({ description: 'Template MD5 checksum' })),
    'boot-mode': t.Optional(
      t.UnionEnum(['legacy', 'uefi'], {
        description: 'Boot mode (default: legacy)',
        default: undefined,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Template ID', readOnly: true }),
    ),
    zones: t.Optional(t.Array(ZoneNameSchema, { description: 'Zones availability' })),
    url: t.Optional(t.String({ description: 'Template source URL' })),
    version: t.ReadonlyOptional(t.String({ description: 'Template version', readOnly: true })),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Template creation date', readOnly: true }),
    ),
    visibility: t.ReadonlyOptional(
      t.UnionEnum(['private', 'public'], {
        description: 'Template visibility',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Instance template' },
)

export const SshKeySchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'SSH key name' })),
    fingerprint: t.ReadonlyOptional(
      t.String({ description: 'SSH key fingerprint', readOnly: true }),
    ),
  },
  { description: 'SSH key' },
)

export const SnapshotRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Snapshot ID' })) },
  { description: 'Snapshot reference' },
)

export const InstanceSchema = t.Object(
  {
    'application-consistent-snapshot-enabled': t.Optional(
      t.Boolean({
        description: 'Indicates if the instance will take application-consistent snapshots',
      }),
    ),
    'anti-affinity-groups': t.Optional(
      t.Array(AntiAffinityGroupRefSchema, { description: 'Instance Anti-affinity Groups' }),
    ),
    'public-ip-assignment': t.Optional(PublicIpAssignmentSchema),
    labels: t.Optional(LabelsSchema),
    'security-groups': t.Optional(
      t.Array(SecurityGroupRefSchema, { description: 'Instance Security Groups' }),
    ),
    'elastic-ips': t.Optional(t.Array(ElasticIpRefSchema, { description: 'Instance Elastic IPs' })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Instance name' })),
    'instance-type': t.Optional(InstanceTypeSchema),
    'private-networks': t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ format: 'uuid', description: 'Private Network ID' })),
            'mac-address': t.Optional(t.String({ description: 'Private Network MAC address' })),
          },
          { description: 'Private Network' },
        ),
        { description: 'Instance Private Networks' },
      ),
    ),
    template: t.Optional(TemplateSchema),
    state: t.ReadonlyOptional(InstanceStateSchema),
    'secureboot-enabled': t.Optional(
      t.Boolean({ description: 'Indicates if the instance has secure boot enabled' }),
    ),
    'ssh-key': t.Optional(SshKeySchema),
    'user-data': t.Optional(
      t.String({ minLength: 1, description: 'Instance Cloud-init user-data (base64 encoded)' }),
    ),
    'mac-address': t.ReadonlyOptional(
      t.String({ description: 'Instance MAC address', readOnly: true }),
    ),
    manager: t.ReadonlyOptional(ManagerSchema),
    'tpm-enabled': t.Optional(
      t.Boolean({ description: 'Indicates if the instance has tpm enabled' }),
    ),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    'ipv6-address': t.ReadonlyOptional(
      t.String({ description: 'Instance IPv6 address', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Instance ID', readOnly: true }),
    ),
    snapshots: t.Optional(t.Array(SnapshotRefSchema, { description: 'Instance Snapshots' })),
    'disk-size': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 10,
        maximum: 51200,
        description: 'Instance disk size in GiB',
      }),
    ),
    'disk-encrypted': t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates if the root volume of the instance is encrypted',
        readOnly: true,
      }),
    ),
    'ssh-keys': t.Optional(t.Array(SshKeySchema, { description: 'Instance SSH Keys' })),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Instance creation date', readOnly: true }),
    ),
    'public-ip': t.ReadonlyOptional(
      t.String({ format: 'ipv4', description: 'Instance public IPv4 address', readOnly: true }),
    ),
  },
  { description: 'Instance' },
)

export const SnapshotSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Snapshot ID', readOnly: true }),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Snapshot name' })),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Snapshot creation date', readOnly: true }),
    ),
    state: t.Optional(
      t.UnionEnum(
        ['snapshotting', 'deleted', 'exporting', 'ready', 'deleting', 'error', 'exported'],
        { description: 'Snapshot state', default: undefined },
      ),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 10,
        maximum: 51200,
        description: 'Snapshot size in GiB',
        readOnly: true,
      }),
    ),
    export: t.Optional(
      t.Object(
        {
          'presigned-url': t.Optional(
            t.String({ description: 'Exported snapshot disk file pre-signed URL' }),
          ),
          md5sum: t.Optional(t.String({ description: 'Exported snapshot disk file MD5 checksum' })),
        },
        { description: 'Exported snapshot information' },
      ),
    ),
    instance: t.Optional(InstanceSchema),
    'application-consistent': t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the snapshot was taken using an application-consistent method',
        readOnly: true,
      }),
    ),
  },
  { description: 'Snapshot' },
)

export const DbaasClickhouseGrantedRoleSchema = t.Object({
  name: t.String({ description: 'Granted role name' }),
  uuid: t.Optional(t.String()),
  'is-default': t.Optional(t.Boolean()),
  'with-admin-option': t.Optional(t.Boolean()),
})

export const DbaasClickhouseRoleSchema = t.Object({
  name: DbaasUserUsernameSchema,
  uuid: t.Optional(t.String()),
  privileges: t.Optional(t.Array(DbaasClickhouseRolePrivilegeSchema)),
  'granted-roles': t.Optional(t.Array(DbaasClickhouseGrantedRoleSchema)),
})

export const DbaasClickhouseRolesSchema = t.Object({
  roles: t.Optional(t.Array(DbaasClickhouseRoleSchema)),
})

export const ListVpcEntrySchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'VPC ID' })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'VPC name' })),
    description: t.Optional(t.String({ maxLength: 4096, description: 'VPC description' })),
    'created-at': t.Optional(t.Date({ description: 'VPC creation date' })),
    labels: t.Optional(LabelsSchema),
  },
  { description: 'VPC' },
)

export const DbaasEndpointRsyslogSecretsSchema = t.Object({
  ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
  cert: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded client certificate' })),
  key: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded client key' })),
})

export const DbaasUserKafkaSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'Kafka username' })),
    password: t.Optional(t.String({ description: 'Kafka password' })),
    'access-cert': t.Optional(t.String({ description: 'Kafka certificate' })),
    'access-cert-expiry': t.Optional(t.Date()),
    'access-key': t.Optional(t.String({ description: 'Kafka access key' })),
  },
  { description: 'Kafka User secrets' },
)

export const DbaasEndpointPrometheusSecretsSchema = t.Object({
  'basic-auth-password': t.Optional(
    t.String({
      minLength: 8,
      maxLength: 64,
      description: 'Prometheus basic authentication password',
    }),
  ),
})

export const IamApiKeySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'IAM API Key name' })),
    key: t.Optional(t.String({ description: 'IAM API Key' })),
    'role-id': t.Optional(t.String({ format: 'uuid', description: 'IAM API Key Role ID' })),
  },
  { description: 'IAM API Key' },
)

export const EventSchema = t.Object(
  {
    'iam-user': t.Optional(UserSchema),
    'request-id': t.Optional(t.String({ description: 'Operation unique identifier' })),
    'iam-role': t.Optional(IamRoleSchema),
    zone: t.Optional(t.String({ description: 'Operation targeted zone' })),
    'get-params': t.Optional(
      t.Object({}, { description: 'Query string parameters (free form map)' }),
    ),
    'body-params': t.Optional(t.Object({}, { description: 'Body parameters (free form map)' })),
    status: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Operation HTTP status',
      }),
    ),
    'source-ip': t.Optional(t.String({ description: 'Client IP address' })),
    'iam-api-key': t.Optional(IamApiKeySchema),
    uri: t.Optional(t.String({ description: 'Operation request URI' })),
    'elapsed-ms': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Operation processing time',
      }),
    ),
    timestamp: t.Optional(
      t.Date({ description: 'Time at which the event happened, millisecond resolution' }),
    ),
    'path-params': t.Optional(t.Object({}, { description: 'URI path parameters (free form map)' })),
    handler: t.Optional(t.String({ description: 'Operation handler name' })),
    message: t.Optional(t.String({ description: 'Operation message' })),
  },
  { description: 'A notable Mutation Event which happened on the infrastructure' },
)

export const ImpactBreakdownSchema = t.Object({
  impact: t.Record(t.String(), ImpactValueWithUnitSchema),
  zones: t.Record(t.String(), ZoneImpactSchema),
})

export const DbaasKafkaSchemaRegistryAclEntrySchema = t.Object({
  id: t.Optional(DbaasKafkaAclIdSchema),
  username: t.String({
    minLength: 1,
    maxLength: 64,
    description: 'Kafka username or username pattern',
  }),
  resource: t.String({
    minLength: 1,
    maxLength: 249,
    description: 'Kafka Schema Registry name or pattern',
  }),
  permission: t.UnionEnum(['schema_registry_read', 'schema_registry_write'], {
    description: 'Kafka Schema Registry permission',
    default: undefined,
  }),
})

export const EnumMysqlAuthenticationPluginSchema = t.UnionEnum(
  ['caching_sha2_password', 'mysql_native_password'],
  { default: undefined },
)

export const GenerateDataKeyResponseSchema = t.Object({
  plaintext: t.String({
    format: 'byte',
    description:
      'The Base64-encoded raw symmetric data key payload. Expose only securely during active application setups.',
  }),
  ciphertext: t.String({
    format: 'byte',
    description:
      'The identical symmetric data key, returned safely wrapped/encrypted using the designated root parent KMS key.',
  }),
})

export const AccessKeyOperationSchema = t.Object(
  {
    operation: t.Optional(t.String({ description: 'Name of the operation' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags associated with the operation' })),
  },
  { description: 'Access key operation' },
)

export const RevealAiApiKeyResponseSchema = t.Object(
  { value: t.String({ description: 'Plaintext AI API key value' }) },
  { description: 'Reveal AI API key response' },
)

export const AccessKeySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'IAM Access Key name' })),
    key: t.Optional(t.String({ description: 'IAM Access Key' })),
    secret: t.ReadonlyOptional(t.String({ description: 'IAM Access Key Secret', readOnly: true })),
    type: t.ReadonlyOptional(
      t.UnionEnum(['restricted', 'unrestricted'], {
        description: 'IAM Access Key type',
        readOnly: true,
        default: undefined,
      }),
    ),
    version: t.Optional(
      t.UnionEnum(['v2', 'v1'], { description: 'IAM Access Key version', default: undefined }),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'IAM Access Key tags' })),
    operations: t.Optional(t.Array(t.String(), { description: 'IAM Access Key operations' })),
    resources: t.Optional(
      t.Array(AccessKeyResourceSchema, { description: 'IAM Access Key Resources' }),
    ),
  },
  { description: 'IAM Access Key' },
)

export const DbaasClickhouseUserRoleSchema = t.Object({
  default: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  uuid: t.Optional(t.String({ format: 'uuid' })),
  'with-admin-option': t.Optional(t.Boolean()),
})

export const ListAiApiKeysResponseSchema = t.Object(
  { 'ai-api-keys': t.Array(ListAiApiKeysResponseEntrySchema) },
  {
    example: {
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
    description: 'List of AI API keys',
  },
)

export const DbaasClickhouseUserAclConfigSchema = t.Object({
  username: DbaasUserUsernameSchema,
  uuid: t.Optional(t.String({ format: 'uuid' })),
  roles: t.Optional(t.Array(DbaasClickhouseUserRoleSchema)),
  privileges: t.Optional(t.Array(DbaasClickhouseUserPrivilegeSchema)),
})

export const InstanceTypeEntrySchema = t.Object(
  {
    family: t.String({ description: 'GPU family name' }),
    authorized: t.Boolean({
      description: 'Whether this instance type is authorized based on server availability',
    }),
  },
  { description: 'Instance type with authorization status' },
)

export const ListAiInstanceTypesResponseSchema = t.Object(
  { 'instance-types': t.Array(InstanceTypeEntrySchema) },
  { description: 'List of available instance types with authorization status' },
)

export const DbaasEndpointOpensearchSecretsSchema = t.Object({
  ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
})

export const ErrorResponseSchema = t.Object(
  {
    type: t.String({
      format: 'uri-reference',
      description:
        'An absolute or relative URI reference pointing to human-readable documentation concerning the specific problem type encountered.',
    }),
    title: t.String({
      description:
        'A brief summary defining the class of failure, optimal for quick user interface groupings.',
    }),
    status: t.Integer({ minimum: 100, maximum: 599 }),
    detail: t.String({
      description:
        'A highly contextual, readable explanation breaking down explicitly what triggered this error scenario.',
    }),
  },
  { description: 'RFC 9457 Problem Details error response' },
)

export const JsonSchemaPglookoutSchema = t.Object(
  {
    max_failover_replication_time_lag: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 9223372036854776000,
        title: 'Max Failover Replication Time Lag',
        description:
          'Number of seconds of master unavailability before triggering database failover to standby',
        default: 60,
      }),
    ),
  },
  { title: 'PGLookout settings', description: 'System-wide settings for pglookout.' },
)

export const DbaasEndpointOpensearchInputUpdateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
      url: t.Optional(
        t.String({ minLength: 12, maxLength: 2048, description: 'OpenSearch connection URL' }),
      ),
      'index-prefix': t.Optional(
        t.String({
          pattern: '^[a-z0-9][a-z0-9-_.]+$',
          minLength: 1,
          maxLength: 1000,
          description: 'OpenSearch index prefix',
        }),
      ),
      'index-days-max': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 10000,
          description: 'Maximum number of days of logs to keep',
        }),
      ),
      timeout: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 10,
          maximum: 120,
          description: 'OpenSearch request timeout limit',
        }),
      ),
    }),
  ),
})

export const SuccessResponseSchema = t.Object({
  status: t.UnionEnum(['success', 'target-registered', 'already-applied'], { default: 'success' }),
})

export const OrgConsumptionQuotaResponseSchema = t.Object(
  {
    'quota-uom-per-minute': t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Per-org Unit Of Measurement (UOM) consumption quota response' },
)

export const SksAuditUpdateSchema = t.Object(
  {
    endpoint: t.Optional(SksAuditEndpointSchema),
    'bearer-token': t.Optional(SksAuditBearerTokenSchema),
    'initial-backoff': t.Optional(SksAuditInitialBackoffSchema),
    enabled: t.Optional(t.Boolean({ description: 'Enable or Disable Kubernetes Audit' })),
  },
  { description: 'Kubernetes Audit parameters' },
)

export const UpdateDeploymentRequestSchema = t.Object(
  {
    'inference-engine-version': t.Optional(InferenceEngineVersionSchema),
    name: t.Optional(t.String({ minLength: 1, description: 'Deployment name' })),
    'inference-engine-parameters': t.Optional(
      t.Array(t.String(), { description: 'Optional extra inference engine server CLI args' }),
    ),
  },
  { description: 'Update AI deployment' },
)

export const DbaasKafkaAclsSchema = t.Object({
  'topic-acl': t.Optional(t.Array(DbaasKafkaTopicAclEntrySchema)),
  'schema-registry-acl': t.Optional(t.Array(DbaasKafkaSchemaRegistryAclEntrySchema)),
})

export const RateLimitedSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'The error message' })),
    retry_after: t.Optional(
      t.Number({ description: 'The time in seconds to wait before the next request' }),
    ),
  },
  { description: 'Rate Limit' },
)

export const DbaasDatabaseNameSchema = t.String({ minLength: 1, maxLength: 40 })

export const EnumPgPoolModeSchema = t.UnionEnum(['transaction', 'statement', 'session'], {
  default: undefined,
})

export const DbaasPgPoolUsernameSchema = t.String({ minLength: 1, maxLength: 64 })

export const JsonSchemaTimescaledbSchema = t.Object(
  {
    max_background_workers: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 4096,
        example: 8,
        title: 'timescaledb.max_background_workers',
        description:
          'The number of background workers for timescaledb operations. You should configure this setting to the sum of your number of databases and the total number of concurrent background workers you want running at any given point in time. Changing this parameter causes a service restart.',
        default: 16,
      }),
    ),
  },
  {
    title: 'TimescaleDB extension configuration values',
    description: 'System-wide settings for the timescaledb extension',
  },
)

export const EnumPgSynchronousReplicationSchema = t.UnionEnum(['quorum', 'off'], {
  default: undefined,
})

export const DbaasServicePgSchema = t.Object({
  'pgbouncer-settings': t.Optional(JsonSchemaPgbouncerSchema),
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        uri: t.Optional(t.Array(t.String())),
        params: t.Optional(t.Array(t.Record(t.String(), t.String()))),
        standby: t.Optional(t.Array(t.String())),
        syncing: t.Optional(t.Array(t.String())),
      },
      { description: 'PG connection information properties' },
    ),
  ),
  'backup-schedule': t.Optional(
    t.Object(
      {
        'backup-hour': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 23,
            description:
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
          }),
        ),
        'backup-minute': t.Optional(
          t.Integer({
            format: 'int64',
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
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  'connection-pools': t.Optional(
    t.Array(
      t.Object({
        'connection-uri': t.String({ description: 'Connection URI for the DB pool' }),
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
  state: t.Optional(EnumServiceStateSchema),
  'timescaledb-settings': t.Optional(JsonSchemaTimescaledbSchema),
  databases: t.Optional(
    t.Array(DbaasDatabaseNameSchema, { description: 'List of PostgreSQL databases' }),
  ),
  'ip-filter': t.Optional(
    t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
  ),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  'pgaudit-settings': t.Optional(JsonSchemaPgauditSchema),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        port: t.Integer({
          format: 'int64',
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
  'synchronous-replication': t.Optional(EnumPgSynchronousReplicationSchema),
  'pglookout-settings': t.Optional(JsonSchemaPglookoutSchema),
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: t.Optional(t.String({ description: 'PostgreSQL version' })),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  'work-mem': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1024,
      description:
        'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
    }),
  ),
  'shared-buffers-percentage': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 20,
      maximum: 60,
      description:
        'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
    }),
  ),
  'pg-settings': t.Optional(JsonSchemaPgSchema),
  'max-connections': t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Maximum number of connections allowed to an instance',
    }),
  ),
  users: t.Optional(
    t.Array(
      t.Object(
        {
          type: t.String({ description: 'Account type' }),
          username: t.String({ description: 'Account username' }),
          password: t.Optional(
            t.String({
              description:
                'Account password. A missing field indicates a user overridden password.',
            }),
          ),
          'allow-replication': t.Optional(t.Boolean()),
        },
        { description: 'List of service users' },
      ),
      { description: 'List of service users' },
    ),
  ),
})

export const EncryptRequestSchema = t.Object({
  'encryption-context': t.Optional(
    t.Union([
      t.String({
        format: 'byte',
        description:
          'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
      }),
      t.Null(),
    ]),
  ),
  plaintext: t.String({
    format: 'byte',
    description: 'The Base64-encoded plaintext data you wish to encrypt.',
  }),
})

export const EnvImpactReportSchema = t.Object({
  metadata: t.Optional(t.Array(EnvMetadataEntrySchema, { description: 'Metadata' })),
  products: t.Optional(t.Array(EnvProductSchema, { description: 'Products' })),
})

export const SksOidcSchema = t.Object(
  {
    'client-id': t.String({ minLength: 1, maxLength: 255, description: 'OpenID client ID' }),
    'issuer-url': t.String({ minLength: 1, maxLength: 255, description: 'OpenID provider URL' }),
    'username-claim': t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'JWT claim to use as the user name' }),
    ),
    'username-prefix': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'Prefix prepended to username claims',
      }),
    ),
    'groups-claim': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: "JWT claim to use as the user's group",
      }),
    ),
    'groups-prefix': t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Prefix prepended to group claims' }),
    ),
    'required-claim': t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A key value map that describes a required claim in the ID Token',
      }),
    ),
  },
  { description: 'SKS Cluster OpenID config map' },
)

export const DbaasTaskSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  'create-time': t.Optional(t.Date()),
  result: t.Optional(t.String()),
  'result-codes': t.Optional(
    t.Array(t.Object({ code: t.Optional(t.String()), dbname: t.Optional(t.String()) })),
  ),
  success: t.Optional(t.Boolean()),
  'task-type': t.Optional(t.String()),
})

export const DbaasEndpointRsyslogOptionalFieldsSchema = t.Object({
  server: t.Optional(
    t.String({
      minLength: 4,
      maxLength: 255,
      description: 'Rsyslog server IP address or hostname',
    }),
  ),
  port: t.Optional(
    t.Integer({ format: 'int64', minimum: 1, maximum: 65535, description: 'Rsyslog server port' }),
  ),
  tls: t.Optional(t.Boolean({ description: 'Require TLS' })),
  format: t.Optional(EnumRsyslogFormatSchema),
  logline: t.Optional(
    t.String({
      pattern: '^[ -~\\t]+$',
      minLength: 1,
      maxLength: 512,
      description: 'Custom syslog message format',
    }),
  ),
  sd: t.Optional(
    t.String({ maxLength: 1024, description: 'Structured data block for log message' }),
  ),
  'max-message-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 2048,
      maximum: 2147483647,
      description: 'Rsyslog max message size',
    }),
  ),
})

export const OperationSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Operation ID', readOnly: true }),
    ),
    reason: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Operation failure reason', readOnly: true, default: undefined },
      ),
    ),
    reference: t.ReadonlyOptional(
      t.Object(
        {
          id: t.Optional(t.String({ format: 'uuid', description: 'Reference ID' })),
          link: t.ReadonlyOptional(
            t.String({ description: 'Link to the referenced resource', readOnly: true }),
          ),
          command: t.Optional(t.String({ description: 'Command name' })),
        },
        { description: 'Related resource reference', readOnly: true },
      ),
    ),
    message: t.ReadonlyOptional(t.String({ description: 'Operation message', readOnly: true })),
    state: t.ReadonlyOptional(
      t.UnionEnum(['failure', 'pending', 'success', 'timeout'], {
        description: 'Operation status',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Operation' },
)

export const IamApiKeyCreatedSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'IAM API Key name' })),
    key: t.Optional(t.String({ description: 'IAM API Key' })),
    secret: t.ReadonlyOptional(t.String({ description: 'IAM API Key Secret', readOnly: true })),
    'role-id': t.Optional(t.String({ format: 'uuid', description: 'IAM API Key Role ID' })),
  },
  { description: 'IAM API Key' },
)

export const GetDeploymentResponseSchema = t.Object(
  {
    'gpu-count': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Number of GPUs',
      }),
    ),
    'updated-at': t.ReadonlyOptional(t.Date({ description: 'Update time', readOnly: true })),
    'deployment-url': t.String({ description: 'Deployment inference endpoint URL' }),
    'service-level': t.Optional(t.String({ minLength: 1, description: 'Service level' })),
    'inference-engine-version': t.Optional(InferenceEngineVersionSchema),
    name: t.String({ minLength: 1, description: 'Deployment name' }),
    state: t.UnionEnum(
      ['ready', 'creating', 'preparing', 'error', 'deploying', 'scaling', 'updating'],
      { description: 'Deployment state', default: undefined },
    ),
    'gpu-type': t.Optional(t.String({ minLength: 1, description: 'GPU type family' })),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Deployment ID', readOnly: true }),
    ),
    replicas: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of replicas (>=0)',
      }),
    ),
    'state-details': t.Optional(t.String({ description: 'Deployment state details' })),
    'created-at': t.ReadonlyOptional(t.Date({ description: 'Creation time', readOnly: true })),
    visibility: t.UnionEnum(['public', 'private'], {
      description:
        "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
      default: undefined,
    }),
    'inference-engine-parameters': t.Optional(
      t.Array(t.String(), { description: 'Optional extra inference engine server CLI args' }),
    ),
    model: ModelRefSchema,
  },
  { description: 'AI deployment' },
)

export const ListRouteEntrySchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Route ID' })),
    kind: t.Optional(
      t.UnionEnum(['Subnet', 'Vpc'], { description: 'Route kind', default: undefined }),
    ),
    description: t.Optional(t.String({ maxLength: 4096, description: 'Route description' })),
    destination: t.Optional(t.String({ description: 'Route destination CIDR' })),
    target: t.Optional(t.String({ description: 'Route target' })),
  },
  { description: 'Route' },
)

export const LiveBalanceSchema = t.Object(
  {
    balance: t.ReadonlyOptional(
      t.Number({ description: 'Organization live balance', readOnly: true }),
    ),
    currency: t.ReadonlyOptional(
      t.String({ description: 'Organization currency', readOnly: true }),
    ),
  },
  { description: 'Live balance' },
)

export const ReplicaStateSchema = t.Object({
  zone: t.String({
    description: 'The destination target zone tracking this specific replica instance.',
  }),
  'last-applied-watermark': t.Integer({
    maximum: 9007199254740991,
    description:
      'The latest logical sequence number or state watermark successfully synced to this regional replica.',
  }),
  'last-failure': t.Optional(ReplicaFailureSchema),
})

export const ReverseDnsRecordSchema = t.Object({ 'domain-name': t.Optional(DomainNameSchema) })

export const EnumMigrationStatusSchema = t.UnionEnum(['running', 'syncing', 'failed', 'done'], {
  default: undefined,
})

export const DbaasMigrationStatusSchema = t.Object({
  error: t.Optional(t.String({ description: 'Error message in case that migration has failed' })),
  method: t.Optional(
    t.String({ description: 'Migration method. Empty in case of multiple methods or error' }),
  ),
  status: t.Optional(t.String({ description: 'Migration status' })),
  details: t.Optional(
    t.Array(
      t.Object({
        dbname: t.Optional(t.String({ description: 'Migrated db name' })),
        error: t.Optional(
          t.String({ description: 'Error message in case that migration has failed' }),
        ),
        method: t.Optional(t.String({ description: 'Migration method' })),
        status: t.Optional(EnumMigrationStatusSchema),
      }),
      { description: 'Migration status per database' },
    ),
  ),
})

export const ReEncryptResponseSchema = t.Object({
  ciphertext: t.String({
    format: 'byte',
    description:
      'The new Base64-encoded ciphertext block safely wrapped by the chosen destination key parameters.',
  }),
})

export const DecryptRequestSchema = t.Object({
  'encryption-context': t.Optional(
    t.Union([
      t.String({
        format: 'byte',
        description:
          'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
      }),
      t.Null(),
    ]),
  ),
  ciphertext: t.String({
    format: 'byte',
    description: 'The Base64-encoded ciphertext payload to be decrypted.',
  }),
})

export const UpdateAiApiKeyRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: "^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$",
        minLength: 1,
        maxLength: 50,
        description: 'Human-readable name for the AI API key',
      }),
    ),
    scope: t.Optional(
      t.String({
        description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
      }),
    ),
  },
  {
    minProperties: 1,
    description: 'Request to update an AI API key (at least one property required)',
  },
)

export const DbaasServiceThanosSchema = t.Object({
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        'query-frontend-uri': t.Optional(t.String()),
        'query-uri': t.Optional(t.String()),
        'receiver-remote-write-uri': t.Optional(t.String()),
        'ruler-uri': t.Optional(t.String()),
      },
      { description: 'Thanos connection information properties' },
    ),
  ),
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  'ip-filter': t.Optional(
    t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
  ),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        port: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 65535,
          description: 'Port number for connecting to the service component',
        }),
        route: EnumComponentRouteSchema,
        ssl: t.Optional(
          t.Boolean({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          }),
        ),
        usage: EnumComponentUsageSchema,
      }),
      { description: 'Service component information objects' },
    ),
  ),
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  'thanos-settings': t.Optional(JsonSchemaThanosSchema),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  users: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
      }),
      { description: 'List of service users' },
    ),
  ),
})

export const DbaasEndpointElasticsearchSchema = t.Object({
  url: t.String({ minLength: 12, maxLength: 2048, description: 'Elasticsearch connection URL' }),
  'index-prefix': t.String({
    pattern: '^[a-z0-9][a-z0-9-_.]+$',
    minLength: 1,
    maxLength: 1000,
    description: 'Elasticsearch index prefix',
  }),
  'index-days-max': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 10000,
      description: 'Maximum number of days of logs to keep',
    }),
  ),
  timeout: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 10,
      maximum: 120,
      description: 'Elasticsearch request timeout limit',
    }),
  ),
})

export const DbaasClickhouseUserRoleInputSchema = t.Object({
  uuid: t.String({ format: 'uuid', description: 'Role UUID' }),
})

export const DecryptResponseSchema = t.Object({
  plaintext: t.String({
    format: 'byte',
    description: 'The recovered Base64-encoded original plaintext payload.',
  }),
})

export const ScheduleKmsKeyDeletionRequestSchema = t.Object({
  'delay-days': t.Optional(
    t.Integer({
      minimum: 7,
      maximum: 30,
      description: 'Number of days to wait until deletion is final.',
      default: 30,
    }),
  ),
})

export const DbaasDatadogTagSchema = t.Object({
  comment: t.Optional(t.String({ maxLength: 1024, description: 'Optional tag explanation' })),
  tag: t.String({ minLength: 1, maxLength: 200, description: 'Tag value' }),
})

export const DbaasExternalEndpointDatadogOutputSchema = t.Object({
  name: t.Optional(t.String({ description: 'External integration endpoint name' })),
  type: t.Optional(EnumExternalEndpointTypesSchema),
  id: t.Optional(t.String({ format: 'uuid', description: 'External integration endpoint id' })),
  settings: t.Optional(
    t.Object(
      {
        site: t.Optional(EnumDatadogSiteSchema),
        'datadog-tags': t.Optional(
          t.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
        ),
        'disable-consumer-stats': t.Optional(
          t.Boolean({
            description:
              'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-check-instances': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 100,
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-stats-timeout': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 2,
            maximum: 300,
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
        ),
        'max-partition-contexts': t.Optional(
          t.Integer({
            format: 'int64',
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
})

export const EmptySchema = t.Object({}, { description: 'An empty map response' })

export const ListModelsResponseEntrySchema = t.Object(
  {
    'updated-at': t.Readonly(t.Date({ description: 'Update time', readOnly: true })),
    name: t.String({ minLength: 1, description: 'Model name' }),
    state: t.UnionEnum(['ready', 'creating', 'downloading', 'error', 'created'], {
      description: 'Model state',
      default: undefined,
    }),
    id: t.Readonly(t.String({ format: 'uuid', description: 'Model ID', readOnly: true })),
    'model-size': t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Model size in bytes',
    }),
    'created-at': t.Readonly(t.Date({ description: 'Creation time', readOnly: true })),
  },
  { description: 'AI model' },
)

export const ListModelsResponseSchema = t.Object(
  { models: t.Array(ListModelsResponseEntrySchema) },
  { description: 'AI model list' },
)

export const InstancePoolRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Instance Pool ID' })) },
  { description: 'Target Instance Pool' },
)

export const SosBucketUsageSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'SOS Bucket name' })),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'SOS Bucket creation date', readOnly: true }),
    ),
    'zone-name': t.ReadonlyOptional(ZoneNameSchema),
    size: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'SOS Bucket size in B',
        readOnly: true,
      }),
    ),
  },
  { description: 'SOS Bucket usage' },
)

export const KubeletImageGcSchema = t.Object(
  {
    'high-threshold': t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    ),
    'low-threshold': t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    ),
    'min-age': t.Optional(t.String()),
  },
  { description: 'Kubelet image GC options' },
)

export const DbaasEndpointDatadogInputCreateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      'datadog-api-key': t.String({
        pattern: '^[A-Za-z0-9]{1,256}$',
        minLength: 1,
        maxLength: 256,
        description: 'Datadog API key',
      }),
      site: EnumDatadogSiteSchema,
      'datadog-tags': t.Optional(
        t.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
      ),
      'disable-consumer-stats': t.Optional(
        t.Boolean({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-check-instances': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 100,
          description:
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-stats-timeout': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 2,
          maximum: 300,
          description:
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
        }),
      ),
      'max-partition-contexts': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 200,
          maximum: 200000,
          description:
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
        }),
      ),
    }),
  ),
})

export const CreateKmsKeyRequestSchema = t.Object({
  name: t.String({
    description:
      'A human-readable display name uniquely identifying the KMS key within the tenant space.',
  }),
  description: t.Optional(
    t.String({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  usage: t.Optional(t.Literal('encrypt-decrypt', { default: 'encrypt-decrypt' })),
  'multi-zone': t.Optional(
    t.Boolean({ description: 'True if this is a multi-zone key.', default: false }),
  ),
})

export const DbaasUserMysqlSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'MySQL username' })),
    password: t.Optional(t.String({ description: 'MySQL password' })),
  },
  { description: 'MySQL User secrets' },
)

export const ListDeploymentsResponseEntrySchema = t.Object(
  {
    'gpu-count': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Number of GPUs',
      }),
    ),
    'updated-at': t.ReadonlyOptional(t.Date({ description: 'Update time', readOnly: true })),
    'deployment-url': t.String({ description: 'Deployment inference endpoint URL' }),
    'service-level': t.Optional(t.String({ minLength: 1, description: 'Service level' })),
    name: t.String({ minLength: 1, description: 'Deployment name' }),
    state: t.UnionEnum(
      ['ready', 'creating', 'preparing', 'error', 'deploying', 'scaling', 'updating'],
      { description: 'Deployment state', default: undefined },
    ),
    'gpu-type': t.Optional(t.String({ minLength: 1, description: 'GPU type family' })),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Deployment ID', readOnly: true }),
    ),
    replicas: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of replicas (>=0)',
      }),
    ),
    'created-at': t.ReadonlyOptional(t.Date({ description: 'Creation time', readOnly: true })),
    visibility: t.UnionEnum(['public', 'private'], {
      description:
        "Deployment visibility: private for your organization's deployments, public for Exoscale Managed Inference deployments.",
      default: undefined,
    }),
    model: ModelRefSchema,
  },
  { description: 'AI deployment' },
)

export const DbaasEndpointElasticsearchSecretsSchema = t.Object({
  ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
})

export const NetworkingSchema = t.Object(
  {
    'cluster-cidr': t.Optional(
      t.String({
        description:
          'CIDR Range for Pods in cluster. This must not overlap with any IP ranges assigned to pods. Max of two, comma-separated, dual-stack CIDRs is allowed.\n              If not specified, defaults to 192.168.0.0/16.',
      }),
    ),
    'service-cluster-ip-range': t.Optional(
      t.String({
        description:
          'CIDR range for service cluster IPs. This must not overlap with any IP ranges assigned to nodes or pods. Max of two, comma-separated, dual-stack CIDRs is allowed. The IPv6 range must be no larger than a /108 (upstream Kubernetes apiserver limit).\n              If not specified, defaults to 10.96.0.0/12.',
      }),
    ),
    'node-cidr-mask-size-ipv4': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 24',
      }),
    ),
    'node-cidr-mask-size-ipv6': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description:
          'Mask size for node cidr in cluster. It must be larger than, and at most 16 bits longer than, the Pod CIDR subnet mask. Defaults to 64',
      }),
    ),
  },
  { description: 'EXPERIMENTAL: Cluster networking configuration.' },
)

export const DbaasUserGrafanaSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'Grafana username' })),
    password: t.Optional(t.String({ description: 'Grafana password' })),
  },
  { description: 'Grafana User secrets' },
)

export const SksClusterLabelsSchema = t.Record(t.String(), t.String())

export const SksNodepoolTaintsSchema = t.Record(t.String(), SksNodepoolTaintSchema)

export const SksNodepoolSchema = t.Object(
  {
    'anti-affinity-groups': t.Optional(
      t.Array(AntiAffinityGroupRefSchema, {
        maxItems: 8,
        uniqueItems: true,
        description: 'Nodepool Anti-affinity Groups',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 255, description: 'Nodepool description' })),
    'public-ip-assignment': t.Optional(
      t.UnionEnum(['inet4', 'dual'], {
        description:
          'Nodepool public IP assignment of the Instances:\n\n* IPv4 (`inet4`) addressing only;\n* IPv4 and IPv6 (`dual`) addressing.',
        default: undefined,
      }),
    ),
    labels: t.Optional(SksNodepoolLabelsSchema),
    taints: t.Optional(SksNodepoolTaintsSchema),
    'security-groups': t.Optional(
      t.Array(SecurityGroupRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Security Groups',
      }),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Nodepool name' })),
    'instance-type': t.Optional(InstanceTypeRefSchema),
    'private-networks': t.Optional(
      t.Array(PrivateNetworkRefSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Nodepool Private Networks',
      }),
    ),
    template: t.ReadonlyOptional(TemplateRefSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'renewing-token',
          'creating',
          'deleting',
          'running',
          'degraded',
          'scaling',
          'updating',
          'error',
        ],
        { description: 'Nodepool state', readOnly: true, default: undefined },
      ),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of instances',
      }),
    ),
    'kubelet-image-gc': t.Optional(KubeletImageGcSchema),
    'instance-pool': t.ReadonlyOptional(InstancePoolRefSchema),
    'instance-prefix': t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description:
          'The instances created by the Nodepool will be prefixed with this value (default: pool)',
      }),
    ),
    'deploy-target': t.Optional(DeployTargetRefSchema),
    addons: t.Optional(
      t.Array(t.Literal('storage-lvm'), { uniqueItems: true, description: 'Nodepool addons' }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Nodepool ID', readOnly: true }),
    ),
    'disk-size': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 20,
        maximum: 51200,
        description: 'Nodepool instances disk size in GiB',
      }),
    ),
    version: t.ReadonlyOptional(t.String({ description: 'Nodepool version', readOnly: true })),
    'nvidia-mig-profiles': t.Optional(NvidiaMigProfilesSchema),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Nodepool creation date', readOnly: true }),
    ),
  },
  { description: 'SKS Nodepool' },
)

export const SksAuditSchema = t.Object(
  {
    endpoint: t.Optional(SksAuditEndpointSchema),
    enabled: t.Optional(t.Boolean({ description: 'Enabled' })),
    'initial-backoff': t.Optional(SksAuditInitialBackoffSchema),
  },
  { description: 'Kubernetes Audit parameters' },
)

export const SksClusterSchema = t.Object(
  {
    description: t.Optional(t.String({ maxLength: 255, description: 'Cluster description' })),
    labels: t.Optional(SksClusterLabelsSchema),
    cni: t.Optional(
      t.UnionEnum(['calico', 'cilium'], { description: 'Cluster CNI', default: undefined }),
    ),
    'auto-upgrade': t.Optional(
      t.Boolean({
        description:
          'Enable auto upgrade of the control plane to the latest patch version available',
      }),
    ),
    oidc: t.Optional(SksOidcSchema),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Cluster name' })),
    'enable-operators-ca': t.Optional(
      t.Boolean({
        description:
          'Indicates whether to add operators certificate authority (CA) as part of trusted CAs for the API server.',
      }),
    ),
    'default-security-group-id': t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Cluster default Security Group ID',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Cluster state', readOnly: true, default: undefined },
      ),
    ),
    'enable-kube-proxy': t.Optional(
      t.Boolean({ description: 'Indicates whether to deploy the Kubernetes network proxy.' }),
    ),
    nodepools: t.ReadonlyOptional(
      t.Array(SksNodepoolSchema, {
        maxItems: 16,
        uniqueItems: true,
        description: 'Cluster Nodepools',
        readOnly: true,
      }),
    ),
    level: t.Optional(
      t.UnionEnum(['starter', 'pro'], { description: 'Cluster level', default: undefined }),
    ),
    'feature-gates': t.Optional(
      t.Array(t.String(), {
        description: 'A list of Kubernetes-only Alpha features to enable for API server component',
      }),
    ),
    addons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'exoscale-cloud-controller',
            'exoscale-container-storage-interface',
            'metrics-server',
            'karpenter',
          ],
          { default: undefined },
        ),
        { uniqueItems: true, description: 'Cluster addons' },
      ),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', description: 'Cluster ID', readOnly: true })),
    audit: t.Optional(SksAuditSchema),
    version: t.Optional(t.String({ description: 'Control plane Kubernetes version' })),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Cluster creation date', readOnly: true }),
    ),
    endpoint: t.ReadonlyOptional(t.String({ description: 'Cluster endpoint', readOnly: true })),
  },
  { description: 'SKS Cluster' },
)

export const DbaasValkeyUserSchema = t.Object({
  username: DbaasUserUsernameSchema,
  type: t.Optional(t.String()),
  'access-control': t.Optional(DbaasValkeyUserAccessControlSchema),
})

export const DbaasValkeyUsersSchema = t.Object({
  users: t.Optional(t.Array(DbaasValkeyUserSchema)),
})

export const BlockStorageVolumeRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'Block storage volume ID' })) },
  { description: 'Target block storage volume' },
)

export const ScaleDeploymentRequestSchema = t.Object(
  {
    replicas: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of replicas (>=0)',
    }),
  },
  { description: 'Scale AI deployment' },
)

export const DbaasIntegrationTypeSchema = t.Object({
  type: t.Optional(t.String({ description: 'The type of the integration.' })),
  'source-description': t.Optional(
    t.String({ description: 'The description of the source service types.' }),
  ),
  'source-service-types': t.Optional(
    t.Array(t.String(), {
      description: 'A list of the source service types the integration supports.',
    }),
  ),
  'dest-description': t.Optional(
    t.String({ description: 'The description of the destination service types.' }),
  ),
  'dest-service-types': t.Optional(
    t.Array(t.String(), {
      description: 'A list of the destination service types the integration supports.',
    }),
  ),
  settings: t.Optional(
    t.Object(
      {
        properties: t.Optional(t.Object({})),
        additionalProperties: t.Optional(t.Boolean()),
        type: t.Optional(t.String()),
        title: t.Optional(t.String()),
      },
      { description: 'A JSON schema of additional settings of the integration.' },
    ),
  ),
})

export const DbaasEndpointDatadogCommonSchema = t.Object({
  'datadog-tags': t.Optional(
    t.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
  ),
  'disable-consumer-stats': t.Optional(
    t.Boolean({
      description:
        'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
    }),
  ),
  'kafka-consumer-check-instances': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 100,
      description:
        'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
    }),
  ),
  'kafka-consumer-stats-timeout': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 2,
      maximum: 300,
      description:
        'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
    }),
  ),
  'max-partition-contexts': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 200,
      maximum: 200000,
      description:
        'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
    }),
  ),
})

export const KeyMaterialSchema = t.Object({
  version: t.Integer({
    maximum: 9007199254740991,
    description: 'The incremental index tracing internal key rotation cycles for the key material.',
  }),
  'created-at': t.Date({
    description:
      'The UTC date-time indicating when this particular generation of physical cryptographic material was seeded.',
  }),
  automatic: t.Boolean({
    description:
      'A boolean flag indicating whether this specific material version was created during an automated system rotation window.',
  }),
})

export const ListKmsKeysResponseEntrySchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': t.Optional(t.Date()),
  name: t.String({ description: 'The display name of the KMS key.' }),
  'multi-zone': t.Boolean({ description: 'True if this is a multi-zone key.' }),
  source: t.Literal('exoscale-kms'),
  usage: t.String({ description: 'The cryptographic operation constraints allowed on this key.' }),
  status: t.UnionEnum(['enabled', 'disabled', 'pending-deletion'], { default: undefined }),
  'status-since': t.Date({
    description: 'The precise time when the key entered its current configuration phase.',
  }),
  id: t.String({
    format: 'uuid',
    description: 'The globally unique identifier (UUID) tracking this key entity.',
  }),
  replicas: t.Optional(
    t.Array(t.String(), {
      description: 'Array tracking target zones currently maintaining copies of this item.',
    }),
  ),
  material: KeyMaterialSchema,
  'origin-zone': t.String({ description: 'The creation zone of the KMS key.' }),
  'created-at': t.Date({
    description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
  }),
})

export const RotateAiApiKeyResponseSchema = t.Object(
  { value: t.String({ description: 'Plaintext AI API key value' }) },
  { description: 'Rotate AI API key response' },
)

export const EnumIntegrationTypesSchema = t.UnionEnum(['datasource', 'logs', 'metrics'], {
  default: undefined,
})

export const DbaasIntegrationSettingsDatadogSchema = t.Object({
  'datadog-dbm-enabled': t.Optional(
    t.Boolean({
      description:
        'Database monitoring: view query metrics, explain plans, and execution details. Correlate queries with host metrics.',
    }),
  ),
  'datadog-pgbouncer-enabled': t.Optional(
    t.Boolean({
      description:
        'Integrate PgBouncer with Datadog to track connection pool metrics and monitor application traffic.',
    }),
  ),
})

export const DbaasServiceGrafanaSchema = t.Object({
  description: t.Optional(t.String({ description: 'DbaaS service description' })),
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        uri: t.Optional(t.String()),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
      },
      { description: 'Grafana connection information properties' },
    ),
  ),
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  'grafana-settings': t.Optional(JsonSchemaGrafanaSchema),
  'ip-filter': t.Optional(
    t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
  ),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        port: t.Integer({
          format: 'int64',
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
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: t.Optional(t.String({ description: 'Grafana version' })),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  users: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
      }),
      { description: 'List of service users' },
    ),
  ),
})

export const EnumOpensearchRulePermissionSchema = t.UnionEnum(
  ['admin', 'read', 'deny', 'readwrite', 'write'],
  { default: undefined },
)

export const SecurityGroupSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Security Group ID', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Security Group name' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Security Group description' }),
    ),
    'external-sources': t.Optional(
      t.Array(t.String(), { uniqueItems: true, description: 'Security Group external sources' }),
    ),
    rules: t.Optional(
      t.Array(SecurityGroupRuleSchema, {
        uniqueItems: true,
        description: 'Security Group rules',
        writeOnly: true,
      }),
    ),
  },
  { description: 'Security Group' },
)

export const ZoneSchema = t.Object(
  {
    name: t.ReadonlyOptional(ZoneNameSchema),
    'api-endpoint': t.ReadonlyOptional(
      t.String({ description: 'Zone API endpoint', readOnly: true }),
    ),
    'sos-endpoint': t.ReadonlyOptional(
      t.String({ description: 'Zone SOS endpoint', readOnly: true }),
    ),
  },
  { description: 'Zone' },
)

export const DbaasMysqlUserPasswordSchema = t.String({
  pattern: '^[a-zA-Z0-9!#%^*_+={}()<>|.,;~?-]+$',
  minLength: 8,
  maxLength: 256,
})

export const DbaasOpensearchAclConfigSchema = t.Object({
  acls: t.Optional(
    t.Array(
      t.Object({
        rules: t.Optional(
          t.Array(
            t.Object({
              index: t.String({ maxLength: 249, description: 'OpenSearch index pattern' }),
              permission: t.Optional(EnumOpensearchRulePermissionSchema),
            }),
          ),
        ),
        username: t.Optional(DbaasUserUsernameSchema),
      }),
      { description: 'List of OpenSearch ACLs' },
    ),
  ),
  'acl-enabled': t.Optional(
    t.Boolean({
      description:
        'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
    }),
  ),
  'extended-acl-enabled': t.Optional(
    t.Boolean({
      description:
        'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
    }),
  ),
})

export const DbaasEndpointDatadogInputUpdateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      'datadog-api-key': t.String({
        pattern: '^[A-Za-z0-9]{1,256}$',
        minLength: 1,
        maxLength: 256,
        description: 'Datadog API key',
      }),
      site: t.Optional(EnumDatadogSiteSchema),
      'datadog-tags': t.Optional(
        t.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
      ),
      'disable-consumer-stats': t.Optional(
        t.Boolean({
          description:
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-check-instances': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 100,
          description:
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
        }),
      ),
      'kafka-consumer-stats-timeout': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 2,
          maximum: 300,
          description:
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
        }),
      ),
      'max-partition-contexts': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 200,
          maximum: 200000,
          description:
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
        }),
      ),
    }),
  ),
})

export const IngestMeteringRequestSchema = t.Object(
  {
    'flush-id': t.String({
      format: 'uuid',
      description: 'UUID identifying this flush; used for idempotent deduplication',
    }),
    usage: t.Record(t.String(), ApiKeyUsageEntrySchema, {
      description:
        "Map of api-key-uuid to usage entry. Keys are API key UUIDs. Mirrors the router's in-memory accumulator structure directly.",
    }),
    timestamp: t.Date({
      description:
        'ISO-8601 UTC timestamp when the flush snapshot was created (truncated to minute boundary for bucketing)',
    }),
    'router-id': t.String({
      minLength: 1,
      description: 'Router instance identifier that produced this flush',
    }),
  },
  {
    description:
      "Router flush payload: the router's full in-memory usage map with flush identity fields",
  },
)

export const CreateAiApiKeyRequestSchema = t.Object(
  {
    name: t.String({
      pattern: "^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$",
      minLength: 1,
      maxLength: 50,
      description: 'Human-readable name for the AI API key',
    }),
    scope: t.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
  },
  { description: 'Request to create a new AI API key' },
)

export const IngestMeteringResponseSchema = t.Object(
  {
    duplicate: t.Optional(
      t.Boolean({ description: 'True if flush-id was already processed (idempotent retry)' }),
    ),
    upserted: t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of rows affected (inserted or updated) in usage_minutely; 0 if duplicate flush-id',
    }),
  },
  { description: 'Result of a metering ingest operation' },
)

export const DbaasEndpointDatadogSettingsSchema = t.Object({
  settings: t.Optional(
    t.Object(
      {
        site: t.Optional(EnumDatadogSiteSchema),
        'datadog-tags': t.Optional(
          t.Array(DbaasDatadogTagSchema, { description: 'Custom tags provided by user' }),
        ),
        'disable-consumer-stats': t.Optional(
          t.Boolean({
            description:
              'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-check-instances': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 100,
            description:
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          }),
        ),
        'kafka-consumer-stats-timeout': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 2,
            maximum: 300,
            description:
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          }),
        ),
        'max-partition-contexts': t.Optional(
          t.Integer({
            format: 'int64',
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
})

export const JsonSchemaOpensearchSchema = t.Object(
  {
    thread_pool_search_throttled_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        title: 'search_throttled thread pool size',
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_analyze_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        title: 'analyze thread pool size',
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_get_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        title: 'get thread pool size',
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_get_queue_size: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 2000,
        title: 'get thread pool queue size',
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    indices_memory_max_index_buffer_size: t.Optional(
      t.Integer({
        minimum: 3,
        maximum: 2048,
        title: 'indices.memory.max_index_buffer_size',
        description:
          "Absolute value. Default is unbound. Doesn't work without indices.memory.index_buffer_size. Maximum amount of heap used for query cache, an absolute indices.memory.index_buffer_size maximum hard limit.",
      }),
    ),
    indices_recovery_max_concurrent_file_chunks: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 5,
        title: 'indices.recovery.max_concurrent_file_chunks',
        description: 'Number of file chunks sent in parallel for each recovery. Defaults to 2.',
      }),
    ),
    indices_queries_cache_size: t.Optional(
      t.Integer({
        minimum: 3,
        maximum: 40,
        title: 'indices.queries.cache.size',
        description:
          'Percentage value. Default is 10%. Maximum amount of heap used for query cache. This is an expert setting. Too low value will decrease query performance and increase performance for other operations; too high value will cause issues with other OpenSearch functionality.',
      }),
    ),
    search_backpressure: t.Optional(
      t.Object(
        {
          mode: t.Optional(
            t.UnionEnum(['monitor_only', 'enforced', 'disabled'], {
              title: 'The search backpressure mode',
              description:
                'The search backpressure mode. Valid values are monitor_only, enforced, or disabled. Default is monitor_only',
              default: undefined,
            }),
          ),
          node_duress: t.Optional(
            t.Object(
              {
                cpu_threshold: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title:
                      'The CPU usage threshold (as a percentage) required for a node to be considered to be under duress',
                    description:
                      'The CPU usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.9',
                  }),
                ),
                heap_threshold: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title:
                      'The heap usage threshold (as a percentage) required for a node to be considered to be under duress',
                    description:
                      'The heap usage threshold (as a percentage) required for a node to be considered to be under duress. Default is 0.7',
                  }),
                ),
                num_successive_breaches: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    title:
                      'The number of successive limit breaches after which the node is considered to be under duress',
                    description:
                      'The number of successive limit breaches after which the node is considered to be under duress. Default is 3',
                  }),
                ),
              },
              { additionalProperties: false, title: 'Node duress settings' },
            ),
          ),
          search_shard_task: t.Optional(
            t.Object(
              {
                total_heap_percent_threshold: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search shard tasks before cancellation is applied',
                    description:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search shard tasks before cancellation is applied. Default is 0.5',
                  }),
                ),
                elapsed_time_millis_threshold: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    title:
                      'The elapsed time threshold (in milliseconds) required for a single search shard task before it is considered for cancellation',
                    description:
                      'The elapsed time threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 30000',
                  }),
                ),
                cancellation_rate: t.Optional(
                  t.Number({
                    minimum: 0,
                    title: 'The maximum number of tasks to cancel per millisecond of elapsed time.',
                    description:
                      'The maximum number of tasks to cancel per millisecond of elapsed time. Default is 0.003',
                  }),
                ),
                heap_variance: t.Optional(
                  t.Number({
                    minimum: 0,
                    title:
                      'The minimum variance required for a single search shard task’s heap usage compared to the rolling average of previously completed tasks before it is considered for cancellation',
                    description:
                      'The minimum variance required for a single search shard task’s heap usage compared to the rolling average of previously completed tasks before it is considered for cancellation. Default is 2.0',
                  }),
                ),
                heap_moving_average_window_size: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    title:
                      'The number of previously completed search shard tasks to consider when calculating the rolling average of heap usage',
                    description:
                      'The number of previously completed search shard tasks to consider when calculating the rolling average of heap usage. Default is 100',
                  }),
                ),
                cancellation_ratio: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title: 'The maximum number of tasks to cancel',
                    description:
                      'The maximum number of tasks to cancel, as a percentage of successful task completions. Default is 0.1',
                  }),
                ),
                heap_percent_threshold: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title:
                      'The heap usage threshold (as a percentage) required for a single search shard task before it is considered for cancellation',
                    description:
                      'The heap usage threshold (as a percentage) required for a single search shard task before it is considered for cancellation. Default is 0.5',
                  }),
                ),
                cpu_time_millis_threshold: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    title:
                      'The CPU usage threshold (in milliseconds) required for a single search shard task before it is considered for cancellation',
                    description:
                      'The CPU usage threshold (in milliseconds) required for a single search shard task before it is considered for cancellation. Default is 15000',
                  }),
                ),
                cancellation_burst: t.Optional(
                  t.Number({
                    minimum: 1,
                    title:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread',
                    description:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 10.0',
                  }),
                ),
              },
              { additionalProperties: false, title: 'Search shard settings' },
            ),
          ),
          search_task: t.Optional(
            t.Object(
              {
                total_heap_percent_threshold: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search tasks before cancellation is applied',
                    description:
                      'The heap usage threshold (as a percentage) required for the sum of heap usages of all search tasks before cancellation is applied. Default is 0.5',
                  }),
                ),
                elapsed_time_millis_threshold: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    title:
                      'The elapsed time threshold (in milliseconds) required for an individual parent task before it is considered for cancellation',
                    description:
                      'The elapsed time threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 45000',
                  }),
                ),
                cancellation_rate: t.Optional(
                  t.Number({
                    minimum: 0,
                    title:
                      'The maximum number of search tasks to cancel per millisecond of elapsed time',
                    description:
                      'The maximum number of search tasks to cancel per millisecond of elapsed time. Default is 0.003',
                  }),
                ),
                heap_variance: t.Optional(
                  t.Number({
                    minimum: 0,
                    title:
                      'The heap usage variance required for an individual parent task before it is considered for cancellation',
                    description:
                      'The heap usage variance required for an individual parent task before it is considered for cancellation. A task is considered for cancellation when taskHeapUsage is greater than or equal to heapUsageMovingAverage * variance. Default is 2.0',
                  }),
                ),
                heap_moving_average_window_size: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    title:
                      'The window size used to calculate the rolling average of the heap usage for the completed parent tasks',
                    description:
                      'The window size used to calculate the rolling average of the heap usage for the completed parent tasks. Default is 10',
                  }),
                ),
                cancellation_ratio: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title:
                      'The maximum number of search tasks to cancel, as a percentage of successful search task completions',
                    description:
                      'The maximum number of search tasks to cancel, as a percentage of successful search task completions. Default is 0.1',
                  }),
                ),
                heap_percent_threshold: t.Optional(
                  t.Number({
                    minimum: 0,
                    maximum: 1,
                    title:
                      'The heap usage threshold (as a percentage) required for an individual parent task before it is considered for cancellation',
                    description:
                      'The heap usage threshold (as a percentage) required for an individual parent task before it is considered for cancellation. Default is 0.2',
                  }),
                ),
                cpu_time_millis_threshold: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    title:
                      'The CPU usage threshold (in milliseconds) required for an individual parent task before it is considered for cancellation',
                    description:
                      'The CPU usage threshold (in milliseconds) required for an individual parent task before it is considered for cancellation. Default is 30000',
                  }),
                ),
                cancellation_burst: t.Optional(
                  t.Number({
                    minimum: 1,
                    title:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread',
                    description:
                      'The maximum number of search tasks to cancel in a single iteration of the observer thread. Default is 5.0',
                  }),
                ),
              },
              { additionalProperties: false, title: 'Search task settings' },
            ),
          ),
        },
        { additionalProperties: false, title: 'Search Backpressure Settings' },
      ),
    ),
    shard_indexing_pressure: t.Optional(
      t.Object(
        {
          primary_parameter: t.Optional(
            t.Object(
              {
                shard: t.Optional(
                  t.Object(
                    {
                      min_limit: t.Optional(
                        t.Number({
                          minimum: 0,
                          title: 'Shard min limit',
                          description:
                            'Specify the minimum assigned quota for a new shard in any role (coordinator, primary, or replica). Shard indexing backpressure increases or decreases this allocated quota based on the inflow of traffic for the shard. Default is 0.001',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                node: t.Optional(
                  t.Object(
                    {
                      soft_limit: t.Optional(
                        t.Number({
                          minimum: 0,
                          title: 'Node soft limit',
                          description:
                            'Define the percentage of the node-level memory threshold that acts as a soft indicator for strain on a node. Default is 0.7',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false, title: 'Primary parameter' },
            ),
          ),
          operating_factor: t.Optional(
            t.Object(
              {
                upper: t.Optional(
                  t.Number({
                    minimum: 0,
                    title: 'Upper occupancy limit of the allocated quota of memory for the shard',
                    description:
                      'Specify the upper occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is above this limit, shard indexing backpressure increases the current allocated memory for that shard. Default is 0.95',
                  }),
                ),
                optimal: t.Optional(
                  t.Number({
                    minimum: 0,
                    title: 'Optimal occupancy of the allocated quota of memory for the shard',
                    description:
                      'Specify the optimal occupancy of the allocated quota of memory for the shard. If the total memory usage of a shard is at this level, shard indexing backpressure doesn’t change the current allocated memory for that shard. Default is 0.85',
                  }),
                ),
                lower: t.Optional(
                  t.Number({
                    minimum: 0,
                    title: 'Lower occupancy limit of the allocated quota of memory for the shard',
                    description:
                      'Specify the lower occupancy limit of the allocated quota of memory for the shard. If the total memory usage of a shard is below this limit, shard indexing backpressure decreases the current allocated memory for that shard. Default is 0.75',
                  }),
                ),
              },
              { additionalProperties: false, title: 'Operating factor' },
            ),
          ),
          enforced: t.Optional(
            t.Boolean({
              title: 'Run shard indexing backpressure in shadow mode or enforced mode',
              description:
                'Run shard indexing backpressure in shadow mode or enforced mode. In shadow mode (value set as false), shard indexing backpressure tracks all granular-level metrics, but it doesn’t actually reject any indexing requests. In enforced mode (value set as true), shard indexing backpressure rejects any requests to the cluster that might cause a dip in its performance. Default is false',
            }),
          ),
          enabled: t.Optional(
            t.Boolean({
              title: 'Enable or disable shard indexing backpressure',
              description: 'Enable or disable shard indexing backpressure. Default is false',
            }),
          ),
        },
        { additionalProperties: false, title: 'Shard indexing back pressure settings' },
      ),
    ),
    knn_memory_circuit_breaker_enabled: t.Optional(
      t.Boolean({
        example: true,
        title: 'knn.memory.circuit_breaker.enabled',
        description: 'Enable or disable KNN memory circuit breaker. Defaults to true.',
      }),
    ),
    thread_pool_search_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        title: 'search thread pool size',
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    indices_memory_min_index_buffer_size: t.Optional(
      t.Integer({
        minimum: 3,
        maximum: 2048,
        title: 'indices.memory.min_index_buffer_size',
        description:
          "Absolute value. Default is 48mb. Doesn't work without indices.memory.index_buffer_size. Minimum amount of heap used for query cache, an absolute indices.memory.index_buffer_size minimal hard limit.",
      }),
    ),
    indices_recovery_max_bytes_per_sec: t.Optional(
      t.Integer({
        minimum: 40,
        maximum: 400,
        title: 'indices.recovery.max_bytes_per_sec',
        description:
          'Limits total inbound and outbound recovery traffic for each node. Applies to both peer recoveries as well as snapshot recoveries (i.e., restores from a snapshot). Defaults to 40mb',
      }),
    ),
    http_max_initial_line_length: t.Optional(
      t.Integer({
        minimum: 1024,
        maximum: 65536,
        example: 4096,
        title: 'http.max_initial_line_length',
        description: 'The max length of an HTTP URL, in bytes',
      }),
    ),
    enable_security_audit: t.Optional(
      t.Boolean({ example: true, title: 'Enable/Disable security audit', default: false }),
    ),
    thread_pool_write_queue_size: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 2000,
        title: 'write thread pool queue size',
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    script_max_compilations_rate: t.Optional(
      t.String({
        maxLength: 1024,
        example: '75/5m',
        title: 'Script max compilation rate - circuit breaker to prevent/minimize OOMs',
        description:
          'Script compilation circuit breaker limits the number of inline script compilations within a period of time. Default is use-context',
      }),
    ),
    search_max_buckets: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 1000000,
          example: 10000,
          title: 'search.max_buckets',
          description:
            'Maximum number of aggregation buckets allowed in a single response. OpenSearch default value is used when this is not defined.',
        }),
        t.Null(),
      ]),
    ),
    reindex_remote_whitelist: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.String({
              maxLength: 261,
              example: 'anotherservice.aivencloud.com:12398',
              title: 'Address (hostname:port or IP:port)',
            }),
            t.Null(),
          ]),
          {
            maxItems: 32,
            title: 'reindex_remote_whitelist',
            description:
              'Whitelisted addresses for reindexing. Changing this value will cause all OpenSearch instances to restart.',
          },
        ),
        t.Null(),
      ]),
    ),
    override_main_response_version: t.Optional(
      t.Boolean({
        example: true,
        title: 'compatibility.override_main_response_version',
        description:
          'Compatibility mode sets OpenSearch to report its version as 7.10 so clients continue to work. Default is false',
      }),
    ),
    http_max_header_size: t.Optional(
      t.Integer({
        minimum: 1024,
        maximum: 262144,
        example: 8192,
        title: 'http.max_header_size',
        description: 'The max size of allowed headers, in bytes',
      }),
    ),
    'email-sender': t.Optional(
      t.Object(
        {
          email_sender_name: t.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            maxLength: 40,
            example: 'alert-sender',
            title:
              'Sender name placeholder to be used in Opensearch Dashboards and Opensearch keystore',
            description:
              'This should be identical to the Sender name defined in Opensearch dashboards',
          }),
          email_sender_password: t.String({
            pattern: '^[^\\x00-\\x1F]+$',
            maxLength: 1024,
            example: 'very-secure-mail-password',
            title: 'Sender password for Opensearch alerts to authenticate with SMTP server',
            description: 'Sender password for Opensearch alerts to authenticate with SMTP server',
          }),
          email_sender_username: t.String({
            pattern: '^[^\\x00-\\x1F]+$',
            maxLength: 320,
            example: 'jane@example.com',
            title: 'Sender username for Opensearch alerts',
          }),
        },
        { title: 'Opensearch Email Sender Settings' },
      ),
    ),
    indices_fielddata_cache_size: t.Optional(
      t.Union([
        t.Integer({
          minimum: 3,
          maximum: 100,
          title: 'indices.fielddata.cache.size',
          description:
            'Relative amount. Maximum amount of heap memory used for field data cache. This is an expert setting; decreasing the value too much will increase overhead of loading field data; too much memory used for field data cache will decrease amount of heap available for other operations.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    action_destructive_requires_name: t.Optional(
      t.Union([
        t.Boolean({ example: true, title: 'Require explicit index names when deleting' }),
        t.Null(),
      ]),
    ),
    plugins_alerting_filter_by_backend_roles: t.Optional(
      t.Boolean({
        example: false,
        title: 'plugins.alerting.filter_by_backend_roles',
        description:
          'Enable or disable filtering of alerting by backend roles. Requires Security plugin. Defaults to false',
      }),
    ),
    indices_memory_index_buffer_size: t.Optional(
      t.Integer({
        minimum: 3,
        maximum: 40,
        title: 'indices.memory.index_buffer_size',
        description:
          'Percentage value. Default is 10%. Total amount of heap used for indexing buffer, before writing segments to disk. This is an expert setting. Too low value will slow down indexing; too high value will increase indexing performance but causes performance issues for query performance.',
      }),
    ),
    thread_pool_force_merge_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        title: 'force_merge thread pool size',
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    auth_failure_listeners: t.Optional(
      t.Object(
        {
          internal_authentication_backend_limiting: t.Optional(
            t.Object(
              {
                allowed_tries: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    example: 10,
                    title: 'internal_authentication_backend_limiting.allowed_tries',
                    description: 'The number of login attempts allowed before login is blocked',
                  }),
                ),
                authentication_backend: t.Optional(
                  t.Literal('internal', {
                    example: 'internal',
                    title: 'internal_authentication_backend_limiting.authentication_backend',
                    description: 'The internal backend. Enter `internal`',
                  }),
                ),
                block_expiry_seconds: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    example: 600,
                    title: 'internal_authentication_backend_limiting.block_expiry_seconds',
                    description:
                      'The duration of time that login remains blocked after a failed login',
                  }),
                ),
                max_blocked_clients: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    example: 100000,
                    title: 'internal_authentication_backend_limiting.max_blocked_clients',
                    description: 'The maximum number of blocked IP addresses',
                  }),
                ),
                max_tracked_clients: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    example: 100000,
                    title: 'internal_authentication_backend_limiting.max_tracked_clients',
                    description:
                      'The maximum number of tracked IP addresses that have failed login',
                  }),
                ),
                time_window_seconds: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    example: 3600,
                    title: 'internal_authentication_backend_limiting.time_window_seconds',
                    description:
                      'The window of time in which the value for `allowed_tries` is enforced',
                  }),
                ),
                type: t.Optional(
                  t.Literal('username', {
                    example: 'username',
                    title: 'internal_authentication_backend_limiting.type',
                    description: 'The type of rate limiting',
                  }),
                ),
              },
              { additionalProperties: false, title: 'Internal Authentication Backend Limiting' },
            ),
          ),
          ip_rate_limiting: t.Optional(
            t.Object(
              {
                allowed_tries: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 2147483647,
                    example: 10,
                    title: 'ip_rate_limiting.allowed_tries',
                    description: 'The number of login attempts allowed before login is blocked',
                  }),
                ),
                block_expiry_seconds: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 36000,
                    example: 600,
                    title: 'ip_rate_limiting.block_expiry_seconds',
                    description:
                      'The duration of time that login remains blocked after a failed login',
                  }),
                ),
                max_blocked_clients: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    example: 100000,
                    title: 'ip_rate_limiting.max_blocked_clients',
                    description: 'The maximum number of blocked IP addresses',
                  }),
                ),
                max_tracked_clients: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    example: 100000,
                    title: 'ip_rate_limiting.max_tracked_clients',
                    description:
                      'The maximum number of tracked IP addresses that have failed login',
                  }),
                ),
                time_window_seconds: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 36000,
                    example: 3600,
                    title: 'ip_rate_limiting.time_window_seconds',
                    description:
                      'The window of time in which the value for `allowed_tries` is enforced',
                  }),
                ),
                type: t.Optional(
                  t.Literal('ip', {
                    example: 'ip',
                    title: 'ip_rate_limiting.type',
                    description: 'The type of rate limiting',
                  }),
                ),
              },
              { additionalProperties: false, title: 'IP address rate limiting settings' },
            ),
          ),
        },
        { additionalProperties: false, title: 'Opensearch Security Plugin Settings' },
      ),
    ),
    'ism-history': t.Optional(
      t.Object(
        {
          ism_enabled: t.Boolean({
            example: true,
            title: 'Specifies whether ISM is enabled or not',
            default: true,
          }),
          ism_history_enabled: t.Optional(
            t.Boolean({
              example: true,
              title:
                'Specifies whether audit history is enabled or not. The logs from ISM are automatically indexed to a logs document.',
              default: true,
            }),
          ),
          ism_history_max_age: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 2147483647,
              example: 24,
              title: 'The maximum age before rolling over the audit history index in hours',
              default: 24,
            }),
          ),
          ism_history_max_docs: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 9223372036854776000,
              example: 2500000,
              title: 'The maximum number of documents before rolling over the audit history index.',
              default: 2500000,
            }),
          ),
          ism_history_rollover_check_period: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 2147483647,
              example: 8,
              title: 'The time between rollover checks for the audit history index in hours.',
              default: 8,
            }),
          ),
          ism_history_rollover_retention_period: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 2147483647,
              example: 30,
              title: 'How long audit history indices are kept in days.',
              default: 30,
            }),
          ),
        },
        { title: 'Opensearch ISM History Settings' },
      ),
    ),
    cluster_routing_allocation_node_concurrent_recoveries: t.Optional(
      t.Integer({
        minimum: 2,
        maximum: 16,
        title: 'Concurrent incoming/outgoing shard recoveries per node',
        description:
          'How many concurrent incoming/outgoing shard recoveries (normally replicas) are allowed to happen on a node. Defaults to 2.',
      }),
    ),
    thread_pool_analyze_queue_size: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 2000,
        title: 'analyze thread pool queue size',
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    action_auto_create_index_enabled: t.Optional(
      t.Boolean({
        example: false,
        title: 'action.auto_create_index',
        description: 'Explicitly allow or block automatic creation of indices. Defaults to true',
      }),
    ),
    http_max_content_length: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        title: 'http.max_content_length',
        description:
          'Maximum content length for HTTP requests to the OpenSearch HTTP API, in bytes.',
      }),
    ),
    thread_pool_write_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 128,
        title: 'write thread pool size',
        description:
          'Size for the thread pool. See documentation for exact details. Do note this may have maximum value depending on CPU count - value is automatically lowered if set to higher than maximum value.',
      }),
    ),
    thread_pool_search_queue_size: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 2000,
        title: 'search thread pool queue size',
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    knn_memory_circuit_breaker_limit: t.Optional(
      t.Integer({
        minimum: 3,
        maximum: 100,
        example: 50,
        title: 'knn.memory.circuit_breaker.limit',
        description:
          'Maximum amount of memory that can be used for KNN index. Defaults to 50% of the JVM heap size.',
      }),
    ),
    indices_query_bool_max_clause_count: t.Optional(
      t.Integer({
        minimum: 64,
        maximum: 4096,
        title: 'indices.query.bool.max_clause_count',
        description:
          'Maximum number of clauses Lucene BooleanQuery can have. The default value (1024) is relatively high, and increasing it may cause performance issues. Investigate other approaches first before increasing this value.',
      }),
    ),
    thread_pool_search_throttled_queue_size: t.Optional(
      t.Integer({
        minimum: 10,
        maximum: 2000,
        title: 'search_throttled thread pool queue size',
        description: 'Size for the thread pool queue. See documentation for exact details.',
      }),
    ),
    cluster_max_shards_per_node: t.Optional(
      t.Integer({
        minimum: 100,
        maximum: 10000,
        example: 1000,
        title: 'cluster.max_shards_per_node',
        description: 'Controls the number of shards allowed in the cluster per data node',
      }),
    ),
  },
  { additionalProperties: false, title: 'OpenSearch settings' },
)

export const DbaasServiceOpensearchSchema = t.Object({
  description: t.Optional(t.String({ description: 'DbaaS service description' })),
  'max-index-count': t.Optional(
    t.Union([
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Maximum number of indexes to keep before deleting the oldest one',
      }),
      t.Null(),
    ]),
  ),
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        uri: t.Optional(t.Array(t.String())),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
        'dashboard-uri': t.Optional(t.String()),
      },
      { description: 'Opensearch connection information properties' },
    ),
  ),
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  'keep-index-refresh-interval': t.Optional(
    t.Boolean({
      description:
        "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
    }),
  ),
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  'ip-filter': t.Optional(
    t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
  ),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        port: t.Integer({
          format: 'int64',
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
  'index-patterns': t.Optional(
    t.Array(
      t.Object({
        'max-index-count': t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Maximum number of indexes to keep',
            }),
            t.Null(),
          ]),
        ),
        'sorting-algorithm': t.Optional(
          t.UnionEnum(['alphabetical', 'creation_date'], {
            description: 'Deletion sorting algorithm',
            default: undefined,
          }),
        ),
        pattern: t.Optional(t.String({ maxLength: 1024, description: 'fnmatch pattern' })),
      }),
      {
        description:
          "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
      },
    ),
  ),
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'index-template': t.Optional(
    t.Object(
      {
        'mapping-nested-objects-limit': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 100000,
            description:
              'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
          }),
        ),
        'number-of-replicas': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 29,
            description: 'The number of replicas each primary shard has.',
          }),
        ),
        'number-of-shards': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 1024,
            description: 'The number of primary shards that an index should have.',
          }),
        ),
      },
      { description: 'Template settings for all new indexes' },
    ),
  ),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'opensearch-settings': t.Optional(JsonSchemaOpensearchSchema),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: t.Optional(t.String({ description: 'OpenSearch version' })),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  'opensearch-dashboards': t.Optional(
    t.Object(
      {
        'opensearch-request-timeout': t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 5000,
            maximum: 120000,
            description:
              'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
          }),
        ),
        enabled: t.Optional(
          t.Boolean({ description: 'Enable or disable OpenSearch Dashboards (default: true)' }),
        ),
        'max-old-space-size': t.Optional(
          t.Integer({
            format: 'int64',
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
  users: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
      }),
      { description: 'List of service users' },
    ),
  ),
})

export const GetAiApiKeyResponseSchema = t.Object(
  {
    'updated-at': t.Readonly(t.Date({ description: 'Last update timestamp', readOnly: true })),
    name: t.String({ description: 'Human-readable name for the AI API key' }),
    scope: t.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: t.Readonly(t.String({ format: 'uuid', description: 'AI API key ID', readOnly: true })),
    'org-uuid': t.Readonly(
      t.String({
        format: 'uuid',
        description: 'Organization UUID that owns this key',
        readOnly: true,
      }),
    ),
    'created-at': t.Readonly(t.Date({ description: 'Creation timestamp', readOnly: true })),
  },
  { description: 'Get AI API key response' },
)

export const EnumMasterLinkStatusSchema = t.UnionEnum(['up', 'down'], { default: undefined })

export const SksClusterRefSchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid', description: 'SKS cluster ID' })) },
  { description: 'SKS cluster reference' },
)

export const ListDeploymentsResponseSchema = t.Object(
  { deployments: t.Array(ListDeploymentsResponseEntrySchema) },
  { description: 'AI deployment list' },
)

export const AntiAffinityGroupSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Anti-affinity Group ID', readOnly: true }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'Anti-affinity Group name' }),
    ),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Anti-affinity Group description' }),
    ),
    instances: t.ReadonlyOptional(
      t.Array(InstanceSchema, { description: 'Anti-affinity Group instances', readOnly: true }),
    ),
  },
  { description: 'Anti-affinity Group' },
)

export const BlockStorageSnapshotSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Snapshot ID', readOnly: true }),
    ),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Snapshot name' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Snapshot size',
      }),
    ),
    'volume-size': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Original Volume size',
      }),
    ),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Snapshot creation date', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'partially-destroyed',
          'destroying',
          'creating',
          'created',
          'promoting',
          'error',
          'destroyed',
          'allocated',
        ],
        { description: 'Snapshot state', readOnly: true, default: undefined },
      ),
    ),
    labels: t.Optional(LabelsSchema),
    'block-storage-volume': t.Optional(BlockStorageVolumeRefSchema),
  },
  { description: 'Block storage snapshot' },
)

export const DbaasExternalEndpointRsyslogOutputSchema = t.Object({
  name: t.Optional(t.String({ description: 'External integration endpoint name' })),
  type: t.Optional(EnumExternalEndpointTypesSchema),
  id: t.Optional(t.String({ format: 'uuid', description: 'External integration endpoint id' })),
  settings: t.Optional(DbaasEndpointRsyslogOptionalFieldsSchema),
})

export const GetModelResponseSchema = t.Object(
  {
    'updated-at': t.Readonly(t.Date({ description: 'Update time', readOnly: true })),
    name: t.String({ minLength: 1, description: 'Model name' }),
    state: t.UnionEnum(['ready', 'creating', 'downloading', 'error', 'created'], {
      description: 'Model state',
      default: undefined,
    }),
    id: t.Readonly(t.String({ format: 'uuid', description: 'Model ID', readOnly: true })),
    'model-size': t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Model size in bytes',
    }),
    'created-at': t.Readonly(t.Date({ description: 'Creation time', readOnly: true })),
  },
  { description: 'AI model' },
)

export const DbaasEndpointElasticsearchInputUpdateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
      url: t.Optional(
        t.String({ minLength: 12, maxLength: 2048, description: 'Elasticsearch connection URL' }),
      ),
      'index-prefix': t.Optional(
        t.String({
          pattern: '^[a-z0-9][a-z0-9-_.]+$',
          minLength: 1,
          maxLength: 1000,
          description: 'Elasticsearch index prefix',
        }),
      ),
      'index-days-max': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 10000,
          description: 'Maximum number of days of logs to keep',
        }),
      ),
      timeout: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 10,
          maximum: 120,
          description: 'Elasticsearch request timeout limit',
        }),
      ),
    }),
  ),
})

export const DbaasUserPostgresSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'Postgres username' })),
    password: t.Optional(t.String({ description: 'Postgres password' })),
  },
  { description: 'Postgres User secrets' },
)

export const DbaasClickhouseAclConfigSchema = t.Object({
  users: t.Optional(t.Array(DbaasClickhouseUserAclConfigSchema)),
})

export const AiApiKeyValueSchema = t.Object(
  { value: t.String({ description: 'Plaintext AI API key value' }) },
  { description: 'AI API key plaintext value' },
)

export const ListKmsKeyRotationsResponseEntrySchema = t.Object({
  version: t.Integer({
    maximum: 9007199254740991,
    description:
      'The absolute increment index referencing this specific historical structural material setup.',
  }),
  'rotated-at': t.Date({
    description:
      'The UTC timestamp tracking precisely when this historical adjustment pass finished processing.',
  }),
  automatic: t.Boolean({
    description:
      'Flag stating whether an automation run handled this historic mutation or if manual actor keys initiated it.',
  }),
})

export const ImpactErrorResponseSchema = t.Object(
  { title: t.String(), status: t.Integer({ minimum: 100, maximum: 599 }), detail: t.String() },
  { description: 'Error response' },
)

export const DbaasEndpointRsyslogInputCreateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      format: EnumRsyslogFormatSchema,
      key: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded client key' })),
      logline: t.Optional(
        t.String({
          pattern: '^[ -~\\t]+$',
          minLength: 1,
          maxLength: 512,
          description: 'Custom syslog message format',
        }),
      ),
      server: t.String({
        minLength: 4,
        maxLength: 255,
        description: 'Rsyslog server IP address or hostname',
      }),
      ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
      cert: t.Optional(
        t.String({ maxLength: 16384, description: 'PEM encoded client certificate' }),
      ),
      tls: t.Boolean({ description: 'Require TLS' }),
      port: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 65535,
        description: 'Rsyslog server port',
      }),
      sd: t.Optional(
        t.String({ maxLength: 1024, description: 'Structured data block for log message' }),
      ),
      'max-message-size': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 2048,
          maximum: 2147483647,
          description: 'Rsyslog max message size',
        }),
      ),
    }),
  ),
})

export const DbaasEndpointOpensearchInputCreateSchema = t.Object({
  settings: t.Optional(
    t.Object({
      ca: t.Optional(t.String({ maxLength: 16384, description: 'PEM encoded CA certificate' })),
      url: t.String({ minLength: 12, maxLength: 2048, description: 'OpenSearch connection URL' }),
      'index-prefix': t.String({
        pattern: '^[a-z0-9][a-z0-9-_.]+$',
        minLength: 1,
        maxLength: 1000,
        description: 'OpenSearch index prefix',
      }),
      'index-days-max': t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 10000,
          description: 'Maximum number of days of logs to keep',
        }),
      ),
      timeout: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 10,
          maximum: 120,
          description: 'OpenSearch request timeout limit',
        }),
      ),
    }),
  ),
})

export const GetOrganizationUsageResponseSchema = t.Object(
  {
    gpu: t.Readonly(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Total GPU count',
        readOnly: true,
      }),
    ),
  },
  { description: 'GPU usage for an organization' },
)

export const GetKmsKeyResponseSchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  rotation: KeyRotationConfigSchema,
  revision: RevisionStampSchema,
  'delete-at': t.Optional(t.Date()),
  name: t.String({ description: 'The display name of the KMS key.' }),
  'multi-zone': t.Boolean({ description: 'True if this is a multi-zone key.' }),
  source: t.Literal('exoscale-kms'),
  usage: t.String({ description: 'The cryptographic operation constraints allowed on this key.' }),
  'replicas-status': t.Optional(
    t.Array(ReplicaStateSchema, {
      description: 'Detailed synchronization metrics for each regional replica mirror.',
    }),
  ),
  status: t.UnionEnum(['enabled', 'disabled', 'pending-deletion'], { default: undefined }),
  'status-since': t.Date({
    description:
      'The timestamp indicating exactly when the current key status was last transitioned.',
  }),
  id: t.String({
    format: 'uuid',
    description: 'The globally unique identifier (UUID) of the retrieved KMS key.',
  }),
  replicas: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of availability zones where this specific key has active replica mirrors.',
    }),
  ),
  material: KeyMaterialSchema,
  'origin-zone': t.String({ description: 'The creation zone of the KMS key.' }),
  'created-at': t.Date({
    description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
  }),
})

export const CreateKmsKeyResponseSchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        "An optional detailed description providing additional context about the key's intended use case.",
    }),
  ),
  revision: RevisionStampSchema,
  name: t.String({ description: 'The display name assigned to the KMS key.' }),
  'multi-zone': t.Boolean({ description: 'True if this is a multi-zone key.' }),
  source: t.Literal('exoscale-kms'),
  usage: t.String({ description: 'The cryptographic operation constraints allowed on this key.' }),
  status: t.UnionEnum(['enabled', 'disabled', 'pending-deletion'], { default: undefined }),
  'status-since': t.Date({
    description:
      'The timestamp indicating exactly when the current key status was last transitioned.',
  }),
  id: t.String({
    format: 'uuid',
    description: 'The globally unique identifier (UUID) assigned to the newly created KMS key.',
  }),
  'origin-zone': t.String({ description: 'The creation zone of the KMS key.' }),
  'created-at': t.Date({
    description: 'The UTC timestamp showing when the KMS key was originally provisioned.',
  }),
})

export const DbaasServiceCommonSchema = t.Object({
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  name: DbaasServiceNameSchema,
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
})

export const DbaasServiceValkeySchema = t.Object({
  'updated-at': t.Optional(t.Date({ description: 'Service last update timestamp (ISO 8601)' })),
  'node-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of service nodes in the active plan',
    }),
  ),
  'connection-info': t.Optional(
    t.Object(
      {
        uri: t.Optional(t.Array(t.String())),
        password: t.Optional(t.String()),
        slave: t.Optional(t.Array(t.String())),
      },
      { description: 'Valkey connection information properties' },
    ),
  ),
  'node-cpu-count': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Number of CPUs for each node',
    }),
  ),
  'prometheus-uri': t.Object(
    {
      host: t.Optional(t.String()),
      port: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 65535 })),
    },
    { description: 'Prometheus integration URI' },
  ),
  integrations: t.Optional(
    t.Array(DbaasIntegrationSchema, { description: 'Service integrations' }),
  ),
  zone: t.Optional(t.String({ description: 'The zone where the service is running' })),
  'node-states': t.Optional(
    t.Array(DbaasNodeStateSchema, { description: 'State of individual service nodes' }),
  ),
  name: DbaasServiceNameSchema,
  type: DbaasServiceTypeNameSchema,
  state: t.Optional(EnumServiceStateSchema),
  'valkey-settings': t.Optional(JsonSchemaValkeySchema),
  'ip-filter': t.Optional(
    t.Array(t.String(), { description: 'Allowed CIDR address blocks for incoming connections' }),
  ),
  backups: t.Optional(
    t.Array(DbaasServiceBackupSchema, { description: 'List of backups for the service' }),
  ),
  'termination-protection': t.Optional(
    t.Boolean({ description: 'Service is protected against termination and powering off' }),
  ),
  notifications: t.Optional(
    t.Array(DbaasServiceNotificationSchema, { description: 'Service notifications' }),
  ),
  components: t.Optional(
    t.Array(
      t.Object({
        component: t.String({ description: 'Service component name' }),
        host: t.String({ description: 'DNS name for connecting to the service component' }),
        port: t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 65535,
          description: 'Port number for connecting to the service component',
        }),
        route: EnumComponentRouteSchema,
        ssl: t.Optional(
          t.Boolean({
            description:
              'Whether the endpoint is encrypted or accepts plaintext.\n             By default endpoints are always encrypted and\n             this property is only included for service components that may disable encryption.',
          }),
        ),
        usage: EnumComponentUsageSchema,
      }),
      { description: 'Service component information objects' },
    ),
  ),
  maintenance: t.Optional(DbaasServiceMaintenanceSchema),
  'disk-size': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT disk space for data storage',
    }),
  ),
  'node-memory': t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'TODO UNIT of memory for each node',
    }),
  ),
  uri: t.Optional(t.String({ description: 'URI for connecting to the service (may be absent)' })),
  'uri-params': t.Optional(
    t.Object({}, { description: 'service_uri parameterized into key-value pairs' }),
  ),
  version: t.Optional(t.String({ description: 'Valkey version' })),
  'created-at': t.Optional(t.Date({ description: 'Service creation timestamp (ISO 8601)' })),
  plan: t.String({ description: 'Subscription plan' }),
  users: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String()),
        username: t.Optional(t.String()),
        password: t.Optional(t.String()),
        'access-control': t.Optional(
          t.Object({
            categories: t.Optional(t.Array(t.String())),
            channels: t.Optional(t.Array(t.String())),
            commands: t.Optional(t.Array(t.String())),
            keys: t.Optional(t.Array(t.String())),
          }),
        ),
      }),
      { description: 'List of service users' },
    ),
  ),
})

export const SnapshotExportSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Snapshot export ID', readOnly: true }),
    ),
    'presigned-url': t.Optional(t.String({ description: 'Snapshot export presigned url' })),
    md5sum: t.Optional(t.String({ description: 'Snapshot export md5 checksum' })),
  },
  { description: 'Snapshot export information. This data is transient.' },
)

export const DbaasPostgresUsersSchema = t.Object({
  users: t.Optional(
    t.Array(
      t.Object({ username: DbaasUserUsernameSchema, 'allow-replication': t.Optional(t.Boolean()) }),
    ),
  ),
})

export const DbaasExternalEndpointSchema = t.Object({
  name: t.Optional(t.String({ description: 'External integration endpoint name' })),
  type: t.Optional(EnumExternalEndpointTypesSchema),
  id: t.Optional(t.String({ format: 'uuid', description: 'External integration endpoint id' })),
})

export const DnsDomainRecordSchema = t.Object(
  {
    'updated-at': t.ReadonlyOptional(
      t.Date({ description: 'DNS domain record update date', readOnly: true }),
    ),
    content: t.Optional(t.String({ description: 'DNS domain record content' })),
    name: t.Optional(t.String({ description: 'DNS domain record name' })),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'DNS domain record type', default: undefined },
      ),
    ),
    ttl: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'DNS domain record TTL',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'DNS domain record priority',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'DNS domain record ID', readOnly: true }),
    ),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'DNS domain record creation date', readOnly: true }),
    ),
    'system-record': t.ReadonlyOptional(
      t.Boolean({ description: 'DNS domain record system status', readOnly: true }),
    ),
  },
  { description: 'DNS domain record' },
)

export const OrganizationSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', description: 'Organization ID', readOnly: true }),
    ),
    name: t.ReadonlyOptional(t.String({ description: 'Organization name', readOnly: true })),
    address: t.ReadonlyOptional(t.String({ description: 'Organization address', readOnly: true })),
    postcode: t.ReadonlyOptional(
      t.String({ description: 'Organization postcode', readOnly: true }),
    ),
    city: t.ReadonlyOptional(t.String({ description: 'Organization city', readOnly: true })),
    country: t.ReadonlyOptional(t.String({ description: 'Organization country', readOnly: true })),
    balance: t.ReadonlyOptional(
      t.Number({
        description: 'Organization balance. DEPRECATED: use the dedicated `live-balance` endpoint',
        readOnly: true,
        deprecated: true,
      }),
    ),
    currency: t.ReadonlyOptional(
      t.String({ description: 'Organization currency', readOnly: true }),
    ),
  },
  { description: 'Organization' },
)

export const EnableKmsKeyRotationResponseSchema = t.Object({ rotation: KeyRotationConfigSchema })

export const RotateKmsKeyResponseSchema = t.Object({ rotation: KeyRotationConfigSchema })

export const DbaasServiceComponentsSchema = t.Object(
  {
    component: t.String({ description: 'Service component name' }),
    host: t.String({ description: 'DNS name for connecting to the service component' }),
    'kafka-authentication-method': t.Optional(EnumKafkaAuthMethodSchema),
    path: t.Optional(
      t.String({
        description:
          'Path component of the service URL (useful only if service component is HTTP or HTTPS endpoint)',
      }),
    ),
    port: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 65535,
      description: 'Port number for connecting to the service component',
    }),
    route: t.UnionEnum(['dynamic', 'private', 'public', 'privatelink'], {
      description: 'Network access route',
      default: undefined,
    }),
    ssl: t.Optional(
      t.Boolean({
        description:
          'Whether the endpoint is encrypted or accepts plaintext.\n                                           By default endpoints are always encrypted and\n                                           this property is only included for service components that may disable encryption.',
      }),
    ),
    usage: t.UnionEnum(['primary', 'replica'], {
      description: 'DNS usage name',
      default: undefined,
    }),
  },
  { description: 'Service component information objects' },
)

export const ListKmsKeyRotationsResponseSchema = t.Object({
  rotations: t.Array(ListKmsKeyRotationsResponseEntrySchema, {
    description:
      'A chronologically ordered collection tracking historical rotation lifecycle occurrences for this resource.',
  }),
})

export const BlockStorageVolumeSchema = t.Object(
  {
    labels: t.Optional(LabelsSchema),
    instance: t.Optional(InstanceRefSchema),
    name: t.Optional(t.String({ minLength: 1, maxLength: 255, description: 'Volume name' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'snapshotting',
          'deleted',
          'creating',
          'detached',
          'deleting',
          'attaching',
          'error',
          'attached',
          'detaching',
        ],
        { description: 'Volume state', readOnly: true, default: undefined },
      ),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Volume size',
      }),
    ),
    blocksize: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Volume block size',
        readOnly: true,
      }),
    ),
    'block-storage-snapshots': t.Optional(
      t.Array(BlockStorageSnapshotRefSchema, { description: 'Volume snapshots, if any' }),
    ),
    id: t.ReadonlyOptional(t.String({ format: 'uuid', description: 'Volume ID', readOnly: true })),
    encrypted: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates if the block-storage volume is encrypted',
        readOnly: true,
      }),
    ),
    'created-at': t.ReadonlyOptional(
      t.Date({ description: 'Volume creation date', readOnly: true }),
    ),
  },
  { description: 'Block storage volume' },
)

export const ReEncryptRequestSchema = t.Object({
  source: t.Object({
    key: t.String({
      format: 'uuid',
      description: 'The ID of the source key currently protecting the data payload.',
    }),
    'encryption-context': t.Optional(
      t.Union([
        t.String({
          format: 'byte',
          description:
            'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
        }),
        t.Null(),
      ]),
    ),
    ciphertext: t.String({
      format: 'byte',
      description:
        'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
    }),
  }),
  destination: t.Object({
    key: t.String({
      format: 'uuid',
      description:
        'The ID of the target key chosen to encapsulate the newly shifted data translation.',
    }),
    'encryption-context': t.Optional(
      t.Union([
        t.String({
          format: 'byte',
          description:
            'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
        }),
        t.Null(),
      ]),
    ),
  }),
})

export const CreateDeploymentRequestSchema = t.Object(
  {
    'gpu-count': t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of GPUs (1-8)',
    }),
    'inference-engine-version': t.Optional(InferenceEngineVersionSchema),
    name: t.String({ minLength: 1, description: 'Deployment name' }),
    'gpu-type': t.String({ description: 'GPU type family (e.g., gpua5000, gpu3080ti)' }),
    'product-name': t.Optional(
      t.String({
        minLength: 1,
        description:
          'Billing identifier for this deployment. Used by the Router for usage counters and Kafka events.',
      }),
    ),
    replicas: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of replicas (>=1)',
    }),
    'inference-engine-parameters': t.Optional(
      t.Array(t.String(), { description: 'Optional extra inference engine server CLI args' }),
    ),
    model: ModelRefSchema,
  },
  { description: 'Deploy an AI model onto a set of GPUs' },
)

export const EnumMigrationMethodSchema = t.UnionEnum(['dump', 'replication'], {
  default: undefined,
})

export const EnumSortOrderSchema = t.UnionEnum(['desc', 'asc'], { default: undefined })

export const EnumPgVariantSchema = t.UnionEnum(['timescale', 'aiven'], { default: undefined })

export const SksAuditCreateSchema = t.Object(
  {
    endpoint: SksAuditEndpointSchema,
    'bearer-token': SksAuditBearerTokenSchema,
    'initial-backoff': t.Optional(SksAuditInitialBackoffSchema),
  },
  { description: 'Kubernetes Audit parameters' },
)

export const UpdateAiApiKeyResponseSchema = t.Object(
  {
    'updated-at': t.Readonly(t.Date({ description: 'Last update timestamp', readOnly: true })),
    name: t.String({ description: 'Human-readable name for the AI API key' }),
    scope: t.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: t.Readonly(t.String({ format: 'uuid', description: 'AI API key ID', readOnly: true })),
    'org-uuid': t.Readonly(
      t.String({
        format: 'uuid',
        description: 'Organization UUID that owns this key',
        readOnly: true,
      }),
    ),
    'created-at': t.Readonly(t.Date({ description: 'Creation timestamp', readOnly: true })),
  },
  { description: 'Update AI API key response' },
)

export const AiApiKeySchema = t.Object(
  {
    'updated-at': t.Readonly(t.Date({ description: 'Last update timestamp', readOnly: true })),
    name: t.String({ description: 'Human-readable name for the AI API key' }),
    scope: t.String({
      description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
    }),
    id: t.Readonly(t.String({ format: 'uuid', description: 'AI API key ID', readOnly: true })),
    'org-uuid': t.Readonly(
      t.String({
        format: 'uuid',
        description: 'Organization UUID that owns this key',
        readOnly: true,
      }),
    ),
    'created-at': t.Readonly(t.Date({ description: 'Creation timestamp', readOnly: true })),
  },
  { description: 'AI API key metadata' },
)

export const DbaasUserThanosSecretsSchema = t.Object(
  {
    username: t.Optional(t.String({ description: 'Thanos username' })),
    password: t.Optional(t.String({ description: 'Thanos password' })),
  },
  { description: 'Thanos User secrets' },
)

export const ListKmsKeysResponseSchema = t.Object({
  'kms-keys': t.Array(ListKmsKeysResponseEntrySchema, {
    description:
      'An array containing metadata entries for all available keys for your organization in the requested zone.',
  }),
})

export const DbaasEndpointPrometheusSchema = t.Object({
  'basic-auth-username': t.Optional(
    t.String({
      pattern: '^[a-z0-9\\-@_]{5,32}$',
      minLength: 5,
      maxLength: 32,
      description: 'Prometheus basic authentication username',
    }),
  ),
})
