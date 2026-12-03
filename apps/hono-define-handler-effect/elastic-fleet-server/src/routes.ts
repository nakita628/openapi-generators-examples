import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  statusCode: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The HTTP status code of the error.',
  }),
  error: Schema.String.annotate({ description: 'Error type.' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: '(optional) Error message.' })),
}).annotate({ description: 'Error processing request.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const StatusResponseVersionSchema = Schema.Struct({
  number: Schema.optionalKey(Schema.String.annotate({ description: 'The fleet-server version.' })),
  build_hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'The commit that the fleet-server was built from.' }),
  ),
  build_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date-time that the fleet-server binary was created.',
    }),
  ),
}).annotate({
  description: 'Version information included in the response to an authorized status request.',
})

export type StatusResponseVersion = Schema.Schema.Type<typeof StatusResponseVersionSchema>

export const StatusResponseSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Service name.' }),
  status: Schema.Literals([
    'STARTING',
    'CONFIGURING',
    'HEALTHY',
    'DEGRADED',
    'FAILED',
    'STOPPING',
    'STOPPED',
    'UNKNOWN',
  ]).annotate({
    description:
      'A Unit state that fleet-server may report.\nUnit state is defined in the elastic-agent-client specification.\n',
  }),
  version: Schema.optionalKey(StatusResponseVersionSchema),
}).annotate({ description: 'Status response information.' })

export type StatusResponse = Schema.Schema.Type<typeof StatusResponseSchema>

export const EnrollMetadataSchema = Schema.Struct({
  user_provided: Schema.String.annotate({
    description:
      'An embedded JSON object that holds user-provided meta-data values.\nDefined in fleet-server as a `json.RawMessage`.\nfleet-server does not use these values on enrollment of an agent.\n\nDefined in the elastic-agent as a `map[string]interface{}` with no way to specify any values.\n',
    jsonSchemaDeprecated: true,
  }),
  local: Schema.String.annotate({
    description:
      'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nIf not empty fleet-server will update the value of `local["elastic"]["agent"]["id"]` to the agent ID (assuming the keys exist).\nThe (possibly updated) value is sent by fleet-server when creating the record for a new agent.\n',
  }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'User provided tags for the agent.\nfleet-server will pass the tags to the agent record on enrollment.\n',
    }),
  ),
}).annotate({ description: 'Metadata associated with the agent that is enrolling to fleet.' })

export type EnrollMetadata = Schema.Schema.Type<typeof EnrollMetadataSchema>

export const EnrollRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the agent.\nThis is the ID that will be used to reference this agent, if no ID is passed one will be generated.\nIf another agent is enrolled with the same ID the other agent will no longer be able to communicate,\nthis new agent is considered a replacement of the other agent. The other agent will be able to continue\nsending data to ES.\n',
    }),
  ),
  type: Schema.Literal('PERMANENT').annotate({
    description:
      'The enrollment type of the agent.\nThe agent only supports the PERMANENT value.\nIn the future the enrollment type may be used to indicate agents that use fleet for reporting and monitoring, but do not use policies.\n',
  }),
  replace_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The replacement token of the agent.\nProvided when an agent could replace an existing agent. This token must match the original enrollment of\nthat agent otherwise it will not be able to enroll.\n',
    }),
  ),
  enrollment_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The enrollment ID of the agent.\nTo replace an agent on enroll fail.\nThe existing agent with a matching enrollment_id will be deleted if it never checked in. The new agent will be enrolled with the enrollment_id.\n',
    }),
  ),
  shared_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The shared ID of the agent.\nTo support pre-existing installs.\n\nNever implemented.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  metadata: EnrollMetadataSchema,
}).annotate({ description: 'A request to enroll a new agent into fleet.' })

export type EnrollRequest = Schema.Schema.Type<typeof EnrollRequestSchema>

