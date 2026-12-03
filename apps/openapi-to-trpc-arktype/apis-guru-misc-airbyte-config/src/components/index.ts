import { type } from 'arktype'

export const ActorCatalogWithUpdatedAtSchema = type({
  'catalog?': type({}),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('A source actor catalog with the timestamp it was mostly recently updated')

export type ActorCatalogWithUpdatedAtSchema = typeof ActorCatalogWithUpdatedAtSchema.infer

export const ResourceRequirementsSchema = type({
  'cpu_limit?': 'string',
  'cpu_request?': 'string',
  'memory_limit?': 'string',
  'memory_request?': 'string',
}).describe('optional resource requirements to run workers (blank for unbounded allocations)')

export type ResourceRequirementsSchema = typeof ResourceRequirementsSchema.infer

export const JobTypeSchema = type(
  "'get_spec' | 'check_connection' | 'discover_schema' | 'sync' | 'reset_connection' | 'connection_updater' | 'replicate'",
).describe('enum that describes the different types of jobs that the platform runs.')

export type JobTypeSchema = typeof JobTypeSchema.infer

export const JobTypeResourceLimitSchema = type({
  jobType: JobTypeSchema,
  resourceRequirements: ResourceRequirementsSchema,
  '+': 'reject',
}).describe(
  'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
)

export type JobTypeResourceLimitSchema = typeof JobTypeResourceLimitSchema.infer

export const ActorDefinitionResourceRequirementsSchema = type({
  'default?': ResourceRequirementsSchema,
  'jobSpecific?': type(JobTypeResourceLimitSchema).array(),
  '+': 'reject',
}).describe(
  'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
)

export type ActorDefinitionResourceRequirementsSchema =
  typeof ActorDefinitionResourceRequirementsSchema.infer

export const OAuthConfigurationSchema = type('unknown').describe(
  'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
)

export type OAuthConfigurationSchema = typeof OAuthConfigurationSchema.infer

export const OAuthConfigSpecificationSchema = type({
  'completeOAuthOutputSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
  ),
  'completeOAuthServerInputSpecification?': OAuthConfigurationSchema.describe(
    'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
  ),
  'completeOAuthServerOutputSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
  ),
  'oauthUserInputFromConnectorConfigSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
  ),
})

export type OAuthConfigSpecificationSchema = typeof OAuthConfigSpecificationSchema.infer

export const AdvancedAuthSchema = type({
  'authFlowType?': "'oauth2.0' | 'oauth1.0'",
  'oauthConfigSpecification?': OAuthConfigSpecificationSchema,
  'predicateKey?': type('string[]').describe(
    'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
  ),
  'predicateValue?': type('string').describe(
    'Value of the predicate_key fields for the advanced auth to be applicable.',
  ),
})

export type AdvancedAuthSchema = typeof AdvancedAuthSchema.infer

export const AirbyteArchiveSchema = type('File').describe(
  'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
)

export type AirbyteArchiveSchema = typeof AirbyteArchiveSchema.infer

export const DestinationSyncModeSchema = type("'append' | 'overwrite' | 'append_dedup'")

export type DestinationSyncModeSchema = typeof DestinationSyncModeSchema.infer

export const SelectedFieldInfoSchema = type({ 'fieldPath?': 'string[]' }).describe(
  'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
)

export type SelectedFieldInfoSchema = typeof SelectedFieldInfoSchema.infer

export const SyncModeSchema = type("'full_refresh' | 'incremental'")

export type SyncModeSchema = typeof SyncModeSchema.infer

export const AirbyteStreamConfigurationSchema = type({
  'aliasName?': type('string').describe('Alias name to the stream to be used in the destination'),
  'cursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
  ),
  destinationSyncMode: DestinationSyncModeSchema,
  'fieldSelectionEnabled?': type('boolean').describe(
    'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
  ),
  'primaryKey?': type('string[][]').describe(
    'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
  ),
  'selected?': type('boolean').describe(
    'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
  ),
  'selectedFields?': type(SelectedFieldInfoSchema)
    .array()
    .describe(
      'Paths to the fields that will be included in the configured catalog. This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
    ),
  'suggested?': type('boolean').describe(
    'Does the connector suggest that this stream be enabled by default?',
  ),
  syncMode: SyncModeSchema,
  '+': 'reject',
}).describe('the mutable part of the stream to configure the destination')

export type AirbyteStreamConfigurationSchema = typeof AirbyteStreamConfigurationSchema.infer

export const StreamJsonSchemaSchema = type({}).describe('Stream schema using Json Schema specs.')

export type StreamJsonSchemaSchema = typeof StreamJsonSchemaSchema.infer

export const AirbyteStreamSchema = type({
  'defaultCursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
  ),
  'jsonSchema?': StreamJsonSchemaSchema,
  name: type('string').describe("Stream's name."),
  'namespace?': type('string').describe(
    'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
  ),
  'sourceDefinedCursor?': type('boolean').describe(
    'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
  ),
  'sourceDefinedPrimaryKey?': type('string[][]').describe(
    'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
  ),
  'supportedSyncModes?': type(SyncModeSchema).array(),
  json_schema: 'unknown',
  '+': 'reject',
}).describe('the immutable schema defined by the source')

export type AirbyteStreamSchema = typeof AirbyteStreamSchema.infer

export const AirbyteStreamAndConfigurationSchema = type({
  'config?': AirbyteStreamConfigurationSchema,
  'stream?': AirbyteStreamSchema,
  '+': 'reject',
}).describe(
  'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
)

export type AirbyteStreamAndConfigurationSchema = typeof AirbyteStreamAndConfigurationSchema.infer

export const AirbyteCatalogSchema = type({
  streams: type(AirbyteStreamAndConfigurationSchema).array(),
}).describe('describes the available schema (catalog).')

export type AirbyteCatalogSchema = typeof AirbyteCatalogSchema.infer

export const AttemptFailureOriginSchema = type(
  "'source' | 'destination' | 'replication' | 'persistence' | 'normalization' | 'dbt' | 'airbyte_platform' | 'unknown'",
).describe(
  'Indicates where the error originated. If not set, the origin of error is not well known.',
)

export type AttemptFailureOriginSchema = typeof AttemptFailureOriginSchema.infer

export const AttemptFailureTypeSchema = type(
  "'config_error' | 'system_error' | 'manual_cancellation' | 'refresh_schema'",
).describe(
  'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
)

export type AttemptFailureTypeSchema = typeof AttemptFailureTypeSchema.infer

