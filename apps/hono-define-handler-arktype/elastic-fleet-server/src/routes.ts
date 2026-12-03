import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({
  statusCode: type('number.integer').describe('The HTTP status code of the error.'),
  error: type('string').describe('Error type.'),
  'message?': type('string').describe('(optional) Error message.'),
}).describe('Error processing request.')

export type Error = typeof ErrorSchema.infer

export const StatusResponseVersionSchema = type({
  'number?': type('string').describe('The fleet-server version.'),
  'build_hash?': type('string').describe('The commit that the fleet-server was built from.'),
  'build_time?': type('string').describe('The date-time that the fleet-server binary was created.'),
}).describe('Version information included in the response to an authorized status request.')

export type StatusResponseVersion = typeof StatusResponseVersionSchema.infer

export const StatusResponseSchema = type({
  name: type('string').describe('Service name.'),
  status: type(
    "'STARTING' | 'CONFIGURING' | 'HEALTHY' | 'DEGRADED' | 'FAILED' | 'STOPPING' | 'STOPPED' | 'UNKNOWN'",
  ).describe(
    'A Unit state that fleet-server may report.\nUnit state is defined in the elastic-agent-client specification.\n',
  ),
  'version?': StatusResponseVersionSchema,
}).describe('Status response information.')

export type StatusResponse = typeof StatusResponseSchema.infer

export const EnrollMetadataSchema = type({
  user_provided: type('string').describe(
    'An embedded JSON object that holds user-provided meta-data values.\nDefined in fleet-server as a `json.RawMessage`.\nfleet-server does not use these values on enrollment of an agent.\n\nDefined in the elastic-agent as a `map[string]interface{}` with no way to specify any values.\n',
  ),
  local: type('string').describe(
    'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nIf not empty fleet-server will update the value of `local["elastic"]["agent"]["id"]` to the agent ID (assuming the keys exist).\nThe (possibly updated) value is sent by fleet-server when creating the record for a new agent.\n',
  ),
  'tags?': type('string[]').describe(
    'User provided tags for the agent.\nfleet-server will pass the tags to the agent record on enrollment.\n',
  ),
}).describe('Metadata associated with the agent that is enrolling to fleet.')

export type EnrollMetadata = typeof EnrollMetadataSchema.infer

export const EnrollRequestSchema = type({
  'id?': type('string').describe(
    'The ID of the agent.\nThis is the ID that will be used to reference this agent, if no ID is passed one will be generated.\nIf another agent is enrolled with the same ID the other agent will no longer be able to communicate,\nthis new agent is considered a replacement of the other agent. The other agent will be able to continue\nsending data to ES.\n',
  ),
  type: type("'PERMANENT'").describe(
    'The enrollment type of the agent.\nThe agent only supports the PERMANENT value.\nIn the future the enrollment type may be used to indicate agents that use fleet for reporting and monitoring, but do not use policies.\n',
  ),
  'replace_token?': type('string').describe(
    'The replacement token of the agent.\nProvided when an agent could replace an existing agent. This token must match the original enrollment of\nthat agent otherwise it will not be able to enroll.\n',
  ),
  'enrollment_id?': type('string').describe(
    'The enrollment ID of the agent.\nTo replace an agent on enroll fail.\nThe existing agent with a matching enrollment_id will be deleted if it never checked in. The new agent will be enrolled with the enrollment_id.\n',
  ),
  'shared_id?': type('string').describe(
    'The shared ID of the agent.\nTo support pre-existing installs.\n\nNever implemented.\n',
  ),
  metadata: EnrollMetadataSchema,
}).describe('A request to enroll a new agent into fleet.')

export type EnrollRequest = typeof EnrollRequestSchema.infer

