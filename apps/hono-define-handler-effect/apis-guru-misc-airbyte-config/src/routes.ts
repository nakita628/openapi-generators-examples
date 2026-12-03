import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActorCatalogWithUpdatedAtSchema = Schema.Struct({
  catalog: Schema.optionalKey(Schema.Struct({})),
  updatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  description: 'A source actor catalog with the timestamp it was mostly recently updated',
})

export type ActorCatalogWithUpdatedAt = Schema.Schema.Type<typeof ActorCatalogWithUpdatedAtSchema>

export const ResourceRequirementsSchema = Schema.Struct({
  cpu_limit: Schema.optionalKey(Schema.String),
  cpu_request: Schema.optionalKey(Schema.String),
  memory_limit: Schema.optionalKey(Schema.String),
  memory_request: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'optional resource requirements to run workers (blank for unbounded allocations)',
})

export type ResourceRequirements = Schema.Schema.Type<typeof ResourceRequirementsSchema>

export const JobTypeSchema = Schema.Literals([
  'get_spec',
  'check_connection',
  'discover_schema',
  'sync',
  'reset_connection',
  'connection_updater',
  'replicate',
]).annotate({
  description: 'enum that describes the different types of jobs that the platform runs.',
})

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = Schema.StructWithRest(
  Schema.Struct({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['jobType', 'resourceRequirements'].includes(key)),
    ),
  )
  .annotate({
    description:
      'sets resource requirements for a specific job type for an actor definition. these values override the default, if both are set.',
  })

export type JobTypeResourceLimit = Schema.Schema.Type<typeof JobTypeResourceLimitSchema>

export const ActorDefinitionResourceRequirementsSchema = Schema.StructWithRest(
  Schema.Struct({
    default: Schema.optionalKey(ResourceRequirementsSchema),
    jobSpecific: Schema.optionalKey(Schema.Array(JobTypeResourceLimitSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['default', 'jobSpecific'].includes(key)),
    ),
  )
  .annotate({
    description:
      'actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  })

export type ActorDefinitionResourceRequirements = Schema.Schema.Type<
  typeof ActorDefinitionResourceRequirementsSchema
>

export const OAuthConfigurationSchema = Schema.Unknown.annotate({
  description:
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
})

export type OAuthConfiguration = Schema.Schema.Type<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = Schema.Struct({
  completeOAuthOutputSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
    }),
  ),
  completeOAuthServerInputSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
    }),
  ),
  completeOAuthServerOutputSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
    }),
  ),
  oauthUserInputFromConnectorConfigSpecification: Schema.optionalKey(
    OAuthConfigurationSchema.annotate({
      description:
        "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
    }),
  ),
})

export type OAuthConfigSpecification = Schema.Schema.Type<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = Schema.Struct({
  authFlowType: Schema.optionalKey(Schema.Literals(['oauth2.0', 'oauth1.0'])),
  oauthConfigSpecification: Schema.optionalKey(OAuthConfigSpecificationSchema),
  predicateKey: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
    }),
  ),
  predicateValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
    }),
  ),
})

export type AdvancedAuth = Schema.Schema.Type<typeof AdvancedAuthSchema>

export const AirbyteArchiveSchema = Schema.instanceOf(File).annotate({
  description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
})

export type AirbyteArchive = Schema.Schema.Type<typeof AirbyteArchiveSchema>

export const DestinationSyncModeSchema = Schema.Literals(['append', 'overwrite', 'append_dedup'])

export type DestinationSyncMode = Schema.Schema.Type<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = Schema.Struct({
  fieldPath: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
})

export type SelectedFieldInfo = Schema.Schema.Type<typeof SelectedFieldInfoSchema>

export const SyncModeSchema = Schema.Literals(['full_refresh', 'incremental'])

export type SyncMode = Schema.Schema.Type<typeof SyncModeSchema>

export const AirbyteStreamConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    aliasName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Alias name to the stream to be used in the destination',
      }),
    ),
    cursorField: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      }),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    fieldSelectionEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      }),
    ),
    primaryKey: Schema.optionalKey(
      Schema.Array(Schema.Array(Schema.String)).annotate({
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      }),
    ),
    selected: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      }),
    ),
    selectedFields: Schema.optionalKey(
      Schema.Array(SelectedFieldInfoSchema).annotate({
        description:
          'Paths to the fields that will be included in the configured catalog. This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
      }),
    ),
    suggested: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Does the connector suggest that this stream be enabled by default?',
      }),
    ),
    syncMode: SyncModeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'aliasName',
          'cursorField',
          'destinationSyncMode',
          'fieldSelectionEnabled',
          'primaryKey',
          'selected',
          'selectedFields',
          'suggested',
          'syncMode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'the mutable part of the stream to configure the destination' })

export type AirbyteStreamConfiguration = Schema.Schema.Type<typeof AirbyteStreamConfigurationSchema>

export const StreamJsonSchemaSchema = Schema.Struct({}).annotate({
  description: 'Stream schema using Json Schema specs.',
})

export type StreamJsonSchema = Schema.Schema.Type<typeof StreamJsonSchemaSchema>

export const AirbyteStreamSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultCursorField: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      }),
    ),
    jsonSchema: Schema.optionalKey(StreamJsonSchemaSchema),
    name: Schema.String.annotate({ description: "Stream's name." }),
    namespace: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      }),
    ),
    sourceDefinedCursor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      }),
    ),
    sourceDefinedPrimaryKey: Schema.optionalKey(
      Schema.Array(Schema.Array(Schema.String)).annotate({
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      }),
    ),
    supportedSyncModes: Schema.optionalKey(Schema.Array(SyncModeSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => ['json_schema'].every((key) => key in input)),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'defaultCursorField',
          'jsonSchema',
          'name',
          'namespace',
          'sourceDefinedCursor',
          'sourceDefinedPrimaryKey',
          'supportedSyncModes',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'the immutable schema defined by the source' })

export type AirbyteStream = Schema.Schema.Type<typeof AirbyteStreamSchema>

export const AirbyteStreamAndConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    config: Schema.optionalKey(AirbyteStreamConfigurationSchema),
    stream: Schema.optionalKey(AirbyteStreamSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['config', 'stream'].includes(key)),
    ),
  )
  .annotate({
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  })

export type AirbyteStreamAndConfiguration = Schema.Schema.Type<
  typeof AirbyteStreamAndConfigurationSchema
>

export const AirbyteCatalogSchema = Schema.Struct({
  streams: Schema.Array(AirbyteStreamAndConfigurationSchema),
}).annotate({ description: 'describes the available schema (catalog).' })

export type AirbyteCatalog = Schema.Schema.Type<typeof AirbyteCatalogSchema>

export const AttemptFailureOriginSchema = Schema.Literals([
  'source',
  'destination',
  'replication',
  'persistence',
  'normalization',
  'dbt',
  'airbyte_platform',
  'unknown',
]).annotate({
  description:
    'Indicates where the error originated. If not set, the origin of error is not well known.',
})

export type AttemptFailureOrigin = Schema.Schema.Type<typeof AttemptFailureOriginSchema>

export const AttemptFailureTypeSchema = Schema.Literals([
  'config_error',
  'system_error',
  'manual_cancellation',
  'refresh_schema',
]).annotate({
  description:
    'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
})

export type AttemptFailureType = Schema.Schema.Type<typeof AttemptFailureTypeSchema>

export const AttemptFailureReasonSchema = Schema.Struct({
  externalMessage: Schema.optionalKey(Schema.String),
  failureOrigin: Schema.optionalKey(AttemptFailureOriginSchema),
  failureType: Schema.optionalKey(AttemptFailureTypeSchema),
  internalMessage: Schema.optionalKey(Schema.String),
  retryable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
    }),
  ),
  stacktrace: Schema.optionalKey(Schema.String),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type AttemptFailureReason = Schema.Schema.Type<typeof AttemptFailureReasonSchema>

export const AttemptFailureSummarySchema = Schema.Struct({
  failures: Schema.Array(AttemptFailureReasonSchema),
  partialSuccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
    }),
  ),
})

export type AttemptFailureSummary = Schema.Schema.Type<typeof AttemptFailureSummarySchema>

export const AttemptStatusSchema = Schema.Literals(['running', 'failed', 'succeeded'])

export type AttemptStatus = Schema.Schema.Type<typeof AttemptStatusSchema>

