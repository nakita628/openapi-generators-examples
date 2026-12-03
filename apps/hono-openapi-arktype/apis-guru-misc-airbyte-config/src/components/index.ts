import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActorCatalogWithUpdatedAtSchema = type({
  'catalog?': type({}),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe('A source actor catalog with the timestamp it was mostly recently updated')
  .configure({ ref: 'ActorCatalogWithUpdatedAt' })

export type ActorCatalogWithUpdatedAt = typeof ActorCatalogWithUpdatedAtSchema.infer

export const ResourceRequirementsSchema = type({
  'cpu_limit?': 'string',
  'cpu_request?': 'string',
  'memory_limit?': 'string',
  'memory_request?': 'string',
})
  .describe('optional resource requirements to run workers (blank for unbounded allocations)')
  .configure({ ref: 'ResourceRequirements' })

export type ResourceRequirements = typeof ResourceRequirementsSchema.infer

export const JobTypeSchema = type(
  "'get_spec' | 'check_connection' | 'discover_schema' | 'sync' | 'reset_connection' | 'connection_updater' | 'replicate'",
)
  .describe('enum that describes the different types of jobs that the platform runs.')
  .configure({ ref: 'JobType' })

export type JobType = typeof JobTypeSchema.infer

export const JobTypeResourceLimitSchema = type({
  jobType: JobTypeSchema,
  resourceRequirements: ResourceRequirementsSchema,
  '+': 'reject',
})
  .describe(
    'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
  )
  .configure({ ref: 'JobTypeResourceLimit' })

export type JobTypeResourceLimit = typeof JobTypeResourceLimitSchema.infer

export const ActorDefinitionResourceRequirementsSchema = type({
  'default?': ResourceRequirementsSchema,
  'jobSpecific?': type(JobTypeResourceLimitSchema).array(),
  '+': 'reject',
})
  .describe(
    'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  )
  .configure({ ref: 'ActorDefinitionResourceRequirements' })

export type ActorDefinitionResourceRequirements =
  typeof ActorDefinitionResourceRequirementsSchema.infer

export const OAuthConfigurationSchema = type('unknown')
  .describe(
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  )
  .configure({ ref: 'OAuthConfiguration' })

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
}).configure({ ref: 'OAuthConfigSpecification' })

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
}).configure({ ref: 'AdvancedAuth' })

export type AdvancedAuth = typeof AdvancedAuthSchema.infer

export const AirbyteArchiveSchema = type('File')
  .describe('Tarball Archive (.tar.gz) of Airbyte Configuration and Database')
  .configure({ ref: 'AirbyteArchive' })

export type AirbyteArchive = typeof AirbyteArchiveSchema.infer

export const DestinationSyncModeSchema = type("'append' | 'overwrite' | 'append_dedup'").configure({
  ref: 'DestinationSyncMode',
})

export type DestinationSyncMode = typeof DestinationSyncModeSchema.infer

export const SelectedFieldInfoSchema = type({ 'fieldPath?': 'string[]' })
  .describe(
    'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  )
  .configure({ ref: 'SelectedFieldInfo' })

export type SelectedFieldInfo = typeof SelectedFieldInfoSchema.infer

export const SyncModeSchema = type("'full_refresh' | 'incremental'").configure({ ref: 'SyncMode' })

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
})
  .describe('the mutable part of the stream to configure the destination')
  .configure({ ref: 'AirbyteStreamConfiguration' })

export type AirbyteStreamConfiguration = typeof AirbyteStreamConfigurationSchema.infer

export const StreamJsonSchemaSchema = type({})
  .describe('Stream schema using Json Schema specs.')
  .configure({ ref: 'StreamJsonSchema' })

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
})
  .describe('the immutable schema defined by the source')
  .configure({ ref: 'AirbyteStream' })

export type AirbyteStream = typeof AirbyteStreamSchema.infer

export const AirbyteStreamAndConfigurationSchema = type({
  'config?': AirbyteStreamConfigurationSchema,
  'stream?': AirbyteStreamSchema,
  '+': 'reject',
})
  .describe(
    'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  )
  .configure({ ref: 'AirbyteStreamAndConfiguration' })

export type AirbyteStreamAndConfiguration = typeof AirbyteStreamAndConfigurationSchema.infer

export const AirbyteCatalogSchema = type({
  streams: type(AirbyteStreamAndConfigurationSchema).array(),
})
  .describe('describes the available schema (catalog).')
  .configure({ ref: 'AirbyteCatalog' })

export type AirbyteCatalog = typeof AirbyteCatalogSchema.infer

export const AttemptFailureOriginSchema = type(
  "'source' | 'destination' | 'replication' | 'persistence' | 'normalization' | 'dbt' | 'airbyte_platform' | 'unknown'",
)
  .describe(
    'Indicates where the error originated. If not set, the origin of error is not well known.',
  )
  .configure({ ref: 'AttemptFailureOrigin' })

export type AttemptFailureOrigin = typeof AttemptFailureOriginSchema.infer

export const AttemptFailureTypeSchema = type(
  "'config_error' | 'system_error' | 'manual_cancellation' | 'refresh_schema'",
)
  .describe(
    'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  )
  .configure({ ref: 'AttemptFailureType' })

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
}).configure({ ref: 'AttemptFailureReason' })

export type AttemptFailureReason = typeof AttemptFailureReasonSchema.infer

export const AttemptFailureSummarySchema = type({
  failures: type(AttemptFailureReasonSchema).array(),
  'partialSuccess?': type('boolean').describe(
    'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
  ),
}).configure({ ref: 'AttemptFailureSummary' })

export type AttemptFailureSummary = typeof AttemptFailureSummarySchema.infer

export const AttemptStatusSchema = type("'running' | 'failed' | 'succeeded'").configure({
  ref: 'AttemptStatus',
})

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
}).configure({ ref: 'AttemptStats' })

export type AttemptStats = typeof AttemptStatsSchema.infer