export const EnrollResponseItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The agent ID' }),
  active: Schema.Boolean.annotate({
    description:
      'If the agent is active in fleet.\nSet to true upon enrollment.\n\nHandling of other values never implemented.\n',
    jsonSchemaDeprecated: true,
  }),
  policy_id: Schema.String.annotate({
    description:
      'The policy ID that the agent is enrolled with. Decoded from the API key used in the request.',
  }),
  type: Schema.String.annotate({
    description: 'The enrollment request type.\n\nHandling of other values never implemented.\n',
    jsonSchemaDeprecated: true,
  }),
  enrolled_at: Schema.String.annotate({
    description: 'The RFC3339 timestamp that the agent was enrolled at.',
  }),
  user_provided_metadata: Schema.String.annotate({
    description:
      'A copy of the user provided metadata from the enrollment request.\n\nCurrently will be empty.\n',
    jsonSchemaDeprecated: true,
  }),
  local_metadata: Schema.String.annotate({
    description:
      'A copy of the (updated) local metadata provided in the enrollment request.\n\nNever used by agent.\n',
    jsonSchemaDeprecated: true,
  }),
  actions: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description:
        'Defined in fleet-server and elastic-agent as `[]interface{}`.\n\nNever used by agent.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  access_api_key_id: Schema.String.annotate({
    description: 'The id of the ApiKey that fleet-server has generated for the enrolling agent.',
  }),
  access_api_key: Schema.String.annotate({
    description: 'The ApiKey token that fleet-server has generated for the enrolling agent.',
  }),
  status: Schema.String.annotate({
    description: 'Agent status from fleet-server.\nfleet-ui may differ.\n\nNever used by agent.\n',
    jsonSchemaDeprecated: true,
  }),
  tags: Schema.Array(Schema.String).annotate({
    description: 'A copy of the tags that were sent with the enrollment request.',
  }),
}).annotate({ description: 'Response to a successful enrollment of an agent into fleet.' })

export type EnrollResponseItem = Schema.Schema.Type<typeof EnrollResponseItemSchema>

export const EnrollResponseSchema = Schema.Struct({
  action: Schema.String.annotate({
    description: 'The action result. Will have the value "created".',
  }),
  item: EnrollResponseItemSchema,
}).annotate({ description: 'The enrollment action response.' })

export type EnrollResponse = Schema.Schema.Type<typeof EnrollResponseSchema>

export const UpgradeMetadataScheduledSchema = Schema.Struct({
  scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The RFC3339 timestamp the upgrade is scheduled to start at.' }),
}).annotate({ description: 'Upgrade metadata for an upgrade that has been scheduled.' })

export type UpgradeMetadataScheduled = Schema.Schema.Type<typeof UpgradeMetadataScheduledSchema>

export const UpgradeMetadataDownloadingSchema = Schema.Struct({
  download_percent: Schema.Number.annotate({
    description: 'The artifact download progress as a percentage.',
  }),
  download_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The artifact download rate as bytes per second.' }),
  ),
  retry_error_msg: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message that is a result of a retryable upgrade download failure.',
    }),
  ),
  retry_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The RFC3339 timestamp of the deadline the upgrade download is retried until.',
    }),
  ),
}).annotate({ description: 'Upgrade metadata for an upgrade that is downloading.' })

export type UpgradeMetadataDownloading = Schema.Schema.Type<typeof UpgradeMetadataDownloadingSchema>

export const UpgradeMetadataFailedSchema = Schema.Struct({
  failed_state: Schema.Literals([
    'UPG_REQUESTED',
    'UPG_SCHEDULED',
    'UPG_DOWNLOADING',
    'UPG_EXTRACTING',
    'UPG_REPLACING',
    'UPG_RESTARTING',
    'UPG_WATCHING',
  ]).annotate({ description: 'The state where the upgrade failed.' }),
  error_msg: Schema.String.annotate({
    description: 'The error message associated with a failed state.',
  }),
}).annotate({ description: 'Upgrade metadata for an upgrade that has failed.' })

export type UpgradeMetadataFailed = Schema.Schema.Type<typeof UpgradeMetadataFailedSchema>

export const UpgradeDetailsSchema = Schema.Struct({
  target_version: Schema.String.annotate({
    description: 'The version the agent should upgrade to.',
  }),
  action_id: Schema.String.annotate({
    description: 'The upgrade action ID the details are associated with.',
  }),
  state: Schema.Literals([
    'UPG_REQUESTED',
    'UPG_SCHEDULED',
    'UPG_DOWNLOADING',
    'UPG_EXTRACTING',
    'UPG_REPLACING',
    'UPG_RESTARTING',
    'UPG_WATCHING',
    'UPG_ROLLBACK',
    'UPG_FAILED',
  ]).annotate({ description: 'The upgrade state.' }),
  metadata: Schema.optionalKey(
    Schema.Union([
      UpgradeMetadataScheduledSchema,
      UpgradeMetadataDownloadingSchema,
      UpgradeMetadataFailedSchema,
    ]).annotate({ description: 'Upgrade status metadata. Determined by state.' }),
  ),
}).annotate({
  description:
    'Additional details describing the status of an UPGRADE action delivered by the client (agent) on checkin.\n',
})