export const AttemptStatsSchema = Schema.Struct({
  bytesEmitted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  estimatedBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  estimatedRecords: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  recordsCommitted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  recordsEmitted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  stateMessagesEmitted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AttemptStats = Schema.Schema.Type<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = Schema.Struct({
  stats: AttemptStatsSchema,
  streamName: Schema.String,
  streamNamespace: Schema.optionalKey(Schema.String),
})

export type AttemptStreamStats = Schema.Schema.Type<typeof AttemptStreamStatsSchema>

export const AttemptReadSchema = Schema.Struct({
  bytesSynced: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  endedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  failureSummary: Schema.optionalKey(AttemptFailureSummarySchema),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  recordsSynced: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: AttemptStatusSchema,
  streamStats: Schema.optionalKey(Schema.Array(AttemptStreamStatsSchema)),
  totalStats: Schema.optionalKey(AttemptStatsSchema),
  updatedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type AttemptRead = Schema.Schema.Type<typeof AttemptReadSchema>

export const LogReadSchema = Schema.Struct({ logLines: Schema.Array(Schema.String) })

export type LogRead = Schema.Schema.Type<typeof LogReadSchema>

export const AttemptInfoReadSchema = Schema.Struct({
  attempt: AttemptReadSchema,
  logs: LogReadSchema,
})

export type AttemptInfoRead = Schema.Schema.Type<typeof AttemptInfoReadSchema>

export const AttemptNumberSchema = Schema.Number.check(Schema.isInt32())

export type AttemptNumber = Schema.Schema.Type<typeof AttemptNumberSchema>

export const AttemptNormalizationStatusReadSchema = Schema.Struct({
  attemptNumber: Schema.optionalKey(AttemptNumberSchema),
  hasNormalizationFailed: Schema.optionalKey(Schema.Boolean),
  hasRecordsCommitted: Schema.optionalKey(Schema.Boolean),
  recordsCommitted: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AttemptNormalizationStatusRead = Schema.Schema.Type<
  typeof AttemptNormalizationStatusReadSchema
>

export const AttemptNormalizationStatusReadListSchema = Schema.Struct({
  attemptNormalizationStatuses: Schema.optionalKey(
    Schema.Array(AttemptNormalizationStatusReadSchema),
  ),
})

export type AttemptNormalizationStatusReadList = Schema.Schema.Type<
  typeof AttemptNormalizationStatusReadListSchema
>

export const DestinationConfigurationSchema = Schema.Unknown.annotate({
  description:
    'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  jsonSchemaExamples: [{ user: 'charles' }],
})

export type DestinationConfiguration = Schema.Schema.Type<typeof DestinationConfigurationSchema>

export const SourceConfigurationSchema = Schema.Unknown.annotate({
  description:
    'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  jsonSchemaExamples: [{ user: 'charles' }],
})

export type SourceConfiguration = Schema.Schema.Type<typeof SourceConfigurationSchema>

export const ConnectionIdSchema = Schema.String.check(Schema.isUUID())

export type ConnectionId = Schema.Schema.Type<typeof ConnectionIdSchema>

export const StateBlobSchema = Schema.Struct({})

export type StateBlob = Schema.Schema.Type<typeof StateBlobSchema>

export const StreamDescriptorSchema = Schema.Struct({
  name: Schema.String,
  namespace: Schema.optionalKey(Schema.String),
})

export type StreamDescriptor = Schema.Schema.Type<typeof StreamDescriptorSchema>

export const StreamStateSchema = Schema.Struct({
  streamDescriptor: StreamDescriptorSchema,
  streamState: Schema.optionalKey(StateBlobSchema),
})

export type StreamState = Schema.Schema.Type<typeof StreamStateSchema>

export const GlobalStateSchema = Schema.Struct({
  shared_state: Schema.optionalKey(StateBlobSchema),
  streamStates: Schema.Array(StreamStateSchema),
})

export type GlobalState = Schema.Schema.Type<typeof GlobalStateSchema>

export const ConnectionStateTypeSchema = Schema.Literals(['global', 'stream', 'legacy', 'not_set'])

export type ConnectionStateType = Schema.Schema.Type<typeof ConnectionStateTypeSchema>

export const ConnectionStateSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  globalState: Schema.optionalKey(GlobalStateSchema),
  state: Schema.optionalKey(StateBlobSchema),
  stateType: ConnectionStateTypeSchema,
  streamState: Schema.optionalKey(Schema.Array(StreamStateSchema)),
}).annotate({
  description:
    'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
})

export type ConnectionState = Schema.Schema.Type<typeof ConnectionStateSchema>

export const AttemptSyncConfigSchema = Schema.Struct({
  destinationConfiguration: DestinationConfigurationSchema,
  sourceConfiguration: SourceConfigurationSchema,
  state: Schema.optionalKey(ConnectionStateSchema),
})

export type AttemptSyncConfig = Schema.Schema.Type<typeof AttemptSyncConfigSchema>

export const OAuth2SpecificationSchema = Schema.Struct({
  oauthFlowInitParameters: Schema.Array(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of strings denoting a pointer into the rootObject for where to find this property',
    }),
  ).annotate({
    description:
      "Pointers to the fields in the rootObject needed to obtain the initial refresh/access tokens for the OAuth flow. Each inner array represents the path in the rootObject of the referenced field. For example. Assume the rootObject contains params 'app_secret', 'app_id' which are needed to get the initial refresh token. If they are not nested in the rootObject, then the array would look like this [['app_secret'], ['app_id']] If they are nested inside an object called 'auth_params' then this array would be [['auth_params', 'app_secret'], ['auth_params', 'app_id']]",
  }),
  oauthFlowOutputParameters: Schema.Array(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of strings denoting a pointer into the rootObject for where to find this property',
    }),
  ).annotate({
    description:
      'Pointers to the fields in the rootObject which can be populated from successfully completing the oauth flow using the init parameters. This is typically a refresh/access token. Each inner array represents the path in the rootObject of the referenced field.',
  }),
  rootObject: Schema.Array(Schema.Unknown).annotate({
    description:
      "A list of strings representing a pointer to the root object which contains any oauth parameters in the ConnectorSpecification.\nExamples:\nif oauth parameters were contained inside the top level, rootObject=[] If they were nested inside another object {'credentials': {'app_id' etc...}, rootObject=['credentials'] If they were inside a oneOf {'switch': {oneOf: [{client_id...}, {non_oauth_param]}},  rootObject=['switch', 0] ",
    jsonSchemaExamples: [['path', 1]],
  }),
}).annotate({
  description: "An object containing any metadata needed to describe this connector's Oauth flow",
})

export type OAuth2Specification = Schema.Schema.Type<typeof OAuth2SpecificationSchema>

export const AuthSpecificationSchema = Schema.Struct({
  auth_type: Schema.optionalKey(Schema.Literal('oauth2.0')),
  oauth2Specification: Schema.optionalKey(OAuth2SpecificationSchema),
})

export type AuthSpecification = Schema.Schema.Type<typeof AuthSpecificationSchema>

export const FieldSchemaSchema = Schema.Struct({}).annotate({
  description: 'JSONSchema representation of the field',
})

export type FieldSchema = Schema.Schema.Type<typeof FieldSchemaSchema>

export const FieldAddSchema = Schema.Struct({ schema: Schema.optionalKey(FieldSchemaSchema) })

export type FieldAdd = Schema.Schema.Type<typeof FieldAddSchema>

export const FieldNameSchema = Schema.Array(Schema.String).annotate({
  description: 'A field name is a list of strings that form the path to the field.',
})

export type FieldName = Schema.Schema.Type<typeof FieldNameSchema>

export const FieldRemoveSchema = Schema.Struct({ schema: Schema.optionalKey(FieldSchemaSchema) })

export type FieldRemove = Schema.Schema.Type<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = Schema.Struct({
  newSchema: FieldSchemaSchema,
  oldSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdate = Schema.Schema.Type<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = Schema.Struct({
  addField: Schema.optionalKey(FieldAddSchema),
  breaking: Schema.Boolean,
  fieldName: FieldNameSchema,
  removeField: Schema.optionalKey(FieldRemoveSchema),
  transformType: Schema.Literals(['add_field', 'remove_field', 'update_field_schema']),
  updateFieldSchema: Schema.optionalKey(FieldSchemaUpdateSchema),
}).annotate({ description: 'Describes the difference between two Streams.' })

export type FieldTransform = Schema.Schema.Type<typeof FieldTransformSchema>

export const StreamTransformSchema = Schema.Struct({
  streamDescriptor: StreamDescriptorSchema,
  transformType: Schema.Literals(['add_stream', 'remove_stream', 'update_stream']),
  updateStream: Schema.optionalKey(
    Schema.Array(FieldTransformSchema).annotate({
      description: 'list of field transformations. order does not matter.',
    }),
  ),
})

export type StreamTransform = Schema.Schema.Type<typeof StreamTransformSchema>

export const CatalogDiffSchema = Schema.Struct({
  transforms: Schema.Array(StreamTransformSchema).annotate({
    description: 'list of stream transformations. order does not matter.',
  }),
}).annotate({ description: 'Describes the difference between two Airbyte catalogs.' })

export type CatalogDiff = Schema.Schema.Type<typeof CatalogDiffSchema>

export const JobConfigTypeSchema = Schema.Literals([
  'check_connection_source',
  'check_connection_destination',
  'discover_schema',
  'get_spec',
  'sync',
  'reset_connection',
])

export type JobConfigType = Schema.Schema.Type<typeof JobConfigTypeSchema>

export const SynchronousJobReadSchema = Schema.Struct({
  configId: Schema.optionalKey(
    Schema.String.annotate({ description: 'only present if a config id was provided.' }),
  ),
  configType: JobConfigTypeSchema,
  connectorConfigurationUpdated: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  endedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  id: Schema.String.check(Schema.isUUID()),
  logs: Schema.optionalKey(LogReadSchema),
  succeeded: Schema.Boolean,
})

export type SynchronousJobRead = Schema.Schema.Type<typeof SynchronousJobReadSchema>

export const CheckConnectionReadSchema = Schema.Struct({
  jobInfo: SynchronousJobReadSchema,
  message: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['succeeded', 'failed']),
})

export type CheckConnectionRead = Schema.Schema.Type<typeof CheckConnectionReadSchema>

export const CheckOperationReadSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['succeeded', 'failed']),
})

export type CheckOperationRead = Schema.Schema.Type<typeof CheckOperationReadSchema>