export const AttemptFailureReasonSchema = type({
  'externalMessage?': 'string',
  'failureOrigin?': AttemptFailureOriginSchema,
  'failureType?': AttemptFailureTypeSchema,
  'internalMessage?': 'string',
  'retryable?': type('boolean').describe(
    'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
  ),
  'stacktrace?': 'string',
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AttemptFailureReasonSchema = typeof AttemptFailureReasonSchema.infer

export const AttemptFailureSummarySchema = type({
  failures: type(AttemptFailureReasonSchema).array(),
  'partialSuccess?': type('boolean').describe(
    'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
  ),
})

export type AttemptFailureSummarySchema = typeof AttemptFailureSummarySchema.infer

export const AttemptStatusSchema = type("'running' | 'failed' | 'succeeded'")

export type AttemptStatusSchema = typeof AttemptStatusSchema.infer

export const AttemptStatsSchema = type({
  'bytesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'estimatedBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'estimatedRecords?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stateMessagesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AttemptStatsSchema = typeof AttemptStatsSchema.infer

export const AttemptStreamStatsSchema = type({
  stats: AttemptStatsSchema,
  streamName: 'string',
  'streamNamespace?': 'string',
})

export type AttemptStreamStatsSchema = typeof AttemptStreamStatsSchema.infer

export const AttemptReadSchema = type({
  'bytesSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'endedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'failureSummary?': AttemptFailureSummarySchema,
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: AttemptStatusSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
  'totalStats?': AttemptStatsSchema,
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AttemptReadSchema = typeof AttemptReadSchema.infer

export const LogReadSchema = type({ logLines: 'string[]' })

export type LogReadSchema = typeof LogReadSchema.infer

export const AttemptInfoReadSchema = type({ attempt: AttemptReadSchema, logs: LogReadSchema })

export type AttemptInfoReadSchema = typeof AttemptInfoReadSchema.infer

export const AttemptNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type AttemptNumberSchema = typeof AttemptNumberSchema.infer

export const AttemptNormalizationStatusReadSchema = type({
  'attemptNumber?': AttemptNumberSchema,
  'hasNormalizationFailed?': 'boolean',
  'hasRecordsCommitted?': 'boolean',
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AttemptNormalizationStatusReadSchema = typeof AttemptNormalizationStatusReadSchema.infer

export const AttemptNormalizationStatusReadListSchema = type({
  'attemptNormalizationStatuses?': type(AttemptNormalizationStatusReadSchema).array(),
})

export type AttemptNormalizationStatusReadListSchema =
  typeof AttemptNormalizationStatusReadListSchema.infer

export const DestinationConfigurationSchema = type('unknown').describe(
  'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
)

export type DestinationConfigurationSchema = typeof DestinationConfigurationSchema.infer

export const SourceConfigurationSchema = type('unknown').describe(
  'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
)

export type SourceConfigurationSchema = typeof SourceConfigurationSchema.infer

export const ConnectionIdSchema = type('string.uuid')

export type ConnectionIdSchema = typeof ConnectionIdSchema.infer

export const StateBlobSchema = type({})

export type StateBlobSchema = typeof StateBlobSchema.infer

export const StreamDescriptorSchema = type({ name: 'string', 'namespace?': 'string' })

export type StreamDescriptorSchema = typeof StreamDescriptorSchema.infer

export const StreamStateSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  'streamState?': StateBlobSchema,
})

export type StreamStateSchema = typeof StreamStateSchema.infer

export const GlobalStateSchema = type({
  'shared_state?': StateBlobSchema,
  streamStates: type(StreamStateSchema).array(),
})

export type GlobalStateSchema = typeof GlobalStateSchema.infer

export const ConnectionStateTypeSchema = type("'global' | 'stream' | 'legacy' | 'not_set'")

export type ConnectionStateTypeSchema = typeof ConnectionStateTypeSchema.infer

export const ConnectionStateSchema = type({
  connectionId: ConnectionIdSchema,
  'globalState?': GlobalStateSchema,
  'state?': StateBlobSchema,
  stateType: ConnectionStateTypeSchema,
  'streamState?': type(StreamStateSchema).array(),
}).describe(
  'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
)

export type ConnectionStateSchema = typeof ConnectionStateSchema.infer

export const AttemptSyncConfigSchema = type({
  destinationConfiguration: DestinationConfigurationSchema,
  sourceConfiguration: SourceConfigurationSchema,
  'state?': ConnectionStateSchema,
})

export type AttemptSyncConfigSchema = typeof AttemptSyncConfigSchema.infer

export const OAuth2SpecificationSchema = type({
  oauthFlowInitParameters: type(
    type('string[]').describe(
      'A list of strings denoting a pointer into the rootObject for where to find this property',
    ),
  )
    .array()
    .describe(
      "Pointers to the fields in the rootObject needed to obtain the initial refresh/access tokens for the OAuth flow. Each inner array represents the path in the rootObject of the referenced field. For example. Assume the rootObject contains params 'app_secret', 'app_id' which are needed to get the initial refresh token. If they are not nested in the rootObject, then the array would look like this [['app_secret'], ['app_id']] If they are nested inside an object called 'auth_params' then this array would be [['auth_params', 'app_secret'], ['auth_params', 'app_id']]",
    ),
  oauthFlowOutputParameters: type(
    type('string[]').describe(
      'A list of strings denoting a pointer into the rootObject for where to find this property',
    ),
  )
    .array()
    .describe(
      'Pointers to the fields in the rootObject which can be populated from successfully completing the oauth flow using the init parameters. This is typically a refresh/access token. Each inner array represents the path in the rootObject of the referenced field.',
    ),
  rootObject: type('unknown[]').describe(
    "A list of strings representing a pointer to the root object which contains any oauth parameters in the ConnectorSpecification.\nExamples:\nif oauth parameters were contained inside the top level, rootObject=[] If they were nested inside another object {'credentials': {'app_id' etc...}, rootObject=['credentials'] If they were inside a oneOf {'switch': {oneOf: [{client_id...}, {non_oauth_param]}},  rootObject=['switch', 0] ",
  ),
}).describe("An object containing any metadata needed to describe this connector's Oauth flow")

export type OAuth2SpecificationSchema = typeof OAuth2SpecificationSchema.infer

export const AuthSpecificationSchema = type({
  'auth_type?': "'oauth2.0'",
  'oauth2Specification?': OAuth2SpecificationSchema,
})

export type AuthSpecificationSchema = typeof AuthSpecificationSchema.infer

export const FieldSchemaSchema = type({}).describe('JSONSchema representation of the field')

export type FieldSchemaSchema = typeof FieldSchemaSchema.infer

export const FieldAddSchema = type({ 'schema?': FieldSchemaSchema })

export type FieldAddSchema = typeof FieldAddSchema.infer

export const FieldNameSchema = type('string[]').describe(
  'A field name is a list of strings that form the path to the field.',
)

export type FieldNameSchema = typeof FieldNameSchema.infer

export const FieldRemoveSchema = type({ 'schema?': FieldSchemaSchema })

export type FieldRemoveSchema = typeof FieldRemoveSchema.infer

export const FieldSchemaUpdateSchema = type({
  newSchema: FieldSchemaSchema,
  oldSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdateSchema = typeof FieldSchemaUpdateSchema.infer

export const FieldTransformSchema = type({
  'addField?': FieldAddSchema,
  breaking: 'boolean',
  fieldName: FieldNameSchema,
  'removeField?': FieldRemoveSchema,
  transformType: "'add_field' | 'remove_field' | 'update_field_schema'",
  'updateFieldSchema?': FieldSchemaUpdateSchema,
}).describe('Describes the difference between two Streams.')

export type FieldTransformSchema = typeof FieldTransformSchema.infer

export const StreamTransformSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  transformType: "'add_stream' | 'remove_stream' | 'update_stream'",
  'updateStream?': type(FieldTransformSchema)
    .array()
    .describe('list of field transformations. order does not matter.'),
})

export type StreamTransformSchema = typeof StreamTransformSchema.infer

export const CatalogDiffSchema = type({
  transforms: type(StreamTransformSchema)
    .array()
    .describe('list of stream transformations. order does not matter.'),
}).describe('Describes the difference between two Airbyte catalogs.')

export type CatalogDiffSchema = typeof CatalogDiffSchema.infer

export const JobConfigTypeSchema = type(
  "'check_connection_source' | 'check_connection_destination' | 'discover_schema' | 'get_spec' | 'sync' | 'reset_connection'",
)

export type JobConfigTypeSchema = typeof JobConfigTypeSchema.infer

export const SynchronousJobReadSchema = type({
  'configId?': type('string').describe('only present if a config id was provided.'),
  configType: JobConfigTypeSchema,
  'connectorConfigurationUpdated?': 'boolean',
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  endedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  id: 'string.uuid',
  'logs?': LogReadSchema,
  succeeded: 'boolean',
})

export type SynchronousJobReadSchema = typeof SynchronousJobReadSchema.infer

export const CheckConnectionReadSchema = type({
  jobInfo: SynchronousJobReadSchema,
  'message?': 'string',
  status: "'succeeded' | 'failed'",
})

export type CheckConnectionReadSchema = typeof CheckConnectionReadSchema.infer

export const CheckOperationReadSchema = type({
  'message?': 'string',
  status: "'succeeded' | 'failed'",
})

export type CheckOperationReadSchema = typeof CheckOperationReadSchema.infer

export const DestinationDefinitionIdSchema = type('string.uuid')

export type DestinationDefinitionIdSchema = typeof DestinationDefinitionIdSchema.infer

export const DestinationIdSchema = type('string.uuid')

export type DestinationIdSchema = typeof DestinationIdSchema.infer

export const WorkspaceIdSchema = type('string.uuid')

export type WorkspaceIdSchema = typeof WorkspaceIdSchema.infer

export const CompleteDestinationOAuthRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
  workspaceId: WorkspaceIdSchema,
})

export type CompleteDestinationOAuthRequestSchema =
  typeof CompleteDestinationOAuthRequestSchema.infer

export const CompleteOAuthResponseSchema = type('unknown')

export type CompleteOAuthResponseSchema = typeof CompleteOAuthResponseSchema.infer

export const SourceDefinitionIdSchema = type('string.uuid')

export type SourceDefinitionIdSchema = typeof SourceDefinitionIdSchema.infer

export const SourceIdSchema = type('string.uuid')

export type SourceIdSchema = typeof SourceIdSchema.infer

export const CompleteSourceOauthRequestSchema = type({
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CompleteSourceOauthRequestSchema = typeof CompleteSourceOauthRequestSchema.infer

export const GeographySchema = type("'auto' | 'us' | 'eu'")

export type GeographySchema = typeof GeographySchema.infer

export const NamespaceDefinitionTypeSchema = type(
  "'source' | 'destination' | 'customformat'",
).describe('Method used for computing final namespace in destination')

export type NamespaceDefinitionTypeSchema = typeof NamespaceDefinitionTypeSchema.infer

export const NonBreakingChangesPreferenceSchema = type("'ignore' | 'disable'")

export type NonBreakingChangesPreferenceSchema = typeof NonBreakingChangesPreferenceSchema.infer

export const OperationIdSchema = type('string.uuid')

export type OperationIdSchema = typeof OperationIdSchema.infer

export const ConnectionScheduleSchema = type({
  timeUnit: "'minutes' | 'hours' | 'days' | 'weeks' | 'months'",
  units: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('if null, then no schedule is set.')

export type ConnectionScheduleSchema = typeof ConnectionScheduleSchema.infer

export const ConnectionScheduleDataSchema = type({
  'basicSchedule?': type({
    timeUnit: "'minutes' | 'hours' | 'days' | 'weeks' | 'months'",
    units: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'cron?': type({ cronExpression: 'string', cronTimeZone: 'string' }),
}).describe('schedule for when the the connection should run, per the schedule type')

export type ConnectionScheduleDataSchema = typeof ConnectionScheduleDataSchema.infer

export const ConnectionScheduleTypeSchema = type("'manual' | 'basic' | 'cron'").describe(
  'determine how the schedule data should be interpreted',
)

export type ConnectionScheduleTypeSchema = typeof ConnectionScheduleTypeSchema.infer

export const ConnectionStatusSchema = type("'active' | 'inactive' | 'deprecated'").describe(
  'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
)

export type ConnectionStatusSchema = typeof ConnectionStatusSchema.infer

export const ConnectionCreateSchema = type({
  destinationId: DestinationIdSchema,
  'geography?': GeographySchema,
  'name?': type('string').describe('Optional name of the connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'notifySchemaChanges?': 'boolean',
  'operationIds?': type(OperationIdSchema).array(),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'sourceCatalogId?': 'string.uuid',
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  'syncCatalog?': AirbyteCatalogSchema,
})

export type ConnectionCreateSchema = typeof ConnectionCreateSchema.infer

export const ConnectionIdRequestBodySchema = type({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBodySchema = typeof ConnectionIdRequestBodySchema.infer

export const ConnectionReadSchema = type({
  breakingChange: 'boolean',
  connectionId: ConnectionIdSchema,
  destinationId: DestinationIdSchema,
  'geography?': GeographySchema,
  name: 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'notifySchemaChanges?': 'boolean',
  'operationIds?': type(OperationIdSchema).array(),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'sourceCatalogId?': 'string.uuid',
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export type ConnectionReadSchema = typeof ConnectionReadSchema.infer

export const ConnectionReadListSchema = type({ connections: type(ConnectionReadSchema).array() })

export type ConnectionReadListSchema = typeof ConnectionReadListSchema.infer

export const DestinationSearchSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'destinationDefinitionId?': DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'destinationName?': 'string',
  'name?': 'string',
  'workspaceId?': WorkspaceIdSchema,
})

export type DestinationSearchSchema = typeof DestinationSearchSchema.infer

export const SourceSearchSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
  'sourceDefinitionId?': SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  'sourceName?': 'string',
  'workspaceId?': WorkspaceIdSchema,
})

export type SourceSearchSchema = typeof SourceSearchSchema.infer

export const ConnectionSearchSchema = type({
  'connectionId?': ConnectionIdSchema,
  'destination?': DestinationSearchSchema,
  'destinationId?': DestinationIdSchema,
  'name?': 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'schedule?': ConnectionScheduleSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'source?': SourceSearchSchema,
  'sourceId?': SourceIdSchema,
  'status?': ConnectionStatusSchema,
})

export type ConnectionSearchSchema = typeof ConnectionSearchSchema.infer

export const ConnectionStateCreateOrUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdateSchema = typeof ConnectionStateCreateOrUpdateSchema.infer

export const ConnectionUpdateSchema = type({
  'breakingChange?': 'boolean',
  connectionId: ConnectionIdSchema,
  'geography?': GeographySchema,
  'name?': type('string').describe('Name that will be set to this connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'notifySchemaChanges?': 'boolean',
  'operationIds?': type(OperationIdSchema).array(),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'sourceCatalogId?': 'string.uuid',
  'status?': ConnectionStatusSchema,
  'syncCatalog?': AirbyteCatalogSchema,
}).describe(
  'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
)

export type ConnectionUpdateSchema = typeof ConnectionUpdateSchema.infer

export const DestinationDefinitionCreateSchema = type({
  dockerImageTag: 'string',
  dockerRepository: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  name: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
})

export type DestinationDefinitionCreateSchema = typeof DestinationDefinitionCreateSchema.infer

export const CustomDestinationDefinitionCreateSchema = type({
  destinationDefinition: DestinationDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomDestinationDefinitionCreateSchema =
  typeof CustomDestinationDefinitionCreateSchema.infer

export const SourceDefinitionCreateSchema = type({
  dockerImageTag: 'string',
  dockerRepository: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  name: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
})

export type SourceDefinitionCreateSchema = typeof SourceDefinitionCreateSchema.infer

export const CustomSourceDefinitionCreateSchema = type({
  sourceDefinition: SourceDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomSourceDefinitionCreateSchema = typeof CustomSourceDefinitionCreateSchema.infer

export const CustomerIdSchema = type('string.uuid')

export type CustomerIdSchema = typeof CustomerIdSchema.infer

export const CustomerioNotificationConfigurationSchema = type({})

export type CustomerioNotificationConfigurationSchema =
  typeof CustomerioNotificationConfigurationSchema.infer

export const DataTypeSchema = type("'string' | 'number' | 'boolean' | 'object' | 'array'")

export type DataTypeSchema = typeof DataTypeSchema.infer

export const DbMigrationStateSchema = type.enumerated(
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
)

export type DbMigrationStateSchema = typeof DbMigrationStateSchema.infer

export const DbMigrationReadSchema = type({
  'migratedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'migratedBy?': 'string',
  migrationDescription: 'string',
  'migrationScript?': 'string',
  'migrationState?': DbMigrationStateSchema,
  migrationType: 'string',
  migrationVersion: 'string',
})

export type DbMigrationReadSchema = typeof DbMigrationReadSchema.infer

export const DbMigrationExecutionReadSchema = type({
  'executedMigrations?': type(DbMigrationReadSchema).array(),
  'initialVersion?': 'string',
  'targetVersion?': 'string',
})

export type DbMigrationExecutionReadSchema = typeof DbMigrationExecutionReadSchema.infer

export const DbMigrationReadListSchema = type({
  'migrations?': type(DbMigrationReadSchema).array(),
})

export type DbMigrationReadListSchema = typeof DbMigrationReadListSchema.infer

export const DbMigrationRequestBodySchema = type({ database: 'string' })

export type DbMigrationRequestBodySchema = typeof DbMigrationRequestBodySchema.infer

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecificationSchema = typeof DestinationAuthSpecificationSchema.infer

export const DestinationCloneConfigurationSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
})

export type DestinationCloneConfigurationSchema = typeof DestinationCloneConfigurationSchema.infer

export const DestinationCloneRequestBodySchema = type({
  destinationCloneId: DestinationIdSchema,
  'destinationConfiguration?': DestinationCloneConfigurationSchema,
}).describe(
  'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
)

export type DestinationCloneRequestBodySchema = typeof DestinationCloneRequestBodySchema.infer

export const DestinationCoreConfigSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfigSchema = typeof DestinationCoreConfigSchema.infer

export const DestinationCreateSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: 'string',
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCreateSchema = typeof DestinationCreateSchema.infer

export const DestinationDefinitionIdRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBodySchema =
  typeof DestinationDefinitionIdRequestBodySchema.infer

export const DestinationDefinitionIdWithWorkspaceIdSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceIdSchema =
  typeof DestinationDefinitionIdWithWorkspaceIdSchema.infer

export const NormalizationDestinationDefinitionConfigSchema = type({
  'normalizationIntegrationType?': type('string').describe(
    'a field indicating the type of integration dialect to use for normalization.',
  ),
  'normalizationRepository?': type('string').describe(
    'a field indicating the name of the repository to be used for normalization. If the value of the flag is NULL - normalization is not used.',
  ),
  'normalizationTag?': type('string').describe(
    'a field indicating the tag of the docker repository to be used for normalization.',
  ),
  supported: type('boolean').describe('whether the destination definition supports normalization.'),
  '+': 'reject',
}).describe('describes a normalization config for destination definition')

export type NormalizationDestinationDefinitionConfigSchema =
  typeof NormalizationDestinationDefinitionConfigSchema.infer

export const ReleaseStageSchema = type("'alpha' | 'beta' | 'generally_available' | 'custom'")

export type ReleaseStageSchema = typeof ReleaseStageSchema.infer

export const DestinationDefinitionReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: 'string',
  dockerRepository: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  name: 'string',
  normalizationConfig: NormalizationDestinationDefinitionConfigSchema,
  'protocolVersion?': type('string').describe(
    'The Airbyte Protocol version supported by the connector',
  ),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when this connector was first released, in yyyy-mm-dd format.'),
  'releaseStage?': ReleaseStageSchema,
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  supportsDbt: type('boolean').describe(
    'an optional flag indicating whether DBT is used in the normalization. If the flag value is NULL - DBT is not used.',
  ),
})

export type DestinationDefinitionReadSchema = typeof DestinationDefinitionReadSchema.infer

export const DestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(DestinationDefinitionReadSchema).array(),
})

export type DestinationDefinitionReadListSchema = typeof DestinationDefinitionReadListSchema.infer

export const DestinationDefinitionSpecificationSchema = type('unknown').describe(
  'The specification for what values are required to configure the destinationDefinition.',
)

export type DestinationDefinitionSpecificationSchema =
  typeof DestinationDefinitionSpecificationSchema.infer

export const DestinationDefinitionSpecificationReadSchema = type({
  'advancedAuth?': AdvancedAuthSchema,
  'authSpecification?': AuthSpecificationSchema,
  'connectionSpecification?': DestinationDefinitionSpecificationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'documentationUrl?': 'string',
  jobInfo: SynchronousJobReadSchema,
  'supportedDestinationSyncModes?': type(DestinationSyncModeSchema).array(),
})

export type DestinationDefinitionSpecificationReadSchema =
  typeof DestinationDefinitionSpecificationReadSchema.infer

export const DestinationDefinitionUpdateSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'dockerImageTag?': 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  dockerImageag: 'unknown',
})

export type DestinationDefinitionUpdateSchema = typeof DestinationDefinitionUpdateSchema.infer

export const DestinationIdRequestBodySchema = type({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBodySchema = typeof DestinationIdRequestBodySchema.infer

export const DestinationOauthConsentRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationOauthConsentRequestSchema = typeof DestinationOauthConsentRequestSchema.infer

export const DestinationReadSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: 'string',
  'icon?': 'string',
  name: 'string',
  workspaceId: WorkspaceIdSchema,
})

export type DestinationReadSchema = typeof DestinationReadSchema.infer

export const DestinationReadListSchema = type({ destinations: type(DestinationReadSchema).array() })

export type DestinationReadListSchema = typeof DestinationReadListSchema.infer

export const DestinationSnippetReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: 'string',
  'icon?': 'string',
  name: 'string',
})

export type DestinationSnippetReadSchema = typeof DestinationSnippetReadSchema.infer

export const DestinationUpdateSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationId: DestinationIdSchema,
  name: 'string',
})

export type DestinationUpdateSchema = typeof DestinationUpdateSchema.infer

export const DiscoverCatalogResultSchema = type({ catalogId: 'string.uuid' })

export type DiscoverCatalogResultSchema = typeof DiscoverCatalogResultSchema.infer

export const HealthCheckReadSchema = type({ available: 'boolean' })

export type HealthCheckReadSchema = typeof HealthCheckReadSchema.infer

export const ImportReadSchema = type({ 'reason?': 'string', status: "'succeeded' | 'failed'" })

export type ImportReadSchema = typeof ImportReadSchema.infer

export const ResourceIdSchema = type('string.uuid')

export type ResourceIdSchema = typeof ResourceIdSchema.infer

export const ImportRequestBodySchema = type({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBodySchema = typeof ImportRequestBodySchema.infer

export const InternalOperationResultSchema = type({ succeeded: 'boolean' })

export type InternalOperationResultSchema = typeof InternalOperationResultSchema.infer

export const InvalidInputPropertySchema = type({
  'invalidValue?': 'string',
  'message?': 'string',
  propertyPath: 'string',
})

export type InvalidInputPropertySchema = typeof InvalidInputPropertySchema.infer

export const InvalidInputExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  message: 'string',
  validationErrors: type(InvalidInputPropertySchema).array(),
})

export type InvalidInputExceptionInfoSchema = typeof InvalidInputExceptionInfoSchema.infer

export const JobCreatedAtSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('epoch time of the latest sync job. null if no sync job has taken place.')

export type JobCreatedAtSchema = typeof JobCreatedAtSchema.infer

export const JobIdSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type JobIdSchema = typeof JobIdSchema.infer

export const SourceDefinitionReadSchema = type({
  dockerImageTag: 'string',
  dockerRepository: 'string',
  'documentationUrl?': 'string.url',
  'icon?': 'string',
  name: 'string',
  'protocolVersion?': type('string').describe(
    'The Airbyte Protocol version supported by the connector',
  ),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when this connector was first released, in yyyy-mm-dd format.'),
  'releaseStage?': ReleaseStageSchema,
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceType?': "'api' | 'file' | 'database' | 'custom'",
})

export type SourceDefinitionReadSchema = typeof SourceDefinitionReadSchema.infer

export const JobStatusSchema = type(
  "'pending' | 'running' | 'incomplete' | 'failed' | 'succeeded' | 'cancelled'",
)

export type JobStatusSchema = typeof JobStatusSchema.infer

export const JobDebugReadSchema = type({
  airbyteVersion: 'string',
  configId: 'string',
  configType: JobConfigTypeSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  id: JobIdSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  status: JobStatusSchema,
})

export type JobDebugReadSchema = typeof JobDebugReadSchema.infer

export const WorkflowStateReadSchema = type({ running: 'boolean' })

export type WorkflowStateReadSchema = typeof WorkflowStateReadSchema.infer

export const JobDebugInfoReadSchema = type({
  attempts: type(AttemptInfoReadSchema).array(),
  job: JobDebugReadSchema,
  'workflowState?': WorkflowStateReadSchema,
})

export type JobDebugInfoReadSchema = typeof JobDebugInfoReadSchema.infer

export const JobIdRequestBodySchema = type({ id: JobIdSchema })

export type JobIdRequestBodySchema = typeof JobIdRequestBodySchema.infer

export const ResetConfigSchema = type({
  'streamsToReset?': type(StreamDescriptorSchema).array(),
}).describe(
  'contains information about how a reset was configured. only populated if the job was a reset.',
)

export type ResetConfigSchema = typeof ResetConfigSchema.infer

export const JobReadSchema = type({
  configId: 'string',
  configType: JobConfigTypeSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  id: JobIdSchema,
  'resetConfig?': ResetConfigSchema,
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: JobStatusSchema,
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobReadSchema = typeof JobReadSchema.infer

export const JobInfoLightReadSchema = type({ job: JobReadSchema })

export type JobInfoLightReadSchema = typeof JobInfoLightReadSchema.infer

export const JobInfoReadSchema = type({
  attempts: type(AttemptInfoReadSchema).array(),
  job: JobReadSchema,
})

export type JobInfoReadSchema = typeof JobInfoReadSchema.infer

export const PaginationSchema = type({
  'pageSize?': 'number.integer',
  'rowOffset?': 'number.integer',
})

export type PaginationSchema = typeof PaginationSchema.infer

export const JobListRequestBodySchema = type({
  configId: 'string',
  configTypes: type(JobConfigTypeSchema).array(),
  'includingJobId?': JobIdSchema.describe(
    'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
  ),
  'pagination?': PaginationSchema,
})

export type JobListRequestBodySchema = typeof JobListRequestBodySchema.infer

export const JobOptionalReadSchema = type({ 'job?': JobReadSchema })

export type JobOptionalReadSchema = typeof JobOptionalReadSchema.infer

export const JobWithAttemptsReadSchema = type({
  'attempts?': type(AttemptReadSchema).array(),
  'job?': JobReadSchema,
})

export type JobWithAttemptsReadSchema = typeof JobWithAttemptsReadSchema.infer

export const JobReadListSchema = type({
  jobs: type(JobWithAttemptsReadSchema).array(),
  totalJobCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the total count of jobs for the specified connection'),
})

export type JobReadListSchema = typeof JobReadListSchema.infer

export const KnownExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  message: 'string',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
})

export type KnownExceptionInfoSchema = typeof KnownExceptionInfoSchema.infer

export const LogTypeSchema = type("'server' | 'scheduler'").describe('type/source of logs produced')

export type LogTypeSchema = typeof LogTypeSchema.infer

export const LogsRequestBodySchema = type({ logType: LogTypeSchema })

export type LogsRequestBodySchema = typeof LogsRequestBodySchema.infer

export const NotFoundKnownExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  'id?': 'string',
  message: 'string',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
})

export type NotFoundKnownExceptionInfoSchema = typeof NotFoundKnownExceptionInfoSchema.infer

export const NotificationTypeSchema = type("'slack' | 'customerio'")

export type NotificationTypeSchema = typeof NotificationTypeSchema.infer

export const SlackNotificationConfigurationSchema = type({ webhook: 'string' })

export type SlackNotificationConfigurationSchema = typeof SlackNotificationConfigurationSchema.infer

export const NotificationSchema = type({
  'customerioConfiguration?': CustomerioNotificationConfigurationSchema,
  notificationType: NotificationTypeSchema,
  sendOnFailure: 'boolean',
  sendOnSuccess: 'boolean',
  'slackConfiguration?': SlackNotificationConfigurationSchema,
})

export type NotificationSchema = typeof NotificationSchema.infer

export const NotificationReadSchema = type({
  'message?': 'string',
  status: "'succeeded' | 'failed'",
})

export type NotificationReadSchema = typeof NotificationReadSchema.infer

export const OAuthConsentReadSchema = type({ consentUrl: 'string' })

export type OAuthConsentReadSchema = typeof OAuthConsentReadSchema.infer

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfigurationSchema = typeof OAuthInputConfigurationSchema.infer

export const OperatorDbtSchema = type({
  'dbtArguments?': 'string',
  'dockerImage?': 'string',
  'gitRepoBranch?': 'string',
  gitRepoUrl: 'string',
})

export type OperatorDbtSchema = typeof OperatorDbtSchema.infer

export const OperatorNormalizationSchema = type({ 'option?': "'basic'" })

export type OperatorNormalizationSchema = typeof OperatorNormalizationSchema.infer

export const OperatorTypeSchema = type("'normalization' | 'dbt' | 'webhook'")

export type OperatorTypeSchema = typeof OperatorTypeSchema.infer

export const OperatorWebhookSchema = type({
  'dbtCloud?': type({
    accountId: type('number.integer').describe('The account id associated with the job'),
    jobId: type('number.integer').describe('The job id associated with the job'),
  }),
  'executionBody?': type('string').describe('DEPRECATED. Populate dbtCloud instead.'),
  'executionUrl?': type('string').describe('DEPRECATED. Populate dbtCloud instead.'),
  'webhookConfigId?': type('string.uuid').describe(
    'The id of the webhook configs to use from the workspace.',
  ),
  'webhookType?': "'dbtCloud'",
})

export type OperatorWebhookSchema = typeof OperatorWebhookSchema.infer

export const OperatorConfigurationSchema = type({
  'dbt?': OperatorDbtSchema,
  'normalization?': OperatorNormalizationSchema,
  operatorType: OperatorTypeSchema,
  'webhook?': OperatorWebhookSchema,
})

export type OperatorConfigurationSchema = typeof OperatorConfigurationSchema.infer

export const OperationCreateSchema = type({
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationCreateSchema = typeof OperationCreateSchema.infer

export const OperationIdRequestBodySchema = type({ operationId: OperationIdSchema })

export type OperationIdRequestBodySchema = typeof OperationIdRequestBodySchema.infer

export const OperationReadSchema = type({
  name: 'string',
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationReadSchema = typeof OperationReadSchema.infer

export const OperationReadListSchema = type({ operations: type(OperationReadSchema).array() })

export type OperationReadListSchema = typeof OperationReadListSchema.infer

export const OperationUpdateSchema = type({
  name: 'string',
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdateSchema = typeof OperationUpdateSchema.infer

export const PrivateDestinationDefinitionReadSchema = type({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: 'boolean',
})

export type PrivateDestinationDefinitionReadSchema =
  typeof PrivateDestinationDefinitionReadSchema.infer

export const PrivateDestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(PrivateDestinationDefinitionReadSchema).array(),
})

export type PrivateDestinationDefinitionReadListSchema =
  typeof PrivateDestinationDefinitionReadListSchema.infer

export const PrivateSourceDefinitionReadSchema = type({
  granted: 'boolean',
  sourceDefinition: SourceDefinitionReadSchema,
})

export type PrivateSourceDefinitionReadSchema = typeof PrivateSourceDefinitionReadSchema.infer

export const PrivateSourceDefinitionReadListSchema = type({
  sourceDefinitions: type(PrivateSourceDefinitionReadSchema).array(),
})

export type PrivateSourceDefinitionReadListSchema =
  typeof PrivateSourceDefinitionReadListSchema.infer

export const SaveAttemptSyncConfigRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBodySchema =
  typeof SaveAttemptSyncConfigRequestBodySchema.infer

export const SaveStatsRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  stats: AttemptStatsSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
})

export type SaveStatsRequestBodySchema = typeof SaveStatsRequestBodySchema.infer

export const SchemaChangeSchema = type("'no_change' | 'non_breaking' | 'breaking'")

export type SchemaChangeSchema = typeof SchemaChangeSchema.infer

export const SetInstancewideDestinationOauthParamsRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: 'unknown',
})

export type SetInstancewideDestinationOauthParamsRequestBodySchema =
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema.infer

export const SetInstancewideSourceOauthParamsRequestBodySchema = type({
  params: 'unknown',
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SetInstancewideSourceOauthParamsRequestBodySchema =
  typeof SetInstancewideSourceOauthParamsRequestBodySchema.infer

export const WorkflowIdSchema = type('string')

export type WorkflowIdSchema = typeof WorkflowIdSchema.infer

export const SetWorkflowInAttemptRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  'processingTaskQueue?': 'string',
  workflowId: WorkflowIdSchema,
})

export type SetWorkflowInAttemptRequestBodySchema =
  typeof SetWorkflowInAttemptRequestBodySchema.infer

export const SlugRequestBodySchema = type({ slug: 'string' })

export type SlugRequestBodySchema = typeof SlugRequestBodySchema.infer

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecificationSchema = typeof SourceAuthSpecificationSchema.infer

export const SourceCloneConfigurationSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
})