export const EnrollResponseItemSchema = type({
  id: type('string').describe('The agent ID'),
  active: type('boolean').describe(
    'If the agent is active in fleet.\nSet to true upon enrollment.\n\nHandling of other values never implemented.\n',
  ),
  policy_id: type('string').describe(
    'The policy ID that the agent is enrolled with. Decoded from the API key used in the request.',
  ),
  type: type('string').describe(
    'The enrollment request type.\n\nHandling of other values never implemented.\n',
  ),
  enrolled_at: type('string').describe('The RFC3339 timestamp that the agent was enrolled at.'),
  user_provided_metadata: type('string').describe(
    'A copy of the user provided metadata from the enrollment request.\n\nCurrently will be empty.\n',
  ),
  local_metadata: type('string').describe(
    'A copy of the (updated) local metadata provided in the enrollment request.\n\nNever used by agent.\n',
  ),
  'actions?': type(type({}))
    .array()
    .describe(
      'Defined in fleet-server and elastic-agent as `[]interface{}`.\n\nNever used by agent.\n',
    ),
  access_api_key_id: type('string').describe(
    'The id of the ApiKey that fleet-server has generated for the enrolling agent.',
  ),
  access_api_key: type('string').describe(
    'The ApiKey token that fleet-server has generated for the enrolling agent.',
  ),
  status: type('string').describe(
    'Agent status from fleet-server.\nfleet-ui may differ.\n\nNever used by agent.\n',
  ),
  tags: type('string[]').describe('A copy of the tags that were sent with the enrollment request.'),
}).describe('Response to a successful enrollment of an agent into fleet.')

export type EnrollResponseItem = typeof EnrollResponseItemSchema.infer

export const EnrollResponseSchema = type({
  action: type('string').describe('The action result. Will have the value "created".'),
  item: EnrollResponseItemSchema,
}).describe('The enrollment action response.')

export type EnrollResponse = typeof EnrollResponseSchema.infer

export const UpgradeMetadataScheduledSchema = type({
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The RFC3339 timestamp the upgrade is scheduled to start at.'),
}).describe('Upgrade metadata for an upgrade that has been scheduled.')

export type UpgradeMetadataScheduled = typeof UpgradeMetadataScheduledSchema.infer

export const UpgradeMetadataDownloadingSchema = type({
  download_percent: type('number').describe('The artifact download progress as a percentage.'),
  'download_rate?': type('number').describe('The artifact download rate as bytes per second.'),
  'retry_error_msg?': type('string').describe(
    'The error message that is a result of a retryable upgrade download failure.',
  ),
  'retry_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The RFC3339 timestamp of the deadline the upgrade download is retried until.'),
}).describe('Upgrade metadata for an upgrade that is downloading.')

export type UpgradeMetadataDownloading = typeof UpgradeMetadataDownloadingSchema.infer

export const UpgradeMetadataFailedSchema = type({
  failed_state: type(
    "'UPG_REQUESTED' | 'UPG_SCHEDULED' | 'UPG_DOWNLOADING' | 'UPG_EXTRACTING' | 'UPG_REPLACING' | 'UPG_RESTARTING' | 'UPG_WATCHING'",
  ).describe('The state where the upgrade failed.'),
  error_msg: type('string').describe('The error message associated with a failed state.'),
}).describe('Upgrade metadata for an upgrade that has failed.')

export type UpgradeMetadataFailed = typeof UpgradeMetadataFailedSchema.infer

export const UpgradeDetailsSchema = type({
  target_version: type('string').describe('The version the agent should upgrade to.'),
  action_id: type('string').describe('The upgrade action ID the details are associated with.'),
  state: type(
    "'UPG_REQUESTED' | 'UPG_SCHEDULED' | 'UPG_DOWNLOADING' | 'UPG_EXTRACTING' | 'UPG_REPLACING' | 'UPG_RESTARTING' | 'UPG_WATCHING' | 'UPG_ROLLBACK' | 'UPG_FAILED'",
  ).describe('The upgrade state.'),
  'metadata?': type(type(UpgradeMetadataScheduledSchema).or(UpgradeMetadataDownloadingSchema))
    .or(UpgradeMetadataFailedSchema)
    .describe('Upgrade status metadata. Determined by state.'),
}).describe(
  'Additional details describing the status of an UPGRADE action delivered by the client (agent) on checkin.\n',
)

