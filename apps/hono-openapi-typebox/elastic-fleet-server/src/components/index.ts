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

export const ErrorSchema = Type.Object(
  {
    statusCode: Type.Integer({ description: 'The HTTP status code of the error.' }),
    error: Type.String({ description: 'Error type.' }),
    message: Type.Optional(Type.String({ description: '(optional) Error message.' })),
  },
  { ref: 'error', description: 'Error processing request.' },
)

export type Error = Static<typeof ErrorSchema>

export const StatusResponseVersionSchema = Type.Object(
  {
    number: Type.Optional(Type.String({ description: 'The fleet-server version.' })),
    build_hash: Type.Optional(
      Type.String({ description: 'The commit that the fleet-server was built from.' }),
    ),
    build_time: Type.Optional(
      Type.String({ description: 'The date-time that the fleet-server binary was created.' }),
    ),
  },
  {
    ref: 'statusResponseVersion',
    description: 'Version information included in the response to an authorized status request.',
  },
)

export type StatusResponseVersion = Static<typeof StatusResponseVersionSchema>

export const StatusResponseSchema = Type.Object(
  {
    name: Type.String({ description: 'Service name.' }),
    status: Type.Union(
      [
        Type.Literal('STARTING'),
        Type.Literal('CONFIGURING'),
        Type.Literal('HEALTHY'),
        Type.Literal('DEGRADED'),
        Type.Literal('FAILED'),
        Type.Literal('STOPPING'),
        Type.Literal('STOPPED'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          'A Unit state that fleet-server may report.\nUnit state is defined in the elastic-agent-client specification.\n',
      },
    ),
    version: Type.Optional(StatusResponseVersionSchema),
  },
  { ref: 'statusResponse', description: 'Status response information.' },
)

export type StatusResponse = Static<typeof StatusResponseSchema>

export const EnrollMetadataSchema = Type.Object(
  {
    user_provided: Type.String({
      description:
        'An embedded JSON object that holds user-provided meta-data values.\nDefined in fleet-server as a `json.RawMessage`.\nfleet-server does not use these values on enrollment of an agent.\n\nDefined in the elastic-agent as a `map[string]interface{}` with no way to specify any values.\n',
      deprecated: true,
    }),
    local: Type.String({
      description:
        'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nIf not empty fleet-server will update the value of `local["elastic"]["agent"]["id"]` to the agent ID (assuming the keys exist).\nThe (possibly updated) value is sent by fleet-server when creating the record for a new agent.\n',
    }),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'User provided tags for the agent.\nfleet-server will pass the tags to the agent record on enrollment.\n',
      }),
    ),
  },
  {
    ref: 'enrollMetadata',
    description: 'Metadata associated with the agent that is enrolling to fleet.',
  },
)

export type EnrollMetadata = Static<typeof EnrollMetadataSchema>

export const EnrollRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the agent.\nThis is the ID that will be used to reference this agent, if no ID is passed one will be generated.\nIf another agent is enrolled with the same ID the other agent will no longer be able to communicate,\nthis new agent is considered a replacement of the other agent. The other agent will be able to continue\nsending data to ES.\n',
      }),
    ),
    type: Type.Literal('PERMANENT', {
      description:
        'The enrollment type of the agent.\nThe agent only supports the PERMANENT value.\nIn the future the enrollment type may be used to indicate agents that use fleet for reporting and monitoring, but do not use policies.\n',
    }),
    replace_token: Type.Optional(
      Type.String({
        description:
          'The replacement token of the agent.\nProvided when an agent could replace an existing agent. This token must match the original enrollment of\nthat agent otherwise it will not be able to enroll.\n',
      }),
    ),
    enrollment_id: Type.Optional(
      Type.String({
        description:
          'The enrollment ID of the agent.\nTo replace an agent on enroll fail.\nThe existing agent with a matching enrollment_id will be deleted if it never checked in. The new agent will be enrolled with the enrollment_id.\n',
      }),
    ),
    shared_id: Type.Optional(
      Type.String({
        description:
          'The shared ID of the agent.\nTo support pre-existing installs.\n\nNever implemented.\n',
        deprecated: true,
      }),
    ),
    metadata: EnrollMetadataSchema,
  },
  { ref: 'enrollRequest', description: 'A request to enroll a new agent into fleet.' },
)