export const DestinationDefinitionIdSchema = Schema.String.check(Schema.isUUID())

export type DestinationDefinitionId = Schema.Schema.Type<typeof DestinationDefinitionIdSchema>

export const DestinationIdSchema = Schema.String.check(Schema.isUUID())

export type DestinationId = Schema.Schema.Type<typeof DestinationIdSchema>

export const WorkspaceIdSchema = Schema.String.check(Schema.isUUID())

export type WorkspaceId = Schema.Schema.Type<typeof WorkspaceIdSchema>

export const CompleteDestinationOAuthRequestSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: Schema.optionalKey(DestinationIdSchema),
  oAuthInputConfiguration: Schema.optionalKey(OAuthConfigurationSchema),
  queryParams: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  workspaceId: WorkspaceIdSchema,
})

export type CompleteDestinationOAuthRequest = Schema.Schema.Type<
  typeof CompleteDestinationOAuthRequestSchema
>

export const CompleteOAuthResponseSchema = Schema.Unknown

export type CompleteOAuthResponse = Schema.Schema.Type<typeof CompleteOAuthResponseSchema>

export const SourceDefinitionIdSchema = Schema.String.check(Schema.isUUID())

export type SourceDefinitionId = Schema.Schema.Type<typeof SourceDefinitionIdSchema>

export const SourceIdSchema = Schema.String.check(Schema.isUUID())

export type SourceId = Schema.Schema.Type<typeof SourceIdSchema>

