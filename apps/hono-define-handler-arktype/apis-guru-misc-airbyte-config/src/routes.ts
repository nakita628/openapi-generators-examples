import { defineHandler } from 'hono/factory'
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

export type ActorCatalogWithUpdatedAt = typeof ActorCatalogWithUpdatedAtSchema.infer

export const ResourceRequirementsSchema = type({
  'cpu_limit?': 'string',
  'cpu_request?': 'string',
  'memory_limit?': 'string',
  'memory_request?': 'string',
}).describe('optional resource requirements to run workers (blank for unbounded allocations)')

export type ResourceRequirements = typeof ResourceRequirementsSchema.infer

export const JobTypeSchema = type(
  "'get_spec' | 'check_connection' | 'discover_schema' | 'sync' | 'reset_connection' | 'connection_updater' | 'replicate'",
).describe('enum that describes the different types of jobs that the platform runs.')

export type JobType = typeof JobTypeSchema.infer

export const JobTypeResourceLimitSchema = type({
  jobType: JobTypeSchema,
  resourceRequirements: ResourceRequirementsSchema,
  '+': 'reject',
}).describe(
  'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
)

export type JobTypeResourceLimit = typeof JobTypeResourceLimitSchema.infer

export const ActorDefinitionResourceRequirementsSchema = type({
  'default?': ResourceRequirementsSchema,
  'jobSpecific?': type(JobTypeResourceLimitSchema).array(),
  '+': 'reject',
}).describe(
  'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
)

export type ActorDefinitionResourceRequirements =
  typeof ActorDefinitionResourceRequirementsSchema.infer

export const OAuthConfigurationSchema = type('unknown').describe(
  'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
)

export type OAuthConfiguration = typeof OAuthConfigurationSchema.infer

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

export type OAuthConfigSpecification = typeof OAuthConfigSpecificationSchema.infer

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

export type AdvancedAuth = typeof AdvancedAuthSchema.infer

export const AirbyteArchiveSchema = type('File').describe(
  'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
)

export type AirbyteArchive = typeof AirbyteArchiveSchema.infer

export const DestinationSyncModeSchema = type("'append' | 'overwrite' | 'append_dedup'")

export type DestinationSyncMode = typeof DestinationSyncModeSchema.infer

export const SelectedFieldInfoSchema = type({ 'fieldPath?': 'string[]' }).describe(
  'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
)

export type SelectedFieldInfo = typeof SelectedFieldInfoSchema.infer

export const SyncModeSchema = type("'full_refresh' | 'incremental'")

export type SyncMode = typeof SyncModeSchema.infer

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

export type AirbyteStreamConfiguration = typeof AirbyteStreamConfigurationSchema.infer

export const StreamJsonSchemaSchema = type({}).describe('Stream schema using Json Schema specs.')

export type StreamJsonSchema = typeof StreamJsonSchemaSchema.infer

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

export type AirbyteStream = typeof AirbyteStreamSchema.infer

export const AirbyteStreamAndConfigurationSchema = type({
  'config?': AirbyteStreamConfigurationSchema,
  'stream?': AirbyteStreamSchema,
  '+': 'reject',
}).describe(
  'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
)

export type AirbyteStreamAndConfiguration = typeof AirbyteStreamAndConfigurationSchema.infer

export const AirbyteCatalogSchema = type({
  streams: type(AirbyteStreamAndConfigurationSchema).array(),
}).describe('describes the available schema (catalog).')

export type AirbyteCatalog = typeof AirbyteCatalogSchema.infer

export const AttemptFailureOriginSchema = type(
  "'source' | 'destination' | 'replication' | 'persistence' | 'normalization' | 'dbt' | 'airbyte_platform' | 'unknown'",
).describe(
  'Indicates where the error originated. If not set, the origin of error is not well known.',
)

export type AttemptFailureOrigin = typeof AttemptFailureOriginSchema.infer

export const AttemptFailureTypeSchema = type(
  "'config_error' | 'system_error' | 'manual_cancellation' | 'refresh_schema'",
).describe(
  'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
)

export type AttemptFailureType = typeof AttemptFailureTypeSchema.infer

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

export type AttemptFailureReason = typeof AttemptFailureReasonSchema.infer

export const AttemptFailureSummarySchema = type({
  failures: type(AttemptFailureReasonSchema).array(),
  'partialSuccess?': type('boolean').describe(
    'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
  ),
})

export type AttemptFailureSummary = typeof AttemptFailureSummarySchema.infer

export const AttemptStatusSchema = type("'running' | 'failed' | 'succeeded'")

export type AttemptStatus = typeof AttemptStatusSchema.infer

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

export type AttemptStats = typeof AttemptStatsSchema.infer

export const AttemptStreamStatsSchema = type({
  stats: AttemptStatsSchema,
  streamName: 'string',
  'streamNamespace?': 'string',
})

export type AttemptStreamStats = typeof AttemptStreamStatsSchema.infer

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

export type AttemptRead = typeof AttemptReadSchema.infer

export const LogReadSchema = type({ logLines: 'string[]' })

export type LogRead = typeof LogReadSchema.infer

export const AttemptInfoReadSchema = type({ attempt: AttemptReadSchema, logs: LogReadSchema })

export type AttemptInfoRead = typeof AttemptInfoReadSchema.infer

export const AttemptNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type AttemptNumber = typeof AttemptNumberSchema.infer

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

export type AttemptNormalizationStatusRead = typeof AttemptNormalizationStatusReadSchema.infer

export const AttemptNormalizationStatusReadListSchema = type({
  'attemptNormalizationStatuses?': type(AttemptNormalizationStatusReadSchema).array(),
})

export type AttemptNormalizationStatusReadList =
  typeof AttemptNormalizationStatusReadListSchema.infer

export const DestinationConfigurationSchema = type('unknown').describe(
  'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
)

export type DestinationConfiguration = typeof DestinationConfigurationSchema.infer

export const SourceConfigurationSchema = type('unknown').describe(
  'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
)

