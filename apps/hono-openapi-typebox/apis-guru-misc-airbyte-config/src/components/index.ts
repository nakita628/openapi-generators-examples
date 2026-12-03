import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActorCatalogWithUpdatedAtSchema = Type.Object(
  { catalog: Type.Optional(Type.Object({})), updatedAt: Type.Optional(Type.Integer()) },
  {
    ref: 'ActorCatalogWithUpdatedAt',
    description: 'A source actor catalog with the timestamp it was mostly recently updated',
  },
)

export type ActorCatalogWithUpdatedAt = Static<typeof ActorCatalogWithUpdatedAtSchema>

export const ResourceRequirementsSchema = Type.Object(
  {
    cpu_limit: Type.Optional(Type.String()),
    cpu_request: Type.Optional(Type.String()),
    memory_limit: Type.Optional(Type.String()),
    memory_request: Type.Optional(Type.String()),
  },
  {
    ref: 'ResourceRequirements',
    description: 'optional resource requirements to run workers (blank for unbounded allocations)',
  },
)

export type ResourceRequirements = Static<typeof ResourceRequirementsSchema>

export const JobTypeSchema = Type.Union(
  [
    Type.Literal('get_spec'),
    Type.Literal('check_connection'),
    Type.Literal('discover_schema'),
    Type.Literal('sync'),
    Type.Literal('reset_connection'),
    Type.Literal('connection_updater'),
    Type.Literal('replicate'),
  ],
  {
    ref: 'JobType',
    description: 'enum that describes the different types of jobs that the platform runs.',
  },
)

export type JobType = Static<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = Type.Object(
  { jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema },
  {
    ref: 'JobTypeResourceLimit',
    additionalProperties: false,
    description:
      'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
  },
)

export type JobTypeResourceLimit = Static<typeof JobTypeResourceLimitSchema>

export const ActorDefinitionResourceRequirementsSchema = Type.Object(
  {
    default: Type.Optional(ResourceRequirementsSchema),
    jobSpecific: Type.Optional(Type.Array(JobTypeResourceLimitSchema)),
  },
  {
    ref: 'ActorDefinitionResourceRequirements',
    additionalProperties: false,
    description:
      'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  },
)

export type ActorDefinitionResourceRequirements = Static<
  typeof ActorDefinitionResourceRequirementsSchema
>

export const OAuthConfigurationSchema = Type.Any({
  ref: 'OAuthConfiguration',
  description:
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
})

export type OAuthConfiguration = Static<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = Type.Object(
  {
    completeOAuthOutputSpecification: Type.Optional(OAuthConfigurationSchema),
    completeOAuthServerInputSpecification: Type.Optional(OAuthConfigurationSchema),
    completeOAuthServerOutputSpecification: Type.Optional(OAuthConfigurationSchema),
    oauthUserInputFromConnectorConfigSpecification: Type.Optional(OAuthConfigurationSchema),
  },
  { ref: 'OAuthConfigSpecification' },
)

export type OAuthConfigSpecification = Static<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = Type.Object(
  {
    authFlowType: Type.Optional(Type.Union([Type.Literal('oauth2.0'), Type.Literal('oauth1.0')])),
    oauthConfigSpecification: Type.Optional(OAuthConfigSpecificationSchema),
    predicateKey: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
      }),
    ),
    predicateValue: Type.Optional(
      Type.String({
        description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
      }),
    ),
  },
  { ref: 'AdvancedAuth' },
)

export type AdvancedAuth = Static<typeof AdvancedAuthSchema>

export const AirbyteArchiveSchema = Type.String({
  ref: 'AirbyteArchive',
  description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
})

export type AirbyteArchive = Static<typeof AirbyteArchiveSchema>

export const DestinationSyncModeSchema = Type.Union(
  [Type.Literal('append'), Type.Literal('overwrite'), Type.Literal('append_dedup')],
  { ref: 'DestinationSyncMode' },
)

export type DestinationSyncMode = Static<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = Type.Object(
  { fieldPath: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'SelectedFieldInfo',
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  },
)

export type SelectedFieldInfo = Static<typeof SelectedFieldInfoSchema>

export const SyncModeSchema = Type.Union(
  [Type.Literal('full_refresh'), Type.Literal('incremental')],
  { ref: 'SyncMode' },
)

export type SyncMode = Static<typeof SyncModeSchema>

export const AirbyteStreamConfigurationSchema = Type.Object(
  {
    aliasName: Type.Optional(
      Type.String({ description: 'Alias name to the stream to be used in the destination' }),
    ),
    cursorField: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      }),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    fieldSelectionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      }),
    ),
    primaryKey: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      }),
    ),
    selected: Type.Optional(
      Type.Boolean({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      }),
    ),
    selectedFields: Type.Optional(
      Type.Array(SelectedFieldInfoSchema, {
        description:
          'Paths to the fields that will be included in the configured catalog. This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
      }),
    ),
    suggested: Type.Optional(
      Type.Boolean({
        description: 'Does the connector suggest that this stream be enabled by default?',
      }),
    ),
    syncMode: SyncModeSchema,
  },
  {
    ref: 'AirbyteStreamConfiguration',
    additionalProperties: false,
    description: 'the mutable part of the stream to configure the destination',
  },
)

export type AirbyteStreamConfiguration = Static<typeof AirbyteStreamConfigurationSchema>

export const StreamJsonSchemaSchema = Type.Object(
  {},
  { ref: 'StreamJsonSchema', description: 'Stream schema using Json Schema specs.' },
)

export type StreamJsonSchema = Static<typeof StreamJsonSchemaSchema>

export const AirbyteStreamSchema = Type.Object(
  {
    defaultCursorField: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      }),
    ),
    jsonSchema: Type.Optional(StreamJsonSchemaSchema),
    name: Type.String({ description: "Stream's name." }),
    namespace: Type.Optional(
      Type.String({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      }),
    ),
    sourceDefinedCursor: Type.Optional(
      Type.Boolean({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      }),
    ),
    sourceDefinedPrimaryKey: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      }),
    ),
    supportedSyncModes: Type.Optional(Type.Array(SyncModeSchema)),
    json_schema: Type.Unknown(),
  },
  {
    ref: 'AirbyteStream',
    additionalProperties: false,
    description: 'the immutable schema defined by the source',
  },
)

export type AirbyteStream = Static<typeof AirbyteStreamSchema>

export const AirbyteStreamAndConfigurationSchema = Type.Object(
  {
    config: Type.Optional(AirbyteStreamConfigurationSchema),
    stream: Type.Optional(AirbyteStreamSchema),
  },
  {
    ref: 'AirbyteStreamAndConfiguration',
    additionalProperties: false,
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  },
)

export type AirbyteStreamAndConfiguration = Static<typeof AirbyteStreamAndConfigurationSchema>

export const AirbyteCatalogSchema = Type.Object(
  { streams: Type.Array(AirbyteStreamAndConfigurationSchema) },
  { ref: 'AirbyteCatalog', description: 'describes the available schema (catalog).' },
)

export type AirbyteCatalog = Static<typeof AirbyteCatalogSchema>