export const AttemptStreamStatsSchema = type({
  stats: AttemptStatsSchema,
  streamName: 'string',
  'streamNamespace?': 'string',
}).configure({ ref: 'AttemptStreamStats' })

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
}).configure({ ref: 'AttemptRead' })

export type AttemptRead = typeof AttemptReadSchema.infer

export const LogReadSchema = type({ logLines: 'string[]' }).configure({ ref: 'LogRead' })

export type LogRead = typeof LogReadSchema.infer

export const AttemptInfoReadSchema = type({
  attempt: AttemptReadSchema,
  logs: LogReadSchema,
}).configure({ ref: 'AttemptInfoRead' })

export type AttemptInfoRead = typeof AttemptInfoReadSchema.infer

export const AttemptNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).configure({ ref: 'AttemptNumber' })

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
}).configure({ ref: 'AttemptNormalizationStatusRead' })

export type AttemptNormalizationStatusRead = typeof AttemptNormalizationStatusReadSchema.infer

export const AttemptNormalizationStatusReadListSchema = type({
  'attemptNormalizationStatuses?': type(AttemptNormalizationStatusReadSchema).array(),
}).configure({ ref: 'AttemptNormalizationStatusReadList' })

export type AttemptNormalizationStatusReadList =
  typeof AttemptNormalizationStatusReadListSchema.infer

export const DestinationConfigurationSchema = type('unknown')
  .describe(
    'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  )
  .configure({ ref: 'DestinationConfiguration' })

export type DestinationConfiguration = typeof DestinationConfigurationSchema.infer

export const SourceConfigurationSchema = type('unknown')
  .describe(
    'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  )
  .configure({ ref: 'SourceConfiguration' })

export type SourceConfiguration = typeof SourceConfigurationSchema.infer

export const ConnectionIdSchema = type('string.uuid').configure({ ref: 'ConnectionId' })

export type ConnectionId = typeof ConnectionIdSchema.infer

export const StateBlobSchema = type({}).configure({ ref: 'StateBlob' })

export type StateBlob = typeof StateBlobSchema.infer

export const StreamDescriptorSchema = type({ name: 'string', 'namespace?': 'string' }).configure({
  ref: 'StreamDescriptor',
})

export type StreamDescriptor = typeof StreamDescriptorSchema.infer

export const StreamStateSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  'streamState?': StateBlobSchema,
}).configure({ ref: 'StreamState' })

export type StreamState = typeof StreamStateSchema.infer

export const GlobalStateSchema = type({
  'shared_state?': StateBlobSchema,
  streamStates: type(StreamStateSchema).array(),
}).configure({ ref: 'GlobalState' })

export type GlobalState = typeof GlobalStateSchema.infer

export const ConnectionStateTypeSchema = type(
  "'global' | 'stream' | 'legacy' | 'not_set'",
).configure({ ref: 'ConnectionStateType' })

export type ConnectionStateType = typeof ConnectionStateTypeSchema.infer

export const ConnectionStateSchema = type({
  connectionId: ConnectionIdSchema,
  'globalState?': GlobalStateSchema,
  'state?': StateBlobSchema,
  stateType: ConnectionStateTypeSchema,
  'streamState?': type(StreamStateSchema).array(),
})
  .describe(
    'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  )
  .configure({ ref: 'ConnectionState' })

export type ConnectionState = typeof ConnectionStateSchema.infer

export const AttemptSyncConfigSchema = type({
  destinationConfiguration: DestinationConfigurationSchema,
  sourceConfiguration: SourceConfigurationSchema,
  'state?': ConnectionStateSchema,
}).configure({ ref: 'AttemptSyncConfig' })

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
})
  .describe("An object containing any metadata needed to describe this connector's Oauth flow")
  .configure({ ref: 'OAuth2Specification' })

export type OAuth2Specification = typeof OAuth2SpecificationSchema.infer

export const AuthSpecificationSchema = type({
  'auth_type?': "'oauth2.0'",
  'oauth2Specification?': OAuth2SpecificationSchema,
}).configure({ ref: 'AuthSpecification' })

export type AuthSpecification = typeof AuthSpecificationSchema.infer

export const FieldSchemaSchema = type({})
  .describe('JSONSchema representation of the field')
  .configure({ ref: 'FieldSchema' })

export type FieldSchema = typeof FieldSchemaSchema.infer

export const FieldAddSchema = type({ 'schema?': FieldSchemaSchema }).configure({ ref: 'FieldAdd' })

export type FieldAdd = typeof FieldAddSchema.infer

export const FieldNameSchema = type('string[]')
  .describe('A field name is a list of strings that form the path to the field.')
  .configure({ ref: 'FieldName' })

export type FieldName = typeof FieldNameSchema.infer

export const FieldRemoveSchema = type({ 'schema?': FieldSchemaSchema }).configure({
  ref: 'FieldRemove',
})

export type FieldRemove = typeof FieldRemoveSchema.infer

export const FieldSchemaUpdateSchema = type({
  newSchema: FieldSchemaSchema,
  oldSchema: FieldSchemaSchema,
}).configure({ ref: 'FieldSchemaUpdate' })

export type FieldSchemaUpdate = typeof FieldSchemaUpdateSchema.infer

export const FieldTransformSchema = type({
  'addField?': FieldAddSchema,
  breaking: 'boolean',
  fieldName: FieldNameSchema,
  'removeField?': FieldRemoveSchema,
  transformType: "'add_field' | 'remove_field' | 'update_field_schema'",
  'updateFieldSchema?': FieldSchemaUpdateSchema,
})
  .describe('Describes the difference between two Streams.')
  .configure({ ref: 'FieldTransform' })

export type FieldTransform = typeof FieldTransformSchema.infer

export const StreamTransformSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  transformType: "'add_stream' | 'remove_stream' | 'update_stream'",
  'updateStream?': type(FieldTransformSchema)
    .array()
    .describe('list of field transformations. order does not matter.'),
}).configure({ ref: 'StreamTransform' })

export type StreamTransform = typeof StreamTransformSchema.infer

