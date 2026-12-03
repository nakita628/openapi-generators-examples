import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      statusCode: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP status code of the error.'),
      ),
      error: v.pipe(v.string(), v.description('Error type.')),
      message: v.optional(v.pipe(v.string(), v.description('(optional) Error message.'))),
    }),
    v.description('Error processing request.'),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const StatusResponseVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        number: v.pipe(v.string(), v.description('The fleet-server version.')),
        build_hash: v.pipe(
          v.string(),
          v.description('The commit that the fleet-server was built from.'),
        ),
        build_time: v.pipe(
          v.string(),
          v.description('The date-time that the fleet-server binary was created.'),
        ),
      }),
    ),
    v.description('Version information included in the response to an authorized status request.'),
  ),
  v.metadata({ ref: 'statusResponseVersion' }),
)

export type StatusResponseVersion = v.InferOutput<typeof StatusResponseVersionSchema>

export const StatusResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Service name.')),
      status: v.pipe(
        v.picklist([
          'STARTING',
          'CONFIGURING',
          'HEALTHY',
          'DEGRADED',
          'FAILED',
          'STOPPING',
          'STOPPED',
          'UNKNOWN',
        ]),
        v.description(
          'A Unit state that fleet-server may report.\nUnit state is defined in the elastic-agent-client specification.\n',
        ),
      ),
      version: v.optional(StatusResponseVersionSchema),
    }),
    v.description('Status response information.'),
  ),
  v.metadata({ ref: 'statusResponse' }),
)

export type StatusResponse = v.InferOutput<typeof StatusResponseSchema>

export const EnrollMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      user_provided: v.pipe(
        v.string(),
        v.description(
          'An embedded JSON object that holds user-provided meta-data values.\nDefined in fleet-server as a `json.RawMessage`.\nfleet-server does not use these values on enrollment of an agent.\n\nDefined in the elastic-agent as a `map[string]interface{}` with no way to specify any values.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      local: v.pipe(
        v.string(),
        v.description(
          'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nIf not empty fleet-server will update the value of `local["elastic"]["agent"]["id"]` to the agent ID (assuming the keys exist).\nThe (possibly updated) value is sent by fleet-server when creating the record for a new agent.\n',
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'User provided tags for the agent.\nfleet-server will pass the tags to the agent record on enrollment.\n',
          ),
        ),
      ),
    }),
    v.description('Metadata associated with the agent that is enrolling to fleet.'),
  ),
  v.metadata({ ref: 'enrollMetadata' }),
)

export type EnrollMetadata = v.InferOutput<typeof EnrollMetadataSchema>

export const EnrollRequestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the agent.\nThis is the ID that will be used to reference this agent, if no ID is passed one will be generated.\nIf another agent is enrolled with the same ID the other agent will no longer be able to communicate,\nthis new agent is considered a replacement of the other agent. The other agent will be able to continue\nsending data to ES.\n',
          ),
        ),
      ),
      type: v.pipe(
        v.literal('PERMANENT'),
        v.description(
          'The enrollment type of the agent.\nThe agent only supports the PERMANENT value.\nIn the future the enrollment type may be used to indicate agents that use fleet for reporting and monitoring, but do not use policies.\n',
        ),
      ),
      replace_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The replacement token of the agent.\nProvided when an agent could replace an existing agent. This token must match the original enrollment of\nthat agent otherwise it will not be able to enroll.\n',
          ),
        ),
      ),
      enrollment_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The enrollment ID of the agent.\nTo replace an agent on enroll fail.\nThe existing agent with a matching enrollment_id will be deleted if it never checked in. The new agent will be enrolled with the enrollment_id.\n',
          ),
        ),
      ),
      shared_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The shared ID of the agent.\nTo support pre-existing installs.\n\nNever implemented.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      metadata: EnrollMetadataSchema,
    }),
    v.description('A request to enroll a new agent into fleet.'),
  ),
  v.metadata({ ref: 'enrollRequest' }),
)

export type EnrollRequest = v.InferOutput<typeof EnrollRequestSchema>

