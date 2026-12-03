import { t } from 'elysia'

export const ActorCatalogWithUpdatedAtSchema = t.Object(
  {
    catalog: t.Optional(t.Object({})),
    updatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'A source actor catalog with the timestamp it was mostly recently updated' },
)

export const ResourceRequirementsSchema = t.Object(
  {
    cpu_limit: t.Optional(t.String()),
    cpu_request: t.Optional(t.String()),
    memory_limit: t.Optional(t.String()),
    memory_request: t.Optional(t.String()),
  },
  {
    description: 'optional resource requirements to run workers (blank for unbounded allocations)',
  },
)

export const JobTypeSchema = t.UnionEnum(
  [
    'get_spec',
    'check_connection',
    'discover_schema',
    'sync',
    'reset_connection',
    'connection_updater',
    'replicate',
  ],
  {
    description: 'enum that describes the different types of jobs that the platform runs.',
    default: undefined,
  },
)

export const JobTypeResourceLimitSchema = t.Object(
  { jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema },
  {
    additionalProperties: false,
    description:
      'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
  },
)

export const ActorDefinitionResourceRequirementsSchema = t.Object(
  {
    default: t.Optional(ResourceRequirementsSchema),
    jobSpecific: t.Optional(t.Array(JobTypeResourceLimitSchema)),
  },
  {
    additionalProperties: false,
    description:
      'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  },
)

export const OAuthConfigurationSchema = t.Unknown()

export const OAuthConfigSpecificationSchema = t.Object({
  completeOAuthOutputSpecification: t.Optional(OAuthConfigurationSchema),
  completeOAuthServerInputSpecification: t.Optional(OAuthConfigurationSchema),
  completeOAuthServerOutputSpecification: t.Optional(OAuthConfigurationSchema),
  oauthUserInputFromConnectorConfigSpecification: t.Optional(OAuthConfigurationSchema),
})

export const AdvancedAuthSchema = t.Object({
  authFlowType: t.Optional(t.UnionEnum(['oauth2.0', 'oauth1.0'], { default: undefined })),
  oauthConfigSpecification: t.Optional(OAuthConfigSpecificationSchema),
  predicateKey: t.Optional(
    t.Array(t.String(), {
      description:
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
    }),
  ),
  predicateValue: t.Optional(
    t.String({
      description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
    }),
  ),
})

export const AirbyteArchiveSchema = t.File({
  description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
})

export const DestinationSyncModeSchema = t.UnionEnum(['append', 'overwrite', 'append_dedup'], {
  default: undefined,
})

export const SelectedFieldInfoSchema = t.Object(
  { fieldPath: t.Optional(t.Array(t.String())) },
  {
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  },
)

export const SyncModeSchema = t.UnionEnum(['full_refresh', 'incremental'], { default: undefined })

export const AirbyteStreamConfigurationSchema = t.Object(
  {
    aliasName: t.Optional(
      t.String({ description: 'Alias name to the stream to be used in the destination' }),
    ),
    cursorField: t.Optional(
      t.Array(t.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      }),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    fieldSelectionEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      }),
    ),
    primaryKey: t.Optional(
      t.Array(t.Array(t.String()), {
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      }),
    ),
    selected: t.Optional(
      t.Boolean({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      }),
    ),
    selectedFields: t.Optional(
      t.Array(SelectedFieldInfoSchema, {
        description:
          'Paths to the fields that will be included in the configured catalog. This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
      }),
    ),
    suggested: t.Optional(
      t.Boolean({
        description: 'Does the connector suggest that this stream be enabled by default?',
      }),
    ),
    syncMode: SyncModeSchema,
  },
  {
    additionalProperties: false,
    description: 'the mutable part of the stream to configure the destination',
  },
)

export const StreamJsonSchemaSchema = t.Object(
  {},
  { description: 'Stream schema using Json Schema specs.' },
)

export const AirbyteStreamSchema = t.Object(
  {
    defaultCursorField: t.Optional(
      t.Array(t.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      }),
    ),
    jsonSchema: t.Optional(StreamJsonSchemaSchema),
    name: t.String({ description: "Stream's name." }),
    namespace: t.Optional(
      t.String({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      }),
    ),
    sourceDefinedCursor: t.Optional(
      t.Boolean({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      }),
    ),
    sourceDefinedPrimaryKey: t.Optional(
      t.Array(t.Array(t.String()), {
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      }),
    ),
    supportedSyncModes: t.Optional(t.Array(SyncModeSchema)),
  },
  { additionalProperties: false, description: 'the immutable schema defined by the source' },
)

export const AirbyteStreamAndConfigurationSchema = t.Object(
  { config: t.Optional(AirbyteStreamConfigurationSchema), stream: t.Optional(AirbyteStreamSchema) },
  {
    additionalProperties: false,
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  },
)

export const AirbyteCatalogSchema = t.Object(
  { streams: t.Array(AirbyteStreamAndConfigurationSchema) },
  { description: 'describes the available schema (catalog).' },
)

export const AttemptFailureOriginSchema = t.UnionEnum(
  [
    'source',
    'destination',
    'replication',
    'persistence',
    'normalization',
    'dbt',
    'airbyte_platform',
    'unknown',
  ],
  {
    description:
      'Indicates where the error originated. If not set, the origin of error is not well known.',
    default: undefined,
  },
)

export const AttemptFailureTypeSchema = t.UnionEnum(
  ['config_error', 'system_error', 'manual_cancellation', 'refresh_schema'],
  {
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
    default: undefined,
  },
)