export const CatalogDiffSchema = type({
  transforms: type(StreamTransformSchema)
    .array()
    .describe('list of stream transformations. order does not matter.'),
})
  .describe('Describes the difference between two Airbyte catalogs.')
  .configure({ ref: 'CatalogDiff' })

export type CatalogDiff = typeof CatalogDiffSchema.infer

export const JobConfigTypeSchema = type(
  "'check_connection_source' | 'check_connection_destination' | 'discover_schema' | 'get_spec' | 'sync' | 'reset_connection'",
).configure({ ref: 'JobConfigType' })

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
}).configure({ ref: 'SynchronousJobRead' })

export type SynchronousJobRead = typeof SynchronousJobReadSchema.infer

export const CheckConnectionReadSchema = type({
  jobInfo: SynchronousJobReadSchema,
  'message?': 'string',
  status: "'succeeded' | 'failed'",
}).configure({ ref: 'CheckConnectionRead' })

export type CheckConnectionRead = typeof CheckConnectionReadSchema.infer

export const CheckOperationReadSchema = type({
  'message?': 'string',
  status: "'succeeded' | 'failed'",
}).configure({ ref: 'CheckOperationRead' })

export type CheckOperationRead = typeof CheckOperationReadSchema.infer

export const DestinationDefinitionIdSchema = type('string.uuid').configure({
  ref: 'DestinationDefinitionId',
})

export type DestinationDefinitionId = typeof DestinationDefinitionIdSchema.infer

export const DestinationIdSchema = type('string.uuid').configure({ ref: 'DestinationId' })

export type DestinationId = typeof DestinationIdSchema.infer

export const WorkspaceIdSchema = type('string.uuid').configure({ ref: 'WorkspaceId' })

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
}).configure({ ref: 'CompleteDestinationOAuthRequest' })

export type CompleteDestinationOAuthRequest = typeof CompleteDestinationOAuthRequestSchema.infer

export const CompleteOAuthResponseSchema = type('unknown').configure({
  ref: 'CompleteOAuthResponse',
})

export type CompleteOAuthResponse = typeof CompleteOAuthResponseSchema.infer

export const SourceDefinitionIdSchema = type('string.uuid').configure({ ref: 'SourceDefinitionId' })

export type SourceDefinitionId = typeof SourceDefinitionIdSchema.infer

export const SourceIdSchema = type('string.uuid').configure({ ref: 'SourceId' })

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
}).configure({ ref: 'CompleteSourceOauthRequest' })

export type CompleteSourceOauthRequest = typeof CompleteSourceOauthRequestSchema.infer

export const GeographySchema = type("'auto' | 'us' | 'eu'").configure({ ref: 'Geography' })

export type Geography = typeof GeographySchema.infer

export const NamespaceDefinitionTypeSchema = type("'source' | 'destination' | 'customformat'")
  .describe('Method used for computing final namespace in destination')
  .configure({ ref: 'NamespaceDefinitionType' })

export type NamespaceDefinitionType = typeof NamespaceDefinitionTypeSchema.infer

export const NonBreakingChangesPreferenceSchema = type("'ignore' | 'disable'").configure({
  ref: 'NonBreakingChangesPreference',
})

export type NonBreakingChangesPreference = typeof NonBreakingChangesPreferenceSchema.infer

export const OperationIdSchema = type('string.uuid').configure({ ref: 'OperationId' })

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
})
  .describe('if null, then no schedule is set.')
  .configure({ ref: 'ConnectionSchedule' })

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
})
  .describe('schedule for when the the connection should run, per the schedule type')
  .configure({ ref: 'ConnectionScheduleData' })

export type ConnectionScheduleData = typeof ConnectionScheduleDataSchema.infer

export const ConnectionScheduleTypeSchema = type("'manual' | 'basic' | 'cron'")
  .describe('determine how the schedule data should be interpreted')
  .configure({ ref: 'ConnectionScheduleType' })

export type ConnectionScheduleType = typeof ConnectionScheduleTypeSchema.infer

export const ConnectionStatusSchema = type("'active' | 'inactive' | 'deprecated'")
  .describe(
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
  )
  .configure({ ref: 'ConnectionStatus' })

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
}).configure({ ref: 'ConnectionCreate' })

export type ConnectionCreate = typeof ConnectionCreateSchema.infer

export const ConnectionIdRequestBodySchema = type({ connectionId: ConnectionIdSchema }).configure({
  ref: 'ConnectionIdRequestBody',
})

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
}).configure({ ref: 'ConnectionRead' })

export type ConnectionRead = typeof ConnectionReadSchema.infer

export const ConnectionReadListSchema = type({
  connections: type(ConnectionReadSchema).array(),
}).configure({ ref: 'ConnectionReadList' })

export type ConnectionReadList = typeof ConnectionReadListSchema.infer

export const DestinationSearchSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'destinationDefinitionId?': DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'destinationName?': 'string',
  'name?': 'string',
  'workspaceId?': WorkspaceIdSchema,
}).configure({ ref: 'DestinationSearch' })

export type DestinationSearch = typeof DestinationSearchSchema.infer

export const SourceSearchSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
  'sourceDefinitionId?': SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  'sourceName?': 'string',
  'workspaceId?': WorkspaceIdSchema,
}).configure({ ref: 'SourceSearch' })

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
}).configure({ ref: 'ConnectionSearch' })

export type ConnectionSearch = typeof ConnectionSearchSchema.infer

export const ConnectionStateCreateOrUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
}).configure({ ref: 'ConnectionStateCreateOrUpdate' })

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
})
  .describe(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  )
  .configure({ ref: 'ConnectionUpdate' })

export type ConnectionUpdate = typeof ConnectionUpdateSchema.infer

export const DestinationDefinitionCreateSchema = type({
  dockerImageTag: 'string',
  dockerRepository: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  name: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
}).configure({ ref: 'DestinationDefinitionCreate' })

export type DestinationDefinitionCreate = typeof DestinationDefinitionCreateSchema.infer

