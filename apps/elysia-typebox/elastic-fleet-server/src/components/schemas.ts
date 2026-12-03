import { t } from 'elysia'

export const ErrorSchema = t.Object(
  {
    statusCode: t.Integer({
      maximum: 9007199254740991,
      description: 'The HTTP status code of the error.',
    }),
    error: t.String({ description: 'Error type.' }),
    message: t.Optional(t.String({ description: '(optional) Error message.' })),
  },
  { description: 'Error processing request.' },
)

export const StatusResponseVersionSchema = t.Object(
  {
    number: t.Optional(t.String({ description: 'The fleet-server version.' })),
    build_hash: t.Optional(
      t.String({ description: 'The commit that the fleet-server was built from.' }),
    ),
    build_time: t.Optional(
      t.String({ description: 'The date-time that the fleet-server binary was created.' }),
    ),
  },
  { description: 'Version information included in the response to an authorized status request.' },
)

export const StatusResponseSchema = t.Object(
  {
    name: t.String({ description: 'Service name.' }),
    status: t.UnionEnum(
      [
        'STARTING',
        'CONFIGURING',
        'HEALTHY',
        'DEGRADED',
        'FAILED',
        'STOPPING',
        'STOPPED',
        'UNKNOWN',
      ],
      {
        description:
          'A Unit state that fleet-server may report.\nUnit state is defined in the elastic-agent-client specification.\n',
        default: undefined,
      },
    ),
    version: t.Optional(StatusResponseVersionSchema),
  },
  { description: 'Status response information.' },
)

export const EnrollMetadataSchema = t.Object(
  {
    user_provided: t.String({
      description:
        'An embedded JSON object that holds user-provided meta-data values.\nDefined in fleet-server as a `json.RawMessage`.\nfleet-server does not use these values on enrollment of an agent.\n\nDefined in the elastic-agent as a `map[string]interface{}` with no way to specify any values.\n',
      deprecated: true,
    }),
    local: t.String({
      description:
        'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nIf not empty fleet-server will update the value of `local["elastic"]["agent"]["id"]` to the agent ID (assuming the keys exist).\nThe (possibly updated) value is sent by fleet-server when creating the record for a new agent.\n',
    }),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'User provided tags for the agent.\nfleet-server will pass the tags to the agent record on enrollment.\n',
      }),
    ),
  },
  { description: 'Metadata associated with the agent that is enrolling to fleet.' },
)

export const EnrollRequestSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'The ID of the agent.\nThis is the ID that will be used to reference this agent, if no ID is passed one will be generated.\nIf another agent is enrolled with the same ID the other agent will no longer be able to communicate,\nthis new agent is considered a replacement of the other agent. The other agent will be able to continue\nsending data to ES.\n',
      }),
    ),
    type: t.Literal('PERMANENT', {
      description:
        'The enrollment type of the agent.\nThe agent only supports the PERMANENT value.\nIn the future the enrollment type may be used to indicate agents that use fleet for reporting and monitoring, but do not use policies.\n',
    }),
    replace_token: t.Optional(
      t.String({
        description:
          'The replacement token of the agent.\nProvided when an agent could replace an existing agent. This token must match the original enrollment of\nthat agent otherwise it will not be able to enroll.\n',
      }),
    ),
    enrollment_id: t.Optional(
      t.String({
        description:
          'The enrollment ID of the agent.\nTo replace an agent on enroll fail.\nThe existing agent with a matching enrollment_id will be deleted if it never checked in. The new agent will be enrolled with the enrollment_id.\n',
      }),
    ),
    shared_id: t.Optional(
      t.String({
        description:
          'The shared ID of the agent.\nTo support pre-existing installs.\n\nNever implemented.\n',
        deprecated: true,
      }),
    ),
    metadata: EnrollMetadataSchema,
  },
  { description: 'A request to enroll a new agent into fleet.' },
)

