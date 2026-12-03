import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z
  .object({
    statusCode: z.int().meta({ description: 'The HTTP status code of the error.' }),
    error: z.string().meta({ description: 'Error type.' }),
    message: z.string().meta({ description: '(optional) Error message.' }).exactOptional(),
  })
  .meta({ description: 'Error processing request.' })

export type Error = z.infer<typeof ErrorSchema>

export const StatusResponseVersionSchema = z
  .object({
    number: z.string().meta({ description: 'The fleet-server version.' }).exactOptional(),
    build_hash: z
      .string()
      .meta({ description: 'The commit that the fleet-server was built from.' })
      .exactOptional(),
    build_time: z
      .string()
      .meta({ description: 'The date-time that the fleet-server binary was created.' })
      .exactOptional(),
  })
  .meta({
    description: 'Version information included in the response to an authorized status request.',
  })

export type StatusResponseVersion = z.infer<typeof StatusResponseVersionSchema>

export const StatusResponseSchema = z
  .object({
    name: z.string().meta({ description: 'Service name.' }),
    status: z
      .enum([
        'STARTING',
        'CONFIGURING',
        'HEALTHY',
        'DEGRADED',
        'FAILED',
        'STOPPING',
        'STOPPED',
        'UNKNOWN',
      ])
      .meta({
        description:
          'A Unit state that fleet-server may report.\nUnit state is defined in the elastic-agent-client specification.\n',
      }),
    version: StatusResponseVersionSchema.exactOptional(),
  })
  .meta({ description: 'Status response information.' })

export type StatusResponse = z.infer<typeof StatusResponseSchema>

export const EnrollMetadataSchema = z
  .object({
    user_provided: z
      .string()
      .meta({
        description:
          'An embedded JSON object that holds user-provided meta-data values.\nDefined in fleet-server as a `json.RawMessage`.\nfleet-server does not use these values on enrollment of an agent.\n\nDefined in the elastic-agent as a `map[string]interface{}` with no way to specify any values.\n',
        deprecated: true,
      }),
    local: z
      .string()
      .meta({
        description:
          'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nIf not empty fleet-server will update the value of `local["elastic"]["agent"]["id"]` to the agent ID (assuming the keys exist).\nThe (possibly updated) value is sent by fleet-server when creating the record for a new agent.\n',
      }),
    tags: z
      .array(z.string())
      .meta({
        description:
          'User provided tags for the agent.\nfleet-server will pass the tags to the agent record on enrollment.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with the agent that is enrolling to fleet.' })

export type EnrollMetadata = z.infer<typeof EnrollMetadataSchema>

export const EnrollRequestSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The ID of the agent.\nThis is the ID that will be used to reference this agent, if no ID is passed one will be generated.\nIf another agent is enrolled with the same ID the other agent will no longer be able to communicate,\nthis new agent is considered a replacement of the other agent. The other agent will be able to continue\nsending data to ES.\n',
      })
      .exactOptional(),
    type: z
      .literal('PERMANENT')
      .meta({
        description:
          'The enrollment type of the agent.\nThe agent only supports the PERMANENT value.\nIn the future the enrollment type may be used to indicate agents that use fleet for reporting and monitoring, but do not use policies.\n',
      }),
    replace_token: z
      .string()
      .meta({
        description:
          'The replacement token of the agent.\nProvided when an agent could replace an existing agent. This token must match the original enrollment of\nthat agent otherwise it will not be able to enroll.\n',
      })
      .exactOptional(),
    enrollment_id: z
      .string()
      .meta({
        description:
          'The enrollment ID of the agent.\nTo replace an agent on enroll fail.\nThe existing agent with a matching enrollment_id will be deleted if it never checked in. The new agent will be enrolled with the enrollment_id.\n',
      })
      .exactOptional(),
    shared_id: z
      .string()
      .meta({
        description:
          'The shared ID of the agent.\nTo support pre-existing installs.\n\nNever implemented.\n',
        deprecated: true,
      })
      .exactOptional(),
    metadata: EnrollMetadataSchema,
  })
  .meta({ description: 'A request to enroll a new agent into fleet.' })