export const CompleteSourceOauthRequestSchema = Schema.Struct({
  oAuthInputConfiguration: Schema.optionalKey(OAuthConfigurationSchema),
  queryParams: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: Schema.optionalKey(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type CompleteSourceOauthRequest = Schema.Schema.Type<typeof CompleteSourceOauthRequestSchema>

export const GeographySchema = Schema.Literals(['auto', 'us', 'eu'])

export type Geography = Schema.Schema.Type<typeof GeographySchema>

export const NamespaceDefinitionTypeSchema = Schema.Literals([
  'source',
  'destination',
  'customformat',
]).annotate({ description: 'Method used for computing final namespace in destination' })

export type NamespaceDefinitionType = Schema.Schema.Type<typeof NamespaceDefinitionTypeSchema>

export const NonBreakingChangesPreferenceSchema = Schema.Literals(['ignore', 'disable'])

export type NonBreakingChangesPreference = Schema.Schema.Type<
  typeof NonBreakingChangesPreferenceSchema
>

export const OperationIdSchema = Schema.String.check(Schema.isUUID())

export type OperationId = Schema.Schema.Type<typeof OperationIdSchema>

export const ConnectionScheduleSchema = Schema.Struct({
  timeUnit: Schema.Literals(['minutes', 'hours', 'days', 'weeks', 'months']),
  units: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
}).annotate({ description: 'if null, then no schedule is set.' })

export type ConnectionSchedule = Schema.Schema.Type<typeof ConnectionScheduleSchema>

export const ConnectionScheduleDataSchema = Schema.Struct({
  basicSchedule: Schema.optionalKey(
    Schema.Struct({
      timeUnit: Schema.Literals(['minutes', 'hours', 'days', 'weeks', 'months']),
      units: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    }),
  ),
  cron: Schema.optionalKey(
    Schema.Struct({ cronExpression: Schema.String, cronTimeZone: Schema.String }),
  ),
}).annotate({
  description: 'schedule for when the the connection should run, per the schedule type',
})

export type ConnectionScheduleData = Schema.Schema.Type<typeof ConnectionScheduleDataSchema>

export const ConnectionScheduleTypeSchema = Schema.Literals(['manual', 'basic', 'cron']).annotate({
  description: 'determine how the schedule data should be interpreted',
})

export type ConnectionScheduleType = Schema.Schema.Type<typeof ConnectionScheduleTypeSchema>

export const ConnectionStatusSchema = Schema.Literals([
  'active',
  'inactive',
  'deprecated',
]).annotate({
  description:
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. the schema field describes the elements of the schema that will be synced.',
})

export type ConnectionStatus = Schema.Schema.Type<typeof ConnectionStatusSchema>

export const ConnectionCreateSchema = Schema.Struct({
  destinationId: DestinationIdSchema,
  geography: Schema.optionalKey(GeographySchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional name of the connection' }),
  ),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
})

export type ConnectionCreate = Schema.Schema.Type<typeof ConnectionCreateSchema>

export const ConnectionIdRequestBodySchema = Schema.Struct({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBody = Schema.Schema.Type<typeof ConnectionIdRequestBodySchema>

export const ConnectionReadSchema = Schema.Struct({
  breakingChange: Schema.Boolean,
  connectionId: ConnectionIdSchema,
  destinationId: DestinationIdSchema,
  geography: Schema.optionalKey(GeographySchema),
  name: Schema.String,
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export type ConnectionRead = Schema.Schema.Type<typeof ConnectionReadSchema>

export const ConnectionReadListSchema = Schema.Struct({
  connections: Schema.Array(ConnectionReadSchema),
})

export type ConnectionReadList = Schema.Schema.Type<typeof ConnectionReadListSchema>

export const DestinationSearchSchema = Schema.Struct({
  connectionConfiguration: Schema.optionalKey(DestinationConfigurationSchema),
  destinationDefinitionId: Schema.optionalKey(DestinationDefinitionIdSchema),
  destinationId: Schema.optionalKey(DestinationIdSchema),
  destinationName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
})

export type DestinationSearch = Schema.Schema.Type<typeof DestinationSearchSchema>

export const SourceSearchSchema = Schema.Struct({
  connectionConfiguration: Schema.optionalKey(SourceConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
  sourceDefinitionId: Schema.optionalKey(SourceDefinitionIdSchema),
  sourceId: Schema.optionalKey(SourceIdSchema),
  sourceName: Schema.optionalKey(Schema.String),
  workspaceId: Schema.optionalKey(WorkspaceIdSchema),
})

export type SourceSearch = Schema.Schema.Type<typeof SourceSearchSchema>

export const ConnectionSearchSchema = Schema.Struct({
  connectionId: Schema.optionalKey(ConnectionIdSchema),
  destination: Schema.optionalKey(DestinationSearchSchema),
  destinationId: Schema.optionalKey(DestinationIdSchema),
  name: Schema.optionalKey(Schema.String),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  source: Schema.optionalKey(SourceSearchSchema),
  sourceId: Schema.optionalKey(SourceIdSchema),
  status: Schema.optionalKey(ConnectionStatusSchema),
})

export type ConnectionSearch = Schema.Schema.Type<typeof ConnectionSearchSchema>

export const ConnectionStateCreateOrUpdateSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdate = Schema.Schema.Type<
  typeof ConnectionStateCreateOrUpdateSchema
>

export const ConnectionUpdateSchema = Schema.Struct({
  breakingChange: Schema.optionalKey(Schema.Boolean),
  connectionId: ConnectionIdSchema,
  geography: Schema.optionalKey(GeographySchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name that will be set to this connection' }),
  ),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(ConnectionStatusSchema),
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
}).annotate({
  description:
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
})

export type ConnectionUpdate = Schema.Schema.Type<typeof ConnectionUpdateSchema>

export const DestinationDefinitionCreateSchema = Schema.Struct({
  dockerImageTag: Schema.String,
  dockerRepository: Schema.String,
  documentationUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
  resourceRequirements: Schema.optionalKey(ActorDefinitionResourceRequirementsSchema),
})

export type DestinationDefinitionCreate = Schema.Schema.Type<
  typeof DestinationDefinitionCreateSchema
>

export const CustomDestinationDefinitionCreateSchema = Schema.Struct({
  destinationDefinition: DestinationDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomDestinationDefinitionCreate = Schema.Schema.Type<
  typeof CustomDestinationDefinitionCreateSchema
>

export const SourceDefinitionCreateSchema = Schema.Struct({
  dockerImageTag: Schema.String,
  dockerRepository: Schema.String,
  documentationUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
  resourceRequirements: Schema.optionalKey(ActorDefinitionResourceRequirementsSchema),
})

export type SourceDefinitionCreate = Schema.Schema.Type<typeof SourceDefinitionCreateSchema>

export const CustomSourceDefinitionCreateSchema = Schema.Struct({
  sourceDefinition: SourceDefinitionCreateSchema,
  workspaceId: WorkspaceIdSchema,
})

export type CustomSourceDefinitionCreate = Schema.Schema.Type<
  typeof CustomSourceDefinitionCreateSchema
>

export const CustomerIdSchema = Schema.String.check(Schema.isUUID())

export type CustomerId = Schema.Schema.Type<typeof CustomerIdSchema>

export const CustomerioNotificationConfigurationSchema = Schema.Struct({})

export type CustomerioNotificationConfiguration = Schema.Schema.Type<
  typeof CustomerioNotificationConfigurationSchema
>

export const DataTypeSchema = Schema.Literals(['string', 'number', 'boolean', 'object', 'array'])

export type DataType = Schema.Schema.Type<typeof DataTypeSchema>

export const DbMigrationStateSchema = Schema.Literals([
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

export type DbMigrationState = Schema.Schema.Type<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = Schema.Struct({
  migratedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  migratedBy: Schema.optionalKey(Schema.String),
  migrationDescription: Schema.String,
  migrationScript: Schema.optionalKey(Schema.String),
  migrationState: Schema.optionalKey(DbMigrationStateSchema),
  migrationType: Schema.String,
  migrationVersion: Schema.String,
})

export type DbMigrationRead = Schema.Schema.Type<typeof DbMigrationReadSchema>

export const DbMigrationExecutionReadSchema = Schema.Struct({
  executedMigrations: Schema.optionalKey(Schema.Array(DbMigrationReadSchema)),
  initialVersion: Schema.optionalKey(Schema.String),
  targetVersion: Schema.optionalKey(Schema.String),
})

export type DbMigrationExecutionRead = Schema.Schema.Type<typeof DbMigrationExecutionReadSchema>

export const DbMigrationReadListSchema = Schema.Struct({
  migrations: Schema.optionalKey(Schema.Array(DbMigrationReadSchema)),
})

export type DbMigrationReadList = Schema.Schema.Type<typeof DbMigrationReadListSchema>

export const DbMigrationRequestBodySchema = Schema.Struct({ database: Schema.String })

export type DbMigrationRequestBody = Schema.Schema.Type<typeof DbMigrationRequestBodySchema>

export const DestinationAuthSpecificationSchema = AuthSpecificationSchema

export type DestinationAuthSpecification = Schema.Schema.Type<
  typeof DestinationAuthSpecificationSchema
>

export const DestinationCloneConfigurationSchema = Schema.Struct({
  connectionConfiguration: Schema.optionalKey(DestinationConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
})

export type DestinationCloneConfiguration = Schema.Schema.Type<
  typeof DestinationCloneConfigurationSchema
>

export const DestinationCloneRequestBodySchema = Schema.Struct({
  destinationCloneId: DestinationIdSchema,
  destinationConfiguration: Schema.optionalKey(DestinationCloneConfigurationSchema),
}).annotate({
  description:
    'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
})

export type DestinationCloneRequestBody = Schema.Schema.Type<
  typeof DestinationCloneRequestBodySchema
>

export const DestinationCoreConfigSchema = Schema.Struct({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: Schema.optionalKey(DestinationIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfig = Schema.Schema.Type<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = Schema.Struct({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: Schema.String,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCreate = Schema.Schema.Type<typeof DestinationCreateSchema>

export const DestinationDefinitionIdRequestBodySchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBody = Schema.Schema.Type<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceId = Schema.Schema.Type<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const NormalizationDestinationDefinitionConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    normalizationIntegrationType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'a field indicating the type of integration dialect to use for normalization.',
      }),
    ),
    normalizationRepository: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'a field indicating the name of the repository to be used for normalization. If the value of the flag is NULL - normalization is not used.',
      }),
    ),
    normalizationTag: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'a field indicating the tag of the docker repository to be used for normalization.',
      }),
    ),
    supported: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'whether the destination definition supports normalization.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'normalizationIntegrationType',
          'normalizationRepository',
          'normalizationTag',
          'supported',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'describes a normalization config for destination definition' })

export type NormalizationDestinationDefinitionConfig = Schema.Schema.Type<
  typeof NormalizationDestinationDefinitionConfigSchema
>

export const ReleaseStageSchema = Schema.Literals([
  'alpha',
  'beta',
  'generally_available',
  'custom',
])

export type ReleaseStage = Schema.Schema.Type<typeof ReleaseStageSchema>

export const DestinationDefinitionReadSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: Schema.String,
  dockerRepository: Schema.String,
  documentationUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
  normalizationConfig: NormalizationDestinationDefinitionConfigSchema,
  protocolVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Airbyte Protocol version supported by the connector',
    }),
  ),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  releaseStage: Schema.optionalKey(ReleaseStageSchema),
  resourceRequirements: Schema.optionalKey(ActorDefinitionResourceRequirementsSchema),
  supportsDbt: Schema.Boolean.annotate({
    description:
      'an optional flag indicating whether DBT is used in the normalization. If the flag value is NULL - DBT is not used.',
  }),
})

export type DestinationDefinitionRead = Schema.Schema.Type<typeof DestinationDefinitionReadSchema>

export const DestinationDefinitionReadListSchema = Schema.Struct({
  destinationDefinitions: Schema.Array(DestinationDefinitionReadSchema),
})

export type DestinationDefinitionReadList = Schema.Schema.Type<
  typeof DestinationDefinitionReadListSchema
>

export const DestinationDefinitionSpecificationSchema = Schema.Unknown.annotate({
  description:
    'The specification for what values are required to configure the destinationDefinition.',
  jsonSchemaExamples: [{ user: { type: 'string' } }],
})

export type DestinationDefinitionSpecification = Schema.Schema.Type<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionSpecificationReadSchema = Schema.Struct({
  advancedAuth: Schema.optionalKey(AdvancedAuthSchema),
  authSpecification: Schema.optionalKey(AuthSpecificationSchema),
  connectionSpecification: Schema.optionalKey(DestinationDefinitionSpecificationSchema),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: Schema.optionalKey(Schema.String),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: Schema.optionalKey(Schema.Array(DestinationSyncModeSchema)),
})

export type DestinationDefinitionSpecificationRead = Schema.Schema.Type<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationDefinitionUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    dockerImageTag: Schema.optionalKey(Schema.String),
    resourceRequirements: Schema.optionalKey(ActorDefinitionResourceRequirementsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['dockerImageag'].every((key) => key in input)))

export type DestinationDefinitionUpdate = Schema.Schema.Type<
  typeof DestinationDefinitionUpdateSchema
>

export const DestinationIdRequestBodySchema = Schema.Struct({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBody = Schema.Schema.Type<typeof DestinationIdRequestBodySchema>

export const DestinationOauthConsentRequestSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: Schema.optionalKey(DestinationIdSchema),
  oAuthInputConfiguration: Schema.optionalKey(OAuthConfigurationSchema),
  redirectUrl: Schema.String.annotate({
    description: 'The url to redirect to after getting the user consent',
  }),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationOauthConsentRequest = Schema.Schema.Type<
  typeof DestinationOauthConsentRequestSchema
>

export const DestinationReadSchema = Schema.Struct({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: Schema.String,
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationRead = Schema.Schema.Type<typeof DestinationReadSchema>

export const DestinationReadListSchema = Schema.Struct({
  destinations: Schema.Array(DestinationReadSchema),
})

export type DestinationReadList = Schema.Schema.Type<typeof DestinationReadListSchema>

export const DestinationSnippetReadSchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  destinationName: Schema.String,
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
})

export type DestinationSnippetRead = Schema.Schema.Type<typeof DestinationSnippetReadSchema>

export const DestinationUpdateSchema = Schema.Struct({
  connectionConfiguration: DestinationConfigurationSchema,
  destinationId: DestinationIdSchema,
  name: Schema.String,
})

export type DestinationUpdate = Schema.Schema.Type<typeof DestinationUpdateSchema>

export const DiscoverCatalogResultSchema = Schema.Struct({
  catalogId: Schema.String.check(Schema.isUUID()),
})

export type DiscoverCatalogResult = Schema.Schema.Type<typeof DiscoverCatalogResultSchema>

export const HealthCheckReadSchema = Schema.Struct({ available: Schema.Boolean })

export type HealthCheckRead = Schema.Schema.Type<typeof HealthCheckReadSchema>

export const ImportReadSchema = Schema.Struct({
  reason: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['succeeded', 'failed']),
})

export type ImportRead = Schema.Schema.Type<typeof ImportReadSchema>

export const ResourceIdSchema = Schema.String.check(Schema.isUUID())

export type ResourceId = Schema.Schema.Type<typeof ResourceIdSchema>

export const ImportRequestBodySchema = Schema.Struct({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBody = Schema.Schema.Type<typeof ImportRequestBodySchema>

export const InternalOperationResultSchema = Schema.Struct({ succeeded: Schema.Boolean })

export type InternalOperationResult = Schema.Schema.Type<typeof InternalOperationResultSchema>

export const InvalidInputPropertySchema = Schema.Struct({
  invalidValue: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  propertyPath: Schema.String,
})

export type InvalidInputProperty = Schema.Schema.Type<typeof InvalidInputPropertySchema>

export const InvalidInputExceptionInfoSchema = Schema.Struct({
  exceptionClassName: Schema.optionalKey(Schema.String),
  exceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  message: Schema.String,
  validationErrors: Schema.Array(InvalidInputPropertySchema),
})

export type InvalidInputExceptionInfo = Schema.Schema.Type<typeof InvalidInputExceptionInfoSchema>

export const JobCreatedAtSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description: 'epoch time of the latest sync job. null if no sync job has taken place.',
  })

export type JobCreatedAt = Schema.Schema.Type<typeof JobCreatedAtSchema>

export const JobIdSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))

export type JobId = Schema.Schema.Type<typeof JobIdSchema>

export const SourceDefinitionReadSchema = Schema.Struct({
  dockerImageTag: Schema.String,
  dockerRepository: Schema.String,
  documentationUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
  protocolVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Airbyte Protocol version supported by the connector',
    }),
  ),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  releaseStage: Schema.optionalKey(ReleaseStageSchema),
  resourceRequirements: Schema.optionalKey(ActorDefinitionResourceRequirementsSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceType: Schema.optionalKey(Schema.Literals(['api', 'file', 'database', 'custom'])),
})

export type SourceDefinitionRead = Schema.Schema.Type<typeof SourceDefinitionReadSchema>