export type EnrollRequest = Static<typeof EnrollRequestSchema>

export const EnrollResponseItemSchema = Type.Object(
  {
    id: Type.String({ description: 'The agent ID' }),
    active: Type.Boolean({
      description:
        'If the agent is active in fleet.\nSet to true upon enrollment.\n\nHandling of other values never implemented.\n',
      deprecated: true,
    }),
    policy_id: Type.String({
      description:
        'The policy ID that the agent is enrolled with. Decoded from the API key used in the request.',
    }),
    type: Type.String({
      description: 'The enrollment request type.\n\nHandling of other values never implemented.\n',
      deprecated: true,
    }),
    enrolled_at: Type.String({
      description: 'The RFC3339 timestamp that the agent was enrolled at.',
    }),
    user_provided_metadata: Type.String({
      description:
        'A copy of the user provided metadata from the enrollment request.\n\nCurrently will be empty.\n',
      deprecated: true,
    }),
    local_metadata: Type.String({
      description:
        'A copy of the (updated) local metadata provided in the enrollment request.\n\nNever used by agent.\n',
      deprecated: true,
    }),
    actions: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'Defined in fleet-server and elastic-agent as `[]interface{}`.\n\nNever used by agent.\n',
        deprecated: true,
      }),
    ),
    access_api_key_id: Type.String({
      description: 'The id of the ApiKey that fleet-server has generated for the enrolling agent.',
    }),
    access_api_key: Type.String({
      description: 'The ApiKey token that fleet-server has generated for the enrolling agent.',
    }),
    status: Type.String({
      description:
        'Agent status from fleet-server.\nfleet-ui may differ.\n\nNever used by agent.\n',
      deprecated: true,
    }),
    tags: Type.Array(Type.String(), {
      description: 'A copy of the tags that were sent with the enrollment request.',
    }),
  },
  {
    ref: 'enrollResponseItem',
    description: 'Response to a successful enrollment of an agent into fleet.',
  },
)

export type EnrollResponseItem = Static<typeof EnrollResponseItemSchema>

export const EnrollResponseSchema = Type.Object(
  {
    action: Type.String({ description: 'The action result. Will have the value "created".' }),
    item: EnrollResponseItemSchema,
  },
  { ref: 'enrollResponse', description: 'The enrollment action response.' },
)

export type EnrollResponse = Static<typeof EnrollResponseSchema>

export const UpgradeMetadataScheduledSchema = Type.Object(
  {
    scheduled_at: Type.String({
      format: 'date-time',
      description: 'The RFC3339 timestamp the upgrade is scheduled to start at.',
    }),
  },
  {
    ref: 'upgrade_metadata_scheduled',
    description: 'Upgrade metadata for an upgrade that has been scheduled.',
  },
)

export type UpgradeMetadataScheduled = Static<typeof UpgradeMetadataScheduledSchema>

export const UpgradeMetadataDownloadingSchema = Type.Object(
  {
    download_percent: Type.Number({
      description: 'The artifact download progress as a percentage.',
    }),
    download_rate: Type.Optional(
      Type.Number({ description: 'The artifact download rate as bytes per second.' }),
    ),
    retry_error_msg: Type.Optional(
      Type.String({
        description: 'The error message that is a result of a retryable upgrade download failure.',
      }),
    ),
    retry_until: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The RFC3339 timestamp of the deadline the upgrade download is retried until.',
      }),
    ),
  },
  {
    ref: 'upgrade_metadata_downloading',
    description: 'Upgrade metadata for an upgrade that is downloading.',
  },
)