export type EnrollRequest = z.infer<typeof EnrollRequestSchema>

export const EnrollResponseItemSchema = z
  .object({
    id: z.string().meta({ description: 'The agent ID' }),
    active: z
      .boolean()
      .meta({
        description:
          'If the agent is active in fleet.\nSet to true upon enrollment.\n\nHandling of other values never implemented.\n',
        deprecated: true,
      }),
    policy_id: z
      .string()
      .meta({
        description:
          'The policy ID that the agent is enrolled with. Decoded from the API key used in the request.',
      }),
    type: z
      .string()
      .meta({
        description:
          'The enrollment request type.\n\nHandling of other values never implemented.\n',
        deprecated: true,
      }),
    enrolled_at: z
      .string()
      .meta({ description: 'The RFC3339 timestamp that the agent was enrolled at.' }),
    user_provided_metadata: z
      .string()
      .meta({
        description:
          'A copy of the user provided metadata from the enrollment request.\n\nCurrently will be empty.\n',
        deprecated: true,
      }),
    local_metadata: z
      .string()
      .meta({
        description:
          'A copy of the (updated) local metadata provided in the enrollment request.\n\nNever used by agent.\n',
        deprecated: true,
      }),
    actions: z
      .array(z.object({}))
      .meta({
        description:
          'Defined in fleet-server and elastic-agent as `[]interface{}`.\n\nNever used by agent.\n',
        deprecated: true,
      })
      .exactOptional(),
    access_api_key_id: z
      .string()
      .meta({
        description:
          'The id of the ApiKey that fleet-server has generated for the enrolling agent.',
      }),
    access_api_key: z
      .string()
      .meta({
        description: 'The ApiKey token that fleet-server has generated for the enrolling agent.',
      }),
    status: z
      .string()
      .meta({
        description:
          'Agent status from fleet-server.\nfleet-ui may differ.\n\nNever used by agent.\n',
        deprecated: true,
      }),
    tags: z
      .array(z.string())
      .meta({ description: 'A copy of the tags that were sent with the enrollment request.' }),
  })
  .meta({ description: 'Response to a successful enrollment of an agent into fleet.' })

export type EnrollResponseItem = z.infer<typeof EnrollResponseItemSchema>

export const EnrollResponseSchema = z
  .object({
    action: z.string().meta({ description: 'The action result. Will have the value "created".' }),
    item: EnrollResponseItemSchema,
  })
  .meta({ description: 'The enrollment action response.' })

export type EnrollResponse = z.infer<typeof EnrollResponseSchema>

export const UpgradeMetadataScheduledSchema = z
  .object({
    scheduled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The RFC3339 timestamp the upgrade is scheduled to start at.' }),
  })
  .meta({ description: 'Upgrade metadata for an upgrade that has been scheduled.' })

export type UpgradeMetadataScheduled = z.infer<typeof UpgradeMetadataScheduledSchema>