export const EnrollResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('The agent ID')),
      active: v.pipe(
        v.boolean(),
        v.description(
          'If the agent is active in fleet.\nSet to true upon enrollment.\n\nHandling of other values never implemented.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      policy_id: v.pipe(
        v.string(),
        v.description(
          'The policy ID that the agent is enrolled with. Decoded from the API key used in the request.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The enrollment request type.\n\nHandling of other values never implemented.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      enrolled_at: v.pipe(
        v.string(),
        v.description('The RFC3339 timestamp that the agent was enrolled at.'),
      ),
      user_provided_metadata: v.pipe(
        v.string(),
        v.description(
          'A copy of the user provided metadata from the enrollment request.\n\nCurrently will be empty.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      local_metadata: v.pipe(
        v.string(),
        v.description(
          'A copy of the (updated) local metadata provided in the enrollment request.\n\nNever used by agent.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      actions: v.optional(
        v.pipe(
          v.array(v.object({})),
          v.description(
            'Defined in fleet-server and elastic-agent as `[]interface{}`.\n\nNever used by agent.\n',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      access_api_key_id: v.pipe(
        v.string(),
        v.description(
          'The id of the ApiKey that fleet-server has generated for the enrolling agent.',
        ),
      ),
      access_api_key: v.pipe(
        v.string(),
        v.description('The ApiKey token that fleet-server has generated for the enrolling agent.'),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'Agent status from fleet-server.\nfleet-ui may differ.\n\nNever used by agent.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('A copy of the tags that were sent with the enrollment request.'),
      ),
    }),
    v.description('Response to a successful enrollment of an agent into fleet.'),
  ),
  v.metadata({ ref: 'enrollResponseItem' }),
)

export type EnrollResponseItem = v.InferOutput<typeof EnrollResponseItemSchema>

export const EnrollResponseSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.string(),
        v.description('The action result. Will have the value "created".'),
      ),
      item: EnrollResponseItemSchema,
    }),
    v.description('The enrollment action response.'),
  ),
  v.metadata({ ref: 'enrollResponse' }),
)

export type EnrollResponse = v.InferOutput<typeof EnrollResponseSchema>

export const UpgradeMetadataScheduledSchema = v.pipe(
  v.pipe(
    v.object({
      scheduled_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The RFC3339 timestamp the upgrade is scheduled to start at.'),
      ),
    }),
    v.description('Upgrade metadata for an upgrade that has been scheduled.'),
  ),
  v.metadata({ ref: 'upgrade_metadata_scheduled' }),
)

export type UpgradeMetadataScheduled = v.InferOutput<typeof UpgradeMetadataScheduledSchema>

export const UpgradeMetadataDownloadingSchema = v.pipe(
  v.pipe(
    v.object({
      download_percent: v.pipe(
        v.number(),
        v.description('The artifact download progress as a percentage.'),
      ),
      download_rate: v.optional(
        v.pipe(v.number(), v.description('The artifact download rate as bytes per second.')),
      ),
      retry_error_msg: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The error message that is a result of a retryable upgrade download failure.',
          ),
        ),
      ),
      retry_until: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The RFC3339 timestamp of the deadline the upgrade download is retried until.',
          ),
        ),
      ),
    }),
    v.description('Upgrade metadata for an upgrade that is downloading.'),
  ),
  v.metadata({ ref: 'upgrade_metadata_downloading' }),
)

export type UpgradeMetadataDownloading = v.InferOutput<typeof UpgradeMetadataDownloadingSchema>

export const UpgradeMetadataFailedSchema = v.pipe(
  v.pipe(
    v.object({
      failed_state: v.pipe(
        v.picklist([
          'UPG_REQUESTED',
          'UPG_SCHEDULED',
          'UPG_DOWNLOADING',
          'UPG_EXTRACTING',
          'UPG_REPLACING',
          'UPG_RESTARTING',
          'UPG_WATCHING',
        ]),
        v.description('The state where the upgrade failed.'),
      ),
      error_msg: v.pipe(
        v.string(),
        v.description('The error message associated with a failed state.'),
      ),
    }),
    v.description('Upgrade metadata for an upgrade that has failed.'),
  ),
  v.metadata({ ref: 'upgrade_metadata_failed' }),
)

export type UpgradeMetadataFailed = v.InferOutput<typeof UpgradeMetadataFailedSchema>