export type SourceConfiguration = typeof SourceConfigurationSchema.infer

export const ConnectionIdSchema = type('string.uuid')

export type ConnectionId = typeof ConnectionIdSchema.infer

export const StateBlobSchema = type({})

export type StateBlob = typeof StateBlobSchema.infer

export const StreamDescriptorSchema = type({ name: 'string', 'namespace?': 'string' })

export type StreamDescriptor = typeof StreamDescriptorSchema.infer

export const StreamStateSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  'streamState?': StateBlobSchema,
})

export type StreamState = typeof StreamStateSchema.infer

export const GlobalStateSchema = type({
  'shared_state?': StateBlobSchema,
  streamStates: type(StreamStateSchema).array(),
})

export type GlobalState = typeof GlobalStateSchema.infer

export const ConnectionStateTypeSchema = type("'global' | 'stream' | 'legacy' | 'not_set'")

export type ConnectionStateType = typeof ConnectionStateTypeSchema.infer

export const ConnectionStateSchema = type({
  connectionId: ConnectionIdSchema,
  'globalState?': GlobalStateSchema,
  'state?': StateBlobSchema,
  stateType: ConnectionStateTypeSchema,
  'streamState?': type(StreamStateSchema).array(),
}).describe(
  'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
)

export type ConnectionState = typeof ConnectionStateSchema.infer

export const AttemptSyncConfigSchema = type({
  destinationConfiguration: DestinationConfigurationSchema,
  sourceConfiguration: SourceConfigurationSchema,
  'state?': ConnectionStateSchema,
})

export type AttemptSyncConfig = typeof AttemptSyncConfigSchema.infer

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

export type OAuth2Specification = typeof OAuth2SpecificationSchema.infer

export const AuthSpecificationSchema = type({
  'auth_type?': "'oauth2.0'",
  'oauth2Specification?': OAuth2SpecificationSchema,
})

export type AuthSpecification = typeof AuthSpecificationSchema.infer

export const FieldSchemaSchema = type({}).describe('JSONSchema representation of the field')

export type FieldSchema = typeof FieldSchemaSchema.infer

export const FieldAddSchema = type({ 'schema?': FieldSchemaSchema })

export type FieldAdd = typeof FieldAddSchema.infer

export const FieldNameSchema = type('string[]').describe(
  'A field name is a list of strings that form the path to the field.',
)

export type FieldName = typeof FieldNameSchema.infer

export const FieldRemoveSchema = type({ 'schema?': FieldSchemaSchema })

export type FieldRemove = typeof FieldRemoveSchema.infer

export const FieldSchemaUpdateSchema = type({
  newSchema: FieldSchemaSchema,
  oldSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdate = typeof FieldSchemaUpdateSchema.infer

export const FieldTransformSchema = type({
  'addField?': FieldAddSchema,
  breaking: 'boolean',
  fieldName: FieldNameSchema,
  'removeField?': FieldRemoveSchema,
  transformType: "'add_field' | 'remove_field' | 'update_field_schema'",
  'updateFieldSchema?': FieldSchemaUpdateSchema,
}).describe('Describes the difference between two Streams.')

export type FieldTransform = typeof FieldTransformSchema.infer

export const StreamTransformSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  transformType: "'add_stream' | 'remove_stream' | 'update_stream'",
  'updateStream?': type(FieldTransformSchema)
    .array()
    .describe('list of field transformations. order does not matter.'),
})

export type StreamTransform = typeof StreamTransformSchema.infer

export const CatalogDiffSchema = type({
  transforms: type(StreamTransformSchema)
    .array()
    .describe('list of stream transformations. order does not matter.'),
}).describe('Describes the difference between two Airbyte catalogs.')

export type CatalogDiff = typeof CatalogDiffSchema.infer

export const JobConfigTypeSchema = type(
  "'check_connection_source' | 'check_connection_destination' | 'discover_schema' | 'get_spec' | 'sync' | 'reset_connection'",
)

export type JobConfigType = typeof JobConfigTypeSchema.infer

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

export type SynchronousJobRead = typeof SynchronousJobReadSchema.infer

export const CheckConnectionReadSchema = type({
  jobInfo: SynchronousJobReadSchema,
  'message?': 'string',
  status: "'succeeded' | 'failed'",
})

export type CheckConnectionRead = typeof CheckConnectionReadSchema.infer

export const CheckOperationReadSchema = type({
  'message?': 'string',
  status: "'succeeded' | 'failed'",
})

export type CheckOperationRead = typeof CheckOperationReadSchema.infer

export const DestinationDefinitionIdSchema = type('string.uuid')

export type DestinationDefinitionId = typeof DestinationDefinitionIdSchema.infer

export const DestinationIdSchema = type('string.uuid')

export type DestinationId = typeof DestinationIdSchema.infer

export const WorkspaceIdSchema = type('string.uuid')

export type WorkspaceId = typeof WorkspaceIdSchema.infer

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

export type CompleteDestinationOAuthRequest = typeof CompleteDestinationOAuthRequestSchema.infer

export const CompleteOAuthResponseSchema = type('unknown')

export type CompleteOAuthResponse = typeof CompleteOAuthResponseSchema.infer

export const SourceDefinitionIdSchema = type('string.uuid')

export type SourceDefinitionId = typeof SourceDefinitionIdSchema.infer

export const SourceIdSchema = type('string.uuid')

export type SourceId = typeof SourceIdSchema.infer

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

export type CompleteSourceOauthRequest = typeof CompleteSourceOauthRequestSchema.infer

export const GeographySchema = type("'auto' | 'us' | 'eu'")

export type Geography = typeof GeographySchema.infer

export const NamespaceDefinitionTypeSchema = type(
  "'source' | 'destination' | 'customformat'",
).describe('Method used for computing final namespace in destination')

export type NamespaceDefinitionType = typeof NamespaceDefinitionTypeSchema.infer

export const NonBreakingChangesPreferenceSchema = type("'ignore' | 'disable'")