export type UpgradeDetails = typeof UpgradeDetailsSchema.infer

export const AvailableRollbacksSchema = type(
  type({
    version: type('string').describe(
      'version of the available rollback target, represented as string',
    ),
    valid_until: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('timestamp indicating when the rollback target will expire'),
  }),
)
  .array()
  .describe('Target versions available for a rollback\n')

export type AvailableRollbacks = typeof AvailableRollbacksSchema.infer

export const UpgradeInformationSchema = type({ 'rollbacks?': AvailableRollbacksSchema }).describe(
  'Container for upgrade information coming from agent\n',
)

export type UpgradeInformation = typeof UpgradeInformationSchema.infer

export const CheckinRequestSchema = type({
  status: type("'online' | 'error' | 'degraded' | 'starting' | 'disconnected'").describe(
    'The agent state, inferred from agent control protocol states.',
  ),
  message: type('string').describe(
    'State message, may be overridden or use the error message of a failing component.',
  ),
  'ack_token?': type('string').describe(
    'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
  ),
  'local_metadata?': type('string').describe(
    'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
  ),
  'components?': type('string').describe(
    'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
  ),
  'poll_timeout?': type(
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  ).describe(
    "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
  ),
  'upgrade_details?': UpgradeDetailsSchema,
  'agent_policy_id?': type('string').describe(
    'The ID of the policy that the agent is currently running.\n',
  ),
  'policy_revision_idx?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The revision of the policy that the agent is currently running.\n'),
  'upgrade?': UpgradeInformationSchema,
})

export type CheckinRequest = typeof CheckinRequestSchema.infer

export const ActionSignatureSchema = type({
  data: type('string.base64').describe(
    'The base64 encoded, UTF-8 JSON serialized action bytes that are signed.',
  ),
  signature: type('string.base64').describe('The base64 encoded signature.'),
}).describe('Optional action signing data.')

export type ActionSignature = typeof ActionSignatureSchema.infer

export const UserInfoSchema = type({
  'username?': type('string').describe('Username of custom user used to run Elastic Agent.'),
  'password?': type('string').describe('Password for user specified by username.'),
  'groupname?': type('string').describe('Custom group used to access Elastic Agent files.'),
}).describe('Optional user info data.')

export type UserInfo = typeof UserInfoSchema.infer

export const ActionPolicyReassignSchema = type({ policy_id: 'string' }).describe(
  'The POLICY_REASSIGN action data.',
)

export type ActionPolicyReassign = typeof ActionPolicyReassignSchema.infer

export const OtelConfigServiceSchema = type({
  'extensions?': type('string[]').describe('List of enabled extensions.'),
  'pipelines?': type({
    '[string]': type({
      'exporters?': type('string[]').describe('list of enabled exporters for each pipeline.'),
      'processors?': type('string[]').describe('list of enabled processors for each pipeline.'),
      'receivers?': type('string[]').describe('list of enabled receivers for each pipeline.'),
    }),
  }),
}).describe('OTel collector pipelines setup.')

export type OtelConfigService = typeof OtelConfigServiceSchema.infer