export const UpgradeDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      target_version: v.pipe(v.string(), v.description('The version the agent should upgrade to.')),
      action_id: v.pipe(
        v.string(),
        v.description('The upgrade action ID the details are associated with.'),
      ),
      state: v.pipe(
        v.picklist([
          'UPG_REQUESTED',
          'UPG_SCHEDULED',
          'UPG_DOWNLOADING',
          'UPG_EXTRACTING',
          'UPG_REPLACING',
          'UPG_RESTARTING',
          'UPG_WATCHING',
          'UPG_ROLLBACK',
          'UPG_FAILED',
        ]),
        v.description('The upgrade state.'),
      ),
      metadata: v.optional(
        v.pipe(
          v.union([
            UpgradeMetadataScheduledSchema,
            UpgradeMetadataDownloadingSchema,
            UpgradeMetadataFailedSchema,
          ]),
          v.description('Upgrade status metadata. Determined by state.'),
        ),
      ),
    }),
    v.description(
      'Additional details describing the status of an UPGRADE action delivered by the client (agent) on checkin.\n',
    ),
  ),
  v.metadata({ ref: 'upgrade_details' }),
)

export type UpgradeDetails = v.InferOutput<typeof UpgradeDetailsSchema>

export const AvailableRollbacksSchema = v.pipe(
  v.pipe(
    v.array(
      v.object({
        version: v.pipe(
          v.string(),
          v.description('version of the available rollback target, represented as string'),
        ),
        valid_until: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('timestamp indicating when the rollback target will expire'),
        ),
      }),
    ),
    v.description('Target versions available for a rollback\n'),
  ),
  v.metadata({ ref: 'available_rollbacks' }),
)

export type AvailableRollbacks = v.InferOutput<typeof AvailableRollbacksSchema>

export const UpgradeInformationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ rollbacks: AvailableRollbacksSchema })),
    v.description('Container for upgrade information coming from agent\n'),
  ),
  v.metadata({ ref: 'upgrade_information' }),
)

export type UpgradeInformation = v.InferOutput<typeof UpgradeInformationSchema>

export const CheckinRequestSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['online', 'error', 'degraded', 'starting', 'disconnected']),
      v.description('The agent state, inferred from agent control protocol states.'),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'State message, may be overridden or use the error message of a failing component.',
      ),
    ),
    ack_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
        ),
      ),
    ),
    local_metadata: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
        ),
      ),
    ),
    components: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
        ),
      ),
    ),
    poll_timeout: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
        v.description(
          "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
        ),
      ),
    ),
    upgrade_details: v.optional(UpgradeDetailsSchema),
    agent_policy_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the policy that the agent is currently running.\n'),
      ),
    ),
    policy_revision_idx: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The revision of the policy that the agent is currently running.\n'),
      ),
    ),
    upgrade: v.optional(UpgradeInformationSchema),
  }),
  v.metadata({ ref: 'checkinRequest' }),
)

export type CheckinRequest = v.InferOutput<typeof CheckinRequestSchema>

export const ActionSignatureSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.pipe(v.string(), v.base64()),
        v.description('The base64 encoded, UTF-8 JSON serialized action bytes that are signed.'),
      ),
      signature: v.pipe(
        v.pipe(v.string(), v.base64()),
        v.description('The base64 encoded signature.'),
      ),
    }),
    v.description('Optional action signing data.'),
  ),
  v.metadata({ ref: 'actionSignature' }),
)

export type ActionSignature = v.InferOutput<typeof ActionSignatureSchema>

export const UserInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(
          v.string(),
          v.description('Username of custom user used to run Elastic Agent.'),
        ),
        password: v.pipe(v.string(), v.description('Password for user specified by username.')),
        groupname: v.pipe(
          v.string(),
          v.description('Custom group used to access Elastic Agent files.'),
        ),
      }),
    ),
    v.description('Optional user info data.'),
  ),
  v.metadata({ ref: 'userInfo' }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const ActionPolicyReassignSchema = v.pipe(
  v.pipe(v.object({ policy_id: v.string() }), v.description('The POLICY_REASSIGN action data.')),
  v.metadata({ ref: 'actionPolicyReassign' }),
)

export type ActionPolicyReassign = v.InferOutput<typeof ActionPolicyReassignSchema>

export const OtelConfigServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        extensions: v.pipe(v.array(v.string()), v.description('List of enabled extensions.')),
        pipelines: v.record(
          v.string(),
          v.partial(
            v.object({
              exporters: v.pipe(
                v.array(v.string()),
                v.description('list of enabled exporters for each pipeline.'),
              ),
              processors: v.pipe(
                v.array(v.string()),
                v.description('list of enabled processors for each pipeline.'),
              ),
              receivers: v.pipe(
                v.array(v.string()),
                v.description('list of enabled receivers for each pipeline.'),
              ),
            }),
          ),
        ),
      }),
    ),
    v.description('OTel collector pipelines setup.'),
  ),
  v.metadata({ ref: 'otelConfigService' }),
)

