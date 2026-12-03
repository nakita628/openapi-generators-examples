import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ActorCatalogWithUpdatedAtSchema = z
  .object({
    catalog: z.object({}).exactOptional(),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'A source actor catalog with the timestamp it was mostly recently updated' })
  .meta({ ref: 'ActorCatalogWithUpdatedAt' })

export type ActorCatalogWithUpdatedAt = z.infer<typeof ActorCatalogWithUpdatedAtSchema>

export const ResourceRequirementsSchema = z
  .object({
    cpu_limit: z.string().exactOptional(),
    cpu_request: z.string().exactOptional(),
    memory_limit: z.string().exactOptional(),
    memory_request: z.string().exactOptional(),
  })
  .meta({
    description: 'optional resource requirements to run workers (blank for unbounded allocations)',
  })
  .meta({ ref: 'ResourceRequirements' })

export type ResourceRequirements = z.infer<typeof ResourceRequirementsSchema>

export const JobTypeSchema = z
  .enum([
    'get_spec',
    'check_connection',
    'discover_schema',
    'sync',
    'reset_connection',
    'connection_updater',
    'replicate',
  ])
  .meta({ description: 'enum that describes the different types of jobs that the platform runs.' })
  .meta({ ref: 'JobType' })

export type JobType = z.infer<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = z
  .strictObject({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema })
  .meta({
    description:
      'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
  })
  .meta({ ref: 'JobTypeResourceLimit' })

export type JobTypeResourceLimit = z.infer<typeof JobTypeResourceLimitSchema>