export type SourceCloneConfigurationSchema = typeof SourceCloneConfigurationSchema.infer

export const SourceCloneRequestBodySchema = type({
  sourceCloneId: SourceIdSchema,
  'sourceConfiguration?': SourceCloneConfigurationSchema,
}).describe(
  'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
)

export type SourceCloneRequestBodySchema = typeof SourceCloneRequestBodySchema.infer

export const SourceCoreConfigSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfigSchema = typeof SourceCoreConfigSchema.infer

export const SourceCreateSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCreateSchema = typeof SourceCreateSchema.infer

export const SourceDefinitionIdRequestBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBodySchema = typeof SourceDefinitionIdRequestBodySchema.infer

export const SourceDefinitionIdWithWorkspaceIdSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceIdSchema =
  typeof SourceDefinitionIdWithWorkspaceIdSchema.infer

export const SourceDefinitionReadListSchema = type({
  sourceDefinitions: type(SourceDefinitionReadSchema).array(),
})

export type SourceDefinitionReadListSchema = typeof SourceDefinitionReadListSchema.infer

export const SourceDefinitionSpecificationSchema = type({}).describe(
  'The specification for what values are required to configure the sourceDefinition.',
)

export type SourceDefinitionSpecificationSchema = typeof SourceDefinitionSpecificationSchema.infer