export const AttemptFailureOriginSchema = Type.Union(
  [
    Type.Literal('source'),
    Type.Literal('destination'),
    Type.Literal('replication'),
    Type.Literal('persistence'),
    Type.Literal('normalization'),
    Type.Literal('dbt'),
    Type.Literal('airbyte_platform'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'AttemptFailureOrigin',
    description:
      'Indicates where the error originated. If not set, the origin of error is not well known.',
  },
)

export type AttemptFailureOrigin = Static<typeof AttemptFailureOriginSchema>

export const AttemptFailureTypeSchema = Type.Union(
  [
    Type.Literal('config_error'),
    Type.Literal('system_error'),
    Type.Literal('manual_cancellation'),
    Type.Literal('refresh_schema'),
  ],
  {
    ref: 'AttemptFailureType',
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  },
)

export type AttemptFailureType = Static<typeof AttemptFailureTypeSchema>

export const AttemptFailureReasonSchema = Type.Object(
  {
    externalMessage: Type.Optional(Type.String()),
    failureOrigin: Type.Optional(AttemptFailureOriginSchema),
    failureType: Type.Optional(AttemptFailureTypeSchema),
    internalMessage: Type.Optional(Type.String()),
    retryable: Type.Optional(
      Type.Boolean({
        description:
          'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
      }),
    ),
    stacktrace: Type.Optional(Type.String()),
    timestamp: Type.Integer(),
  },
  { ref: 'AttemptFailureReason' },
)

export type AttemptFailureReason = Static<typeof AttemptFailureReasonSchema>

export const AttemptFailureSummarySchema = Type.Object(
  {
    failures: Type.Array(AttemptFailureReasonSchema),
    partialSuccess: Type.Optional(
      Type.Boolean({
        description:
          'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
      }),
    ),
  },
  { ref: 'AttemptFailureSummary' },
)

export type AttemptFailureSummary = Static<typeof AttemptFailureSummarySchema>

export const AttemptStatusSchema = Type.Union(
  [Type.Literal('running'), Type.Literal('failed'), Type.Literal('succeeded')],
  { ref: 'AttemptStatus' },
)

export type AttemptStatus = Static<typeof AttemptStatusSchema>

export const AttemptStatsSchema = Type.Object(
  {
    bytesEmitted: Type.Optional(Type.Integer()),
    estimatedBytes: Type.Optional(Type.Integer()),
    estimatedRecords: Type.Optional(Type.Integer()),
    recordsCommitted: Type.Optional(Type.Integer()),
    recordsEmitted: Type.Optional(Type.Integer()),
    stateMessagesEmitted: Type.Optional(Type.Integer()),
  },
  { ref: 'AttemptStats' },
)

export type AttemptStats = Static<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = Type.Object(
  {
    stats: AttemptStatsSchema,
    streamName: Type.String(),
    streamNamespace: Type.Optional(Type.String()),
  },
  { ref: 'AttemptStreamStats' },
)

export type AttemptStreamStats = Static<typeof AttemptStreamStatsSchema>

export const AttemptReadSchema = Type.Object(
  {
    bytesSynced: Type.Optional(Type.Integer()),
    createdAt: Type.Integer(),
    endedAt: Type.Optional(Type.Integer()),
    failureSummary: Type.Optional(AttemptFailureSummarySchema),
    id: Type.Integer(),
    recordsSynced: Type.Optional(Type.Integer()),
    status: AttemptStatusSchema,
    streamStats: Type.Optional(Type.Array(AttemptStreamStatsSchema)),
    totalStats: Type.Optional(AttemptStatsSchema),
    updatedAt: Type.Integer(),
  },
  { ref: 'AttemptRead' },
)

export type AttemptRead = Static<typeof AttemptReadSchema>

export const LogReadSchema = Type.Object(
  { logLines: Type.Array(Type.String()) },
  { ref: 'LogRead' },
)

export type LogRead = Static<typeof LogReadSchema>

export const AttemptInfoReadSchema = Type.Object(
  { attempt: AttemptReadSchema, logs: LogReadSchema },
  { ref: 'AttemptInfoRead' },
)

export type AttemptInfoRead = Static<typeof AttemptInfoReadSchema>

export const AttemptNumberSchema = Type.Integer({ ref: 'AttemptNumber' })

export type AttemptNumber = Static<typeof AttemptNumberSchema>

export const AttemptNormalizationStatusReadSchema = Type.Object(
  {
    attemptNumber: Type.Optional(AttemptNumberSchema),
    hasNormalizationFailed: Type.Optional(Type.Boolean()),
    hasRecordsCommitted: Type.Optional(Type.Boolean()),
    recordsCommitted: Type.Optional(Type.Integer()),
  },
  { ref: 'AttemptNormalizationStatusRead' },
)

export type AttemptNormalizationStatusRead = Static<typeof AttemptNormalizationStatusReadSchema>

export const AttemptNormalizationStatusReadListSchema = Type.Object(
  { attemptNormalizationStatuses: Type.Optional(Type.Array(AttemptNormalizationStatusReadSchema)) },
  { ref: 'AttemptNormalizationStatusReadList' },
)

export type AttemptNormalizationStatusReadList = Static<
  typeof AttemptNormalizationStatusReadListSchema
>

export const DestinationConfigurationSchema = Type.Any({
  ref: 'DestinationConfiguration',
  description:
    'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  examples: [{ user: 'charles' }],
})

export type DestinationConfiguration = Static<typeof DestinationConfigurationSchema>

export const SourceConfigurationSchema = Type.Any({
  ref: 'SourceConfiguration',
  description:
    'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  examples: [{ user: 'charles' }],
})

export type SourceConfiguration = Static<typeof SourceConfigurationSchema>

export const ConnectionIdSchema = Type.String({ ref: 'ConnectionId', format: 'uuid' })

export type ConnectionId = Static<typeof ConnectionIdSchema>

export const StateBlobSchema = Type.Object({}, { ref: 'StateBlob' })

export type StateBlob = Static<typeof StateBlobSchema>

export const StreamDescriptorSchema = Type.Object(
  { name: Type.String(), namespace: Type.Optional(Type.String()) },
  { ref: 'StreamDescriptor' },
)

export type StreamDescriptor = Static<typeof StreamDescriptorSchema>

export const StreamStateSchema = Type.Object(
  { streamDescriptor: StreamDescriptorSchema, streamState: Type.Optional(StateBlobSchema) },
  { ref: 'StreamState' },
)

export type StreamState = Static<typeof StreamStateSchema>

export const GlobalStateSchema = Type.Object(
  { shared_state: Type.Optional(StateBlobSchema), streamStates: Type.Array(StreamStateSchema) },
  { ref: 'GlobalState' },
)

export type GlobalState = Static<typeof GlobalStateSchema>

export const ConnectionStateTypeSchema = Type.Union(
  [Type.Literal('global'), Type.Literal('stream'), Type.Literal('legacy'), Type.Literal('not_set')],
  { ref: 'ConnectionStateType' },
)

export type ConnectionStateType = Static<typeof ConnectionStateTypeSchema>

export const ConnectionStateSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    globalState: Type.Optional(GlobalStateSchema),
    state: Type.Optional(StateBlobSchema),
    stateType: ConnectionStateTypeSchema,
    streamState: Type.Optional(Type.Array(StreamStateSchema)),
  },
  {
    ref: 'ConnectionState',
    description:
      'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const AttemptSyncConfigSchema = Type.Object(
  {
    destinationConfiguration: DestinationConfigurationSchema,
    sourceConfiguration: SourceConfigurationSchema,
    state: Type.Optional(ConnectionStateSchema),
  },
  { ref: 'AttemptSyncConfig' },
)

export type AttemptSyncConfig = Static<typeof AttemptSyncConfigSchema>

export const OAuth2SpecificationSchema = Type.Object(
  {
    oauthFlowInitParameters: Type.Array(
      Type.Array(Type.String(), {
        description:
          'A list of strings denoting a pointer into the rootObject for where to find this property',
      }),
      {
        description:
          "Pointers to the fields in the rootObject needed to obtain the initial refresh/access tokens for the OAuth flow. Each inner array represents the path in the rootObject of the referenced field. For example. Assume the rootObject contains params 'app_secret', 'app_id' which are needed to get the initial refresh token. If they are not nested in the rootObject, then the array would look like this [['app_secret'], ['app_id']] If they are nested inside an object called 'auth_params' then this array would be [['auth_params', 'app_secret'], ['auth_params', 'app_id']]",
      },
    ),
    oauthFlowOutputParameters: Type.Array(
      Type.Array(Type.String(), {
        description:
          'A list of strings denoting a pointer into the rootObject for where to find this property',
      }),
      {
        description:
          'Pointers to the fields in the rootObject which can be populated from successfully completing the oauth flow using the init parameters. This is typically a refresh/access token. Each inner array represents the path in the rootObject of the referenced field.',
      },
    ),
    rootObject: Type.Array(Type.Any(), {
      description:
        "A list of strings representing a pointer to the root object which contains any oauth parameters in the ConnectorSpecification.\nExamples:\nif oauth parameters were contained inside the top level, rootObject=[] If they were nested inside another object {'credentials': {'app_id' etc...}, rootObject=['credentials'] If they were inside a oneOf {'switch': {oneOf: [{client_id...}, {non_oauth_param]}},  rootObject=['switch', 0] ",
      examples: [['path', 1]],
    }),
  },
  {
    ref: 'OAuth2Specification',
    description: "An object containing any metadata needed to describe this connector's Oauth flow",
  },
)

export type OAuth2Specification = Static<typeof OAuth2SpecificationSchema>

export const AuthSpecificationSchema = Type.Object(
  {
    auth_type: Type.Optional(Type.Literal('oauth2.0')),
    oauth2Specification: Type.Optional(OAuth2SpecificationSchema),
  },
  { ref: 'AuthSpecification' },
)

export type AuthSpecification = Static<typeof AuthSpecificationSchema>

export const FieldSchemaSchema = Type.Object(
  {},
  { ref: 'FieldSchema', description: 'JSONSchema representation of the field' },
)

export type FieldSchema = Static<typeof FieldSchemaSchema>

export const FieldAddSchema = Type.Object(
  { schema: Type.Optional(FieldSchemaSchema) },
  { ref: 'FieldAdd' },
)

export type FieldAdd = Static<typeof FieldAddSchema>

export const FieldNameSchema = Type.Array(Type.String(), {
  ref: 'FieldName',
  description: 'A field name is a list of strings that form the path to the field.',
})

export type FieldName = Static<typeof FieldNameSchema>

export const FieldRemoveSchema = Type.Object(
  { schema: Type.Optional(FieldSchemaSchema) },
  { ref: 'FieldRemove' },
)

export type FieldRemove = Static<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = Type.Object(
  { newSchema: FieldSchemaSchema, oldSchema: FieldSchemaSchema },
  { ref: 'FieldSchemaUpdate' },
)

export type FieldSchemaUpdate = Static<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = Type.Object(
  {
    addField: Type.Optional(FieldAddSchema),
    breaking: Type.Boolean(),
    fieldName: FieldNameSchema,
    removeField: Type.Optional(FieldRemoveSchema),
    transformType: Type.Union([
      Type.Literal('add_field'),
      Type.Literal('remove_field'),
      Type.Literal('update_field_schema'),
    ]),
    updateFieldSchema: Type.Optional(FieldSchemaUpdateSchema),
  },
  { ref: 'FieldTransform', description: 'Describes the difference between two Streams.' },
)