export type NonBreakingChangesPreference = typeof NonBreakingChangesPreferenceSchema.infer

export const OperationIdSchema = type('string.uuid')

export type OperationId = typeof OperationIdSchema.infer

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

export type ConnectionSchedule = typeof ConnectionScheduleSchema.infer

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

export type ConnectionScheduleData = typeof ConnectionScheduleDataSchema.infer

export const ConnectionScheduleTypeSchema = type("'manual' | 'basic' | 'cron'").describe(
  'determine how the schedule data should be interpreted',
)

export type ConnectionScheduleType = typeof ConnectionScheduleTypeSchema.infer

export const ConnectionStatusSchema = type("'active' | 'inactive' | 'deprecated'").describe(
  'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
)

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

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

export type ConnectionCreate = typeof ConnectionCreateSchema.infer

export const ConnectionIdRequestBodySchema = type({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBody = typeof ConnectionIdRequestBodySchema.infer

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

export type ConnectionRead = typeof ConnectionReadSchema.infer

export const ConnectionReadListSchema = type({ connections: type(ConnectionReadSchema).array() })

export type ConnectionReadList = typeof ConnectionReadListSchema.infer

export const DestinationSearchSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'destinationDefinitionId?': DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'destinationName?': 'string',
  'name?': 'string',
  'workspaceId?': WorkspaceIdSchema,
})

export type DestinationSearch = typeof DestinationSearchSchema.infer

export const SourceSearchSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
  'sourceDefinitionId?': SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  'sourceName?': 'string',
  'workspaceId?': WorkspaceIdSchema,
})

export type SourceSearch = typeof SourceSearchSchema.infer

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

export type ConnectionSearch = typeof ConnectionSearchSchema.infer

export const ConnectionStateCreateOrUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdate = typeof ConnectionStateCreateOrUpdateSchema.infer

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

export type ConnectionUpdate = typeof ConnectionUpdateSchema.infer

export const DestinationDefinitionCreateSchema = type({
  dockerImageTag: 'string',
  dockerRepository: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  name: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
})

export type DestinationDefinitionCreate = typeof DestinationDefinitionCreateSchema.infer

export const CustomDestinationDefinitionCreateSchema = type({
  destinationDefinition: DestinationDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomDestinationDefinitionCreate = typeof CustomDestinationDefinitionCreateSchema.infer

export const SourceDefinitionCreateSchema = type({
  dockerImageTag: 'string',
  dockerRepository: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  name: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
})

export type SourceDefinitionCreate = typeof SourceDefinitionCreateSchema.infer

export const CustomSourceDefinitionCreateSchema = type({
  sourceDefinition: SourceDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomSourceDefinitionCreate = typeof CustomSourceDefinitionCreateSchema.infer

export const CustomerIdSchema = type('string.uuid')

export type CustomerId = typeof CustomerIdSchema.infer

export const CustomerioNotificationConfigurationSchema = type({})

export type CustomerioNotificationConfiguration =
  typeof CustomerioNotificationConfigurationSchema.infer

export const DataTypeSchema = type("'string' | 'number' | 'boolean' | 'object' | 'array'")

export type DataType = typeof DataTypeSchema.infer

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

export type DbMigrationState = typeof DbMigrationStateSchema.infer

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

export type DbMigrationRead = typeof DbMigrationReadSchema.infer

export const DbMigrationExecutionReadSchema = type({
  'executedMigrations?': type(DbMigrationReadSchema).array(),
  'initialVersion?': 'string',
  'targetVersion?': 'string',
})

export type DbMigrationExecutionRead = typeof DbMigrationExecutionReadSchema.infer

export const DbMigrationReadListSchema = type({
  'migrations?': type(DbMigrationReadSchema).array(),
})

export type DbMigrationReadList = typeof DbMigrationReadListSchema.infer

export const DbMigrationRequestBodySchema = type({ database: 'string' })

export type DbMigrationRequestBody = typeof DbMigrationRequestBodySchema.infer

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecification = typeof DestinationAuthSpecificationSchema.infer

export const DestinationCloneConfigurationSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
})

export type DestinationCloneConfiguration = typeof DestinationCloneConfigurationSchema.infer

export const DestinationCloneRequestBodySchema = type({
  destinationCloneId: DestinationIdSchema,
  'destinationConfiguration?': DestinationCloneConfigurationSchema,
}).describe(
  'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
)

export type DestinationCloneRequestBody = typeof DestinationCloneRequestBodySchema.infer

export const DestinationCoreConfigSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfig = typeof DestinationCoreConfigSchema.infer

export const DestinationCreateSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: 'string',
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCreate = typeof DestinationCreateSchema.infer

export const DestinationDefinitionIdRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBody =
  typeof DestinationDefinitionIdRequestBodySchema.infer

export const DestinationDefinitionIdWithWorkspaceIdSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceId =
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

export type NormalizationDestinationDefinitionConfig =
  typeof NormalizationDestinationDefinitionConfigSchema.infer

export const ReleaseStageSchema = type("'alpha' | 'beta' | 'generally_available' | 'custom'")

export type ReleaseStage = typeof ReleaseStageSchema.infer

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

export type DestinationDefinitionRead = typeof DestinationDefinitionReadSchema.infer

export const DestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(DestinationDefinitionReadSchema).array(),
})

export type DestinationDefinitionReadList = typeof DestinationDefinitionReadListSchema.infer

export const DestinationDefinitionSpecificationSchema = type('unknown').describe(
  'The specification for what values are required to configure the destinationDefinition.',
)

export type DestinationDefinitionSpecification =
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

export type DestinationDefinitionSpecificationRead =
  typeof DestinationDefinitionSpecificationReadSchema.infer

export const DestinationDefinitionUpdateSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'dockerImageTag?': 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  dockerImageag: 'unknown',
})

export type DestinationDefinitionUpdate = typeof DestinationDefinitionUpdateSchema.infer