export const UpgradeMetadataDownloadingSchema = z
  .object({
    download_percent: z
      .number()
      .meta({ description: 'The artifact download progress as a percentage.' }),
    download_rate: z
      .number()
      .meta({ description: 'The artifact download rate as bytes per second.' })
      .exactOptional(),
    retry_error_msg: z
      .string()
      .meta({
        description: 'The error message that is a result of a retryable upgrade download failure.',
      })
      .exactOptional(),
    retry_until: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The RFC3339 timestamp of the deadline the upgrade download is retried until.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Upgrade metadata for an upgrade that is downloading.' })

export type UpgradeMetadataDownloading = z.infer<typeof UpgradeMetadataDownloadingSchema>

export const UpgradeMetadataFailedSchema = z
  .object({
    failed_state: z
      .enum([
        'UPG_REQUESTED',
        'UPG_SCHEDULED',
        'UPG_DOWNLOADING',
        'UPG_EXTRACTING',
        'UPG_REPLACING',
        'UPG_RESTARTING',
        'UPG_WATCHING',
      ])
      .meta({ description: 'The state where the upgrade failed.' }),
    error_msg: z
      .string()
      .meta({ description: 'The error message associated with a failed state.' }),
  })
  .meta({ description: 'Upgrade metadata for an upgrade that has failed.' })

export type UpgradeMetadataFailed = z.infer<typeof UpgradeMetadataFailedSchema>

export const UpgradeDetailsSchema = z
  .object({
    target_version: z.string().meta({ description: 'The version the agent should upgrade to.' }),
    action_id: z
      .string()
      .meta({ description: 'The upgrade action ID the details are associated with.' }),
    state: z
      .enum([
        'UPG_REQUESTED',
        'UPG_SCHEDULED',
        'UPG_DOWNLOADING',
        'UPG_EXTRACTING',
        'UPG_REPLACING',
        'UPG_RESTARTING',
        'UPG_WATCHING',
        'UPG_ROLLBACK',
        'UPG_FAILED',
      ])
      .meta({ description: 'The upgrade state.' }),
    metadata: z
      .xor([
        UpgradeMetadataScheduledSchema,
        UpgradeMetadataDownloadingSchema,
        UpgradeMetadataFailedSchema,
      ])
      .meta({ description: 'Upgrade status metadata. Determined by state.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional details describing the status of an UPGRADE action delivered by the client (agent) on checkin.\n',
  })

export type UpgradeDetails = z.infer<typeof UpgradeDetailsSchema>

export const AvailableRollbacksSchema = z
  .array(
    z.object({
      version: z
        .string()
        .meta({ description: 'version of the available rollback target, represented as string' }),
      valid_until: z.iso
        .datetime({ offset: true })
        .meta({ description: 'timestamp indicating when the rollback target will expire' }),
    }),
  )
  .meta({ description: 'Target versions available for a rollback\n' })

export type AvailableRollbacks = z.infer<typeof AvailableRollbacksSchema>

export const UpgradeInformationSchema = z
  .object({ rollbacks: AvailableRollbacksSchema.exactOptional() })
  .meta({ description: 'Container for upgrade information coming from agent\n' })

export type UpgradeInformation = z.infer<typeof UpgradeInformationSchema>

export const CheckinRequestSchema = z.object({
  status: z
    .enum(['online', 'error', 'degraded', 'starting', 'disconnected'])
    .meta({ description: 'The agent state, inferred from agent control protocol states.' }),
  message: z
    .string()
    .meta({
      description:
        'State message, may be overridden or use the error message of a failing component.',
    }),
  ack_token: z
    .string()
    .meta({
      description:
        'The ack_token form a previous response if the agent has checked in before.\nTranslated to a sequence number in fleet-server in order to retrieve any new actions for the agent from the last checkin.\n',
    })
    .exactOptional(),
  local_metadata: z
    .string()
    .meta({
      description:
        'An embedded JSON object that holds meta-data values.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nelastic-agent will populate the object with information from the binary and host/system environment.\nfleet-server will update the agent record if a checkin response contains different data from the record.\n',
    })
    .exactOptional(),
  components: z
    .string()
    .meta({
      description:
        'An embedded JSON object that holds component information that the agent is running.\nDefined in fleet-server as a `json.RawMessage`, defined as an object in the elastic-agent.\nfleet-server will update the components in an agent record if they differ from this object.\n',
    })
    .exactOptional(),
  poll_timeout: z.iso
    .duration()
    .meta({
      description:
        "An optional timeout value that informs fleet-server of when a client will time out on it's checkin request.\nIf not specified fleet-server will use the timeout values specified in the config (defaults to 5m polling and a 10m write timeout).\nThe value, if specified is expected to be a string that is parsable by [time.ParseDuration](https://pkg.go.dev/time#ParseDuration).\nIf specified fleet-server will set its poll timeout to `max(1m, poll_timeout-2m)` and its write timeout to `max(2m, poll_timout-1m)`.\n",
    })
    .exactOptional(),
  upgrade_details: UpgradeDetailsSchema.exactOptional(),
  agent_policy_id: z
    .string()
    .meta({ description: 'The ID of the policy that the agent is currently running.\n' })
    .exactOptional(),
  policy_revision_idx: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The revision of the policy that the agent is currently running.\n' })
    .exactOptional(),
  upgrade: UpgradeInformationSchema.exactOptional(),
})

export type CheckinRequest = z.infer<typeof CheckinRequestSchema>

export const ActionSignatureSchema = z
  .object({
    data: z
      .base64()
      .meta({
        description: 'The base64 encoded, UTF-8 JSON serialized action bytes that are signed.',
      }),
    signature: z.base64().meta({ description: 'The base64 encoded signature.' }),
  })
  .meta({ description: 'Optional action signing data.' })

export type ActionSignature = z.infer<typeof ActionSignatureSchema>

export const UserInfoSchema = z
  .object({
    username: z
      .string()
      .meta({ description: 'Username of custom user used to run Elastic Agent.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Password for user specified by username.' })
      .exactOptional(),
    groupname: z
      .string()
      .meta({ description: 'Custom group used to access Elastic Agent files.' })
      .exactOptional(),
  })
  .meta({ description: 'Optional user info data.' })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const ActionPolicyReassignSchema = z
  .object({ policy_id: z.string() })
  .meta({ description: 'The POLICY_REASSIGN action data.' })

export type ActionPolicyReassign = z.infer<typeof ActionPolicyReassignSchema>

export const OtelConfigServiceSchema = z
  .object({
    extensions: z
      .array(z.string())
      .meta({ description: 'List of enabled extensions.' })
      .exactOptional(),
    pipelines: z
      .record(
        z.string(),
        z.object({
          exporters: z
            .array(z.string())
            .meta({ description: 'list of enabled exporters for each pipeline.' })
            .exactOptional(),
          processors: z
            .array(z.string())
            .meta({ description: 'list of enabled processors for each pipeline.' })
            .exactOptional(),
          receivers: z
            .array(z.string())
            .meta({ description: 'list of enabled receivers for each pipeline.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'OTel collector pipelines setup.' })

export type OtelConfigService = z.infer<typeof OtelConfigServiceSchema>

export const PolicyDataSchema = z
  .object({
    id: z.string().meta({ description: "The policy's ID." }).exactOptional(),
    secret_paths: z
      .array(z.string())
      .meta({
        description:
          'A list of keys that reference secret values that have been injected into the policy.',
      })
      .exactOptional(),
    outputs: z
      .object({})
      .meta({
        description:
          'A map of all outputs that the agent running the policy can use to send data to.',
      })
      .exactOptional(),
    inputs: z
      .array(z.object({}))
      .meta({ description: 'A list of all inputs that the agent should run.' })
      .exactOptional(),
    extensions: z.object({}).meta({ description: 'OTel collector extensions.' }).exactOptional(),
    receivers: z.object({}).meta({ description: 'OTel collector receivers.' }).exactOptional(),
    processors: z.object({}).meta({ description: 'OTel collector processors.' }).exactOptional(),
    connectors: z.object({}).meta({ description: 'OTel collector connectors.' }).exactOptional(),
    exporters: z.object({}).meta({ description: 'OTel collector exporters.' }).exactOptional(),
    service: OtelConfigServiceSchema.exactOptional(),
    revision: z
      .int()
      .meta({ description: 'The revision number of the policy. Should match revision_idx.' })
      .exactOptional(),
    agent: z
      .object({})
      .meta({
        description:
          'Agent configuration details associated with the policy. May include configuration toggling monitoring, uninstallation protection, etc.',
      })
      .exactOptional(),
    signed: ActionSignatureSchema.exactOptional(),
    output_permissions: z
      .object({})
      .meta({
        description:
          'Elasticsearch permissions that the agent requires in order to run the policy.',
      })
      .exactOptional(),
    fleet: z
      .object({})
      .meta({ description: 'Agent configuration to describe how to connect to fleet-server.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The full policy that an agent should run after combining with local configuration/env vars.',
  })

export type PolicyData = z.infer<typeof PolicyDataSchema>

export const ActionPolicyChangeSchema = z
  .object({ policy: PolicyDataSchema })
  .meta({ description: 'The POLICY_CHANGE action data.' })

export type ActionPolicyChange = z.infer<typeof ActionPolicyChangeSchema>

export const ActionUpgradeSchema = z
  .object({
    version: z
      .string()
      .meta({ description: 'The version number that the agent should upgrade to.' }),
    source_uri: z
      .string()
      .meta({ description: 'The source of the upgrade artifact.', deprecated: true })
      .exactOptional(),
    sources: z
      .array(z.string())
      .meta({ description: 'An ordered list of sources for the upgrade artifact.' })
      .exactOptional(),
    rollback: z
      .boolean()
      .meta({
        description:
          'Indicates if this version change should be performed as a rollback to a previous version.',
      })
      .exactOptional(),
  })
  .meta({ description: 'the UPGRADE action data.' })

export type ActionUpgrade = z.infer<typeof ActionUpgradeSchema>

export const ActionUnenrollSchema = z.any().meta({ description: 'The UNENROLL action data.' })

export type ActionUnenroll = z.infer<typeof ActionUnenrollSchema>

export const ActionSettingsSchema = z
  .object({ log_level: z.enum(['trace', 'debug', 'info', 'warning', 'error']).exactOptional() })
  .meta({ description: 'The SETTINGS action data.' })

export type ActionSettings = z.infer<typeof ActionSettingsSchema>

export const ActionCancelSchema = z
  .object({ target_id: z.string() })
  .meta({ description: 'The CANCEL action data.' })

export type ActionCancel = z.infer<typeof ActionCancelSchema>

export const ActionRequestDiagnosticsSchema = z
  .object({
    additional_metrics: z
      .array(z.enum(['CPU', 'CONN']))
      .meta({ description: 'list optional additional metrics.' })
      .exactOptional(),
    exclude_events_log: z
      .boolean()
      .meta({ description: 'Excludes the Events Log from the diagnostic collection.' })
      .exactOptional(),
  })
  .meta({ description: 'The REQUEST_DIAGNOSTICS action data.' })

export type ActionRequestDiagnostics = z.infer<typeof ActionRequestDiagnosticsSchema>

export const ActionInputActionSchema = z
  .object({})
  .meta({ description: 'The INPUT_ACTION action data.' })

export type ActionInputAction = z.infer<typeof ActionInputActionSchema>

export const ActionMigrateSchema = z
  .object({
    target_uri: z.string().meta({ description: 'URI of Fleet Server in a target cluster.' }),
    enrollment_token: z
      .string()
      .meta({ description: 'Enrollment token used to enroll agent to a new cluster.' }),
    settings: z
      .string()
      .meta({
        description:
          'An embedded JSON object that holds user-provided settings like TLS.\nDefined in fleet-server as a `json.RawMessage`.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'The MIGRATE action data.' })

export type ActionMigrate = z.infer<typeof ActionMigrateSchema>

export const ActionPrivilegeLevelChangeSchema = z
  .object({
    unprivileged: z
      .boolean()
      .meta({
        description:
          'Flag indicating whether target level is unprivileged. If not provided unprivileged is assumed.',
      }),
    user_info: UserInfoSchema.exactOptional(),
  })
  .meta({ description: 'The PRIVILEGE_LEVEL_CHANGE action.' })

export type ActionPrivilegeLevelChange = z.infer<typeof ActionPrivilegeLevelChangeSchema>

export const ActionUninstallSchema = z.any().meta({ description: 'The UNINSTALL action data.' })

export type ActionUninstall = z.infer<typeof ActionUninstallSchema>

export const ActionRestartSchema = z.any().meta({ description: 'The RESTART action data.' })

export type ActionRestart = z.infer<typeof ActionRestartSchema>

export const ActionSchema = z
  .object({
    agent_id: z.string().meta({ description: 'The agent ID.' }),
    created_at: z.string().meta({ description: 'Time when the action was created.' }),
    start_time: z
      .string()
      .meta({
        description:
          'The earliest execution time for the action. Agent will not execute the action before this time. Used for scheduled actions.',
      })
      .exactOptional(),
    expiration: z
      .string()
      .meta({
        description:
          'The latest start time for the action. Actions will be dropped by the agent if execution has not started by this time. Used for scheduled actions.',
      })
      .exactOptional(),
    data: z
      .xor([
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
      ])
      .meta({ description: 'An embedded action-specific object.' }),
    id: z.string().meta({ description: 'The action ID.' }),
    traceparent: z
      .string()
      .meta({ description: 'APM traceparent for the action.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The action type. If fleet-server encounters an action that does not have a type listed below it will be filtered out and an error will be logged.',
      }),
    input_type: z
      .string()
      .meta({ description: 'The input type of the action for actions with type `INPUT_ACTION`.' }),
    timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The timeout value (in seconds) for actions with type `INPUT_ACTION`.' })
      .exactOptional(),
    signed: ActionSignatureSchema.exactOptional(),
  })
  .meta({
    description:
      "An action for an elastic-agent.\nThe structure of the `data` attribute will vary between action types.\nmodel/schema.json has a looser definition of actions and it define's fleet-server's interactions with Elasticsearch when retrieving actions.\n",
  })

export type Action = z.infer<typeof ActionSchema>

export const CheckinResponseSchema = z.object({
  ack_token: z
    .string()
    .meta({ description: 'The acknowlegment token used to indicate action delivery.' })
    .exactOptional(),
  action: z.string().meta({ description: 'The action result. Set to "checkin".' }),
  actions: z
    .array(ActionSchema)
    .meta({ description: 'A list of actions that the agent must execute.' })
    .exactOptional(),
})

export type CheckinResponse = z.infer<typeof CheckinResponseSchema>

export const EventTypeSchema = z
  .enum(['STATE', 'ERROR', 'ACTION_RESULT', 'ACTION'])
  .meta({
    description:
      'The event type of the ack.\nCurrently the elastic-agent will only generate ACTION_RESULT events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
    deprecated: true,
  })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventSubtypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The subtype of the ack event.\nThe elastic-agent will only generate ACKNOWLEDGED events.\n\nNot used by fleet-server.\nActions that have errored should use the error attribute to communicate an error status.\nAdditional action status information can be provided in the data attribute.\n',
    deprecated: true,
  })

export type EventSubtype = z.infer<typeof EventSubtypeSchema>

export const GenericEventSchema = z
  .object({
    type: EventTypeSchema,
    subtype: EventSubtypeSchema,
    agent_id: z.string().meta({ description: 'The ID of the agent that executed the action.' }),
    action_id: z.string().meta({ description: 'The action ID.' }),
    message: z
      .string()
      .meta({
        description:
          'An acknowlegement message. The elastic-agent inserts the action ID and action type into this message.',
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp of the acknowledgement event. Has the format of "2006-01-02T15:04:05.99999-07:00"',
      }),
    error: z
      .string()
      .meta({
        description:
          'An error message.\nIf this is non-empty an error has occured when executing the action.\nFor some actions (such as UPGRADE actions) it may result in the action being marked as failed.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic ack event for an action. Includes an optional error attribute.' })

export type GenericEvent = z.infer<typeof GenericEventSchema>

export const UpgradeEventSchema = z
  .intersection(
    GenericEventSchema,
    z
      .object({
        payload: z
          .object({
            retry: z.boolean().meta({ description: 'If the agent will retry the upgrade or not.' }),
            retry_attempt: z
              .int()
              .meta({
                description:
                  'The number of attempts the agent has made so far, -1 indicates no future attempts and that the upgrade has failed.',
              }),
          })
          .meta({
            description:
              "If the payload is part of an upgrade event action ack it will include information about if the agent  will retry the upgrade.\nPayload is only used by upgrade acks and has been replaced in more recent versions by the checkin's upgrade_details attribute.\n",
            deprecated: true,
          })
          .exactOptional(),
      })
      .meta({ deprecated: true }),
  )
  .meta({ description: 'The ack event for an upgrade action' })

export type UpgradeEvent = z.infer<typeof UpgradeEventSchema>

export const DiagnosticsEventSchema = z
  .intersection(
    GenericEventSchema,
    z.object({
      data: z
        .object({
          upload_id: z.string().meta({ description: 'The upload ID for the diagnostics bundle.' }),
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The ack event for a request diagnostics action.' })

export type DiagnosticsEvent = z.infer<typeof DiagnosticsEventSchema>

export const InputEventSchema = z
  .intersection(
    GenericEventSchema,
    z.object({
      action_input_type: z
        .string()
        .meta({ description: 'The input_type of the action for input actions.' }),
      action_data: z
        .string()
        .meta({ description: 'The action data for the input action being acknowledged.' }),
      action_response: z
        .string()
        .meta({ description: 'The action response for the input action being acknowledged.' }),
      started_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time at which the action was started.' }),
      completed_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time at which the action was completed.' }),
    }),
  )
  .meta({ description: 'The ack event for an input action.' })

export type InputEvent = z.infer<typeof InputEventSchema>

export const AckRequestSchema = z
  .object({
    events: z.array(
      z.union([GenericEventSchema, UpgradeEventSchema, DiagnosticsEventSchema, InputEventSchema]),
    ),
  })
  .meta({
    description:
      'The request an elastic-agent sends to fleet-serve to acknowledge the execution of one or more actions.',
  })

export type AckRequest = z.infer<typeof AckRequestSchema>

export const AckResponseItemSchema = z
  .object({
    status: z
      .int()
      .meta({
        description:
          'An HTTP status code that indicates if the event was processed successfully or not.',
      }),
    message: z.string().meta({ description: 'HTTP status text.' }).exactOptional(),
  })
  .meta({ description: 'The results of processing an acknowledgement event.' })

export type AckResponseItem = z.infer<typeof AckResponseItemSchema>

export const AckResponseSchema = z
  .object({
    action: z.string().meta({ description: 'The action result. Will have the value "acks".' }),
    errors: z
      .boolean()
      .meta({
        description: 'A flag to indicate if one or more errors occured when proccessing events.',
      })
      .exactOptional(),
    items: z
      .array(AckResponseItemSchema)
      .meta({ description: 'The in-order list of results from processing events.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to processing acknowledgement events.' })

export type AckResponse = z.infer<typeof AckResponseSchema>

export const UploadBeginRequestSchema = z.looseObject({
  file: z.looseObject({
    Compression: z
      .string()
      .meta({
        description: 'The algorithm used to compress the file. Valid values: br,gzip,deflate,none',
        examples: ['deflate'],
      })
      .exactOptional(),
    hash: z
      .object({
        sha256: z
          .string()
          .meta({
            description: 'SHA256 of the contents',
            examples: ['04f81394bababa0fb31e6ad2d703c875eb46dc254527e39ff316564c0dc339e2'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Checksums on the file contents' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the file including the extension, without the directory',
        examples: ['yankees-stats.zip'],
      }),
    mime_type: z
      .string()
      .meta({ description: 'MIME type of the file', examples: ['application/zip'] }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size of the file contents, in bytes', examples: [8276748] }),
  }),
  action_id: z
    .string()
    .meta({
      description: 'ID of the action that requested this file',
      examples: ['2f440d31-2ea4-42f8-b0f2-4b6e98e8dc5e'],
    }),
  agent_id: z
    .string()
    .meta({
      description: 'Identifier of the agent uploading. Matches the ID usually found in agent.id',
      examples: ['9347e918-5e00-48b0-b302-a09f9258a46d'],
    }),
  src: z
    .enum(['endpoint', 'agent'])
    .meta({ description: 'The source integration sending this file' }),
})

export type UploadBeginRequest = z.infer<typeof UploadBeginRequestSchema>

export const UploadBeginResponseSchema = z
  .object({
    upload_id: z
      .string()
      .meta({
        description: 'A unique identifier for the ensuing upload operation',
        examples: ['fbc8e23c-055d-461e-87f7-b0d1b57f14b4'],
      }),
    chunk_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The required size (in bytes) that the file must be segmented into for each chunk',
        examples: [4194304],
      }),
  })
  .meta({ description: 'Response to initiating a file upload' })

export type UploadBeginResponse = z.infer<typeof UploadBeginResponseSchema>

export const UploadCompleteRequestSchema = z
  .object({
    transithash: z
      .object({
        sha256: z
          .string()
          .meta({
            description: 'SHA256 hash',
            examples: ['83810fdc61c44290778c212d7829d0c3f0232e81bd551d3943998a920025d14f'],
          }),
      })
      .meta({
        description:
          'the transithash (sha256 of the concatenation of each in-order chunk hash) of the entire file contents',
      }),
  })
  .meta({ description: 'Request to verify and finish an uploaded file' })

export type UploadCompleteRequest = z.infer<typeof UploadCompleteRequestSchema>

export const AuditUnenrollRequestSchema = z
  .object({
    reason: z
      .enum(['uninstall', 'orphaned', 'key_revoked', 'migrated'])
      .meta({ description: 'The unenroll reason', examples: ['uninstall'] }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Agent timestamp of when the uninstall/unenroll action occured; may differ from fleet-server time due to retries.',
      }),
  })
  .meta({ description: 'Request to add unenroll audit information to an agent document.' })

export type AuditUnenrollRequest = z.infer<typeof AuditUnenrollRequestSchema>

export const RequestIdParamsSchema = z.string()
export const ApiVersionParamsSchema = z.string()
export const UserAgentParamsSchema = z.string()

export const ApiVersionHeaderSchema = z.string()
export const RequestIDHeaderSchema = z.string()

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
  header: z.object({
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
  response: StatusResponseSchema,
})

export const postApiFleetAgentsEnrollHandler = defineHandler({
  header: z.object({
    'user-agent': z.string(),
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
  json: EnrollRequestSchema,
  response: EnrollResponseSchema,
})

export const postApiFleetAgentsIdCheckinHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'accept-encoding': z.string().exactOptional(),
    'content-encoding': z.literal('gzip').exactOptional(),
    'user-agent': z.string(),
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
  json: CheckinRequestSchema,
  response: CheckinResponseSchema,
})

export const postApiFleetAgentsIdAcksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
  json: AckRequestSchema,
  response: AckResponseSchema,
})

export const getApiFleetArtifactsIdSha2Handler = defineHandler({
  param: z.object({ id: z.string(), sha2: z.string() }),
  header: z.object({
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
})

export const postApiFleetUploadsHandler = defineHandler({
  header: z.object({
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
  json: UploadBeginRequestSchema,
  response: UploadBeginResponseSchema,
})

export const putApiFleetUploadsIdChunkNumHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
    chunkNum: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [3] }),
  }),
  header: z.object({
    'x-chunk-sha2': z
      .string()
      .meta({ examples: ['0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1'] }),
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
})

export const postApiFleetUploadsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }) }),
  header: z.object({
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
  json: UploadCompleteRequestSchema,
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getApiFleetFileIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }) }),
  query: z.object({
    source: z
      .string()
      .meta({ examples: ['archive'] })
      .exactOptional(),
  }),
  header: z.object({
    'elastic-api-version': z.string().exactOptional(),
    'x-request-id': z.string().exactOptional(),
  }),
})

export const getApiAgentsUpgradesMajorMinorPatchPgpPublicKeyHandler = defineHandler({
  param: z.object({
    major: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    minor: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    patch: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'elastic-api-version': z.string().exactOptional(),
    'x-request-id': z.string().exactOptional(),
  }),
})

export const postApiFleetAgentsIdAuditUnenrollHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-request-id': z.string().exactOptional(),
    'elastic-api-version': z.string().exactOptional(),
  }),
  json: AuditUnenrollRequestSchema,
})