export const JobStatusSchema = Schema.Literals([
  'pending',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const JobDebugReadSchema = Schema.Struct({
  airbyteVersion: Schema.String,
  configId: Schema.String,
  configType: JobConfigTypeSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  id: JobIdSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  status: JobStatusSchema,
})

export type JobDebugRead = Schema.Schema.Type<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = Schema.Struct({ running: Schema.Boolean })

export type WorkflowStateRead = Schema.Schema.Type<typeof WorkflowStateReadSchema>

export const JobDebugInfoReadSchema = Schema.Struct({
  attempts: Schema.Array(AttemptInfoReadSchema),
  job: JobDebugReadSchema,
  workflowState: Schema.optionalKey(WorkflowStateReadSchema),
})

export type JobDebugInfoRead = Schema.Schema.Type<typeof JobDebugInfoReadSchema>

export const JobIdRequestBodySchema = Schema.Struct({ id: JobIdSchema })

export type JobIdRequestBody = Schema.Schema.Type<typeof JobIdRequestBodySchema>

export const ResetConfigSchema = Schema.Struct({
  streamsToReset: Schema.optionalKey(Schema.Array(StreamDescriptorSchema)),
}).annotate({
  description:
    'contains information about how a reset was configured. only populated if the job was a reset.',
})

export type ResetConfig = Schema.Schema.Type<typeof ResetConfigSchema>

export const JobReadSchema = Schema.Struct({
  configId: Schema.String,
  configType: JobConfigTypeSchema,
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  id: JobIdSchema,
  resetConfig: Schema.optionalKey(ResetConfigSchema),
  startedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: JobStatusSchema,
  updatedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type JobRead = Schema.Schema.Type<typeof JobReadSchema>

export const JobInfoLightReadSchema = Schema.Struct({ job: JobReadSchema })

export type JobInfoLightRead = Schema.Schema.Type<typeof JobInfoLightReadSchema>

export const JobInfoReadSchema = Schema.Struct({
  attempts: Schema.Array(AttemptInfoReadSchema),
  job: JobReadSchema,
})

export type JobInfoRead = Schema.Schema.Type<typeof JobInfoReadSchema>

export const PaginationSchema = Schema.Struct({
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rowOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const JobListRequestBodySchema = Schema.Struct({
  configId: Schema.String,
  configTypes: Schema.Array(JobConfigTypeSchema),
  includingJobId: Schema.optionalKey(
    JobIdSchema.annotate({
      description:
        'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
    }),
  ),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type JobListRequestBody = Schema.Schema.Type<typeof JobListRequestBodySchema>

export const JobOptionalReadSchema = Schema.Struct({ job: Schema.optionalKey(JobReadSchema) })

export type JobOptionalRead = Schema.Schema.Type<typeof JobOptionalReadSchema>

export const JobWithAttemptsReadSchema = Schema.Struct({
  attempts: Schema.optionalKey(Schema.Array(AttemptReadSchema)),
  job: Schema.optionalKey(JobReadSchema),
})

export type JobWithAttemptsRead = Schema.Schema.Type<typeof JobWithAttemptsReadSchema>

export const JobReadListSchema = Schema.Struct({
  jobs: Schema.Array(JobWithAttemptsReadSchema),
  totalJobCount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'the total count of jobs for the specified connection' }),
})

export type JobReadList = Schema.Schema.Type<typeof JobReadListSchema>

export const KnownExceptionInfoSchema = Schema.Struct({
  exceptionClassName: Schema.optionalKey(Schema.String),
  exceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  message: Schema.String,
  rootCauseExceptionClassName: Schema.optionalKey(Schema.String),
  rootCauseExceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type KnownExceptionInfo = Schema.Schema.Type<typeof KnownExceptionInfoSchema>

export const LogTypeSchema = Schema.Literals(['server', 'scheduler']).annotate({
  description: 'type/source of logs produced',
})

export type LogType = Schema.Schema.Type<typeof LogTypeSchema>

export const LogsRequestBodySchema = Schema.Struct({ logType: LogTypeSchema })

export type LogsRequestBody = Schema.Schema.Type<typeof LogsRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = Schema.Struct({
  exceptionClassName: Schema.optionalKey(Schema.String),
  exceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.optionalKey(Schema.String),
  message: Schema.String,
  rootCauseExceptionClassName: Schema.optionalKey(Schema.String),
  rootCauseExceptionStack: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type NotFoundKnownExceptionInfo = Schema.Schema.Type<typeof NotFoundKnownExceptionInfoSchema>

export const NotificationTypeSchema = Schema.Literals(['slack', 'customerio'])

export type NotificationType = Schema.Schema.Type<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = Schema.Struct({ webhook: Schema.String })

export type SlackNotificationConfiguration = Schema.Schema.Type<
  typeof SlackNotificationConfigurationSchema
>

export const NotificationSchema = Schema.Struct({
  customerioConfiguration: Schema.optionalKey(CustomerioNotificationConfigurationSchema),
  notificationType: NotificationTypeSchema,
  sendOnFailure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  sendOnSuccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  slackConfiguration: Schema.optionalKey(SlackNotificationConfigurationSchema),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationReadSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['succeeded', 'failed']),
})

export type NotificationRead = Schema.Schema.Type<typeof NotificationReadSchema>

export const OAuthConsentReadSchema = Schema.Struct({ consentUrl: Schema.String })

export type OAuthConsentRead = Schema.Schema.Type<typeof OAuthConsentReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = Schema.Schema.Type<typeof OAuthInputConfigurationSchema>

export const OperatorDbtSchema = Schema.Struct({
  dbtArguments: Schema.optionalKey(Schema.String),
  dockerImage: Schema.optionalKey(Schema.String),
  gitRepoBranch: Schema.optionalKey(Schema.String),
  gitRepoUrl: Schema.String,
})

export type OperatorDbt = Schema.Schema.Type<typeof OperatorDbtSchema>

export const OperatorNormalizationSchema = Schema.Struct({
  option: Schema.optionalKey(Schema.Literal('basic')),
})

export type OperatorNormalization = Schema.Schema.Type<typeof OperatorNormalizationSchema>

export const OperatorTypeSchema = Schema.Literals(['normalization', 'dbt', 'webhook'])

export type OperatorType = Schema.Schema.Type<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = Schema.Struct({
  dbtCloud: Schema.optionalKey(
    Schema.Struct({
      accountId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The account id associated with the job',
      }),
      jobId: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The job id associated with the job',
      }),
    }),
  ),
  executionBody: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED. Populate dbtCloud instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  executionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED. Populate dbtCloud instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  webhookConfigId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the webhook configs to use from the workspace.',
    }),
  ),
  webhookType: Schema.optionalKey(Schema.Literal('dbtCloud')),
})

export type OperatorWebhook = Schema.Schema.Type<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = Schema.Struct({
  dbt: Schema.optionalKey(OperatorDbtSchema),
  normalization: Schema.optionalKey(OperatorNormalizationSchema),
  operatorType: OperatorTypeSchema,
  webhook: Schema.optionalKey(OperatorWebhookSchema),
})

export type OperatorConfiguration = Schema.Schema.Type<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = Schema.Struct({
  name: Schema.String,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationCreate = Schema.Schema.Type<typeof OperationCreateSchema>

export const OperationIdRequestBodySchema = Schema.Struct({ operationId: OperationIdSchema })

export type OperationIdRequestBody = Schema.Schema.Type<typeof OperationIdRequestBodySchema>

export const OperationReadSchema = Schema.Struct({
  name: Schema.String,
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type OperationRead = Schema.Schema.Type<typeof OperationReadSchema>

export const OperationReadListSchema = Schema.Struct({
  operations: Schema.Array(OperationReadSchema),
})

export type OperationReadList = Schema.Schema.Type<typeof OperationReadListSchema>

export const OperationUpdateSchema = Schema.Struct({
  name: Schema.String,
  operationId: OperationIdSchema,
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdate = Schema.Schema.Type<typeof OperationUpdateSchema>

export const PrivateDestinationDefinitionReadSchema = Schema.Struct({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: Schema.Boolean,
})

export type PrivateDestinationDefinitionRead = Schema.Schema.Type<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = Schema.Struct({
  destinationDefinitions: Schema.Array(PrivateDestinationDefinitionReadSchema),
})

export type PrivateDestinationDefinitionReadList = Schema.Schema.Type<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const PrivateSourceDefinitionReadSchema = Schema.Struct({
  granted: Schema.Boolean,
  sourceDefinition: SourceDefinitionReadSchema,
})

export type PrivateSourceDefinitionRead = Schema.Schema.Type<
  typeof PrivateSourceDefinitionReadSchema
>

export const PrivateSourceDefinitionReadListSchema = Schema.Struct({
  sourceDefinitions: Schema.Array(PrivateSourceDefinitionReadSchema),
})

export type PrivateSourceDefinitionReadList = Schema.Schema.Type<
  typeof PrivateSourceDefinitionReadListSchema
>

export const SaveAttemptSyncConfigRequestBodySchema = Schema.Struct({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBody = Schema.Schema.Type<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const SaveStatsRequestBodySchema = Schema.Struct({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  stats: AttemptStatsSchema,
  streamStats: Schema.optionalKey(Schema.Array(AttemptStreamStatsSchema)),
})

export type SaveStatsRequestBody = Schema.Schema.Type<typeof SaveStatsRequestBodySchema>

export const SchemaChangeSchema = Schema.Literals(['no_change', 'non_breaking', 'breaking'])

export type SchemaChange = Schema.Schema.Type<typeof SchemaChangeSchema>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = Schema.Struct({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: Schema.Unknown,
})

export type SetInstancewideDestinationOauthParamsRequestBody = Schema.Schema.Type<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const SetInstancewideSourceOauthParamsRequestBodySchema = Schema.Struct({
  params: Schema.Unknown,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SetInstancewideSourceOauthParamsRequestBody = Schema.Schema.Type<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const WorkflowIdSchema = Schema.String

export type WorkflowId = Schema.Schema.Type<typeof WorkflowIdSchema>

export const SetWorkflowInAttemptRequestBodySchema = Schema.Struct({
  attemptNumber: AttemptNumberSchema,
  jobId: JobIdSchema,
  processingTaskQueue: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  workflowId: WorkflowIdSchema,
})

export type SetWorkflowInAttemptRequestBody = Schema.Schema.Type<
  typeof SetWorkflowInAttemptRequestBodySchema
>

export const SlugRequestBodySchema = Schema.Struct({ slug: Schema.String })

export type SlugRequestBody = Schema.Schema.Type<typeof SlugRequestBodySchema>

export const SourceAuthSpecificationSchema = AuthSpecificationSchema

export type SourceAuthSpecification = Schema.Schema.Type<typeof SourceAuthSpecificationSchema>

export const SourceCloneConfigurationSchema = Schema.Struct({
  connectionConfiguration: Schema.optionalKey(SourceConfigurationSchema),
  name: Schema.optionalKey(Schema.String),
})

export type SourceCloneConfiguration = Schema.Schema.Type<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = Schema.Struct({
  sourceCloneId: SourceIdSchema,
  sourceConfiguration: Schema.optionalKey(SourceCloneConfigurationSchema),
}).annotate({
  description:
    'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
})

export type SourceCloneRequestBody = Schema.Schema.Type<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = Schema.Struct({
  connectionConfiguration: SourceConfigurationSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: Schema.optionalKey(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfig = Schema.Schema.Type<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = Schema.Struct({
  connectionConfiguration: SourceConfigurationSchema,
  name: Schema.String,
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCreate = Schema.Schema.Type<typeof SourceCreateSchema>

export const SourceDefinitionIdRequestBodySchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBody = Schema.Schema.Type<
  typeof SourceDefinitionIdRequestBodySchema
>

export const SourceDefinitionIdWithWorkspaceIdSchema = Schema.Struct({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceId = Schema.Schema.Type<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const SourceDefinitionReadListSchema = Schema.Struct({
  sourceDefinitions: Schema.Array(SourceDefinitionReadSchema),
})

export type SourceDefinitionReadList = Schema.Schema.Type<typeof SourceDefinitionReadListSchema>

export const SourceDefinitionSpecificationSchema = Schema.Struct({}).annotate({
  description: 'The specification for what values are required to configure the sourceDefinition.',
  jsonSchemaExamples: [{ user: { type: 'string' } }],
})

export type SourceDefinitionSpecification = Schema.Schema.Type<
  typeof SourceDefinitionSpecificationSchema
>

export const SourceDefinitionSpecificationReadSchema = Schema.Struct({
  advancedAuth: Schema.optionalKey(AdvancedAuthSchema),
  authSpecification: Schema.optionalKey(AuthSpecificationSchema),
  connectionSpecification: Schema.optionalKey(SourceDefinitionSpecificationSchema),
  documentationUrl: Schema.optionalKey(Schema.String),
  jobInfo: SynchronousJobReadSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionSpecificationRead = Schema.Schema.Type<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceDefinitionUpdateSchema = Schema.Struct({
  dockerImageTag: Schema.String,
  resourceRequirements: Schema.optionalKey(ActorDefinitionResourceRequirementsSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
}).annotate({
  description:
    'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
})

export type SourceDefinitionUpdate = Schema.Schema.Type<typeof SourceDefinitionUpdateSchema>

export const SourceDiscoverSchemaReadSchema = Schema.Struct({
  breakingChange: Schema.optionalKey(Schema.Boolean),
  catalog: Schema.optionalKey(AirbyteCatalogSchema),
  catalogDiff: Schema.optionalKey(CatalogDiffSchema),
  catalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  connectionStatus: Schema.optionalKey(ConnectionStatusSchema),
  jobInfo: SynchronousJobReadSchema,
}).annotate({
  description:
    'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo will aways be present and its status be used to determine if the job was successful or not.',
})

export type SourceDiscoverSchemaRead = Schema.Schema.Type<typeof SourceDiscoverSchemaReadSchema>

export const SourceDiscoverSchemaRequestBodySchema = Schema.Struct({
  connectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  disable_cache: Schema.optionalKey(Schema.Boolean),
  notifySchemaChange: Schema.optionalKey(Schema.Boolean),
  sourceId: SourceIdSchema,
})

export type SourceDiscoverSchemaRequestBody = Schema.Schema.Type<
  typeof SourceDiscoverSchemaRequestBodySchema
>

export const SourceDiscoverSchemaWriteRequestBodySchema = Schema.Struct({
  catalog: AirbyteCatalogSchema,
  configurationHash: Schema.optionalKey(Schema.String),
  connectorVersion: Schema.optionalKey(Schema.String),
  sourceId: Schema.optionalKey(SourceIdSchema),
}).annotate({ description: 'to write this requested object to database.' })

export type SourceDiscoverSchemaWriteRequestBody = Schema.Schema.Type<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const SourceIdRequestBodySchema = Schema.Struct({ sourceId: SourceIdSchema })

export type SourceIdRequestBody = Schema.Schema.Type<typeof SourceIdRequestBodySchema>

export const SourceOauthConsentRequestSchema = Schema.Struct({
  oAuthInputConfiguration: Schema.optionalKey(OAuthConfigurationSchema),
  redirectUrl: Schema.String.annotate({
    description: 'The url to redirect to after getting the user consent',
  }),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: Schema.optionalKey(SourceIdSchema),
  workspaceId: WorkspaceIdSchema,
})

export type SourceOauthConsentRequest = Schema.Schema.Type<typeof SourceOauthConsentRequestSchema>

export const SourceReadSchema = Schema.Struct({
  connectionConfiguration: SourceConfigurationSchema,
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: Schema.String,
  workspaceId: WorkspaceIdSchema,
})

export type SourceRead = Schema.Schema.Type<typeof SourceReadSchema>

export const SourceReadListSchema = Schema.Struct({ sources: Schema.Array(SourceReadSchema) })

export type SourceReadList = Schema.Schema.Type<typeof SourceReadListSchema>

export const SourceSnippetReadSchema = Schema.Struct({
  icon: Schema.optionalKey(Schema.String),
  name: Schema.String,
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  sourceName: Schema.String,
})

export type SourceSnippetRead = Schema.Schema.Type<typeof SourceSnippetReadSchema>

export const SourceUpdateSchema = Schema.Struct({
  connectionConfiguration: SourceConfigurationSchema,
  name: Schema.String,
  sourceId: SourceIdSchema,
})

export type SourceUpdate = Schema.Schema.Type<typeof SourceUpdateSchema>

export const UploadReadSchema = Schema.Struct({
  resourceId: Schema.optionalKey(ResourceIdSchema),
  status: Schema.Literals(['succeeded', 'failed']),
})

export type UploadRead = Schema.Schema.Type<typeof UploadReadSchema>

export const WebBackendCheckUpdatesReadSchema = Schema.Struct({
  destinationDefinitions: Schema.Number.check(Schema.isInt()),
  sourceDefinitions: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Summary of source and destination definitions that could be updated' })

export type WebBackendCheckUpdatesRead = Schema.Schema.Type<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendConnectionCreateSchema = Schema.Struct({
  destinationId: DestinationIdSchema,
  geography: Schema.optionalKey(GeographySchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional name of the connection' }),
  ),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  operations: Schema.optionalKey(Schema.Array(OperationCreateSchema)),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
})

export type WebBackendConnectionCreate = Schema.Schema.Type<typeof WebBackendConnectionCreateSchema>

export const WebBackendConnectionListItemSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  destination: DestinationSnippetReadSchema,
  isSyncing: Schema.Boolean,
  latestSyncJobCreatedAt: Schema.optionalKey(JobCreatedAtSchema),
  latestSyncJobStatus: Schema.optionalKey(JobStatusSchema),
  name: Schema.String,
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  schemaChange: SchemaChangeSchema,
  source: SourceSnippetReadSchema,
  status: ConnectionStatusSchema,
}).annotate({
  description: 'Information about a connection that shows up in the connection list view.',
})

export type WebBackendConnectionListItem = Schema.Schema.Type<
  typeof WebBackendConnectionListItemSchema
>

export const WebBackendConnectionListRequestBodySchema = Schema.Struct({
  destinationId: Schema.optionalKey(Schema.Array(DestinationIdSchema)),
  sourceId: Schema.optionalKey(Schema.Array(SourceIdSchema)),
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendConnectionListRequestBody = Schema.Schema.Type<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionReadSchema = Schema.Struct({
  catalogDiff: Schema.optionalKey(CatalogDiffSchema),
  catalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  connectionId: ConnectionIdSchema,
  destination: DestinationReadSchema,
  destinationId: DestinationIdSchema,
  geography: Schema.optionalKey(GeographySchema),
  isSyncing: Schema.Boolean,
  latestSyncJobCreatedAt: Schema.optionalKey(JobCreatedAtSchema),
  latestSyncJobStatus: Schema.optionalKey(JobStatusSchema),
  name: Schema.String,
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  notifySchemaChanges: Schema.Boolean,
  operationIds: Schema.optionalKey(Schema.Array(OperationIdSchema)),
  operations: Schema.optionalKey(Schema.Array(OperationReadSchema)),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  schemaChange: SchemaChangeSchema,
  source: SourceReadSchema,
  sourceId: SourceIdSchema,
  status: ConnectionStatusSchema,
  syncCatalog: AirbyteCatalogSchema,
})

export type WebBackendConnectionRead = Schema.Schema.Type<typeof WebBackendConnectionReadSchema>

export const WebBackendConnectionReadListSchema = Schema.Struct({
  connections: Schema.Array(WebBackendConnectionListItemSchema),
})

export type WebBackendConnectionReadList = Schema.Schema.Type<
  typeof WebBackendConnectionReadListSchema
>

export const WebBackendConnectionRequestBodySchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  withRefreshedCatalog: Schema.optionalKey(Schema.Boolean),
})

export type WebBackendConnectionRequestBody = Schema.Schema.Type<
  typeof WebBackendConnectionRequestBodySchema
>

export const WebBackendOperationCreateOrUpdateSchema = Schema.Struct({
  name: Schema.String,
  operationId: Schema.optionalKey(OperationIdSchema),
  operatorConfiguration: OperatorConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WebBackendOperationCreateOrUpdate = Schema.Schema.Type<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = Schema.Struct({
  connectionId: ConnectionIdSchema,
  geography: Schema.optionalKey(GeographySchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name that will be set to the connection' }),
  ),
  namespaceDefinition: Schema.optionalKey(NamespaceDefinitionTypeSchema),
  namespaceFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      jsonSchemaExamples: ['${SOURCE_NAMESPACE}'],
    }),
  ),
  nonBreakingChangesPreference: Schema.optionalKey(NonBreakingChangesPreferenceSchema),
  notifySchemaChanges: Schema.optionalKey(Schema.Boolean),
  operations: Schema.optionalKey(Schema.Array(WebBackendOperationCreateOrUpdateSchema)),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  resourceRequirements: Schema.optionalKey(ResourceRequirementsSchema),
  schedule: Schema.optionalKey(ConnectionScheduleSchema),
  scheduleData: Schema.optionalKey(ConnectionScheduleDataSchema),
  scheduleType: Schema.optionalKey(ConnectionScheduleTypeSchema),
  skipReset: Schema.optionalKey(Schema.Boolean),
  sourceCatalogId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(ConnectionStatusSchema),
  syncCatalog: Schema.optionalKey(AirbyteCatalogSchema),
}).annotate({
  description:
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
})

export type WebBackendConnectionUpdate = Schema.Schema.Type<typeof WebBackendConnectionUpdateSchema>

export const WebBackendGeographiesListResultSchema = Schema.Struct({
  geographies: Schema.Array(GeographySchema),
})

export type WebBackendGeographiesListResult = Schema.Schema.Type<
  typeof WebBackendGeographiesListResultSchema
>

export const WebBackendWorkspaceStateSchema = Schema.Struct({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceState = Schema.Schema.Type<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = Schema.Struct({
  hasConnections: Schema.Boolean,
  hasDestinations: Schema.Boolean,
  hasSources: Schema.Boolean,
})

export type WebBackendWorkspaceStateResult = Schema.Schema.Type<
  typeof WebBackendWorkspaceStateResultSchema
>

export const WebhookConfigReadSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'human-readable name e.g. for display in UI' }),
  ),
}).annotate({
  description: 'the readable info for a webhook config; omits sensitive info e.g. auth token',
})

export type WebhookConfigRead = Schema.Schema.Type<typeof WebhookConfigReadSchema>

export const WebhookConfigWriteSchema = Schema.Struct({
  authToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'an auth token, to be passed as the value for an HTTP Authorization header.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'human readable name for this webhook e.g. for UI display.',
    }),
  ),
  validationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
    }),
  ),
})

export type WebhookConfigWrite = Schema.Schema.Type<typeof WebhookConfigWriteSchema>

export const WorkspaceCreateSchema = Schema.Struct({
  anonymousDataCollection: Schema.optionalKey(Schema.Boolean),
  defaultGeography: Schema.optionalKey(GeographySchema),
  displaySetupWizard: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  name: Schema.String,
  news: Schema.optionalKey(Schema.Boolean),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
  securityUpdates: Schema.optionalKey(Schema.Boolean),
  webhookConfigs: Schema.optionalKey(Schema.Array(WebhookConfigWriteSchema)),
})

export type WorkspaceCreate = Schema.Schema.Type<typeof WorkspaceCreateSchema>

export const WorkspaceGiveFeedbackSchema = Schema.Struct({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedback = Schema.Schema.Type<typeof WorkspaceGiveFeedbackSchema>

export const WorkspaceIdRequestBodySchema = Schema.Struct({ workspaceId: WorkspaceIdSchema })

export type WorkspaceIdRequestBody = Schema.Schema.Type<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceReadSchema = Schema.Struct({
  anonymousDataCollection: Schema.optionalKey(Schema.Boolean),
  customerId: CustomerIdSchema,
  defaultGeography: Schema.optionalKey(GeographySchema),
  displaySetupWizard: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  feedbackDone: Schema.optionalKey(Schema.Boolean),
  firstCompletedSync: Schema.optionalKey(Schema.Boolean),
  initialSetupComplete: Schema.Boolean,
  name: Schema.String,
  news: Schema.optionalKey(Schema.Boolean),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
  securityUpdates: Schema.optionalKey(Schema.Boolean),
  slug: Schema.String,
  webhookConfigs: Schema.optionalKey(Schema.Array(WebhookConfigReadSchema)),
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceRead = Schema.Schema.Type<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = Schema.Struct({
  workspaces: Schema.Array(WorkspaceReadSchema),
})

export type WorkspaceReadList = Schema.Schema.Type<typeof WorkspaceReadListSchema>

export const WorkspaceUpdateSchema = Schema.Struct({
  anonymousDataCollection: Schema.optionalKey(Schema.Boolean),
  defaultGeography: Schema.optionalKey(GeographySchema),
  displaySetupWizard: Schema.optionalKey(Schema.Boolean),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  initialSetupComplete: Schema.optionalKey(Schema.Boolean),
  news: Schema.optionalKey(Schema.Boolean),
  notifications: Schema.optionalKey(Schema.Array(NotificationSchema)),
  securityUpdates: Schema.optionalKey(Schema.Boolean),
  webhookConfigs: Schema.optionalKey(Schema.Array(WebhookConfigWriteSchema)),
  workspaceId: WorkspaceIdSchema,
}).annotate({
  description:
    'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
})

export type WorkspaceUpdate = Schema.Schema.Type<typeof WorkspaceUpdateSchema>

export const WorkspaceUpdateNameSchema = Schema.Struct({
  name: Schema.String,
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceUpdateName = Schema.Schema.Type<typeof WorkspaceUpdateNameSchema>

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
  json: Schema.toStandardSchemaV1(SaveStatsRequestBodySchema),
  response: Schema.toStandardSchemaV1(InternalOperationResultSchema),
})

export const postV1AttemptSaveSyncConfigHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SaveAttemptSyncConfigRequestBodySchema),
  response: Schema.toStandardSchemaV1(InternalOperationResultSchema),
})

export const postV1AttemptSetWorkflowInAttemptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetWorkflowInAttemptRequestBodySchema),
  response: Schema.toStandardSchemaV1(InternalOperationResultSchema),
})

export const postV1ConnectionsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionCreateSchema),
  response: Schema.toStandardSchemaV1(ConnectionReadSchema),
})

export const postV1ConnectionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
})

export const postV1ConnectionsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionReadSchema),
})

export const postV1ConnectionsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionReadListSchema),
})