export const EnrollResponseItemSchema = t.Object(
  {
    id: t.String({ description: 'The agent ID' }),
    active: t.Boolean({
      description:
        'If the agent is active in fleet.\nSet to true upon enrollment.\n\nHandling of other values never implemented.\n',
      deprecated: true,
    }),
    policy_id: t.String({
      description:
        'The policy ID that the agent is enrolled with. Decoded from the API key used in the request.',
    }),
    type: t.String({
      description: 'The enrollment request type.\n\nHandling of other values never implemented.\n',
      deprecated: true,
    }),
    enrolled_at: t.String({ description: 'The RFC3339 timestamp that the agent was enrolled at.' }),
    user_provided_metadata: t.String({
      description:
        'A copy of the user provided metadata from the enrollment request.\n\nCurrently will be empty.\n',
      deprecated: true,
    }),
    local_metadata: t.String({
      description:
        'A copy of the (updated) local metadata provided in the enrollment request.\n\nNever used by agent.\n',
      deprecated: true,
    }),
    actions: t.Optional(
      t.Array(t.Object({}), {
        description:
          'Defined in fleet-server and elastic-agent as `[]interface{}`.\n\nNever used by agent.\n',
        deprecated: true,
      }),
    ),
    access_api_key_id: t.String({
      description: 'The id of the ApiKey that fleet-server has generated for the enrolling agent.',
    }),
    access_api_key: t.String({
      description: 'The ApiKey token that fleet-server has generated for the enrolling agent.',
    }),
    status: t.String({
      description:
        'Agent status from fleet-server.\nfleet-ui may differ.\n\nNever used by agent.\n',
      deprecated: true,
    }),
    tags: t.Array(t.String(), {
      description: 'A copy of the tags that were sent with the enrollment request.',
    }),
  },
  { description: 'Response to a successful enrollment of an agent into fleet.' },
)

export const EnrollResponseSchema = t.Object(
  {
    action: t.String({ description: 'The action result. Will have the value "created".' }),
    item: EnrollResponseItemSchema,
  },
  { description: 'The enrollment action response.' },
)

export const UpgradeMetadataScheduledSchema = t.Object(
  {
    scheduled_at: t.Date({
      description: 'The RFC3339 timestamp the upgrade is scheduled to start at.',
    }),
  },
  { description: 'Upgrade metadata for an upgrade that has been scheduled.' },
)

export const UpgradeMetadataDownloadingSchema = t.Object(
  {
    download_percent: t.Number({
      format: 'double',
      description: 'The artifact download progress as a percentage.',
    }),
    download_rate: t.Optional(
      t.Number({
        format: 'double',
        description: 'The artifact download rate as bytes per second.',
      }),
    ),
    retry_error_msg: t.Optional(
      t.String({
        description: 'The error message that is a result of a retryable upgrade download failure.',
      }),
    ),
    retry_until: t.Optional(
      t.Date({
        description: 'The RFC3339 timestamp of the deadline the upgrade download is retried until.',
      }),
    ),
  },
  { description: 'Upgrade metadata for an upgrade that is downloading.' },
)

export const UpgradeMetadataFailedSchema = t.Object(
  {
    failed_state: t.UnionEnum(
      [
        'UPG_REQUESTED',
        'UPG_SCHEDULED',
        'UPG_DOWNLOADING',
        'UPG_EXTRACTING',
        'UPG_REPLACING',
        'UPG_RESTARTING',
        'UPG_WATCHING',
      ],
      { description: 'The state where the upgrade failed.', default: undefined },
    ),
    error_msg: t.String({ description: 'The error message associated with a failed state.' }),
  },
  { description: 'Upgrade metadata for an upgrade that has failed.' },
)