export type OtelConfigService = v.InferOutput<typeof OtelConfigServiceSchema>

export const PolicyDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description("The policy's ID.")),
        secret_paths: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of keys that reference secret values that have been injected into the policy.',
          ),
        ),
        outputs: v.pipe(
          v.object({}),
          v.description(
            'A map of all outputs that the agent running the policy can use to send data to.',
          ),
        ),
        inputs: v.pipe(
          v.array(v.object({})),
          v.description('A list of all inputs that the agent should run.'),
        ),
        extensions: v.pipe(v.object({}), v.description('OTel collector extensions.')),
        receivers: v.pipe(v.object({}), v.description('OTel collector receivers.')),
        processors: v.pipe(v.object({}), v.description('OTel collector processors.')),
        connectors: v.pipe(v.object({}), v.description('OTel collector connectors.')),
        exporters: v.pipe(v.object({}), v.description('OTel collector exporters.')),
        service: OtelConfigServiceSchema,
        revision: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The revision number of the policy. Should match revision_idx.'),
        ),
        agent: v.pipe(
          v.object({}),
          v.description(
            'Agent configuration details associated with the policy. May include configuration toggling monitoring, uninstallation protection, etc.',
          ),
        ),
        signed: ActionSignatureSchema,
        output_permissions: v.pipe(
          v.object({}),
          v.description(
            'Elasticsearch permissions that the agent requires in order to run the policy.',
          ),
        ),
        fleet: v.pipe(
          v.object({}),
          v.description('Agent configuration to describe how to connect to fleet-server.'),
        ),
      }),
    ),
    v.description(
      'The full policy that an agent should run after combining with local configuration/env vars.',
    ),
  ),
  v.metadata({ ref: 'policyData' }),
)

export type PolicyData = v.InferOutput<typeof PolicyDataSchema>

export const ActionPolicyChangeSchema = v.pipe(
  v.pipe(v.object({ policy: PolicyDataSchema }), v.description('The POLICY_CHANGE action data.')),
  v.metadata({ ref: 'actionPolicyChange' }),
)

export type ActionPolicyChange = v.InferOutput<typeof ActionPolicyChangeSchema>

export const ActionUpgradeSchema = v.pipe(
  v.pipe(
    v.object({
      version: v.pipe(
        v.string(),
        v.description('The version number that the agent should upgrade to.'),
      ),
      source_uri: v.optional(
        v.pipe(
          v.string(),
          v.description('The source of the upgrade artifact.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      sources: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('An ordered list of sources for the upgrade artifact.'),
        ),
      ),
      rollback: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if this version change should be performed as a rollback to a previous version.',
          ),
        ),
      ),
    }),
    v.description('the UPGRADE action data.'),
  ),
  v.metadata({ ref: 'actionUpgrade' }),
)

export type ActionUpgrade = v.InferOutput<typeof ActionUpgradeSchema>

export const ActionUnenrollSchema = v.pipe(
  v.pipe(v.any(), v.description('The UNENROLL action data.')),
  v.metadata({ ref: 'actionUnenroll' }),
)

export type ActionUnenroll = v.InferOutput<typeof ActionUnenrollSchema>

export const ActionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ log_level: v.picklist(['trace', 'debug', 'info', 'warning', 'error']) })),
    v.description('The SETTINGS action data.'),
  ),
  v.metadata({ ref: 'actionSettings' }),
)

export type ActionSettings = v.InferOutput<typeof ActionSettingsSchema>

export const ActionCancelSchema = v.pipe(
  v.pipe(v.object({ target_id: v.string() }), v.description('The CANCEL action data.')),
  v.metadata({ ref: 'actionCancel' }),
)

export type ActionCancel = v.InferOutput<typeof ActionCancelSchema>

export const ActionRequestDiagnosticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additional_metrics: v.pipe(
          v.array(v.picklist(['CPU', 'CONN'])),
          v.description('list optional additional metrics.'),
        ),
        exclude_events_log: v.pipe(
          v.boolean(),
          v.description('Excludes the Events Log from the diagnostic collection.'),
        ),
      }),
    ),
    v.description('The REQUEST_DIAGNOSTICS action data.'),
  ),
  v.metadata({ ref: 'actionRequestDiagnostics' }),
)