export type FieldTransform = Static<typeof FieldTransformSchema>

export const StreamTransformSchema = Type.Object(
  {
    streamDescriptor: StreamDescriptorSchema,
    transformType: Type.Union([
      Type.Literal('add_stream'),
      Type.Literal('remove_stream'),
      Type.Literal('update_stream'),
    ]),
    updateStream: Type.Optional(
      Type.Array(FieldTransformSchema, {
        description: 'list of field transformations. order does not matter.',
      }),
    ),
  },
  { ref: 'StreamTransform' },
)

export type StreamTransform = Static<typeof StreamTransformSchema>

export const CatalogDiffSchema = Type.Object(
  {
    transforms: Type.Array(StreamTransformSchema, {
      description: 'list of stream transformations. order does not matter.',
    }),
  },
  { ref: 'CatalogDiff', description: 'Describes the difference between two Airbyte catalogs.' },
)

export type CatalogDiff = Static<typeof CatalogDiffSchema>

export const JobConfigTypeSchema = Type.Union(
  [
    Type.Literal('check_connection_source'),
    Type.Literal('check_connection_destination'),
    Type.Literal('discover_schema'),
    Type.Literal('get_spec'),
    Type.Literal('sync'),
    Type.Literal('reset_connection'),
  ],
  { ref: 'JobConfigType' },
)

export type JobConfigType = Static<typeof JobConfigTypeSchema>

export const SynchronousJobReadSchema = Type.Object(
  {
    configId: Type.Optional(
      Type.String({ description: 'only present if a config id was provided.' }),
    ),
    configType: JobConfigTypeSchema,
    connectorConfigurationUpdated: Type.Optional(Type.Boolean({ default: false })),
    createdAt: Type.Integer(),
    endedAt: Type.Integer(),
    id: Type.String({ format: 'uuid' }),
    logs: Type.Optional(LogReadSchema),
    succeeded: Type.Boolean(),
  },
  { ref: 'SynchronousJobRead' },
)

export type SynchronousJobRead = Static<typeof SynchronousJobReadSchema>

export const CheckConnectionReadSchema = Type.Object(
  {
    jobInfo: SynchronousJobReadSchema,
    message: Type.Optional(Type.String()),
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
  },
  { ref: 'CheckConnectionRead' },
)

export type CheckConnectionRead = Static<typeof CheckConnectionReadSchema>

export const CheckOperationReadSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
  },
  { ref: 'CheckOperationRead' },
)

export type CheckOperationRead = Static<typeof CheckOperationReadSchema>

export const DestinationDefinitionIdSchema = Type.String({
  ref: 'DestinationDefinitionId',
  format: 'uuid',
})

export type DestinationDefinitionId = Static<typeof DestinationDefinitionIdSchema>

export const DestinationIdSchema = Type.String({ ref: 'DestinationId', format: 'uuid' })

export type DestinationId = Static<typeof DestinationIdSchema>

export const WorkspaceIdSchema = Type.String({ ref: 'WorkspaceId', format: 'uuid' })

export type WorkspaceId = Static<typeof WorkspaceIdSchema>

export const CompleteDestinationOAuthRequestSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: Type.Optional(DestinationIdSchema),
    oAuthInputConfiguration: Type.Optional(OAuthConfigurationSchema),
    queryParams: Type.Optional(
      Type.Any({
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      }),
    ),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'CompleteDestinationOAuthRequest' },
)

export type CompleteDestinationOAuthRequest = Static<typeof CompleteDestinationOAuthRequestSchema>

export const CompleteOAuthResponseSchema = Type.Any({ ref: 'CompleteOAuthResponse' })

export type CompleteOAuthResponse = Static<typeof CompleteOAuthResponseSchema>

export const SourceDefinitionIdSchema = Type.String({ ref: 'SourceDefinitionId', format: 'uuid' })

export type SourceDefinitionId = Static<typeof SourceDefinitionIdSchema>

export const SourceIdSchema = Type.String({ ref: 'SourceId', format: 'uuid' })

export type SourceId = Static<typeof SourceIdSchema>

export const CompleteSourceOauthRequestSchema = Type.Object(
  {
    oAuthInputConfiguration: Type.Optional(OAuthConfigurationSchema),
    queryParams: Type.Optional(
      Type.Any({
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      }),
    ),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: Type.Optional(SourceIdSchema),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'CompleteSourceOauthRequest' },
)

export type CompleteSourceOauthRequest = Static<typeof CompleteSourceOauthRequestSchema>

export const GeographySchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('us'), Type.Literal('eu')],
  { ref: 'Geography' },
)

export type Geography = Static<typeof GeographySchema>

export const NamespaceDefinitionTypeSchema = Type.Union(
  [Type.Literal('source'), Type.Literal('destination'), Type.Literal('customformat')],
  {
    ref: 'NamespaceDefinitionType',
    description: 'Method used for computing final namespace in destination',
  },
)

export type NamespaceDefinitionType = Static<typeof NamespaceDefinitionTypeSchema>

export const NonBreakingChangesPreferenceSchema = Type.Union(
  [Type.Literal('ignore'), Type.Literal('disable')],
  { ref: 'NonBreakingChangesPreference' },
)

export type NonBreakingChangesPreference = Static<typeof NonBreakingChangesPreferenceSchema>

export const OperationIdSchema = Type.String({ ref: 'OperationId', format: 'uuid' })

export type OperationId = Static<typeof OperationIdSchema>

export const ConnectionScheduleSchema = Type.Object(
  {
    timeUnit: Type.Union([
      Type.Literal('minutes'),
      Type.Literal('hours'),
      Type.Literal('days'),
      Type.Literal('weeks'),
      Type.Literal('months'),
    ]),
    units: Type.Integer(),
  },
  { ref: 'ConnectionSchedule', description: 'if null, then no schedule is set.' },
)

export type ConnectionSchedule = Static<typeof ConnectionScheduleSchema>

export const ConnectionScheduleDataSchema = Type.Object(
  {
    basicSchedule: Type.Optional(
      Type.Object({
        timeUnit: Type.Union([
          Type.Literal('minutes'),
          Type.Literal('hours'),
          Type.Literal('days'),
          Type.Literal('weeks'),
          Type.Literal('months'),
        ]),
        units: Type.Integer(),
      }),
    ),
    cron: Type.Optional(
      Type.Object({ cronExpression: Type.String(), cronTimeZone: Type.String() }),
    ),
  },
  {
    ref: 'ConnectionScheduleData',
    description: 'schedule for when the the connection should run, per the schedule type',
  },
)

export type ConnectionScheduleData = Static<typeof ConnectionScheduleDataSchema>

export const ConnectionScheduleTypeSchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('basic'), Type.Literal('cron')],
  {
    ref: 'ConnectionScheduleType',
    description: 'determine how the schedule data should be interpreted',
  },
)

export type ConnectionScheduleType = Static<typeof ConnectionScheduleTypeSchema>

export const ConnectionStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('inactive'), Type.Literal('deprecated')],
  {
    ref: 'ConnectionStatus',
    description:
      'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
  },
)

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const ConnectionCreateSchema = Type.Object(
  {
    destinationId: DestinationIdSchema,
    geography: Type.Optional(GeographySchema),
    name: Type.Optional(Type.String({ description: 'Optional name of the connection' })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
  },
  { ref: 'ConnectionCreate' },
)

export type ConnectionCreate = Static<typeof ConnectionCreateSchema>

export const ConnectionIdRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema },
  { ref: 'ConnectionIdRequestBody' },
)

export type ConnectionIdRequestBody = Static<typeof ConnectionIdRequestBodySchema>

export const ConnectionReadSchema = Type.Object(
  {
    breakingChange: Type.Boolean(),
    connectionId: ConnectionIdSchema,
    destinationId: DestinationIdSchema,
    geography: Type.Optional(GeographySchema),
    name: Type.String(),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: AirbyteCatalogSchema,
  },
  { ref: 'ConnectionRead' },
)

export type ConnectionRead = Static<typeof ConnectionReadSchema>

export const ConnectionReadListSchema = Type.Object(
  { connections: Type.Array(ConnectionReadSchema) },
  { ref: 'ConnectionReadList' },
)

export type ConnectionReadList = Static<typeof ConnectionReadListSchema>

export const DestinationSearchSchema = Type.Object(
  {
    connectionConfiguration: Type.Optional(DestinationConfigurationSchema),
    destinationDefinitionId: Type.Optional(DestinationDefinitionIdSchema),
    destinationId: Type.Optional(DestinationIdSchema),
    destinationName: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    workspaceId: Type.Optional(WorkspaceIdSchema),
  },
  { ref: 'DestinationSearch' },
)

export type DestinationSearch = Static<typeof DestinationSearchSchema>

export const SourceSearchSchema = Type.Object(
  {
    connectionConfiguration: Type.Optional(SourceConfigurationSchema),
    name: Type.Optional(Type.String()),
    sourceDefinitionId: Type.Optional(SourceDefinitionIdSchema),
    sourceId: Type.Optional(SourceIdSchema),
    sourceName: Type.Optional(Type.String()),
    workspaceId: Type.Optional(WorkspaceIdSchema),
  },
  { ref: 'SourceSearch' },
)