export const CustomDestinationDefinitionCreateSchema = type({
  destinationDefinition: DestinationDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'CustomDestinationDefinitionCreate' })

export type CustomDestinationDefinitionCreate = typeof CustomDestinationDefinitionCreateSchema.infer

export const SourceDefinitionCreateSchema = type({
  dockerImageTag: 'string',
  dockerRepository: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  name: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
}).configure({ ref: 'SourceDefinitionCreate' })

export type SourceDefinitionCreate = typeof SourceDefinitionCreateSchema.infer

export const CustomSourceDefinitionCreateSchema = type({
  sourceDefinition: SourceDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'CustomSourceDefinitionCreate' })

export type CustomSourceDefinitionCreate = typeof CustomSourceDefinitionCreateSchema.infer

export const CustomerIdSchema = type('string.uuid').configure({ ref: 'CustomerId' })

export type CustomerId = typeof CustomerIdSchema.infer

export const CustomerioNotificationConfigurationSchema = type({}).configure({
  ref: 'CustomerioNotificationConfiguration',
})

export type CustomerioNotificationConfiguration =
  typeof CustomerioNotificationConfigurationSchema.infer

export const DataTypeSchema = type(
  "'string' | 'number' | 'boolean' | 'object' | 'array'",
).configure({ ref: 'DataType' })

export type DataType = typeof DataTypeSchema.infer

export const DbMigrationStateSchema = type
  .enumerated(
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
  .configure({ ref: 'DbMigrationState' })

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
}).configure({ ref: 'DbMigrationRead' })

export type DbMigrationRead = typeof DbMigrationReadSchema.infer

export const DbMigrationExecutionReadSchema = type({
  'executedMigrations?': type(DbMigrationReadSchema).array(),
  'initialVersion?': 'string',
  'targetVersion?': 'string',
}).configure({ ref: 'DbMigrationExecutionRead' })

export type DbMigrationExecutionRead = typeof DbMigrationExecutionReadSchema.infer

export const DbMigrationReadListSchema = type({
  'migrations?': type(DbMigrationReadSchema).array(),
}).configure({ ref: 'DbMigrationReadList' })

export type DbMigrationReadList = typeof DbMigrationReadListSchema.infer

export const DbMigrationRequestBodySchema = type({ database: 'string' }).configure({
  ref: 'DbMigrationRequestBody',
})

export type DbMigrationRequestBody = typeof DbMigrationRequestBodySchema.infer

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecification = typeof DestinationAuthSpecificationSchema.infer

export const DestinationCloneConfigurationSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
}).configure({ ref: 'DestinationCloneConfiguration' })

export type DestinationCloneConfiguration = typeof DestinationCloneConfigurationSchema.infer

export const DestinationCloneRequestBodySchema = type({
  destinationCloneId: DestinationIdSchema,
  'destinationConfiguration?': DestinationCloneConfigurationSchema,
})
  .describe(
    'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  )
  .configure({ ref: 'DestinationCloneRequestBody' })

export type DestinationCloneRequestBody = typeof DestinationCloneRequestBodySchema.infer

export const DestinationCoreConfigSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationCoreConfig' })

export type DestinationCoreConfig = typeof DestinationCoreConfigSchema.infer

export const DestinationCreateSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: 'string',
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationCreate' })

export type DestinationCreate = typeof DestinationCreateSchema.infer

export const DestinationDefinitionIdRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
}).configure({ ref: 'DestinationDefinitionIdRequestBody' })

export type DestinationDefinitionIdRequestBody =
  typeof DestinationDefinitionIdRequestBodySchema.infer

export const DestinationDefinitionIdWithWorkspaceIdSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationDefinitionIdWithWorkspaceId' })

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
})
  .describe('describes a normalization config for destination definition')
  .configure({ ref: 'NormalizationDestinationDefinitionConfig' })

export type NormalizationDestinationDefinitionConfig =
  typeof NormalizationDestinationDefinitionConfigSchema.infer

export const ReleaseStageSchema = type(
  "'alpha' | 'beta' | 'generally_available' | 'custom'",
).configure({ ref: 'ReleaseStage' })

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
}).configure({ ref: 'DestinationDefinitionRead' })

export type DestinationDefinitionRead = typeof DestinationDefinitionReadSchema.infer

export const DestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(DestinationDefinitionReadSchema).array(),
}).configure({ ref: 'DestinationDefinitionReadList' })

export type DestinationDefinitionReadList = typeof DestinationDefinitionReadListSchema.infer

export const DestinationDefinitionSpecificationSchema = type('unknown')
  .describe(
    'The specification for what values are required to configure the destinationDefinition.',
  )
  .configure({ ref: 'DestinationDefinitionSpecification' })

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
}).configure({ ref: 'DestinationDefinitionSpecificationRead' })

export type DestinationDefinitionSpecificationRead =
  typeof DestinationDefinitionSpecificationReadSchema.infer

export const DestinationDefinitionUpdateSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'dockerImageTag?': 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  dockerImageag: 'unknown',
}).configure({ ref: 'DestinationDefinitionUpdate' })

export type DestinationDefinitionUpdate = typeof DestinationDefinitionUpdateSchema.infer

export const DestinationIdRequestBodySchema = type({
  destinationId: DestinationIdSchema,
}).configure({ ref: 'DestinationIdRequestBody' })

export type DestinationIdRequestBody = typeof DestinationIdRequestBodySchema.infer

export const DestinationOauthConsentRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationOauthConsentRequest' })

export type DestinationOauthConsentRequest = typeof DestinationOauthConsentRequestSchema.infer

export const DestinationReadSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: 'string',
  'icon?': 'string',
  name: 'string',
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'DestinationRead' })

export type DestinationRead = typeof DestinationReadSchema.infer

export const DestinationReadListSchema = type({
  destinations: type(DestinationReadSchema).array(),
}).configure({ ref: 'DestinationReadList' })

export type DestinationReadList = typeof DestinationReadListSchema.infer