export type UpgradeDetails = Schema.Schema.Type<typeof UpgradeDetailsSchema>

export const AvailableRollbacksSchema = Schema.Array(
  Schema.Struct({
    version: Schema.String.annotate({
      description: 'version of the available rollback target, represented as string',
    }),
    valid_until: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'timestamp indicating when the rollback target will expire' }),
  }),
).annotate({ description: 'Target versions available for a rollback\n' })

export type AvailableRollbacks = Schema.Schema.Type<typeof AvailableRollbacksSchema>

export const UpgradeInformationSchema = Schema.Struct({
  rollbacks: Schema.optionalKey(AvailableRollbacksSchema),
}).annotate({ description: 'Container for upgrade information coming from agent\n' })

export type UpgradeInformation = Schema.Schema.Type<typeof UpgradeInformationSchema>

export const CheckinRequestSchema = Schema.Struct({
  status: Schema.Literals(['online', 'error', 'degraded', 'starting', 'disconnected']).annotate({
    description: 'The agent state, inferred from agent control protocol states.',
  }),
  message: Schema.String.annotate({
    description:
      'State message, may be overridden or use the error message of a failing component.',
  }),
  ack_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
    }),
  ),
  local_metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
    }),
  ),
  components: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
    }),
  ),
  poll_timeout: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ).annotate({
      description:
        "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
    }),
  ),
  upgrade_details: Schema.optionalKey(UpgradeDetailsSchema),
  agent_policy_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the policy that the agent is currently running.\n',
    }),
  ),
  policy_revision_idx: Schema.optionalKey(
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
      )
      .annotate({
        description: 'The revision of the policy that the agent is currently running.\n',
      }),
  ),
  upgrade: Schema.optionalKey(UpgradeInformationSchema),
})

export type CheckinRequest = Schema.Schema.Type<typeof CheckinRequestSchema>

export const ActionSignatureSchema = Schema.Struct({
  data: Schema.String.check(Schema.isBase64()).annotate({
    description: 'The base64 encoded, UTF-8 JSON serialized action bytes that are signed.',
  }),
  signature: Schema.String.check(Schema.isBase64()).annotate({
    description: 'The base64 encoded signature.',
  }),
}).annotate({ description: 'Optional action signing data.' })

export type ActionSignature = Schema.Schema.Type<typeof ActionSignatureSchema>

export const UserInfoSchema = Schema.Struct({
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of custom user used to run Elastic Agent.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Password for user specified by username.' }),
  ),
  groupname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom group used to access Elastic Agent files.' }),
  ),
}).annotate({ description: 'Optional user info data.' })

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const ActionPolicyReassignSchema = Schema.Struct({ policy_id: Schema.String }).annotate({
  description: 'The POLICY_REASSIGN action data.',
})

export type ActionPolicyReassign = Schema.Schema.Type<typeof ActionPolicyReassignSchema>

export const OtelConfigServiceSchema = Schema.Struct({
  extensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of enabled extensions.' }),
  ),
  pipelines: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        exporters: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'list of enabled exporters for each pipeline.',
          }),
        ),
        processors: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'list of enabled processors for each pipeline.',
          }),
        ),
        receivers: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'list of enabled receivers for each pipeline.',
          }),
        ),
      }),
    ),
  ),
}).annotate({ description: 'OTel collector pipelines setup.' })

export type OtelConfigService = Schema.Schema.Type<typeof OtelConfigServiceSchema>