export type SourceSearch = Static<typeof SourceSearchSchema>

export const ConnectionSearchSchema = Type.Object(
  {
    connectionId: Type.Optional(ConnectionIdSchema),
    destination: Type.Optional(DestinationSearchSchema),
    destinationId: Type.Optional(DestinationIdSchema),
    name: Type.Optional(Type.String()),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    source: Type.Optional(SourceSearchSchema),
    sourceId: Type.Optional(SourceIdSchema),
    status: Type.Optional(ConnectionStatusSchema),
  },
  { ref: 'ConnectionSearch' },
)

export type ConnectionSearch = Static<typeof ConnectionSearchSchema>

export const ConnectionStateCreateOrUpdateSchema = Type.Object(
  { connectionId: ConnectionIdSchema, connectionState: ConnectionStateSchema },
  { ref: 'ConnectionStateCreateOrUpdate' },
)

export type ConnectionStateCreateOrUpdate = Static<typeof ConnectionStateCreateOrUpdateSchema>

export const ConnectionUpdateSchema = Type.Object(
  {
    breakingChange: Type.Optional(Type.Boolean()),
    connectionId: ConnectionIdSchema,
    geography: Type.Optional(GeographySchema),
    name: Type.Optional(Type.String({ description: 'Name that will be set to this connection' })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(ConnectionStatusSchema),
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
  },
  {
    ref: 'ConnectionUpdate',
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export type ConnectionUpdate = Static<typeof ConnectionUpdateSchema>

export const DestinationDefinitionCreateSchema = Type.Object(
  {
    dockerImageTag: Type.String(),
    dockerRepository: Type.String(),
    documentationUrl: Type.String({ format: 'uri' }),
    icon: Type.Optional(Type.String()),
    name: Type.String(),
    resourceRequirements: Type.Optional(ActorDefinitionResourceRequirementsSchema),
  },
  { ref: 'DestinationDefinitionCreate' },
)

export type DestinationDefinitionCreate = Static<typeof DestinationDefinitionCreateSchema>

export const CustomDestinationDefinitionCreateSchema = Type.Object(
  { destinationDefinition: DestinationDefinitionCreateSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'CustomDestinationDefinitionCreate' },
)

export type CustomDestinationDefinitionCreate = Static<
  typeof CustomDestinationDefinitionCreateSchema
>

export const SourceDefinitionCreateSchema = Type.Object(
  {
    dockerImageTag: Type.String(),
    dockerRepository: Type.String(),
    documentationUrl: Type.String({ format: 'uri' }),
    icon: Type.Optional(Type.String()),
    name: Type.String(),
    resourceRequirements: Type.Optional(ActorDefinitionResourceRequirementsSchema),
  },
  { ref: 'SourceDefinitionCreate' },
)

export type SourceDefinitionCreate = Static<typeof SourceDefinitionCreateSchema>

export const CustomSourceDefinitionCreateSchema = Type.Object(
  { sourceDefinition: SourceDefinitionCreateSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'CustomSourceDefinitionCreate' },
)

export type CustomSourceDefinitionCreate = Static<typeof CustomSourceDefinitionCreateSchema>

export const CustomerIdSchema = Type.String({ ref: 'CustomerId', format: 'uuid' })

export type CustomerId = Static<typeof CustomerIdSchema>

export const CustomerioNotificationConfigurationSchema = Type.Object(
  {},
  { ref: 'CustomerioNotificationConfiguration' },
)

export type CustomerioNotificationConfiguration = Static<
  typeof CustomerioNotificationConfigurationSchema
>

export const DataTypeSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('number'),
    Type.Literal('boolean'),
    Type.Literal('object'),
    Type.Literal('array'),
  ],
  { ref: 'DataType' },
)

export type DataType = Static<typeof DataTypeSchema>

export const DbMigrationStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('above_target'),
    Type.Literal('below_baseline'),
    Type.Literal('baseline'),
    Type.Literal('ignored'),
    Type.Literal('missing_success'),
    Type.Literal('missing_failed'),
    Type.Literal('success'),
    Type.Literal('undone'),
    Type.Literal('available'),
    Type.Literal('failed'),
    Type.Literal('out_of_order'),
    Type.Literal('future_success'),
    Type.Literal('future_failed'),
    Type.Literal('outdated'),
    Type.Literal('superseded'),
    Type.Literal('deleted'),
  ],
  { ref: 'DbMigrationState' },
)

export type DbMigrationState = Static<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = Type.Object(
  {
    migratedAt: Type.Optional(Type.Integer()),
    migratedBy: Type.Optional(Type.String()),
    migrationDescription: Type.String(),
    migrationScript: Type.Optional(Type.String()),
    migrationState: Type.Optional(DbMigrationStateSchema),
    migrationType: Type.String(),
    migrationVersion: Type.String(),
  },
  { ref: 'DbMigrationRead' },
)

export type DbMigrationRead = Static<typeof DbMigrationReadSchema>

export const DbMigrationExecutionReadSchema = Type.Object(
  {
    executedMigrations: Type.Optional(Type.Array(DbMigrationReadSchema)),
    initialVersion: Type.Optional(Type.String()),
    targetVersion: Type.Optional(Type.String()),
  },
  { ref: 'DbMigrationExecutionRead' },
)

export type DbMigrationExecutionRead = Static<typeof DbMigrationExecutionReadSchema>

export const DbMigrationReadListSchema = Type.Object(
  { migrations: Type.Optional(Type.Array(DbMigrationReadSchema)) },
  { ref: 'DbMigrationReadList' },
)

export type DbMigrationReadList = Static<typeof DbMigrationReadListSchema>

export const DbMigrationRequestBodySchema = Type.Object(
  { database: Type.String() },
  { ref: 'DbMigrationRequestBody' },
)

export type DbMigrationRequestBody = Static<typeof DbMigrationRequestBodySchema>

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecification = Static<typeof DestinationAuthSpecificationSchema>

export const DestinationCloneConfigurationSchema = Type.Object(
  {
    connectionConfiguration: Type.Optional(DestinationConfigurationSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'DestinationCloneConfiguration' },
)

export type DestinationCloneConfiguration = Static<typeof DestinationCloneConfigurationSchema>

export const DestinationCloneRequestBodySchema = Type.Object(
  {
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: Type.Optional(DestinationCloneConfigurationSchema),
  },
  {
    ref: 'DestinationCloneRequestBody',
    description:
      'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  },
)

export type DestinationCloneRequestBody = Static<typeof DestinationCloneRequestBodySchema>

export const DestinationCoreConfigSchema = Type.Object(
  {
    connectionConfiguration: DestinationConfigurationSchema,
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: Type.Optional(DestinationIdSchema),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'DestinationCoreConfig' },
)

export type DestinationCoreConfig = Static<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = Type.Object(
  {
    connectionConfiguration: DestinationConfigurationSchema,
    destinationDefinitionId: DestinationDefinitionIdSchema,
    name: Type.String(),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'DestinationCreate' },
)

export type DestinationCreate = Static<typeof DestinationCreateSchema>

export const DestinationDefinitionIdRequestBodySchema = Type.Object(
  { destinationDefinitionId: DestinationDefinitionIdSchema },
  { ref: 'DestinationDefinitionIdRequestBody' },
)

export type DestinationDefinitionIdRequestBody = Static<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = Type.Object(
  { destinationDefinitionId: DestinationDefinitionIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'DestinationDefinitionIdWithWorkspaceId' },
)

export type DestinationDefinitionIdWithWorkspaceId = Static<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const NormalizationDestinationDefinitionConfigSchema = Type.Object(
  {
    normalizationIntegrationType: Type.Optional(
      Type.String({
        description: 'a field indicating the type of integration dialect to use for normalization.',
      }),
    ),
    normalizationRepository: Type.Optional(
      Type.String({
        description:
          'a field indicating the name of the repository to be used for normalization. If the value of the flag is NULL - normalization is not used.',
      }),
    ),
    normalizationTag: Type.Optional(
      Type.String({
        description:
          'a field indicating the tag of the docker repository to be used for normalization.',
      }),
    ),
    supported: Type.Optional(
      Type.Boolean({
        description: 'whether the destination definition supports normalization.',
        default: false,
      }),
    ),
  },
  {
    ref: 'NormalizationDestinationDefinitionConfig',
    additionalProperties: false,
    description: 'describes a normalization config for destination definition',
  },
)

export type NormalizationDestinationDefinitionConfig = Static<
  typeof NormalizationDestinationDefinitionConfigSchema
>

export const ReleaseStageSchema = Type.Union(
  [
    Type.Literal('alpha'),
    Type.Literal('beta'),
    Type.Literal('generally_available'),
    Type.Literal('custom'),
  ],
  { ref: 'ReleaseStage' },
)

export type ReleaseStage = Static<typeof ReleaseStageSchema>

export const DestinationDefinitionReadSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    dockerImageTag: Type.String(),
    dockerRepository: Type.String(),
    documentationUrl: Type.String({ format: 'uri' }),
    icon: Type.Optional(Type.String()),
    name: Type.String(),
    normalizationConfig: NormalizationDestinationDefinitionConfigSchema,
    protocolVersion: Type.Optional(
      Type.String({ description: 'The Airbyte Protocol version supported by the connector' }),
    ),
    releaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date when this connector was first released, in yyyy-mm-dd format.',
      }),
    ),
    releaseStage: Type.Optional(ReleaseStageSchema),
    resourceRequirements: Type.Optional(ActorDefinitionResourceRequirementsSchema),
    supportsDbt: Type.Boolean({
      description:
        'an optional flag indicating whether DBT is used in the normalization. If the flag value is NULL - DBT is not used.',
    }),
  },
  { ref: 'DestinationDefinitionRead' },
)