export const UpgradeDetailsSchema = t.Object(
  {
    target_version: t.String({ description: 'The version the agent should upgrade to.' }),
    action_id: t.String({ description: 'The upgrade action ID the details are associated with.' }),
    state: t.UnionEnum(
      [
        'UPG_REQUESTED',
        'UPG_SCHEDULED',
        'UPG_DOWNLOADING',
        'UPG_EXTRACTING',
        'UPG_REPLACING',
        'UPG_RESTARTING',
        'UPG_WATCHING',
        'UPG_ROLLBACK',
        'UPG_FAILED',
      ],
      { description: 'The upgrade state.', default: undefined },
    ),
    metadata: t.Optional(
      t.Union(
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
    description:
      'Additional details describing the status of an UPGRADE action delivered by the client (agent) on checkin.\n',
  },
)

export const AvailableRollbacksSchema = t.Array(
  t.Object({
    version: t.String({
      description: 'version of the available rollback target, represented as string',
    }),
    valid_until: t.Date({
      description: 'timestamp indicating when the rollback target will expire',
    }),
  }),
  { description: 'Target versions available for a rollback\n' },
)

export const UpgradeInformationSchema = t.Object(
  { rollbacks: t.Optional(AvailableRollbacksSchema) },
  { description: 'Container for upgrade information coming from agent\n' },
)

export const CheckinRequestSchema = t.Object({
  status: t.UnionEnum(['online', 'error', 'degraded', 'starting', 'disconnected'], {
    description: 'The agent state, inferred from agent control protocol states.',
    default: undefined,
  }),
  message: t.String({
    description:
      'State message, may be overridden or use the error message of a failing component.',
  }),
  ack_token: t.Optional(
    t.String({
      description:
        'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
    }),
  ),
  local_metadata: t.Optional(
    t.String({
      description:
        'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
    }),
  ),
  components: t.Optional(
    t.String({
      description:
        'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
    }),
  ),
  poll_timeout: t.Optional(
    t.String({
      format: 'duration',
      description:
        "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
    }),
  ),
  upgrade_details: t.Optional(UpgradeDetailsSchema),
  agent_policy_id: t.Optional(
    t.String({ description: 'The ID of the policy that the agent is currently running.\n' }),
  ),
  policy_revision_idx: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The revision of the policy that the agent is currently running.\n',
    }),
  ),
  upgrade: t.Optional(UpgradeInformationSchema),
})

export const ActionSignatureSchema = t.Object(
  {
    data: t.String({
      pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
      description: 'The base64 encoded, UTF-8 JSON serialized action bytes that are signed.',
    }),
    signature: t.String({
      pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
      description: 'The base64 encoded signature.',
    }),
  },
  { description: 'Optional action signing data.' },
)

export const UserInfoSchema = t.Object(
  {
    username: t.Optional(
      t.String({ description: 'Username of custom user used to run Elastic Agent.' }),
    ),
    password: t.Optional(t.String({ description: 'Password for user specified by username.' })),
    groupname: t.Optional(
      t.String({ description: 'Custom group used to access Elastic Agent files.' }),
    ),
  },
  { description: 'Optional user info data.' },
)

export const ActionPolicyReassignSchema = t.Object(
  { policy_id: t.String() },
  { description: 'The POLICY_REASSIGN action data.' },
)

export const OtelConfigServiceSchema = t.Object(
  {
    extensions: t.Optional(t.Array(t.String(), { description: 'List of enabled extensions.' })),
    pipelines: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          exporters: t.Optional(
            t.Array(t.String(), { description: 'list of enabled exporters for each pipeline.' }),
          ),
          processors: t.Optional(
            t.Array(t.String(), { description: 'list of enabled processors for each pipeline.' }),
          ),
          receivers: t.Optional(
            t.Array(t.String(), { description: 'list of enabled receivers for each pipeline.' }),
          ),
        }),
      ),
    ),
  },
  { description: 'OTel collector pipelines setup.' },
)