export const DestinationSnippetReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: 'string',
  'icon?': 'string',
  name: 'string',
}).configure({ ref: 'DestinationSnippetRead' })

export type DestinationSnippetRead = typeof DestinationSnippetReadSchema.infer

export const DestinationUpdateSchema = type({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationId: DestinationIdSchema,
  name: 'string',
}).configure({ ref: 'DestinationUpdate' })

export type DestinationUpdate = typeof DestinationUpdateSchema.infer

export const DiscoverCatalogResultSchema = type({ catalogId: 'string.uuid' }).configure({
  ref: 'DiscoverCatalogResult',
})

export type DiscoverCatalogResult = typeof DiscoverCatalogResultSchema.infer

export const HealthCheckReadSchema = type({ available: 'boolean' }).configure({
  ref: 'HealthCheckRead',
})

export type HealthCheckRead = typeof HealthCheckReadSchema.infer

export const ImportReadSchema = type({
  'reason?': 'string',
  status: "'succeeded' | 'failed'",
}).configure({ ref: 'ImportRead' })

export type ImportRead = typeof ImportReadSchema.infer

export const ResourceIdSchema = type('string.uuid').configure({ ref: 'ResourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const ImportRequestBodySchema = type({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'ImportRequestBody' })

export type ImportRequestBody = typeof ImportRequestBodySchema.infer

export const InternalOperationResultSchema = type({ succeeded: 'boolean' }).configure({
  ref: 'InternalOperationResult',
})

export type InternalOperationResult = typeof InternalOperationResultSchema.infer

export const InvalidInputPropertySchema = type({
  'invalidValue?': 'string',
  'message?': 'string',
  propertyPath: 'string',
}).configure({ ref: 'InvalidInputProperty' })

export type InvalidInputProperty = typeof InvalidInputPropertySchema.infer

export const InvalidInputExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  message: 'string',
  validationErrors: type(InvalidInputPropertySchema).array(),
}).configure({ ref: 'InvalidInputExceptionInfo' })

export type InvalidInputExceptionInfo = typeof InvalidInputExceptionInfoSchema.infer

export const JobCreatedAtSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('epoch time of the latest sync job. null if no sync job has taken place.')
  .configure({ ref: 'JobCreatedAt' })

export type JobCreatedAt = typeof JobCreatedAtSchema.infer

export const JobIdSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .configure({ ref: 'JobId' })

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
}).configure({ ref: 'SourceDefinitionRead' })

export type SourceDefinitionRead = typeof SourceDefinitionReadSchema.infer

export const JobStatusSchema = type(
  "'pending' | 'running' | 'incomplete' | 'failed' | 'succeeded' | 'cancelled'",
).configure({ ref: 'JobStatus' })

export type JobStatus = typeof JobStatusSchema.infer

export const JobDebugReadSchema = type({
  airbyteVersion: 'string',
  configId: 'string',
  configType: JobConfigTypeSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  id: JobIdSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  status: JobStatusSchema,
}).configure({ ref: 'JobDebugRead' })

export type JobDebugRead = typeof JobDebugReadSchema.infer

export const WorkflowStateReadSchema = type({ running: 'boolean' }).configure({
  ref: 'WorkflowStateRead',
})

export type WorkflowStateRead = typeof WorkflowStateReadSchema.infer

export const JobDebugInfoReadSchema = type({
  attempts: type(AttemptInfoReadSchema).array(),
  job: JobDebugReadSchema,
  'workflowState?': WorkflowStateReadSchema,
}).configure({ ref: 'JobDebugInfoRead' })

export type JobDebugInfoRead = typeof JobDebugInfoReadSchema.infer

export const JobIdRequestBodySchema = type({ id: JobIdSchema }).configure({
  ref: 'JobIdRequestBody',
})

export type JobIdRequestBody = typeof JobIdRequestBodySchema.infer

export const ResetConfigSchema = type({ 'streamsToReset?': type(StreamDescriptorSchema).array() })
  .describe(
    'contains information about how a reset was configured. only populated if the job was a reset.',
  )
  .configure({ ref: 'ResetConfig' })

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
}).configure({ ref: 'JobRead' })

export type JobRead = typeof JobReadSchema.infer

export const JobInfoLightReadSchema = type({ job: JobReadSchema }).configure({
  ref: 'JobInfoLightRead',
})

export type JobInfoLightRead = typeof JobInfoLightReadSchema.infer

export const JobInfoReadSchema = type({
  attempts: type(AttemptInfoReadSchema).array(),
  job: JobReadSchema,
}).configure({ ref: 'JobInfoRead' })

export type JobInfoRead = typeof JobInfoReadSchema.infer

export const PaginationSchema = type({
  'pageSize?': 'number.integer',
  'rowOffset?': 'number.integer',
}).configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const JobListRequestBodySchema = type({
  configId: 'string',
  configTypes: type(JobConfigTypeSchema).array(),
  'includingJobId?': JobIdSchema.describe(
    'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
  ),
  'pagination?': PaginationSchema,
}).configure({ ref: 'JobListRequestBody' })

export type JobListRequestBody = typeof JobListRequestBodySchema.infer

export const JobOptionalReadSchema = type({ 'job?': JobReadSchema }).configure({
  ref: 'JobOptionalRead',
})

export type JobOptionalRead = typeof JobOptionalReadSchema.infer

export const JobWithAttemptsReadSchema = type({
  'attempts?': type(AttemptReadSchema).array(),
  'job?': JobReadSchema,
}).configure({ ref: 'JobWithAttemptsRead' })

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
}).configure({ ref: 'JobReadList' })

export type JobReadList = typeof JobReadListSchema.infer

export const KnownExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  message: 'string',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
}).configure({ ref: 'KnownExceptionInfo' })

export type KnownExceptionInfo = typeof KnownExceptionInfoSchema.infer

export const LogTypeSchema = type("'server' | 'scheduler'")
  .describe('type/source of logs produced')
  .configure({ ref: 'LogType' })