export type UpgradeMetadataDownloading = Static<typeof UpgradeMetadataDownloadingSchema>

export const UpgradeMetadataFailedSchema = Type.Object(
  {
    failed_state: Type.Union(
      [
        Type.Literal('UPG_REQUESTED'),
        Type.Literal('UPG_SCHEDULED'),
        Type.Literal('UPG_DOWNLOADING'),
        Type.Literal('UPG_EXTRACTING'),
        Type.Literal('UPG_REPLACING'),
        Type.Literal('UPG_RESTARTING'),
        Type.Literal('UPG_WATCHING'),
      ],
      { description: 'The state where the upgrade failed.' },
    ),
    error_msg: Type.String({ description: 'The error message associated with a failed state.' }),
  },
  {
    ref: 'upgrade_metadata_failed',
    description: 'Upgrade metadata for an upgrade that has failed.',
  },
)

export type UpgradeMetadataFailed = Static<typeof UpgradeMetadataFailedSchema>

export const UpgradeDetailsSchema = Type.Object(
  {
    target_version: Type.String({ description: 'The version the agent should upgrade to.' }),
    action_id: Type.String({
      description: 'The upgrade action ID the details are associated with.',
    }),
    state: Type.Union(
      [
        Type.Literal('UPG_REQUESTED'),
        Type.Literal('UPG_SCHEDULED'),
        Type.Literal('UPG_DOWNLOADING'),
        Type.Literal('UPG_EXTRACTING'),
        Type.Literal('UPG_REPLACING'),
        Type.Literal('UPG_RESTARTING'),
        Type.Literal('UPG_WATCHING'),
        Type.Literal('UPG_ROLLBACK'),
        Type.Literal('UPG_FAILED'),
      ],
      { description: 'The upgrade state.' },
    ),
    metadata: Type.Optional(
      Type.Union(
        [
          UpgradeMetadataScheduledSchema,
          UpgradeMetadataDownloadingSchema,
          UpgradeMetadataFailedSchema,
        ],
        { description: 'Upgrade status metadata. Determined by state.' },
      ),
    ),
  },
  {
    ref: 'upgrade_details',
    description:
      'Additional details describing the status of an UPGRADE action delivered by the client (agent) on checkin.\n',
  },
)

export type UpgradeDetails = Static<typeof UpgradeDetailsSchema>

export const AvailableRollbacksSchema = Type.Array(
  Type.Object({
    version: Type.String({
      description: 'version of the available rollback target, represented as string',
    }),
    valid_until: Type.String({
      format: 'date-time',
      description: 'timestamp indicating when the rollback target will expire',
    }),
  }),
  { ref: 'available_rollbacks', description: 'Target versions available for a rollback\n' },
)

export type AvailableRollbacks = Static<typeof AvailableRollbacksSchema>

export const UpgradeInformationSchema = Type.Object(
  { rollbacks: Type.Optional(AvailableRollbacksSchema) },
  {
    ref: 'upgrade_information',
    description: 'Container for upgrade information coming from agent\n',
  },
)

export type UpgradeInformation = Static<typeof UpgradeInformationSchema>

export const CheckinRequestSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('online'),
        Type.Literal('error'),
        Type.Literal('degraded'),
        Type.Literal('starting'),
        Type.Literal('disconnected'),
      ],
      { description: 'The agent state, inferred from agent control protocol states.' },
    ),
    message: Type.String({
      description:
        'State message, may be overridden or use the error message of a failing component.',
    }),
    ack_token: Type.Optional(
      Type.String({
        description:
          'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
      }),
    ),
    local_metadata: Type.Optional(
      Type.String({
        description:
          'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
      }),
    ),
    components: Type.Optional(
      Type.String({
        description:
          'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
      }),
    ),
    poll_timeout: Type.Optional(
      Type.String({
        description:
          "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
      }),
    ),
    upgrade_details: Type.Optional(UpgradeDetailsSchema),
    agent_policy_id: Type.Optional(
      Type.String({ description: 'The ID of the policy that the agent is currently running.\n' }),
    ),
    policy_revision_idx: Type.Optional(
      Type.Integer({
        description: 'The revision of the policy that the agent is currently running.\n',
      }),
    ),
    upgrade: Type.Optional(UpgradeInformationSchema),
  },
  { ref: 'checkinRequest' },
)