export const PolicyDataSchema = type({
  'id?': type('string').describe("The policy's ID."),
  'secret_paths?': type('string[]').describe(
    'A list of keys that reference secret values that have been injected into the policy.',
  ),
  'outputs?': type({}).describe(
    'A map of all outputs that the agent running the policy can use to send data to.',
  ),
  'inputs?': type(type({})).array().describe('A list of all inputs that the agent should run.'),
  'extensions?': type({}).describe('OTel collector extensions.'),
  'receivers?': type({}).describe('OTel collector receivers.'),
  'processors?': type({}).describe('OTel collector processors.'),
  'connectors?': type({}).describe('OTel collector connectors.'),
  'exporters?': type({}).describe('OTel collector exporters.'),
  'service?': OtelConfigServiceSchema,
  'revision?': type('number.integer').describe(
    'The revision number of the policy. Should match revision_idx.',
  ),
  'agent?': type({}).describe(
    'Agent configuration details associated with the policy. May include configuration toggling monitoring, uninstallation protection, etc.',
  ),
  'signed?': ActionSignatureSchema,
  'output_permissions?': type({}).describe(
    'Elasticsearch permissions that the agent requires in order to run the policy.',
  ),
  'fleet?': type({}).describe('Agent configuration to describe how to connect to fleet-server.'),
}).describe(
  'The full policy that an agent should run after combining with local configuration/env vars.',
)

export type PolicyData = typeof PolicyDataSchema.infer

export const ActionPolicyChangeSchema = type({ policy: PolicyDataSchema }).describe(
  'The POLICY_CHANGE action data.',
)

export type ActionPolicyChange = typeof ActionPolicyChangeSchema.infer

export const ActionUpgradeSchema = type({
  version: type('string').describe('The version number that the agent should upgrade to.'),
  'source_uri?': type('string').describe('The source of the upgrade artifact.'),
  'sources?': type('string[]').describe('An ordered list of sources for the upgrade artifact.'),
  'rollback?': type('boolean').describe(
    'Indicates if this version change should be performed as a rollback to a previous version.',
  ),
}).describe('the UPGRADE action data.')

export type ActionUpgrade = typeof ActionUpgradeSchema.infer

export const ActionUnenrollSchema = type('unknown').describe('The UNENROLL action data.')

export type ActionUnenroll = typeof ActionUnenrollSchema.infer

export const ActionSettingsSchema = type({
  'log_level?': "'trace' | 'debug' | 'info' | 'warning' | 'error'",
}).describe('The SETTINGS action data.')

export type ActionSettings = typeof ActionSettingsSchema.infer

export const ActionCancelSchema = type({ target_id: 'string' }).describe('The CANCEL action data.')

export type ActionCancel = typeof ActionCancelSchema.infer

export const ActionRequestDiagnosticsSchema = type({
  'additional_metrics?': type("'CPU' | 'CONN'")
    .array()
    .describe('list optional additional metrics.'),
  'exclude_events_log?': type('boolean').describe(
    'Excludes the Events Log from the diagnostic collection.',
  ),
}).describe('The REQUEST_DIAGNOSTICS action data.')

export type ActionRequestDiagnostics = typeof ActionRequestDiagnosticsSchema.infer

export const ActionInputActionSchema = type({}).describe('The INPUT_ACTION action data.')

export type ActionInputAction = typeof ActionInputActionSchema.infer

export const ActionMigrateSchema = type({
  target_uri: type('string').describe('URI of Fleet Server in a target cluster.'),
  enrollment_token: type('string').describe(
    'Enrollment token used to enroll agent to a new cluster.',
  ),
  'settings?': type('string').describe(
    'An embedded JSON object that holds user-provided settings like TLS.\nDefined in fleet-server as a `json.RawMessage`.\n',
  ),
}).describe('The MIGRATE action data.')

export type ActionMigrate = typeof ActionMigrateSchema.infer

export const ActionPrivilegeLevelChangeSchema = type({
  unprivileged: type('boolean').describe(
    'Flag indicating whether target level is unprivileged. If not provided unprivileged is assumed.',
  ),
  'user_info?': UserInfoSchema,
}).describe('The PRIVILEGE_LEVEL_CHANGE action.')

export type ActionPrivilegeLevelChange = typeof ActionPrivilegeLevelChangeSchema.infer

export const ActionUninstallSchema = type('unknown').describe('The UNINSTALL action data.')

export type ActionUninstall = typeof ActionUninstallSchema.infer