export const PolicyDataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: "The policy's ID." })),
  secret_paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of keys that reference secret values that have been injected into the policy.',
    }),
  ),
  outputs: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A map of all outputs that the agent running the policy can use to send data to.',
    }),
  ),
  inputs: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'A list of all inputs that the agent should run.',
    }),
  ),
  extensions: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'OTel collector extensions.' }),
  ),
  receivers: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'OTel collector receivers.' }),
  ),
  processors: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'OTel collector processors.' }),
  ),
  connectors: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'OTel collector connectors.' }),
  ),
  exporters: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'OTel collector exporters.' }),
  ),
  service: Schema.optionalKey(OtelConfigServiceSchema),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The revision number of the policy. Should match revision_idx.',
    }),
  ),
  agent: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Agent configuration details associated with the policy. May include configuration toggling monitoring, uninstallation protection, etc.',
    }),
  ),
  signed: Schema.optionalKey(ActionSignatureSchema),
  output_permissions: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Elasticsearch permissions that the agent requires in order to run the policy.',
    }),
  ),
  fleet: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Agent configuration to describe how to connect to fleet-server.',
    }),
  ),
}).annotate({
  description:
    'The full policy that an agent should run after combining with local configuration/env vars.',
})

export type PolicyData = Schema.Schema.Type<typeof PolicyDataSchema>

export const ActionPolicyChangeSchema = Schema.Struct({ policy: PolicyDataSchema }).annotate({
  description: 'The POLICY_CHANGE action data.',
})

export type ActionPolicyChange = Schema.Schema.Type<typeof ActionPolicyChangeSchema>

export const ActionUpgradeSchema = Schema.Struct({
  version: Schema.String.annotate({
    description: 'The version number that the agent should upgrade to.',
  }),
  source_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source of the upgrade artifact.',
      jsonSchemaDeprecated: true,
    }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An ordered list of sources for the upgrade artifact.',
    }),
  ),
  rollback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this version change should be performed as a rollback to a previous version.',
    }),
  ),
}).annotate({ description: 'the UPGRADE action data.' })

export type ActionUpgrade = Schema.Schema.Type<typeof ActionUpgradeSchema>

export const ActionUnenrollSchema = Schema.Unknown.annotate({
  description: 'The UNENROLL action data.',
})

export type ActionUnenroll = Schema.Schema.Type<typeof ActionUnenrollSchema>

export const ActionSettingsSchema = Schema.Struct({
  log_level: Schema.optionalKey(Schema.Literals(['trace', 'debug', 'info', 'warning', 'error'])),
}).annotate({ description: 'The SETTINGS action data.' })

export type ActionSettings = Schema.Schema.Type<typeof ActionSettingsSchema>

export const ActionCancelSchema = Schema.Struct({ target_id: Schema.String }).annotate({
  description: 'The CANCEL action data.',
})

export type ActionCancel = Schema.Schema.Type<typeof ActionCancelSchema>

export const ActionRequestDiagnosticsSchema = Schema.Struct({
  additional_metrics: Schema.optionalKey(
    Schema.Array(Schema.Literals(['CPU', 'CONN'])).annotate({
      description: 'list optional additional metrics.',
    }),
  ),
  exclude_events_log: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Excludes the Events Log from the diagnostic collection.',
    }),
  ),
}).annotate({ description: 'The REQUEST_DIAGNOSTICS action data.' })

export type ActionRequestDiagnostics = Schema.Schema.Type<typeof ActionRequestDiagnosticsSchema>

export const ActionInputActionSchema = Schema.Struct({}).annotate({
  description: 'The INPUT_ACTION action data.',
})

export type ActionInputAction = Schema.Schema.Type<typeof ActionInputActionSchema>

export const ActionMigrateSchema = Schema.Struct({
  target_uri: Schema.String.annotate({ description: 'URI of Fleet Server in a target cluster.' }),
  enrollment_token: Schema.String.annotate({
    description: 'Enrollment token used to enroll agent to a new cluster.',
  }),
  settings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An embedded JSON object that holds user-provided settings like TLS.\nDefined in fleet-server as a `json.RawMessage`.\n',
    }),
  ),
}).annotate({ description: 'The MIGRATE action data.' })

export type ActionMigrate = Schema.Schema.Type<typeof ActionMigrateSchema>

export const ActionPrivilegeLevelChangeSchema = Schema.Struct({
  unprivileged: Schema.Boolean.annotate({
    description:
      'Flag indicating whether target level is unprivileged. If not provided unprivileged is assumed.',
  }),
  user_info: Schema.optionalKey(UserInfoSchema),
}).annotate({ description: 'The PRIVILEGE_LEVEL_CHANGE action.' })

export type ActionPrivilegeLevelChange = Schema.Schema.Type<typeof ActionPrivilegeLevelChangeSchema>

export const ActionUninstallSchema = Schema.Unknown.annotate({
  description: 'The UNINSTALL action data.',
})