export const AttemptFailureReasonSchema = t.Object({
  externalMessage: t.Optional(t.String()),
  failureOrigin: t.Optional(AttemptFailureOriginSchema),
  failureType: t.Optional(AttemptFailureTypeSchema),
  internalMessage: t.Optional(t.String()),
  retryable: t.Optional(
    t.Boolean({
      description:
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
    }),
  ),
  stacktrace: t.Optional(t.String()),
  timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const AttemptFailureSummarySchema = t.Object({
  failures: t.Array(AttemptFailureReasonSchema),
  partialSuccess: t.Optional(
    t.Boolean({
      description:
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
    }),
  ),
})

export const AttemptStatusSchema = t.UnionEnum(['running', 'failed', 'succeeded'], {
  default: undefined,
})

export const AttemptStatsSchema = t.Object({
  bytesEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  estimatedBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  estimatedRecords: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  stateMessagesEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AttemptStreamStatsSchema = t.Object({
  stats: AttemptStatsSchema,
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
})

export const AttemptReadSchema = t.Object({
  bytesSynced: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  endedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  failureSummary: t.Optional(AttemptFailureSummarySchema),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsSynced: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: AttemptStatusSchema,
  streamStats: t.Optional(t.Array(AttemptStreamStatsSchema)),
  totalStats: t.Optional(AttemptStatsSchema),
  updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const LogReadSchema = t.Object({ logLines: t.Array(t.String()) })

export const AttemptInfoReadSchema = t.Object({ attempt: AttemptReadSchema, logs: LogReadSchema })

export const AttemptNumberSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const AttemptNormalizationStatusReadSchema = t.Object({
  attemptNumber: t.Optional(AttemptNumberSchema),
  hasNormalizationFailed: t.Optional(t.Boolean()),
  hasRecordsCommitted: t.Optional(t.Boolean()),
  recordsCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const AttemptNormalizationStatusReadListSchema = t.Object({
  attemptNormalizationStatuses: t.Optional(t.Array(AttemptNormalizationStatusReadSchema)),
})

export const DestinationConfigurationSchema = t.Unknown()

export const SourceConfigurationSchema = t.Unknown()

export const ConnectionIdSchema = t.String({ format: 'uuid' })

export const StateBlobSchema = t.Object({})

export const StreamDescriptorSchema = t.Object({
  name: t.String(),
  namespace: t.Optional(t.String()),
})

export const StreamStateSchema = t.Object({
  streamDescriptor: StreamDescriptorSchema,
  streamState: t.Optional(StateBlobSchema),
})

export const GlobalStateSchema = t.Object({
  shared_state: t.Optional(StateBlobSchema),
  streamStates: t.Array(StreamStateSchema),
})

export const ConnectionStateTypeSchema = t.UnionEnum(['global', 'stream', 'legacy', 'not_set'], {
  default: undefined,
})

export const ConnectionStateSchema = t.Object(
  {
    connectionId: ConnectionIdSchema,
    globalState: t.Optional(GlobalStateSchema),
    state: t.Optional(StateBlobSchema),
    stateType: ConnectionStateTypeSchema,
    streamState: t.Optional(t.Array(StreamStateSchema)),
  },
  {
    description:
      'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  },
)

export const AttemptSyncConfigSchema = t.Object({
  destinationConfiguration: DestinationConfigurationSchema,
  sourceConfiguration: SourceConfigurationSchema,
  state: t.Optional(ConnectionStateSchema),
})

export const OAuth2SpecificationSchema = t.Object(
  {
    oauthFlowInitParameters: t.Array(
      t.Array(t.String(), {
        description:
          'A list of strings denoting a pointer into the rootObject for where to find this property',
      }),
      {
        description:
          "Pointers to the fields in the rootObject needed to obtain the initial refresh/access tokens for the OAuth flow. Each inner array represents the path in the rootObject of the referenced field. For example. Assume the rootObject contains params 'app_secret', 'app_id' which are needed to get the initial refresh token. If they are not nested in the rootObject, then the array would look like this [['app_secret'], ['app_id']] If they are nested inside an object called 'auth_params' then this array would be [['auth_params', 'app_secret'], ['auth_params', 'app_id']]",
      },
    ),
    oauthFlowOutputParameters: t.Array(
      t.Array(t.String(), {
        description:
          'A list of strings denoting a pointer into the rootObject for where to find this property',
      }),
      {
        description:
          'Pointers to the fields in the rootObject which can be populated from successfully completing the oauth flow using the init parameters. This is typically a refresh/access token. Each inner array represents the path in the rootObject of the referenced field.',
      },
    ),
    rootObject: t.Array(t.Unknown(), {
      example: ['path', 1],
      description:
        "A list of strings representing a pointer to the root object which contains any oauth parameters in the ConnectorSpecification.\nExamples:\nif oauth parameters were contained inside the top level, rootObject=[] If they were nested inside another object {'credentials': {'app_id' etc...}, rootObject=['credentials'] If they were inside a oneOf {'switch': {oneOf: [{client_id...}, {non_oauth_param]}},  rootObject=['switch', 0] ",
    }),
  },
  {
    description: "An object containing any metadata needed to describe this connector's Oauth flow",
  },
)

export const AuthSpecificationSchema = t.Object({
  auth_type: t.Optional(t.Literal('oauth2.0')),
  oauth2Specification: t.Optional(OAuth2SpecificationSchema),
})

export const FieldSchemaSchema = t.Object(
  {},
  { description: 'JSONSchema representation of the field' },
)

export const FieldAddSchema = t.Object({ schema: t.Optional(FieldSchemaSchema) })

export const FieldNameSchema = t.Array(t.String(), {
  description: 'A field name is a list of strings that form the path to the field.',
})

export const FieldRemoveSchema = t.Object({ schema: t.Optional(FieldSchemaSchema) })

export const FieldSchemaUpdateSchema = t.Object({
  newSchema: FieldSchemaSchema,
  oldSchema: FieldSchemaSchema,
})

export const FieldTransformSchema = t.Object(
  {
    addField: t.Optional(FieldAddSchema),
    breaking: t.Boolean(),
    fieldName: FieldNameSchema,
    removeField: t.Optional(FieldRemoveSchema),
    transformType: t.UnionEnum(['add_field', 'remove_field', 'update_field_schema'], {
      default: undefined,
    }),
    updateFieldSchema: t.Optional(FieldSchemaUpdateSchema),
  },
  { description: 'Describes the difference between two Streams.' },
)

export const StreamTransformSchema = t.Object({
  streamDescriptor: StreamDescriptorSchema,
  transformType: t.UnionEnum(['add_stream', 'remove_stream', 'update_stream'], {
    default: undefined,
  }),
  updateStream: t.Optional(
    t.Array(FieldTransformSchema, {
      description: 'list of field transformations. order does not matter.',
    }),
  ),
})

export const CatalogDiffSchema = t.Object(
  {
    transforms: t.Array(StreamTransformSchema, {
      description: 'list of stream transformations. order does not matter.',
    }),
  },
  { description: 'Describes the difference between two Airbyte catalogs.' },
)

export const JobConfigTypeSchema = t.UnionEnum(
  [
    'check_connection_source',
    'check_connection_destination',
    'discover_schema',
    'get_spec',
    'sync',
    'reset_connection',
  ],
  { default: undefined },
)

export const SynchronousJobReadSchema = t.Object({
  configId: t.Optional(t.String({ description: 'only present if a config id was provided.' })),
  configType: JobConfigTypeSchema,
  connectorConfigurationUpdated: t.Optional(t.Boolean({ default: false })),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  endedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  id: t.String({ format: 'uuid' }),
  logs: t.Optional(LogReadSchema),
  succeeded: t.Boolean(),
})

export const CheckConnectionReadSchema = t.Object({
  jobInfo: SynchronousJobReadSchema,
  message: t.Optional(t.String()),
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
})

export const CheckOperationReadSchema = t.Object({
  message: t.Optional(t.String()),
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
})

export const DestinationDefinitionIdSchema = t.String({ format: 'uuid' })

export const DestinationIdSchema = t.String({ format: 'uuid' })

export const WorkspaceIdSchema = t.String({ format: 'uuid' })

export const CompleteDestinationOAuthRequestSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: t.Optional(DestinationIdSchema),
  oAuthInputConfiguration: t.Optional(OAuthConfigurationSchema),
  queryParams: t.Optional(
    t.Object(
      {},
      {
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      },
    ),
  ),
  redirectUrl: t.Optional(
    t.String({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  workspaceId: WorkspaceIdSchema,
})

export const CompleteOAuthResponseSchema = t.Object({})

export const SourceDefinitionIdSchema = t.String({ format: 'uuid' })

export const SourceIdSchema = t.String({ format: 'uuid' })

export const CompleteSourceOauthRequestSchema = t.Object({
  oAuthInputConfiguration: t.Optional(OAuthConfigurationSchema),
  queryParams: t.Optional(
    t.Object(
      {},
      {
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      },
    ),
  ),
  redirectUrl: t.Optional(
    t.String({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: t.Optional(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export const GeographySchema = t.UnionEnum(['auto', 'us', 'eu'], { default: undefined })

export const NamespaceDefinitionTypeSchema = t.UnionEnum(
  ['source', 'destination', 'customformat'],
  { description: 'Method used for computing final namespace in destination', default: undefined },
)

export const NonBreakingChangesPreferenceSchema = t.UnionEnum(['ignore', 'disable'], {
  default: undefined,
})

export const OperationIdSchema = t.String({ format: 'uuid' })

export const ConnectionScheduleSchema = t.Object(
  {
    timeUnit: t.UnionEnum(['minutes', 'hours', 'days', 'weeks', 'months'], { default: undefined }),
    units: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  { description: 'if null, then no schedule is set.' },
)

export const ConnectionScheduleDataSchema = t.Object(
  {
    basicSchedule: t.Optional(
      t.Object({
        timeUnit: t.UnionEnum(['minutes', 'hours', 'days', 'weeks', 'months'], {
          default: undefined,
        }),
        units: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      }),
    ),
    cron: t.Optional(t.Object({ cronExpression: t.String(), cronTimeZone: t.String() })),
  },
  { description: 'schedule for when the the connection should run, per the schedule type' },
)

export const ConnectionScheduleTypeSchema = t.UnionEnum(['manual', 'basic', 'cron'], {
  description: 'determine how the schedule data should be interpreted',
  default: undefined,
})

export const ConnectionStatusSchema = t.UnionEnum(['active', 'inactive', 'deprecated'], {
  description:
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
  default: undefined,
})

export const ConnectionCreateSchema = t.Object({
  destinationId: DestinationIdSchema,
  geography: t.Optional(GeographySchema),
  name: t.Optional(t.String({ description: 'Optional name of the connection' })),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: t.Optional(t.Boolean()),
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: t.Optional(AirbyteCatalogSchema),
})

export const ConnectionIdRequestBodySchema = t.Object({ connectionId: ConnectionIdSchema })

export const ConnectionReadSchema = t.Object({
  breakingChange: t.Boolean(),
  connectionId: ConnectionIdSchema,
  destinationId: DestinationIdSchema,
  geography: t.Optional(GeographySchema),
  name: t.String(),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: t.Optional(t.Boolean()),
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export const ConnectionReadListSchema = t.Object({ connections: t.Array(ConnectionReadSchema) })

export const DestinationSearchSchema = t.Object({
  connectionConfiguration: t.Optional(DestinationConfigurationSchema),
  destinationDefinitionId: t.Optional(DestinationDefinitionIdSchema),
  destinationId: t.Optional(DestinationIdSchema),
  destinationName: t.Optional(t.String()),
  name: t.Optional(t.String()),
  workspaceId: t.Optional(WorkspaceIdSchema),
})

export const SourceSearchSchema = t.Object({
  connectionConfiguration: t.Optional(SourceConfigurationSchema),
  name: t.Optional(t.String()),
  sourceDefinitionId: t.Optional(SourceDefinitionIdSchema),
  sourceId: t.Optional(SourceIdSchema),
  sourceName: t.Optional(t.String()),
  workspaceId: t.Optional(WorkspaceIdSchema),
})

export const ConnectionSearchSchema = t.Object({
  connectionId: t.Optional(ConnectionIdSchema),
  destination: t.Optional(DestinationSearchSchema),
  destinationId: t.Optional(DestinationIdSchema),
  name: t.Optional(t.String()),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  source: t.Optional(SourceSearchSchema),
  sourceId: t.Optional(SourceIdSchema),
  status: t.Optional(ConnectionStatusSchema),
})

export const ConnectionStateCreateOrUpdateSchema = t.Object({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export const ConnectionUpdateSchema = t.Object(
  {
    breakingChange: t.Optional(t.Boolean()),
    connectionId: ConnectionIdSchema,
    geography: t.Optional(GeographySchema),
    name: t.Optional(t.String({ description: 'Name that will be set to this connection' })),
    namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: t.Optional(
      t.String({
        example: '${SOURCE_NAMESPACE}',
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        default: null,
      }),
    ),
    nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: t.Optional(t.Boolean()),
    operationIds: t.Optional(t.Array(OperationIdSchema)),
    prefix: t.Optional(
      t.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: t.Optional(ResourceRequirementsSchema),
    schedule: t.Optional(ConnectionScheduleSchema),
    scheduleData: t.Optional(ConnectionScheduleDataSchema),
    scheduleType: t.Optional(ConnectionScheduleTypeSchema),
    sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
    status: t.Optional(ConnectionStatusSchema),
    syncCatalog: t.Optional(AirbyteCatalogSchema),
  },
  {
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export const DestinationDefinitionCreateSchema = t.Object({
  dockerImageTag: t.String(),
  dockerRepository: t.String(),
  documentationUrl: t.String({ format: 'uri' }),
  icon: t.Optional(t.String()),
  name: t.String(),
  resourceRequirements: t.Optional(ActorDefinitionResourceRequirementsSchema),
})

export const CustomDestinationDefinitionCreateSchema = t.Object({
  destinationDefinition: DestinationDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export const SourceDefinitionCreateSchema = t.Object({
  dockerImageTag: t.String(),
  dockerRepository: t.String(),
  documentationUrl: t.String({ format: 'uri' }),
  icon: t.Optional(t.String()),
  name: t.String(),
  resourceRequirements: t.Optional(ActorDefinitionResourceRequirementsSchema),
})

export const CustomSourceDefinitionCreateSchema = t.Object({
  sourceDefinition: SourceDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export const CustomerIdSchema = t.String({ format: 'uuid' })

export const CustomerioNotificationConfigurationSchema = t.Object({})

export const DataTypeSchema = t.UnionEnum(['string', 'number', 'boolean', 'object', 'array'], {
  default: undefined,
})

export const DbMigrationStateSchema = t.UnionEnum(
  [
    'pending',
    'above_target',
    'below_baseline',
    'baseline',
    'ignored',
    'missing_success',
    'missing_failed',
    'success',
    'undone',
    'available',
    'failed',
    'out_of_order',
    'future_success',
    'future_failed',
    'outdated',
    'superseded',
    'deleted',
  ],
  { default: undefined },
)

export const DbMigrationReadSchema = t.Object({
  migratedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  migratedBy: t.Optional(t.String()),
  migrationDescription: t.String(),
  migrationScript: t.Optional(t.String()),
  migrationState: t.Optional(DbMigrationStateSchema),
  migrationType: t.String(),
  migrationVersion: t.String(),
})

export const DbMigrationExecutionReadSchema = t.Object({
  executedMigrations: t.Optional(t.Array(DbMigrationReadSchema)),
  initialVersion: t.Optional(t.String()),
  targetVersion: t.Optional(t.String()),
})

export const DbMigrationReadListSchema = t.Object({
  migrations: t.Optional(t.Array(DbMigrationReadSchema)),
})

export const DbMigrationRequestBodySchema = t.Object({ database: t.String() })

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export const DestinationCloneConfigurationSchema = t.Object({
  connectionConfiguration: t.Optional(DestinationConfigurationSchema),
  name: t.Optional(t.String()),
})

export const DestinationCloneRequestBodySchema = t.Object(
  {
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: t.Optional(DestinationCloneConfigurationSchema),
  },
  {
    description:
      'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  },
)

export const DestinationCoreConfigSchema = t.Object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: t.Optional(DestinationIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export const DestinationCreateSchema = t.Object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: t.String(),
  workspaceId: WorkspaceIdSchema,
})

export const DestinationDefinitionIdRequestBodySchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export const DestinationDefinitionIdWithWorkspaceIdSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const NormalizationDestinationDefinitionConfigSchema = t.Object(
  {
    normalizationIntegrationType: t.Optional(
      t.String({
        description: 'a field indicating the type of integration dialect to use for normalization.',
      }),
    ),
    normalizationRepository: t.Optional(
      t.String({
        description:
          'a field indicating the name of the repository to be used for normalization. If the value of the flag is NULL - normalization is not used.',
      }),
    ),
    normalizationTag: t.Optional(
      t.String({
        description:
          'a field indicating the tag of the docker repository to be used for normalization.',
      }),
    ),
    supported: t.Boolean({
      description: 'whether the destination definition supports normalization.',
      default: false,
    }),
  },
  {
    additionalProperties: false,
    description: 'describes a normalization config for destination definition',
  },
)

export const ReleaseStageSchema = t.UnionEnum(['alpha', 'beta', 'generally_available', 'custom'], {
  default: undefined,
})

export const DestinationDefinitionReadSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: t.String(),
  dockerRepository: t.String(),
  documentationUrl: t.String({ format: 'uri' }),
  icon: t.Optional(t.String()),
  name: t.String(),
  normalizationConfig: NormalizationDestinationDefinitionConfigSchema,
  protocolVersion: t.Optional(
    t.String({ description: 'The Airbyte Protocol version supported by the connector' }),
  ),
  releaseDate: t.Optional(
    t.Date({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  releaseStage: t.Optional(ReleaseStageSchema),
  resourceRequirements: t.Optional(ActorDefinitionResourceRequirementsSchema),
  supportsDbt: t.Boolean({
    description:
      'an optional flag indicating whether DBT is used in the normalization. If the flag value is NULL - DBT is not used.',
  }),
})

export const DestinationDefinitionReadListSchema = t.Object({
  destinationDefinitions: t.Array(DestinationDefinitionReadSchema),
})

export const DestinationDefinitionSpecificationSchema = t.Unknown()

export const DestinationDefinitionSpecificationReadSchema = t.Object({
  advancedAuth: t.Optional(AdvancedAuthSchema),
  authSpecification: t.Optional(AuthSpecificationSchema),
  connectionSpecification: t.Optional(DestinationDefinitionSpecificationSchema),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: t.Optional(t.String()),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: t.Optional(t.Array(DestinationSyncModeSchema)),
})

export const DestinationDefinitionUpdateSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: t.Optional(t.String()),
  resourceRequirements: t.Optional(ActorDefinitionResourceRequirementsSchema),
})

export const DestinationIdRequestBodySchema = t.Object({ destinationId: DestinationIdSchema })

export const DestinationOauthConsentRequestSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: t.Optional(DestinationIdSchema),
  oAuthInputConfiguration: t.Optional(OAuthConfigurationSchema),
  redirectUrl: t.String({ description: 'The url to redirect to after getting the user consent' }),
  workspaceId: WorkspaceIdSchema,
})

export const DestinationReadSchema = t.Object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: t.String(),
  icon: t.Optional(t.String()),
  name: t.String(),
  workspaceId: WorkspaceIdSchema,
})

export const DestinationReadListSchema = t.Object({ destinations: t.Array(DestinationReadSchema) })

export const DestinationSnippetReadSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: t.String(),
  icon: t.Optional(t.String()),
  name: t.String(),
})

export const DestinationUpdateSchema = t.Object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationId: DestinationIdSchema,
  name: t.String(),
})

export const DiscoverCatalogResultSchema = t.Object({ catalogId: t.String({ format: 'uuid' }) })

export const HealthCheckReadSchema = t.Object({ available: t.Boolean() })

export const ImportReadSchema = t.Object({
  reason: t.Optional(t.String()),
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
})

export const ResourceIdSchema = t.String({ format: 'uuid' })

export const ImportRequestBodySchema = t.Object({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const InternalOperationResultSchema = t.Object({ succeeded: t.Boolean() })

export const InvalidInputPropertySchema = t.Object({
  invalidValue: t.Optional(t.String()),
  message: t.Optional(t.String()),
  propertyPath: t.String(),
})

export const InvalidInputExceptionInfoSchema = t.Object({
  exceptionClassName: t.Optional(t.String()),
  exceptionStack: t.Optional(t.Array(t.String())),
  message: t.String(),
  validationErrors: t.Array(InvalidInputPropertySchema),
})

export const JobCreatedAtSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'epoch time of the latest sync job. null if no sync job has taken place.',
})

export const JobIdSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const SourceDefinitionReadSchema = t.Object({
  dockerImageTag: t.String(),
  dockerRepository: t.String(),
  documentationUrl: t.Optional(t.String({ format: 'uri' })),
  icon: t.Optional(t.String()),
  name: t.String(),
  protocolVersion: t.Optional(
    t.String({ description: 'The Airbyte Protocol version supported by the connector' }),
  ),
  releaseDate: t.Optional(
    t.Date({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  releaseStage: t.Optional(ReleaseStageSchema),
  resourceRequirements: t.Optional(ActorDefinitionResourceRequirementsSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceType: t.Optional(
    t.UnionEnum(['api', 'file', 'database', 'custom'], { default: undefined }),
  ),
})

export const JobStatusSchema = t.UnionEnum(
  ['pending', 'running', 'incomplete', 'failed', 'succeeded', 'cancelled'],
  { default: undefined },
)

export const JobDebugReadSchema = t.Object({
  airbyteVersion: t.String(),
  configId: t.String(),
  configType: JobConfigTypeSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  id: JobIdSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  status: JobStatusSchema,
})

export const WorkflowStateReadSchema = t.Object({ running: t.Boolean() })

export const JobDebugInfoReadSchema = t.Object({
  attempts: t.Array(AttemptInfoReadSchema),
  job: JobDebugReadSchema,
  workflowState: t.Optional(WorkflowStateReadSchema),
})

export const JobIdRequestBodySchema = t.Object({ id: JobIdSchema })

export const ResetConfigSchema = t.Object(
  { streamsToReset: t.Optional(t.Array(StreamDescriptorSchema)) },
  {
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  },
)

export const JobReadSchema = t.Object({
  configId: t.String(),
  configType: JobConfigTypeSchema,
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  id: JobIdSchema,
  resetConfig: t.Optional(ResetConfigSchema),
  startedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: JobStatusSchema,
  updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const JobInfoLightReadSchema = t.Object({ job: JobReadSchema })

export const JobInfoReadSchema = t.Object({
  attempts: t.Array(AttemptInfoReadSchema),
  job: JobReadSchema,
})

export const PaginationSchema = t.Object({
  pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rowOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const JobListRequestBodySchema = t.Object({
  configId: t.String(),
  configTypes: t.Array(JobConfigTypeSchema),
  includingJobId: t.Optional(JobIdSchema),
  pagination: t.Optional(PaginationSchema),
})

export const JobOptionalReadSchema = t.Object({ job: t.Optional(JobReadSchema) })

export const JobWithAttemptsReadSchema = t.Object({
  attempts: t.Optional(t.Array(AttemptReadSchema)),
  job: t.Optional(JobReadSchema),
})

export const JobReadListSchema = t.Object({
  jobs: t.Array(JobWithAttemptsReadSchema),
  totalJobCount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'the total count of jobs for the specified connection',
  }),
})

export const KnownExceptionInfoSchema = t.Object({
  exceptionClassName: t.Optional(t.String()),
  exceptionStack: t.Optional(t.Array(t.String())),
  message: t.String(),
  rootCauseExceptionClassName: t.Optional(t.String()),
  rootCauseExceptionStack: t.Optional(t.Array(t.String())),
})

export const LogTypeSchema = t.UnionEnum(['server', 'scheduler'], {
  description: 'type/source of logs produced',
  default: undefined,
})

export const LogsRequestBodySchema = t.Object({ logType: LogTypeSchema })

export const NotFoundKnownExceptionInfoSchema = t.Object({
  exceptionClassName: t.Optional(t.String()),
  exceptionStack: t.Optional(t.Array(t.String())),
  id: t.Optional(t.String()),
  message: t.String(),
  rootCauseExceptionClassName: t.Optional(t.String()),
  rootCauseExceptionStack: t.Optional(t.Array(t.String())),
})

export const NotificationTypeSchema = t.UnionEnum(['slack', 'customerio'], { default: undefined })

export const SlackNotificationConfigurationSchema = t.Object({ webhook: t.String() })

export const NotificationSchema = t.Object({
  customerioConfiguration: t.Optional(CustomerioNotificationConfigurationSchema),
  notificationType: NotificationTypeSchema,
  sendOnFailure: t.Boolean({ default: true }),
  sendOnSuccess: t.Boolean({ default: false }),
  slackConfiguration: t.Optional(SlackNotificationConfigurationSchema),
})

export const NotificationReadSchema = t.Object({
  message: t.Optional(t.String()),
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
})

export const OAuthConsentReadSchema = t.Object({ consentUrl: t.String() })

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export const OperatorDbtSchema = t.Object({
  dbtArguments: t.Optional(t.String()),
  dockerImage: t.Optional(t.String()),
  gitRepoBranch: t.Optional(t.String()),
  gitRepoUrl: t.String(),
})

export const OperatorNormalizationSchema = t.Object({ option: t.Optional(t.Literal('basic')) })

export const OperatorTypeSchema = t.UnionEnum(['normalization', 'dbt', 'webhook'], {
  default: undefined,
})

export const OperatorWebhookSchema = t.Object({
  dbtCloud: t.Optional(
    t.Object({
      accountId: t.Integer({
        maximum: 9007199254740991,
        description: 'The account id associated with the job',
      }),
      jobId: t.Integer({
        maximum: 9007199254740991,
        description: 'The job id associated with the job',
      }),
    }),
  ),
  executionBody: t.Optional(
    t.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
  ),
  executionUrl: t.Optional(
    t.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
  ),
  webhookConfigId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The id of the webhook configs to use from the workspace.',
    }),
  ),
  webhookType: t.Optional(t.Literal('dbtCloud')),
})

export const OperatorConfigurationSchema = t.Object({
  dbt: t.Optional(OperatorDbtSchema),
  normalization: t.Optional(OperatorNormalizationSchema),
  operatorType: OperatorTypeSchema,
  webhook: t.Optional(OperatorWebhookSchema),
})

export const OperationCreateSchema = t.Object({
  name: t.String(),
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export const OperationIdRequestBodySchema = t.Object({ operationId: OperationIdSchema })

export const OperationReadSchema = t.Object({
  name: t.String(),
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export const OperationReadListSchema = t.Object({ operations: t.Array(OperationReadSchema) })

export const OperationUpdateSchema = t.Object({
  name: t.String(),
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
})

export const PrivateDestinationDefinitionReadSchema = t.Object({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: t.Boolean(),
})

export const PrivateDestinationDefinitionReadListSchema = t.Object({
  destinationDefinitions: t.Array(PrivateDestinationDefinitionReadSchema),
})

export const PrivateSourceDefinitionReadSchema = t.Object({
  granted: t.Boolean(),
  sourceDefinition: SourceDefinitionReadSchema,
})

export const PrivateSourceDefinitionReadListSchema = t.Object({
  sourceDefinitions: t.Array(PrivateSourceDefinitionReadSchema),
})

export const SaveAttemptSyncConfigRequestBodySchema = t.Object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export const SaveStatsRequestBodySchema = t.Object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  stats: AttemptStatsSchema,
  streamStats: t.Optional(t.Array(AttemptStreamStatsSchema)),
})

export const SchemaChangeSchema = t.UnionEnum(['no_change', 'non_breaking', 'breaking'], {
  default: undefined,
})

export const SetInstancewideDestinationOauthParamsRequestBodySchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: t.Object({}),
})

export const SetInstancewideSourceOauthParamsRequestBodySchema = t.Object({
  params: t.Object({}),
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export const WorkflowIdSchema = t.String()

export const SetWorkflowInAttemptRequestBodySchema = t.Object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  processingTaskQueue: t.Optional(t.String({ default: '' })),
  workflowId: WorkflowIdSchema,
})

export const SlugRequestBodySchema = t.Object({ slug: t.String() })

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export const SourceCloneConfigurationSchema = t.Object({
  connectionConfiguration: t.Optional(SourceConfigurationSchema),
  name: t.Optional(t.String()),
})

export const SourceCloneRequestBodySchema = t.Object(
  {
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: t.Optional(SourceCloneConfigurationSchema),
  },
  {
    description:
      'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  },
)

export const SourceCoreConfigSchema = t.Object({
  connectionConfiguration: SourceConfigurationSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: t.Optional(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export const SourceCreateSchema = t.Object({
  connectionConfiguration: SourceConfigurationSchema,
  name: t.String(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const SourceDefinitionIdRequestBodySchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export const SourceDefinitionIdWithWorkspaceIdSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const SourceDefinitionReadListSchema = t.Object({
  sourceDefinitions: t.Array(SourceDefinitionReadSchema),
})

export const SourceDefinitionSpecificationSchema = t.Object(
  {},
  {
    example: { user: { type: 'string' } },
    description:
      'The specification for what values are required to configure the sourceDefinition.',
  },
)

export const SourceDefinitionSpecificationReadSchema = t.Object({
  advancedAuth: t.Optional(AdvancedAuthSchema),
  authSpecification: t.Optional(AuthSpecificationSchema),
  connectionSpecification: t.Optional(SourceDefinitionSpecificationSchema),
  documentationUrl: t.Optional(t.String()),
  jobInfo: SynchronousJobReadSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export const SourceDefinitionUpdateSchema = t.Object(
  {
    dockerImageTag: t.String(),
    resourceRequirements: t.Optional(ActorDefinitionResourceRequirementsSchema),
    sourceDefinitionId: SourceDefinitionIdSchema,
  },
  {
    description:
      'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  },
)

export const SourceDiscoverSchemaReadSchema = t.Object(
  {
    breakingChange: t.Optional(t.Boolean()),
    catalog: t.Optional(AirbyteCatalogSchema),
    catalogDiff: t.Optional(CatalogDiffSchema),
    catalogId: t.Optional(t.String({ format: 'uuid' })),
    connectionStatus: t.Optional(ConnectionStatusSchema),
    jobInfo: SynchronousJobReadSchema,
  },
  {
    description:
      'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo will aways be present and its status be used to determine if the job was successful or not.',
  },
)

export const SourceDiscoverSchemaRequestBodySchema = t.Object({
  connectionId: t.Optional(t.String({ format: 'uuid' })),
  disable_cache: t.Optional(t.Boolean()),
  notifySchemaChange: t.Optional(t.Boolean()),
  sourceId: SourceIdSchema,
})

export const SourceDiscoverSchemaWriteRequestBodySchema = t.Object(
  {
    catalog: AirbyteCatalogSchema,
    configurationHash: t.Optional(t.String()),
    connectorVersion: t.Optional(t.String()),
    sourceId: t.Optional(SourceIdSchema),
  },
  { description: 'to write this requested object to database.' },
)

export const SourceIdRequestBodySchema = t.Object({ sourceId: SourceIdSchema })

export const SourceOauthConsentRequestSchema = t.Object({
  oAuthInputConfiguration: t.Optional(OAuthConfigurationSchema),
  redirectUrl: t.String({ description: 'The url to redirect to after getting the user consent' }),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: t.Optional(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export const SourceReadSchema = t.Object({
  connectionConfiguration: SourceConfigurationSchema,
  icon: t.Optional(t.String()),
  name: t.String(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: t.String(),
  workspaceId: WorkspaceIdSchema,
})

export const SourceReadListSchema = t.Object({ sources: t.Array(SourceReadSchema) })

export const SourceSnippetReadSchema = t.Object({
  icon: t.Optional(t.String()),
  name: t.String(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: t.String(),
})

export const SourceUpdateSchema = t.Object({
  connectionConfiguration: SourceConfigurationSchema,
  name: t.String(),
  sourceId: SourceIdSchema,
})

export const UploadReadSchema = t.Object({
  resourceId: t.Optional(ResourceIdSchema),
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
})

export const WebBackendCheckUpdatesReadSchema = t.Object(
  {
    destinationDefinitions: t.Integer({ maximum: 9007199254740991 }),
    sourceDefinitions: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Summary of source and destination definitions that could be updated' },
)

export const WebBackendConnectionCreateSchema = t.Object({
  destinationId: DestinationIdSchema,
  geography: t.Optional(GeographySchema),
  name: t.Optional(t.String({ description: 'Optional name of the connection' })),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  operations: t.Optional(t.Array(OperationCreateSchema)),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: t.Optional(AirbyteCatalogSchema),
})

export const WebBackendConnectionListItemSchema = t.Object(
  {
    connectionId: ConnectionIdSchema,
    destination: DestinationSnippetReadSchema,
    isSyncing: t.Boolean(),
    latestSyncJobCreatedAt: t.Optional(JobCreatedAtSchema),
    latestSyncJobStatus: t.Optional(JobStatusSchema),
    name: t.String(),
    scheduleData: t.Optional(ConnectionScheduleDataSchema),
    scheduleType: t.Optional(ConnectionScheduleTypeSchema),
    schemaChange: SchemaChangeSchema,
    source: SourceSnippetReadSchema,
    status: ConnectionStatusSchema,
  },
  { description: 'Information about a connection that shows up in the connection list view.' },
)

export const WebBackendConnectionListRequestBodySchema = t.Object({
  destinationId: t.Optional(t.Array(DestinationIdSchema)),
  sourceId: t.Optional(t.Array(SourceIdSchema)),
  workspaceId: WorkspaceIdSchema,
})

export const WebBackendConnectionReadSchema = t.Object({
  catalogDiff: t.Optional(CatalogDiffSchema),
  catalogId: t.Optional(t.String({ format: 'uuid' })),
  connectionId: ConnectionIdSchema,
  destination: DestinationReadSchema,
  destinationId: DestinationIdSchema,
  geography: t.Optional(GeographySchema),
  isSyncing: t.Boolean(),
  latestSyncJobCreatedAt: t.Optional(JobCreatedAtSchema),
  latestSyncJobStatus: t.Optional(JobStatusSchema),
  name: t.String(),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  notifySchemaChanges: t.Boolean(),
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  operations: t.Optional(t.Array(OperationReadSchema)),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  schemaChange: SchemaChangeSchema,
  source: SourceReadSchema,
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export const WebBackendConnectionReadListSchema = t.Object({
  connections: t.Array(WebBackendConnectionListItemSchema),
})

export const WebBackendConnectionRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  withRefreshedCatalog: t.Optional(t.Boolean()),
})

export const WebBackendOperationCreateOrUpdateSchema = t.Object({
  name: t.String(),
  operationId: t.Optional(OperationIdSchema),
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export const WebBackendConnectionUpdateSchema = t.Object(
  {
    connectionId: ConnectionIdSchema,
    geography: t.Optional(GeographySchema),
    name: t.Optional(t.String({ description: 'Name that will be set to the connection' })),
    namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: t.Optional(
      t.String({
        example: '${SOURCE_NAMESPACE}',
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        default: null,
      }),
    ),
    nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: t.Optional(t.Boolean()),
    operations: t.Optional(t.Array(WebBackendOperationCreateOrUpdateSchema)),
    prefix: t.Optional(
      t.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: t.Optional(ResourceRequirementsSchema),
    schedule: t.Optional(ConnectionScheduleSchema),
    scheduleData: t.Optional(ConnectionScheduleDataSchema),
    scheduleType: t.Optional(ConnectionScheduleTypeSchema),
    skipReset: t.Optional(t.Boolean()),
    sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
    status: t.Optional(ConnectionStatusSchema),
    syncCatalog: t.Optional(AirbyteCatalogSchema),
  },
  {
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export const WebBackendGeographiesListResultSchema = t.Object({
  geographies: t.Array(GeographySchema),
})

export const WebBackendWorkspaceStateSchema = t.Object({ workspaceId: WorkspaceIdSchema })

export const WebBackendWorkspaceStateResultSchema = t.Object({
  hasConnections: t.Boolean(),
  hasDestinations: t.Boolean(),
  hasSources: t.Boolean(),
})

export const WebhookConfigReadSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    name: t.Optional(t.String({ description: 'human-readable name e.g. for display in UI' })),
  },
  { description: 'the readable info for a webhook config; omits sensitive info e.g. auth token' },
)

export const WebhookConfigWriteSchema = t.Object({
  authToken: t.Optional(
    t.String({
      description: 'an auth token, to be passed as the value for an HTTP Authorization header.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'human readable name for this webhook e.g. for UI display.' }),
  ),
  validationUrl: t.Optional(
    t.String({
      description:
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
    }),
  ),
})

export const WorkspaceCreateSchema = t.Object({
  anonymousDataCollection: t.Optional(t.Boolean()),
  defaultGeography: t.Optional(GeographySchema),
  displaySetupWizard: t.Optional(t.Boolean()),
  email: t.Optional(t.String({ format: 'email' })),
  name: t.String(),
  news: t.Optional(t.Boolean()),
  notifications: t.Optional(t.Array(NotificationSchema)),
  securityUpdates: t.Optional(t.Boolean()),
  webhookConfigs: t.Optional(t.Array(WebhookConfigWriteSchema)),
})

export const WorkspaceGiveFeedbackSchema = t.Object({ workspaceId: WorkspaceIdSchema })

export const WorkspaceIdRequestBodySchema = t.Object({ workspaceId: WorkspaceIdSchema })

export const WorkspaceReadSchema = t.Object({
  anonymousDataCollection: t.Optional(t.Boolean()),
  customerId: CustomerIdSchema,
  defaultGeography: t.Optional(GeographySchema),
  displaySetupWizard: t.Optional(t.Boolean()),
  email: t.Optional(t.String({ format: 'email' })),
  feedbackDone: t.Optional(t.Boolean()),
  firstCompletedSync: t.Optional(t.Boolean()),
  initialSetupComplete: t.Boolean(),
  name: t.String(),
  news: t.Optional(t.Boolean()),
  notifications: t.Optional(t.Array(NotificationSchema)),
  securityUpdates: t.Optional(t.Boolean()),
  slug: t.String(),
  webhookConfigs: t.Optional(t.Array(WebhookConfigReadSchema)),
  workspaceId: WorkspaceIdSchema,
})

export const WorkspaceReadListSchema = t.Object({ workspaces: t.Array(WorkspaceReadSchema) })

export const WorkspaceUpdateSchema = t.Object(
  {
    anonymousDataCollection: t.Optional(t.Boolean()),
    defaultGeography: t.Optional(GeographySchema),
    displaySetupWizard: t.Optional(t.Boolean()),
    email: t.Optional(t.String({ format: 'email' })),
    initialSetupComplete: t.Optional(t.Boolean()),
    news: t.Optional(t.Boolean()),
    notifications: t.Optional(t.Array(NotificationSchema)),
    securityUpdates: t.Optional(t.Boolean()),
    webhookConfigs: t.Optional(t.Array(WebhookConfigWriteSchema)),
    workspaceId: WorkspaceIdSchema,
  },
  {
    description:
      'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  },
)

export const WorkspaceUpdateNameSchema = t.Object({
  name: t.String(),
  workspaceId: WorkspaceIdSchema,
})