export type DestinationDefinitionRead = Static<typeof DestinationDefinitionReadSchema>

export const DestinationDefinitionReadListSchema = Type.Object(
  { destinationDefinitions: Type.Array(DestinationDefinitionReadSchema) },
  { ref: 'DestinationDefinitionReadList' },
)

export type DestinationDefinitionReadList = Static<typeof DestinationDefinitionReadListSchema>

export const DestinationDefinitionSpecificationSchema = Type.Any({
  ref: 'DestinationDefinitionSpecification',
  description:
    'The specification for what values are required to configure the destinationDefinition.',
  examples: [{ user: { type: 'string' } }],
})

export type DestinationDefinitionSpecification = Static<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionSpecificationReadSchema = Type.Object(
  {
    advancedAuth: Type.Optional(AdvancedAuthSchema),
    authSpecification: Type.Optional(AuthSpecificationSchema),
    connectionSpecification: Type.Optional(DestinationDefinitionSpecificationSchema),
    destinationDefinitionId: DestinationDefinitionIdSchema,
    documentationUrl: Type.Optional(Type.String()),
    jobInfo: SynchronousJobReadSchema,
    supportedDestinationSyncModes: Type.Optional(Type.Array(DestinationSyncModeSchema)),
  },
  { ref: 'DestinationDefinitionSpecificationRead' },
)

export type DestinationDefinitionSpecificationRead = Static<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationDefinitionUpdateSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    dockerImageTag: Type.Optional(Type.String()),
    resourceRequirements: Type.Optional(ActorDefinitionResourceRequirementsSchema),
    dockerImageag: Type.Unknown(),
  },
  { ref: 'DestinationDefinitionUpdate' },
)

export type DestinationDefinitionUpdate = Static<typeof DestinationDefinitionUpdateSchema>

export const DestinationIdRequestBodySchema = Type.Object(
  { destinationId: DestinationIdSchema },
  { ref: 'DestinationIdRequestBody' },
)

export type DestinationIdRequestBody = Static<typeof DestinationIdRequestBodySchema>

export const DestinationOauthConsentRequestSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: Type.Optional(DestinationIdSchema),
    oAuthInputConfiguration: Type.Optional(OAuthConfigurationSchema),
    redirectUrl: Type.String({
      description: 'The url to redirect to after getting the user consent',
    }),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'DestinationOauthConsentRequest' },
)

export type DestinationOauthConsentRequest = Static<typeof DestinationOauthConsentRequestSchema>

export const DestinationReadSchema = Type.Object(
  {
    connectionConfiguration: DestinationConfigurationSchema,
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    destinationName: Type.String(),
    icon: Type.Optional(Type.String()),
    name: Type.String(),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'DestinationRead' },
)

export type DestinationRead = Static<typeof DestinationReadSchema>

export const DestinationReadListSchema = Type.Object(
  { destinations: Type.Array(DestinationReadSchema) },
  { ref: 'DestinationReadList' },
)

export type DestinationReadList = Static<typeof DestinationReadListSchema>

export const DestinationSnippetReadSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    destinationName: Type.String(),
    icon: Type.Optional(Type.String()),
    name: Type.String(),
  },
  { ref: 'DestinationSnippetRead' },
)

export type DestinationSnippetRead = Static<typeof DestinationSnippetReadSchema>

export const DestinationUpdateSchema = Type.Object(
  {
    connectionConfiguration: DestinationConfigurationSchema,
    destinationId: DestinationIdSchema,
    name: Type.String(),
  },
  { ref: 'DestinationUpdate' },
)

export type DestinationUpdate = Static<typeof DestinationUpdateSchema>

export const DiscoverCatalogResultSchema = Type.Object(
  { catalogId: Type.String({ format: 'uuid' }) },
  { ref: 'DiscoverCatalogResult' },
)

export type DiscoverCatalogResult = Static<typeof DiscoverCatalogResultSchema>

export const HealthCheckReadSchema = Type.Object(
  { available: Type.Boolean() },
  { ref: 'HealthCheckRead' },
)

export type HealthCheckRead = Static<typeof HealthCheckReadSchema>

export const ImportReadSchema = Type.Object(
  {
    reason: Type.Optional(Type.String()),
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
  },
  { ref: 'ImportRead' },
)

export type ImportRead = Static<typeof ImportReadSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId', format: 'uuid' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const ImportRequestBodySchema = Type.Object(
  { resourceId: ResourceIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'ImportRequestBody' },
)

export type ImportRequestBody = Static<typeof ImportRequestBodySchema>

export const InternalOperationResultSchema = Type.Object(
  { succeeded: Type.Boolean() },
  { ref: 'InternalOperationResult' },
)

export type InternalOperationResult = Static<typeof InternalOperationResultSchema>

export const InvalidInputPropertySchema = Type.Object(
  {
    invalidValue: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    propertyPath: Type.String(),
  },
  { ref: 'InvalidInputProperty' },
)

export type InvalidInputProperty = Static<typeof InvalidInputPropertySchema>

export const InvalidInputExceptionInfoSchema = Type.Object(
  {
    exceptionClassName: Type.Optional(Type.String()),
    exceptionStack: Type.Optional(Type.Array(Type.String())),
    message: Type.String(),
    validationErrors: Type.Array(InvalidInputPropertySchema),
  },
  { ref: 'InvalidInputExceptionInfo' },
)

export type InvalidInputExceptionInfo = Static<typeof InvalidInputExceptionInfoSchema>

export const JobCreatedAtSchema = Type.Integer({
  ref: 'JobCreatedAt',
  description: 'epoch time of the latest sync job. null if no sync job has taken place.',
})

export type JobCreatedAt = Static<typeof JobCreatedAtSchema>

export const JobIdSchema = Type.Integer({ ref: 'JobId' })

export type JobId = Static<typeof JobIdSchema>

export const SourceDefinitionReadSchema = Type.Object(
  {
    dockerImageTag: Type.String(),
    dockerRepository: Type.String(),
    documentationUrl: Type.Optional(Type.String({ format: 'uri' })),
    icon: Type.Optional(Type.String()),
    name: Type.String(),
    protocolVersion: Type.Optional(
      Type.String({ description: 'The Airbyte Protocol version supported by the connector' }),
    ),
    releaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date when this connector was first released, in yyyy-mm-dd format.',
      }),
    ),
    releaseStage: Type.Optional(ReleaseStageSchema),
    resourceRequirements: Type.Optional(ActorDefinitionResourceRequirementsSchema),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceType: Type.Optional(
      Type.Union([
        Type.Literal('api'),
        Type.Literal('file'),
        Type.Literal('database'),
        Type.Literal('custom'),
      ]),
    ),
  },
  { ref: 'SourceDefinitionRead' },
)