export type ActionUninstall = Schema.Schema.Type<typeof ActionUninstallSchema>

export const ActionRestartSchema = Schema.Unknown.annotate({
  description: 'The RESTART action data.',
})

export type ActionRestart = Schema.Schema.Type<typeof ActionRestartSchema>

export const ActionSchema = Schema.Struct({
  agent_id: Schema.String.annotate({ description: 'The agent ID.' }),
  created_at: Schema.String.annotate({ description: 'Time when the action was created.' }),
  start_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The earliest execution time for the action. Agent will not execute the action before this time. Used for scheduled actions.',
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The latest start time for the action. Actions will be dropped by the agent if execution has not started by this time. Used for scheduled actions.',
    }),
  ),
  data: Schema.Union([
    ActionPolicyReassignSchema,
    ActionPolicyChangeSchema,
    ActionUpgradeSchema,
    ActionUnenrollSchema,
    ActionSettingsSchema,
    ActionCancelSchema,
    ActionRequestDiagnosticsSchema,
    ActionInputActionSchema,
    ActionMigrateSchema,
    ActionPrivilegeLevelChangeSchema,
    ActionUninstallSchema,
    ActionRestartSchema,
  ]).annotate({ description: 'An embedded action-specific object.' }),
  id: Schema.String.annotate({ description: 'The action ID.' }),
  traceparent: Schema.optionalKey(
    Schema.String.annotate({ description: 'APM traceparent for the action.' }),
  ),
  type: Schema.Literals([
    'UPGRADE',
    'UNENROLL',
    'POLICY_CHANGE',
    'POLICY_REASSIGN',
    'SETTINGS',
    'INPUT_ACTION',
    'CANCEL',
    'REQUEST_DIAGNOSTICS',
    'MIGRATE',
    'PRIVILEGE_LEVEL_CHANGE',
    'UNINSTALL',
    'RESTART',
  ]).annotate({
    description:
      'The action type. If fleet-server encounters an action that does not have a type listed below it will be filtered out and an error will be logged.',
  }),
  input_type: Schema.String.annotate({
    description: 'The input type of the action for actions with type `INPUT_ACTION`.',
  }),
  timeout: Schema.optionalKey(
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
      )
      .annotate({
        description: 'The timeout value (in seconds) for actions with type `INPUT_ACTION`.',
      }),
  ),
  signed: Schema.optionalKey(ActionSignatureSchema),
}).annotate({
  description:
    "An action for an elastic-agent.\nThe structure of the `data` attribute will vary between action types.\nmodel/schema.json has a looser definition of actions and it define's fleet-server's interactions with Elasticsearch when retrieving actions.\n",
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const CheckinResponseSchema = Schema.Struct({
  ack_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The acknowlegment token used to indicate action delivery.',
    }),
  ),
  action: Schema.String.annotate({ description: 'The action result. Set to "checkin".' }),
  actions: Schema.optionalKey(
    Schema.Array(ActionSchema).annotate({
      description: 'A list of actions that the agent must execute.',
    }),
  ),
})

export type CheckinResponse = Schema.Schema.Type<typeof CheckinResponseSchema>

export const EventTypeSchema = Schema.Literals([
  'STATE',
  'ERROR',
  'ACTION_RESULT',
  'ACTION',
]).annotate({
  description:
    'The event type of the ack.\nCurrently the elastic-agent will only generate ACTION_RESULT events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
  jsonSchemaDeprecated: true,
})

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventSubtypeSchema = Schema.Literals([
  'RUNNING',
  'STARTING',
  'IN_PROGRESS',
  'CONFIG',
  'FAILED',
  'STOPPING',
  'STOPPED',
  'DATA_DUMP',
  'ACKNOWLEDGED',
  'UNKNOWN',
]).annotate({
  description:
    'The subtype of the ack event.\nThe elastic-agent will only generate ACKNOWLEDGED events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
  jsonSchemaDeprecated: true,
})

export type EventSubtype = Schema.Schema.Type<typeof EventSubtypeSchema>