export type ActionRequestDiagnostics = v.InferOutput<typeof ActionRequestDiagnosticsSchema>

export const ActionInputActionSchema = v.pipe(
  v.pipe(v.object({}), v.description('The INPUT_ACTION action data.')),
  v.metadata({ ref: 'actionInputAction' }),
)

export type ActionInputAction = v.InferOutput<typeof ActionInputActionSchema>

export const ActionMigrateSchema = v.pipe(
  v.pipe(
    v.object({
      target_uri: v.pipe(v.string(), v.description('URI of Fleet Server in a target cluster.')),
      enrollment_token: v.pipe(
        v.string(),
        v.description('Enrollment token used to enroll agent to a new cluster.'),
      ),
      settings: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An embedded JSON object that holds user-provided settings like TLS.\nDefined in fleet-server as a `json.RawMessage`.\n',
          ),
        ),
      ),
    }),
    v.description('The MIGRATE action data.'),
  ),
  v.metadata({ ref: 'actionMigrate' }),
)

export type ActionMigrate = v.InferOutput<typeof ActionMigrateSchema>

export const ActionPrivilegeLevelChangeSchema = v.pipe(
  v.pipe(
    v.object({
      unprivileged: v.pipe(
        v.boolean(),
        v.description(
          'Flag indicating whether target level is unprivileged. If not provided unprivileged is assumed.',
        ),
      ),
      user_info: v.optional(UserInfoSchema),
    }),
    v.description('The PRIVILEGE_LEVEL_CHANGE action.'),
  ),
  v.metadata({ ref: 'actionPrivilegeLevelChange' }),
)

export type ActionPrivilegeLevelChange = v.InferOutput<typeof ActionPrivilegeLevelChangeSchema>

export const ActionUninstallSchema = v.pipe(
  v.pipe(v.any(), v.description('The UNINSTALL action data.')),
  v.metadata({ ref: 'actionUninstall' }),
)

export type ActionUninstall = v.InferOutput<typeof ActionUninstallSchema>

export const ActionRestartSchema = v.pipe(
  v.pipe(v.any(), v.description('The RESTART action data.')),
  v.metadata({ ref: 'actionRestart' }),
)

export type ActionRestart = v.InferOutput<typeof ActionRestartSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.object({
      agent_id: v.pipe(v.string(), v.description('The agent ID.')),
      created_at: v.pipe(v.string(), v.description('Time when the action was created.')),
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The earliest execution time for the action. Agent will not execute the action before this time. Used for scheduled actions.',
          ),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The latest start time for the action. Actions will be dropped by the agent if execution has not started by this time. Used for scheduled actions.',
          ),
        ),
      ),
      data: v.pipe(
        v.union([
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
        ]),
        v.description('An embedded action-specific object.'),
      ),
      id: v.pipe(v.string(), v.description('The action ID.')),
      traceparent: v.optional(v.pipe(v.string(), v.description('APM traceparent for the action.'))),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The action type. If fleet-server encounters an action that does not have a type listed below it will be filtered out and an error will be logged.',
        ),
      ),
      input_type: v.pipe(
        v.string(),
        v.description('The input type of the action for actions with type `INPUT_ACTION`.'),
      ),
      timeout: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The timeout value (in seconds) for actions with type `INPUT_ACTION`.'),
        ),
      ),
      signed: v.optional(ActionSignatureSchema),
    }),
    v.description(
      "An action for an elastic-agent.\nThe structure of the `data` attribute will vary between action types.\nmodel/schema.json has a looser definition of actions and it define's fleet-server's interactions with Elasticsearch when retrieving actions.\n",
    ),
  ),
  v.metadata({ ref: 'action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const CheckinResponseSchema = v.pipe(
  v.object({
    ack_token: v.optional(
      v.pipe(
        v.string(),
        v.description('The acknowlegment token used to indicate action delivery.'),
      ),
    ),
    action: v.pipe(v.string(), v.description('The action result. Set to "checkin".')),
    actions: v.optional(
      v.pipe(
        v.array(ActionSchema),
        v.description('A list of actions that the agent must execute.'),
      ),
    ),
  }),
  v.metadata({ ref: 'checkinResponse' }),
)

export type CheckinResponse = v.InferOutput<typeof CheckinResponseSchema>

export const EventTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['STATE', 'ERROR', 'ACTION_RESULT', 'ACTION']),
    v.description(
      'The event type of the ack.\nCurrently the elastic-agent will only generate ACTION_RESULT events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'eventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventSubtypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The subtype of the ack event.\nThe elastic-agent will only generate ACKNOWLEDGED events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'eventSubtype' }),
)