export type LogType = typeof LogTypeSchema.infer

export const LogsRequestBodySchema = type({ logType: LogTypeSchema }).configure({
  ref: 'LogsRequestBody',
})

export type LogsRequestBody = typeof LogsRequestBodySchema.infer

export const NotFoundKnownExceptionInfoSchema = type({
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  'id?': 'string',
  message: 'string',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
}).configure({ ref: 'NotFoundKnownExceptionInfo' })

export type NotFoundKnownExceptionInfo = typeof NotFoundKnownExceptionInfoSchema.infer

export const NotificationTypeSchema = type("'slack' | 'customerio'").configure({
  ref: 'NotificationType',
})

export type NotificationType = typeof NotificationTypeSchema.infer

export const SlackNotificationConfigurationSchema = type({ webhook: 'string' }).configure({
  ref: 'SlackNotificationConfiguration',
})

export type SlackNotificationConfiguration = typeof SlackNotificationConfigurationSchema.infer

export const NotificationSchema = type({
  'customerioConfiguration?': CustomerioNotificationConfigurationSchema,
  notificationType: NotificationTypeSchema,
  sendOnFailure: 'boolean',
  sendOnSuccess: 'boolean',
  'slackConfiguration?': SlackNotificationConfigurationSchema,
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const NotificationReadSchema = type({
  'message?': 'string',
  status: "'succeeded' | 'failed'",
}).configure({ ref: 'NotificationRead' })

export type NotificationRead = typeof NotificationReadSchema.infer

export const OAuthConsentReadSchema = type({ consentUrl: 'string' }).configure({
  ref: 'OAuthConsentRead',
})

export type OAuthConsentRead = typeof OAuthConsentReadSchema.infer

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = typeof OAuthInputConfigurationSchema.infer

export const OperatorDbtSchema = type({
  'dbtArguments?': 'string',
  'dockerImage?': 'string',
  'gitRepoBranch?': 'string',
  gitRepoUrl: 'string',
}).configure({ ref: 'OperatorDbt' })

export type OperatorDbt = typeof OperatorDbtSchema.infer

export const OperatorNormalizationSchema = type({ 'option?': "'basic'" }).configure({
  ref: 'OperatorNormalization',
})

export type OperatorNormalization = typeof OperatorNormalizationSchema.infer

export const OperatorTypeSchema = type("'normalization' | 'dbt' | 'webhook'").configure({
  ref: 'OperatorType',
})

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
}).configure({ ref: 'OperatorWebhook' })

export type OperatorWebhook = typeof OperatorWebhookSchema.infer

export const OperatorConfigurationSchema = type({
  'dbt?': OperatorDbtSchema,
  'normalization?': OperatorNormalizationSchema,
  operatorType: OperatorTypeSchema,
  'webhook?': OperatorWebhookSchema,
}).configure({ ref: 'OperatorConfiguration' })

export type OperatorConfiguration = typeof OperatorConfigurationSchema.infer

export const OperationCreateSchema = type({
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'OperationCreate' })

export type OperationCreate = typeof OperationCreateSchema.infer

export const OperationIdRequestBodySchema = type({ operationId: OperationIdSchema }).configure({
  ref: 'OperationIdRequestBody',
})

export type OperationIdRequestBody = typeof OperationIdRequestBodySchema.infer

export const OperationReadSchema = type({
  name: 'string',
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'OperationRead' })

export type OperationRead = typeof OperationReadSchema.infer

export const OperationReadListSchema = type({
  operations: type(OperationReadSchema).array(),
}).configure({ ref: 'OperationReadList' })

export type OperationReadList = typeof OperationReadListSchema.infer

export const OperationUpdateSchema = type({
  name: 'string',
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
}).configure({ ref: 'OperationUpdate' })

export type OperationUpdate = typeof OperationUpdateSchema.infer

export const PrivateDestinationDefinitionReadSchema = type({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: 'boolean',
}).configure({ ref: 'PrivateDestinationDefinitionRead' })

export type PrivateDestinationDefinitionRead = typeof PrivateDestinationDefinitionReadSchema.infer

export const PrivateDestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(PrivateDestinationDefinitionReadSchema).array(),
}).configure({ ref: 'PrivateDestinationDefinitionReadList' })

export type PrivateDestinationDefinitionReadList =
  typeof PrivateDestinationDefinitionReadListSchema.infer

export const PrivateSourceDefinitionReadSchema = type({
  granted: 'boolean',
  sourceDefinition: SourceDefinitionReadSchema,
}).configure({ ref: 'PrivateSourceDefinitionRead' })

export type PrivateSourceDefinitionRead = typeof PrivateSourceDefinitionReadSchema.infer

export const PrivateSourceDefinitionReadListSchema = type({
  sourceDefinitions: type(PrivateSourceDefinitionReadSchema).array(),
}).configure({ ref: 'PrivateSourceDefinitionReadList' })

export type PrivateSourceDefinitionReadList = typeof PrivateSourceDefinitionReadListSchema.infer

export const SaveAttemptSyncConfigRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  syncConfig: AttemptSyncConfigSchema,
}).configure({ ref: 'SaveAttemptSyncConfigRequestBody' })

export type SaveAttemptSyncConfigRequestBody = typeof SaveAttemptSyncConfigRequestBodySchema.infer

export const SaveStatsRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  stats: AttemptStatsSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
}).configure({ ref: 'SaveStatsRequestBody' })

export type SaveStatsRequestBody = typeof SaveStatsRequestBodySchema.infer

export const SchemaChangeSchema = type("'no_change' | 'non_breaking' | 'breaking'").configure({
  ref: 'SchemaChange',
})

export type SchemaChange = typeof SchemaChangeSchema.infer

export const SetInstancewideDestinationOauthParamsRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: 'unknown',
}).configure({ ref: 'SetInstancewideDestinationOauthParamsRequestBody' })

export type SetInstancewideDestinationOauthParamsRequestBody =
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema.infer