export const PolicyDataSchema = t.Object(
  {
    id: t.Optional(t.String({ description: "The policy's ID." })),
    secret_paths: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of keys that reference secret values that have been injected into the policy.',
      }),
    ),
    outputs: t.Optional(
      t.Object(
        {},
        {
          description:
            'A map of all outputs that the agent running the policy can use to send data to.',
        },
      ),
    ),
    inputs: t.Optional(
      t.Array(t.Object({}), { description: 'A list of all inputs that the agent should run.' }),
    ),
    extensions: t.Optional(t.Object({}, { description: 'OTel collector extensions.' })),
    receivers: t.Optional(t.Object({}, { description: 'OTel collector receivers.' })),
    processors: t.Optional(t.Object({}, { description: 'OTel collector processors.' })),
    connectors: t.Optional(t.Object({}, { description: 'OTel collector connectors.' })),
    exporters: t.Optional(t.Object({}, { description: 'OTel collector exporters.' })),
    service: t.Optional(OtelConfigServiceSchema),
    revision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The revision number of the policy. Should match revision_idx.',
      }),
    ),
    agent: t.Optional(
      t.Object(
        {},
        {
          description:
            'Agent configuration details associated with the policy. May include configuration toggling monitoring, uninstallation protection, etc.',
        },
      ),
    ),
    signed: t.Optional(ActionSignatureSchema),
    output_permissions: t.Optional(
      t.Object(
        {},
        {
          description:
            'Elasticsearch permissions that the agent requires in order to run the policy.',
        },
      ),
    ),
    fleet: t.Optional(
      t.Object(
        {},
        { description: 'Agent configuration to describe how to connect to fleet-server.' },
      ),
    ),
  },
  {
    description:
      'The full policy that an agent should run after combining with local configuration/env vars.',
  },
)

export const ActionPolicyChangeSchema = t.Object(
  { policy: PolicyDataSchema },
  { description: 'The POLICY_CHANGE action data.' },
)

export const ActionUpgradeSchema = t.Object(
  {
    version: t.String({ description: 'The version number that the agent should upgrade to.' }),
    source_uri: t.Optional(
      t.String({ description: 'The source of the upgrade artifact.', deprecated: true }),
    ),
    sources: t.Optional(
      t.Array(t.String(), { description: 'An ordered list of sources for the upgrade artifact.' }),
    ),
    rollback: t.Optional(
      t.Boolean({
        description:
          'Indicates if this version change should be performed as a rollback to a previous version.',
      }),
    ),
  },
  { description: 'the UPGRADE action data.' },
)

export const ActionUnenrollSchema = t.Unknown()

export const ActionSettingsSchema = t.Object(
  {
    log_level: t.Optional(
      t.UnionEnum(['trace', 'debug', 'info', 'warning', 'error'], { default: undefined }),
    ),
  },
  { description: 'The SETTINGS action data.' },
)

export const ActionCancelSchema = t.Object(
  { target_id: t.String() },
  { description: 'The CANCEL action data.' },
)

export const ActionRequestDiagnosticsSchema = t.Object(
  {
    additional_metrics: t.Optional(
      t.Array(t.UnionEnum(['CPU', 'CONN'], { default: undefined }), {
        description: 'list optional additional metrics.',
      }),
    ),
    exclude_events_log: t.Optional(
      t.Boolean({ description: 'Excludes the Events Log from the diagnostic collection.' }),
    ),
  },
  { description: 'The REQUEST_DIAGNOSTICS action data.' },
)

export const ActionInputActionSchema = t.Object(
  {},
  { description: 'The INPUT_ACTION action data.' },
)

export const ActionMigrateSchema = t.Object(
  {
    target_uri: t.String({ description: 'URI of Fleet Server in a target cluster.' }),
    enrollment_token: t.String({
      description: 'Enrollment token used to enroll agent to a new cluster.',
    }),
    settings: t.Optional(
      t.String({
        description:
          'An embedded JSON object that holds user-provided settings like TLS.\nDefined in fleet-server as a `json.RawMessage`.\n',
      }),
    ),
  },
  { description: 'The MIGRATE action data.' },
)

export const ActionPrivilegeLevelChangeSchema = t.Object(
  {
    unprivileged: t.Boolean({
      description:
        'Flag indicating whether target level is unprivileged. If not provided unprivileged is assumed.',
    }),
    user_info: t.Optional(UserInfoSchema),
  },
  { description: 'The PRIVILEGE_LEVEL_CHANGE action.' },
)

export const ActionUninstallSchema = t.Unknown()

export const ActionRestartSchema = t.Unknown()