export const ActionRestartSchema = type('unknown').describe('The RESTART action data.')

export type ActionRestart = typeof ActionRestartSchema.infer

export const ActionSchema = type({
  agent_id: type('string').describe('The agent ID.'),
  created_at: type('string').describe('Time when the action was created.'),
  'start_time?': type('string').describe(
    'The earliest execution time for the action. Agent will not execute the action before this time. Used for scheduled actions.',
  ),
  'expiration?': type('string').describe(
    'The latest start time for the action. Actions will be dropped by the agent if execution has not started by this time. Used for scheduled actions.',
  ),
  data: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(ActionPolicyReassignSchema).or(ActionPolicyChangeSchema)).or(
                      ActionUpgradeSchema,
                    ),
                  ).or(ActionUnenrollSchema),
                ).or(ActionSettingsSchema),
              ).or(ActionCancelSchema),
            ).or(ActionRequestDiagnosticsSchema),
          ).or(ActionInputActionSchema),
        ).or(ActionMigrateSchema),
      ).or(ActionPrivilegeLevelChangeSchema),
    ).or(ActionUninstallSchema),
  )
    .or(ActionRestartSchema)
    .describe('An embedded action-specific object.'),
  id: type('string').describe('The action ID.'),
  'traceparent?': type('string').describe('APM traceparent for the action.'),
  type: type(
    "'UPGRADE' | 'UNENROLL' | 'POLICY_CHANGE' | 'POLICY_REASSIGN' | 'SETTINGS' | 'INPUT_ACTION' | 'CANCEL' | 'REQUEST_DIAGNOSTICS' | 'MIGRATE' | 'PRIVILEGE_LEVEL_CHANGE' | 'UNINSTALL' | 'RESTART'",
  ).describe(
    'The action type. If fleet-server encounters an action that does not have a type listed below it will be filtered out and an error will be logged.',
  ),
  input_type: type('string').describe(
    'The input type of the action for actions with type `INPUT_ACTION`.',
  ),
  'timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timeout value (in seconds) for actions with type `INPUT_ACTION`.'),
  'signed?': ActionSignatureSchema,
}).describe(
  "An action for an elastic-agent.\nThe structure of the `data` attribute will vary between action types.\nmodel/schema.json has a looser definition of actions and it define's fleet-server's interactions with Elasticsearch when retrieving actions.\n",
)

export type Action = typeof ActionSchema.infer

export const CheckinResponseSchema = type({
  'ack_token?': type('string').describe(
    'The acknowlegment token used to indicate action delivery.',
  ),
  action: type('string').describe('The action result. Set to "checkin".'),
  'actions?': type(ActionSchema).array().describe('A list of actions that the agent must execute.'),
})

export type CheckinResponse = typeof CheckinResponseSchema.infer

export const EventTypeSchema = type("'STATE' | 'ERROR' | 'ACTION_RESULT' | 'ACTION'").describe(
  'The event type of the ack.\nCurrently the elastic-agent will only generate ACTION_RESULT events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
)

export type EventType = typeof EventTypeSchema.infer

export const EventSubtypeSchema = type(
  "'RUNNING' | 'STARTING' | 'IN_PROGRESS' | 'CONFIG' | 'FAILED' | 'STOPPING' | 'STOPPED' | 'DATA_DUMP' | 'ACKNOWLEDGED' | 'UNKNOWN'",
).describe(
  'The subtype of the ack event.\nThe elastic-agent will only generate ACKNOWLEDGED events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
)

export type EventSubtype = typeof EventSubtypeSchema.infer