export const ActorDefinitionResourceRequirementsSchema = z
  .strictObject({
    default: ResourceRequirementsSchema.exactOptional(),
    jobSpecific: z.array(JobTypeResourceLimitSchema).exactOptional(),
  })
  .meta({
    description:
      'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  })
  .meta({ ref: 'ActorDefinitionResourceRequirements' })

export type ActorDefinitionResourceRequirements = z.infer<
  typeof ActorDefinitionResourceRequirementsSchema
>

export const OAuthConfigurationSchema = z
  .any()
  .meta({
    description:
      'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  })
  .meta({ ref: 'OAuthConfiguration' })

export type OAuthConfiguration = z.infer<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = z
  .object({
    completeOAuthOutputSpecification: OAuthConfigurationSchema.meta({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
    }).exactOptional(),
    completeOAuthServerInputSpecification: OAuthConfigurationSchema.meta({
      description:
        'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
    }).exactOptional(),
    completeOAuthServerOutputSpecification: OAuthConfigurationSchema.meta({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
    }).exactOptional(),
    oauthUserInputFromConnectorConfigSpecification: OAuthConfigurationSchema.meta({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
    }).exactOptional(),
  })
  .meta({ ref: 'OAuthConfigSpecification' })

export type OAuthConfigSpecification = z.infer<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = z
  .object({
    authFlowType: z.enum(['oauth2.0', 'oauth1.0']).exactOptional(),
    oauthConfigSpecification: OAuthConfigSpecificationSchema.exactOptional(),
    predicateKey: z
      .array(z.string())
      .meta({
        description:
          'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
      })
      .exactOptional(),
    predicateValue: z
      .string()
      .meta({
        description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdvancedAuth' })

export type AdvancedAuth = z.infer<typeof AdvancedAuthSchema>

export const AirbyteArchiveSchema = z
  .file()
  .meta({ description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database' })
  .meta({ ref: 'AirbyteArchive' })

export type AirbyteArchive = z.infer<typeof AirbyteArchiveSchema>

export const DestinationSyncModeSchema = z
  .enum(['append', 'overwrite', 'append_dedup'])
  .meta({ ref: 'DestinationSyncMode' })

export type DestinationSyncMode = z.infer<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = z
  .object({ fieldPath: z.array(z.string()).exactOptional() })
  .meta({
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  })
  .meta({ ref: 'SelectedFieldInfo' })

export type SelectedFieldInfo = z.infer<typeof SelectedFieldInfoSchema>

export const SyncModeSchema = z.enum(['full_refresh', 'incremental']).meta({ ref: 'SyncMode' })

export type SyncMode = z.infer<typeof SyncModeSchema>

export const AirbyteStreamConfigurationSchema = z
  .strictObject({
    aliasName: z
      .string()
      .meta({ description: 'Alias name to the stream to be used in the destination' })
      .exactOptional(),
    cursorField: z
      .array(z.string())
      .meta({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      })
      .exactOptional(),
    destinationSyncMode: DestinationSyncModeSchema,
    fieldSelectionEnabled: z
      .boolean()
      .meta({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      })
      .exactOptional(),
    primaryKey: z
      .array(z.array(z.string()))
      .meta({
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      })
      .exactOptional(),
    selected: z
      .boolean()
      .meta({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      })
      .exactOptional(),
    selectedFields: z
      .array(SelectedFieldInfoSchema)
      .meta({
        description:
          'Paths to the fields that will be included in the configured catalog. This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
      })
      .exactOptional(),
    suggested: z
      .boolean()
      .meta({ description: 'Does the connector suggest that this stream be enabled by default?' })
      .exactOptional(),
    syncMode: SyncModeSchema,
  })
  .meta({ description: 'the mutable part of the stream to configure the destination' })
  .meta({ ref: 'AirbyteStreamConfiguration' })

export type AirbyteStreamConfiguration = z.infer<typeof AirbyteStreamConfigurationSchema>

export const StreamJsonSchemaSchema = z
  .object({})
  .meta({ description: 'Stream schema using Json Schema specs.' })
  .meta({ ref: 'StreamJsonSchema' })

export type StreamJsonSchema = z.infer<typeof StreamJsonSchemaSchema>

export const AirbyteStreamSchema = z
  .strictObject({
    defaultCursorField: z
      .array(z.string())
      .meta({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      })
      .exactOptional(),
    jsonSchema: StreamJsonSchemaSchema.exactOptional(),
    name: z.string().meta({ description: "Stream's name." }),
    namespace: z
      .string()
      .meta({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      })
      .exactOptional(),
    sourceDefinedCursor: z
      .boolean()
      .meta({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      })
      .exactOptional(),
    sourceDefinedPrimaryKey: z
      .array(z.array(z.string()))
      .meta({
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      })
      .exactOptional(),
    supportedSyncModes: z.array(SyncModeSchema).exactOptional(),
  })
  .refine((val) => ['json_schema'].every((key) => key in val))
  .meta({ description: 'the immutable schema defined by the source' })
  .meta({ ref: 'AirbyteStream' })

export type AirbyteStream = z.infer<typeof AirbyteStreamSchema>

export const AirbyteStreamAndConfigurationSchema = z
  .strictObject({
    config: AirbyteStreamConfigurationSchema.exactOptional(),
    stream: AirbyteStreamSchema.exactOptional(),
  })
  .meta({
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  })
  .meta({ ref: 'AirbyteStreamAndConfiguration' })

export type AirbyteStreamAndConfiguration = z.infer<typeof AirbyteStreamAndConfigurationSchema>

export const AirbyteCatalogSchema = z
  .object({ streams: z.array(AirbyteStreamAndConfigurationSchema) })
  .meta({ description: 'describes the available schema (catalog).' })
  .meta({ ref: 'AirbyteCatalog' })

export type AirbyteCatalog = z.infer<typeof AirbyteCatalogSchema>

export const AttemptFailureOriginSchema = z
  .enum([
    'source',
    'destination',
    'replication',
    'persistence',
    'normalization',
    'dbt',
    'airbyte_platform',
    'unknown',
  ])
  .meta({
    description:
      'Indicates where the error originated. If not set, the origin of error is not well known.',
  })
  .meta({ ref: 'AttemptFailureOrigin' })

export type AttemptFailureOrigin = z.infer<typeof AttemptFailureOriginSchema>

export const AttemptFailureTypeSchema = z
  .enum(['config_error', 'system_error', 'manual_cancellation', 'refresh_schema'])
  .meta({
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  })
  .meta({ ref: 'AttemptFailureType' })

export type AttemptFailureType = z.infer<typeof AttemptFailureTypeSchema>

export const AttemptFailureReasonSchema = z
  .object({
    externalMessage: z.string().exactOptional(),
    failureOrigin: AttemptFailureOriginSchema.exactOptional(),
    failureType: AttemptFailureTypeSchema.exactOptional(),
    internalMessage: z.string().exactOptional(),
    retryable: z
      .boolean()
      .meta({
        description:
          'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
      })
      .exactOptional(),
    stacktrace: z.string().exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'AttemptFailureReason' })

export type AttemptFailureReason = z.infer<typeof AttemptFailureReasonSchema>

export const AttemptFailureSummarySchema = z
  .object({
    failures: z.array(AttemptFailureReasonSchema),
    partialSuccess: z
      .boolean()
      .meta({
        description:
          'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttemptFailureSummary' })

export type AttemptFailureSummary = z.infer<typeof AttemptFailureSummarySchema>

export const AttemptStatusSchema = z
  .enum(['running', 'failed', 'succeeded'])
  .meta({ ref: 'AttemptStatus' })

export type AttemptStatus = z.infer<typeof AttemptStatusSchema>

export const AttemptStatsSchema = z
  .object({
    bytesEmitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    estimatedBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    estimatedRecords: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    recordsCommitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    recordsEmitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    stateMessagesEmitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AttemptStats' })

export type AttemptStats = z.infer<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = z
  .object({
    stats: AttemptStatsSchema,
    streamName: z.string(),
    streamNamespace: z.string().exactOptional(),
  })
  .meta({ ref: 'AttemptStreamStats' })

export type AttemptStreamStats = z.infer<typeof AttemptStreamStatsSchema>

export const AttemptReadSchema = z
  .object({
    bytesSynced: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    endedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    failureSummary: AttemptFailureSummarySchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    recordsSynced: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    status: AttemptStatusSchema,
    streamStats: z.array(AttemptStreamStatsSchema).exactOptional(),
    totalStats: AttemptStatsSchema.exactOptional(),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'AttemptRead' })

export type AttemptRead = z.infer<typeof AttemptReadSchema>

export const LogReadSchema = z.object({ logLines: z.array(z.string()) }).meta({ ref: 'LogRead' })

export type LogRead = z.infer<typeof LogReadSchema>

export const AttemptInfoReadSchema = z
  .object({ attempt: AttemptReadSchema, logs: LogReadSchema })
  .meta({ ref: 'AttemptInfoRead' })

export type AttemptInfoRead = z.infer<typeof AttemptInfoReadSchema>

export const AttemptNumberSchema = z.int32().meta({ ref: 'AttemptNumber' })

export type AttemptNumber = z.infer<typeof AttemptNumberSchema>

export const AttemptNormalizationStatusReadSchema = z
  .object({
    attemptNumber: AttemptNumberSchema.exactOptional(),
    hasNormalizationFailed: z.boolean().exactOptional(),
    hasRecordsCommitted: z.boolean().exactOptional(),
    recordsCommitted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'AttemptNormalizationStatusRead' })

export type AttemptNormalizationStatusRead = z.infer<typeof AttemptNormalizationStatusReadSchema>

export const AttemptNormalizationStatusReadListSchema = z
  .object({
    attemptNormalizationStatuses: z.array(AttemptNormalizationStatusReadSchema).exactOptional(),
  })
  .meta({ ref: 'AttemptNormalizationStatusReadList' })

export type AttemptNormalizationStatusReadList = z.infer<
  typeof AttemptNormalizationStatusReadListSchema
>

export const DestinationConfigurationSchema = z
  .any()
  .meta({
    description:
      'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
    examples: [{ user: 'charles' }],
  })
  .meta({ ref: 'DestinationConfiguration' })

export type DestinationConfiguration = z.infer<typeof DestinationConfigurationSchema>

export const SourceConfigurationSchema = z
  .any()
  .meta({
    description:
      'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
    examples: [{ user: 'charles' }],
  })
  .meta({ ref: 'SourceConfiguration' })

export type SourceConfiguration = z.infer<typeof SourceConfigurationSchema>

export const ConnectionIdSchema = z.uuid().meta({ ref: 'ConnectionId' })

export type ConnectionId = z.infer<typeof ConnectionIdSchema>

export const StateBlobSchema = z.object({}).meta({ ref: 'StateBlob' })

export type StateBlob = z.infer<typeof StateBlobSchema>

export const StreamDescriptorSchema = z
  .object({ name: z.string(), namespace: z.string().exactOptional() })
  .meta({ ref: 'StreamDescriptor' })

export type StreamDescriptor = z.infer<typeof StreamDescriptorSchema>

export const StreamStateSchema = z
  .object({
    streamDescriptor: StreamDescriptorSchema,
    streamState: StateBlobSchema.exactOptional(),
  })
  .meta({ ref: 'StreamState' })

export type StreamState = z.infer<typeof StreamStateSchema>

export const GlobalStateSchema = z
  .object({
    shared_state: StateBlobSchema.exactOptional(),
    streamStates: z.array(StreamStateSchema),
  })
  .meta({ ref: 'GlobalState' })

export type GlobalState = z.infer<typeof GlobalStateSchema>

export const ConnectionStateTypeSchema = z
  .enum(['global', 'stream', 'legacy', 'not_set'])
  .meta({ ref: 'ConnectionStateType' })

export type ConnectionStateType = z.infer<typeof ConnectionStateTypeSchema>

export const ConnectionStateSchema = z
  .object({
    connectionId: ConnectionIdSchema,
    globalState: GlobalStateSchema.exactOptional(),
    state: StateBlobSchema.exactOptional(),
    stateType: ConnectionStateTypeSchema,
    streamState: z.array(StreamStateSchema).exactOptional(),
  })
  .meta({
    description:
      'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  })
  .meta({ ref: 'ConnectionState' })

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const AttemptSyncConfigSchema = z
  .object({
    destinationConfiguration: DestinationConfigurationSchema,
    sourceConfiguration: SourceConfigurationSchema,
    state: ConnectionStateSchema.exactOptional(),
  })
  .meta({ ref: 'AttemptSyncConfig' })

export type AttemptSyncConfig = z.infer<typeof AttemptSyncConfigSchema>

export const OAuth2SpecificationSchema = z
  .object({
    oauthFlowInitParameters: z
      .array(
        z
          .array(z.string())
          .meta({
            description:
              'A list of strings denoting a pointer into the rootObject for where to find this property',
          }),
      )
      .meta({
        description:
          "Pointers to the fields in the rootObject needed to obtain the initial refresh/access tokens for the OAuth flow. Each inner array represents the path in the rootObject of the referenced field. For example. Assume the rootObject contains params 'app_secret', 'app_id' which are needed to get the initial refresh token. If they are not nested in the rootObject, then the array would look like this [['app_secret'], ['app_id']] If they are nested inside an object called 'auth_params' then this array would be [['auth_params', 'app_secret'], ['auth_params', 'app_id']]",
      }),
    oauthFlowOutputParameters: z
      .array(
        z
          .array(z.string())
          .meta({
            description:
              'A list of strings denoting a pointer into the rootObject for where to find this property',
          }),
      )
      .meta({
        description:
          'Pointers to the fields in the rootObject which can be populated from successfully completing the oauth flow using the init parameters. This is typically a refresh/access token. Each inner array represents the path in the rootObject of the referenced field.',
      }),
    rootObject: z
      .array(z.any())
      .meta({
        description:
          "A list of strings representing a pointer to the root object which contains any oauth parameters in the ConnectorSpecification.\nExamples:\nif oauth parameters were contained inside the top level, rootObject=[] If they were nested inside another object {'credentials': {'app_id' etc...}, rootObject=['credentials'] If they were inside a oneOf {'switch': {oneOf: [{client_id...}, {non_oauth_param]}},  rootObject=['switch', 0] ",
        examples: [['path', 1]],
      }),
  })
  .meta({
    description: "An object containing any metadata needed to describe this connector's Oauth flow",
  })
  .meta({ ref: 'OAuth2Specification' })

export type OAuth2Specification = z.infer<typeof OAuth2SpecificationSchema>

export const AuthSpecificationSchema = z
  .object({
    auth_type: z.literal('oauth2.0').exactOptional(),
    oauth2Specification: OAuth2SpecificationSchema.exactOptional(),
  })
  .meta({ ref: 'AuthSpecification' })

export type AuthSpecification = z.infer<typeof AuthSpecificationSchema>

export const FieldSchemaSchema = z
  .object({})
  .meta({ description: 'JSONSchema representation of the field' })
  .meta({ ref: 'FieldSchema' })

export type FieldSchema = z.infer<typeof FieldSchemaSchema>

export const FieldAddSchema = z
  .object({ schema: FieldSchemaSchema.exactOptional() })
  .meta({ ref: 'FieldAdd' })

export type FieldAdd = z.infer<typeof FieldAddSchema>

export const FieldNameSchema = z
  .array(z.string())
  .meta({ description: 'A field name is a list of strings that form the path to the field.' })
  .meta({ ref: 'FieldName' })

export type FieldName = z.infer<typeof FieldNameSchema>

export const FieldRemoveSchema = z
  .object({ schema: FieldSchemaSchema.exactOptional() })
  .meta({ ref: 'FieldRemove' })

export type FieldRemove = z.infer<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = z
  .object({ newSchema: FieldSchemaSchema, oldSchema: FieldSchemaSchema })
  .meta({ ref: 'FieldSchemaUpdate' })

export type FieldSchemaUpdate = z.infer<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = z
  .object({
    addField: FieldAddSchema.exactOptional(),
    breaking: z.boolean(),
    fieldName: FieldNameSchema,
    removeField: FieldRemoveSchema.exactOptional(),
    transformType: z.enum(['add_field', 'remove_field', 'update_field_schema']),
    updateFieldSchema: FieldSchemaUpdateSchema.exactOptional(),
  })
  .meta({ description: 'Describes the difference between two Streams.' })
  .meta({ ref: 'FieldTransform' })

export type FieldTransform = z.infer<typeof FieldTransformSchema>

export const StreamTransformSchema = z
  .object({
    streamDescriptor: StreamDescriptorSchema,
    transformType: z.enum(['add_stream', 'remove_stream', 'update_stream']),
    updateStream: z
      .array(FieldTransformSchema)
      .meta({ description: 'list of field transformations. order does not matter.' })
      .exactOptional(),
  })
  .meta({ ref: 'StreamTransform' })

export type StreamTransform = z.infer<typeof StreamTransformSchema>

export const CatalogDiffSchema = z
  .object({
    transforms: z
      .array(StreamTransformSchema)
      .meta({ description: 'list of stream transformations. order does not matter.' }),
  })
  .meta({ description: 'Describes the difference between two Airbyte catalogs.' })
  .meta({ ref: 'CatalogDiff' })

export type CatalogDiff = z.infer<typeof CatalogDiffSchema>

export const JobConfigTypeSchema = z
  .enum([
    'check_connection_source',
    'check_connection_destination',
    'discover_schema',
    'get_spec',
    'sync',
    'reset_connection',
  ])
  .meta({ ref: 'JobConfigType' })

export type JobConfigType = z.infer<typeof JobConfigTypeSchema>

export const SynchronousJobReadSchema = z
  .object({
    configId: z
      .string()
      .meta({ description: 'only present if a config id was provided.' })
      .exactOptional(),
    configType: JobConfigTypeSchema,
    connectorConfigurationUpdated: z.boolean().default(false).exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    endedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    id: z.uuid(),
    logs: LogReadSchema.exactOptional(),
    succeeded: z.boolean(),
  })
  .meta({ ref: 'SynchronousJobRead' })

export type SynchronousJobRead = z.infer<typeof SynchronousJobReadSchema>

export const CheckConnectionReadSchema = z
  .object({
    jobInfo: SynchronousJobReadSchema,
    message: z.string().exactOptional(),
    status: z.enum(['succeeded', 'failed']),
  })
  .meta({ ref: 'CheckConnectionRead' })

export type CheckConnectionRead = z.infer<typeof CheckConnectionReadSchema>

export const CheckOperationReadSchema = z
  .object({ message: z.string().exactOptional(), status: z.enum(['succeeded', 'failed']) })
  .meta({ ref: 'CheckOperationRead' })

export type CheckOperationRead = z.infer<typeof CheckOperationReadSchema>

export const DestinationDefinitionIdSchema = z.uuid().meta({ ref: 'DestinationDefinitionId' })

export type DestinationDefinitionId = z.infer<typeof DestinationDefinitionIdSchema>

export const DestinationIdSchema = z.uuid().meta({ ref: 'DestinationId' })

export type DestinationId = z.infer<typeof DestinationIdSchema>

export const WorkspaceIdSchema = z.uuid().meta({ ref: 'WorkspaceId' })

export type WorkspaceId = z.infer<typeof WorkspaceIdSchema>

export const CompleteDestinationOAuthRequestSchema = z
  .object({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema.exactOptional(),
    oAuthInputConfiguration: OAuthConfigurationSchema.exactOptional(),
    queryParams: z
      .any()
      .meta({
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description:
          'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      })
      .exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'CompleteDestinationOAuthRequest' })

export type CompleteDestinationOAuthRequest = z.infer<typeof CompleteDestinationOAuthRequestSchema>

export const CompleteOAuthResponseSchema = z.any().meta({ ref: 'CompleteOAuthResponse' })

export type CompleteOAuthResponse = z.infer<typeof CompleteOAuthResponseSchema>

export const SourceDefinitionIdSchema = z.uuid().meta({ ref: 'SourceDefinitionId' })

export type SourceDefinitionId = z.infer<typeof SourceDefinitionIdSchema>

export const SourceIdSchema = z.uuid().meta({ ref: 'SourceId' })

export type SourceId = z.infer<typeof SourceIdSchema>

export const CompleteSourceOauthRequestSchema = z
  .object({
    oAuthInputConfiguration: OAuthConfigurationSchema.exactOptional(),
    queryParams: z
      .any()
      .meta({
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description:
          'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      })
      .exactOptional(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema.exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'CompleteSourceOauthRequest' })

export type CompleteSourceOauthRequest = z.infer<typeof CompleteSourceOauthRequestSchema>

export const GeographySchema = z.enum(['auto', 'us', 'eu']).meta({ ref: 'Geography' })

export type Geography = z.infer<typeof GeographySchema>

export const NamespaceDefinitionTypeSchema = z
  .enum(['source', 'destination', 'customformat'])
  .meta({ description: 'Method used for computing final namespace in destination' })
  .meta({ ref: 'NamespaceDefinitionType' })

export type NamespaceDefinitionType = z.infer<typeof NamespaceDefinitionTypeSchema>

export const NonBreakingChangesPreferenceSchema = z
  .enum(['ignore', 'disable'])
  .meta({ ref: 'NonBreakingChangesPreference' })

export type NonBreakingChangesPreference = z.infer<typeof NonBreakingChangesPreferenceSchema>

export const OperationIdSchema = z.uuid().meta({ ref: 'OperationId' })

export type OperationId = z.infer<typeof OperationIdSchema>

export const ConnectionScheduleSchema = z
  .object({
    timeUnit: z.enum(['minutes', 'hours', 'days', 'weeks', 'months']),
    units: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ description: 'if null, then no schedule is set.' })
  .meta({ ref: 'ConnectionSchedule' })

export type ConnectionSchedule = z.infer<typeof ConnectionScheduleSchema>

export const ConnectionScheduleDataSchema = z
  .object({
    basicSchedule: z
      .object({
        timeUnit: z.enum(['minutes', 'hours', 'days', 'weeks', 'months']),
        units: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      })
      .exactOptional(),
    cron: z.object({ cronExpression: z.string(), cronTimeZone: z.string() }).exactOptional(),
  })
  .meta({ description: 'schedule for when the the connection should run, per the schedule type' })
  .meta({ ref: 'ConnectionScheduleData' })

export type ConnectionScheduleData = z.infer<typeof ConnectionScheduleDataSchema>

export const ConnectionScheduleTypeSchema = z
  .enum(['manual', 'basic', 'cron'])
  .meta({ description: 'determine how the schedule data should be interpreted' })
  .meta({ ref: 'ConnectionScheduleType' })

export type ConnectionScheduleType = z.infer<typeof ConnectionScheduleTypeSchema>

export const ConnectionStatusSchema = z
  .enum(['active', 'inactive', 'deprecated'])
  .meta({
    description:
      'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
  })
  .meta({ ref: 'ConnectionStatus' })

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const ConnectionCreateSchema = z
  .object({
    destinationId: DestinationIdSchema,
    geography: GeographySchema.exactOptional(),
    name: z.string().meta({ description: 'Optional name of the connection' }).exactOptional(),
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
    notifySchemaChanges: z.boolean().exactOptional(),
    operationIds: z.array(OperationIdSchema).exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    sourceCatalogId: z.uuid().exactOptional(),
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: AirbyteCatalogSchema.exactOptional(),
  })
  .meta({ ref: 'ConnectionCreate' })

export type ConnectionCreate = z.infer<typeof ConnectionCreateSchema>

export const ConnectionIdRequestBodySchema = z
  .object({ connectionId: ConnectionIdSchema })
  .meta({ ref: 'ConnectionIdRequestBody' })

export type ConnectionIdRequestBody = z.infer<typeof ConnectionIdRequestBodySchema>

export const ConnectionReadSchema = z
  .object({
    breakingChange: z.boolean(),
    connectionId: ConnectionIdSchema,
    destinationId: DestinationIdSchema,
    geography: GeographySchema.exactOptional(),
    name: z.string(),
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
    notifySchemaChanges: z.boolean().exactOptional(),
    operationIds: z.array(OperationIdSchema).exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    sourceCatalogId: z.uuid().exactOptional(),
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: AirbyteCatalogSchema,
  })
  .meta({ ref: 'ConnectionRead' })

export type ConnectionRead = z.infer<typeof ConnectionReadSchema>

export const ConnectionReadListSchema = z
  .object({ connections: z.array(ConnectionReadSchema) })
  .meta({ ref: 'ConnectionReadList' })

export type ConnectionReadList = z.infer<typeof ConnectionReadListSchema>

export const DestinationSearchSchema = z
  .object({
    connectionConfiguration: DestinationConfigurationSchema.exactOptional(),
    destinationDefinitionId: DestinationDefinitionIdSchema.exactOptional(),
    destinationId: DestinationIdSchema.exactOptional(),
    destinationName: z.string().exactOptional(),
    name: z.string().exactOptional(),
    workspaceId: WorkspaceIdSchema.exactOptional(),
  })
  .meta({ ref: 'DestinationSearch' })

export type DestinationSearch = z.infer<typeof DestinationSearchSchema>

export const SourceSearchSchema = z
  .object({
    connectionConfiguration: SourceConfigurationSchema.exactOptional(),
    name: z.string().exactOptional(),
    sourceDefinitionId: SourceDefinitionIdSchema.exactOptional(),
    sourceId: SourceIdSchema.exactOptional(),
    sourceName: z.string().exactOptional(),
    workspaceId: WorkspaceIdSchema.exactOptional(),
  })
  .meta({ ref: 'SourceSearch' })

export type SourceSearch = z.infer<typeof SourceSearchSchema>

export const ConnectionSearchSchema = z
  .object({
    connectionId: ConnectionIdSchema.exactOptional(),
    destination: DestinationSearchSchema.exactOptional(),
    destinationId: DestinationIdSchema.exactOptional(),
    name: z.string().exactOptional(),
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    source: SourceSearchSchema.exactOptional(),
    sourceId: SourceIdSchema.exactOptional(),
    status: ConnectionStatusSchema.exactOptional(),
  })
  .meta({ ref: 'ConnectionSearch' })

export type ConnectionSearch = z.infer<typeof ConnectionSearchSchema>

export const ConnectionStateCreateOrUpdateSchema = z
  .object({ connectionId: ConnectionIdSchema, connectionState: ConnectionStateSchema })
  .meta({ ref: 'ConnectionStateCreateOrUpdate' })

export type ConnectionStateCreateOrUpdate = z.infer<typeof ConnectionStateCreateOrUpdateSchema>

export const ConnectionUpdateSchema = z
  .object({
    breakingChange: z.boolean().exactOptional(),
    connectionId: ConnectionIdSchema,
    geography: GeographySchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name that will be set to this connection' })
      .exactOptional(),
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
    notifySchemaChanges: z.boolean().exactOptional(),
    operationIds: z.array(OperationIdSchema).exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    sourceCatalogId: z.uuid().exactOptional(),
    status: ConnectionStatusSchema.exactOptional(),
    syncCatalog: AirbyteCatalogSchema.exactOptional(),
  })
  .meta({
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  })
  .meta({ ref: 'ConnectionUpdate' })

export type ConnectionUpdate = z.infer<typeof ConnectionUpdateSchema>

export const DestinationDefinitionCreateSchema = z
  .object({
    dockerImageTag: z.string(),
    dockerRepository: z.string(),
    documentationUrl: z.url(),
    icon: z.string().exactOptional(),
    name: z.string(),
    resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
  })
  .meta({ ref: 'DestinationDefinitionCreate' })

export type DestinationDefinitionCreate = z.infer<typeof DestinationDefinitionCreateSchema>

export const CustomDestinationDefinitionCreateSchema = z
  .object({
    destinationDefinition: DestinationDefinitionCreateSchema,
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'CustomDestinationDefinitionCreate' })

export type CustomDestinationDefinitionCreate = z.infer<
  typeof CustomDestinationDefinitionCreateSchema
>

export const SourceDefinitionCreateSchema = z
  .object({
    dockerImageTag: z.string(),
    dockerRepository: z.string(),
    documentationUrl: z.url(),
    icon: z.string().exactOptional(),
    name: z.string(),
    resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
  })
  .meta({ ref: 'SourceDefinitionCreate' })

export type SourceDefinitionCreate = z.infer<typeof SourceDefinitionCreateSchema>

export const CustomSourceDefinitionCreateSchema = z
  .object({ sourceDefinition: SourceDefinitionCreateSchema, workspaceId: WorkspaceIdSchema })
  .meta({ ref: 'CustomSourceDefinitionCreate' })

export type CustomSourceDefinitionCreate = z.infer<typeof CustomSourceDefinitionCreateSchema>

export const CustomerIdSchema = z.uuid().meta({ ref: 'CustomerId' })

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const CustomerioNotificationConfigurationSchema = z
  .object({})
  .meta({ ref: 'CustomerioNotificationConfiguration' })

export type CustomerioNotificationConfiguration = z.infer<
  typeof CustomerioNotificationConfigurationSchema
>

export const DataTypeSchema = z
  .enum(['string', 'number', 'boolean', 'object', 'array'])
  .meta({ ref: 'DataType' })

export type DataType = z.infer<typeof DataTypeSchema>

export const DbMigrationStateSchema = z
  .enum([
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
  ])
  .meta({ ref: 'DbMigrationState' })

export type DbMigrationState = z.infer<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = z
  .object({
    migratedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    migratedBy: z.string().exactOptional(),
    migrationDescription: z.string(),
    migrationScript: z.string().exactOptional(),
    migrationState: DbMigrationStateSchema.exactOptional(),
    migrationType: z.string(),
    migrationVersion: z.string(),
  })
  .meta({ ref: 'DbMigrationRead' })

export type DbMigrationRead = z.infer<typeof DbMigrationReadSchema>

export const DbMigrationExecutionReadSchema = z
  .object({
    executedMigrations: z.array(DbMigrationReadSchema).exactOptional(),
    initialVersion: z.string().exactOptional(),
    targetVersion: z.string().exactOptional(),
  })
  .meta({ ref: 'DbMigrationExecutionRead' })

export type DbMigrationExecutionRead = z.infer<typeof DbMigrationExecutionReadSchema>

export const DbMigrationReadListSchema = z
  .object({ migrations: z.array(DbMigrationReadSchema).exactOptional() })
  .meta({ ref: 'DbMigrationReadList' })

export type DbMigrationReadList = z.infer<typeof DbMigrationReadListSchema>

export const DbMigrationRequestBodySchema = z
  .object({ database: z.string() })
  .meta({ ref: 'DbMigrationRequestBody' })

export type DbMigrationRequestBody = z.infer<typeof DbMigrationRequestBodySchema>

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecification = z.infer<typeof DestinationAuthSpecificationSchema>

export const DestinationCloneConfigurationSchema = z
  .object({
    connectionConfiguration: DestinationConfigurationSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'DestinationCloneConfiguration' })

export type DestinationCloneConfiguration = z.infer<typeof DestinationCloneConfigurationSchema>

export const DestinationCloneRequestBodySchema = z
  .object({
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: DestinationCloneConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  })
  .meta({ ref: 'DestinationCloneRequestBody' })

export type DestinationCloneRequestBody = z.infer<typeof DestinationCloneRequestBodySchema>

export const DestinationCoreConfigSchema = z
  .object({
    connectionConfiguration: DestinationConfigurationSchema,
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema.exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'DestinationCoreConfig' })

export type DestinationCoreConfig = z.infer<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = z
  .object({
    connectionConfiguration: DestinationConfigurationSchema,
    destinationDefinitionId: DestinationDefinitionIdSchema,
    name: z.string(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'DestinationCreate' })

export type DestinationCreate = z.infer<typeof DestinationCreateSchema>

export const DestinationDefinitionIdRequestBodySchema = z
  .object({ destinationDefinitionId: DestinationDefinitionIdSchema })
  .meta({ ref: 'DestinationDefinitionIdRequestBody' })

export type DestinationDefinitionIdRequestBody = z.infer<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = z
  .object({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'DestinationDefinitionIdWithWorkspaceId' })

export type DestinationDefinitionIdWithWorkspaceId = z.infer<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const NormalizationDestinationDefinitionConfigSchema = z
  .strictObject({
    normalizationIntegrationType: z
      .string()
      .meta({
        description: 'a field indicating the type of integration dialect to use for normalization.',
      })
      .exactOptional(),
    normalizationRepository: z
      .string()
      .meta({
        description:
          'a field indicating the name of the repository to be used for normalization. If the value of the flag is NULL - normalization is not used.',
      })
      .exactOptional(),
    normalizationTag: z
      .string()
      .meta({
        description:
          'a field indicating the tag of the docker repository to be used for normalization.',
      })
      .exactOptional(),
    supported: z
      .boolean()
      .default(false)
      .meta({ description: 'whether the destination definition supports normalization.' }),
  })
  .meta({ description: 'describes a normalization config for destination definition' })
  .meta({ ref: 'NormalizationDestinationDefinitionConfig' })

export type NormalizationDestinationDefinitionConfig = z.infer<
  typeof NormalizationDestinationDefinitionConfigSchema
>

export const ReleaseStageSchema = z
  .enum(['alpha', 'beta', 'generally_available', 'custom'])
  .meta({ ref: 'ReleaseStage' })

export type ReleaseStage = z.infer<typeof ReleaseStageSchema>

export const DestinationDefinitionReadSchema = z
  .object({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    dockerImageTag: z.string(),
    dockerRepository: z.string(),
    documentationUrl: z.url(),
    icon: z.string().exactOptional(),
    name: z.string(),
    normalizationConfig: NormalizationDestinationDefinitionConfigSchema,
    protocolVersion: z
      .string()
      .meta({ description: 'The Airbyte Protocol version supported by the connector' })
      .exactOptional(),
    releaseDate: z.iso
      .date()
      .meta({
        description: 'The date when this connector was first released, in yyyy-mm-dd format.',
      })
      .exactOptional(),
    releaseStage: ReleaseStageSchema.exactOptional(),
    resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
    supportsDbt: z
      .boolean()
      .meta({
        description:
          'an optional flag indicating whether DBT is used in the normalization. If the flag value is NULL - DBT is not used.',
      }),
  })
  .meta({ ref: 'DestinationDefinitionRead' })

export type DestinationDefinitionRead = z.infer<typeof DestinationDefinitionReadSchema>

export const DestinationDefinitionReadListSchema = z
  .object({ destinationDefinitions: z.array(DestinationDefinitionReadSchema) })
  .meta({ ref: 'DestinationDefinitionReadList' })

export type DestinationDefinitionReadList = z.infer<typeof DestinationDefinitionReadListSchema>

export const DestinationDefinitionSpecificationSchema = z
  .any()
  .meta({
    description:
      'The specification for what values are required to configure the destinationDefinition.',
    examples: [{ user: { type: 'string' } }],
  })
  .meta({ ref: 'DestinationDefinitionSpecification' })

export type DestinationDefinitionSpecification = z.infer<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionSpecificationReadSchema = z
  .object({
    advancedAuth: AdvancedAuthSchema.exactOptional(),
    authSpecification: AuthSpecificationSchema.exactOptional(),
    connectionSpecification: DestinationDefinitionSpecificationSchema.exactOptional(),
    destinationDefinitionId: DestinationDefinitionIdSchema,
    documentationUrl: z.string().exactOptional(),
    jobInfo: SynchronousJobReadSchema,
    supportedDestinationSyncModes: z.array(DestinationSyncModeSchema).exactOptional(),
  })
  .meta({ ref: 'DestinationDefinitionSpecificationRead' })

export type DestinationDefinitionSpecificationRead = z.infer<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationDefinitionUpdateSchema = z
  .looseObject({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    dockerImageTag: z.string().exactOptional(),
    resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
  })
  .refine((val) => ['dockerImageag'].every((key) => key in val))
  .meta({ ref: 'DestinationDefinitionUpdate' })

export type DestinationDefinitionUpdate = z.infer<typeof DestinationDefinitionUpdateSchema>

export const DestinationIdRequestBodySchema = z
  .object({ destinationId: DestinationIdSchema })
  .meta({ ref: 'DestinationIdRequestBody' })

export type DestinationIdRequestBody = z.infer<typeof DestinationIdRequestBodySchema>

export const DestinationOauthConsentRequestSchema = z
  .object({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema.exactOptional(),
    oAuthInputConfiguration: OAuthConfigurationSchema.exactOptional(),
    redirectUrl: z
      .string()
      .meta({ description: 'The url to redirect to after getting the user consent' }),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'DestinationOauthConsentRequest' })

export type DestinationOauthConsentRequest = z.infer<typeof DestinationOauthConsentRequestSchema>

export const DestinationReadSchema = z
  .object({
    connectionConfiguration: DestinationConfigurationSchema,
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    destinationName: z.string(),
    icon: z.string().exactOptional(),
    name: z.string(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'DestinationRead' })

export type DestinationRead = z.infer<typeof DestinationReadSchema>

export const DestinationReadListSchema = z
  .object({ destinations: z.array(DestinationReadSchema) })
  .meta({ ref: 'DestinationReadList' })

export type DestinationReadList = z.infer<typeof DestinationReadListSchema>

export const DestinationSnippetReadSchema = z
  .object({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    destinationName: z.string(),
    icon: z.string().exactOptional(),
    name: z.string(),
  })
  .meta({ ref: 'DestinationSnippetRead' })

export type DestinationSnippetRead = z.infer<typeof DestinationSnippetReadSchema>

export const DestinationUpdateSchema = z
  .object({
    connectionConfiguration: DestinationConfigurationSchema,
    destinationId: DestinationIdSchema,
    name: z.string(),
  })
  .meta({ ref: 'DestinationUpdate' })

export type DestinationUpdate = z.infer<typeof DestinationUpdateSchema>

export const DiscoverCatalogResultSchema = z
  .object({ catalogId: z.uuid() })
  .meta({ ref: 'DiscoverCatalogResult' })

export type DiscoverCatalogResult = z.infer<typeof DiscoverCatalogResultSchema>

export const HealthCheckReadSchema = z
  .object({ available: z.boolean() })
  .meta({ ref: 'HealthCheckRead' })

export type HealthCheckRead = z.infer<typeof HealthCheckReadSchema>

export const ImportReadSchema = z
  .object({ reason: z.string().exactOptional(), status: z.enum(['succeeded', 'failed']) })
  .meta({ ref: 'ImportRead' })

export type ImportRead = z.infer<typeof ImportReadSchema>

export const ResourceIdSchema = z.uuid().meta({ ref: 'ResourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ImportRequestBodySchema = z
  .object({ resourceId: ResourceIdSchema, workspaceId: WorkspaceIdSchema })
  .meta({ ref: 'ImportRequestBody' })

export type ImportRequestBody = z.infer<typeof ImportRequestBodySchema>

export const InternalOperationResultSchema = z
  .object({ succeeded: z.boolean() })
  .meta({ ref: 'InternalOperationResult' })

export type InternalOperationResult = z.infer<typeof InternalOperationResultSchema>

export const InvalidInputPropertySchema = z
  .object({
    invalidValue: z.string().exactOptional(),
    message: z.string().exactOptional(),
    propertyPath: z.string(),
  })
  .meta({ ref: 'InvalidInputProperty' })

export type InvalidInputProperty = z.infer<typeof InvalidInputPropertySchema>

export const InvalidInputExceptionInfoSchema = z
  .object({
    exceptionClassName: z.string().exactOptional(),
    exceptionStack: z.array(z.string()).exactOptional(),
    message: z.string(),
    validationErrors: z.array(InvalidInputPropertySchema),
  })
  .meta({ ref: 'InvalidInputExceptionInfo' })

export type InvalidInputExceptionInfo = z.infer<typeof InvalidInputExceptionInfoSchema>

export const JobCreatedAtSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ description: 'epoch time of the latest sync job. null if no sync job has taken place.' })
  .meta({ ref: 'JobCreatedAt' })

export type JobCreatedAt = z.infer<typeof JobCreatedAtSchema>

export const JobIdSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ ref: 'JobId' })

export type JobId = z.infer<typeof JobIdSchema>

export const SourceDefinitionReadSchema = z
  .object({
    dockerImageTag: z.string(),
    dockerRepository: z.string(),
    documentationUrl: z.url().exactOptional(),
    icon: z.string().exactOptional(),
    name: z.string(),
    protocolVersion: z
      .string()
      .meta({ description: 'The Airbyte Protocol version supported by the connector' })
      .exactOptional(),
    releaseDate: z.iso
      .date()
      .meta({
        description: 'The date when this connector was first released, in yyyy-mm-dd format.',
      })
      .exactOptional(),
    releaseStage: ReleaseStageSchema.exactOptional(),
    resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceType: z.enum(['api', 'file', 'database', 'custom']).exactOptional(),
  })
  .meta({ ref: 'SourceDefinitionRead' })

export type SourceDefinitionRead = z.infer<typeof SourceDefinitionReadSchema>

export const JobStatusSchema = z
  .enum(['pending', 'running', 'incomplete', 'failed', 'succeeded', 'cancelled'])
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobDebugReadSchema = z
  .object({
    airbyteVersion: z.string(),
    configId: z.string(),
    configType: JobConfigTypeSchema,
    destinationDefinition: DestinationDefinitionReadSchema,
    id: JobIdSchema,
    sourceDefinition: SourceDefinitionReadSchema,
    status: JobStatusSchema,
  })
  .meta({ ref: 'JobDebugRead' })

export type JobDebugRead = z.infer<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = z
  .object({ running: z.boolean() })
  .meta({ ref: 'WorkflowStateRead' })

export type WorkflowStateRead = z.infer<typeof WorkflowStateReadSchema>

export const JobDebugInfoReadSchema = z
  .object({
    attempts: z.array(AttemptInfoReadSchema),
    job: JobDebugReadSchema,
    workflowState: WorkflowStateReadSchema.exactOptional(),
  })
  .meta({ ref: 'JobDebugInfoRead' })

export type JobDebugInfoRead = z.infer<typeof JobDebugInfoReadSchema>

export const JobIdRequestBodySchema = z
  .object({ id: JobIdSchema })
  .meta({ ref: 'JobIdRequestBody' })

export type JobIdRequestBody = z.infer<typeof JobIdRequestBodySchema>

export const ResetConfigSchema = z
  .object({ streamsToReset: z.array(StreamDescriptorSchema).exactOptional() })
  .meta({
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  })
  .meta({ ref: 'ResetConfig' })

export type ResetConfig = z.infer<typeof ResetConfigSchema>

export const JobReadSchema = z
  .object({
    configId: z.string(),
    configType: JobConfigTypeSchema,
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    id: JobIdSchema,
    resetConfig: ResetConfigSchema.exactOptional(),
    startedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    status: JobStatusSchema,
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'JobRead' })

export type JobRead = z.infer<typeof JobReadSchema>

export const JobInfoLightReadSchema = z
  .object({ job: JobReadSchema })
  .meta({ ref: 'JobInfoLightRead' })

export type JobInfoLightRead = z.infer<typeof JobInfoLightReadSchema>

export const JobInfoReadSchema = z
  .object({ attempts: z.array(AttemptInfoReadSchema), job: JobReadSchema })
  .meta({ ref: 'JobInfoRead' })

export type JobInfoRead = z.infer<typeof JobInfoReadSchema>

export const PaginationSchema = z
  .object({ pageSize: z.int().exactOptional(), rowOffset: z.int().exactOptional() })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const JobListRequestBodySchema = z
  .object({
    configId: z.string(),
    configTypes: z.array(JobConfigTypeSchema),
    includingJobId: JobIdSchema.meta({
      description:
        'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
    }).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
  })
  .meta({ ref: 'JobListRequestBody' })

export type JobListRequestBody = z.infer<typeof JobListRequestBodySchema>

export const JobOptionalReadSchema = z
  .object({ job: JobReadSchema.exactOptional() })
  .meta({ ref: 'JobOptionalRead' })

export type JobOptionalRead = z.infer<typeof JobOptionalReadSchema>

export const JobWithAttemptsReadSchema = z
  .object({
    attempts: z.array(AttemptReadSchema).exactOptional(),
    job: JobReadSchema.exactOptional(),
  })
  .meta({ ref: 'JobWithAttemptsRead' })

export type JobWithAttemptsRead = z.infer<typeof JobWithAttemptsReadSchema>

export const JobReadListSchema = z
  .object({
    jobs: z.array(JobWithAttemptsReadSchema),
    totalJobCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'the total count of jobs for the specified connection' }),
  })
  .meta({ ref: 'JobReadList' })

export type JobReadList = z.infer<typeof JobReadListSchema>

export const KnownExceptionInfoSchema = z
  .object({
    exceptionClassName: z.string().exactOptional(),
    exceptionStack: z.array(z.string()).exactOptional(),
    message: z.string(),
    rootCauseExceptionClassName: z.string().exactOptional(),
    rootCauseExceptionStack: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'KnownExceptionInfo' })

export type KnownExceptionInfo = z.infer<typeof KnownExceptionInfoSchema>

export const LogTypeSchema = z
  .enum(['server', 'scheduler'])
  .meta({ description: 'type/source of logs produced' })
  .meta({ ref: 'LogType' })

export type LogType = z.infer<typeof LogTypeSchema>

export const LogsRequestBodySchema = z
  .object({ logType: LogTypeSchema })
  .meta({ ref: 'LogsRequestBody' })

export type LogsRequestBody = z.infer<typeof LogsRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = z
  .object({
    exceptionClassName: z.string().exactOptional(),
    exceptionStack: z.array(z.string()).exactOptional(),
    id: z.string().exactOptional(),
    message: z.string(),
    rootCauseExceptionClassName: z.string().exactOptional(),
    rootCauseExceptionStack: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'NotFoundKnownExceptionInfo' })

export type NotFoundKnownExceptionInfo = z.infer<typeof NotFoundKnownExceptionInfoSchema>

export const NotificationTypeSchema = z
  .enum(['slack', 'customerio'])
  .meta({ ref: 'NotificationType' })

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = z
  .object({ webhook: z.string() })
  .meta({ ref: 'SlackNotificationConfiguration' })

export type SlackNotificationConfiguration = z.infer<typeof SlackNotificationConfigurationSchema>

export const NotificationSchema = z
  .object({
    customerioConfiguration: CustomerioNotificationConfigurationSchema.exactOptional(),
    notificationType: NotificationTypeSchema,
    sendOnFailure: z.boolean().default(true),
    sendOnSuccess: z.boolean().default(false),
    slackConfiguration: SlackNotificationConfigurationSchema.exactOptional(),
  })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationReadSchema = z
  .object({ message: z.string().exactOptional(), status: z.enum(['succeeded', 'failed']) })
  .meta({ ref: 'NotificationRead' })

export type NotificationRead = z.infer<typeof NotificationReadSchema>

export const OAuthConsentReadSchema = z
  .object({ consentUrl: z.string() })
  .meta({ ref: 'OAuthConsentRead' })

export type OAuthConsentRead = z.infer<typeof OAuthConsentReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = z.infer<typeof OAuthInputConfigurationSchema>

export const OperatorDbtSchema = z
  .object({
    dbtArguments: z.string().exactOptional(),
    dockerImage: z.string().exactOptional(),
    gitRepoBranch: z.string().exactOptional(),
    gitRepoUrl: z.string(),
  })
  .meta({ ref: 'OperatorDbt' })

export type OperatorDbt = z.infer<typeof OperatorDbtSchema>

export const OperatorNormalizationSchema = z
  .object({ option: z.literal('basic').exactOptional() })
  .meta({ ref: 'OperatorNormalization' })

export type OperatorNormalization = z.infer<typeof OperatorNormalizationSchema>

export const OperatorTypeSchema = z
  .enum(['normalization', 'dbt', 'webhook'])
  .meta({ ref: 'OperatorType' })

export type OperatorType = z.infer<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = z
  .object({
    dbtCloud: z
      .object({
        accountId: z.int().meta({ description: 'The account id associated with the job' }),
        jobId: z.int().meta({ description: 'The job id associated with the job' }),
      })
      .exactOptional(),
    executionBody: z
      .string()
      .meta({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true })
      .exactOptional(),
    executionUrl: z
      .string()
      .meta({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true })
      .exactOptional(),
    webhookConfigId: z
      .uuid()
      .meta({ description: 'The id of the webhook configs to use from the workspace.' })
      .exactOptional(),
    webhookType: z.literal('dbtCloud').exactOptional(),
  })
  .meta({ ref: 'OperatorWebhook' })

export type OperatorWebhook = z.infer<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = z
  .object({
    dbt: OperatorDbtSchema.exactOptional(),
    normalization: OperatorNormalizationSchema.exactOptional(),
    operatorType: OperatorTypeSchema,
    webhook: OperatorWebhookSchema.exactOptional(),
  })
  .meta({ ref: 'OperatorConfiguration' })

export type OperatorConfiguration = z.infer<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = z
  .object({
    name: z.string(),
    operatorConfiguration: OperatorConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'OperationCreate' })

export type OperationCreate = z.infer<typeof OperationCreateSchema>

export const OperationIdRequestBodySchema = z
  .object({ operationId: OperationIdSchema })
  .meta({ ref: 'OperationIdRequestBody' })

export type OperationIdRequestBody = z.infer<typeof OperationIdRequestBodySchema>

export const OperationReadSchema = z
  .object({
    name: z.string(),
    operationId: OperationIdSchema,
    operatorConfiguration: OperatorConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'OperationRead' })

export type OperationRead = z.infer<typeof OperationReadSchema>

export const OperationReadListSchema = z
  .object({ operations: z.array(OperationReadSchema) })
  .meta({ ref: 'OperationReadList' })

export type OperationReadList = z.infer<typeof OperationReadListSchema>

export const OperationUpdateSchema = z
  .object({
    name: z.string(),
    operationId: OperationIdSchema,
    operatorConfiguration: OperatorConfigurationSchema,
  })
  .meta({ ref: 'OperationUpdate' })

export type OperationUpdate = z.infer<typeof OperationUpdateSchema>

export const PrivateDestinationDefinitionReadSchema = z
  .object({ destinationDefinition: DestinationDefinitionReadSchema, granted: z.boolean() })
  .meta({ ref: 'PrivateDestinationDefinitionRead' })

export type PrivateDestinationDefinitionRead = z.infer<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = z
  .object({ destinationDefinitions: z.array(PrivateDestinationDefinitionReadSchema) })
  .meta({ ref: 'PrivateDestinationDefinitionReadList' })

export type PrivateDestinationDefinitionReadList = z.infer<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const PrivateSourceDefinitionReadSchema = z
  .object({ granted: z.boolean(), sourceDefinition: SourceDefinitionReadSchema })
  .meta({ ref: 'PrivateSourceDefinitionRead' })

export type PrivateSourceDefinitionRead = z.infer<typeof PrivateSourceDefinitionReadSchema>

export const PrivateSourceDefinitionReadListSchema = z
  .object({ sourceDefinitions: z.array(PrivateSourceDefinitionReadSchema) })
  .meta({ ref: 'PrivateSourceDefinitionReadList' })

export type PrivateSourceDefinitionReadList = z.infer<typeof PrivateSourceDefinitionReadListSchema>

export const SaveAttemptSyncConfigRequestBodySchema = z
  .object({
    attemptNumber: AttemptNumberSchema,
    jobId: JobIdSchema,
    syncConfig: AttemptSyncConfigSchema,
  })
  .meta({ ref: 'SaveAttemptSyncConfigRequestBody' })

export type SaveAttemptSyncConfigRequestBody = z.infer<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const SaveStatsRequestBodySchema = z
  .object({
    attemptNumber: AttemptNumberSchema,
    jobId: JobIdSchema,
    stats: AttemptStatsSchema,
    streamStats: z.array(AttemptStreamStatsSchema).exactOptional(),
  })
  .meta({ ref: 'SaveStatsRequestBody' })

export type SaveStatsRequestBody = z.infer<typeof SaveStatsRequestBodySchema>

export const SchemaChangeSchema = z
  .enum(['no_change', 'non_breaking', 'breaking'])
  .meta({ ref: 'SchemaChange' })

export type SchemaChange = z.infer<typeof SchemaChangeSchema>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = z
  .object({ destinationDefinitionId: DestinationDefinitionIdSchema, params: z.any() })
  .meta({ ref: 'SetInstancewideDestinationOauthParamsRequestBody' })

export type SetInstancewideDestinationOauthParamsRequestBody = z.infer<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const SetInstancewideSourceOauthParamsRequestBodySchema = z
  .object({ params: z.any(), sourceDefinitionId: SourceDefinitionIdSchema })
  .meta({ ref: 'SetInstancewideSourceOauthParamsRequestBody' })

export type SetInstancewideSourceOauthParamsRequestBody = z.infer<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const WorkflowIdSchema = z.string().meta({ ref: 'WorkflowId' })

export type WorkflowId = z.infer<typeof WorkflowIdSchema>

export const SetWorkflowInAttemptRequestBodySchema = z
  .object({
    attemptNumber: AttemptNumberSchema,
    jobId: JobIdSchema,
    processingTaskQueue: z.string().default('').exactOptional(),
    workflowId: WorkflowIdSchema,
  })
  .meta({ ref: 'SetWorkflowInAttemptRequestBody' })

export type SetWorkflowInAttemptRequestBody = z.infer<typeof SetWorkflowInAttemptRequestBodySchema>

export const SlugRequestBodySchema = z.object({ slug: z.string() }).meta({ ref: 'SlugRequestBody' })

export type SlugRequestBody = z.infer<typeof SlugRequestBodySchema>

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecification = z.infer<typeof SourceAuthSpecificationSchema>

export const SourceCloneConfigurationSchema = z
  .object({
    connectionConfiguration: SourceConfigurationSchema.exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'SourceCloneConfiguration' })

export type SourceCloneConfiguration = z.infer<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = z
  .object({
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: SourceCloneConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  })
  .meta({ ref: 'SourceCloneRequestBody' })

export type SourceCloneRequestBody = z.infer<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = z
  .object({
    connectionConfiguration: SourceConfigurationSchema,
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema.exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'SourceCoreConfig' })

export type SourceCoreConfig = z.infer<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = z
  .object({
    connectionConfiguration: SourceConfigurationSchema,
    name: z.string(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'SourceCreate' })

export type SourceCreate = z.infer<typeof SourceCreateSchema>

export const SourceDefinitionIdRequestBodySchema = z
  .object({ sourceDefinitionId: SourceDefinitionIdSchema })
  .meta({ ref: 'SourceDefinitionIdRequestBody' })

export type SourceDefinitionIdRequestBody = z.infer<typeof SourceDefinitionIdRequestBodySchema>

export const SourceDefinitionIdWithWorkspaceIdSchema = z
  .object({ sourceDefinitionId: SourceDefinitionIdSchema, workspaceId: WorkspaceIdSchema })
  .meta({ ref: 'SourceDefinitionIdWithWorkspaceId' })

export type SourceDefinitionIdWithWorkspaceId = z.infer<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const SourceDefinitionReadListSchema = z
  .object({ sourceDefinitions: z.array(SourceDefinitionReadSchema) })
  .meta({ ref: 'SourceDefinitionReadList' })

export type SourceDefinitionReadList = z.infer<typeof SourceDefinitionReadListSchema>

export const SourceDefinitionSpecificationSchema = z
  .object({})
  .meta({
    description:
      'The specification for what values are required to configure the sourceDefinition.',
    examples: [{ user: { type: 'string' } }],
  })
  .meta({ ref: 'SourceDefinitionSpecification' })

export type SourceDefinitionSpecification = z.infer<typeof SourceDefinitionSpecificationSchema>

export const SourceDefinitionSpecificationReadSchema = z
  .object({
    advancedAuth: AdvancedAuthSchema.exactOptional(),
    authSpecification: AuthSpecificationSchema.exactOptional(),
    connectionSpecification: SourceDefinitionSpecificationSchema.exactOptional(),
    documentationUrl: z.string().exactOptional(),
    jobInfo: SynchronousJobReadSchema,
    sourceDefinitionId: SourceDefinitionIdSchema,
  })
  .meta({ ref: 'SourceDefinitionSpecificationRead' })

export type SourceDefinitionSpecificationRead = z.infer<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceDefinitionUpdateSchema = z
  .object({
    dockerImageTag: z.string(),
    resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
    sourceDefinitionId: SourceDefinitionIdSchema,
  })
  .meta({
    description:
      'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  })
  .meta({ ref: 'SourceDefinitionUpdate' })

export type SourceDefinitionUpdate = z.infer<typeof SourceDefinitionUpdateSchema>

export const SourceDiscoverSchemaReadSchema = z
  .object({
    breakingChange: z.boolean().exactOptional(),
    catalog: AirbyteCatalogSchema.exactOptional(),
    catalogDiff: CatalogDiffSchema.exactOptional(),
    catalogId: z.uuid().exactOptional(),
    connectionStatus: ConnectionStatusSchema.exactOptional(),
    jobInfo: SynchronousJobReadSchema,
  })
  .meta({
    description:
      'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo will aways be present and its status be used to determine if the job was successful or not.',
  })
  .meta({ ref: 'SourceDiscoverSchemaRead' })

export type SourceDiscoverSchemaRead = z.infer<typeof SourceDiscoverSchemaReadSchema>

export const SourceDiscoverSchemaRequestBodySchema = z
  .object({
    connectionId: z.uuid().exactOptional(),
    disable_cache: z.boolean().exactOptional(),
    notifySchemaChange: z.boolean().exactOptional(),
    sourceId: SourceIdSchema,
  })
  .meta({ ref: 'SourceDiscoverSchemaRequestBody' })

export type SourceDiscoverSchemaRequestBody = z.infer<typeof SourceDiscoverSchemaRequestBodySchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = z
  .object({
    catalog: AirbyteCatalogSchema,
    configurationHash: z.string().exactOptional(),
    connectorVersion: z.string().exactOptional(),
    sourceId: SourceIdSchema.exactOptional(),
  })
  .meta({ description: 'to write this requested object to database.' })
  .meta({ ref: 'SourceDiscoverSchemaWriteRequestBody' })

export type SourceDiscoverSchemaWriteRequestBody = z.infer<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const SourceIdRequestBodySchema = z
  .object({ sourceId: SourceIdSchema })
  .meta({ ref: 'SourceIdRequestBody' })

export type SourceIdRequestBody = z.infer<typeof SourceIdRequestBodySchema>

export const SourceOauthConsentRequestSchema = z
  .object({
    oAuthInputConfiguration: OAuthConfigurationSchema.exactOptional(),
    redirectUrl: z
      .string()
      .meta({ description: 'The url to redirect to after getting the user consent' }),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema.exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'SourceOauthConsentRequest' })

export type SourceOauthConsentRequest = z.infer<typeof SourceOauthConsentRequestSchema>

export const SourceReadSchema = z
  .object({
    connectionConfiguration: SourceConfigurationSchema,
    icon: z.string().exactOptional(),
    name: z.string(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    sourceName: z.string(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'SourceRead' })

export type SourceRead = z.infer<typeof SourceReadSchema>

export const SourceReadListSchema = z
  .object({ sources: z.array(SourceReadSchema) })
  .meta({ ref: 'SourceReadList' })

export type SourceReadList = z.infer<typeof SourceReadListSchema>

export const SourceSnippetReadSchema = z
  .object({
    icon: z.string().exactOptional(),
    name: z.string(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    sourceName: z.string(),
  })
  .meta({ ref: 'SourceSnippetRead' })

export type SourceSnippetRead = z.infer<typeof SourceSnippetReadSchema>

export const SourceUpdateSchema = z
  .object({
    connectionConfiguration: SourceConfigurationSchema,
    name: z.string(),
    sourceId: SourceIdSchema,
  })
  .meta({ ref: 'SourceUpdate' })

export type SourceUpdate = z.infer<typeof SourceUpdateSchema>

export const UploadReadSchema = z
  .object({ resourceId: ResourceIdSchema.exactOptional(), status: z.enum(['succeeded', 'failed']) })
  .meta({ ref: 'UploadRead' })

export type UploadRead = z.infer<typeof UploadReadSchema>

export const WebBackendCheckUpdatesReadSchema = z
  .object({ destinationDefinitions: z.int(), sourceDefinitions: z.int() })
  .meta({ description: 'Summary of source and destination definitions that could be updated' })
  .meta({ ref: 'WebBackendCheckUpdatesRead' })

export type WebBackendCheckUpdatesRead = z.infer<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendConnectionCreateSchema = z
  .object({
    destinationId: DestinationIdSchema,
    geography: GeographySchema.exactOptional(),
    name: z.string().meta({ description: 'Optional name of the connection' }).exactOptional(),
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
    operationIds: z.array(OperationIdSchema).exactOptional(),
    operations: z.array(OperationCreateSchema).exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    sourceCatalogId: z.uuid().exactOptional(),
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: AirbyteCatalogSchema.exactOptional(),
  })
  .meta({ ref: 'WebBackendConnectionCreate' })

export type WebBackendConnectionCreate = z.infer<typeof WebBackendConnectionCreateSchema>

export const WebBackendConnectionListItemSchema = z
  .object({
    connectionId: ConnectionIdSchema,
    destination: DestinationSnippetReadSchema,
    isSyncing: z.boolean(),
    latestSyncJobCreatedAt: JobCreatedAtSchema.exactOptional(),
    latestSyncJobStatus: JobStatusSchema.exactOptional(),
    name: z.string(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    schemaChange: SchemaChangeSchema,
    source: SourceSnippetReadSchema,
    status: ConnectionStatusSchema,
  })
  .meta({
    description: 'Information about a connection that shows up in the connection list view.',
  })
  .meta({ ref: 'WebBackendConnectionListItem' })

export type WebBackendConnectionListItem = z.infer<typeof WebBackendConnectionListItemSchema>

export const WebBackendConnectionListRequestBodySchema = z
  .object({
    destinationId: z.array(DestinationIdSchema).exactOptional(),
    sourceId: z.array(SourceIdSchema).exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'WebBackendConnectionListRequestBody' })

export type WebBackendConnectionListRequestBody = z.infer<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionReadSchema = z
  .object({
    catalogDiff: CatalogDiffSchema.exactOptional(),
    catalogId: z.uuid().exactOptional(),
    connectionId: ConnectionIdSchema,
    destination: DestinationReadSchema,
    destinationId: DestinationIdSchema,
    geography: GeographySchema.exactOptional(),
    isSyncing: z.boolean(),
    latestSyncJobCreatedAt: JobCreatedAtSchema.exactOptional(),
    latestSyncJobStatus: JobStatusSchema.exactOptional(),
    name: z.string(),
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
    notifySchemaChanges: z.boolean(),
    operationIds: z.array(OperationIdSchema).exactOptional(),
    operations: z.array(OperationReadSchema).exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    schemaChange: SchemaChangeSchema,
    source: SourceReadSchema,
    sourceId: SourceIdSchema,
    status: ConnectionStatusSchema,
    syncCatalog: AirbyteCatalogSchema,
  })
  .meta({ ref: 'WebBackendConnectionRead' })

export type WebBackendConnectionRead = z.infer<typeof WebBackendConnectionReadSchema>

export const WebBackendConnectionReadListSchema = z
  .object({ connections: z.array(WebBackendConnectionListItemSchema) })
  .meta({ ref: 'WebBackendConnectionReadList' })

export type WebBackendConnectionReadList = z.infer<typeof WebBackendConnectionReadListSchema>

export const WebBackendConnectionRequestBodySchema = z
  .object({ connectionId: ConnectionIdSchema, withRefreshedCatalog: z.boolean().exactOptional() })
  .meta({ ref: 'WebBackendConnectionRequestBody' })

export type WebBackendConnectionRequestBody = z.infer<typeof WebBackendConnectionRequestBodySchema>

export const WebBackendOperationCreateOrUpdateSchema = z
  .object({
    name: z.string(),
    operationId: OperationIdSchema.exactOptional(),
    operatorConfiguration: OperatorConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'WebBackendOperationCreateOrUpdate' })

export type WebBackendOperationCreateOrUpdate = z.infer<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = z
  .object({
    connectionId: ConnectionIdSchema,
    geography: GeographySchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name that will be set to the connection' })
      .exactOptional(),
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
    notifySchemaChanges: z.boolean().exactOptional(),
    operations: z.array(WebBackendOperationCreateOrUpdateSchema).exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    skipReset: z.boolean().exactOptional(),
    sourceCatalogId: z.uuid().exactOptional(),
    status: ConnectionStatusSchema.exactOptional(),
    syncCatalog: AirbyteCatalogSchema.exactOptional(),
  })
  .meta({
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  })
  .meta({ ref: 'WebBackendConnectionUpdate' })

export type WebBackendConnectionUpdate = z.infer<typeof WebBackendConnectionUpdateSchema>

export const WebBackendGeographiesListResultSchema = z
  .object({ geographies: z.array(GeographySchema) })
  .meta({ ref: 'WebBackendGeographiesListResult' })

export type WebBackendGeographiesListResult = z.infer<typeof WebBackendGeographiesListResultSchema>

export const WebBackendWorkspaceStateSchema = z
  .object({ workspaceId: WorkspaceIdSchema })
  .meta({ ref: 'WebBackendWorkspaceState' })

export type WebBackendWorkspaceState = z.infer<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = z
  .object({ hasConnections: z.boolean(), hasDestinations: z.boolean(), hasSources: z.boolean() })
  .meta({ ref: 'WebBackendWorkspaceStateResult' })

export type WebBackendWorkspaceStateResult = z.infer<typeof WebBackendWorkspaceStateResultSchema>

export const WebhookConfigReadSchema = z
  .object({
    id: z.uuid(),
    name: z
      .string()
      .meta({ description: 'human-readable name e.g. for display in UI' })
      .exactOptional(),
  })
  .meta({
    description: 'the readable info for a webhook config; omits sensitive info e.g. auth token',
  })
  .meta({ ref: 'WebhookConfigRead' })

export type WebhookConfigRead = z.infer<typeof WebhookConfigReadSchema>

export const WebhookConfigWriteSchema = z
  .object({
    authToken: z
      .string()
      .meta({
        description: 'an auth token, to be passed as the value for an HTTP Authorization header.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'human readable name for this webhook e.g. for UI display.' })
      .exactOptional(),
    validationUrl: z
      .string()
      .meta({
        description:
          'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'WebhookConfigWrite' })

export type WebhookConfigWrite = z.infer<typeof WebhookConfigWriteSchema>

export const WorkspaceCreateSchema = z
  .object({
    anonymousDataCollection: z.boolean().exactOptional(),
    defaultGeography: GeographySchema.exactOptional(),
    displaySetupWizard: z.boolean().exactOptional(),
    email: z.email().exactOptional(),
    name: z.string(),
    news: z.boolean().exactOptional(),
    notifications: z.array(NotificationSchema).exactOptional(),
    securityUpdates: z.boolean().exactOptional(),
    webhookConfigs: z.array(WebhookConfigWriteSchema).exactOptional(),
  })
  .meta({ ref: 'WorkspaceCreate' })

export type WorkspaceCreate = z.infer<typeof WorkspaceCreateSchema>

export const WorkspaceGiveFeedbackSchema = z
  .object({ workspaceId: WorkspaceIdSchema })
  .meta({ ref: 'WorkspaceGiveFeedback' })

export type WorkspaceGiveFeedback = z.infer<typeof WorkspaceGiveFeedbackSchema>

export const WorkspaceIdRequestBodySchema = z
  .object({ workspaceId: WorkspaceIdSchema })
  .meta({ ref: 'WorkspaceIdRequestBody' })

export type WorkspaceIdRequestBody = z.infer<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceReadSchema = z
  .object({
    anonymousDataCollection: z.boolean().exactOptional(),
    customerId: CustomerIdSchema,
    defaultGeography: GeographySchema.exactOptional(),
    displaySetupWizard: z.boolean().exactOptional(),
    email: z.email().exactOptional(),
    feedbackDone: z.boolean().exactOptional(),
    firstCompletedSync: z.boolean().exactOptional(),
    initialSetupComplete: z.boolean(),
    name: z.string(),
    news: z.boolean().exactOptional(),
    notifications: z.array(NotificationSchema).exactOptional(),
    securityUpdates: z.boolean().exactOptional(),
    slug: z.string(),
    webhookConfigs: z.array(WebhookConfigReadSchema).exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({ ref: 'WorkspaceRead' })

export type WorkspaceRead = z.infer<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = z
  .object({ workspaces: z.array(WorkspaceReadSchema) })
  .meta({ ref: 'WorkspaceReadList' })

export type WorkspaceReadList = z.infer<typeof WorkspaceReadListSchema>

export const WorkspaceUpdateSchema = z
  .object({
    anonymousDataCollection: z.boolean().exactOptional(),
    defaultGeography: GeographySchema.exactOptional(),
    displaySetupWizard: z.boolean().exactOptional(),
    email: z.email().exactOptional(),
    initialSetupComplete: z.boolean().exactOptional(),
    news: z.boolean().exactOptional(),
    notifications: z.array(NotificationSchema).exactOptional(),
    securityUpdates: z.boolean().exactOptional(),
    webhookConfigs: z.array(WebhookConfigWriteSchema).exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({
    description:
      'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  })
  .meta({ ref: 'WorkspaceUpdate' })

export type WorkspaceUpdate = z.infer<typeof WorkspaceUpdateSchema>

export const WorkspaceUpdateNameSchema = z
  .object({ name: z.string(), workspaceId: WorkspaceIdSchema })
  .meta({ ref: 'WorkspaceUpdateName' })

export type WorkspaceUpdateName = z.infer<typeof WorkspaceUpdateNameSchema>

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