export const SetInstancewideSourceOauthParamsRequestBodySchema = type({
  params: 'unknown',
  sourceDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'SetInstancewideSourceOauthParamsRequestBody' })

export type SetInstancewideSourceOauthParamsRequestBody =
  typeof SetInstancewideSourceOauthParamsRequestBodySchema.infer

export const WorkflowIdSchema = type('string').configure({ ref: 'WorkflowId' })

export type WorkflowId = typeof WorkflowIdSchema.infer

export const SetWorkflowInAttemptRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  'processingTaskQueue?': 'string',
  workflowId: WorkflowIdSchema,
}).configure({ ref: 'SetWorkflowInAttemptRequestBody' })

export type SetWorkflowInAttemptRequestBody = typeof SetWorkflowInAttemptRequestBodySchema.infer

export const SlugRequestBodySchema = type({ slug: 'string' }).configure({ ref: 'SlugRequestBody' })

export type SlugRequestBody = typeof SlugRequestBodySchema.infer

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecification = typeof SourceAuthSpecificationSchema.infer

export const SourceCloneConfigurationSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
}).configure({ ref: 'SourceCloneConfiguration' })

export type SourceCloneConfiguration = typeof SourceCloneConfigurationSchema.infer

export const SourceCloneRequestBodySchema = type({
  sourceCloneId: SourceIdSchema,
  'sourceConfiguration?': SourceCloneConfigurationSchema,
})
  .describe(
    'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  )
  .configure({ ref: 'SourceCloneRequestBody' })

export type SourceCloneRequestBody = typeof SourceCloneRequestBodySchema.infer

export const SourceCoreConfigSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceCoreConfig' })

export type SourceCoreConfig = typeof SourceCoreConfigSchema.infer

export const SourceCreateSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceCreate' })

export type SourceCreate = typeof SourceCreateSchema.infer

export const SourceDefinitionIdRequestBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'SourceDefinitionIdRequestBody' })

export type SourceDefinitionIdRequestBody = typeof SourceDefinitionIdRequestBodySchema.infer

export const SourceDefinitionIdWithWorkspaceIdSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceDefinitionIdWithWorkspaceId' })

export type SourceDefinitionIdWithWorkspaceId = typeof SourceDefinitionIdWithWorkspaceIdSchema.infer

export const SourceDefinitionReadListSchema = type({
  sourceDefinitions: type(SourceDefinitionReadSchema).array(),
}).configure({ ref: 'SourceDefinitionReadList' })

export type SourceDefinitionReadList = typeof SourceDefinitionReadListSchema.infer

export const SourceDefinitionSpecificationSchema = type({})
  .describe('The specification for what values are required to configure the sourceDefinition.')
  .configure({ ref: 'SourceDefinitionSpecification' })

export type SourceDefinitionSpecification = typeof SourceDefinitionSpecificationSchema.infer

export const SourceDefinitionSpecificationReadSchema = type({
  'advancedAuth?': AdvancedAuthSchema,
  'authSpecification?': AuthSpecificationSchema,
  'connectionSpecification?': SourceDefinitionSpecificationSchema,
  'documentationUrl?': 'string',
  jobInfo: SynchronousJobReadSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
}).configure({ ref: 'SourceDefinitionSpecificationRead' })

export type SourceDefinitionSpecificationRead = typeof SourceDefinitionSpecificationReadSchema.infer

export const SourceDefinitionUpdateSchema = type({
  dockerImageTag: 'string',
  'resourceRequirements?': ActorDefinitionResourceRequirementsSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})
  .describe(
    'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  )
  .configure({ ref: 'SourceDefinitionUpdate' })

export type SourceDefinitionUpdate = typeof SourceDefinitionUpdateSchema.infer

export const SourceDiscoverSchemaReadSchema = type({
  'breakingChange?': 'boolean',
  'catalog?': AirbyteCatalogSchema,
  'catalogDiff?': CatalogDiffSchema,
  'catalogId?': 'string.uuid',
  'connectionStatus?': ConnectionStatusSchema,
  jobInfo: SynchronousJobReadSchema,
})
  .describe(
    'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo will aways be present and its status be used to determine if the job was successful or not.',
  )
  .configure({ ref: 'SourceDiscoverSchemaRead' })

export type SourceDiscoverSchemaRead = typeof SourceDiscoverSchemaReadSchema.infer

export const SourceDiscoverSchemaRequestBodySchema = type({
  'connectionId?': 'string.uuid',
  'disable_cache?': 'boolean',
  'notifySchemaChange?': 'boolean',
  sourceId: SourceIdSchema,
}).configure({ ref: 'SourceDiscoverSchemaRequestBody' })

export type SourceDiscoverSchemaRequestBody = typeof SourceDiscoverSchemaRequestBodySchema.infer

export const SourceDiscoverSchemaWriteRequestBodySchema = type({
  catalog: AirbyteCatalogSchema,
  'configurationHash?': 'string',
  'connectorVersion?': 'string',
  'sourceId?': SourceIdSchema,
})
  .describe('to write this requested object to database.')
  .configure({ ref: 'SourceDiscoverSchemaWriteRequestBody' })

export type SourceDiscoverSchemaWriteRequestBody =
  typeof SourceDiscoverSchemaWriteRequestBodySchema.infer

export const SourceIdRequestBodySchema = type({ sourceId: SourceIdSchema }).configure({
  ref: 'SourceIdRequestBody',
})

export type SourceIdRequestBody = typeof SourceIdRequestBodySchema.infer

export const SourceOauthConsentRequestSchema = type({
  'oAuthInputConfiguration?': OAuthConfigurationSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  sourceDefinitionId: SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceOauthConsentRequest' })

export type SourceOauthConsentRequest = typeof SourceOauthConsentRequestSchema.infer

export const SourceReadSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  'icon?': 'string',
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: 'string',
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'SourceRead' })

export type SourceRead = typeof SourceReadSchema.infer

export const SourceReadListSchema = type({ sources: type(SourceReadSchema).array() }).configure({
  ref: 'SourceReadList',
})

export type SourceReadList = typeof SourceReadListSchema.infer

export const SourceSnippetReadSchema = type({
  'icon?': 'string',
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: 'string',
}).configure({ ref: 'SourceSnippetRead' })

export type SourceSnippetRead = typeof SourceSnippetReadSchema.infer

export const SourceUpdateSchema = type({
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceId: SourceIdSchema,
}).configure({ ref: 'SourceUpdate' })

export type SourceUpdate = typeof SourceUpdateSchema.infer

export const UploadReadSchema = type({
  'resourceId?': ResourceIdSchema,
  status: "'succeeded' | 'failed'",
}).configure({ ref: 'UploadRead' })

export type UploadRead = typeof UploadReadSchema.infer

export const WebBackendCheckUpdatesReadSchema = type({
  destinationDefinitions: 'number.integer',
  sourceDefinitions: 'number.integer',
})
  .describe('Summary of source and destination definitions that could be updated')
  .configure({ ref: 'WebBackendCheckUpdatesRead' })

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
}).configure({ ref: 'WebBackendConnectionCreate' })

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
})
  .describe('Information about a connection that shows up in the connection list view.')
  .configure({ ref: 'WebBackendConnectionListItem' })