export const postV1ConnectionsListAllHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionReadListSchema),
})

export const postV1ConnectionsResetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobInfoReadSchema),
})

export const postV1ConnectionsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionSearchSchema),
  response: Schema.toStandardSchemaV1(ConnectionReadListSchema),
})

export const postV1ConnectionsSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobInfoReadSchema),
})

export const postV1ConnectionsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionUpdateSchema),
  response: Schema.toStandardSchemaV1(ConnectionReadSchema),
})

export const postV1DestinationDefinitionSpecificationsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema),
  response: Schema.toStandardSchemaV1(DestinationDefinitionSpecificationReadSchema),
})

export const postV1DestinationDefinitionsCreateCustomHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomDestinationDefinitionCreateSchema),
  response: Schema.toStandardSchemaV1(DestinationDefinitionReadSchema),
})

export const postV1DestinationDefinitionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema),
})

export const postV1DestinationDefinitionsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationDefinitionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(DestinationDefinitionReadSchema),
})

export const postV1DestinationDefinitionsGetForWorkspaceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema),
  response: Schema.toStandardSchemaV1(DestinationDefinitionReadSchema),
})

export const postV1DestinationDefinitionsGrantDefinitionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema),
  response: Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadSchema),
})

export const postV1DestinationDefinitionsListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema),
})