export type CheckinRequest = Static<typeof CheckinRequestSchema>

export const ActionSignatureSchema = Type.Object(
  {
    data: Type.String({
      description: 'The base64 encoded, UTF-8 JSON serialized action bytes that are signed.',
    }),
    signature: Type.String({ description: 'The base64 encoded signature.' }),
  },
  { ref: 'actionSignature', description: 'Optional action signing data.' },
)

export type ActionSignature = Static<typeof ActionSignatureSchema>

export const UserInfoSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({ description: 'Username of custom user used to run Elastic Agent.' }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Password for user specified by username.' }),
    ),
    groupname: Type.Optional(
      Type.String({ description: 'Custom group used to access Elastic Agent files.' }),
    ),
  },
  { ref: 'userInfo', description: 'Optional user info data.' },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const ActionPolicyReassignSchema = Type.Object(
  { policy_id: Type.String() },
  { ref: 'actionPolicyReassign', description: 'The POLICY_REASSIGN action data.' },
)

export type ActionPolicyReassign = Static<typeof ActionPolicyReassignSchema>

export const OtelConfigServiceSchema = Type.Object(
  {
    extensions: Type.Optional(
      Type.Array(Type.String(), { description: 'List of enabled extensions.' }),
    ),
    pipelines: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          exporters: Type.Optional(
            Type.Array(Type.String(), {
              description: 'list of enabled exporters for each pipeline.',
            }),
          ),
          processors: Type.Optional(
            Type.Array(Type.String(), {
              description: 'list of enabled processors for each pipeline.',
            }),
          ),
          receivers: Type.Optional(
            Type.Array(Type.String(), {
              description: 'list of enabled receivers for each pipeline.',
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'otelConfigService', description: 'OTel collector pipelines setup.' },
)

export type OtelConfigService = Static<typeof OtelConfigServiceSchema>

export const PolicyDataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The policy's ID." })),
    secret_paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of keys that reference secret values that have been injected into the policy.',
      }),
    ),
    outputs: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A map of all outputs that the agent running the policy can use to send data to.',
        },
      ),
    ),
    inputs: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'A list of all inputs that the agent should run.',
      }),
    ),
    extensions: Type.Optional(Type.Object({}, { description: 'OTel collector extensions.' })),
    receivers: Type.Optional(Type.Object({}, { description: 'OTel collector receivers.' })),
    processors: Type.Optional(Type.Object({}, { description: 'OTel collector processors.' })),
    connectors: Type.Optional(Type.Object({}, { description: 'OTel collector connectors.' })),
    exporters: Type.Optional(Type.Object({}, { description: 'OTel collector exporters.' })),
    service: Type.Optional(OtelConfigServiceSchema),
    revision: Type.Optional(
      Type.Integer({
        description: 'The revision number of the policy. Should match revision_idx.',
      }),
    ),
    agent: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Agent configuration details associated with the policy. May include configuration toggling monitoring, uninstallation protection, etc.',
        },
      ),
    ),
    signed: Type.Optional(ActionSignatureSchema),
    output_permissions: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Elasticsearch permissions that the agent requires in order to run the policy.',
        },
      ),
    ),
    fleet: Type.Optional(
      Type.Object(
        {},
        { description: 'Agent configuration to describe how to connect to fleet-server.' },
      ),
    ),
  },
  {
    ref: 'policyData',
    description:
      'The full policy that an agent should run after combining with local configuration/env vars.',
  },
)

export type PolicyData = Static<typeof PolicyDataSchema>