export const ActionSchema = t.Object(
  {
    agent_id: t.String({ description: 'The agent ID.' }),
    created_at: t.String({ description: 'Time when the action was created.' }),
    start_time: t.Optional(
      t.String({
        description:
          'The earliest execution time for the action. Agent will not execute the action before this time. Used for scheduled actions.',
      }),
    ),
    expiration: t.Optional(
      t.String({
        description:
          'The latest start time for the action. Actions will be dropped by the agent if execution has not started by this time. Used for scheduled actions.',
      }),
    ),
    data: t.Union(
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
    id: t.String({ description: 'The action ID.' }),
    traceparent: t.Optional(t.String({ description: 'APM traceparent for the action.' })),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          'The action type. If fleet-server encounters an action that does not have a type listed below it will be filtered out and an error will be logged.',
        default: undefined,
      },
    ),
    input_type: t.String({
      description: 'The input type of the action for actions with type `INPUT_ACTION`.',
    }),
    timeout: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The timeout value (in seconds) for actions with type `INPUT_ACTION`.',
      }),
    ),
    signed: t.Optional(ActionSignatureSchema),
  },
  {
    description:
      "An action for an elastic-agent.\nThe structure of the `data` attribute will vary between action types.\nmodel/schema.json has a looser definition of actions and it define's fleet-server's interactions with Elasticsearch when retrieving actions.\n",
  },
)

export const CheckinResponseSchema = t.Object({
  ack_token: t.Optional(
    t.String({ description: 'The acknowlegment token used to indicate action delivery.' }),
  ),
  action: t.String({ description: 'The action result. Set to "checkin".' }),
  actions: t.Optional(
    t.Array(ActionSchema, { description: 'A list of actions that the agent must execute.' }),
  ),
})

export const EventTypeSchema = t.UnionEnum(['STATE', 'ERROR', 'ACTION_RESULT', 'ACTION'], {
  description:
    'The event type of the ack.\nCurrently the elastic-agent will only generate ACTION_RESULT events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
  deprecated: true,
  default: undefined,
})

export const EventSubtypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The subtype of the ack event.\nThe elastic-agent will only generate ACKNOWLEDGED events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
    deprecated: true,
    default: undefined,
  },
)

export const GenericEventSchema = t.Object(
  {
    type: EventTypeSchema,
    subtype: EventSubtypeSchema,
    agent_id: t.String({ description: 'The ID of the agent that executed the action.' }),
    action_id: t.String({ description: 'The action ID.' }),
    message: t.String({
      description:
        'An acknowlegement message. The elastic-agent inserts the action ID and action type into this message.',
    }),
    timestamp: t.Date({
      description:
        'The timestamp of the acknowledgement event. Has the format of "2006-01-02T15:04:05.99999-07:00"',
    }),
    error: t.Optional(
      t.String({
        description:
          'An error message.\nIf this is non-empty an error has occured when executing the action.\nFor some actions (such as UPGRADE actions) it may result in the action being marked as failed.\n',
      }),
    ),
  },
  { description: 'A generic ack event for an action. Includes an optional error attribute.' },
)