export const SourceDefinitionSpecificationReadSchema = type({
  'advancedAuth?': AdvancedAuthSchema,
  'authSpecification?': AuthSpecificationSchema,
  'connectionSpecification?': SourceDefinitionSpecificationSchema,
  'documentationUrl?': 'string',
  jobInfo: SynchronousJobReadSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionSpecificationReadSchema =
  typeof SourceDefinitionSpecificationReadSchema.infer

export const SourceDefinitionUpdateSchema = type({
  dockerImageTag: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
}).describe(
  'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
)

export type SourceDefinitionUpdateSchema = typeof SourceDefinitionUpdateSchema.infer

export const SourceDiscoverSchemaReadSchema = type({
  'breakingChange?': 'boolean',
  'catalog?': AirbyteCatalogSchema,
  'catalogDiff?': CatalogDiffSchema,
  'catalogId?': 'string.uuid',
  'connectionStatus?': ConnectionStatusSchema,
  jobInfo: SynchronousJobReadSchema,
}).describe(
  'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo will aways be present and its status be used to determine if the job was successful or not.',
)

export type SourceDiscoverSchemaReadSchema = typeof SourceDiscoverSchemaReadSchema.infer

export const SourceDiscoverSchemaRequestBodySchema = type({
  'connectionId?': 'string.uuid',
  'disable_cache?': 'boolean',
  'notifySchemaChange?': 'boolean',
  sourceId: SourceIdSchema,
})

export type SourceDiscoverSchemaRequestBodySchema =
  typeof SourceDiscoverSchemaRequestBodySchema.infer

export const SourceDiscoverSchemaWriteRequestBodySchema = type({
  catalog: AirbyteCatalogSchema,
  'configurationHash?': 'string',
  'connectorVersion?': 'string',
  'sourceId?': SourceIdSchema,
}).describe('to write this requested object to database.')

export type SourceDiscoverSchemaWriteRequestBodySchema =
  typeof SourceDiscoverSchemaWriteRequestBodySchema.infer

export const SourceIdRequestBodySchema = type({ sourceId: SourceIdSchema })

export type SourceIdRequestBodySchema = typeof SourceIdRequestBodySchema.infer

export const SourceOauthConsentRequestSchema = type({
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceOauthConsentRequestSchema = typeof SourceOauthConsentRequestSchema.infer

export const SourceReadSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  'icon?': 'string',
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: 'string',
  workspaceId: WorkspaceIdSchema,
})

export type SourceReadSchema = typeof SourceReadSchema.infer

export const SourceReadListSchema = type({ sources: type(SourceReadSchema).array() })

export type SourceReadListSchema = typeof SourceReadListSchema.infer

export const SourceSnippetReadSchema = type({
  'icon?': 'string',
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: 'string',
})

export type SourceSnippetReadSchema = typeof SourceSnippetReadSchema.infer

export const SourceUpdateSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceId: SourceIdSchema,
})