export const ActionPolicyChangeSchema = Type.Object(
  { policy: PolicyDataSchema },
  { ref: 'actionPolicyChange', description: 'The POLICY_CHANGE action data.' },
)

export type ActionPolicyChange = Static<typeof ActionPolicyChangeSchema>

export const ActionUpgradeSchema = Type.Object(
  {
    version: Type.String({ description: 'The version number that the agent should upgrade to.' }),
    source_uri: Type.Optional(
      Type.String({ description: 'The source of the upgrade artifact.', deprecated: true }),
    ),
    sources: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An ordered list of sources for the upgrade artifact.',
      }),
    ),
    rollback: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this version change should be performed as a rollback to a previous version.',
      }),
    ),
  },
  { ref: 'actionUpgrade', description: 'the UPGRADE action data.' },
)

export type ActionUpgrade = Static<typeof ActionUpgradeSchema>

export const ActionUnenrollSchema = Type.Any({
  ref: 'actionUnenroll',
  description: 'The UNENROLL action data.',
})

export type ActionUnenroll = Static<typeof ActionUnenrollSchema>

export const ActionSettingsSchema = Type.Object(
  {
    log_level: Type.Optional(
      Type.Union([
        Type.Literal('trace'),
        Type.Literal('debug'),
        Type.Literal('info'),
        Type.Literal('warning'),
        Type.Literal('error'),
      ]),
    ),
  },
  { ref: 'actionSettings', description: 'The SETTINGS action data.' },
)

export type ActionSettings = Static<typeof ActionSettingsSchema>

export const ActionCancelSchema = Type.Object(
  { target_id: Type.String() },
  { ref: 'actionCancel', description: 'The CANCEL action data.' },
)

export type ActionCancel = Static<typeof ActionCancelSchema>

export const ActionRequestDiagnosticsSchema = Type.Object(
  {
    additional_metrics: Type.Optional(
      Type.Array(Type.Union([Type.Literal('CPU'), Type.Literal('CONN')]), {
        description: 'list optional additional metrics.',
      }),
    ),
    exclude_events_log: Type.Optional(
      Type.Boolean({ description: 'Excludes the Events Log from the diagnostic collection.' }),
    ),
  },
  { ref: 'actionRequestDiagnostics', description: 'The REQUEST_DIAGNOSTICS action data.' },
)

export type ActionRequestDiagnostics = Static<typeof ActionRequestDiagnosticsSchema>

export const ActionInputActionSchema = Type.Object(
  {},
  { ref: 'actionInputAction', description: 'The INPUT_ACTION action data.' },
)

export type ActionInputAction = Static<typeof ActionInputActionSchema>

export const ActionMigrateSchema = Type.Object(
  {
    target_uri: Type.String({ description: 'URI of Fleet Server in a target cluster.' }),
    enrollment_token: Type.String({
      description: 'Enrollment token used to enroll agent to a new cluster.',
    }),
    settings: Type.Optional(
      Type.String({
        description:
          'An embedded JSON object that holds user-provided settings like TLS.\nDefined in fleet-server as a `json.RawMessage`.\n',
      }),
    ),
  },
  { ref: 'actionMigrate', description: 'The MIGRATE action data.' },
)

export type ActionMigrate = Static<typeof ActionMigrateSchema>

export const ActionPrivilegeLevelChangeSchema = Type.Object(
  {
    unprivileged: Type.Boolean({
      description:
        'Flag indicating whether target level is unprivileged. If not provided unprivileged is assumed.',
    }),
    user_info: Type.Optional(UserInfoSchema),
  },
  { ref: 'actionPrivilegeLevelChange', description: 'The PRIVILEGE_LEVEL_CHANGE action.' },
)

export type ActionPrivilegeLevelChange = Static<typeof ActionPrivilegeLevelChangeSchema>

export const ActionUninstallSchema = Type.Any({
  ref: 'actionUninstall',
  description: 'The UNINSTALL action data.',
})