export type SourceDefinitionRead = Static<typeof SourceDefinitionReadSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('running'),
    Type.Literal('incomplete'),
    Type.Literal('failed'),
    Type.Literal('succeeded'),
    Type.Literal('cancelled'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobDebugReadSchema = Type.Object(
  {
    airbyteVersion: Type.String(),
    configId: Type.String(),
    configType: JobConfigTypeSchema,
    destinationDefinition: DestinationDefinitionReadSchema,
    id: JobIdSchema,
    sourceDefinition: SourceDefinitionReadSchema,
    status: JobStatusSchema,
  },
  { ref: 'JobDebugRead' },
)

export type JobDebugRead = Static<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = Type.Object(
  { running: Type.Boolean() },
  { ref: 'WorkflowStateRead' },
)

export type WorkflowStateRead = Static<typeof WorkflowStateReadSchema>

export const JobDebugInfoReadSchema = Type.Object(
  {
    attempts: Type.Array(AttemptInfoReadSchema),
    job: JobDebugReadSchema,
    workflowState: Type.Optional(WorkflowStateReadSchema),
  },
  { ref: 'JobDebugInfoRead' },
)

export type JobDebugInfoRead = Static<typeof JobDebugInfoReadSchema>

export const JobIdRequestBodySchema = Type.Object({ id: JobIdSchema }, { ref: 'JobIdRequestBody' })

export type JobIdRequestBody = Static<typeof JobIdRequestBodySchema>

export const ResetConfigSchema = Type.Object(
  { streamsToReset: Type.Optional(Type.Array(StreamDescriptorSchema)) },
  {
    ref: 'ResetConfig',
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  },
)

export type ResetConfig = Static<typeof ResetConfigSchema>

export const JobReadSchema = Type.Object(
  {
    configId: Type.String(),
    configType: JobConfigTypeSchema,
    createdAt: Type.Integer(),
    id: JobIdSchema,
    resetConfig: Type.Optional(ResetConfigSchema),
    startedAt: Type.Optional(Type.Integer()),
    status: JobStatusSchema,
    updatedAt: Type.Integer(),
  },
  { ref: 'JobRead' },
)

export type JobRead = Static<typeof JobReadSchema>

export const JobInfoLightReadSchema = Type.Object(
  { job: JobReadSchema },
  { ref: 'JobInfoLightRead' },
)

export type JobInfoLightRead = Static<typeof JobInfoLightReadSchema>

export const JobInfoReadSchema = Type.Object(
  { attempts: Type.Array(AttemptInfoReadSchema), job: JobReadSchema },
  { ref: 'JobInfoRead' },
)

export type JobInfoRead = Static<typeof JobInfoReadSchema>

export const PaginationSchema = Type.Object(
  { pageSize: Type.Optional(Type.Integer()), rowOffset: Type.Optional(Type.Integer()) },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const JobListRequestBodySchema = Type.Object(
  {
    configId: Type.String(),
    configTypes: Type.Array(JobConfigTypeSchema),
    includingJobId: Type.Optional(JobIdSchema),
    pagination: Type.Optional(PaginationSchema),
  },
  { ref: 'JobListRequestBody' },
)

export type JobListRequestBody = Static<typeof JobListRequestBodySchema>

export const JobOptionalReadSchema = Type.Object(
  { job: Type.Optional(JobReadSchema) },
  { ref: 'JobOptionalRead' },
)

export type JobOptionalRead = Static<typeof JobOptionalReadSchema>

export const JobWithAttemptsReadSchema = Type.Object(
  { attempts: Type.Optional(Type.Array(AttemptReadSchema)), job: Type.Optional(JobReadSchema) },
  { ref: 'JobWithAttemptsRead' },
)

export type JobWithAttemptsRead = Static<typeof JobWithAttemptsReadSchema>

export const JobReadListSchema = Type.Object(
  {
    jobs: Type.Array(JobWithAttemptsReadSchema),
    totalJobCount: Type.Integer({
      description: 'the total count of jobs for the specified connection',
    }),
  },
  { ref: 'JobReadList' },
)

export type JobReadList = Static<typeof JobReadListSchema>

export const KnownExceptionInfoSchema = Type.Object(
  {
    exceptionClassName: Type.Optional(Type.String()),
    exceptionStack: Type.Optional(Type.Array(Type.String())),
    message: Type.String(),
    rootCauseExceptionClassName: Type.Optional(Type.String()),
    rootCauseExceptionStack: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'KnownExceptionInfo' },
)

export type KnownExceptionInfo = Static<typeof KnownExceptionInfoSchema>

export const LogTypeSchema = Type.Union([Type.Literal('server'), Type.Literal('scheduler')], {
  ref: 'LogType',
  description: 'type/source of logs produced',
})

export type LogType = Static<typeof LogTypeSchema>

export const LogsRequestBodySchema = Type.Object(
  { logType: LogTypeSchema },
  { ref: 'LogsRequestBody' },
)

export type LogsRequestBody = Static<typeof LogsRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = Type.Object(
  {
    exceptionClassName: Type.Optional(Type.String()),
    exceptionStack: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.String()),
    message: Type.String(),
    rootCauseExceptionClassName: Type.Optional(Type.String()),
    rootCauseExceptionStack: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NotFoundKnownExceptionInfo' },
)

export type NotFoundKnownExceptionInfo = Static<typeof NotFoundKnownExceptionInfoSchema>

export const NotificationTypeSchema = Type.Union(
  [Type.Literal('slack'), Type.Literal('customerio')],
  { ref: 'NotificationType' },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = Type.Object(
  { webhook: Type.String() },
  { ref: 'SlackNotificationConfiguration' },
)

export type SlackNotificationConfiguration = Static<typeof SlackNotificationConfigurationSchema>

export const NotificationSchema = Type.Object(
  {
    customerioConfiguration: Type.Optional(CustomerioNotificationConfigurationSchema),
    notificationType: NotificationTypeSchema,
    sendOnFailure: Type.Optional(Type.Boolean({ default: true })),
    sendOnSuccess: Type.Optional(Type.Boolean({ default: false })),
    slackConfiguration: Type.Optional(SlackNotificationConfigurationSchema),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationReadSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
  },
  { ref: 'NotificationRead' },
)

export type NotificationRead = Static<typeof NotificationReadSchema>

export const OAuthConsentReadSchema = Type.Object(
  { consentUrl: Type.String() },
  { ref: 'OAuthConsentRead' },
)

export type OAuthConsentRead = Static<typeof OAuthConsentReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = Static<typeof OAuthInputConfigurationSchema>

export const OperatorDbtSchema = Type.Object(
  {
    dbtArguments: Type.Optional(Type.String()),
    dockerImage: Type.Optional(Type.String()),
    gitRepoBranch: Type.Optional(Type.String()),
    gitRepoUrl: Type.String(),
  },
  { ref: 'OperatorDbt' },
)

export type OperatorDbt = Static<typeof OperatorDbtSchema>

export const OperatorNormalizationSchema = Type.Object(
  { option: Type.Optional(Type.Literal('basic')) },
  { ref: 'OperatorNormalization' },
)

export type OperatorNormalization = Static<typeof OperatorNormalizationSchema>

export const OperatorTypeSchema = Type.Union(
  [Type.Literal('normalization'), Type.Literal('dbt'), Type.Literal('webhook')],
  { ref: 'OperatorType' },
)

export type OperatorType = Static<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = Type.Object(
  {
    dbtCloud: Type.Optional(
      Type.Object({
        accountId: Type.Integer({ description: 'The account id associated with the job' }),
        jobId: Type.Integer({ description: 'The job id associated with the job' }),
      }),
    ),
    executionBody: Type.Optional(
      Type.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
    ),
    executionUrl: Type.Optional(
      Type.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
    ),
    webhookConfigId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The id of the webhook configs to use from the workspace.',
      }),
    ),
    webhookType: Type.Optional(Type.Literal('dbtCloud')),
  },
  { ref: 'OperatorWebhook' },
)

export type OperatorWebhook = Static<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = Type.Object(
  {
    dbt: Type.Optional(OperatorDbtSchema),
    normalization: Type.Optional(OperatorNormalizationSchema),
    operatorType: OperatorTypeSchema,
    webhook: Type.Optional(OperatorWebhookSchema),
  },
  { ref: 'OperatorConfiguration' },
)

export type OperatorConfiguration = Static<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = Type.Object(
  {
    name: Type.String(),
    operatorConfiguration: OperatorConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'OperationCreate' },
)

export type OperationCreate = Static<typeof OperationCreateSchema>

export const OperationIdRequestBodySchema = Type.Object(
  { operationId: OperationIdSchema },
  { ref: 'OperationIdRequestBody' },
)

export type OperationIdRequestBody = Static<typeof OperationIdRequestBodySchema>

export const OperationReadSchema = Type.Object(
  {
    name: Type.String(),
    operationId: OperationIdSchema,
    operatorConfiguration: OperatorConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'OperationRead' },
)

export type OperationRead = Static<typeof OperationReadSchema>

export const OperationReadListSchema = Type.Object(
  { operations: Type.Array(OperationReadSchema) },
  { ref: 'OperationReadList' },
)

export type OperationReadList = Static<typeof OperationReadListSchema>

export const OperationUpdateSchema = Type.Object(
  {
    name: Type.String(),
    operationId: OperationIdSchema,
    operatorConfiguration: OperatorConfigurationSchema,
  },
  { ref: 'OperationUpdate' },
)

export type OperationUpdate = Static<typeof OperationUpdateSchema>

export const PrivateDestinationDefinitionReadSchema = Type.Object(
  { destinationDefinition: DestinationDefinitionReadSchema, granted: Type.Boolean() },
  { ref: 'PrivateDestinationDefinitionRead' },
)

export type PrivateDestinationDefinitionRead = Static<typeof PrivateDestinationDefinitionReadSchema>

export const PrivateDestinationDefinitionReadListSchema = Type.Object(
  { destinationDefinitions: Type.Array(PrivateDestinationDefinitionReadSchema) },
  { ref: 'PrivateDestinationDefinitionReadList' },
)

export type PrivateDestinationDefinitionReadList = Static<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const PrivateSourceDefinitionReadSchema = Type.Object(
  { granted: Type.Boolean(), sourceDefinition: SourceDefinitionReadSchema },
  { ref: 'PrivateSourceDefinitionRead' },
)

export type PrivateSourceDefinitionRead = Static<typeof PrivateSourceDefinitionReadSchema>

export const PrivateSourceDefinitionReadListSchema = Type.Object(
  { sourceDefinitions: Type.Array(PrivateSourceDefinitionReadSchema) },
  { ref: 'PrivateSourceDefinitionReadList' },
)

export type PrivateSourceDefinitionReadList = Static<typeof PrivateSourceDefinitionReadListSchema>

export const SaveAttemptSyncConfigRequestBodySchema = Type.Object(
  { attemptNumber: AttemptNumberSchema, jobId: JobIdSchema, syncConfig: AttemptSyncConfigSchema },
  { ref: 'SaveAttemptSyncConfigRequestBody' },
)