export const DestinationIdRequestBodySchema = type({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBody = typeof DestinationIdRequestBodySchema.infer

export const DestinationOauthConsentRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationOauthConsentRequest = typeof DestinationOauthConsentRequestSchema.infer

export const DestinationReadSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: 'string',
  'icon?': 'string',
  name: 'string',
  workspaceId: WorkspaceIdSchema,
})

export type DestinationRead = typeof DestinationReadSchema.infer

export const DestinationReadListSchema = type({ destinations: type(DestinationReadSchema).array() })

export type DestinationReadList = typeof DestinationReadListSchema.infer

export const DestinationSnippetReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: 'string',
  'icon?': 'string',
  name: 'string',
})

export type DestinationSnippetRead = typeof DestinationSnippetReadSchema.infer

export const DestinationUpdateSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationId: DestinationIdSchema,
  name: 'string',
})

export type DestinationUpdate = typeof DestinationUpdateSchema.infer

export const DiscoverCatalogResultSchema = type({ catalogId: 'string.uuid' })

export type DiscoverCatalogResult = typeof DiscoverCatalogResultSchema.infer

export const HealthCheckReadSchema = type({ available: 'boolean' })

export type HealthCheckRead = typeof HealthCheckReadSchema.infer

export const ImportReadSchema = type({ 'reason?': 'string', status: "'succeeded' | 'failed'" })

export type ImportRead = typeof ImportReadSchema.infer

export const ResourceIdSchema = type('string.uuid')

export type ResourceId = typeof ResourceIdSchema.infer

export const ImportRequestBodySchema = type({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBody = typeof ImportRequestBodySchema.infer

export const InternalOperationResultSchema = type({ succeeded: 'boolean' })

export type InternalOperationResult = typeof InternalOperationResultSchema.infer

export const InvalidInputPropertySchema = type({
  'invalidValue?': 'string',
  'message?': 'string',
  propertyPath: 'string',
})

export type InvalidInputProperty = typeof InvalidInputPropertySchema.infer

export const InvalidInputExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  message: 'string',
  validationErrors: type(InvalidInputPropertySchema).array(),
})

export type InvalidInputExceptionInfo = typeof InvalidInputExceptionInfoSchema.infer

export const JobCreatedAtSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('epoch time of the latest sync job. null if no sync job has taken place.')

export type JobCreatedAt = typeof JobCreatedAtSchema.infer

export const JobIdSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type JobId = typeof JobIdSchema.infer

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

export type SourceDefinitionRead = typeof SourceDefinitionReadSchema.infer

export const JobStatusSchema = type(
  "'pending' | 'running' | 'incomplete' | 'failed' | 'succeeded' | 'cancelled'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const JobDebugReadSchema = type({
  airbyteVersion: 'string',
  configId: 'string',
  configType: JobConfigTypeSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  id: JobIdSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  status: JobStatusSchema,
})

export type JobDebugRead = typeof JobDebugReadSchema.infer

export const WorkflowStateReadSchema = type({ running: 'boolean' })

export type WorkflowStateRead = typeof WorkflowStateReadSchema.infer

export const JobDebugInfoReadSchema = type({
  attempts: type(AttemptInfoReadSchema).array(),
  job: JobDebugReadSchema,
  'workflowState?': WorkflowStateReadSchema,
})

export type JobDebugInfoRead = typeof JobDebugInfoReadSchema.infer

export const JobIdRequestBodySchema = type({ id: JobIdSchema })

export type JobIdRequestBody = typeof JobIdRequestBodySchema.infer

export const ResetConfigSchema = type({
  'streamsToReset?': type(StreamDescriptorSchema).array(),
}).describe(
  'contains information about how a reset was configured. only populated if the job was a reset.',
)

export type ResetConfig = typeof ResetConfigSchema.infer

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

export type JobRead = typeof JobReadSchema.infer

export const JobInfoLightReadSchema = type({ job: JobReadSchema })

export type JobInfoLightRead = typeof JobInfoLightReadSchema.infer

export const JobInfoReadSchema = type({
  attempts: type(AttemptInfoReadSchema).array(),
  job: JobReadSchema,
})

export type JobInfoRead = typeof JobInfoReadSchema.infer

export const PaginationSchema = type({
  'pageSize?': 'number.integer',
  'rowOffset?': 'number.integer',
})

export type Pagination = typeof PaginationSchema.infer

export const JobListRequestBodySchema = type({
  configId: 'string',
  configTypes: type(JobConfigTypeSchema).array(),
  'includingJobId?': JobIdSchema.describe(
    'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
  ),
  'pagination?': PaginationSchema,
})

export type JobListRequestBody = typeof JobListRequestBodySchema.infer

export const JobOptionalReadSchema = type({ 'job?': JobReadSchema })

export type JobOptionalRead = typeof JobOptionalReadSchema.infer

export const JobWithAttemptsReadSchema = type({
  'attempts?': type(AttemptReadSchema).array(),
  'job?': JobReadSchema,
})

export type JobWithAttemptsRead = typeof JobWithAttemptsReadSchema.infer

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

export type JobReadList = typeof JobReadListSchema.infer

export const KnownExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  message: 'string',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
})

export type KnownExceptionInfo = typeof KnownExceptionInfoSchema.infer

export const LogTypeSchema = type("'server' | 'scheduler'").describe('type/source of logs produced')

export type LogType = typeof LogTypeSchema.infer

export const LogsRequestBodySchema = type({ logType: LogTypeSchema })

export type LogsRequestBody = typeof LogsRequestBodySchema.infer

export const NotFoundKnownExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  'id?': 'string',
  message: 'string',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
})

export type NotFoundKnownExceptionInfo = typeof NotFoundKnownExceptionInfoSchema.infer

export const NotificationTypeSchema = type("'slack' | 'customerio'")

export type NotificationType = typeof NotificationTypeSchema.infer

export const SlackNotificationConfigurationSchema = type({ webhook: 'string' })

export type SlackNotificationConfiguration = typeof SlackNotificationConfigurationSchema.infer