export type EventSubtype = v.InferOutput<typeof EventSubtypeSchema>

export const GenericEventSchema = v.pipe(
  v.pipe(
    v.object({
      type: EventTypeSchema,
      subtype: EventSubtypeSchema,
      agent_id: v.pipe(v.string(), v.description('The ID of the agent that executed the action.')),
      action_id: v.pipe(v.string(), v.description('The action ID.')),
      message: v.pipe(
        v.string(),
        v.description(
          'An acknowlegement message. The elastic-agent inserts the action ID and action type into this message.',
        ),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp of the acknowledgement event. Has the format of "2006-01-02T15:04:05.99999-07:00"',
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An error message.\nIf this is non-empty an error has occured when executing the action.\nFor some actions (such as UPGRADE actions) it may result in the action being marked as failed.\n',
          ),
        ),
      ),
    }),
    v.description('A generic ack event for an action. Includes an optional error attribute.'),
  ),
  v.metadata({ ref: 'genericEvent' }),
)

export type GenericEvent = v.InferOutput<typeof GenericEventSchema>

export const UpgradeEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      GenericEventSchema,
      v.pipe(
        v.partial(
          v.object({
            payload: v.pipe(
              v.object({
                retry: v.pipe(
                  v.boolean(),
                  v.description('If the agent will retry the upgrade or not.'),
                ),
                retry_attempt: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The number of attempts the agent has made so far, -1 indicates no future attempts and that the upgrade has failed.',
                  ),
                ),
              }),
              v.description(
                "If the payload is part of an upgrade event action ack it will include information about if the agent  will retry the upgrade.\nPayload is only used by upgrade acks and has been replaced in more recent versions by the checkin's upgrade_details attribute.\n",
              ),
              v.metadata({ deprecated: true }),
            ),
          }),
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    v.description('The ack event for an upgrade action'),
  ),
  v.metadata({ ref: 'upgradeEvent' }),
)

export type UpgradeEvent = v.InferOutput<typeof UpgradeEventSchema>

export const DiagnosticsEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      GenericEventSchema,
      v.partial(
        v.object({
          data: v.object({
            upload_id: v.pipe(
              v.string(),
              v.description('The upload ID for the diagnostics bundle.'),
            ),
          }),
        }),
      ),
    ]),
    v.description('The ack event for a request diagnostics action.'),
  ),
  v.metadata({ ref: 'diagnosticsEvent' }),
)

export type DiagnosticsEvent = v.InferOutput<typeof DiagnosticsEventSchema>

export const InputEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      GenericEventSchema,
      v.object({
        action_input_type: v.pipe(
          v.string(),
          v.description('The input_type of the action for input actions.'),
        ),
        action_data: v.pipe(
          v.string(),
          v.description('The action data for the input action being acknowledged.'),
        ),
        action_response: v.pipe(
          v.string(),
          v.description('The action response for the input action being acknowledged.'),
        ),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the action was started.'),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the action was completed.'),
        ),
      }),
    ]),
    v.description('The ack event for an input action.'),
  ),
  v.metadata({ ref: 'inputEvent' }),
)

export type InputEvent = v.InferOutput<typeof InputEventSchema>

export const AckRequestSchema = v.pipe(
  v.pipe(
    v.object({
      events: v.array(
        v.union([GenericEventSchema, UpgradeEventSchema, DiagnosticsEventSchema, InputEventSchema]),
      ),
    }),
    v.description(
      'The request an elastic-agent sends to fleet-serve to acknowledge the execution of one or more actions.',
    ),
  ),
  v.metadata({ ref: 'ackRequest' }),
)

export type AckRequest = v.InferOutput<typeof AckRequestSchema>

export const AckResponseItemSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An HTTP status code that indicates if the event was processed successfully or not.',
        ),
      ),
      message: v.optional(v.pipe(v.string(), v.description('HTTP status text.'))),
    }),
    v.description('The results of processing an acknowledgement event.'),
  ),
  v.metadata({ ref: 'ackResponseItem' }),
)

export type AckResponseItem = v.InferOutput<typeof AckResponseItemSchema>