export type WebBackendConnectionListItem = typeof WebBackendConnectionListItemSchema.infer

export const WebBackendConnectionListRequestBodySchema = type({
  'destinationId?': type(DestinationIdSchema).array(),
  'sourceId?': type(SourceIdSchema).array(),
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'WebBackendConnectionListRequestBody' })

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
}).configure({ ref: 'WebBackendConnectionRead' })

export type WebBackendConnectionRead = typeof WebBackendConnectionReadSchema.infer

export const WebBackendConnectionReadListSchema = type({
  connections: type(WebBackendConnectionListItemSchema).array(),
}).configure({ ref: 'WebBackendConnectionReadList' })

export type WebBackendConnectionReadList = typeof WebBackendConnectionReadListSchema.infer

export const WebBackendConnectionRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  'withRefreshedCatalog?': 'boolean',
}).configure({ ref: 'WebBackendConnectionRequestBody' })

export type WebBackendConnectionRequestBody = typeof WebBackendConnectionRequestBodySchema.infer

export const WebBackendOperationCreateOrUpdateSchema = type({
  name: 'string',
  'operationId?': OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'WebBackendOperationCreateOrUpdate' })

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
})
  .describe(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  )
  .configure({ ref: 'WebBackendConnectionUpdate' })

export type WebBackendConnectionUpdate = typeof WebBackendConnectionUpdateSchema.infer

export const WebBackendGeographiesListResultSchema = type({
  geographies: type(GeographySchema).array(),
}).configure({ ref: 'WebBackendGeographiesListResult' })

export type WebBackendGeographiesListResult = typeof WebBackendGeographiesListResultSchema.infer

export const WebBackendWorkspaceStateSchema = type({ workspaceId: WorkspaceIdSchema }).configure({
  ref: 'WebBackendWorkspaceState',
})

export type WebBackendWorkspaceState = typeof WebBackendWorkspaceStateSchema.infer

export const WebBackendWorkspaceStateResultSchema = type({
  hasConnections: 'boolean',
  hasDestinations: 'boolean',
  hasSources: 'boolean',
}).configure({ ref: 'WebBackendWorkspaceStateResult' })

export type WebBackendWorkspaceStateResult = typeof WebBackendWorkspaceStateResultSchema.infer

export const WebhookConfigReadSchema = type({
  id: 'string.uuid',
  'name?': type('string').describe('human-readable name e.g. for display in UI'),
})
  .describe('the readable info for a webhook config; omits sensitive info e.g. auth token')
  .configure({ ref: 'WebhookConfigRead' })

export type WebhookConfigRead = typeof WebhookConfigReadSchema.infer

export const WebhookConfigWriteSchema = type({
  'authToken?': type('string').describe(
    'an auth token, to be passed as the value for an HTTP Authorization header.',
  ),
  'name?': type('string').describe('human readable name for this webhook e.g. for UI display.'),
  'validationUrl?': type('string').describe(
    'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
  ),
}).configure({ ref: 'WebhookConfigWrite' })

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
}).configure({ ref: 'WorkspaceCreate' })

export type WorkspaceCreate = typeof WorkspaceCreateSchema.infer

export const WorkspaceGiveFeedbackSchema = type({ workspaceId: WorkspaceIdSchema }).configure({
  ref: 'WorkspaceGiveFeedback',
})

export type WorkspaceGiveFeedback = typeof WorkspaceGiveFeedbackSchema.infer

export const WorkspaceIdRequestBodySchema = type({ workspaceId: WorkspaceIdSchema }).configure({
  ref: 'WorkspaceIdRequestBody',
})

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
}).configure({ ref: 'WorkspaceRead' })

export type WorkspaceRead = typeof WorkspaceReadSchema.infer

export const WorkspaceReadListSchema = type({
  workspaces: type(WorkspaceReadSchema).array(),
}).configure({ ref: 'WorkspaceReadList' })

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
})
  .describe(
    'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  )
  .configure({ ref: 'WorkspaceUpdate' })

export type WorkspaceUpdate = typeof WorkspaceUpdateSchema.infer

export const WorkspaceUpdateNameSchema = type({
  name: 'string',
  workspaceId: WorkspaceIdSchema,
}).configure({ ref: 'WorkspaceUpdateName' })

export type WorkspaceUpdateName = typeof WorkspaceUpdateNameSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ExceptionResponseResponse = {
  content: { 'application/json': { schema: resolver(KnownExceptionInfoSchema) } },
  description: 'Exception occurred; see message for details.',
}
export const InvalidInputResponseResponse = {
  content: { 'application/json': { schema: resolver(InvalidInputExceptionInfoSchema) } },
  description: 'Input failed validation',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundKnownExceptionInfoSchema) } },
  description: 'Object with given id was not found.',
}