export const GenericEventSchema = Schema.Struct({
  type: EventTypeSchema,
  subtype: EventSubtypeSchema,
  agent_id: Schema.String.annotate({
    description: 'The ID of the agent that executed the action.',
  }),
  action_id: Schema.String.annotate({ description: 'The action ID.' }),
  message: Schema.String.annotate({
    description:
      'An acknowlegement message. The elastic-agent inserts the action ID and action type into this message.',
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The timestamp of the acknowledgement event. Has the format of "2006-01-02T15:04:05.99999-07:00"',
  }),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An error message.\nIf this is non-empty an error has occured when executing the action.\nFor some actions (such as UPGRADE actions) it may result in the action being marked as failed.\n',
    }),
  ),
}).annotate({
  description: 'A generic ack event for an action. Includes an optional error attribute.',
})

export type GenericEvent = Schema.Schema.Type<typeof GenericEventSchema>

export const UpgradeEventSchema = (() => {
  const M0 = GenericEventSchema
  const M1 = Schema.Struct({
    payload: Schema.optionalKey(
      Schema.Struct({
        retry: Schema.Boolean.annotate({
          description: 'If the agent will retry the upgrade or not.',
        }),
        retry_attempt: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of attempts the agent has made so far, -1 indicates no future attempts and that the upgrade has failed.',
        }),
      }).annotate({
        description:
          "If the payload is part of an upgrade event action ack it will include information about if the agent  will retry the upgrade.\nPayload is only used by upgrade acks and has been replaced in more recent versions by the checkin's upgrade_details attribute.\n",
        jsonSchemaDeprecated: true,
      }),
    ),
  }).annotate({ jsonSchemaDeprecated: true })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The ack event for an upgrade action' })

export type UpgradeEvent = Schema.Schema.Type<typeof UpgradeEventSchema>

export const DiagnosticsEventSchema = (() => {
  const M0 = GenericEventSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        upload_id: Schema.String.annotate({
          description: 'The upload ID for the diagnostics bundle.',
        }),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The ack event for a request diagnostics action.' })

export type DiagnosticsEvent = Schema.Schema.Type<typeof DiagnosticsEventSchema>

export const InputEventSchema = (() => {
  const M0 = GenericEventSchema
  const M1 = Schema.Struct({
    action_input_type: Schema.String.annotate({
      description: 'The input_type of the action for input actions.',
    }),
    action_data: Schema.String.annotate({
      description: 'The action data for the input action being acknowledged.',
    }),
    action_response: Schema.String.annotate({
      description: 'The action response for the input action being acknowledged.',
    }),
    started_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the action was started.' }),
    completed_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the action was completed.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The ack event for an input action.' })

export type InputEvent = Schema.Schema.Type<typeof InputEventSchema>

export const AckRequestSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Union([
      GenericEventSchema,
      UpgradeEventSchema,
      DiagnosticsEventSchema,
      InputEventSchema,
    ]),
  ),
}).annotate({
  description:
    'The request an elastic-agent sends to fleet-serve to acknowledge the execution of one or more actions.',
})

export type AckRequest = Schema.Schema.Type<typeof AckRequestSchema>

export const AckResponseItemSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'An HTTP status code that indicates if the event was processed successfully or not.',
  }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'HTTP status text.' })),
}).annotate({ description: 'The results of processing an acknowledgement event.' })

export type AckResponseItem = Schema.Schema.Type<typeof AckResponseItemSchema>

export const AckResponseSchema = Schema.Struct({
  action: Schema.String.annotate({ description: 'The action result. Will have the value "acks".' }),
  errors: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag to indicate if one or more errors occured when proccessing events.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(AckResponseItemSchema).annotate({
      description: 'The in-order list of results from processing events.',
    }),
  ),
}).annotate({ description: 'Response to processing acknowledgement events.' })

export type AckResponse = Schema.Schema.Type<typeof AckResponseSchema>