export type SourceUpdateSchema = typeof SourceUpdateSchema.infer

export const UploadReadSchema = type({
  'resourceId?': ResourceIdSchema,
  status: "'succeeded' | 'failed'",
})

export type UploadReadSchema = typeof UploadReadSchema.infer

export const WebBackendCheckUpdatesReadSchema = type({
  destinationDefinitions: 'number.integer',
  sourceDefinitions: 'number.integer',
}).describe('Summary of source and destination definitions that could be updated')

export type WebBackendCheckUpdatesReadSchema = typeof WebBackendCheckUpdatesReadSchema.infer

export const WebBackendConnectionCreateSchema = type({
  destinationId: DestinationIdSchema,
  'geography?': GeographySchema,
  'name?': type('string').describe('Optional name of the connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'operationIds?': type(OperationIdSchema).array(),
  'operations?': type(OperationCreateSchema).array(),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'sourceCatalogId?': 'string.uuid',
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  'syncCatalog?': AirbyteCatalogSchema,
})

export type WebBackendConnectionCreateSchema = typeof WebBackendConnectionCreateSchema.infer

export const WebBackendConnectionListItemSchema = type({
  connectionId: ConnectionIdSchema,
  destination: DestinationSnippetReadSchema,
  isSyncing: 'boolean',
  'latestSyncJobCreatedAt?': JobCreatedAtSchema,
  'latestSyncJobStatus?': JobStatusSchema,
  name: 'string',
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  schemaChange: SchemaChangeSchema,
  source: SourceSnippetReadSchema,
  status: ConnectionStatusSchema,
}).describe('Information about a connection that shows up in the connection list view.')

export type WebBackendConnectionListItemSchema = typeof WebBackendConnectionListItemSchema.infer

export const WebBackendConnectionListRequestBodySchema = type({
  'destinationId?': type(DestinationIdSchema).array(),
  'sourceId?': type(SourceIdSchema).array(),
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendConnectionListRequestBodySchema =
  typeof WebBackendConnectionListRequestBodySchema.infer

export const WebBackendConnectionReadSchema = type({
  'catalogDiff?': CatalogDiffSchema,
  'catalogId?': 'string.uuid',
  connectionId: ConnectionIdSchema,
  destination: DestinationReadSchema,
  destinationId: DestinationIdSchema,
  'geography?': GeographySchema,
  isSyncing: 'boolean',
  'latestSyncJobCreatedAt?': JobCreatedAtSchema,
  'latestSyncJobStatus?': JobStatusSchema,
  name: 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  notifySchemaChanges: 'boolean',
  'operationIds?': type(OperationIdSchema).array(),
  'operations?': type(OperationReadSchema).array(),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  schemaChange: SchemaChangeSchema,
  source: SourceReadSchema,
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export type WebBackendConnectionReadSchema = typeof WebBackendConnectionReadSchema.infer

export const WebBackendConnectionReadListSchema = type({
  connections: type(WebBackendConnectionListItemSchema).array(),
})

export type WebBackendConnectionReadListSchema = typeof WebBackendConnectionReadListSchema.infer

export const WebBackendConnectionRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  'withRefreshedCatalog?': 'boolean',
})

export type WebBackendConnectionRequestBodySchema =
  typeof WebBackendConnectionRequestBodySchema.infer

export const WebBackendOperationCreateOrUpdateSchema = type({
  name: 'string',
  'operationId?': OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendOperationCreateOrUpdateSchema =
  typeof WebBackendOperationCreateOrUpdateSchema.infer

export const WebBackendConnectionUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  'geography?': GeographySchema,
  'name?': type('string').describe('Name that will be set to the connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'notifySchemaChanges?': 'boolean',
  'operations?': type(WebBackendOperationCreateOrUpdateSchema).array(),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'skipReset?': 'boolean',
  'sourceCatalogId?': 'string.uuid',
  'status?': ConnectionStatusSchema,
  'syncCatalog?': AirbyteCatalogSchema,
}).describe(
  'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
)

export type WebBackendConnectionUpdateSchema = typeof WebBackendConnectionUpdateSchema.infer

export const WebBackendGeographiesListResultSchema = type({
  geographies: type(GeographySchema).array(),
})

export type WebBackendGeographiesListResultSchema =
  typeof WebBackendGeographiesListResultSchema.infer

export const WebBackendWorkspaceStateSchema = type({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceStateSchema = typeof WebBackendWorkspaceStateSchema.infer

export const WebBackendWorkspaceStateResultSchema = type({
  hasConnections: 'boolean',
  hasDestinations: 'boolean',
  hasSources: 'boolean',
})

export type WebBackendWorkspaceStateResultSchema = typeof WebBackendWorkspaceStateResultSchema.infer

export const WebhookConfigReadSchema = type({
  id: 'string.uuid',
  'name?': type('string').describe('human-readable name e.g. for display in UI'),
}).describe('the readable info for a webhook config; omits sensitive info e.g. auth token')

export type WebhookConfigReadSchema = typeof WebhookConfigReadSchema.infer

export const WebhookConfigWriteSchema = type({
  'authToken?': type('string').describe(
    'an auth token, to be passed as the value for an HTTP Authorization header.',
  ),
  'name?': type('string').describe('human readable name for this webhook e.g. for UI display.'),
  'validationUrl?': type('string').describe(
    'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
  ),
})

export type WebhookConfigWriteSchema = typeof WebhookConfigWriteSchema.infer

export const WorkspaceCreateSchema = type({
  'anonymousDataCollection?': 'boolean',
  'defaultGeography?': GeographySchema,
  'displaySetupWizard?': 'boolean',
  'email?': 'string.email',
  name: 'string',
  'news?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'securityUpdates?': 'boolean',
  'webhookConfigs?': type(WebhookConfigWriteSchema).array(),
})

export type WorkspaceCreateSchema = typeof WorkspaceCreateSchema.infer

export const WorkspaceGiveFeedbackSchema = type({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedbackSchema = typeof WorkspaceGiveFeedbackSchema.infer

export const WorkspaceIdRequestBodySchema = type({ workspaceId: WorkspaceIdSchema })

export type WorkspaceIdRequestBodySchema = typeof WorkspaceIdRequestBodySchema.infer

export const WorkspaceReadSchema = type({
  'anonymousDataCollection?': 'boolean',
  customerId: CustomerIdSchema,
  'defaultGeography?': GeographySchema,
  'displaySetupWizard?': 'boolean',
  'email?': 'string.email',
  'feedbackDone?': 'boolean',
  'firstCompletedSync?': 'boolean',
  initialSetupComplete: 'boolean',
  name: 'string',
  'news?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'securityUpdates?': 'boolean',
  slug: 'string',
  'webhookConfigs?': type(WebhookConfigReadSchema).array(),
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceReadSchema = typeof WorkspaceReadSchema.infer

export const WorkspaceReadListSchema = type({ workspaces: type(WorkspaceReadSchema).array() })

export type WorkspaceReadListSchema = typeof WorkspaceReadListSchema.infer

export const WorkspaceUpdateSchema = type({
  'anonymousDataCollection?': 'boolean',
  'defaultGeography?': GeographySchema,
  'displaySetupWizard?': 'boolean',
  'email?': 'string.email',
  'initialSetupComplete?': 'boolean',
  'news?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'securityUpdates?': 'boolean',
  'webhookConfigs?': type(WebhookConfigWriteSchema).array(),
  workspaceId: WorkspaceIdSchema,
}).describe(
  'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
)

export type WorkspaceUpdateSchema = typeof WorkspaceUpdateSchema.infer

export const WorkspaceUpdateNameSchema = type({ name: 'string', workspaceId: WorkspaceIdSchema })

export type WorkspaceUpdateNameSchema = typeof WorkspaceUpdateNameSchema.infer