export const postV1DestinationDefinitionsListForWorkspaceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema),
})

export const postV1DestinationDefinitionsListLatestHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DestinationDefinitionReadListSchema),
})

export const postV1DestinationDefinitionsListPrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(PrivateDestinationDefinitionReadListSchema),
})

export const postV1DestinationDefinitionsRevokeDefinitionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationDefinitionIdWithWorkspaceIdSchema),
})

export const postV1DestinationDefinitionsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationDefinitionUpdateSchema),
  response: Schema.toStandardSchemaV1(DestinationDefinitionReadSchema),
})

export const postV1DestinationOauthsCompleteOauthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompleteDestinationOAuthRequestSchema),
  response: Schema.toStandardSchemaV1(CompleteOAuthResponseSchema),
})

export const postV1DestinationOauthsGetConsentUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationOauthConsentRequestSchema),
  response: Schema.toStandardSchemaV1(OAuthConsentReadSchema),
})

export const postV1DestinationOauthsOauthParamsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetInstancewideDestinationOauthParamsRequestBodySchema),
})

export const postV1DestinationsCheckConnectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(CheckConnectionReadSchema),
})

export const postV1DestinationsCheckConnectionForUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationUpdateSchema),
  response: Schema.toStandardSchemaV1(CheckConnectionReadSchema),
})