export type ActionUninstall = Static<typeof ActionUninstallSchema>

export const ActionRestartSchema = Type.Any({
  ref: 'actionRestart',
  description: 'The RESTART action data.',
})

export type ActionRestart = Static<typeof ActionRestartSchema>

export const ActionSchema = Type.Object(
  {
    agent_id: Type.String({ description: 'The agent ID.' }),
    created_at: Type.String({ description: 'Time when the action was created.' }),
    start_time: Type.Optional(
      Type.String({
        description:
          'The earliest execution time for the action. Agent will not execute the action before this time. Used for scheduled actions.',
      }),
    ),
    expiration: Type.Optional(
      Type.String({
        description:
          'The latest start time for the action. Actions will be dropped by the agent if execution has not started by this time. Used for scheduled actions.',
      }),
    ),
    data: Type.Union(
      [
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
      ],
      { description: 'An embedded action-specific object.' },
    ),
    id: Type.String({ description: 'The action ID.' }),
    traceparent: Type.Optional(Type.String({ description: 'APM traceparent for the action.' })),
    type: Type.Union(
      [
        Type.Literal('UPGRADE'),
        Type.Literal('UNENROLL'),
        Type.Literal('POLICY_CHANGE'),
        Type.Literal('POLICY_REASSIGN'),
        Type.Literal('SETTINGS'),
        Type.Literal('INPUT_ACTION'),
        Type.Literal('CANCEL'),
        Type.Literal('REQUEST_DIAGNOSTICS'),
        Type.Literal('MIGRATE'),
        Type.Literal('PRIVILEGE_LEVEL_CHANGE'),
        Type.Literal('UNINSTALL'),
        Type.Literal('RESTART'),
      ],
      {
        description:
          'The action type. If fleet-server encounters an action that does not have a type listed below it will be filtered out and an error will be logged.',
      },
    ),
    input_type: Type.String({
      description: 'The input type of the action for actions with type `INPUT_ACTION`.',
    }),
    timeout: Type.Optional(
      Type.Integer({
        description: 'The timeout value (in seconds) for actions with type `INPUT_ACTION`.',
      }),
    ),
    signed: Type.Optional(ActionSignatureSchema),
  },
  {
    ref: 'action',
    description:
      "An action for an elastic-agent.\nThe structure of the `data` attribute will vary between action types.\nmodel/schema.json has a looser definition of actions and it define's fleet-server's interactions with Elasticsearch when retrieving actions.\n",
  },
)

export type Action = Static<typeof ActionSchema>

export const CheckinResponseSchema = Type.Object(
  {
    ack_token: Type.Optional(
      Type.String({ description: 'The acknowlegment token used to indicate action delivery.' }),
    ),
    action: Type.String({ description: 'The action result. Set to "checkin".' }),
    actions: Type.Optional(
      Type.Array(ActionSchema, { description: 'A list of actions that the agent must execute.' }),
    ),
  },
  { ref: 'checkinResponse' },
)

export type CheckinResponse = Static<typeof CheckinResponseSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('STATE'),
    Type.Literal('ERROR'),
    Type.Literal('ACTION_RESULT'),
    Type.Literal('ACTION'),
  ],
  {
    ref: 'eventType',
    description:
      'The event type of the ack.\nCurrently the elastic-agent will only generate ACTION_RESULT events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
    deprecated: true,
  },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventSubtypeSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('STARTING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('CONFIG'),
    Type.Literal('FAILED'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('DATA_DUMP'),
    Type.Literal('ACKNOWLEDGED'),
    Type.Literal('UNKNOWN'),
  ],
  {
    ref: 'eventSubtype',
    description:
      'The subtype of the ack event.\nThe elastic-agent will only generate ACKNOWLEDGED events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
    deprecated: true,
  },
)

export type EventSubtype = Static<typeof EventSubtypeSchema>