export const UploadBeginRequestSchema = Schema.Struct({
  file: Schema.Struct({
    Compression: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The algorithm used to compress the file. Valid values: br,gzip,deflate,none',
        jsonSchemaExamples: ['deflate'],
      }),
    ),
    hash: Schema.optionalKey(
      Schema.Struct({
        sha256: Schema.optionalKey(
          Schema.String.annotate({
            description: 'SHA256 of the contents',
            jsonSchemaExamples: [
              '04f81394bababa0fb31e6ad2d703c875eb46dc254527e39ff316564c0dc339e2',
            ],
          }),
        ),
      }).annotate({ description: 'Checksums on the file contents' }),
    ),
    name: Schema.String.annotate({
      description: 'Name of the file including the extension, without the directory',
      jsonSchemaExamples: ['yankees-stats.zip'],
    }),
    mime_type: Schema.String.annotate({
      description: 'MIME type of the file',
      jsonSchemaExamples: ['application/zip'],
    }),
    size: Schema.Union([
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
      .annotate({
        description: 'Size of the file contents, in bytes',
        jsonSchemaExamples: [8276748],
      }),
  }),
  action_id: Schema.String.annotate({
    description: 'ID of the action that requested this file',
    jsonSchemaExamples: ['2f440d31-2ea4-42f8-b0f2-4b6e98e8dc5e'],
  }),
  agent_id: Schema.String.annotate({
    description: 'Identifier of the agent uploading. Matches the ID usually found in agent.id',
    jsonSchemaExamples: ['9347e918-5e00-48b0-b302-a09f9258a46d'],
  }),
  src: Schema.Literals(['endpoint', 'agent']).annotate({
    description: 'The source integration sending this file',
  }),
})

export type UploadBeginRequest = Schema.Schema.Type<typeof UploadBeginRequestSchema>

export const UploadBeginResponseSchema = Schema.Struct({
  upload_id: Schema.String.annotate({
    description: 'A unique identifier for the ensuing upload operation',
    jsonSchemaExamples: ['fbc8e23c-055d-461e-87f7-b0d1b57f14b4'],
  }),
  chunk_size: Schema.Union([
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
    .annotate({
      description:
        'The required size (in bytes) that the file must be segmented into for each chunk',
      jsonSchemaExamples: [4194304],
    }),
}).annotate({ description: 'Response to initiating a file upload' })

export type UploadBeginResponse = Schema.Schema.Type<typeof UploadBeginResponseSchema>

export const UploadCompleteRequestSchema = Schema.Struct({
  transithash: Schema.Struct({
    sha256: Schema.String.annotate({
      description: 'SHA256 hash',
      jsonSchemaExamples: ['83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f'],
    }),
  }).annotate({
    description:
      'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
  }),
}).annotate({ description: 'Request to verify and finish an uploaded file' })

export type UploadCompleteRequest = Schema.Schema.Type<typeof UploadCompleteRequestSchema>

export const AuditUnenrollRequestSchema = Schema.Struct({
  reason: Schema.Literals(['uninstall', 'orphaned', 'key_revoked', 'migrated']).annotate({
    description: 'The unenroll reason',
    jsonSchemaExamples: ['uninstall'],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
  }),
}).annotate({ description: 'Request to add unenroll audit information to an agent document.' })

export type AuditUnenrollRequest = Schema.Schema.Type<typeof AuditUnenrollRequestSchema>

export const RequestIdParamsSchema = Schema.String
export const ApiVersionParamsSchema = Schema.String
export const UserAgentParamsSchema = Schema.String

export const ApiVersionHeaderSchema = Schema.String
export const RequestIDHeaderSchema = Schema.String

export const ApiKeySecurityScheme = {
  description:
    'API key security will check that the API key exists and is enabled, but will not check additional permissions',
  type: 'apiKey',
  in: 'header',
  name: 'ApiKey',
}
export const AgentApiKeySecurityScheme = {
  description:
    'Agent API key security will check that the API key exists, is enabled, and is assigned to the agent',
  type: 'apiKey',
  in: 'header',
  name: 'ApiKey',
}

export const BadRequestResponse = {
  description:
    'A 400 response for receiving an invalid User-Agent, Elastic-Api-Version header or version number (checkin and enroll endpoints).\nIn the case where an invalid or unsupported Elastic-Api-Version header is requested, the response will contain the default version number.\nOr any other undefined error encounted by the fleet-server. May be returned by any endpoint except /api/fleet/status.\n',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        badRequest: {
          description: 'Generic bad request response.',
          value: { statusCode: 400, error: 'BadRequest' },
        },
      },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'A 500 response for encountering not expected bahavior.\n',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        internalServerError: {
          description: 'Generic internal server error response.',
          value: { statusCode: 500, error: 'InternalServerError' },
        },
      },
    },
  },
}
export const KeyNotEnabledResponse = {
  description:
    '401 response when the API key is not enabled on any endpoint except /api/fleet/status. Or when there are issues updating an inactive agent on the ack endpoint.',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        unauthorized: {
          description: 'The ApiKey is not enabled',
          value: { statusCode: 401, error: 'Unauthorized', message: 'ApiKey not enabled' },
        },
      },
    },
  },
}
export const ForbiddenResponse = {
  description: '403 response when the API key is valid but does not match the agent',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        unauthorized: {
          description: 'The ApiKey is not enabled',
          value: {
            statusCode: 403,
            error: 'ErrAgentIdentity',
            message: 'Agent header contains wrong identifier',
          },
        },
      },
    },
  },
}
export const AgentNotFoundResponse = {
  description:
    '404 response when the agent is not found. May be returned by checkin endpoint. or endpoints that use the agentApiKey auth scheme',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        agentNotFound: {
          description: 'The agent is not found.',
          value: { statusCode: 404, error: 'AgentNotFound', message: 'agent could not be found' },
        },
      },
    },
  },
}
export const DeadlineResponse = {
  description: '408 request timeout.',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        requestTimeout: {
          description: 'Deadline exceeded.',
          value: { statusCode: 408, error: 'RequestTimeout', message: 'timeout on request' },
        },
      },
    },
  },
}
export const ConflictResponse = {
  description: '409 conflict response.',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        reasonConflict: {
          description: 'Audit unenroll endpoint agent already has reason attribute.',
          value: {
            statusCode: 409,
            error: 'ErrAuditReasonConflict',
            message: 'agent document contains audit_unenroll_reason',
          },
        },
      },
    },
  },
}
export const ThrottleResponse = {
  description: '429 rate limiting request.',
  headers: { 'X-Request-Id': { $ref: '#/components/headers/requestID' } },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        rateLimit: {
          description: 'Too many requests - rate limit reached.',
          value: { statusCode: 429, error: 'TooManyRequests', message: 'too many requests' },
        },
      },
    },
  },
}
export const PayloadTooLargeResponse = {
  description: '413 response when the request body exceeds the maximum allowed size.',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        payloadTooLarge: {
          description: 'Request body exceeds maximum allowed size.',
          value: {
            statusCode: 413,
            error: 'ErrPayloadSizeTooLarge',
            message: 'the request body exceeds the maximum allowed size',
          },
        },
      },
    },
  },
}
export const UnavailableResponse = {
  description:
    '503 response when the server is not available for some reason.\nSuch as if a context is cancelled or the connection (to ES) is refused.\nMay be returned by any endpoint.\n',
  headers: {
    'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
    'X-Request-Id': { $ref: '#/components/headers/requestID' },
  },
  content: {
    'application/json': {
      schema: ErrorSchema,
      examples: {
        unavailable: {
          description: 'Service unavailable',
          value: {
            statusCode: 503,
            error: 'ServiceUnavailable',
            message: 'Fleet server unable to communicate with Elasticsearch',
          },
        },
      },
    },
  },
}