export const UpgradeEventSchema = t.Intersect(
  [
    GenericEventSchema,
    t.Object(
      {
        payload: t.Optional(
          t.Object(
            {
              retry: t.Boolean({ description: 'If the agent will retry the upgrade or not.' }),
              retry_attempt: t.Integer({
                maximum: 9007199254740991,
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
  { description: 'The ack event for an upgrade action' },
)

export const DiagnosticsEventSchema = t.Intersect(
  [
    GenericEventSchema,
    t.Object({
      data: t.Optional(
        t.Object({
          upload_id: t.String({ description: 'The upload ID for the diagnostics bundle.' }),
        }),
      ),
    }),
  ],
  { description: 'The ack event for a request diagnostics action.' },
)

export const InputEventSchema = t.Intersect(
  [
    GenericEventSchema,
    t.Object({
      action_input_type: t.String({
        description: 'The input_type of the action for input actions.',
      }),
      action_data: t.String({
        description: 'The action data for the input action being acknowledged.',
      }),
      action_response: t.String({
        description: 'The action response for the input action being acknowledged.',
      }),
      started_at: t.Date({ description: 'The time at which the action was started.' }),
      completed_at: t.Date({ description: 'The time at which the action was completed.' }),
    }),
  ],
  { description: 'The ack event for an input action.' },
)

export const AckRequestSchema = t.Object(
  {
    events: t.Array(
      t.Union([GenericEventSchema, UpgradeEventSchema, DiagnosticsEventSchema, InputEventSchema]),
    ),
  },
  {
    description:
      'The request an elastic-agent sends to fleet-serve to acknowledge the execution of one or more actions.',
  },
)

export const AckResponseItemSchema = t.Object(
  {
    status: t.Integer({
      maximum: 9007199254740991,
      description:
        'An HTTP status code that indicates if the event was processed successfully or not.',
    }),
    message: t.Optional(t.String({ description: 'HTTP status text.' })),
  },
  { description: 'The results of processing an acknowledgement event.' },
)

export const AckResponseSchema = t.Object(
  {
    action: t.String({ description: 'The action result. Will have the value "acks".' }),
    errors: t.Optional(
      t.Boolean({
        description: 'A flag to indicate if one or more errors occured when proccessing events.',
      }),
    ),
    items: t.Optional(
      t.Array(AckResponseItemSchema, {
        description: 'The in-order list of results from processing events.',
      }),
    ),
  },
  { description: 'Response to processing acknowledgement events.' },
)

export const UploadBeginRequestSchema = t.Object(
  {
    file: t.Object({
      Compression: t.Optional(
        t.String({
          examples: ['deflate'],
          description:
            'The algorithm used to compress the file. Valid values: br,gzip,deflate,none',
        }),
      ),
      hash: t.Optional(
        t.Object(
          {
            sha256: t.Optional(
              t.String({
                examples: ['04f81394bababa0fb31e6ad2d703c875eb46dc254527e39ff316564c0dc339e2'],
                description: 'SHA256 of the contents',
              }),
            ),
          },
          { title: 'Hash', description: 'Checksums on the file contents' },
        ),
      ),
      name: t.String({
        examples: ['yankees-stats.zip'],
        description: 'Name of the file including the extension, without the directory',
      }),
      mime_type: t.String({ examples: ['application/zip'], description: 'MIME type of the file' }),
      size: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [8276748],
        description: 'Size of the file contents, in bytes',
      }),
    }),
    action_id: t.String({
      examples: ['2f440d31-2ea4-42f8-b0f2-4b6e98e8dc5e'],
      description: 'ID of the action that requested this file',
    }),
    agent_id: t.String({
      examples: ['9347e918-5e00-48b0-b302-a09f9258a46d'],
      description: 'Identifier of the agent uploading. Matches the ID usually found in agent.id',
    }),
    src: t.UnionEnum(['endpoint', 'agent'], {
      description: 'The source integration sending this file',
      default: undefined,
    }),
  },
  { title: 'Upload Operation Start request body' },
)

export const UploadBeginResponseSchema = t.Object(
  {
    upload_id: t.String({
      examples: ['fbc8e23c-055d-461e-87f7-b0d1b57f14b4'],
      description: 'A unique identifier for the ensuing upload operation',
    }),
    chunk_size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [4194304],
      description:
        'The required size (in bytes) that the file must be segmented into for each chunk',
    }),
  },
  { description: 'Response to initiating a file upload' },
)

export const UploadCompleteRequestSchema = t.Object(
  {
    transithash: t.Object(
      {
        sha256: t.String({
          examples: ['83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f'],
          description: 'SHA256 hash',
        }),
      },
      {
        description:
          'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
      },
    ),
  },
  { description: 'Request to verify and finish an uploaded file' },
)

export const AuditUnenrollRequestSchema = t.Object(
  {
    reason: t.UnionEnum(['uninstall', 'orphaned', 'key_revoked', 'migrated'], {
      examples: ['uninstall'],
      description: 'The unenroll reason',
      default: undefined,
    }),
    timestamp: t.Date({
      description:
        'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
    }),
  },
  { description: 'Request to add unenroll audit information to an agent document.' },
)