export const GenericEventSchema = Type.Object(
  {
    type: EventTypeSchema,
    subtype: EventSubtypeSchema,
    agent_id: Type.String({ description: 'The ID of the agent that executed the action.' }),
    action_id: Type.String({ description: 'The action ID.' }),
    message: Type.String({
      description:
        'An acknowlegement message. The elastic-agent inserts the action ID and action type into this message.',
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The timestamp of the acknowledgement event. Has the format of "2006-01-02T15:04:05.99999-07:00"',
    }),
    error: Type.Optional(
      Type.String({
        description:
          'An error message.\nIf this is non-empty an error has occured when executing the action.\nFor some actions (such as UPGRADE actions) it may result in the action being marked as failed.\n',
      }),
    ),
  },
  {
    ref: 'genericEvent',
    description: 'A generic ack event for an action. Includes an optional error attribute.',
  },
)

export type GenericEvent = Static<typeof GenericEventSchema>

export const UpgradeEventSchema = Type.Intersect(
  [
    GenericEventSchema,
    Type.Object(
      {
        payload: Type.Optional(
          Type.Object(
            {
              retry: Type.Boolean({ description: 'If the agent will retry the upgrade or not.' }),
              retry_attempt: Type.Integer({
                description:
                  'The number of attempts the agent has made so far, -1 indicates no future attempts and that the upgrade has failed.',
              }),
            },
            {
              description:
                "If the payload is part of an upgrade event action ack it will include information about if the agent  will retry the upgrade.\nPayload is only used by upgrade acks and has been replaced in more recent versions by the checkin's upgrade_details attribute.\n",
              deprecated: true,
            },
          ),
        ),
      },
      { deprecated: true },
    ),
  ],
  { ref: 'upgradeEvent', description: 'The ack event for an upgrade action' },
)

export type UpgradeEvent = Static<typeof UpgradeEventSchema>

export const DiagnosticsEventSchema = Type.Intersect(
  [
    GenericEventSchema,
    Type.Object({
      data: Type.Optional(
        Type.Object({
          upload_id: Type.String({ description: 'The upload ID for the diagnostics bundle.' }),
        }),
      ),
    }),
  ],
  { ref: 'diagnosticsEvent', description: 'The ack event for a request diagnostics action.' },
)

export type DiagnosticsEvent = Static<typeof DiagnosticsEventSchema>

export const InputEventSchema = Type.Intersect(
  [
    GenericEventSchema,
    Type.Object({
      action_input_type: Type.String({
        description: 'The input_type of the action for input actions.',
      }),
      action_data: Type.String({
        description: 'The action data for the input action being acknowledged.',
      }),
      action_response: Type.String({
        description: 'The action response for the input action being acknowledged.',
      }),
      started_at: Type.String({
        format: 'date-time',
        description: 'The time at which the action was started.',
      }),
      completed_at: Type.String({
        format: 'date-time',
        description: 'The time at which the action was completed.',
      }),
    }),
  ],
  { ref: 'inputEvent', description: 'The ack event for an input action.' },
)

export type InputEvent = Static<typeof InputEventSchema>

export const AckRequestSchema = Type.Object(
  {
    events: Type.Array(
      Type.Union([
        GenericEventSchema,
        UpgradeEventSchema,
        DiagnosticsEventSchema,
        InputEventSchema,
      ]),
    ),
  },
  {
    ref: 'ackRequest',
    description:
      'The request an elastic-agent sends to fleet-serve to acknowledge the execution of one or more actions.',
  },
)

export type AckRequest = Static<typeof AckRequestSchema>

export const AckResponseItemSchema = Type.Object(
  {
    status: Type.Integer({
      description:
        'An HTTP status code that indicates if the event was processed successfully or not.',
    }),
    message: Type.Optional(Type.String({ description: 'HTTP status text.' })),
  },
  { ref: 'ackResponseItem', description: 'The results of processing an acknowledgement event.' },
)

export type AckResponseItem = Static<typeof AckResponseItemSchema>