export const getApiStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatusResponseSchema),
})

export const postApiFleetAgentsEnrollHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'user-agent': Schema.String,
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnrollRequestSchema),
  response: Schema.toStandardSchemaV1(EnrollResponseSchema),
})

export const postApiFleetAgentsIdCheckinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-encoding': Schema.optionalKey(Schema.String),
      'content-encoding': Schema.optionalKey(Schema.Literal('gzip')),
      'user-agent': Schema.String,
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CheckinRequestSchema),
  response: Schema.toStandardSchemaV1(CheckinResponseSchema),
})

export const postApiFleetAgentsIdAcksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AckRequestSchema),
  response: Schema.toStandardSchemaV1(AckResponseSchema),
})

export const getApiFleetArtifactsIdSha2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, sha2: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiFleetUploadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UploadBeginRequestSchema),
  response: Schema.toStandardSchemaV1(UploadBeginResponseSchema),
})

export const putApiFleetUploadsIdChunkNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
      chunkNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ jsonSchemaExamples: [3] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-chunk-sha2': Schema.String.annotate({
        jsonSchemaExamples: ['0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1'],
      }),
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiFleetUploadsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UploadCompleteRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getApiFleetFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['archive'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'elastic-api-version': Schema.optionalKey(Schema.String),
      'x-request-id': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiAgentsUpgradesMajorMinorPatchPgpPublicKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      major: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      minor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      patch: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'elastic-api-version': Schema.optionalKey(Schema.String),
      'x-request-id': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiFleetAgentsIdAuditUnenrollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(Schema.String),
      'elastic-api-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AuditUnenrollRequestSchema),
})