export type SaveAttemptSyncConfigRequestBody = Static<typeof SaveAttemptSyncConfigRequestBodySchema>

export const SaveStatsRequestBodySchema = Type.Object(
  {
    attemptNumber: AttemptNumberSchema,
    jobId: JobIdSchema,
    stats: AttemptStatsSchema,
    streamStats: Type.Optional(Type.Array(AttemptStreamStatsSchema)),
  },
  { ref: 'SaveStatsRequestBody' },
)

export type SaveStatsRequestBody = Static<typeof SaveStatsRequestBodySchema>

export const SchemaChangeSchema = Type.Union(
  [Type.Literal('no_change'), Type.Literal('non_breaking'), Type.Literal('breaking')],
  { ref: 'SchemaChange' },
)

export type SchemaChange = Static<typeof SchemaChangeSchema>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = Type.Object(
  { destinationDefinitionId: DestinationDefinitionIdSchema, params: Type.Any() },
  { ref: 'SetInstancewideDestinationOauthParamsRequestBody' },
)

export type SetInstancewideDestinationOauthParamsRequestBody = Static<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const SetInstancewideSourceOauthParamsRequestBodySchema = Type.Object(
  { params: Type.Any(), sourceDefinitionId: SourceDefinitionIdSchema },
  { ref: 'SetInstancewideSourceOauthParamsRequestBody' },
)

export type SetInstancewideSourceOauthParamsRequestBody = Static<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const WorkflowIdSchema = Type.String({ ref: 'WorkflowId' })

export type WorkflowId = Static<typeof WorkflowIdSchema>

export const SetWorkflowInAttemptRequestBodySchema = Type.Object(
  {
    attemptNumber: AttemptNumberSchema,
    jobId: JobIdSchema,
    processingTaskQueue: Type.Optional(Type.String({ default: '' })),
    workflowId: WorkflowIdSchema,
  },
  { ref: 'SetWorkflowInAttemptRequestBody' },
)

export type SetWorkflowInAttemptRequestBody = Static<typeof SetWorkflowInAttemptRequestBodySchema>

export const SlugRequestBodySchema = Type.Object(
  { slug: Type.String() },
  { ref: 'SlugRequestBody' },
)

export type SlugRequestBody = Static<typeof SlugRequestBodySchema>

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecification = Static<typeof SourceAuthSpecificationSchema>