export const NotificationSchema = type({
  'customerioConfiguration?': CustomerioNotificationConfigurationSchema,
  notificationType: NotificationTypeSchema,
  sendOnFailure: 'boolean',
  sendOnSuccess: 'boolean',
  'slackConfiguration?': SlackNotificationConfigurationSchema,
})

export type Notification = typeof NotificationSchema.infer

export const NotificationReadSchema = type({
  'message?': 'string',
  status: "'succeeded' | 'failed'",
})

export type NotificationRead = typeof NotificationReadSchema.infer

export const OAuthConsentReadSchema = type({ consentUrl: 'string' })

export type OAuthConsentRead = typeof OAuthConsentReadSchema.infer

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = typeof OAuthInputConfigurationSchema.infer

export const OperatorDbtSchema = type({
  'dbtArguments?': 'string',
  'dockerImage?': 'string',
  'gitRepoBranch?': 'string',
  gitRepoUrl: 'string',
})

export type OperatorDbt = typeof OperatorDbtSchema.infer

export const OperatorNormalizationSchema = type({ 'option?': "'basic'" })

export type OperatorNormalization = typeof OperatorNormalizationSchema.infer

export const OperatorTypeSchema = type("'normalization' | 'dbt' | 'webhook'")

export type OperatorType = typeof OperatorTypeSchema.infer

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

export type OperatorWebhook = typeof OperatorWebhookSchema.infer

export const OperatorConfigurationSchema = type({
  'dbt?': OperatorDbtSchema,
  'normalization?': OperatorNormalizationSchema,
  operatorType: OperatorTypeSchema,
  'webhook?': OperatorWebhookSchema,
})

export type OperatorConfiguration = typeof OperatorConfigurationSchema.infer

export const OperationCreateSchema = type({
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationCreate = typeof OperationCreateSchema.infer

export const OperationIdRequestBodySchema = type({ operationId: OperationIdSchema })

export type OperationIdRequestBody = typeof OperationIdRequestBodySchema.infer

export const OperationReadSchema = type({
  name: 'string',
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationRead = typeof OperationReadSchema.infer

export const OperationReadListSchema = type({ operations: type(OperationReadSchema).array() })

export type OperationReadList = typeof OperationReadListSchema.infer

export const OperationUpdateSchema = type({
  name: 'string',
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdate = typeof OperationUpdateSchema.infer

export const PrivateDestinationDefinitionReadSchema = type({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: 'boolean',
})

export type PrivateDestinationDefinitionRead = typeof PrivateDestinationDefinitionReadSchema.infer

export const PrivateDestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(PrivateDestinationDefinitionReadSchema).array(),
})

export type PrivateDestinationDefinitionReadList =
  typeof PrivateDestinationDefinitionReadListSchema.infer

export const PrivateSourceDefinitionReadSchema = type({
  granted: 'boolean',
  sourceDefinition: SourceDefinitionReadSchema,
})

export type PrivateSourceDefinitionRead = typeof PrivateSourceDefinitionReadSchema.infer

export const PrivateSourceDefinitionReadListSchema = type({
  sourceDefinitions: type(PrivateSourceDefinitionReadSchema).array(),
})

export type PrivateSourceDefinitionReadList = typeof PrivateSourceDefinitionReadListSchema.infer

export const SaveAttemptSyncConfigRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBody = typeof SaveAttemptSyncConfigRequestBodySchema.infer

export const SaveStatsRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  stats: AttemptStatsSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
})

export type SaveStatsRequestBody = typeof SaveStatsRequestBodySchema.infer

export const SchemaChangeSchema = type("'no_change' | 'non_breaking' | 'breaking'")

export type SchemaChange = typeof SchemaChangeSchema.infer

export const SetInstancewideDestinationOauthParamsRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: 'unknown',
})

export type SetInstancewideDestinationOauthParamsRequestBody =
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema.infer

export const SetInstancewideSourceOauthParamsRequestBodySchema = type({
  params: 'unknown',
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SetInstancewideSourceOauthParamsRequestBody =
  typeof SetInstancewideSourceOauthParamsRequestBodySchema.infer

export const WorkflowIdSchema = type('string')

export type WorkflowId = typeof WorkflowIdSchema.infer

export const SetWorkflowInAttemptRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  'processingTaskQueue?': 'string',
  workflowId: WorkflowIdSchema,
})

export type SetWorkflowInAttemptRequestBody = typeof SetWorkflowInAttemptRequestBodySchema.infer

export const SlugRequestBodySchema = type({ slug: 'string' })

export type SlugRequestBody = typeof SlugRequestBodySchema.infer

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecification = typeof SourceAuthSpecificationSchema.infer

export const SourceCloneConfigurationSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
})

export type SourceCloneConfiguration = typeof SourceCloneConfigurationSchema.infer

export const SourceCloneRequestBodySchema = type({
  sourceCloneId: SourceIdSchema,
  'sourceConfiguration?': SourceCloneConfigurationSchema,
}).describe(
  'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
)

export type SourceCloneRequestBody = typeof SourceCloneRequestBodySchema.infer

export const SourceCoreConfigSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfig = typeof SourceCoreConfigSchema.infer

export const SourceCreateSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCreate = typeof SourceCreateSchema.infer

export const SourceDefinitionIdRequestBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBody = typeof SourceDefinitionIdRequestBodySchema.infer

export const SourceDefinitionIdWithWorkspaceIdSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceId = typeof SourceDefinitionIdWithWorkspaceIdSchema.infer

export const SourceDefinitionReadListSchema = type({
  sourceDefinitions: type(SourceDefinitionReadSchema).array(),
})

export type SourceDefinitionReadList = typeof SourceDefinitionReadListSchema.infer

export const SourceDefinitionSpecificationSchema = type({}).describe(
  'The specification for what values are required to configure the sourceDefinition.',
)

export type SourceDefinitionSpecification = typeof SourceDefinitionSpecificationSchema.infer