export const GenericEventSchema = type({
  type: EventTypeSchema,
  subtype: EventSubtypeSchema,
  agent_id: type('string').describe('The ID of the agent that executed the action.'),
  action_id: type('string').describe('The action ID.'),
  message: type('string').describe(
    'An acknowlegement message. The elastic-agent inserts the action ID and action type into this message.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp of the acknowledgement event. Has the format of "2006-01-02T15:04:05.99999-07:00"',
  ),
  'error?': type('string').describe(
    'An error message.\nIf this is non-empty an error has occured when executing the action.\nFor some actions (such as UPGRADE actions) it may result in the action being marked as failed.\n',
  ),
}).describe('A generic ack event for an action. Includes an optional error attribute.')

export type GenericEvent = typeof GenericEventSchema.infer

export const UpgradeEventSchema = type(GenericEventSchema)
  .and(
    type({
      'payload?': type({
        retry: type('boolean').describe('If the agent will retry the upgrade or not.'),
        retry_attempt: type('number.integer').describe(
          'The number of attempts the agent has made so far, -1 indicates no future attempts and that the upgrade has failed.',
        ),
      }).describe(
        "If the payload is part of an upgrade event action ack it will include information about if the agent  will retry the upgrade.\nPayload is only used by upgrade acks and has been replaced in more recent versions by the checkin's upgrade_details attribute.\n",
      ),
    }),
  )
  .describe('The ack event for an upgrade action')

export type UpgradeEvent = typeof UpgradeEventSchema.infer

export const DiagnosticsEventSchema = type(GenericEventSchema)
  .and(
    type({
      'data?': type({
        upload_id: type('string').describe('The upload ID for the diagnostics bundle.'),
      }),
    }),
  )
  .describe('The ack event for a request diagnostics action.')

export type DiagnosticsEvent = typeof DiagnosticsEventSchema.infer

export const InputEventSchema = type(GenericEventSchema)
  .and(
    type({
      action_input_type: type('string').describe('The input_type of the action for input actions.'),
      action_data: type('string').describe(
        'The action data for the input action being acknowledged.',
      ),
      action_response: type('string').describe(
        'The action response for the input action being acknowledged.',
      ),
      started_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the action was started.'),
      completed_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the action was completed.'),
    }),
  )
  .describe('The ack event for an input action.')

export type InputEvent = typeof InputEventSchema.infer

export const AckRequestSchema = type({
  events: type(
    type(type(type(GenericEventSchema).or(UpgradeEventSchema)).or(DiagnosticsEventSchema)).or(
      InputEventSchema,
    ),
  ).array(),
}).describe(
  'The request an elastic-agent sends to fleet-serve to acknowledge the execution of one or more actions.',
)

export type AckRequest = typeof AckRequestSchema.infer

export const AckResponseItemSchema = type({
  status: type('number.integer').describe(
    'An HTTP status code that indicates if the event was processed successfully or not.',
  ),
  'message?': type('string').describe('HTTP status text.'),
}).describe('The results of processing an acknowledgement event.')

export type AckResponseItem = typeof AckResponseItemSchema.infer

export const AckResponseSchema = type({
  action: type('string').describe('The action result. Will have the value "acks".'),
  'errors?': type('boolean').describe(
    'A flag to indicate if one or more errors occured when proccessing events.',
  ),
  'items?': type(AckResponseItemSchema)
    .array()
    .describe('The in-order list of results from processing events.'),
}).describe('Response to processing acknowledgement events.')

export type AckResponse = typeof AckResponseSchema.infer

export const UploadBeginRequestSchema = type({
  file: type({
    'Compression?': type('string').describe(
      'The algorithm used to compress the file. Valid values: br,gzip,deflate,none',
    ),
    'hash?': type({ 'sha256?': type('string').describe('SHA256 of the contents') }).describe(
      'Checksums on the file contents',
    ),
    name: type('string').describe(
      'Name of the file including the extension, without the directory',
    ),
    mime_type: type('string').describe('MIME type of the file'),
    size: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Size of the file contents, in bytes'),
    '+': 'delete',
  }),
  action_id: type('string').describe('ID of the action that requested this file'),
  agent_id: type('string').describe(
    'Identifier of the agent uploading. Matches the ID usually found in agent.id',
  ),
  src: type("'endpoint' | 'agent'").describe('The source integration sending this file'),
  '+': 'delete',
})