export const SourceCloneConfigurationSchema = Type.Object(
  {
    connectionConfiguration: Type.Optional(SourceConfigurationSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'SourceCloneConfiguration' },
)

export type SourceCloneConfiguration = Static<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = Type.Object(
  {
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: Type.Optional(SourceCloneConfigurationSchema),
  },
  {
    ref: 'SourceCloneRequestBody',
    description:
      'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  },
)

export type SourceCloneRequestBody = Static<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = Type.Object(
  {
    connectionConfiguration: SourceConfigurationSchema,
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: Type.Optional(SourceIdSchema),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'SourceCoreConfig' },
)

export type SourceCoreConfig = Static<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = Type.Object(
  {
    connectionConfiguration: SourceConfigurationSchema,
    name: Type.String(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'SourceCreate' },
)

export type SourceCreate = Static<typeof SourceCreateSchema>

export const SourceDefinitionIdRequestBodySchema = Type.Object(
  { sourceDefinitionId: SourceDefinitionIdSchema },
  { ref: 'SourceDefinitionIdRequestBody' },
)

export type SourceDefinitionIdRequestBody = Static<typeof SourceDefinitionIdRequestBodySchema>

export const SourceDefinitionIdWithWorkspaceIdSchema = Type.Object(
  { sourceDefinitionId: SourceDefinitionIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'SourceDefinitionIdWithWorkspaceId' },
)

export type SourceDefinitionIdWithWorkspaceId = Static<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const SourceDefinitionReadListSchema = Type.Object(
  { sourceDefinitions: Type.Array(SourceDefinitionReadSchema) },
  { ref: 'SourceDefinitionReadList' },
)

export type SourceDefinitionReadList = Static<typeof SourceDefinitionReadListSchema>

export const SourceDefinitionSpecificationSchema = Type.Object(
  {},
  {
    ref: 'SourceDefinitionSpecification',
    description:
      'The specification for what values are required to configure the sourceDefinition.',
    examples: [{ user: { type: 'string' } }],
  },
)

export type SourceDefinitionSpecification = Static<typeof SourceDefinitionSpecificationSchema>

export const SourceDefinitionSpecificationReadSchema = Type.Object(
  {
    advancedAuth: Type.Optional(AdvancedAuthSchema),
    authSpecification: Type.Optional(AuthSpecificationSchema),
    connectionSpecification: Type.Optional(SourceDefinitionSpecificationSchema),
    documentationUrl: Type.Optional(Type.String()),
    jobInfo: SynchronousJobReadSchema,
    sourceDefinitionId: SourceDefinitionIdSchema,
  },
  { ref: 'SourceDefinitionSpecificationRead' },
)

export type SourceDefinitionSpecificationRead = Static<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceDefinitionUpdateSchema = Type.Object(
  {
    dockerImageTag: Type.String(),
    resourceRequirements: Type.Optional(ActorDefinitionResourceRequirementsSchema),
    sourceDefinitionId: SourceDefinitionIdSchema,
  },
  {
    ref: 'SourceDefinitionUpdate',
    description:
      'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  },
)

export type SourceDefinitionUpdate = Static<typeof SourceDefinitionUpdateSchema>

export const SourceDiscoverSchemaReadSchema = Type.Object(
  {
    breakingChange: Type.Optional(Type.Boolean()),
    catalog: Type.Optional(AirbyteCatalogSchema),
    catalogDiff: Type.Optional(CatalogDiffSchema),
    catalogId: Type.Optional(Type.String({ format: 'uuid' })),
    connectionStatus: Type.Optional(ConnectionStatusSchema),
    jobInfo: SynchronousJobReadSchema,
  },
  {
    ref: 'SourceDiscoverSchemaRead',
    description:
      'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo will aways be present and its status be used to determine if the job was successful or not.',
  },
)

export type SourceDiscoverSchemaRead = Static<typeof SourceDiscoverSchemaReadSchema>

export const SourceDiscoverSchemaRequestBodySchema = Type.Object(
  {
    connectionId: Type.Optional(Type.String({ format: 'uuid' })),
    disable_cache: Type.Optional(Type.Boolean()),
    notifySchemaChange: Type.Optional(Type.Boolean()),
    sourceId: SourceIdSchema,
  },
  { ref: 'SourceDiscoverSchemaRequestBody' },
)

export type SourceDiscoverSchemaRequestBody = Static<typeof SourceDiscoverSchemaRequestBodySchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = Type.Object(
  {
    catalog: AirbyteCatalogSchema,
    configurationHash: Type.Optional(Type.String()),
    connectorVersion: Type.Optional(Type.String()),
    sourceId: Type.Optional(SourceIdSchema),
  },
  {
    ref: 'SourceDiscoverSchemaWriteRequestBody',
    description: 'to write this requested object to database.',
  },
)

export type SourceDiscoverSchemaWriteRequestBody = Static<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const SourceIdRequestBodySchema = Type.Object(
  { sourceId: SourceIdSchema },
  { ref: 'SourceIdRequestBody' },
)

export type SourceIdRequestBody = Static<typeof SourceIdRequestBodySchema>

export const SourceOauthConsentRequestSchema = Type.Object(
  {
    oAuthInputConfiguration: Type.Optional(OAuthConfigurationSchema),
    redirectUrl: Type.String({
      description: 'The url to redirect to after getting the user consent',
    }),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: Type.Optional(SourceIdSchema),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'SourceOauthConsentRequest' },
)

export type SourceOauthConsentRequest = Static<typeof SourceOauthConsentRequestSchema>

export const SourceReadSchema = Type.Object(
  {
    connectionConfiguration: SourceConfigurationSchema,
    icon: Type.Optional(Type.String()),
    name: Type.String(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    sourceName: Type.String(),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'SourceRead' },
)

export type SourceRead = Static<typeof SourceReadSchema>

export const SourceReadListSchema = Type.Object(
  { sources: Type.Array(SourceReadSchema) },
  { ref: 'SourceReadList' },
)

export type SourceReadList = Static<typeof SourceReadListSchema>

export const SourceSnippetReadSchema = Type.Object(
  {
    icon: Type.Optional(Type.String()),
    name: Type.String(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    sourceName: Type.String(),
  },
  { ref: 'SourceSnippetRead' },
)

export type SourceSnippetRead = Static<typeof SourceSnippetReadSchema>

export const SourceUpdateSchema = Type.Object(
  {
    connectionConfiguration: SourceConfigurationSchema,
    name: Type.String(),
    sourceId: SourceIdSchema,
  },
  { ref: 'SourceUpdate' },
)

export type SourceUpdate = Static<typeof SourceUpdateSchema>

export const UploadReadSchema = Type.Object(
  {
    resourceId: Type.Optional(ResourceIdSchema),
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
  },
  { ref: 'UploadRead' },
)

export type UploadRead = Static<typeof UploadReadSchema>

export const WebBackendCheckUpdatesReadSchema = Type.Object(
  { destinationDefinitions: Type.Integer(), sourceDefinitions: Type.Integer() },
  {
    ref: 'WebBackendCheckUpdatesRead',
    description: 'Summary of source and destination definitions that could be updated',
  },
)

export type WebBackendCheckUpdatesRead = Static<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendConnectionCreateSchema = Type.Object(
  {
    destinationId: DestinationIdSchema,
    geography: Type.Optional(GeographySchema),
    name: Type.Optional(Type.String({ description: 'Optional name of the connection' })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    operations: Type.Optional(Type.Array(OperationCreateSchema)),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
  },
  { ref: 'WebBackendConnectionCreate' },
)

export type WebBackendConnectionCreate = Static<typeof WebBackendConnectionCreateSchema>

export const WebBackendConnectionListItemSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    destination: DestinationSnippetReadSchema,
    isSyncing: Type.Boolean(),
    latestSyncJobCreatedAt: Type.Optional(JobCreatedAtSchema),
    latestSyncJobStatus: Type.Optional(JobStatusSchema),
    name: Type.String(),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    schemaChange: SchemaChangeSchema,
    source: SourceSnippetReadSchema,
    status: ConnectionStatusSchema,
  },
  {
    ref: 'WebBackendConnectionListItem',
    description: 'Information about a connection that shows up in the connection list view.',
  },
)

export type WebBackendConnectionListItem = Static<typeof WebBackendConnectionListItemSchema>

export const WebBackendConnectionListRequestBodySchema = Type.Object(
  {
    destinationId: Type.Optional(Type.Array(DestinationIdSchema)),
    sourceId: Type.Optional(Type.Array(SourceIdSchema)),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'WebBackendConnectionListRequestBody' },
)

export type WebBackendConnectionListRequestBody = Static<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionReadSchema = Type.Object(
  {
    catalogDiff: Type.Optional(CatalogDiffSchema),
    catalogId: Type.Optional(Type.String({ format: 'uuid' })),
    connectionId: ConnectionIdSchema,
    destination: DestinationReadSchema,
    destinationId: DestinationIdSchema,
    geography: Type.Optional(GeographySchema),
    isSyncing: Type.Boolean(),
    latestSyncJobCreatedAt: Type.Optional(JobCreatedAtSchema),
    latestSyncJobStatus: Type.Optional(JobStatusSchema),
    name: Type.String(),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
    notifySchemaChanges: Type.Boolean(),
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    operations: Type.Optional(Type.Array(OperationReadSchema)),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    schemaChange: SchemaChangeSchema,
    source: SourceReadSchema,
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: AirbyteCatalogSchema,
  },
  { ref: 'WebBackendConnectionRead' },
)

export type WebBackendConnectionRead = Static<typeof WebBackendConnectionReadSchema>

export const WebBackendConnectionReadListSchema = Type.Object(
  { connections: Type.Array(WebBackendConnectionListItemSchema) },
  { ref: 'WebBackendConnectionReadList' },
)

export type WebBackendConnectionReadList = Static<typeof WebBackendConnectionReadListSchema>

export const WebBackendConnectionRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema, withRefreshedCatalog: Type.Optional(Type.Boolean()) },
  { ref: 'WebBackendConnectionRequestBody' },
)

export type WebBackendConnectionRequestBody = Static<typeof WebBackendConnectionRequestBodySchema>

export const WebBackendOperationCreateOrUpdateSchema = Type.Object(
  {
    name: Type.String(),
    operationId: Type.Optional(OperationIdSchema),
    operatorConfiguration: OperatorConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'WebBackendOperationCreateOrUpdate' },
)

export type WebBackendOperationCreateOrUpdate = Static<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    geography: Type.Optional(GeographySchema),
    name: Type.Optional(Type.String({ description: 'Name that will be set to the connection' })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    operations: Type.Optional(Type.Array(WebBackendOperationCreateOrUpdateSchema)),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    skipReset: Type.Optional(Type.Boolean()),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(ConnectionStatusSchema),
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
  },
  {
    ref: 'WebBackendConnectionUpdate',
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export type WebBackendConnectionUpdate = Static<typeof WebBackendConnectionUpdateSchema>

export const WebBackendGeographiesListResultSchema = Type.Object(
  { geographies: Type.Array(GeographySchema) },
  { ref: 'WebBackendGeographiesListResult' },
)

export type WebBackendGeographiesListResult = Static<typeof WebBackendGeographiesListResultSchema>

export const WebBackendWorkspaceStateSchema = Type.Object(
  { workspaceId: WorkspaceIdSchema },
  { ref: 'WebBackendWorkspaceState' },
)

export type WebBackendWorkspaceState = Static<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = Type.Object(
  { hasConnections: Type.Boolean(), hasDestinations: Type.Boolean(), hasSources: Type.Boolean() },
  { ref: 'WebBackendWorkspaceStateResult' },
)

export type WebBackendWorkspaceStateResult = Static<typeof WebBackendWorkspaceStateResultSchema>

export const WebhookConfigReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.Optional(Type.String({ description: 'human-readable name e.g. for display in UI' })),
  },
  {
    ref: 'WebhookConfigRead',
    description: 'the readable info for a webhook config; omits sensitive info e.g. auth token',
  },
)

export type WebhookConfigRead = Static<typeof WebhookConfigReadSchema>

export const WebhookConfigWriteSchema = Type.Object(
  {
    authToken: Type.Optional(
      Type.String({
        description: 'an auth token, to be passed as the value for an HTTP Authorization header.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'human readable name for this webhook e.g. for UI display.' }),
    ),
    validationUrl: Type.Optional(
      Type.String({
        description:
          'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
      }),
    ),
  },
  { ref: 'WebhookConfigWrite' },
)

export type WebhookConfigWrite = Static<typeof WebhookConfigWriteSchema>

export const WorkspaceCreateSchema = Type.Object(
  {
    anonymousDataCollection: Type.Optional(Type.Boolean()),
    defaultGeography: Type.Optional(GeographySchema),
    displaySetupWizard: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.String({ format: 'email' })),
    name: Type.String(),
    news: Type.Optional(Type.Boolean()),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
    securityUpdates: Type.Optional(Type.Boolean()),
    webhookConfigs: Type.Optional(Type.Array(WebhookConfigWriteSchema)),
  },
  { ref: 'WorkspaceCreate' },
)

export type WorkspaceCreate = Static<typeof WorkspaceCreateSchema>

export const WorkspaceGiveFeedbackSchema = Type.Object(
  { workspaceId: WorkspaceIdSchema },
  { ref: 'WorkspaceGiveFeedback' },
)

export type WorkspaceGiveFeedback = Static<typeof WorkspaceGiveFeedbackSchema>

export const WorkspaceIdRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema },
  { ref: 'WorkspaceIdRequestBody' },
)

export type WorkspaceIdRequestBody = Static<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceReadSchema = Type.Object(
  {
    anonymousDataCollection: Type.Optional(Type.Boolean()),
    customerId: CustomerIdSchema,
    defaultGeography: Type.Optional(GeographySchema),
    displaySetupWizard: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.String({ format: 'email' })),
    feedbackDone: Type.Optional(Type.Boolean()),
    firstCompletedSync: Type.Optional(Type.Boolean()),
    initialSetupComplete: Type.Boolean(),
    name: Type.String(),
    news: Type.Optional(Type.Boolean()),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
    securityUpdates: Type.Optional(Type.Boolean()),
    slug: Type.String(),
    webhookConfigs: Type.Optional(Type.Array(WebhookConfigReadSchema)),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'WorkspaceRead' },
)

export type WorkspaceRead = Static<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = Type.Object(
  { workspaces: Type.Array(WorkspaceReadSchema) },
  { ref: 'WorkspaceReadList' },
)

export type WorkspaceReadList = Static<typeof WorkspaceReadListSchema>

export const WorkspaceUpdateSchema = Type.Object(
  {
    anonymousDataCollection: Type.Optional(Type.Boolean()),
    defaultGeography: Type.Optional(GeographySchema),
    displaySetupWizard: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.String({ format: 'email' })),
    initialSetupComplete: Type.Optional(Type.Boolean()),
    news: Type.Optional(Type.Boolean()),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
    securityUpdates: Type.Optional(Type.Boolean()),
    webhookConfigs: Type.Optional(Type.Array(WebhookConfigWriteSchema)),
    workspaceId: WorkspaceIdSchema,
  },
  {
    ref: 'WorkspaceUpdate',
    description:
      'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  },
)

export type WorkspaceUpdate = Static<typeof WorkspaceUpdateSchema>

export const WorkspaceUpdateNameSchema = Type.Object(
  { name: Type.String(), workspaceId: WorkspaceIdSchema },
  { ref: 'WorkspaceUpdateName' },
)

export type WorkspaceUpdateName = Static<typeof WorkspaceUpdateNameSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ExceptionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(KnownExceptionInfoSchema)) },
  },
  description: 'Exception occurred; see message for details.',
}
export const InvalidInputResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionInfoSchema)) },
  },
  description: 'Input failed validation',
}
export const NotFoundResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotFoundKnownExceptionInfoSchema)) },
  },
  description: 'Object with given id was not found.',
}