export const AckResponseSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('The action result. Will have the value "acks".')),
      errors: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A flag to indicate if one or more errors occured when proccessing events.',
          ),
        ),
      ),
      items: v.optional(
        v.pipe(
          v.array(AckResponseItemSchema),
          v.description('The in-order list of results from processing events.'),
        ),
      ),
    }),
    v.description('Response to processing acknowledgement events.'),
  ),
  v.metadata({ ref: 'ackResponse' }),
)

export type AckResponse = v.InferOutput<typeof AckResponseSchema>

export const UploadBeginRequestSchema = v.pipe(
  v.looseObject({
    file: v.looseObject({
      Compression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The algorithm used to compress the file. Valid values: br,gzip,deflate,none',
          ),
          v.metadata({ examples: ['deflate'] }),
        ),
      ),
      hash: v.optional(
        v.pipe(
          v.partial(
            v.object({
              sha256: v.pipe(
                v.string(),
                v.description('SHA256 of the contents'),
                v.metadata({
                  examples: ['04f81394bababa0fb31e6ad2d703c875eb46dc254527e39ff316564c0dc339e2'],
                }),
              ),
            }),
          ),
          v.description('Checksums on the file contents'),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the file including the extension, without the directory'),
        v.metadata({ examples: ['yankees-stats.zip'] }),
      ),
      mime_type: v.pipe(
        v.string(),
        v.description('MIME type of the file'),
        v.metadata({ examples: ['application/zip'] }),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size of the file contents, in bytes'),
        v.metadata({ examples: [8276748] }),
      ),
    }),
    action_id: v.pipe(
      v.string(),
      v.description('ID of the action that requested this file'),
      v.metadata({ examples: ['2f440d31-2ea4-42f8-b0f2-4b6e98e8dc5e'] }),
    ),
    agent_id: v.pipe(
      v.string(),
      v.description('Identifier of the agent uploading. Matches the ID usually found in agent.id'),
      v.metadata({ examples: ['9347e918-5e00-48b0-b302-a09f9258a46d'] }),
    ),
    src: v.pipe(
      v.picklist(['endpoint', 'agent']),
      v.description('The source integration sending this file'),
    ),
  }),
  v.metadata({ ref: 'uploadBeginRequest' }),
)

export type UploadBeginRequest = v.InferOutput<typeof UploadBeginRequestSchema>

export const UploadBeginResponseSchema = v.pipe(
  v.pipe(
    v.object({
      upload_id: v.pipe(
        v.string(),
        v.description('A unique identifier for the ensuing upload operation'),
        v.metadata({ examples: ['fbc8e23c-055d-461e-87f7-b0d1b57f14b4'] }),
      ),
      chunk_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The required size (in bytes) that the file must be segmented into for each chunk',
        ),
        v.metadata({ examples: [4194304] }),
      ),
    }),
    v.description('Response to initiating a file upload'),
  ),
  v.metadata({ ref: 'uploadBeginResponse' }),
)

export type UploadBeginResponse = v.InferOutput<typeof UploadBeginResponseSchema>

export const UploadCompleteRequestSchema = v.pipe(
  v.pipe(
    v.object({
      transithash: v.pipe(
        v.object({
          sha256: v.pipe(
            v.string(),
            v.description('SHA256 hash'),
            v.metadata({
              examples: ['83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f'],
            }),
          ),
        }),
        v.description(
          'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
        ),
      ),
    }),
    v.description('Request to verify and finish an uploaded file'),
  ),
  v.metadata({ ref: 'uploadCompleteRequest' }),
)

export type UploadCompleteRequest = v.InferOutput<typeof UploadCompleteRequestSchema>

export const AuditUnenrollRequestSchema = v.pipe(
  v.pipe(
    v.object({
      reason: v.pipe(
        v.picklist(['uninstall', 'orphaned', 'key_revoked', 'migrated']),
        v.description('The unenroll reason'),
        v.metadata({ examples: ['uninstall'] }),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
        ),
      ),
    }),
    v.description('Request to add unenroll audit information to an agent document.'),
  ),
  v.metadata({ ref: 'auditUnenrollRequest' }),
)

export type AuditUnenrollRequest = v.InferOutput<typeof AuditUnenrollRequestSchema>

export const RequestIdParamsSchema = resolver(v.string())
export const ApiVersionParamsSchema = resolver(v.string())
export const UserAgentParamsSchema = resolver(v.string())

export const ApiVersionHeaderSchema = resolver(v.string())
export const RequestIDHeaderSchema = resolver(v.string())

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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