export const postV1DestinationsCloneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationCloneRequestBodySchema),
  response: Schema.toStandardSchemaV1(DestinationReadSchema),
})

export const postV1DestinationsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationCreateSchema),
  response: Schema.toStandardSchemaV1(DestinationReadSchema),
})

export const postV1DestinationsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationIdRequestBodySchema),
})

export const postV1DestinationsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(DestinationReadSchema),
})

export const postV1DestinationsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(DestinationReadListSchema),
})

export const postV1DestinationsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationSearchSchema),
  response: Schema.toStandardSchemaV1(DestinationReadListSchema),
})

export const postV1DestinationsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationUpdateSchema),
  response: Schema.toStandardSchemaV1(DestinationReadSchema),
})

export const getV1HealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthCheckReadSchema),
})

export const postV1JobsCancelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobInfoReadSchema),
})

export const postV1JobsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobInfoReadSchema),
})

export const postV1JobsGetDebugInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobDebugInfoReadSchema),
})

export const postV1JobsGetLastReplicationJobHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobOptionalReadSchema),
})

export const postV1JobsGetLightHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobInfoLightReadSchema),
})

export const postV1JobsGetNormalizationStatusHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(AttemptNormalizationStatusReadListSchema),
})

export const postV1JobsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(JobListRequestBodySchema),
  response: Schema.toStandardSchemaV1(JobReadListSchema),
})

export const postV1LogsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LogsRequestBodySchema),
})

export const postV1NotificationsTryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationSchema),
  response: Schema.toStandardSchemaV1(NotificationReadSchema),
})

export const getV1OpenapiHandler = defineHandler({})

export const postV1OperationsCheckHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OperatorConfigurationSchema),
  response: Schema.toStandardSchemaV1(CheckOperationReadSchema),
})

export const postV1OperationsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OperationCreateSchema),
  response: Schema.toStandardSchemaV1(OperationReadSchema),
})

export const postV1OperationsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OperationIdRequestBodySchema),
})

export const postV1OperationsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OperationIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(OperationReadSchema),
})

export const postV1OperationsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(OperationReadListSchema),
})

export const postV1OperationsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OperationUpdateSchema),
  response: Schema.toStandardSchemaV1(OperationReadSchema),
})

export const postV1SchedulerDestinationsCheckConnectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DestinationCoreConfigSchema),
  response: Schema.toStandardSchemaV1(CheckConnectionReadSchema),
})

export const postV1SchedulerSourcesCheckConnectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceCoreConfigSchema),
  response: Schema.toStandardSchemaV1(CheckConnectionReadSchema),
})

export const postV1SchedulerSourcesDiscoverSchemaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceCoreConfigSchema),
  response: Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema),
})

export const postV1SourceDefinitionSpecificationsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema),
  response: Schema.toStandardSchemaV1(SourceDefinitionSpecificationReadSchema),
})

export const postV1SourceDefinitionsCreateCustomHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomSourceDefinitionCreateSchema),
  response: Schema.toStandardSchemaV1(SourceDefinitionReadSchema),
})

export const postV1SourceDefinitionsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema),
})

export const postV1SourceDefinitionsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDefinitionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(SourceDefinitionReadSchema),
})

export const postV1SourceDefinitionsGetForWorkspaceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema),
  response: Schema.toStandardSchemaV1(SourceDefinitionReadSchema),
})

export const postV1SourceDefinitionsGrantDefinitionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema),
  response: Schema.toStandardSchemaV1(PrivateSourceDefinitionReadSchema),
})

export const postV1SourceDefinitionsListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SourceDefinitionReadListSchema),
})

export const postV1SourceDefinitionsListForWorkspaceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(SourceDefinitionReadListSchema),
})

export const postV1SourceDefinitionsListLatestHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SourceDefinitionReadListSchema),
})

export const postV1SourceDefinitionsListPrivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(PrivateSourceDefinitionReadListSchema),
})

export const postV1SourceDefinitionsRevokeDefinitionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDefinitionIdWithWorkspaceIdSchema),
})

export const postV1SourceDefinitionsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDefinitionUpdateSchema),
  response: Schema.toStandardSchemaV1(SourceDefinitionReadSchema),
})

export const postV1SourceOauthsCompleteOauthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CompleteSourceOauthRequestSchema),
  response: Schema.toStandardSchemaV1(CompleteOAuthResponseSchema),
})

export const postV1SourceOauthsGetConsentUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceOauthConsentRequestSchema),
  response: Schema.toStandardSchemaV1(OAuthConsentReadSchema),
})

export const postV1SourceOauthsOauthParamsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetInstancewideSourceOauthParamsRequestBodySchema),
})

export const postV1SourcesCheckConnectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(CheckConnectionReadSchema),
})

export const postV1SourcesCheckConnectionForUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceUpdateSchema),
  response: Schema.toStandardSchemaV1(CheckConnectionReadSchema),
})

export const postV1SourcesCloneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceCloneRequestBodySchema),
  response: Schema.toStandardSchemaV1(SourceReadSchema),
})

export const postV1SourcesCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceCreateSchema),
  response: Schema.toStandardSchemaV1(SourceReadSchema),
})

export const postV1SourcesDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceIdRequestBodySchema),
})

export const postV1SourcesDiscoverSchemaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDiscoverSchemaRequestBodySchema),
  response: Schema.toStandardSchemaV1(SourceDiscoverSchemaReadSchema),
})

export const postV1SourcesGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(SourceReadSchema),
})

export const postV1SourcesListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(SourceReadListSchema),
})

export const postV1SourcesMostRecentSourceActorCatalogHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(ActorCatalogWithUpdatedAtSchema),
})

export const postV1SourcesSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceSearchSchema),
  response: Schema.toStandardSchemaV1(SourceReadListSchema),
})

export const postV1SourcesUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceUpdateSchema),
  response: Schema.toStandardSchemaV1(SourceReadSchema),
})

export const postV1SourcesWriteDiscoverCatalogResultHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SourceDiscoverSchemaWriteRequestBodySchema),
  response: Schema.toStandardSchemaV1(DiscoverCatalogResultSchema),
})

export const postV1StateCreateOrUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionStateCreateOrUpdateSchema),
  response: Schema.toStandardSchemaV1(ConnectionStateSchema),
})

export const postV1StateGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionStateSchema),
})

export const postV1WebBackendCheckUpdatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebBackendCheckUpdatesReadSchema),
})

export const postV1WebBackendConnectionsCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebBackendConnectionCreateSchema),
  response: Schema.toStandardSchemaV1(WebBackendConnectionReadSchema),
})

export const postV1WebBackendConnectionsGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebBackendConnectionRequestBodySchema),
  response: Schema.toStandardSchemaV1(WebBackendConnectionReadSchema),
})

export const postV1WebBackendConnectionsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebBackendConnectionListRequestBodySchema),
  response: Schema.toStandardSchemaV1(WebBackendConnectionReadListSchema),
})

export const postV1WebBackendConnectionsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebBackendConnectionUpdateSchema),
  response: Schema.toStandardSchemaV1(WebBackendConnectionReadSchema),
})

export const postV1WebBackendGeographiesListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebBackendGeographiesListResultSchema),
})

export const postV1WebBackendStateGetTypeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionStateTypeSchema),
})

export const postV1WebBackendWorkspaceStateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebBackendWorkspaceStateSchema),
  response: Schema.toStandardSchemaV1(WebBackendWorkspaceStateResultSchema),
})

export const postV1WorkspacesCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceCreateSchema),
  response: Schema.toStandardSchemaV1(WorkspaceReadSchema),
})

export const postV1WorkspacesDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
})

export const postV1WorkspacesGetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(WorkspaceReadSchema),
})

export const postV1WorkspacesGetByConnectionIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionIdRequestBodySchema),
  response: Schema.toStandardSchemaV1(WorkspaceReadSchema),
})

export const postV1WorkspacesGetBySlugHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SlugRequestBodySchema),
  response: Schema.toStandardSchemaV1(WorkspaceReadSchema),
})

export const postV1WorkspacesListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WorkspaceReadListSchema),
})

export const postV1WorkspacesTagFeedbackStatusAsDoneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceGiveFeedbackSchema),
})

export const postV1WorkspacesUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceUpdateSchema),
  response: Schema.toStandardSchemaV1(WorkspaceReadSchema),
})

export const postV1WorkspacesUpdateNameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceUpdateNameSchema),
  response: Schema.toStandardSchemaV1(WorkspaceReadSchema),
})