export const SourceDefinitionSpecificationReadSchema = type({
  'advancedAuth?': AdvancedAuthSchema,
  'authSpecification?': AuthSpecificationSchema,
  'connectionSpecification?': SourceDefinitionSpecificationSchema,
  'documentationUrl?': 'string',
  jobInfo: SynchronousJobReadSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionSpecificationRead = typeof SourceDefinitionSpecificationReadSchema.infer

export const SourceDefinitionUpdateSchema = type({
  dockerImageTag: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
}).describe(
  'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
)

export type SourceDefinitionUpdate = typeof SourceDefinitionUpdateSchema.infer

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

export type SourceDiscoverSchemaRead = typeof SourceDiscoverSchemaReadSchema.infer

export const SourceDiscoverSchemaRequestBodySchema = type({
  'connectionId?': 'string.uuid',
  'disable_cache?': 'boolean',
  'notifySchemaChange?': 'boolean',
  sourceId: SourceIdSchema,
})

export type SourceDiscoverSchemaRequestBody = typeof SourceDiscoverSchemaRequestBodySchema.infer

export const SourceDiscoverSchemaWriteRequestBodySchema = type({
  catalog: AirbyteCatalogSchema,
  'configurationHash?': 'string',
  'connectorVersion?': 'string',
  'sourceId?': SourceIdSchema,
}).describe('to write this requested object to database.')

export type SourceDiscoverSchemaWriteRequestBody =
  typeof SourceDiscoverSchemaWriteRequestBodySchema.infer

export const SourceIdRequestBodySchema = type({ sourceId: SourceIdSchema })

export type SourceIdRequestBody = typeof SourceIdRequestBodySchema.infer

export const SourceOauthConsentRequestSchema = type({
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceOauthConsentRequest = typeof SourceOauthConsentRequestSchema.infer

export const SourceReadSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  'icon?': 'string',
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: 'string',
  workspaceId: WorkspaceIdSchema,
})

export type SourceRead = typeof SourceReadSchema.infer

export const SourceReadListSchema = type({ sources: type(SourceReadSchema).array() })

export type SourceReadList = typeof SourceReadListSchema.infer

export const SourceSnippetReadSchema = type({
  'icon?': 'string',
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: 'string',
})

export type SourceSnippetRead = typeof SourceSnippetReadSchema.infer

export const SourceUpdateSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceId: SourceIdSchema,
})

export type SourceUpdate = typeof SourceUpdateSchema.infer

export const UploadReadSchema = type({
  'resourceId?': ResourceIdSchema,
  status: "'succeeded' | 'failed'",
})

export type UploadRead = typeof UploadReadSchema.infer

export const WebBackendCheckUpdatesReadSchema = type({
  destinationDefinitions: 'number.integer',
  sourceDefinitions: 'number.integer',
}).describe('Summary of source and destination definitions that could be updated')

export type WebBackendCheckUpdatesRead = typeof WebBackendCheckUpdatesReadSchema.infer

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

export type WebBackendConnectionCreate = typeof WebBackendConnectionCreateSchema.infer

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

export type WebBackendConnectionListItem = typeof WebBackendConnectionListItemSchema.infer

export const WebBackendConnectionListRequestBodySchema = type({
  'destinationId?': type(DestinationIdSchema).array(),
  'sourceId?': type(SourceIdSchema).array(),
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendConnectionListRequestBody =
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

export type WebBackendConnectionRead = typeof WebBackendConnectionReadSchema.infer

export const WebBackendConnectionReadListSchema = type({
  connections: type(WebBackendConnectionListItemSchema).array(),
})

export type WebBackendConnectionReadList = typeof WebBackendConnectionReadListSchema.infer

export const WebBackendConnectionRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  'withRefreshedCatalog?': 'boolean',
})

export type WebBackendConnectionRequestBody = typeof WebBackendConnectionRequestBodySchema.infer

