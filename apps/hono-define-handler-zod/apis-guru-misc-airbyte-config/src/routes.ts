import { defineHandler } from 'hono/factory'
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

export type JobType = z.infer<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = z
  .strictObject({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema })
  .meta({
    description:
      'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
  })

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

export type ActorDefinitionResourceRequirements = z.infer<
  typeof ActorDefinitionResourceRequirementsSchema
>

export const OAuthConfigurationSchema = z
  .any()
  .meta({
    description:
      'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  })

export type OAuthConfiguration = z.infer<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = z.object({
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

export type OAuthConfigSpecification = z.infer<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = z.object({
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

export type AdvancedAuth = z.infer<typeof AdvancedAuthSchema>

export const AirbyteArchiveSchema = z
  .file()
  .meta({ description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database' })

export type AirbyteArchive = z.infer<typeof AirbyteArchiveSchema>

export const DestinationSyncModeSchema = z.enum(['append', 'overwrite', 'append_dedup'])

export type DestinationSyncMode = z.infer<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = z
  .object({ fieldPath: z.array(z.string()).exactOptional() })
  .meta({
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  })

export type SelectedFieldInfo = z.infer<typeof SelectedFieldInfoSchema>

export const SyncModeSchema = z.enum(['full_refresh', 'incremental'])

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

export type AirbyteStreamConfiguration = z.infer<typeof AirbyteStreamConfigurationSchema>

export const StreamJsonSchemaSchema = z
  .object({})
  .meta({ description: 'Stream schema using Json Schema specs.' })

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

export type AirbyteStreamAndConfiguration = z.infer<typeof AirbyteStreamAndConfigurationSchema>

export const AirbyteCatalogSchema = z
  .object({ streams: z.array(AirbyteStreamAndConfigurationSchema) })
  .meta({ description: 'describes the available schema (catalog).' })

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

export type AttemptFailureOrigin = z.infer<typeof AttemptFailureOriginSchema>

export const AttemptFailureTypeSchema = z
  .enum(['config_error', 'system_error', 'manual_cancellation', 'refresh_schema'])
  .meta({
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  })

export type AttemptFailureType = z.infer<typeof AttemptFailureTypeSchema>

export const AttemptFailureReasonSchema = z.object({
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

export type AttemptFailureReason = z.infer<typeof AttemptFailureReasonSchema>

export const AttemptFailureSummarySchema = z.object({
  failures: z.array(AttemptFailureReasonSchema),
  partialSuccess: z
    .boolean()
    .meta({
      description:
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
    })
    .exactOptional(),
})

export type AttemptFailureSummary = z.infer<typeof AttemptFailureSummarySchema>

export const AttemptStatusSchema = z.enum(['running', 'failed', 'succeeded'])

export type AttemptStatus = z.infer<typeof AttemptStatusSchema>

export const AttemptStatsSchema = z.object({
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

export type AttemptStats = z.infer<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = z.object({
  stats: AttemptStatsSchema,
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
})

export type AttemptStreamStats = z.infer<typeof AttemptStreamStatsSchema>

export const AttemptReadSchema = z.object({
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

export type AttemptRead = z.infer<typeof AttemptReadSchema>

export const LogReadSchema = z.object({ logLines: z.array(z.string()) })

export type LogRead = z.infer<typeof LogReadSchema>

export const AttemptInfoReadSchema = z.object({ attempt: AttemptReadSchema, logs: LogReadSchema })

export type AttemptInfoRead = z.infer<typeof AttemptInfoReadSchema>

export const AttemptNumberSchema = z.int32()

export type AttemptNumber = z.infer<typeof AttemptNumberSchema>

export const AttemptNormalizationStatusReadSchema = z.object({
  attemptNumber: AttemptNumberSchema.exactOptional(),
  hasNormalizationFailed: z.boolean().exactOptional(),
  hasRecordsCommitted: z.boolean().exactOptional(),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AttemptNormalizationStatusRead = z.infer<typeof AttemptNormalizationStatusReadSchema>

export const AttemptNormalizationStatusReadListSchema = z.object({
  attemptNormalizationStatuses: z.array(AttemptNormalizationStatusReadSchema).exactOptional(),
})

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

export type DestinationConfiguration = z.infer<typeof DestinationConfigurationSchema>

export const SourceConfigurationSchema = z
  .any()
  .meta({
    description:
      'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
    examples: [{ user: 'charles' }],
  })

export type SourceConfiguration = z.infer<typeof SourceConfigurationSchema>

export const ConnectionIdSchema = z.uuid()

export type ConnectionId = z.infer<typeof ConnectionIdSchema>

export const StateBlobSchema = z.object({})

export type StateBlob = z.infer<typeof StateBlobSchema>

export const StreamDescriptorSchema = z.object({
  name: z.string(),
  namespace: z.string().exactOptional(),
})

export type StreamDescriptor = z.infer<typeof StreamDescriptorSchema>

export const StreamStateSchema = z.object({
  streamDescriptor: StreamDescriptorSchema,
  streamState: StateBlobSchema.exactOptional(),
})

export type StreamState = z.infer<typeof StreamStateSchema>

export const GlobalStateSchema = z.object({
  shared_state: StateBlobSchema.exactOptional(),
  streamStates: z.array(StreamStateSchema),
})

export type GlobalState = z.infer<typeof GlobalStateSchema>

export const ConnectionStateTypeSchema = z.enum(['global', 'stream', 'legacy', 'not_set'])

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

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const AttemptSyncConfigSchema = z.object({
  destinationConfiguration: DestinationConfigurationSchema,
  sourceConfiguration: SourceConfigurationSchema,
  state: ConnectionStateSchema.exactOptional(),
})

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

export type OAuth2Specification = z.infer<typeof OAuth2SpecificationSchema>

export const AuthSpecificationSchema = z.object({
  auth_type: z.literal('oauth2.0').exactOptional(),
  oauth2Specification: OAuth2SpecificationSchema.exactOptional(),
})

export type AuthSpecification = z.infer<typeof AuthSpecificationSchema>

export const FieldSchemaSchema = z
  .object({})
  .meta({ description: 'JSONSchema representation of the field' })

export type FieldSchema = z.infer<typeof FieldSchemaSchema>

export const FieldAddSchema = z.object({ schema: FieldSchemaSchema.exactOptional() })

export type FieldAdd = z.infer<typeof FieldAddSchema>

export const FieldNameSchema = z
  .array(z.string())
  .meta({ description: 'A field name is a list of strings that form the path to the field.' })

export type FieldName = z.infer<typeof FieldNameSchema>

export const FieldRemoveSchema = z.object({ schema: FieldSchemaSchema.exactOptional() })

export type FieldRemove = z.infer<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = z.object({
  newSchema: FieldSchemaSchema,
  oldSchema: FieldSchemaSchema,
})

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

export type FieldTransform = z.infer<typeof FieldTransformSchema>

export const StreamTransformSchema = z.object({
  streamDescriptor: StreamDescriptorSchema,
  transformType: z.enum(['add_stream', 'remove_stream', 'update_stream']),
  updateStream: z
    .array(FieldTransformSchema)
    .meta({ description: 'list of field transformations. order does not matter.' })
    .exactOptional(),
})

export type StreamTransform = z.infer<typeof StreamTransformSchema>

export const CatalogDiffSchema = z
  .object({
    transforms: z
      .array(StreamTransformSchema)
      .meta({ description: 'list of stream transformations. order does not matter.' }),
  })
  .meta({ description: 'Describes the difference between two Airbyte catalogs.' })

export type CatalogDiff = z.infer<typeof CatalogDiffSchema>

export const JobConfigTypeSchema = z.enum([
  'check_connection_source',
  'check_connection_destination',
  'discover_schema',
  'get_spec',
  'sync',
  'reset_connection',
])

export type JobConfigType = z.infer<typeof JobConfigTypeSchema>

export const SynchronousJobReadSchema = z.object({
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

export type SynchronousJobRead = z.infer<typeof SynchronousJobReadSchema>

export const CheckConnectionReadSchema = z.object({
  jobInfo: SynchronousJobReadSchema,
  message: z.string().exactOptional(),
  status: z.enum(['succeeded', 'failed']),
})

export type CheckConnectionRead = z.infer<typeof CheckConnectionReadSchema>

export const CheckOperationReadSchema = z.object({
  message: z.string().exactOptional(),
  status: z.enum(['succeeded', 'failed']),
})

export type CheckOperationRead = z.infer<typeof CheckOperationReadSchema>

export const DestinationDefinitionIdSchema = z.uuid()

export type DestinationDefinitionId = z.infer<typeof DestinationDefinitionIdSchema>

export const DestinationIdSchema = z.uuid()

export type DestinationId = z.infer<typeof DestinationIdSchema>

export const WorkspaceIdSchema = z.uuid()

export type WorkspaceId = z.infer<typeof WorkspaceIdSchema>

export const CompleteDestinationOAuthRequestSchema = z.object({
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

export type CompleteDestinationOAuthRequest = z.infer<typeof CompleteDestinationOAuthRequestSchema>

export const CompleteOAuthResponseSchema = z.any()

export type CompleteOAuthResponse = z.infer<typeof CompleteOAuthResponseSchema>

export const SourceDefinitionIdSchema = z.uuid()

export type SourceDefinitionId = z.infer<typeof SourceDefinitionIdSchema>

export const SourceIdSchema = z.uuid()

export type SourceId = z.infer<typeof SourceIdSchema>

export const CompleteSourceOauthRequestSchema = z.object({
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

export type CompleteSourceOauthRequest = z.infer<typeof CompleteSourceOauthRequestSchema>

export const GeographySchema = z.enum(['auto', 'us', 'eu'])

export type Geography = z.infer<typeof GeographySchema>

export const NamespaceDefinitionTypeSchema = z
  .enum(['source', 'destination', 'customformat'])
  .meta({ description: 'Method used for computing final namespace in destination' })

export type NamespaceDefinitionType = z.infer<typeof NamespaceDefinitionTypeSchema>

export const NonBreakingChangesPreferenceSchema = z.enum(['ignore', 'disable'])

export type NonBreakingChangesPreference = z.infer<typeof NonBreakingChangesPreferenceSchema>

export const OperationIdSchema = z.uuid()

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

export type ConnectionScheduleData = z.infer<typeof ConnectionScheduleDataSchema>

export const ConnectionScheduleTypeSchema = z
  .enum(['manual', 'basic', 'cron'])
  .meta({ description: 'determine how the schedule data should be interpreted' })

export type ConnectionScheduleType = z.infer<typeof ConnectionScheduleTypeSchema>

export const ConnectionStatusSchema = z
  .enum(['active', 'inactive', 'deprecated'])
  .meta({
    description:
      'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
  })

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const ConnectionCreateSchema = z.object({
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

export type ConnectionCreate = z.infer<typeof ConnectionCreateSchema>

export const ConnectionIdRequestBodySchema = z.object({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBody = z.infer<typeof ConnectionIdRequestBodySchema>

export const ConnectionReadSchema = z.object({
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

export type ConnectionRead = z.infer<typeof ConnectionReadSchema>

export const ConnectionReadListSchema = z.object({ connections: z.array(ConnectionReadSchema) })

export type ConnectionReadList = z.infer<typeof ConnectionReadListSchema>

export const DestinationSearchSchema = z.object({
  connectionConfiguration: DestinationConfigurationSchema.exactOptional(),
  destinationDefinitionId: DestinationDefinitionIdSchema.exactOptional(),
  destinationId: DestinationIdSchema.exactOptional(),
  destinationName: z.string().exactOptional(),
  name: z.string().exactOptional(),
  workspaceId: WorkspaceIdSchema.exactOptional(),
})

export type DestinationSearch = z.infer<typeof DestinationSearchSchema>

export const SourceSearchSchema = z.object({
  connectionConfiguration: SourceConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
  sourceDefinitionId: SourceDefinitionIdSchema.exactOptional(),
  sourceId: SourceIdSchema.exactOptional(),
  sourceName: z.string().exactOptional(),
  workspaceId: WorkspaceIdSchema.exactOptional(),
})

export type SourceSearch = z.infer<typeof SourceSearchSchema>

export const ConnectionSearchSchema = z.object({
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

export type ConnectionSearch = z.infer<typeof ConnectionSearchSchema>

export const ConnectionStateCreateOrUpdateSchema = z.object({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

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

export type ConnectionUpdate = z.infer<typeof ConnectionUpdateSchema>

export const DestinationDefinitionCreateSchema = z.object({
  dockerImageTag: z.string(),
  dockerRepository: z.string(),
  documentationUrl: z.url(),
  icon: z.string().exactOptional(),
  name: z.string(),
  resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
})

export type DestinationDefinitionCreate = z.infer<typeof DestinationDefinitionCreateSchema>

export const CustomDestinationDefinitionCreateSchema = z.object({
  destinationDefinition: DestinationDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomDestinationDefinitionCreate = z.infer<
  typeof CustomDestinationDefinitionCreateSchema
>

export const SourceDefinitionCreateSchema = z.object({
  dockerImageTag: z.string(),
  dockerRepository: z.string(),
  documentationUrl: z.url(),
  icon: z.string().exactOptional(),
  name: z.string(),
  resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
})

export type SourceDefinitionCreate = z.infer<typeof SourceDefinitionCreateSchema>

export const CustomSourceDefinitionCreateSchema = z.object({
  sourceDefinition: SourceDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomSourceDefinitionCreate = z.infer<typeof CustomSourceDefinitionCreateSchema>

export const CustomerIdSchema = z.uuid()

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const CustomerioNotificationConfigurationSchema = z.object({})

export type CustomerioNotificationConfiguration = z.infer<
  typeof CustomerioNotificationConfigurationSchema
>

export const DataTypeSchema = z.enum(['string', 'number', 'boolean', 'object', 'array'])

export type DataType = z.infer<typeof DataTypeSchema>

export const DbMigrationStateSchema = z.enum([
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

export type DbMigrationState = z.infer<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = z.object({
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

export type DbMigrationRead = z.infer<typeof DbMigrationReadSchema>

export const DbMigrationExecutionReadSchema = z.object({
  executedMigrations: z.array(DbMigrationReadSchema).exactOptional(),
  initialVersion: z.string().exactOptional(),
  targetVersion: z.string().exactOptional(),
})

export type DbMigrationExecutionRead = z.infer<typeof DbMigrationExecutionReadSchema>

export const DbMigrationReadListSchema = z.object({
  migrations: z.array(DbMigrationReadSchema).exactOptional(),
})

export type DbMigrationReadList = z.infer<typeof DbMigrationReadListSchema>

export const DbMigrationRequestBodySchema = z.object({ database: z.string() })

export type DbMigrationRequestBody = z.infer<typeof DbMigrationRequestBodySchema>

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecification = z.infer<typeof DestinationAuthSpecificationSchema>

export const DestinationCloneConfigurationSchema = z.object({
  connectionConfiguration: DestinationConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
})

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

export type DestinationCloneRequestBody = z.infer<typeof DestinationCloneRequestBodySchema>

export const DestinationCoreConfigSchema = z.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfig = z.infer<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = z.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: z.string(),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCreate = z.infer<typeof DestinationCreateSchema>

export const DestinationDefinitionIdRequestBodySchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBody = z.infer<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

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

export type NormalizationDestinationDefinitionConfig = z.infer<
  typeof NormalizationDestinationDefinitionConfigSchema
>

export const ReleaseStageSchema = z.enum(['alpha', 'beta', 'generally_available', 'custom'])

export type ReleaseStage = z.infer<typeof ReleaseStageSchema>

export const DestinationDefinitionReadSchema = z.object({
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
    .meta({ description: 'The date when this connector was first released, in yyyy-mm-dd format.' })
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

export type DestinationDefinitionRead = z.infer<typeof DestinationDefinitionReadSchema>

export const DestinationDefinitionReadListSchema = z.object({
  destinationDefinitions: z.array(DestinationDefinitionReadSchema),
})

export type DestinationDefinitionReadList = z.infer<typeof DestinationDefinitionReadListSchema>

export const DestinationDefinitionSpecificationSchema = z
  .any()
  .meta({
    description:
      'The specification for what values are required to configure the destinationDefinition.',
    examples: [{ user: { type: 'string' } }],
  })

export type DestinationDefinitionSpecification = z.infer<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionSpecificationReadSchema = z.object({
  advancedAuth: AdvancedAuthSchema.exactOptional(),
  authSpecification: AuthSpecificationSchema.exactOptional(),
  connectionSpecification: DestinationDefinitionSpecificationSchema.exactOptional(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: z.string().exactOptional(),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: z.array(DestinationSyncModeSchema).exactOptional(),
})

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

export type DestinationDefinitionUpdate = z.infer<typeof DestinationDefinitionUpdateSchema>

export const DestinationIdRequestBodySchema = z.object({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBody = z.infer<typeof DestinationIdRequestBodySchema>

export const DestinationOauthConsentRequestSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema.exactOptional(),
  oAuthInputConfiguration: OAuthConfigurationSchema.exactOptional(),
  redirectUrl: z
    .string()
    .meta({ description: 'The url to redirect to after getting the user consent' }),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationOauthConsentRequest = z.infer<typeof DestinationOauthConsentRequestSchema>

export const DestinationReadSchema = z.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: z.string(),
  icon: z.string().exactOptional(),
  name: z.string(),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationRead = z.infer<typeof DestinationReadSchema>

export const DestinationReadListSchema = z.object({ destinations: z.array(DestinationReadSchema) })

export type DestinationReadList = z.infer<typeof DestinationReadListSchema>

export const DestinationSnippetReadSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: z.string(),
  icon: z.string().exactOptional(),
  name: z.string(),
})

export type DestinationSnippetRead = z.infer<typeof DestinationSnippetReadSchema>

export const DestinationUpdateSchema = z.object({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationId: DestinationIdSchema,
  name: z.string(),
})

export type DestinationUpdate = z.infer<typeof DestinationUpdateSchema>

export const DiscoverCatalogResultSchema = z.object({ catalogId: z.uuid() })

export type DiscoverCatalogResult = z.infer<typeof DiscoverCatalogResultSchema>

export const HealthCheckReadSchema = z.object({ available: z.boolean() })

export type HealthCheckRead = z.infer<typeof HealthCheckReadSchema>

export const ImportReadSchema = z.object({
  reason: z.string().exactOptional(),
  status: z.enum(['succeeded', 'failed']),
})

export type ImportRead = z.infer<typeof ImportReadSchema>

export const ResourceIdSchema = z.uuid()

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ImportRequestBodySchema = z.object({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBody = z.infer<typeof ImportRequestBodySchema>

export const InternalOperationResultSchema = z.object({ succeeded: z.boolean() })

export type InternalOperationResult = z.infer<typeof InternalOperationResultSchema>

export const InvalidInputPropertySchema = z.object({
  invalidValue: z.string().exactOptional(),
  message: z.string().exactOptional(),
  propertyPath: z.string(),
})

export type InvalidInputProperty = z.infer<typeof InvalidInputPropertySchema>

export const InvalidInputExceptionInfoSchema = z.object({
  exceptionClassName: z.string().exactOptional(),
  exceptionStack: z.array(z.string()).exactOptional(),
  message: z.string(),
  validationErrors: z.array(InvalidInputPropertySchema),
})

export type InvalidInputExceptionInfo = z.infer<typeof InvalidInputExceptionInfoSchema>

export const JobCreatedAtSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ description: 'epoch time of the latest sync job. null if no sync job has taken place.' })

export type JobCreatedAt = z.infer<typeof JobCreatedAtSchema>

export const JobIdSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type JobId = z.infer<typeof JobIdSchema>

export const SourceDefinitionReadSchema = z.object({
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
    .meta({ description: 'The date when this connector was first released, in yyyy-mm-dd format.' })
    .exactOptional(),
  releaseStage: ReleaseStageSchema.exactOptional(),
  resourceRequirements: ActorDefinitionResourceRequirementsSchema.exactOptional(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceType: z.enum(['api', 'file', 'database', 'custom']).exactOptional(),
})

export type SourceDefinitionRead = z.infer<typeof SourceDefinitionReadSchema>

export const JobStatusSchema = z.enum([
  'pending',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobDebugReadSchema = z.object({
  airbyteVersion: z.string(),
  configId: z.string(),
  configType: JobConfigTypeSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  id: JobIdSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  status: JobStatusSchema,
})

export type JobDebugRead = z.infer<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = z.object({ running: z.boolean() })

export type WorkflowStateRead = z.infer<typeof WorkflowStateReadSchema>

export const JobDebugInfoReadSchema = z.object({
  attempts: z.array(AttemptInfoReadSchema),
  job: JobDebugReadSchema,
  workflowState: WorkflowStateReadSchema.exactOptional(),
})

export type JobDebugInfoRead = z.infer<typeof JobDebugInfoReadSchema>

export const JobIdRequestBodySchema = z.object({ id: JobIdSchema })

export type JobIdRequestBody = z.infer<typeof JobIdRequestBodySchema>

export const ResetConfigSchema = z
  .object({ streamsToReset: z.array(StreamDescriptorSchema).exactOptional() })
  .meta({
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  })

export type ResetConfig = z.infer<typeof ResetConfigSchema>

export const JobReadSchema = z.object({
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

export type JobRead = z.infer<typeof JobReadSchema>

export const JobInfoLightReadSchema = z.object({ job: JobReadSchema })

export type JobInfoLightRead = z.infer<typeof JobInfoLightReadSchema>

export const JobInfoReadSchema = z.object({
  attempts: z.array(AttemptInfoReadSchema),
  job: JobReadSchema,
})

export type JobInfoRead = z.infer<typeof JobInfoReadSchema>

export const PaginationSchema = z.object({
  pageSize: z.int().exactOptional(),
  rowOffset: z.int().exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const JobListRequestBodySchema = z.object({
  configId: z.string(),
  configTypes: z.array(JobConfigTypeSchema),
  includingJobId: JobIdSchema.meta({
    description:
      'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
  }).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type JobListRequestBody = z.infer<typeof JobListRequestBodySchema>

export const JobOptionalReadSchema = z.object({ job: JobReadSchema.exactOptional() })

export type JobOptionalRead = z.infer<typeof JobOptionalReadSchema>

export const JobWithAttemptsReadSchema = z.object({
  attempts: z.array(AttemptReadSchema).exactOptional(),
  job: JobReadSchema.exactOptional(),
})

export type JobWithAttemptsRead = z.infer<typeof JobWithAttemptsReadSchema>

export const JobReadListSchema = z.object({
  jobs: z.array(JobWithAttemptsReadSchema),
  totalJobCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'the total count of jobs for the specified connection' }),
})

export type JobReadList = z.infer<typeof JobReadListSchema>

export const KnownExceptionInfoSchema = z.object({
  exceptionClassName: z.string().exactOptional(),
  exceptionStack: z.array(z.string()).exactOptional(),
  message: z.string(),
  rootCauseExceptionClassName: z.string().exactOptional(),
  rootCauseExceptionStack: z.array(z.string()).exactOptional(),
})

export type KnownExceptionInfo = z.infer<typeof KnownExceptionInfoSchema>

export const LogTypeSchema = z
  .enum(['server', 'scheduler'])
  .meta({ description: 'type/source of logs produced' })

export type LogType = z.infer<typeof LogTypeSchema>

export const LogsRequestBodySchema = z.object({ logType: LogTypeSchema })

export type LogsRequestBody = z.infer<typeof LogsRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = z.object({
  exceptionClassName: z.string().exactOptional(),
  exceptionStack: z.array(z.string()).exactOptional(),
  id: z.string().exactOptional(),
  message: z.string(),
  rootCauseExceptionClassName: z.string().exactOptional(),
  rootCauseExceptionStack: z.array(z.string()).exactOptional(),
})

export type NotFoundKnownExceptionInfo = z.infer<typeof NotFoundKnownExceptionInfoSchema>

export const NotificationTypeSchema = z.enum(['slack', 'customerio'])

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = z.object({ webhook: z.string() })

export type SlackNotificationConfiguration = z.infer<typeof SlackNotificationConfigurationSchema>

export const NotificationSchema = z.object({
  customerioConfiguration: CustomerioNotificationConfigurationSchema.exactOptional(),
  notificationType: NotificationTypeSchema,
  sendOnFailure: z.boolean().default(true),
  sendOnSuccess: z.boolean().default(false),
  slackConfiguration: SlackNotificationConfigurationSchema.exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationReadSchema = z.object({
  message: z.string().exactOptional(),
  status: z.enum(['succeeded', 'failed']),
})

export type NotificationRead = z.infer<typeof NotificationReadSchema>

export const OAuthConsentReadSchema = z.object({ consentUrl: z.string() })

export type OAuthConsentRead = z.infer<typeof OAuthConsentReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = z.infer<typeof OAuthInputConfigurationSchema>

export const OperatorDbtSchema = z.object({
  dbtArguments: z.string().exactOptional(),
  dockerImage: z.string().exactOptional(),
  gitRepoBranch: z.string().exactOptional(),
  gitRepoUrl: z.string(),
})

export type OperatorDbt = z.infer<typeof OperatorDbtSchema>

export const OperatorNormalizationSchema = z.object({ option: z.literal('basic').exactOptional() })

export type OperatorNormalization = z.infer<typeof OperatorNormalizationSchema>

export const OperatorTypeSchema = z.enum(['normalization', 'dbt', 'webhook'])

export type OperatorType = z.infer<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = z.object({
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

export type OperatorWebhook = z.infer<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = z.object({
  dbt: OperatorDbtSchema.exactOptional(),
  normalization: OperatorNormalizationSchema.exactOptional(),
  operatorType: OperatorTypeSchema,
  webhook: OperatorWebhookSchema.exactOptional(),
})

export type OperatorConfiguration = z.infer<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = z.object({
  name: z.string(),
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationCreate = z.infer<typeof OperationCreateSchema>

export const OperationIdRequestBodySchema = z.object({ operationId: OperationIdSchema })

export type OperationIdRequestBody = z.infer<typeof OperationIdRequestBodySchema>

export const OperationReadSchema = z.object({
  name: z.string(),
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationRead = z.infer<typeof OperationReadSchema>

export const OperationReadListSchema = z.object({ operations: z.array(OperationReadSchema) })

export type OperationReadList = z.infer<typeof OperationReadListSchema>

export const OperationUpdateSchema = z.object({
  name: z.string(),
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdate = z.infer<typeof OperationUpdateSchema>

export const PrivateDestinationDefinitionReadSchema = z.object({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: z.boolean(),
})

export type PrivateDestinationDefinitionRead = z.infer<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = z.object({
  destinationDefinitions: z.array(PrivateDestinationDefinitionReadSchema),
})

export type PrivateDestinationDefinitionReadList = z.infer<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const PrivateSourceDefinitionReadSchema = z.object({
  granted: z.boolean(),
  sourceDefinition: SourceDefinitionReadSchema,
})

export type PrivateSourceDefinitionRead = z.infer<typeof PrivateSourceDefinitionReadSchema>

export const PrivateSourceDefinitionReadListSchema = z.object({
  sourceDefinitions: z.array(PrivateSourceDefinitionReadSchema),
})

export type PrivateSourceDefinitionReadList = z.infer<typeof PrivateSourceDefinitionReadListSchema>

export const SaveAttemptSyncConfigRequestBodySchema = z.object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBody = z.infer<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const SaveStatsRequestBodySchema = z.object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  stats: AttemptStatsSchema,
  streamStats: z.array(AttemptStreamStatsSchema).exactOptional(),
})

export type SaveStatsRequestBody = z.infer<typeof SaveStatsRequestBodySchema>

export const SchemaChangeSchema = z.enum(['no_change', 'non_breaking', 'breaking'])

export type SchemaChange = z.infer<typeof SchemaChangeSchema>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: z.any(),
})

export type SetInstancewideDestinationOauthParamsRequestBody = z.infer<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const SetInstancewideSourceOauthParamsRequestBodySchema = z.object({
  params: z.any(),
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SetInstancewideSourceOauthParamsRequestBody = z.infer<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const WorkflowIdSchema = z.string()

export type WorkflowId = z.infer<typeof WorkflowIdSchema>

export const SetWorkflowInAttemptRequestBodySchema = z.object({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  processingTaskQueue: z.string().default('').exactOptional(),
  workflowId: WorkflowIdSchema,
})

export type SetWorkflowInAttemptRequestBody = z.infer<typeof SetWorkflowInAttemptRequestBodySchema>

export const SlugRequestBodySchema = z.object({ slug: z.string() })

export type SlugRequestBody = z.infer<typeof SlugRequestBodySchema>

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecification = z.infer<typeof SourceAuthSpecificationSchema>

export const SourceCloneConfigurationSchema = z.object({
  connectionConfiguration: SourceConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
})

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

export type SourceCloneRequestBody = z.infer<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = z.object({
  connectionConfiguration: SourceConfigurationSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfig = z.infer<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = z.object({
  connectionConfiguration: SourceConfigurationSchema,
  name: z.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCreate = z.infer<typeof SourceCreateSchema>

export const SourceDefinitionIdRequestBodySchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBody = z.infer<typeof SourceDefinitionIdRequestBodySchema>

export const SourceDefinitionIdWithWorkspaceIdSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceId = z.infer<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const SourceDefinitionReadListSchema = z.object({
  sourceDefinitions: z.array(SourceDefinitionReadSchema),
})

export type SourceDefinitionReadList = z.infer<typeof SourceDefinitionReadListSchema>

export const SourceDefinitionSpecificationSchema = z
  .object({})
  .meta({
    description:
      'The specification for what values are required to configure the sourceDefinition.',
    examples: [{ user: { type: 'string' } }],
  })

export type SourceDefinitionSpecification = z.infer<typeof SourceDefinitionSpecificationSchema>

export const SourceDefinitionSpecificationReadSchema = z.object({
  advancedAuth: AdvancedAuthSchema.exactOptional(),
  authSpecification: AuthSpecificationSchema.exactOptional(),
  connectionSpecification: SourceDefinitionSpecificationSchema.exactOptional(),
  documentationUrl: z.string().exactOptional(),
  jobInfo: SynchronousJobReadSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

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

export type SourceDiscoverSchemaRead = z.infer<typeof SourceDiscoverSchemaReadSchema>

export const SourceDiscoverSchemaRequestBodySchema = z.object({
  connectionId: z.uuid().exactOptional(),
  disable_cache: z.boolean().exactOptional(),
  notifySchemaChange: z.boolean().exactOptional(),
  sourceId: SourceIdSchema,
})

export type SourceDiscoverSchemaRequestBody = z.infer<typeof SourceDiscoverSchemaRequestBodySchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = z
  .object({
    catalog: AirbyteCatalogSchema,
    configurationHash: z.string().exactOptional(),
    connectorVersion: z.string().exactOptional(),
    sourceId: SourceIdSchema.exactOptional(),
  })
  .meta({ description: 'to write this requested object to database.' })

export type SourceDiscoverSchemaWriteRequestBody = z.infer<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const SourceIdRequestBodySchema = z.object({ sourceId: SourceIdSchema })

export type SourceIdRequestBody = z.infer<typeof SourceIdRequestBodySchema>

export const SourceOauthConsentRequestSchema = z.object({
  oAuthInputConfiguration: OAuthConfigurationSchema.exactOptional(),
  redirectUrl: z
    .string()
    .meta({ description: 'The url to redirect to after getting the user consent' }),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema,
})

export type SourceOauthConsentRequest = z.infer<typeof SourceOauthConsentRequestSchema>

export const SourceReadSchema = z.object({
  connectionConfiguration: SourceConfigurationSchema,
  icon: z.string().exactOptional(),
  name: z.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: z.string(),
  workspaceId: WorkspaceIdSchema,
})

export type SourceRead = z.infer<typeof SourceReadSchema>

export const SourceReadListSchema = z.object({ sources: z.array(SourceReadSchema) })

export type SourceReadList = z.infer<typeof SourceReadListSchema>

export const SourceSnippetReadSchema = z.object({
  icon: z.string().exactOptional(),
  name: z.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: z.string(),
})

export type SourceSnippetRead = z.infer<typeof SourceSnippetReadSchema>

export const SourceUpdateSchema = z.object({
  connectionConfiguration: SourceConfigurationSchema,
  name: z.string(),
  sourceId: SourceIdSchema,
})

export type SourceUpdate = z.infer<typeof SourceUpdateSchema>

export const UploadReadSchema = z.object({
  resourceId: ResourceIdSchema.exactOptional(),
  status: z.enum(['succeeded', 'failed']),
})

export type UploadRead = z.infer<typeof UploadReadSchema>

export const WebBackendCheckUpdatesReadSchema = z
  .object({ destinationDefinitions: z.int(), sourceDefinitions: z.int() })
  .meta({ description: 'Summary of source and destination definitions that could be updated' })

export type WebBackendCheckUpdatesRead = z.infer<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendConnectionCreateSchema = z.object({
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

export type WebBackendConnectionListItem = z.infer<typeof WebBackendConnectionListItemSchema>

export const WebBackendConnectionListRequestBodySchema = z.object({
  destinationId: z.array(DestinationIdSchema).exactOptional(),
  sourceId: z.array(SourceIdSchema).exactOptional(),
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendConnectionListRequestBody = z.infer<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionReadSchema = z.object({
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

export type WebBackendConnectionRead = z.infer<typeof WebBackendConnectionReadSchema>

export const WebBackendConnectionReadListSchema = z.object({
  connections: z.array(WebBackendConnectionListItemSchema),
})

export type WebBackendConnectionReadList = z.infer<typeof WebBackendConnectionReadListSchema>

export const WebBackendConnectionRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  withRefreshedCatalog: z.boolean().exactOptional(),
})

export type WebBackendConnectionRequestBody = z.infer<typeof WebBackendConnectionRequestBodySchema>

export const WebBackendOperationCreateOrUpdateSchema = z.object({
  name: z.string(),
  operationId: OperationIdSchema.exactOptional(),
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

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

export type WebBackendConnectionUpdate = z.infer<typeof WebBackendConnectionUpdateSchema>

export const WebBackendGeographiesListResultSchema = z.object({
  geographies: z.array(GeographySchema),
})

export type WebBackendGeographiesListResult = z.infer<typeof WebBackendGeographiesListResultSchema>

export const WebBackendWorkspaceStateSchema = z.object({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceState = z.infer<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = z.object({
  hasConnections: z.boolean(),
  hasDestinations: z.boolean(),
  hasSources: z.boolean(),
})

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

export type WebhookConfigRead = z.infer<typeof WebhookConfigReadSchema>

export const WebhookConfigWriteSchema = z.object({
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

export type WebhookConfigWrite = z.infer<typeof WebhookConfigWriteSchema>

export const WorkspaceCreateSchema = z.object({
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

export type WorkspaceCreate = z.infer<typeof WorkspaceCreateSchema>

export const WorkspaceGiveFeedbackSchema = z.object({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedback = z.infer<typeof WorkspaceGiveFeedbackSchema>

export const WorkspaceIdRequestBodySchema = z.object({ workspaceId: WorkspaceIdSchema })

export type WorkspaceIdRequestBody = z.infer<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceReadSchema = z.object({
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

export type WorkspaceRead = z.infer<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = z.object({ workspaces: z.array(WorkspaceReadSchema) })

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

export type WorkspaceUpdate = z.infer<typeof WorkspaceUpdateSchema>

export const WorkspaceUpdateNameSchema = z.object({
  name: z.string(),
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceUpdateName = z.infer<typeof WorkspaceUpdateNameSchema>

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
  json: SaveStatsRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptSaveSyncConfigHandler = defineHandler({
  json: SaveAttemptSyncConfigRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptSetWorkflowInAttemptHandler = defineHandler({
  json: SetWorkflowInAttemptRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1ConnectionsCreateHandler = defineHandler({
  json: ConnectionCreateSchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsDeleteHandler = defineHandler({ json: ConnectionIdRequestBodySchema })

export const postV1ConnectionsGetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsListHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsListAllHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsResetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsSearchHandler = defineHandler({
  json: ConnectionSearchSchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsSyncHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsUpdateHandler = defineHandler({
  json: ConnectionUpdateSchema,
  response: ConnectionReadSchema,
})

export const postV1DestinationDefinitionSpecificationsGetHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
  response: DestinationDefinitionSpecificationReadSchema,
})

export const postV1DestinationDefinitionsCreateCustomHandler = defineHandler({
  json: CustomDestinationDefinitionCreateSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsDeleteHandler = defineHandler({
  json: DestinationDefinitionIdRequestBodySchema,
})

export const postV1DestinationDefinitionsGetHandler = defineHandler({
  json: DestinationDefinitionIdRequestBodySchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGetForWorkspaceHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGrantDefinitionHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
  response: PrivateDestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsListHandler = defineHandler({
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListForWorkspaceHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListLatestHandler = defineHandler({
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListPrivateHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: PrivateDestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsRevokeDefinitionHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
})

export const postV1DestinationDefinitionsUpdateHandler = defineHandler({
  json: DestinationDefinitionUpdateSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationOauthsCompleteOauthHandler = defineHandler({
  json: CompleteDestinationOAuthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1DestinationOauthsGetConsentUrlHandler = defineHandler({
  json: DestinationOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1DestinationOauthsOauthParamsCreateHandler = defineHandler({
  json: SetInstancewideDestinationOauthParamsRequestBodySchema,
})

export const postV1DestinationsCheckConnectionHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: CheckConnectionReadSchema,
})

export const postV1DestinationsCheckConnectionForUpdateHandler = defineHandler({
  json: DestinationUpdateSchema,
  response: CheckConnectionReadSchema,
})

export const postV1DestinationsCloneHandler = defineHandler({
  json: DestinationCloneRequestBodySchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsCreateHandler = defineHandler({
  json: DestinationCreateSchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsDeleteHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
})

export const postV1DestinationsGetHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsListHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsSearchHandler = defineHandler({
  json: DestinationSearchSchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsUpdateHandler = defineHandler({
  json: DestinationUpdateSchema,
  response: DestinationReadSchema,
})

export const getV1HealthHandler = defineHandler({ response: HealthCheckReadSchema })

export const postV1JobsCancelHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetDebugInfoHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobDebugInfoReadSchema,
})

export const postV1JobsGetLastReplicationJobHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobOptionalReadSchema,
})

export const postV1JobsGetLightHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoLightReadSchema,
})

export const postV1JobsGetNormalizationStatusHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: AttemptNormalizationStatusReadListSchema,
})

export const postV1JobsListHandler = defineHandler({
  json: JobListRequestBodySchema,
  response: JobReadListSchema,
})

export const postV1LogsGetHandler = defineHandler({ json: LogsRequestBodySchema })

export const postV1NotificationsTryHandler = defineHandler({
  json: NotificationSchema,
  response: NotificationReadSchema,
})

export const getV1OpenapiHandler = defineHandler({})

export const postV1OperationsCheckHandler = defineHandler({
  json: OperatorConfigurationSchema,
  response: CheckOperationReadSchema,
})

export const postV1OperationsCreateHandler = defineHandler({
  json: OperationCreateSchema,
  response: OperationReadSchema,
})

export const postV1OperationsDeleteHandler = defineHandler({ json: OperationIdRequestBodySchema })

export const postV1OperationsGetHandler = defineHandler({
  json: OperationIdRequestBodySchema,
  response: OperationReadSchema,
})

export const postV1OperationsListHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: OperationReadListSchema,
})

export const postV1OperationsUpdateHandler = defineHandler({
  json: OperationUpdateSchema,
  response: OperationReadSchema,
})

export const postV1SchedulerDestinationsCheckConnectionHandler = defineHandler({
  json: DestinationCoreConfigSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SchedulerSourcesCheckConnectionHandler = defineHandler({
  json: SourceCoreConfigSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SchedulerSourcesDiscoverSchemaHandler = defineHandler({
  json: SourceCoreConfigSchema,
  response: SourceDiscoverSchemaReadSchema,
})

export const postV1SourceDefinitionSpecificationsGetHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
  response: SourceDefinitionSpecificationReadSchema,
})

export const postV1SourceDefinitionsCreateCustomHandler = defineHandler({
  json: CustomSourceDefinitionCreateSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsDeleteHandler = defineHandler({
  json: SourceDefinitionIdRequestBodySchema,
})

export const postV1SourceDefinitionsGetHandler = defineHandler({
  json: SourceDefinitionIdRequestBodySchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGetForWorkspaceHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGrantDefinitionHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
  response: PrivateSourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsListHandler = defineHandler({
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListForWorkspaceHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListLatestHandler = defineHandler({
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListPrivateHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: PrivateSourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsRevokeDefinitionHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
})

export const postV1SourceDefinitionsUpdateHandler = defineHandler({
  json: SourceDefinitionUpdateSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceOauthsCompleteOauthHandler = defineHandler({
  json: CompleteSourceOauthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1SourceOauthsGetConsentUrlHandler = defineHandler({
  json: SourceOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1SourceOauthsOauthParamsCreateHandler = defineHandler({
  json: SetInstancewideSourceOauthParamsRequestBodySchema,
})

export const postV1SourcesCheckConnectionHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourcesCheckConnectionForUpdateHandler = defineHandler({
  json: SourceUpdateSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourcesCloneHandler = defineHandler({
  json: SourceCloneRequestBodySchema,
  response: SourceReadSchema,
})

export const postV1SourcesCreateHandler = defineHandler({
  json: SourceCreateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesDeleteHandler = defineHandler({ json: SourceIdRequestBodySchema })

export const postV1SourcesDiscoverSchemaHandler = defineHandler({
  json: SourceDiscoverSchemaRequestBodySchema,
  response: SourceDiscoverSchemaReadSchema,
})

export const postV1SourcesGetHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: SourceReadSchema,
})

export const postV1SourcesListHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: SourceReadListSchema,
})

export const postV1SourcesMostRecentSourceActorCatalogHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: ActorCatalogWithUpdatedAtSchema,
})

export const postV1SourcesSearchHandler = defineHandler({
  json: SourceSearchSchema,
  response: SourceReadListSchema,
})

export const postV1SourcesUpdateHandler = defineHandler({
  json: SourceUpdateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesWriteDiscoverCatalogResultHandler = defineHandler({
  json: SourceDiscoverSchemaWriteRequestBodySchema,
  response: DiscoverCatalogResultSchema,
})

export const postV1StateCreateOrUpdateHandler = defineHandler({
  json: ConnectionStateCreateOrUpdateSchema,
  response: ConnectionStateSchema,
})

export const postV1StateGetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionStateSchema,
})

export const postV1WebBackendCheckUpdatesHandler = defineHandler({
  response: WebBackendCheckUpdatesReadSchema,
})

export const postV1WebBackendConnectionsCreateHandler = defineHandler({
  json: WebBackendConnectionCreateSchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendConnectionsGetHandler = defineHandler({
  json: WebBackendConnectionRequestBodySchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendConnectionsListHandler = defineHandler({
  json: WebBackendConnectionListRequestBodySchema,
  response: WebBackendConnectionReadListSchema,
})

export const postV1WebBackendConnectionsUpdateHandler = defineHandler({
  json: WebBackendConnectionUpdateSchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendGeographiesListHandler = defineHandler({
  response: WebBackendGeographiesListResultSchema,
})

export const postV1WebBackendStateGetTypeHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionStateTypeSchema,
})

export const postV1WebBackendWorkspaceStateHandler = defineHandler({
  json: WebBackendWorkspaceStateSchema,
  response: WebBackendWorkspaceStateResultSchema,
})

export const postV1WorkspacesCreateHandler = defineHandler({
  json: WorkspaceCreateSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesDeleteHandler = defineHandler({ json: WorkspaceIdRequestBodySchema })

export const postV1WorkspacesGetHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetByConnectionIdHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetBySlugHandler = defineHandler({
  json: SlugRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesListHandler = defineHandler({ response: WorkspaceReadListSchema })

export const postV1WorkspacesTagFeedbackStatusAsDoneHandler = defineHandler({
  json: WorkspaceGiveFeedbackSchema,
})

export const postV1WorkspacesUpdateHandler = defineHandler({
  json: WorkspaceUpdateSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesUpdateNameHandler = defineHandler({
  json: WorkspaceUpdateNameSchema,
  response: WorkspaceReadSchema,
})