export const AckResponseSchema = Type.Object(
  {
    action: Type.String({ description: 'The action result. Will have the value "acks".' }),
    errors: Type.Optional(
      Type.Boolean({
        description: 'A flag to indicate if one or more errors occured when proccessing events.',
      }),
    ),
    items: Type.Optional(
      Type.Array(AckResponseItemSchema, {
        description: 'The in-order list of results from processing events.',
      }),
    ),
  },
  { ref: 'ackResponse', description: 'Response to processing acknowledgement events.' },
)

export type AckResponse = Static<typeof AckResponseSchema>

export const UploadBeginRequestSchema = Type.Object(
  {
    file: Type.Object({
      Compression: Type.Optional(
        Type.String({
          description:
            'The algorithm used to compress the file. Valid values: br,gzip,deflate,none',
          examples: ['deflate'],
        }),
      ),
      hash: Type.Optional(
        Type.Object(
          {
            sha256: Type.Optional(
              Type.String({
                description: 'SHA256 of the contents',
                examples: ['04f81394bababa0fb31e6ad2d703c875eb46dc254527e39ff316564c0dc339e2'],
              }),
            ),
          },
          { description: 'Checksums on the file contents' },
        ),
      ),
      name: Type.String({
        description: 'Name of the file including the extension, without the directory',
        examples: ['yankees-stats.zip'],
      }),
      mime_type: Type.String({
        description: 'MIME type of the file',
        examples: ['application/zip'],
      }),
      size: Type.Integer({
        description: 'Size of the file contents, in bytes',
        examples: [8276748],
      }),
    }),
    action_id: Type.String({
      description: 'ID of the action that requested this file',
      examples: ['2f440d31-2ea4-42f8-b0f2-4b6e98e8dc5e'],
    }),
    agent_id: Type.String({
      description: 'Identifier of the agent uploading. Matches the ID usually found in agent.id',
      examples: ['9347e918-5e00-48b0-b302-a09f9258a46d'],
    }),
    src: Type.Union([Type.Literal('endpoint'), Type.Literal('agent')], {
      description: 'The source integration sending this file',
    }),
  },
  { ref: 'uploadBeginRequest' },
)

export type UploadBeginRequest = Static<typeof UploadBeginRequestSchema>

export const UploadBeginResponseSchema = Type.Object(
  {
    upload_id: Type.String({
      description: 'A unique identifier for the ensuing upload operation',
      examples: ['fbc8e23c-055d-461e-87f7-b0d1b57f14b4'],
    }),
    chunk_size: Type.Integer({
      description:
        'The required size (in bytes) that the file must be segmented into for each chunk',
      examples: [4194304],
    }),
  },
  { ref: 'uploadBeginResponse', description: 'Response to initiating a file upload' },
)

export type UploadBeginResponse = Static<typeof UploadBeginResponseSchema>

export const UploadCompleteRequestSchema = Type.Object(
  {
    transithash: Type.Object(
      {
        sha256: Type.String({
          description: 'SHA256 hash',
          examples: ['83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f'],
        }),
      },
      {
        description:
          'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
      },
    ),
  },
  { ref: 'uploadCompleteRequest', description: 'Request to verify and finish an uploaded file' },
)

export type UploadCompleteRequest = Static<typeof UploadCompleteRequestSchema>

export const AuditUnenrollRequestSchema = Type.Object(
  {
    reason: Type.Union(
      [
        Type.Literal('uninstall'),
        Type.Literal('orphaned'),
        Type.Literal('key_revoked'),
        Type.Literal('migrated'),
      ],
      { description: 'The unenroll reason', examples: ['uninstall'] },
    ),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
    }),
  },
  {
    ref: 'auditUnenrollRequest',
    description: 'Request to add unenroll audit information to an agent document.',
  },
)

export type AuditUnenrollRequest = Static<typeof AuditUnenrollRequestSchema>

export const RequestIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiVersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserAgentParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiVersionHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const RequestIDHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