export const WebBackendOperationCreateOrUpdateSchema = type({
  name: 'string',
  'operationId?': OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendOperationCreateOrUpdate = typeof WebBackendOperationCreateOrUpdateSchema.infer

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

export type WebBackendConnectionUpdate = typeof WebBackendConnectionUpdateSchema.infer

export const WebBackendGeographiesListResultSchema = type({
  geographies: type(GeographySchema).array(),
})

export type WebBackendGeographiesListResult = typeof WebBackendGeographiesListResultSchema.infer

export const WebBackendWorkspaceStateSchema = type({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceState = typeof WebBackendWorkspaceStateSchema.infer

export const WebBackendWorkspaceStateResultSchema = type({
  hasConnections: 'boolean',
  hasDestinations: 'boolean',
  hasSources: 'boolean',
})

export type WebBackendWorkspaceStateResult = typeof WebBackendWorkspaceStateResultSchema.infer

export const WebhookConfigReadSchema = type({
  id: 'string.uuid',
  'name?': type('string').describe('human-readable name e.g. for display in UI'),
}).describe('the readable info for a webhook config; omits sensitive info e.g. auth token')

export type WebhookConfigRead = typeof WebhookConfigReadSchema.infer

export const WebhookConfigWriteSchema = type({
  'authToken?': type('string').describe(
    'an auth token, to be passed as the value for an HTTP Authorization header.',
  ),
  'name?': type('string').describe('human readable name for this webhook e.g. for UI display.'),
  'validationUrl?': type('string').describe(
    'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
  ),
})

export type WebhookConfigWrite = typeof WebhookConfigWriteSchema.infer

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

export type WorkspaceCreate = typeof WorkspaceCreateSchema.infer

export const WorkspaceGiveFeedbackSchema = type({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedback = typeof WorkspaceGiveFeedbackSchema.infer

export const WorkspaceIdRequestBodySchema = type({ workspaceId: WorkspaceIdSchema })

export type WorkspaceIdRequestBody = typeof WorkspaceIdRequestBodySchema.infer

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

export type WorkspaceRead = typeof WorkspaceReadSchema.infer

export const WorkspaceReadListSchema = type({ workspaces: type(WorkspaceReadSchema).array() })

export type WorkspaceReadList = typeof WorkspaceReadListSchema.infer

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

export type WorkspaceUpdate = typeof WorkspaceUpdateSchema.infer

export const WorkspaceUpdateNameSchema = type({ name: 'string', workspaceId: WorkspaceIdSchema })

export type WorkspaceUpdateName = typeof WorkspaceUpdateNameSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ExceptionResponseResponse = {
  content: { 'application/json': { schema: KnownExceptionInfoSchema } },
  description: 'Exception occurred; see message for details.',
}
export const InvalidInputResponseResponse = {
  content: { 'application/json': { schema: InvalidInputExceptionInfoSchema } },
  description: 'Input failed validation',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundKnownExceptionInfoSchema } },
  description: 'Object with given id was not found.',
}

export const postV1AttemptSaveStatsHandler = defineHandler({
  json: { '~standard': SaveStatsRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1AttemptSaveSyncConfigHandler = defineHandler({
  json: { '~standard': SaveAttemptSyncConfigRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1AttemptSetWorkflowInAttemptHandler = defineHandler({
  json: { '~standard': SetWorkflowInAttemptRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1ConnectionsCreateHandler = defineHandler({
  json: { '~standard': ConnectionCreateSchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1ConnectionsDeleteHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
})

export const postV1ConnectionsGetHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1ConnectionsListHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsListAllHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsResetHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1ConnectionsSearchHandler = defineHandler({
  json: { '~standard': ConnectionSearchSchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsSyncHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1ConnectionsUpdateHandler = defineHandler({
  json: { '~standard': ConnectionUpdateSchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionSpecificationsGetHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': DestinationDefinitionSpecificationReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsCreateCustomHandler = defineHandler({
  json: { '~standard': CustomDestinationDefinitionCreateSchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsDeleteHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdRequestBodySchema['~standard'] },
})

export const postV1DestinationDefinitionsGetHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsGetForWorkspaceHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsGrantDefinitionHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': PrivateDestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsListHandler = defineHandler({
  response: { '~standard': DestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsListForWorkspaceHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsListLatestHandler = defineHandler({
  response: { '~standard': DestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsListPrivateHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': PrivateDestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsRevokeDefinitionHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdWithWorkspaceIdSchema['~standard'] },
})

export const postV1DestinationDefinitionsUpdateHandler = defineHandler({
  json: { '~standard': DestinationDefinitionUpdateSchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationOauthsCompleteOauthHandler = defineHandler({
  json: { '~standard': CompleteDestinationOAuthRequestSchema['~standard'] },
  response: { '~standard': CompleteOAuthResponseSchema['~standard'] },
})

export const postV1DestinationOauthsGetConsentUrlHandler = defineHandler({
  json: { '~standard': DestinationOauthConsentRequestSchema['~standard'] },
  response: { '~standard': OAuthConsentReadSchema['~standard'] },
})

export const postV1DestinationOauthsOauthParamsCreateHandler = defineHandler({
  json: { '~standard': SetInstancewideDestinationOauthParamsRequestBodySchema['~standard'] },
})

export const postV1DestinationsCheckConnectionHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1DestinationsCheckConnectionForUpdateHandler = defineHandler({
  json: { '~standard': DestinationUpdateSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1DestinationsCloneHandler = defineHandler({
  json: { '~standard': DestinationCloneRequestBodySchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const postV1DestinationsCreateHandler = defineHandler({
  json: { '~standard': DestinationCreateSchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const postV1DestinationsDeleteHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
})

export const postV1DestinationsGetHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const postV1DestinationsListHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationReadListSchema['~standard'] },
})

export const postV1DestinationsSearchHandler = defineHandler({
  json: { '~standard': DestinationSearchSchema['~standard'] },
  response: { '~standard': DestinationReadListSchema['~standard'] },
})

export const postV1DestinationsUpdateHandler = defineHandler({
  json: { '~standard': DestinationUpdateSchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const getV1HealthHandler = defineHandler({
  response: { '~standard': HealthCheckReadSchema['~standard'] },
})

export const postV1JobsCancelHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1JobsGetHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1JobsGetDebugInfoHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobDebugInfoReadSchema['~standard'] },
})

export const postV1JobsGetLastReplicationJobHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobOptionalReadSchema['~standard'] },
})

export const postV1JobsGetLightHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoLightReadSchema['~standard'] },
})

export const postV1JobsGetNormalizationStatusHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': AttemptNormalizationStatusReadListSchema['~standard'] },
})

export const postV1JobsListHandler = defineHandler({
  json: { '~standard': JobListRequestBodySchema['~standard'] },
  response: { '~standard': JobReadListSchema['~standard'] },
})

export const postV1LogsGetHandler = defineHandler({
  json: { '~standard': LogsRequestBodySchema['~standard'] },
})

export const postV1NotificationsTryHandler = defineHandler({
  json: { '~standard': NotificationSchema['~standard'] },
  response: { '~standard': NotificationReadSchema['~standard'] },
})

export const getV1OpenapiHandler = defineHandler({})

export const postV1OperationsCheckHandler = defineHandler({
  json: { '~standard': OperatorConfigurationSchema['~standard'] },
  response: { '~standard': CheckOperationReadSchema['~standard'] },
})

export const postV1OperationsCreateHandler = defineHandler({
  json: { '~standard': OperationCreateSchema['~standard'] },
  response: { '~standard': OperationReadSchema['~standard'] },
})

export const postV1OperationsDeleteHandler = defineHandler({
  json: { '~standard': OperationIdRequestBodySchema['~standard'] },
})

export const postV1OperationsGetHandler = defineHandler({
  json: { '~standard': OperationIdRequestBodySchema['~standard'] },
  response: { '~standard': OperationReadSchema['~standard'] },
})

export const postV1OperationsListHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': OperationReadListSchema['~standard'] },
})

export const postV1OperationsUpdateHandler = defineHandler({
  json: { '~standard': OperationUpdateSchema['~standard'] },
  response: { '~standard': OperationReadSchema['~standard'] },
})

export const postV1SchedulerDestinationsCheckConnectionHandler = defineHandler({
  json: { '~standard': DestinationCoreConfigSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SchedulerSourcesCheckConnectionHandler = defineHandler({
  json: { '~standard': SourceCoreConfigSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SchedulerSourcesDiscoverSchemaHandler = defineHandler({
  json: { '~standard': SourceCoreConfigSchema['~standard'] },
  response: { '~standard': SourceDiscoverSchemaReadSchema['~standard'] },
})

export const postV1SourceDefinitionSpecificationsGetHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': SourceDefinitionSpecificationReadSchema['~standard'] },
})

export const postV1SourceDefinitionsCreateCustomHandler = defineHandler({
  json: { '~standard': CustomSourceDefinitionCreateSchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsDeleteHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdRequestBodySchema['~standard'] },
})

export const postV1SourceDefinitionsGetHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdRequestBodySchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsGetForWorkspaceHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsGrantDefinitionHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': PrivateSourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsListHandler = defineHandler({
  response: { '~standard': SourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsListForWorkspaceHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': SourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsListLatestHandler = defineHandler({
  response: { '~standard': SourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsListPrivateHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': PrivateSourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsRevokeDefinitionHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdWithWorkspaceIdSchema['~standard'] },
})

export const postV1SourceDefinitionsUpdateHandler = defineHandler({
  json: { '~standard': SourceDefinitionUpdateSchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceOauthsCompleteOauthHandler = defineHandler({
  json: { '~standard': CompleteSourceOauthRequestSchema['~standard'] },
  response: { '~standard': CompleteOAuthResponseSchema['~standard'] },
})

export const postV1SourceOauthsGetConsentUrlHandler = defineHandler({
  json: { '~standard': SourceOauthConsentRequestSchema['~standard'] },
  response: { '~standard': OAuthConsentReadSchema['~standard'] },
})

export const postV1SourceOauthsOauthParamsCreateHandler = defineHandler({
  json: { '~standard': SetInstancewideSourceOauthParamsRequestBodySchema['~standard'] },
})

export const postV1SourcesCheckConnectionHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SourcesCheckConnectionForUpdateHandler = defineHandler({
  json: { '~standard': SourceUpdateSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SourcesCloneHandler = defineHandler({
  json: { '~standard': SourceCloneRequestBodySchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesCreateHandler = defineHandler({
  json: { '~standard': SourceCreateSchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesDeleteHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
})

export const postV1SourcesDiscoverSchemaHandler = defineHandler({
  json: { '~standard': SourceDiscoverSchemaRequestBodySchema['~standard'] },
  response: { '~standard': SourceDiscoverSchemaReadSchema['~standard'] },
})

export const postV1SourcesGetHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesListHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': SourceReadListSchema['~standard'] },
})

export const postV1SourcesMostRecentSourceActorCatalogHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': ActorCatalogWithUpdatedAtSchema['~standard'] },
})

export const postV1SourcesSearchHandler = defineHandler({
  json: { '~standard': SourceSearchSchema['~standard'] },
  response: { '~standard': SourceReadListSchema['~standard'] },
})

export const postV1SourcesUpdateHandler = defineHandler({
  json: { '~standard': SourceUpdateSchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesWriteDiscoverCatalogResultHandler = defineHandler({
  json: { '~standard': SourceDiscoverSchemaWriteRequestBodySchema['~standard'] },
  response: { '~standard': DiscoverCatalogResultSchema['~standard'] },
})

export const postV1StateCreateOrUpdateHandler = defineHandler({
  json: { '~standard': ConnectionStateCreateOrUpdateSchema['~standard'] },
  response: { '~standard': ConnectionStateSchema['~standard'] },
})

export const postV1StateGetHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionStateSchema['~standard'] },
})

export const postV1WebBackendCheckUpdatesHandler = defineHandler({
  response: { '~standard': WebBackendCheckUpdatesReadSchema['~standard'] },
})

export const postV1WebBackendConnectionsCreateHandler = defineHandler({
  json: { '~standard': WebBackendConnectionCreateSchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadSchema['~standard'] },
})

export const postV1WebBackendConnectionsGetHandler = defineHandler({
  json: { '~standard': WebBackendConnectionRequestBodySchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadSchema['~standard'] },
})

export const postV1WebBackendConnectionsListHandler = defineHandler({
  json: { '~standard': WebBackendConnectionListRequestBodySchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadListSchema['~standard'] },
})

export const postV1WebBackendConnectionsUpdateHandler = defineHandler({
  json: { '~standard': WebBackendConnectionUpdateSchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadSchema['~standard'] },
})

export const postV1WebBackendGeographiesListHandler = defineHandler({
  response: { '~standard': WebBackendGeographiesListResultSchema['~standard'] },
})

export const postV1WebBackendStateGetTypeHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionStateTypeSchema['~standard'] },
})

export const postV1WebBackendWorkspaceStateHandler = defineHandler({
  json: { '~standard': WebBackendWorkspaceStateSchema['~standard'] },
  response: { '~standard': WebBackendWorkspaceStateResultSchema['~standard'] },
})

export const postV1WorkspacesCreateHandler = defineHandler({
  json: { '~standard': WorkspaceCreateSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesDeleteHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
})

export const postV1WorkspacesGetHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesGetByConnectionIdHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesGetBySlugHandler = defineHandler({
  json: { '~standard': SlugRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesListHandler = defineHandler({
  response: { '~standard': WorkspaceReadListSchema['~standard'] },
})

export const postV1WorkspacesTagFeedbackStatusAsDoneHandler = defineHandler({
  json: { '~standard': WorkspaceGiveFeedbackSchema['~standard'] },
})

export const postV1WorkspacesUpdateHandler = defineHandler({
  json: { '~standard': WorkspaceUpdateSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesUpdateNameHandler = defineHandler({
  json: { '~standard': WorkspaceUpdateNameSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})