export type UploadBeginRequest = typeof UploadBeginRequestSchema.infer

export const UploadBeginResponseSchema = type({
  upload_id: type('string').describe('A unique identifier for the ensuing upload operation'),
  chunk_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The required size (in bytes) that the file must be segmented into for each chunk'),
}).describe('Response to initiating a file upload')

export type UploadBeginResponse = typeof UploadBeginResponseSchema.infer

export const UploadCompleteRequestSchema = type({
  transithash: type({ sha256: type('string').describe('SHA256 hash') }).describe(
    'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
  ),
}).describe('Request to verify and finish an uploaded file')

export type UploadCompleteRequest = typeof UploadCompleteRequestSchema.infer

export const AuditUnenrollRequestSchema = type({
  reason: type("'uninstall' | 'orphaned' | 'key_revoked' | 'migrated'").describe(
    'The unenroll reason',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
  ),
}).describe('Request to add unenroll audit information to an agent document.')

export type AuditUnenrollRequest = typeof AuditUnenrollRequestSchema.infer

export const RequestIdParamsSchema = type('string')
export const ApiVersionParamsSchema = type('string')
export const UserAgentParamsSchema = type('string')

export const ApiVersionHeaderSchema = type('string')
export const RequestIDHeaderSchema = type('string')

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
  header: {
    '~standard': type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })['~standard'],
  },
  response: { '~standard': StatusResponseSchema['~standard'] },
})

export const postApiFleetAgentsEnrollHandler = defineHandler({
  header: {
    '~standard': type({
      'user-agent': 'string',
      'x-request-id?': 'string',
      'elastic-api-version?': 'string',
    })['~standard'],
  },
  json: { '~standard': EnrollRequestSchema['~standard'] },
  response: { '~standard': EnrollResponseSchema['~standard'] },
})

export const postApiFleetAgentsIdCheckinHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'accept-encoding?': 'string',
      'content-encoding?': "'gzip'",
      'user-agent': 'string',
      'x-request-id?': 'string',
      'elastic-api-version?': 'string',
    })['~standard'],
  },
  json: { '~standard': CheckinRequestSchema['~standard'] },
  response: { '~standard': CheckinResponseSchema['~standard'] },
})

export const postApiFleetAgentsIdAcksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })['~standard'],
  },
  json: { '~standard': AckRequestSchema['~standard'] },
  response: { '~standard': AckResponseSchema['~standard'] },
})

export const getApiFleetArtifactsIdSha2Handler = defineHandler({
  param: { '~standard': type({ id: 'string', sha2: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })['~standard'],
  },
})

export const postApiFleetUploadsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })['~standard'],
  },
  json: { '~standard': UploadBeginRequestSchema['~standard'] },
  response: { '~standard': UploadBeginResponseSchema['~standard'] },
})

export const putApiFleetUploadsIdChunkNumHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      chunkNum: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-chunk-sha2': 'string',
      'x-request-id?': 'string',
      'elastic-api-version?': 'string',
    })['~standard'],
  },
})

export const postApiFleetUploadsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })['~standard'],
  },
  json: { '~standard': UploadCompleteRequestSchema['~standard'] },
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const getApiFleetFileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'source?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'elastic-api-version?': 'string', 'x-request-id?': 'string' })['~standard'],
  },
})

export const getApiAgentsUpgradesMajorMinorPatchPgpPublicKeyHandler = defineHandler({
  param: {
    '~standard': type({
      major: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      minor: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      patch: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'elastic-api-version?': 'string', 'x-request-id?': 'string' })['~standard'],
  },
})

export const postApiFleetAgentsIdAuditUnenrollHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })['~standard'],
  },
  json: { '~standard': AuditUnenrollRequestSchema['~standard'] },
})
