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

export const OfficeHoursTimeIntervalSchema = Type.Object(
  {
    start_minute: Type.Optional(
      Type.Integer({
        description:
          'Minute the interval starts. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
        examples: [540],
      }),
    ),
    end_minute: Type.Optional(
      Type.Integer({
        description:
          'Minute the interval ends. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
        examples: [1020],
      }),
    ),
    day_of_week: Type.Optional(
      Type.Integer({
        description:
          'Derived day of the week the interval falls on (0 = Monday … 6 = Sunday). For exceptions, this is derived from `exception_date`. It is returned in responses only; a request that includes it is rejected with a 400 error.',
        examples: [0],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'office_hours_time_interval',
    description:
      "A single open interval. For schedules, `start_minute` and `end_minute` are minute offsets from the start of the week (Monday 00:00 = 0), in the range 0 to 10080. For exceptions, they are minute offsets from midnight on `exception_date`, in the range 0 to 1440.\n\nIn requests, `start_minute` and `end_minute` must be multiples of 15. The one exception is a schedule's whole-week interval, `0` to `10079`, which makes the schedule open 24/7. A request interval can contain only `start_minute` and `end_minute`; any other field, including the read-only `day_of_week`, is rejected with a 400 error.\n",
  },
)

export type OfficeHoursTimeInterval = Static<typeof OfficeHoursTimeIntervalSchema>

export const OfficeHoursScheduleSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of the object - always `office_hours_schedule`.',
        examples: ['office_hours_schedule'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the office hours schedule.',
        examples: ['123'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the office hours schedule.',
        examples: ['Standard Support Hours'],
      }),
    ),
    time_zone_name: Type.Optional(
      Type.String({
        description: "The IANA time zone the schedule's hours are evaluated in.",
        examples: ['America/New_York'],
      }),
    ),
    time_intervals: Type.Optional(
      Type.Array(OfficeHoursTimeIntervalSchema, {
        description: 'The open intervals that make up the weekly schedule.',
      }),
    ),
    twenty_four_seven: Type.Optional(
      Type.Boolean({ description: 'Whether the schedule is open 24/7.', examples: [false] }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the schedule was created as a Unix timestamp.',
        examples: [1717200000],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the schedule was last updated as a Unix timestamp.',
        examples: [1717200000],
      }),
    ),
  },
  {
    ref: 'office_hours_schedule',
    description:
      'An office hours schedule defines the recurring weekly hours during which the workspace is open.',
  },
)

export type OfficeHoursSchedule = Static<typeof OfficeHoursScheduleSchema>

export const OfficeHoursScheduleListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of the object - always `office_hours_schedule.list`.',
        examples: ['office_hours_schedule.list'],
      }),
    ),
    data: Type.Optional(
      Type.Array(OfficeHoursScheduleSchema, { description: 'An array of office hours schedules.' }),
    ),
  },
  { ref: 'office_hours_schedule_list', description: 'A list of office hours schedules.' },
)

export type OfficeHoursScheduleList = Static<typeof OfficeHoursScheduleListSchema>

export const CreateOfficeHoursScheduleRequestSchema = Type.Object(
  {
    name: Type.String({
      description:
        "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
      examples: ['Standard Support Hours'],
    }),
    time_zone_name: Type.Optional(
      Type.String({
        description:
          "The IANA time zone the schedule's hours are evaluated in. Optional; defaults to the workspace's time zone.",
        examples: ['America/New_York'],
      }),
    ),
    time_intervals: Type.Array(OfficeHoursTimeIntervalSchema, {
      description:
        "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
    }),
  },
  {
    ref: 'create_office_hours_schedule_request',
    description:
      'The request payload for creating an office hours schedule. Any other field, apart from `id`, is rejected with a 400 error.',
  },
)

export type CreateOfficeHoursScheduleRequest = Static<typeof CreateOfficeHoursScheduleRequestSchema>

export const UpdateOfficeHoursScheduleRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
        examples: ['Extended Support Hours'],
      }),
    ),
    time_zone_name: Type.Optional(
      Type.String({
        description: "The IANA time zone the schedule's hours are evaluated in.",
        examples: ['America/New_York'],
      }),
    ),
    time_intervals: Type.Optional(
      Type.Array(OfficeHoursTimeIntervalSchema, {
        description:
          "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
      }),
    ),
  },
  {
    ref: 'update_office_hours_schedule_request',
    description:
      'The request payload for updating an office hours schedule. Only the provided fields are updated. Any other field, apart from `id`, is rejected with a 400 error.',
  },
)

export type UpdateOfficeHoursScheduleRequest = Static<typeof UpdateOfficeHoursScheduleRequestSchema>

export const OfficeHoursExceptionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of the object - always `office_hours_exception`.',
        examples: ['office_hours_exception'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the office hours exception.',
        examples: ['456'],
      }),
    ),
    office_hours_schedule_id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the schedule this exception belongs to.',
        examples: ['123'],
      }),
    ),
    exception_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date the exception applies to, in `YYYY-MM-DD` format.',
        examples: ['2026-12-25'],
      }),
    ),
    exception_type: Type.Optional(
      Type.Union([Type.Literal('closed'), Type.Literal('custom_hours')], {
        description:
          '`closed` means the workspace is closed all day; `custom_hours` replaces the regular hours with `time_intervals`.',
        examples: ['closed'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional name for the exception.',
          examples: ['Christmas Day'],
        }),
        Type.Null(),
      ]),
    ),
    time_intervals: Type.Optional(
      Type.Union([
        Type.Array(OfficeHoursTimeIntervalSchema, {
          description:
            'The open intervals for the exception date. `null` when `exception_type` is `closed`.',
        }),
        Type.Null(),
      ]),
    ),
    recurring_annually: Type.Optional(
      Type.Boolean({
        description: 'Whether the exception repeats every year on the same date.',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the exception was created as a Unix timestamp.',
        examples: [1717200000],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the exception was last updated as a Unix timestamp.',
        examples: [1717200000],
      }),
    ),
  },
  {
    ref: 'office_hours_exception',
    description:
      "An exception overrides a schedule's regular hours on a specific date, such as a public holiday.",
  },
)

export type OfficeHoursException = Static<typeof OfficeHoursExceptionSchema>

export const OfficeHoursExceptionListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of the object - always `office_hours_exception.list`.',
        examples: ['office_hours_exception.list'],
      }),
    ),
    data: Type.Optional(
      Type.Array(OfficeHoursExceptionSchema, {
        description: 'An array of office hours exceptions.',
      }),
    ),
  },
  { ref: 'office_hours_exception_list', description: 'A list of office hours exceptions.' },
)

export type OfficeHoursExceptionList = Static<typeof OfficeHoursExceptionListSchema>

export const CreateOfficeHoursExceptionRequestSchema = Type.Object(
  {
    exception_date: Type.String({
      format: 'date',
      description:
        'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
      examples: ['2026-12-25'],
    }),
    exception_type: Type.Union([Type.Literal('closed'), Type.Literal('custom_hours')], {
      description: 'The type of exception.',
      examples: ['closed'],
    }),
    name: Type.Optional(
      Type.String({
        description: 'An optional name for the exception.',
        examples: ['Christmas Day'],
      }),
    ),
    time_intervals: Type.Optional(
      Type.Union([
        Type.Array(OfficeHoursTimeIntervalSchema, {
          description:
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        }),
        Type.Null(),
      ]),
    ),
    recurring_annually: Type.Optional(
      Type.Boolean({
        description: 'Whether the exception repeats every year on the same date.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'create_office_hours_exception_request',
    description:
      'The request payload for creating an office hours exception. Omit `time_intervals` when `exception_type` is `closed`. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  },
)

export type CreateOfficeHoursExceptionRequest = Static<
  typeof CreateOfficeHoursExceptionRequestSchema
>

export const UpdateOfficeHoursExceptionRequestSchema = Type.Object(
  {
    exception_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
        examples: ['2026-12-25'],
      }),
    ),
    exception_type: Type.Optional(
      Type.Union([Type.Literal('closed'), Type.Literal('custom_hours')], {
        description: 'The type of exception.',
        examples: ['custom_hours'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'An optional name for the exception.',
        examples: ['Christmas Day (reduced hours)'],
      }),
    ),
    time_intervals: Type.Optional(
      Type.Union([
        Type.Array(OfficeHoursTimeIntervalSchema, {
          description:
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        }),
        Type.Null(),
      ]),
    ),
    recurring_annually: Type.Optional(
      Type.Boolean({
        description: 'Whether the exception repeats every year on the same date.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'update_office_hours_exception_request',
    description:
      'The request payload for updating an office hours exception. Only the provided fields are updated. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  },
)

export type UpdateOfficeHoursExceptionRequest = Static<
  typeof UpdateOfficeHoursExceptionRequestSchema
>

export const DatetimeSchema = Type.Union(
  [
    Type.String({
      format: 'date-time',
      description: 'A date and time following the ISO8601 notation.',
    }),
    Type.Integer({ description: 'A date and time as UNIX timestamp notation.' }),
  ],
  { ref: 'datetime' },
)

export type Datetime = Static<typeof DatetimeSchema>

export const ActivityLogMetadataSchema = Type.Union([
  Type.Object(
    {
      sign_in_method: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The way the admin signed in.',
            examples: ['email_password'],
          }),
          Type.Null(),
        ]),
      ),
      external_id: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The unique identifier for the contact which is provided by the Client.',
            examples: ['f3b87a2e09d514c6c2e79b9a'],
          }),
          Type.Null(),
        ]),
      ),
      away_mode: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'The away mode status which is set to true when away and false when returned.',
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
      away_status_reason: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The reason the Admin is away.',
            examples: ['😌 On a break'],
          }),
          Type.Null(),
        ]),
      ),
      reassign_conversations: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Indicates if conversations should be reassigned while an Admin is away.',
            examples: [false],
          }),
          Type.Null(),
        ]),
      ),
      source: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The action that initiated the status change.',
            examples: ['admin update from web - Admin id: 93'],
          }),
          Type.Null(),
        ]),
      ),
      auto_changed: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Indicates if the status was changed automatically or manually.',
            examples: [false],
          }),
          Type.Null(),
        ]),
      ),
      update_by: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The ID of the Admin who initiated the activity.',
            examples: [93],
          }),
          Type.Null(),
        ]),
      ),
      update_by_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The name of the Admin who initiated the activity.',
            examples: ['Joe Example'],
          }),
          Type.Null(),
        ]),
      ),
      previous_state: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The state before the change. `idle` or `occupied` for an occupancy change, and null when the Admin had not been classified yet; `enabled` or `disabled` for an IP allowlist change.',
            examples: ['idle'],
          }),
          Type.Null(),
        ]),
      ),
      new_state: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The state after the change. `idle` or `occupied` for an occupancy change; `enabled` or `disabled` for an IP allowlist change.',
            examples: ['occupied'],
          }),
          Type.Null(),
        ]),
      ),
      threshold_minutes: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The inactivity window, in minutes, used to classify the Admin.',
            examples: [15],
          }),
          Type.Null(),
        ]),
      ),
      last_activity_at: Type.Optional(
        Type.Union([
          Type.Integer({
            description: "The time of the Admin's last recorded activity.",
            examples: [1671028894],
          }),
          Type.Null(),
        ]),
      ),
      auto: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'Indicates the state was derived automatically rather than set by an Admin.',
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
      setting_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The group of workspace settings the change belongs to, for example `teammate_occupancy` or `automatic_away_mode`.',
            examples: ['teammate_occupancy'],
          }),
          Type.Null(),
        ]),
      ),
      changes: Type.Optional(
        Type.Union([
          Type.Record(
            Type.String(),
            Type.Object({
              before: Type.Optional(Type.Any({ description: 'The value before the change.' })),
              after: Type.Optional(Type.Any({ description: 'The value after the change.' })),
            }),
            {
              description:
                'The settings altered by the change, keyed by setting name. Only settings whose value actually moved are included, so an unchanged setting is absent rather than present with equal values.',
              examples: [{ occupancy_window_minutes: { before: 15, after: 30 } }],
            },
          ),
          Type.Null(),
        ]),
      ),
      conversation_assignment_limit: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The conversation assignment limit value for an admin.',
            examples: [15],
          }),
          Type.Null(),
        ]),
      ),
      ticket_assignment_limit: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The ticket assignment limit value for an admin.',
            examples: [20],
          }),
          Type.Null(),
        ]),
      ),
      team: Type.Optional(
        Type.Union([
          Type.Object(
            {
              id: Type.Optional(
                Type.Integer({ description: 'The ID of the team.', examples: [123] }),
              ),
              name: Type.Optional(
                Type.String({ description: 'The name of the team.', examples: ['Support Team'] }),
              ),
            },
            { description: 'Details about the team whose assignment limit was changed.' },
          ),
          Type.Null(),
        ]),
      ),
      team_assignment_limit: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The team assignment limit value (null if limit was removed).',
            examples: [50],
          }),
          Type.Null(),
        ]),
      ),
      enabled: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Indicates if the setting is enabled or disabled.',
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
      mode: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The mode of the setting (e.g., when_away_only, when_away_and_reassign).',
            examples: ['when_away_only'],
          }),
          Type.Null(),
        ]),
      ),
      consent_id: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'The ID of the impersonation consent.', examples: [149673] }),
          Type.Null(),
        ]),
      ),
      expired_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the impersonation consent expires.',
            examples: ['2025-12-04T09:31:57.000Z'],
          }),
          Type.Null(),
        ]),
      ),
      before: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            {
              description:
                'The state of settings or values before the change. Structure varies by activity type.',
            },
          ),
          Type.Null(),
        ]),
      ),
      after: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            {
              description:
                'The state of settings or values after the change. Structure varies by activity type.',
            },
          ),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'activity_log_metadata', description: 'Additional data provided about Admin activity.' },
  ),
  Type.Null(),
])

export type ActivityLogMetadata = Static<typeof ActivityLogMetadataSchema>

export const ActivityLogSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description:
            "String representing the object's type. Always has the value `admin_activity_log_event`.",
          examples: ['admin_activity_log_event'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The id representing the activity.', examples: ['6'] }),
      ),
      performed_by: Type.Optional(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.String({
                  description:
                    "String representing the object's type. Always has the value `admin`.",
                  examples: ['admin'],
                }),
              ),
              id: Type.Optional(
                Type.String({ description: 'The id representing the admin.', examples: ['1295'] }),
              ),
              email: Type.Optional(
                Type.String({
                  description: 'The email of the admin.',
                  examples: ['john@example.com'],
                }),
              ),
              ip: Type.Optional(
                Type.String({
                  description: 'The IP address of the admin.',
                  examples: ['198.51.100.255'],
                }),
              ),
            },
            {
              description:
                "Details about the Admin involved in the activity. `null` when the admin who performed the activity isn't available.",
            },
          ),
          Type.Null(),
        ]),
      ),
      metadata: Type.Optional(ActivityLogMetadataSchema),
      created_at: Type.Optional(
        Type.Integer({ description: 'The time the activity was created.', examples: [1671028894] }),
      ),
      activity_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('admin_avatar_change'),
            Type.Literal('admin_away_mode_change'),
            Type.Literal('admin_occupancy_state_change'),
            Type.Literal('admin_channel_change'),
            Type.Literal('admin_deletion'),
            Type.Literal('admin_deprovisioned'),
            Type.Literal('intercom_teammate_removal'),
            Type.Literal('admin_impersonation_consent_approved'),
            Type.Literal('admin_impersonation_consent_revoked'),
            Type.Literal('admin_impersonation_end'),
            Type.Literal('admin_impersonation_start'),
            Type.Literal('admin_invite_change'),
            Type.Literal('admin_bulk_invite_creation'),
            Type.Literal('admin_bulk_notification_settings_change'),
            Type.Literal('admin_invite_creation'),
            Type.Literal('admin_invite_deletion'),
            Type.Literal('admin_unauthorized_sign_in_method'),
            Type.Literal('admin_login_failure'),
            Type.Literal('admin_login_success'),
            Type.Literal('admin_logout'),
            Type.Literal('admin_login_attempts_reset'),
            Type.Literal('admin_mobile_login_failure'),
            Type.Literal('admin_mobile_login_success'),
            Type.Literal('admin_sign_in_method_expired'),
            Type.Literal('admin_password_reset_request'),
            Type.Literal('admin_password_reset_success'),
            Type.Literal('admin_permission_change'),
            Type.Literal('admin_provisioned'),
            Type.Literal('admin_name_change'),
            Type.Literal('admin_email_change'),
            Type.Literal('admin_password_change'),
            Type.Literal('admin_locale_change'),
            Type.Literal('app_admin_join'),
            Type.Literal('app_authentication_method_change'),
            Type.Literal('app_data_deletion'),
            Type.Literal('app_data_export'),
            Type.Literal('request_log_export_requested'),
            Type.Literal('workspace_deletion_request'),
            Type.Literal('workspace_owner_designation_change'),
            Type.Literal('app_google_sso_domain_change'),
            Type.Literal('app_identity_verification_change'),
            Type.Literal('app_identity_verification_reminder_disabled'),
            Type.Literal('identity_verification_unmarked'),
            Type.Literal('app_name_change'),
            Type.Literal('app_outbound_address_change'),
            Type.Literal('app_package_installation'),
            Type.Literal('app_package_token_regeneration'),
            Type.Literal('app_package_uninstallation'),
            Type.Literal('developer_hub_secret_revealed'),
            Type.Literal('developer_hub_secret_copied'),
            Type.Literal('app_team_creation'),
            Type.Literal('app_team_deletion'),
            Type.Literal('app_team_membership_modification'),
            Type.Literal('app_timezone_change'),
            Type.Literal('app_webhook_creation'),
            Type.Literal('app_webhook_deletion'),
            Type.Literal('articles_in_messenger_enabled_change'),
            Type.Literal('automatic_domain_authentication_started'),
            Type.Literal('automatic_domain_authentication_complete'),
            Type.Literal('messenger_api_secret_creation'),
            Type.Literal('messenger_api_secret_deletion'),
            Type.Literal('messenger_search_required_change'),
            Type.Literal('messenger_spaces_change'),
            Type.Literal('bulk_data_export_creation'),
            Type.Literal('bulk_data_export_delete'),
            Type.Literal('bulk_data_export_run'),
            Type.Literal('bulk_data_export_settings_change'),
            Type.Literal('bulk_delete'),
            Type.Literal('bulk_export'),
            Type.Literal('call_settings_change'),
            Type.Literal('campaign_deletion'),
            Type.Literal('campaign_state_change'),
            Type.Literal('content_sync_pair_creation'),
            Type.Literal('content_sync_pair_deletion'),
            Type.Literal('content_sync_pair_run'),
            Type.Literal('content_sync_pair_update'),
            Type.Literal('conversation_attribute_archive'),
            Type.Literal('conversation_deletion'),
            Type.Literal('conversation_deletion_schedule_creation'),
            Type.Literal('conversation_deletion_schedule_state_change'),
            Type.Literal('conversation_deletion_schedule_update'),
            Type.Literal('conversation_hard_deletion_enqueued'),
            Type.Literal('conversation_part_deletion'),
            Type.Literal('conversation_part_edited'),
            Type.Literal('conversation_part_redaction'),
            Type.Literal('conversation_pdf_export'),
            Type.Literal('conversation_redaction_enqueued'),
            Type.Literal('conversation_sla_change'),
            Type.Literal('conversation_topic_change'),
            Type.Literal('conversation_topic_creation'),
            Type.Literal('conversation_topic_deletion'),
            Type.Literal('csv_import_completion'),
            Type.Literal('csv_import_creation'),
            Type.Literal('taxonomy_upload_creation'),
            Type.Literal('automation_roadmap_form_submission_creation'),
            Type.Literal('data_connector_log_retention_setting_creation'),
            Type.Literal('data_connector_log_retention_setting_update'),
            Type.Literal('email_settings_change'),
            Type.Literal('strip_inbound_email_links_change'),
            Type.Literal('help_center_settings_change'),
            Type.Literal('inbound_conversations_change'),
            Type.Literal('inbox_access_change'),
            Type.Literal('inbox_bulk_action'),
            Type.Literal('internal_agent_proposal_applied'),
            Type.Literal('message_deletion'),
            Type.Literal('ruleset_activation'),
            Type.Literal('ruleset_deletion'),
            Type.Literal('ruleset_creation'),
            Type.Literal('workflow_creation'),
            Type.Literal('workflow_deletion'),
            Type.Literal('workflow_update'),
            Type.Literal('workflow_status_change'),
            Type.Literal('workflow_participant_action_configured'),
            Type.Literal('oauth_token_revocation'),
            Type.Literal('article_creation'),
            Type.Literal('article_deletion'),
            Type.Literal('article_content_creation'),
            Type.Literal('article_content_update'),
            Type.Literal('article_content_deletion'),
            Type.Literal('article_content_published'),
            Type.Literal('article_content_unpublished'),
            Type.Literal('article_content_audience_updated'),
            Type.Literal('message_state_change'),
            Type.Literal('messenger_look_and_feel_change'),
            Type.Literal('office_hours_change'),
            Type.Literal('office_hours_exception_change'),
            Type.Literal('role_change'),
            Type.Literal('role_creation'),
            Type.Literal('role_deletion'),
            Type.Literal('seat_change'),
            Type.Literal('seat_revoke'),
            Type.Literal('pre_migration_seat_expiration_date_change'),
            Type.Literal('post_migration_seat_deletion'),
            Type.Literal('post_migration_seat_update'),
            Type.Literal('post_migration_seat_creation'),
            Type.Literal('security_settings_change'),
            Type.Literal('temporary_expectation_auto_expired'),
            Type.Literal('temporary_expectation_change'),
            Type.Literal('temporary_expectation_messages_change'),
            Type.Literal('welcome_message_change'),
            Type.Literal('start_conversation_button_text_change'),
            Type.Literal('upfront_email_collection_change'),
            Type.Literal('admin_assignment_limit_change'),
            Type.Literal('admin_channel_limit_change'),
            Type.Literal('admin_conversation_assignment_limit_change'),
            Type.Literal('admin_ticket_assignment_limit_change'),
            Type.Literal('admin_unassign_unsnoozed_at_capacity_change'),
            Type.Literal('team_assignment_limit_change'),
            Type.Literal('teammate_skills_synced'),
            Type.Literal('skill_category_created'),
            Type.Literal('skill_category_updated'),
            Type.Literal('snooze_presets_change'),
            Type.Literal('team_skill_categories_updated'),
            Type.Literal('admin_two_factor_auth_change'),
            Type.Literal('admin_two_factor_login_failure'),
            Type.Literal('email_signature_change'),
            Type.Literal('recovery_code_sent'),
            Type.Literal('billing_addressees_change'),
            Type.Literal('billing_addressees_bounced_and_removed'),
            Type.Literal('billing_details_change'),
            Type.Literal('broadcast_deletion'),
            Type.Literal('fin_opt_in'),
            Type.Literal('fin_free_usage_window_create'),
            Type.Literal('fin_free_usage_window_extension'),
            Type.Literal('fin_ingestion_consent'),
            Type.Literal('ip_allowlist_setting_change'),
            Type.Literal('rest_api_ip_allowlist_setting_change'),
            Type.Literal('messenger_platform_availability_change'),
            Type.Literal('messenger_platform_inactivity_disable_event'),
            Type.Literal('custom_report_update'),
            Type.Literal('custom_report_delete'),
            Type.Literal('custom_report_create'),
            Type.Literal('reporting_folder_create'),
            Type.Literal('reporting_folder_delete'),
            Type.Literal('teammate_office_hours_schedule_assign'),
            Type.Literal('teammate_office_hours_schedule_unassign'),
            Type.Literal('report_snapshot_create'),
            Type.Literal('report_scheduled_share_create'),
            Type.Literal('report_scheduled_share_update'),
            Type.Literal('report_scheduled_share_delete'),
            Type.Literal('reporting_folder_name_change'),
            Type.Literal('reporting_folder_position_change'),
            Type.Literal('reporting_folder_reports_change'),
            Type.Literal('reporting_folder_pin_change'),
            Type.Literal('reporting_csv_export'),
            Type.Literal('pii_data_revealed'),
            Type.Literal('privacy_policy_notice_change'),
            Type.Literal('privacy_policy_notice_contents_change'),
            Type.Literal('report_access_create'),
            Type.Literal('report_access_delete'),
            Type.Literal('report_access_update'),
            Type.Literal('fin_persisted_data_context_attribute_change'),
            Type.Literal('fin_sdr_connector_generated'),
            Type.Literal('fin_sdr_connector_activated'),
            Type.Literal('fin_sdr_marketo_connected'),
            Type.Literal('fin_sdr_marketo_partition_selected'),
            Type.Literal('fin_sdr_marketo_disconnected'),
            Type.Literal('fin_sdr_playbook_updated'),
            Type.Literal('generic_ecommerce_connector_creation'),
            Type.Literal('ai_agent_customization_settings_change'),
            Type.Literal('ai_agent_identity_settings_change'),
            Type.Literal('ai_agent_multilingual_settings_change'),
            Type.Literal('ai_agent_safety_guard_settings_change'),
            Type.Literal('messenger_language_change'),
            Type.Literal('ai_agent_guidance_change'),
            Type.Literal('ai_category_change'),
            Type.Literal('escalation_rule_change'),
            Type.Literal('hitl_rule_change'),
            Type.Literal('safety_response_category_config_change'),
            Type.Literal('hitl_inbox_action'),
            Type.Literal('brand_creation'),
            Type.Literal('brand_update'),
            Type.Literal('brand_deletion'),
            Type.Literal('brand_settings_change'),
            Type.Literal('action_created'),
            Type.Literal('action_risk_accepted_change'),
            Type.Literal('data_connector_security_warning_acknowledged'),
            Type.Literal('action_published'),
            Type.Literal('action_status_change'),
            Type.Literal('action_update'),
            Type.Literal('allowed_attachment_filetypes_setting_change'),
            Type.Literal('ai_agent_fin_playground_change'),
            Type.Literal('ai_agent_preview_token_generated'),
            Type.Literal('selection_set_creation'),
            Type.Literal('selection_set_archive'),
            Type.Literal('series_creation'),
            Type.Literal('series_deletion'),
            Type.Literal('series_settings_update'),
            Type.Literal('series_status_change'),
            Type.Literal('series_update'),
            Type.Literal('messenger_launch_to_conversation_change'),
            Type.Literal('messenger_launcher_display_condition_change'),
            Type.Literal('alias_mode_change'),
            Type.Literal('alias_name_change'),
            Type.Literal('hippa_compliance_settings_change'),
            Type.Literal('ai_inbox_translation_setting_change'),
            Type.Literal('slack_integration_auto_promoted'),
            Type.Literal('slack_oauth_fresh_install'),
            Type.Literal('slack_oauth_reinstall'),
            Type.Literal('slack_oauth_reauthentication'),
            Type.Literal('slack_integration_uninstalled'),
            Type.Literal('telegram_identity_reset'),
            Type.Literal('telegram_integration_installed'),
            Type.Literal('telegram_integration_uninstalled'),
            Type.Literal('slack_user_association_setting_change'),
            Type.Literal('ms_teams_user_association_setting_change'),
            Type.Literal('slack_integration_type_change'),
            Type.Literal('slack_multi_conversational_changed'),
            Type.Literal('whatsapp_direct_send_changed'),
            Type.Literal('slack_user_token_creation'),
            Type.Literal('standalone_channel_change'),
            Type.Literal('standalone_connection_config_change'),
            Type.Literal('standalone_schedule_sync_deletion'),
            Type.Literal('skill_category_deleted'),
            Type.Literal('skill_based_routing_toggled'),
            Type.Literal('consent_banner_settings_change'),
            Type.Literal('content_redaction_rule_creation'),
            Type.Literal('content_redaction_rule_deletion'),
            Type.Literal('content_redaction_rule_update'),
            Type.Literal('content_suggestions_change'),
            Type.Literal('suggestions_limiters_reset'),
            Type.Literal('custom_authentication_token_creation'),
            Type.Literal('custom_authentication_token_update'),
            Type.Literal('custom_authentication_token_deletion'),
            Type.Literal('device_token_deletion'),
            Type.Literal('predictive_answers_settings_change'),
            Type.Literal('custom_emoji_deletion'),
            Type.Literal('customer_facing_name_change'),
            Type.Literal('attach_uploads_inline_setting_change'),
            Type.Literal('user_camera_attachments_setting_change'),
            Type.Literal('user_media_attachments_setting_change'),
            Type.Literal('user_file_attachments_setting_change'),
            Type.Literal('file_upload_audience_predicates_setting_change'),
            Type.Literal('user_gifs_setting_change'),
            Type.Literal('user_emojis_setting_change'),
            Type.Literal('user_voice_notes_setting_change'),
            Type.Literal('user_conversation_attachments_setting_change'),
            Type.Literal('teammate_gifs_setting_change'),
            Type.Literal('scim_group_creation'),
            Type.Literal('scim_group_update'),
            Type.Literal('scim_groups_bulk_update'),
            Type.Literal('scim_group_deletion'),
            Type.Literal('scim_group_membership_change'),
            Type.Literal('scim_admin_role_change'),
            Type.Literal('scim_admin_bulk_role_assignment'),
            Type.Literal('scim_admin_profile_update'),
            Type.Literal('scim_admin_password_update'),
            Type.Literal('scim_system_enabled'),
            Type.Literal('scim_system_disabled'),
            Type.Literal('scim_settings_change'),
            Type.Literal('macro_content_export_run'),
            Type.Literal('personal_macro_admin_read'),
            Type.Literal('personal_macro_admin_convert'),
            Type.Literal('personal_macro_admin_destroy'),
            Type.Literal('macro_creation'),
            Type.Literal('macro_deletion'),
            Type.Literal('macro_update'),
            Type.Literal('macro_usage_export'),
            Type.Literal('mcp_server_created'),
            Type.Literal('mcp_server_updated'),
            Type.Literal('mcp_server_deleted'),
            Type.Literal('mcp_server_enabled'),
            Type.Literal('mcp_server_disabled'),
            Type.Literal('mcp_server_oauth_connected'),
            Type.Literal('mcp_server_oauth_disconnected'),
            Type.Literal('mcp_server_reconnected'),
            Type.Literal('mcp_action_added'),
            Type.Literal('mcp_actions_batch_added'),
            Type.Literal('mcp_action_updated'),
            Type.Literal('mcp_action_removed'),
            Type.Literal('fin_agent_api_settings_change'),
            Type.Literal('fin_procedures_hitl_settings_change'),
            Type.Literal('fin_procedures_hitl_access_token_rotated'),
            Type.Literal('fin_procedure_teammate_input_submitted'),
            Type.Literal('fin_skill_teammate_input_submitted'),
            Type.Literal('fin_agent_api_secret_revealed'),
            Type.Literal('fin_agent_api_secret_copied'),
            Type.Literal('a2a_agent_registered'),
            Type.Literal('a2a_agent_oauth_connected'),
            Type.Literal('automatic_away_mode_setting_change'),
            Type.Literal('admin_occupancy_setting_change'),
            Type.Literal('unassign_unsnoozed_at_capacity_setting_change'),
            Type.Literal('unassign_unsnoozed_when_away_setting_change'),
            Type.Literal('unassign_triggers_setting_change'),
            Type.Literal('malicious_domains_setting_change'),
            Type.Literal('trusted_domains_setting_change'),
            Type.Literal('messenger_allowed_domains_change'),
            Type.Literal('qa_monitor_creation'),
            Type.Literal('qa_monitor_update'),
            Type.Literal('qa_monitor_archive'),
            Type.Literal('qa_monitor_restore'),
            Type.Literal('qa_scorecard_creation'),
            Type.Literal('qa_scorecard_update'),
            Type.Literal('qa_scorecard_archive'),
            Type.Literal('qa_review_plan_creation'),
            Type.Literal('qa_review_plan_archive'),
            Type.Literal('lead_to_user_merge'),
            Type.Literal('user_to_user_merge'),
            Type.Literal('sales_messenger_configuration_change'),
            Type.Literal('shopify_refund_order'),
            Type.Literal('shopify_replacement_order'),
            Type.Literal('shopify_gift_card_compensation'),
            Type.Literal('shopify_add_replacement_item'),
            Type.Literal('shopify_disable_discount_code'),
            Type.Literal('shopify_disable_gift_card'),
            Type.Literal('shopify_create_discount_code'),
            Type.Literal('shopify_update_shipping_address'),
            Type.Literal('channel_identity_rule_change'),
            Type.Literal('topic_curation_set_live'),
            Type.Literal('hide_csat_from_agents_setting_change'),
            Type.Literal('phone_purchase_diagnostic'),
            Type.Literal('phone_number_purchase'),
            Type.Literal('sip_domain_provisioned'),
            Type.Literal('sip_domain_deleted'),
            Type.Literal('sip_integration_stage_confirmed'),
            Type.Literal('sip_header_mappings_updated'),
            Type.Literal('phone_queue_call_pinned'),
            Type.Literal('phone_queue_call_unpinned'),
            Type.Literal('phone_queue_call_pin_cleared'),
            Type.Literal('outbound_phone_campaign_creation'),
            Type.Literal('outbound_phone_campaign_change'),
            Type.Literal('outbound_phone_campaign_deletion'),
            Type.Literal('outbound_phone_campaign_state_change'),
            Type.Literal('outbound_phone_campaign_csv_upload'),
            Type.Literal('outbound_phone_campaign_import'),
            Type.Literal('outbound_phone_campaign_session_start'),
            Type.Literal('channel_wrap_up_settings_change'),
            Type.Literal('ticket_state_customer_notifications_change'),
            Type.Literal('schedule_template_update'),
            Type.Literal('schedule_template_creation'),
            Type.Literal('schedule_template_deletion'),
            Type.Literal('schedule_template_apply'),
            Type.Literal('wfm_google_calendar_connected'),
            Type.Literal('wfm_google_calendar_disconnected'),
            Type.Literal('wfm_google_calendar_sync_setting_change'),
            Type.Literal('github_sync_disconnected'),
            Type.Literal('github_sync_cleanup_deleted_folder'),
            Type.Literal('github_sync_installed'),
            Type.Literal('github_sync_connector_cloned'),
            Type.Literal('github_sync_pulled'),
            Type.Literal('fallback_admin_alias_change'),
            Type.Literal('spam_email_deletion'),
            Type.Literal('snowflake_share_activated'),
            Type.Literal('snowflake_share_torn_down'),
            Type.Literal('calendar_mapping_rule_creation'),
            Type.Literal('calendar_mapping_rule_deletion'),
            Type.Literal('calendar_mapping_rule_update'),
            Type.Literal('activity_type_creation'),
            Type.Literal('masked_admin_avatar_change'),
          ],
          { examples: ['app_name_change'] },
        ),
      ),
      activity_description: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "A sentence or two describing the activity. `null` when the admin who performed the activity isn't available.",
            examples: ['Admin updated the app\'s name to "My App".'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'activity_log', description: 'Activities performed by Admins.' },
  ),
  Type.Null(),
])

export type ActivityLog = Static<typeof ActivityLogSchema>

export const ActivityLogEventTypeListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "String representing the object's type. Always has the value `activity_log_event_type.list`.",
        examples: ['activity_log_event_type.list'],
      }),
    ),
    event_types: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of activity log event type strings.',
        examples: [['admin_login_success', 'admin_logout', 'app_name_change']],
      }),
    ),
  },
  { ref: 'activity_log_event_type_list', description: 'A list of all activity log event types.' },
)

export type ActivityLogEventTypeList = Static<typeof ActivityLogEventTypeListSchema>

export const PagesLinkSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
    page: Type.Optional(Type.Integer({ examples: [1] })),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'A link to the next page of results. Omitted or `null` on the last page, depending on the list. Some lists never include `next` or `prev`, so compare `page` with `total_pages` to tell whether more pages remain.',
        }),
        Type.Null(),
      ]),
    ),
    prev: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'A link to the previous page of results. Omitted on the first page.',
        }),
        Type.Null(),
      ]),
    ),
    per_page: Type.Optional(Type.Integer({ examples: [50] })),
    total_pages: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'pages_link',
    description:
      'The majority of list resources in the API are paginated to allow clients to traverse data over multiple requests.\n\nTheir responses are likely to contain a pages object that hosts pagination links which a client can use to paginate through the data without having to construct a query. The link relations for the pages field are as follows.\n',
  },
)

export type PagesLink = Static<typeof PagesLinkSchema>

export const ActivityLogListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "String representing the object's type. Always has the value `activity_log.list`.",
        examples: ['activity_log.list'],
      }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    activity_logs: Type.Optional(
      Type.Array(ActivityLogSchema, { description: 'An array of activity logs' }),
    ),
  },
  { ref: 'activity_log_list', description: 'A paginated list of activity logs.' },
)

export type ActivityLogList = Static<typeof ActivityLogListSchema>

export const AddressableListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The addressable object type',
        examples: ['note'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The id of the addressable object', examples: ['123'] }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Url to get more company resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'],
      }),
    ),
  },
  {
    ref: 'addressable_list',
    description: 'A list used to access other resources from a parent model.',
  },
)

export type AddressableList = Static<typeof AddressableListSchema>

export const TeamPriorityLevelSchema = Type.Union([
  Type.Object(
    {
      primary_team_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description: 'The primary team ids for the team',
            examples: [[814865]],
          }),
          Type.Null(),
        ]),
      ),
      secondary_team_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description: 'The secondary team ids for the team',
            examples: [[493881]],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'team_priority_level', description: 'Admin priority levels for teams' },
  ),
  Type.Null(),
])

export type TeamPriorityLevel = Static<typeof TeamPriorityLevelSchema>

export const AdminSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description: "String representing the object's type. Always has the value `admin`.",
          examples: ['admin'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The id representing the admin.', examples: ['1295'] }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the admin.', examples: ['Joe Example'] }),
      ),
      email: Type.Optional(
        Type.String({ description: 'The email of the admin.', examples: ['jdoe@example.com'] }),
      ),
      job_title: Type.Optional(
        Type.String({ description: 'The job title of the admin.', examples: ['Associate'] }),
      ),
      away_mode_enabled: Type.Optional(
        Type.Boolean({
          description: 'Identifies if this admin is currently set in away mode.',
          examples: [false],
        }),
      ),
      away_mode_reassign: Type.Optional(
        Type.Boolean({
          description:
            'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
          examples: [false],
        }),
      ),
      away_status_reason_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The unique identifier of the away status reason. Not returned by List all admins.',
            examples: [12345],
          }),
          Type.Null(),
        ]),
      ),
      has_inbox_seat: Type.Optional(
        Type.Boolean({
          description:
            'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
          examples: [true],
        }),
      ),
      team_ids: Type.Optional(
        Type.Array(Type.Integer(), {
          description:
            'The ids of the teams the admin belongs to. When the workspace has a default team, its id is the last item.',
          examples: [[814865]],
        }),
      ),
      avatar: Type.Optional(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.String({
                  description: 'Value is `avatar`. Returned by List all admins only.',
                  examples: ['avatar'],
                }),
              ),
              image_url: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'uri',
                    description: 'The URL of the avatar image.',
                    examples: ['https://picsum.photos/200/300'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                "The teammate's avatar image. On List all admins it is only included when `display_avatar` is `true`. Elsewhere it is left out when the teammate has neither an uploaded avatar nor a gravatar.",
            },
          ),
          Type.Null(),
        ]),
      ),
      team_priority_level: Type.Optional(TeamPriorityLevelSchema),
      role: Type.Optional(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.String({
                  description:
                    "String representing the object's type. Always has the value `role`.",
                  examples: ['role'],
                }),
              ),
              id: Type.Optional(
                Type.String({ description: 'The id of the role.', examples: ['1'] }),
              ),
              name: Type.Optional(
                Type.String({ description: 'The name of the role.', examples: ['Support Agent'] }),
              ),
            },
            {
              description:
                'The role assigned to this admin. Only present if the admin has a role assigned.',
            },
          ),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'admin', description: 'Admins are teammate accounts that have access to a workspace.' },
  ),
  Type.Null(),
])

export type Admin = Static<typeof AdminSchema>

export const AdminListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `admin.list`.",
        examples: ['admin.list'],
      }),
    ),
    admins: Type.Optional(
      Type.Array(AdminSchema, {
        description: 'A list of admins associated with a given workspace.',
      }),
    ),
  },
  { ref: 'admin_list', description: 'A list of admins associated with a given workspace.' },
)

export type AdminList = Static<typeof AdminListSchema>

export const AdminPriorityLevelSchema = Type.Union([
  Type.Object(
    {
      primary_admin_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description: 'The primary admin ids for the team',
            examples: [[493881]],
          }),
          Type.Null(),
        ]),
      ),
      secondary_admin_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description: 'The secondary admin ids for the team',
            examples: [[814865]],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'admin_priority_level', description: 'Admin priority levels for the team' },
  ),
  Type.Null(),
])

export type AdminPriorityLevel = Static<typeof AdminPriorityLevelSchema>

export const QuickReplyOptionSchema = Type.Object(
  {
    text: Type.String({ description: 'The text to display in this quick reply option.' }),
    uuid: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for this quick reply option. This value will be available within the metadata of the comment conversation part that is created when a user clicks on this reply option.',
    }),
  },
  { ref: 'quick_reply_option' },
)

export type QuickReplyOption = Static<typeof QuickReplyOptionSchema>

export const ConversationAttachmentFilesSchema = Type.Object(
  {
    content_type: Type.Optional(
      Type.String({ description: 'The content type of the file', examples: ['application/json'] }),
    ),
    data: Type.Optional(
      Type.String({
        description: 'The base64 encoded file data.',
        examples: ['ewogICJ0ZXN0IjogMQp9'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the file.', examples: ['test.json'] }),
    ),
  },
  {
    ref: 'conversation_attachment_files',
    description: 'Properties of the attachment files in a conversation part',
  },
)

export type ConversationAttachmentFiles = Static<typeof ConversationAttachmentFilesSchema>

export const AdminReplyConversationRequestSchema = Type.Object(
  {
    message_type: Type.Union(
      [Type.Literal('comment'), Type.Literal('note'), Type.Literal('quick_reply')],
      { examples: ['comment'] },
    ),
    type: Type.Literal('admin', { examples: ['admin'] }),
    body: Type.Optional(
      Type.String({
        description:
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
        examples: ['Hello there!'],
      }),
    ),
    admin_id: Type.String({
      description: 'The id of the admin who is authoring the comment.',
      examples: ['3156780'],
    }),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'The time the reply was created. If not provided, the current time will be used.',
        examples: [1590000000],
      }),
    ),
    reply_options: Type.Optional(
      Type.Array(QuickReplyOptionSchema, {
        description:
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
      }),
    ),
    attachment_urls: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    attachment_files: Type.Optional(
      Type.Array(ConversationAttachmentFilesSchema, {
        maxItems: 10,
        description:
          'A list of files that will be added as attachments. You can include up to 10 files',
      }),
    ),
    skip_notifications: Type.Optional(
      Type.Boolean({
        description: 'Option to disable notifications when replying to a conversation.',
        examples: [true],
      }),
    ),
    assignee_id: Type.Optional(
      Type.String({
        description: 'The `id` of the admin or team to assign the conversation to with this reply.',
        examples: ['4324241'],
      }),
    ),
    skip_reopen: Type.Optional(
      Type.Boolean({
        description:
          "When true, a reply that assigns the conversation (a `comment` with `assignee_id`) doesn't reopen or unsnooze it. A plain `comment` still reopens a closed conversation. Available from API version 2.17.",
        examples: [true],
        default: false,
      }),
    ),
  },
  {
    ref: 'admin_reply_conversation_request',
    description: 'Payload of the request to reply on behalf of an admin',
  },
)

export type AdminReplyConversationRequest = Static<typeof AdminReplyConversationRequestSchema>

export const BotReplyConversationRequestSchema = Type.Object(
  {
    message_type: Type.Union(
      [Type.Literal('comment'), Type.Literal('note'), Type.Literal('quick_reply')],
      { examples: ['comment'] },
    ),
    type: Type.Literal('bot', { examples: ['bot'] }),
    bot_id: Type.String({
      description:
        "The id of the bot that is authoring the reply. A bot that doesn't exist returns a `404` error.",
      examples: ['3156780'],
    }),
    body: Type.Optional(
      Type.String({
        description:
          'The text body of the reply. Must be present for comment and note message types.',
        examples: ['Hello there!'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'The time the reply was created. If not provided, the current time will be used.',
        examples: [1590000000],
      }),
    ),
    reply_options: Type.Optional(
      Type.Array(QuickReplyOptionSchema, {
        description:
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
      }),
    ),
    attachment_urls: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    skip_notifications: Type.Optional(
      Type.Boolean({
        description:
          'Option to disable notifications when replying to a conversation. Available from API version 2.15.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'bot_reply_conversation_request',
    description: 'Payload of the request to reply on behalf of a bot',
  },
)

export type BotReplyConversationRequest = Static<typeof BotReplyConversationRequestSchema>

export const AdminReplyTicketRequestSchema = Type.Object(
  {
    message_type: Type.Union(
      [Type.Literal('comment'), Type.Literal('note'), Type.Literal('quick_reply')],
      {
        description:
          'The type of reply. Tracker tickets and back-office tickets that are not shared with the customer do not support `comment`; use `note` instead.',
        examples: ['comment'],
      },
    ),
    type: Type.Literal('admin', { examples: ['admin'] }),
    body: Type.Optional(
      Type.String({
        description:
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
        examples: ['Hello there!'],
      }),
    ),
    admin_id: Type.String({
      description: 'The id of the admin who is authoring the comment.',
      examples: ['3156780'],
    }),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'The time the reply was created. If not provided, the current time will be used.',
        examples: [1590000000],
      }),
    ),
    reply_options: Type.Optional(
      Type.Array(
        Type.Object({
          text: Type.String({ description: 'The text to display in this quick reply option.' }),
          uuid: Type.String({
            format: 'uuid',
            description:
              'A unique identifier for this quick reply option. This value will be available within the metadata of the comment ticket part that is created when a user clicks on this reply option.',
          }),
        }),
        {
          description:
            'The quick reply options to display. Must be present for quick_reply message types.',
        },
      ),
    ),
    attachment_urls: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    attachment_files: Type.Optional(
      Type.Array(ConversationAttachmentFilesSchema, {
        maxItems: 10,
        description:
          'A list of files that will be added as attachments. You can include up to 10 files. If both attachment_files and attachment_urls are provided, attachment_files takes precedence.',
      }),
    ),
    cross_post: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the note will be cross-posted to all linked conversations. Only applicable to note message types on back-office tickets.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'admin_reply_ticket_request',
    description: 'Payload of the request to reply on behalf of an admin',
  },
)

export type AdminReplyTicketRequest = Static<typeof AdminReplyTicketRequestSchema>

export const AppSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(Type.String({ description: '', examples: ['app'], default: 'app' })),
      id_code: Type.Optional(
        Type.String({ description: 'The id of the app.', examples: ['xyz789'] }),
      ),
      name: Type.Optional(Type.String({ description: 'The name of the app.', examples: ['ACME'] })),
      region: Type.Optional(
        Type.String({
          description: 'The Intercom region the app is located in.',
          examples: ['US'],
        }),
      ),
      timezone: Type.Optional(
        Type.String({
          description: 'The timezone of the region where the app is located.',
          examples: ['America/Los_Angeles'],
        }),
      ),
      created_at: Type.Optional(
        Type.Integer({ description: 'When the app was created.', examples: [1671465577] }),
      ),
      identity_verification: Type.Optional(
        Type.Boolean({
          description: 'Whether or not the app uses identity verification.',
          examples: [false],
        }),
      ),
      secure: Type.Optional(
        Type.Boolean({
          description:
            'Whether or not the app uses identity verification. Same value as `identity_verification`.',
          examples: [false],
        }),
      ),
    },
    { ref: 'app', description: 'App is a workspace on Intercom' },
  ),
  Type.Null(),
])

export type App = Static<typeof AppSchema>

export const AdminWithAppSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description: "String representing the object's type. Always has the value `admin`.",
          examples: ['admin'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The id representing the admin.', examples: ['1295'] }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the admin.', examples: ['Joe Example'] }),
      ),
      email: Type.Optional(
        Type.String({ description: 'The email of the admin.', examples: ['jdoe@example.com'] }),
      ),
      job_title: Type.Optional(
        Type.String({ description: 'The job title of the admin.', examples: ['Associate'] }),
      ),
      away_mode_enabled: Type.Optional(
        Type.Boolean({
          description: 'Identifies if this admin is currently set in away mode.',
          examples: [false],
        }),
      ),
      away_mode_reassign: Type.Optional(
        Type.Boolean({
          description:
            'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
          examples: [false],
        }),
      ),
      has_inbox_seat: Type.Optional(
        Type.Boolean({
          description:
            'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
          examples: [true],
        }),
      ),
      team_ids: Type.Optional(
        Type.Array(Type.Integer(), {
          description: 'This is a list of ids of the teams that this admin is part of.',
          examples: [[814865]],
        }),
      ),
      avatar: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(
              Type.String({
                description:
                  'This is a string that identifies the type of the object. It will always have the value `avatar`.',
                examples: ['avatar'],
                default: 'avatar',
              }),
            ),
            image_url: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'uri',
                  description: 'This object represents the avatar associated with the admin.',
                  examples: ['https://example.com/avatar.png'],
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'This object represents the avatar associated with the admin.' },
        ),
      ),
      email_verified: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: "Identifies if this admin's email is verified.",
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
      role: Type.Optional(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.String({
                  description:
                    "String representing the object's type. Always has the value `role`.",
                  examples: ['role'],
                }),
              ),
              id: Type.Optional(
                Type.String({ description: 'The id of the role.', examples: ['1'] }),
              ),
              name: Type.Optional(
                Type.String({ description: 'The name of the role.', examples: ['Support Agent'] }),
              ),
            },
            {
              description:
                'The role assigned to this admin. Only present if the admin has a role assigned.',
            },
          ),
          Type.Null(),
        ]),
      ),
      app: Type.Optional(Type.Union([AppSchema, Type.Null()])),
    },
    {
      ref: 'admin_with_app',
      description: 'Admins are the teammate accounts that have access to a workspace',
    },
  ),
  Type.Null(),
])

export type AdminWithApp = Static<typeof AdminWithAppSchema>

export const ContentSourceSchema = Type.Object(
  {
    content_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('file'),
          Type.Literal('article'),
          Type.Literal('external_content'),
          Type.Literal('content_snippet'),
          Type.Literal('workflow_connector_action'),
          Type.Literal('internal_article'),
        ],
        { description: 'The type of the content source.', examples: ['content_snippet'] },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The internal URL linking to the content source for teammates.',
        examples: ['/fin-ai-agent/content?content=content_snippet&id=3234924'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the content source.',
        examples: ['My internal content snippet'],
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'The ISO 639 language code of the content source.',
        examples: ['en'],
      }),
    ),
  },
  {
    ref: 'content_source',
    description: 'The content source used by AI Agent in the conversation.',
  },
)

export type ContentSource = Static<typeof ContentSourceSchema>

export const ContentSourcesListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('content_source.list', { examples: ['content_source.list'] })),
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of content sources used by AI Agent in the conversation.',
        examples: [1],
      }),
    ),
    content_sources: Type.Optional(
      Type.Array(ContentSourceSchema, {
        description: 'The content sources used by AI Agent in the conversation.',
      }),
    ),
  },
  { ref: 'content_sources_list' },
)

export type ContentSourcesList = Static<typeof ContentSourcesListSchema>

export const AiAgentSchema = Type.Object(
  {
    source_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('essentials_plan_setup'),
            Type.Literal('profile'),
            Type.Literal('workflow'),
            Type.Literal('workflow_preview'),
            Type.Literal('fin_preview'),
          ],
          {
            description:
              'The type of the source that triggered AI Agent involvement in the conversation.',
            examples: ['workflow'],
          },
        ),
        Type.Null(),
      ]),
    ),
    source_title: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The title of the source that triggered AI Agent involvement in the conversation. If this is `essentials_plan_setup` then it will return `null`.',
          examples: ['My AI Workflow'],
        }),
        Type.Null(),
      ]),
    ),
    last_answer_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('ai_answer'), Type.Literal('custom_answer')], {
          description:
            'The type of the last answer delivered by AI Agent. If no answer was delivered then this will return `null`',
          examples: ['ai_answer'],
        }),
        Type.Null(),
      ]),
    ),
    resolution_state: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('assumed_resolution'),
            Type.Literal('confirmed_resolution'),
            Type.Literal('escalated'),
            Type.Literal('negative_feedback'),
            Type.Literal('procedure_handoff'),
          ],
          {
            description:
              'The resolution state of AI Agent. If no AI or custom answer has been delivered then this will return `null`.',
            examples: ['assumed_resolution'],
          },
        ),
        Type.Null(),
      ]),
    ),
    rating: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The customer satisfaction rating given to AI Agent, from 1-5.',
          examples: [4],
        }),
        Type.Null(),
      ]),
    ),
    rating_remark: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The customer satisfaction rating remark given to AI Agent.',
          examples: ['Very helpful!'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The time when the AI agent rating was created.',
          examples: [1663597260],
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The time when the AI agent rating was last updated.',
          examples: [1663597260],
        }),
        Type.Null(),
      ]),
    ),
    content_sources: Type.Optional(ContentSourcesListSchema),
  },
  { ref: 'ai_agent', description: 'Data related to AI Agent involvement in the conversation.' },
)

export type AiAgent = Static<typeof AiAgentSchema>

export const SalesAgentSchema = Type.Object(
  {
    outcome: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('qualified'),
            Type.Literal('disqualified'),
            Type.Literal('product_discovery'),
            Type.Literal('escalated_to_support'),
            Type.Literal('spam'),
          ],
          {
            description:
              'The fixed outcome of the sales agent interaction, used for billing and tracking.',
            examples: ['qualified'],
          },
        ),
        Type.Null(),
      ]),
    ),
    routing_outcome: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The identifier of the user-defined routing outcome selected by the sales agent.',
          examples: ['enterprise_sales'],
        }),
        Type.Null(),
      ]),
    ),
    collected_data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'A flat key-value map of memory fields collected by the sales agent during the conversation.',
          examples: [{ email: 'user@example.com', 'company.name': 'Acme Inc' }],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'sales_agent',
    description: 'Data related to Sales Agent involvement in the conversation.',
  },
)

export type SalesAgent = Static<typeof SalesAgentSchema>

export const AiCallResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The unique identifier for the external reference',
        examples: [12345],
      }),
    ),
    app_id: Type.Optional(
      Type.Integer({ description: 'The workspace identifier', examples: [12345] }),
    ),
    user_phone_number: Type.Optional(
      Type.String({
        description: 'Phone number in E.164 format for the call',
        examples: ['+1234567890'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the call. Can be "registered", "in-progress", or a resolution state',
        examples: ['registered'],
      }),
    ),
    intercom_call_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The Intercom call identifier, if the call has been matched',
          examples: ['1234'],
        }),
        Type.Null(),
      ]),
    ),
    external_call_id: Type.Optional(
      Type.String({
        description: 'The external call identifier from the call provider',
        examples: ['call-123-abc'],
      }),
    ),
    vendor_internal_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Vendor-supplied identifier provided at registration time, for linking the Fin Voice session to records in the vendor's own systems. Null when the vendor did not supply one.",
          examples: ['vendor-internal-abc-123'],
        }),
        Type.Null(),
      ]),
    ),
    intercom_conversation_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The Intercom conversation identifier, if a conversation has been created',
          examples: ['5678'],
        }),
        Type.Null(),
      ]),
    ),
    call_transcript: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'Array of transcript entries for the call',
        examples: [[]],
      }),
    ),
    call_summary: Type.Optional(
      Type.String({
        description:
          'Summary of the call conversation, truncated to 256 characters. Empty string if no summary available.',
        examples: ['Customer called about billing issue...'],
      }),
    ),
    intent: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'Array of intent classifications for the call',
        examples: [[]],
      }),
    ),
    fin_call_duration: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'How long the most recent AI Agent (Fin) part of the call lasted, in seconds, returned as a string. Null until the call is matched and that part has ended, or when the call has no AI Agent part.',
          examples: ['45'],
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([Type.Object({}), Type.String({ examples: ['abc123'] })], {
        description:
          'The customer-defined data supplied when the call was registered, returned unchanged as an object or a string. Empty object when none was supplied.',
        examples: [{ masterContactID: 'abc123', DNIS: '+18005551212' }],
      }),
    ),
    language: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The language of the call's conversation, as a locale code. Null until the call is matched to a conversation or while no language has been set.",
          examples: ['fr'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ai_call_response',
    description: 'Response containing information about a Fin Voice call',
  },
)

export type AiCallResponse = Static<typeof AiCallResponseSchema>

export const PredicateSchema = Type.Cyclic(
  {
    PredicateSchema: Type.Object(
      {
        attribute: Type.Optional(
          Type.String({
            description: 'The attribute to filter on. Required on an attribute predicate.',
            examples: ['company.name'],
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'The type of the attribute, or `and`, `or` or `not` on a logical predicate.',
            examples: ['string'],
          }),
        ),
        comparison: Type.Optional(
          Type.String({
            description: 'The comparison operator. Required on an attribute predicate.',
            examples: ['contains'],
          }),
        ),
        value: Type.Optional(
          Type.Any({
            description:
              'The value to compare against. The accepted value depends on the attribute and the comparison, and can be a string, a number, a boolean, an array or `null`.',
            examples: ['Acme'],
          }),
        ),
        predicates: Type.Optional(
          Type.Array(Type.Ref('PredicateSchema'), {
            description:
              'The predicates grouped by a logical predicate. Only used when `type` is `and`, `or` or `not`.',
          }),
        ),
      },
      {
        description:
          'A condition used to filter contacts in an audience. An attribute predicate compares one attribute. A logical predicate has a `type` of `and`, `or` or `not` and groups other predicates instead.',
      },
    ),
  },
  'PredicateSchema',
  { ref: 'predicate' },
)

export type Predicate = Static<typeof PredicateSchema>

export const AudienceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('audience', {
        description: 'The type of object.',
        examples: ['audience'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier representing the audience.',
        examples: ['123'],
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the audience. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['VIP Customers'],
      }),
    ),
    predicates: Type.Optional(
      Type.Array(PredicateSchema, {
        description: 'The predicates that define which contacts belong to the audience.',
        examples: [
          [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
        ],
      }),
    ),
    role_predicates: Type.Optional(
      Type.Array(PredicateSchema, {
        description:
          'Role-based predicates that further filter audience membership by contact role.',
        examples: [
          [
            {
              attribute: 'role',
              type: 'role',
              comparison: 'in',
              value: ['user_role', 'contact_role', 'visitor_role'],
            },
          ],
        ],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the audience was created as a Unix timestamp.',
        examples: [1717200000],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the audience was last updated as a Unix timestamp.',
        examples: [1717200000],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'audience',
    description: 'An audience represents a group of contacts that can be targeted by Fin.',
  },
)

export type Audience = Static<typeof AudienceSchema>

export const AudienceListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object.', examples: ['list'] }),
    ),
    data: Type.Optional(Type.Array(AudienceSchema, { description: 'A list of audience objects.' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of audiences.', examples: [2] }),
    ),
    page: Type.Optional(Type.Integer({ description: 'The current page number.', examples: [1] })),
    per_page: Type.Optional(
      Type.Integer({ description: 'The number of results per page.', examples: [50] }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages.', examples: [1] }),
    ),
  },
  { ref: 'audience_list', description: 'A paginated list of audience objects.' },
)

export type AudienceList = Static<typeof AudienceListSchema>

export const ArticleStatisticsSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Literal('article_statistics', {
          description: 'The type of object - `article_statistics`.',
          examples: ['article_statistics'],
          default: 'article_statistics',
        }),
      ),
      views: Type.Optional(
        Type.Integer({
          description: 'The number of total views the article has received.',
          examples: [10],
        }),
      ),
      conversations: Type.Optional(
        Type.Integer({
          description: 'The number of conversations started from the article.',
          examples: [0],
        }),
      ),
      reactions: Type.Optional(
        Type.Integer({
          description: 'The number of total reactions the article has received.',
          examples: [10],
        }),
      ),
      happy_reaction_percentage: Type.Optional(
        Type.Number({
          description:
            'The percentage of happy reactions the article has received against other types of reaction.',
          examples: [40],
        }),
      ),
      neutral_reaction_percentage: Type.Optional(
        Type.Number({
          description:
            'The percentage of neutral reactions the article has received against other types of reaction.',
          examples: [40],
        }),
      ),
      sad_reaction_percentage: Type.Optional(
        Type.Number({
          description: 'The percentage of sad reactions the article has received against',
        }),
      ),
      fin_involvements: Type.Optional(
        Type.Integer({
          description:
            "The number of conversations in which Fin AI Agent used this article, summed across all of the article's locales.",
          examples: [10],
          readOnly: true,
        }),
      ),
      fin_resolutions: Type.Optional(
        Type.Integer({
          description:
            "The number of conversations Fin AI Agent resolved using this article, summed across all of the article's locales.",
          examples: [8],
          readOnly: true,
        }),
      ),
      fin_resolution_rate: Type.Optional(
        Type.Number({
          description:
            'The percentage of Fin AI Agent involvements that resulted in a resolution (fin_resolutions / fin_involvements * 100).',
          examples: [80],
          readOnly: true,
        }),
      ),
    },
    { ref: 'article_statistics', description: 'The statistics of an article.' },
  ),
  Type.Null(),
])

export type ArticleStatistics = Static<typeof ArticleStatisticsSchema>

export const ArticleContentSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([
          Type.Literal('article_content', {
            description: 'The type of object - `article_content` .',
            examples: ['article_content'],
          }),
          Type.Null(),
        ]),
      ),
      content_id: Type.Optional(
        Type.String({
          description: "The unique identifier for the article's content in this locale.",
          examples: ['6871120'],
          readOnly: true,
        }),
      ),
      title: Type.Optional(
        Type.String({
          description: 'The title of the article.',
          examples: ['How to create a new article'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the article.',
          examples: ['This article will show you how to create a new article.'],
        }),
      ),
      body: Type.Optional(
        Type.String({
          description: 'The body of the article in HTML.',
          examples: ['This is the body of the article.'],
        }),
      ),
      body_markdown: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The body of the article in markdown.',
            examples: ['# How to create a new article\n\nThis is the body of the article.\n'],
          }),
          Type.Null(),
        ]),
      ),
      author_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the author of the article.',
          examples: ['5017691'],
        }),
      ),
      state: Type.Optional(
        Type.Union([Type.Literal('published'), Type.Literal('draft')], {
          description: 'Whether the article is `published` or is a `draft` .',
          examples: ['draft'],
        }),
      ),
      created_at: Type.Optional(
        Type.Integer({
          description: 'The time when the article was created (seconds).',
          examples: [1663597223],
        }),
      ),
      updated_at: Type.Optional(
        Type.Integer({
          description: 'The time when the article was last updated (seconds).',
          examples: [1663597260],
        }),
      ),
      has_unpublished_changes: Type.Optional(
        Type.Boolean({
          description:
            "Whether this locale's published content has unpublished changes staged as a draft on top of its live content.",
          examples: [false],
        }),
      ),
      draft_updated_at: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              "The time, in seconds, when this locale's staged draft was last edited, or `null` when there is no staged draft.",
            examples: [1663597260],
          }),
          Type.Null(),
        ]),
      ),
      url: Type.Optional(Type.String({ description: 'The URL of the article.' })),
      audience_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description:
              'The list of audience IDs this article content is targeted to for Fin AI Agent. On multilingual help centers this field appears per-locale inside `translated_content`. On single-language help centers it appears at the article root level. Empty array means no audience targeting is set.',
            examples: [[1, 2]],
          }),
          Type.Null(),
        ]),
      ),
      ai_chatbot_availability: Type.Optional(
        Type.Boolean({
          description: 'Whether the article is available for AI Chatbot.',
          examples: [true],
        }),
      ),
      ai_copilot_availability: Type.Optional(
        Type.Boolean({
          description: 'Whether the article is available for AI Copilot.',
          examples: [true],
        }),
      ),
      ai_sales_agent_availability: Type.Optional(
        Type.Boolean({
          description: 'Whether the article is available for AI Sales Agent.',
          examples: [true],
        }),
      ),
      created_by_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The ID of the teammate who created this content version.',
            examples: [5017691],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      updated_by_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The ID of the teammate who last updated this content version.',
            examples: [5017691],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'article_content', description: 'The Content of an Article.' },
  ),
  Type.Null(),
])

export type ArticleContent = Static<typeof ArticleContentSchema>

export const ArticleTranslatedContentSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([
          Type.Literal('article_translated_content', {
            description: 'The type of object - article_translated_content.',
            examples: ['article_translated_content'],
          }),
          Type.Null(),
        ]),
      ),
      ar: Type.Optional(ArticleContentSchema),
      bg: Type.Optional(ArticleContentSchema),
      bs: Type.Optional(ArticleContentSchema),
      ca: Type.Optional(ArticleContentSchema),
      cs: Type.Optional(ArticleContentSchema),
      da: Type.Optional(ArticleContentSchema),
      de: Type.Optional(ArticleContentSchema),
      el: Type.Optional(ArticleContentSchema),
      en: Type.Optional(ArticleContentSchema),
      es: Type.Optional(ArticleContentSchema),
      et: Type.Optional(ArticleContentSchema),
      fi: Type.Optional(ArticleContentSchema),
      fr: Type.Optional(ArticleContentSchema),
      he: Type.Optional(ArticleContentSchema),
      hr: Type.Optional(ArticleContentSchema),
      hu: Type.Optional(ArticleContentSchema),
      id: Type.Optional(ArticleContentSchema),
      it: Type.Optional(ArticleContentSchema),
      ja: Type.Optional(ArticleContentSchema),
      ko: Type.Optional(ArticleContentSchema),
      lt: Type.Optional(ArticleContentSchema),
      lv: Type.Optional(ArticleContentSchema),
      mn: Type.Optional(ArticleContentSchema),
      nb: Type.Optional(ArticleContentSchema),
      nl: Type.Optional(ArticleContentSchema),
      pl: Type.Optional(ArticleContentSchema),
      pt: Type.Optional(ArticleContentSchema),
      ro: Type.Optional(ArticleContentSchema),
      ru: Type.Optional(ArticleContentSchema),
      sl: Type.Optional(ArticleContentSchema),
      sr: Type.Optional(ArticleContentSchema),
      sv: Type.Optional(ArticleContentSchema),
      tr: Type.Optional(ArticleContentSchema),
      vi: Type.Optional(ArticleContentSchema),
      'pt-BR': Type.Optional(ArticleContentSchema),
      'zh-CN': Type.Optional(ArticleContentSchema),
      'zh-TW': Type.Optional(ArticleContentSchema),
    },
    {
      ref: 'article_translated_content',
      description:
        'The Translated Content of an Article. The keys are the locale codes and the values are the translated content of the article.',
    },
  ),
  Type.Null(),
])

export type ArticleTranslatedContent = Static<typeof ArticleTranslatedContentSchema>

export const ReferenceSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: '', examples: ['contact'] })),
    id: Type.Optional(
      Type.Union([Type.String({ description: '', examples: ['1a2b3c'] }), Type.Null()]),
    ),
  },
  { ref: 'reference', description: 'reference to another object' },
)

export type Reference = Static<typeof ReferenceSchema>

export const TagSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'value is "tag"', examples: ['tag'] })),
    id: Type.Optional(Type.String({ description: 'The id of the tag', examples: ['123456'] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the tag', examples: ['Test tag'] }),
    ),
    applied_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time when the tag was applied to the object. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value.',
          examples: [1663597223],
        }),
        Type.Null(),
      ]),
    ),
    applied_by: Type.Optional(Type.Union([ReferenceSchema, Type.Null()])),
  },
  {
    ref: 'tag',
    description:
      'A tag allows you to label your contacts, companies, conversations, tickets, articles, internal articles, content snippets and external pages, and list them using that tag.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('tag.list', { description: 'The type of the object', examples: ['tag.list'] }),
    ),
    tags: Type.Optional(
      Type.Array(TagSchema, { description: 'A list of tags objects associated with the object.' }),
    ),
  },
  {
    ref: 'tags',
    description:
      'A list of tags objects associated with a conversation, article or internal article',
  },
)

export type Tags = Static<typeof TagsSchema>

export const ArticleListItemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('article', {
        description: 'The type of object - `article`.',
        examples: ['article'],
        default: 'article',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the article which is given by Intercom.',
        examples: ['6871119'],
      }),
    ),
    workspace_id: Type.Optional(
      Type.String({
        description: 'The id of the workspace which the article belongs to.',
        examples: ['hfi1bx4l'],
      }),
    ),
    content_id: Type.Optional(
      Type.String({
        description:
          "The unique identifier for the article's content. For multilingual articles, this will be the identifier of the default language's content.",
        examples: ['6871120'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        examples: ['Default language title'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
          examples: ['Default language description'],
        }),
        Type.Null(),
      ]),
    ),
    body: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The body of the article in HTML. For multilingual articles, this will be the body of the default language's content.",
          examples: ['Default language body in html'],
        }),
        Type.Null(),
      ]),
    ),
    body_markdown: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The body of the article in markdown. For multilingual articles, this will be the body of the default language's content.",
          examples: ['# Default language title\n\nDefault language body in markdown\n'],
        }),
        Type.Null(),
      ]),
    ),
    author_id: Type.Optional(
      Type.Integer({
        description:
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        examples: ['5017691'],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('published'), Type.Literal('draft')], {
        description:
          "Whether the article is `published` or is a `draft`. For multilingual articles, this will be the state of the default language's content.",
        examples: ['published'],
        default: 'draft',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          "The time when the article was created. For multilingual articles, this will be the timestamp of creation of the default language's content in seconds.",
        examples: [1672928359],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          "The time when the article was last updated. For multilingual articles, this will be the timestamp of last update of the default language's content in seconds.",
        examples: [1672928610],
      }),
    ),
    has_unpublished_changes: Type.Optional(
      Type.Boolean({
        description:
          "Whether the published article has unpublished changes staged as a draft on top of its live content. For multilingual articles this reflects the default language's content; a pure draft (never published) reports `false`.",
        examples: [false],
      }),
    ),
    draft_updated_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time, in seconds, when the staged draft was last edited, or `null` when there is no staged draft.',
          examples: [1672928610],
        }),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The URL of the article. For multilingual articles, this will be the URL of the default language's content.",
          examples: ['http://intercom.test/help/en/articles/3-default-language'],
        }),
        Type.Null(),
      ]),
    ),
    parent_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "The ids of the article's parent collections or sections. An article without this field stands alone.",
        examples: [[18, 19]],
      }),
    ),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The list of audience IDs this article is targeted to for Fin AI Agent. This field is only returned for single-language help centers. For multilingual help centers it appears per locale inside `translated_content`. Empty array means no audience targeting is set.',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
    ai_chatbot_availability: Type.Optional(
      Type.Boolean({
        description:
          "Whether the article is available for AI Chatbot. For multilingual articles, this will be the value of the default language's content.",
        examples: [true],
      }),
    ),
    ai_copilot_availability: Type.Optional(
      Type.Boolean({
        description:
          "Whether the article is available for AI Copilot. For multilingual articles, this will be the value of the default language's content.",
        examples: [true],
      }),
    ),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description:
          "Whether the article is available for AI Sales Agent. For multilingual articles, this will be the value of the default language's content.",
        examples: [true],
      }),
    ),
    created_by_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The ID of the teammate who created the article. For multilingual articles, this will be the creator of the default language's content.",
          examples: [5017691],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    updated_by_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The ID of the teammate who last updated the article. For multilingual articles, this will be the last editor of the default language's content.",
          examples: [5017691],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    exclude_from_article_suggestions: Type.Optional(
      Type.Boolean({
        description: 'Whether the article is excluded from Fin AI Agent article suggestions.',
        examples: [false],
        readOnly: true,
      }),
    ),
    help_center_audience: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('everyone'),
            Type.Literal('all_users'),
            Type.Literal('all_visitors'),
            Type.Literal('all_leads'),
            Type.Literal('all_visitors_and_leads'),
            Type.Literal('restricted'),
          ],
          {
            description:
              'The audience that can view this article in the Help Center. `everyone` means all users and visitors can view it; `restricted` indicates a custom audience ruleset. For multilingual articles, this is the article-level audience.',
            examples: ['everyone'],
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    scheduled_publish_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The Unix timestamp (in seconds) at which the article is scheduled to be published. `null` when no publish is scheduled. Mutually exclusive with `scheduled_unpublish_at` — at most one pending schedule exists per article.',
          examples: [1769443200],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    scheduled_unpublish_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The Unix timestamp (in seconds) at which the article is scheduled to be unpublished. `null` when no unpublish is scheduled. Mutually exclusive with `scheduled_publish_at` — at most one pending schedule exists per article.',
          examples: [1769443200],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    default_locale: Type.Optional(
      Type.String({
        description:
          'The default locale of the help center. This field is only returned for multilingual help centers.',
        examples: ['en'],
      }),
    ),
    translated_content: Type.Optional(Type.Union([ArticleTranslatedContentSchema, Type.Null()])),
    tags: Type.Optional(TagsSchema),
    folder_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The ID of the folder this article belongs to, or null if not in a folder.',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'article_list_item',
    description: 'The data returned about your articles when you list them.',
  },
)

export type ArticleListItem = Static<typeof ArticleListItemSchema>

export const ArticleSchema = ArticleListItemSchema

export type Article = Static<typeof ArticleSchema>

export const InternalArticleListItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The unique identifier for the article which is given by Intercom.',
        examples: [6871119],
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the article.' })),
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The body of the article in HTML.',
          examples: ['Default language body in html'],
        }),
        Type.Null(),
      ]),
    ),
    body_markdown: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The body of the article in markdown.',
          examples: ['# Internal Guide\n\nBody of the article in markdown\n'],
        }),
        Type.Null(),
      ]),
    ),
    owner_id: Type.Optional(
      Type.Integer({ description: 'The id of the owner of the article.', examples: [5017691] }),
    ),
    author_id: Type.Optional(
      Type.Integer({ description: 'The id of the author of the article.', examples: [5017691] }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time when the article was created.',
        examples: [1672928359],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time when the article was last updated.',
        examples: [1672928610],
      }),
    ),
    locale: Type.Optional(Type.String({ description: 'The default locale of the article.' })),
    folder_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The ID of the folder this article belongs to, or null if not in a folder.',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The list of audience IDs this internal article is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
    ai_chatbot_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the internal article is available for AI Chatbot (Fin).',
        examples: [true],
      }),
    ),
    ai_copilot_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the internal article is available for AI Copilot.',
        examples: [true],
      }),
    ),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the internal article is available for AI Sales Agent.',
        examples: [true],
      }),
    ),
    tags: Type.Optional(TagsSchema),
  },
  {
    ref: 'internal_article_list_item',
    description: 'The data returned about your internal articles when you list them.',
  },
)

export type InternalArticleListItem = Static<typeof InternalArticleListItemSchema>

export const InternalArticleSchema = InternalArticleListItemSchema

export type InternalArticle = Static<typeof InternalArticleSchema>

export const InternalArticleListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({
        description: 'A count of the total number of internal articles.',
        examples: [1],
      }),
    ),
    data: Type.Optional(
      Type.Array(InternalArticleListItemSchema, {
        description: 'An array of Internal Article objects',
      }),
    ),
  },
  {
    ref: 'internal_article_list',
    description: 'This will return a list of internal articles for the App.',
  },
)

export type InternalArticleList = Static<typeof InternalArticleListSchema>

export const FolderSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The unique identifier for the folder', examples: [6] }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the folder. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['Product Documentation'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the folder',
          examples: ['Internal product documentation'],
        }),
        Type.Null(),
      ]),
    ),
    emoji: Type.Optional(
      Type.Union([
        Type.String({ description: 'An emoji associated with the folder', examples: ['📚'] }),
        Type.Null(),
      ]),
    ),
    parent_folder_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The ID of the parent folder, or null if this is a root folder',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    content_count: Type.Optional(
      Type.Integer({ description: 'The number of content items in this folder', examples: [5] }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time when the folder was created (seconds)',
        examples: [1672928359],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time when the folder was last updated (seconds)',
        examples: [1672928610],
      }),
    ),
  },
  { ref: 'folder', description: 'A folder for organizing content' },
)

export type Folder = Static<typeof FolderSchema>

export const DeletedFolderObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the deleted folder', examples: ['6'] }),
    ),
    object: Type.Optional(
      Type.Literal('folder', {
        description: 'The type of object - `folder`.',
        examples: ['folder'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the folder was successfully deleted.',
        examples: [true],
      }),
    ),
  },
  { ref: 'deleted_folder_object', description: 'Response returned when a folder is deleted' },
)

export type DeletedFolderObject = Static<typeof DeletedFolderObjectSchema>

export const ArticleListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of articles.', examples: [1] }),
    ),
    data: Type.Optional(
      Type.Array(ArticleListItemSchema, { description: 'An array of Article objects' }),
    ),
  },
  { ref: 'article_list', description: 'This will return a list of articles for the App.' },
)

export type ArticleList = Static<typeof ArticleListSchema>

export const ArticleSearchHighlightsSchema = Type.Object(
  {
    article_id: Type.Optional(
      Type.String({ description: 'The ID of the corresponding article.', examples: ['123'] }),
    ),
    highlighted_title: Type.Optional(
      Type.Array(
        Type.Object(
          {
            type: Type.Optional(
              Type.Union([Type.Literal('highlight'), Type.Literal('plain')], {
                description: 'The type of text - `highlight` or `plain`.',
                examples: ['The highlight is '],
              }),
            ),
            text: Type.Optional(
              Type.String({ description: 'The text of the title.', examples: ['my query'] }),
            ),
          },
          { description: 'A highlighted article title.' },
        ),
        { description: 'An Article title highlighted.' },
      ),
    ),
    highlighted_summary: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object(
            {
              type: Type.Optional(
                Type.Union([Type.Literal('highlight'), Type.Literal('plain')], {
                  description: 'The type of text - `highlight` or `plain`.',
                  examples: ['How to highlight '],
                }),
              ),
              text: Type.Optional(
                Type.String({ description: 'The text of the title.', examples: ['my query'] }),
              ),
            },
            { description: 'An instance of highlighted summary text.' },
          ),
          {
            description:
              'An array containing the highlighted summary text split into chunks of plain and highlighted text.',
          },
        ),
        { description: 'An Article description and body text highlighted.' },
      ),
    ),
  },
  {
    ref: 'article_search_highlights',
    description:
      'The highlighted results of an Article search. In the examples provided my search query is always "my query".',
  },
)

export type ArticleSearchHighlights = Static<typeof ArticleSearchHighlightsSchema>

export const ArticleSearchResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of Articles matching the search query',
        examples: [5],
      }),
    ),
    data: Type.Optional(
      Type.Object(
        {
          articles: Type.Optional(
            Type.Array(ArticleSchema, { description: 'An array of Article objects' }),
          ),
          highlights: Type.Optional(
            Type.Array(ArticleSearchHighlightsSchema, {
              description: 'A corresponding array of highlighted Article content',
            }),
          ),
        },
        {
          description:
            'An object containing the results of the search. When no articles match, this is an empty array instead.',
        },
      ),
    ),
    pages: Type.Optional(PagesLinkSchema),
  },
  { ref: 'article_search_response', description: 'The results of an Article search' },
)

export type ArticleSearchResponse = Static<typeof ArticleSearchResponseSchema>

export const InternalArticleSearchResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of Internal Articles matching the search query',
        examples: [5],
      }),
    ),
    internal_articles: Type.Optional(
      Type.Array(InternalArticleSchema, { description: 'An array of Internal Article objects' }),
    ),
    pages: Type.Optional(PagesLinkSchema),
  },
  {
    ref: 'internal_article_search_response',
    description: 'The results of an Internal Article search',
  },
)

export type InternalArticleSearchResponse = Static<typeof InternalArticleSearchResponseSchema>

export const ArticleVersionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('article_version', {
        description:
          "String representing the object's type. Always has the value `article_version`.",
        examples: ['article_version'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the version.', examples: ['301'] }),
    ),
    article_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the article this version belongs to.',
        examples: ['123'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the article at this version.',
        examples: ['This is the article title'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the article at this version.',
          examples: [''],
        }),
        Type.Null(),
      ]),
    ),
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The HTML body of the article at this version.',
          examples: ['<p class="no-margin">Body of this version</p>'],
        }),
        Type.Null(),
      ]),
    ),
    body_markdown: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The Markdown body of the article at this version.',
          examples: ['Body of this version\n'],
        }),
        Type.Null(),
      ]),
    ),
    author_id: Type.Optional(
      Type.String({
        description: "The id of the teammate listed as the article's author at this version.",
        examples: ['991267502'],
      }),
    ),
    created_by_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The id of the teammate who created this version.',
          examples: ['5017691'],
        }),
        Type.Null(),
      ]),
    ),
    created_via: Type.Optional(
      Type.String({
        description: 'How this version was created (for example `web`, `api`).',
        examples: ['web'],
      }),
    ),
    from_version_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the version this version was created from, or `null` if this is the first version.',
          examples: ['300'],
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('published'), Type.Literal('draft')], {
        description:
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        examples: ['published'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the version was created, as a UTC Unix timestamp.',
        examples: [1734537292],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the version was last updated, as a UTC Unix timestamp.',
        examples: [1734537292],
      }),
    ),
  },
  {
    ref: 'article_version',
    description: 'A historical version of an article, including its content.',
  },
)

export type ArticleVersion = Static<typeof ArticleVersionSchema>

export const ArticleVersionSummarySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('article_version', {
        description:
          "String representing the object's type. Always has the value `article_version`.",
        examples: ['article_version'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the version.', examples: ['301'] }),
    ),
    article_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the article this version belongs to.',
        examples: ['123'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the article at this version.',
        examples: ['This is the article title'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the article at this version.',
          examples: [''],
        }),
        Type.Null(),
      ]),
    ),
    author_id: Type.Optional(
      Type.String({
        description: "The id of the teammate listed as the article's author at this version.",
        examples: ['991267502'],
      }),
    ),
    created_by_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The id of the teammate who created this version.',
          examples: ['5017691'],
        }),
        Type.Null(),
      ]),
    ),
    created_via: Type.Optional(
      Type.String({
        description: 'How this version was created (for example `web`, `api`).',
        examples: ['web'],
      }),
    ),
    from_version_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the version this version was created from, or `null` if this is the first version.',
          examples: ['300'],
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('published'), Type.Literal('draft')], {
        description:
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        examples: ['published'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the version was created, as a UTC Unix timestamp.',
        examples: [1734537292],
      }),
    ),
  },
  {
    ref: 'article_version_summary',
    description:
      "A metadata summary of an article version, as returned by the version-history list endpoint. Omits the version's body content - fetch a single version to retrieve its `body` and `body_markdown`.",
  },
)

export type ArticleVersionSummary = Static<typeof ArticleVersionSummarySchema>

export const ArticleVersionListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of versions.', examples: [2] }),
    ),
    data: Type.Optional(
      Type.Array(ArticleVersionSummarySchema, {
        description: 'An array of Article version summary objects.',
      }),
    ),
  },
  { ref: 'article_version_list', description: 'A paginated list of versions of an article.' },
)

export type ArticleVersionList = Static<typeof ArticleVersionListSchema>

export const AssignConversationRequestSchema = Type.Object(
  {
    message_type: Type.Literal('assignment', { examples: ['assignment'] }),
    type: Type.Union([Type.Literal('admin'), Type.Literal('team')], { examples: ['admin'] }),
    admin_id: Type.String({
      description: 'The id of the admin who is performing the action.',
      examples: ['12345'],
    }),
    assignee_id: Type.String({
      description:
        'The `id` of the `admin` or `team` which will be assigned the conversation. A conversation can be assigned both an admin and a team.\\nSet `0` if you want this assign to no admin or team (ie. Unassigned).',
      examples: ['4324241'],
    }),
    body: Type.Optional(
      Type.String({
        description: 'Optionally you can send a response in the conversation when it is assigned.',
        examples: ['Let me pass you over to one of my colleagues.'],
      }),
    ),
    skip_reopen: Type.Optional(
      Type.Boolean({
        description:
          'When true, assigning a closed conversation leaves it closed instead of reopening it. No reopen event is recorded, so the conversation keeps its original close timestamp and the assignment does not count as a new closure in reporting.',
        examples: [true],
        default: false,
      }),
    ),
    skip_notifications: Type.Optional(
      Type.Boolean({
        description:
          'Option to disable notifications when assigning a conversation. Available from API version 2.15.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'assign_conversation_request',
    description: 'Payload of the request to assign a conversation',
  },
)

export type AssignConversationRequest = Static<typeof AssignConversationRequestSchema>

export const CustomerRequestSchema = Type.Union([
  Type.Union(
    [
      Type.Object({
        intercom_user_id: Type.String({
          description: 'The identifier for the contact as given by Intercom.',
          examples: ['6329bd9ffe4e2e91dac76188'],
        }),
      }),
      Type.Object({
        user_id: Type.String({
          description:
            'The external_id you have defined for the contact who is being added as a participant.',
          examples: ['2e91dac761886329bd9ffe4e'],
        }),
      }),
      Type.Object({
        email: Type.String({
          description:
            'The email you have defined for the contact who is being added as a participant.',
          examples: ['sam.sung@example.com'],
        }),
      }),
    ],
    { ref: 'customer_request' },
  ),
  Type.Null(),
])

export type CustomerRequest = Static<typeof CustomerRequestSchema>

export const AttachContactToConversationRequestSchema = Type.Object(
  {
    admin_id: Type.Optional(
      Type.String({
        description:
          'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
        examples: ['12345'],
      }),
    ),
    intercom_user_id: Type.Optional(
      Type.String({
        description:
          'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
        examples: ['6329bd9ffe4e2e91dac76188'],
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description:
          'The `external_id` you have defined for the contact who is adding the new participant.',
        examples: ['2e91dac761886329bd9ffe4e'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email of the contact who is adding the new participant.',
        examples: ['winstonsmith@truth.org'],
      }),
    ),
    customer: CustomerRequestSchema,
  },
  {
    ref: 'attach_contact_to_conversation_request',
    description:
      'Payload of the request to add a contact to a conversation. Say who is adding the contact in one of two ways: send `admin_id` to act as an admin, or send one of `intercom_user_id`, `user_id` or `email` to act as a contact. Sending both, or neither, returns a `422` error. Use `customer` to identify the contact to add.',
  },
)

export type AttachContactToConversationRequest = Static<
  typeof AttachContactToConversationRequestSchema
>

export const ConversationParticipantsResponseSchema = Type.Object(
  {
    customers: Type.Array(
      Type.Object({
        type: Type.String({
          description: 'The role of the participant. Can be "user" or "lead"',
          examples: ['user'],
        }),
        id: Type.String({
          description: 'The unique identifier for the participant',
          examples: ['6762f1a61bb69f9f2193bbd8'],
        }),
      }),
      {
        description: 'The conversation participants after the change',
        examples: [[{ type: 'user', id: '6762f1a61bb69f9f2193bbd8' }]],
      },
    ),
  },
  {
    ref: 'conversation_participants_response',
    description:
      'The participants of the conversation, returned after attaching or detaching a contact',
  },
)

export type ConversationParticipantsResponse = Static<typeof ConversationParticipantsResponseSchema>

export const BrandSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'The type of object', examples: ['brand'] })),
    id: Type.Optional(
      Type.String({
        description: 'Unique brand identifier. For default brand, matches the workspace ID',
        examples: ['10'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Display name of the brand', examples: ['Default Brand'] }),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description: "Whether this is the workspace's default brand",
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp of brand creation', examples: [1673778600] }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp of last modification', examples: [1711031100] }),
    ),
    help_center_id: Type.Optional(
      Type.String({ description: 'Associated help center identifier', examples: ['10'] }),
    ),
    default_address_settings_id: Type.Optional(
      Type.String({ description: 'Default email settings ID for this brand', examples: ['15'] }),
    ),
  },
  { ref: 'brand', description: 'Represents a branding configuration for the workspace' },
)

export type Brand = Static<typeof BrandSchema>

export const BrandListSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'The type of object', examples: ['list'] })),
    data: Type.Optional(Type.Array(BrandSchema)),
  },
  { ref: 'brand_list', description: 'A list of brands' },
)

export type BrandList = Static<typeof BrandListSchema>

export const TeamMetricSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['team_metric'] })),
    admin_id: Type.Optional(
      Type.String({ description: 'The unique identifier for the admin.', examples: ['123'] }),
    ),
    open: Type.Optional(
      Type.Integer({
        description: 'The number of open conversations assigned to the admin.',
        examples: [5],
      }),
    ),
    idle: Type.Optional(
      Type.Integer({
        description:
          'The number of idle conversations assigned to the admin. A conversation is idle when it has been open and waiting for an admin reply longer than the idle_threshold.',
        examples: [2],
      }),
    ),
    snoozed: Type.Optional(
      Type.Integer({
        description: 'The number of snoozed conversations assigned to the admin.',
        examples: [1],
      }),
    ),
  },
  { ref: 'team_metric', description: 'Per-admin activity metrics within a team.' },
)

export type TeamMetric = Static<typeof TeamMetricSchema>

export const TeamMetricListSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['team_metric.list'] })),
    data: Type.Optional(Type.Array(TeamMetricSchema)),
  },
  { ref: 'team_metric_list', description: 'A list of team metrics.' },
)

export type TeamMetricList = Static<typeof TeamMetricListSchema>

export const AwayStatusReasonSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['away_status_reason'] })),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the away status reason' }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'The display text for the away status reason',
        examples: ['On a break'],
      }),
    ),
    emoji: Type.Optional(
      Type.String({ description: 'The emoji associated with the status reason', examples: ['☕'] }),
    ),
    order: Type.Optional(
      Type.Integer({ description: 'The display order of the status reason', examples: [1] }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the status reason has been soft deleted',
        examples: [false],
      }),
    ),
    associated_to_phone_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('wrap_up'), Type.Literal('on_a_call'), Type.Literal('coaching')], {
          description:
            'The phone status this away status reason is configured for, or null if it is not associated with one.',
          examples: ['wrap_up'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'away_status_reason' },
)

export type AwayStatusReason = Static<typeof AwayStatusReasonSchema>

export const AwayStatusReasonListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(AwayStatusReasonSchema, { description: 'A list of away status reason objects.' }),
    ),
  },
  { ref: 'away_status_reason_list', description: 'A list of away status reasons.' },
)

export type AwayStatusReasonList = Static<typeof AwayStatusReasonListSchema>

export const BannerSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `banner`.",
        examples: ['banner'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the banner.', examples: ['486517'] })),
    view_id: Type.Optional(
      Type.String({
        description:
          "The id of the contact's view of this banner. Pass this to the dismiss endpoint to record a dismissal.",
        examples: ['645719311'],
      }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: "The banner's title. `null` when the banner has no title.",
          examples: ['Hi there'],
        }),
        Type.Null(),
      ]),
    ),
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: "The banner's body content as HTML.",
          examples: ['<p class="no-margin">Hi there!</p>'],
        }),
        Type.Null(),
      ]),
    ),
    style: Type.Optional(
      Type.String({ description: 'How the banner is displayed.', examples: ['inline'] }),
    ),
    position: Type.Optional(
      Type.String({ description: 'Where the banner is positioned.', examples: ['top'] }),
    ),
    show_dismiss_button: Type.Optional(
      Type.Boolean({
        description: 'Whether the banner should display a dismiss control.',
        examples: [true],
      }),
    ),
    action: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(
              Type.String({
                description:
                  'The kind of action. One of `url`, `reaction`, `email_collector`, or `product_tour`.',
                examples: ['url'],
              }),
            ),
            label: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'For `url` actions, the label shown on the action link or button.',
                  examples: ['Learn more'],
                }),
                Type.Null(),
              ]),
            ),
            target: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'For `url` actions, the URL the contact is sent to.',
                  examples: ['https://www.intercom.com/pricing'],
                }),
                Type.Null(),
              ]),
            ),
            reaction_set: Type.Optional(
              Type.Array(
                Type.Object({
                  index: Type.Optional(
                    Type.Integer({
                      description: "The reaction's position in the set.",
                      examples: [0],
                    }),
                  ),
                  unicode_emoticon: Type.Optional(
                    Type.String({ description: "The reaction's unicode emoji.", examples: ['👍'] }),
                  ),
                }),
                { description: 'For `reaction` actions, the reactions a contact can choose from.' },
              ),
            ),
            tour_id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'For `product_tour` actions, the id of the product tour to launch.',
                  examples: ['12345'],
                }),
                Type.Null(),
              ]),
            ),
            tour_url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'For `product_tour` actions, the URL that launches the product tour.',
                  examples: ['https://app.intercom.com/tours/12345'],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'The action a contact can take on the banner, or `null` when the banner has\nno action. The fields present depend on `type`:\n`url` (`label`, `target`), `reaction` (`reaction_set`),\n`email_collector`, or `product_tour` (`tour_id`, `tour_url`).\n',
          },
        ),
        Type.Null(),
      ]),
    ),
    client_targeting: Type.Optional(
      Type.Union([
        Type.Array(Type.Object({}), {
          description:
            'Reserved for future use. Always `null` in the current version — banners\nthat depend on client-side targeting rules (such as page URL or time on\npage) are not returned by this endpoint.\n',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: "The time the contact's view of this banner was created.",
        examples: [1780580493],
      }),
    ),
  },
  {
    ref: 'banner',
    description:
      'A banner the contact currently matches, with the content and view identifier needed to display and dismiss it.',
  },
)

export type Banner = Static<typeof BannerSchema>

export const BannerListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      }),
    ),
    data: Type.Optional(Type.Array(BannerSchema, { description: 'An array of banners.' })),
  },
  { ref: 'banner_list', description: 'A list of banners a contact currently matches.' },
)

export type BannerList = Static<typeof BannerListSchema>

export const BannerDismissSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "String representing the object's type. Always has the value `banner_dismiss`.",
        examples: ['banner_dismiss'],
      }),
    ),
    view_id: Type.Optional(
      Type.String({ description: 'The id of the dismissed banner view.', examples: ['645719311'] }),
    ),
    dismissed: Type.Optional(
      Type.Boolean({ description: 'Whether the banner view is dismissed.', examples: [true] }),
    ),
  },
  { ref: 'banner_dismiss', description: 'The result of dismissing a banner for a contact.' },
)

export type BannerDismiss = Static<typeof BannerDismissSchema>

export const ChangeTicketTypeRequestSchema = Type.Object(
  {
    ticket_type_id: Type.String({
      description:
        'The ID of the new ticket type. Must be in the same category as the current type.',
      examples: ['1234'],
    }),
    ticket_state_id: Type.String({
      description: 'The ID of the ticket state for the new ticket type.',
      examples: ['5678'],
    }),
    ticket_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
          examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
        },
      ),
    ),
  },
  { ref: 'change_ticket_type_request', description: 'You can change the type of a Ticket' },
)

export type ChangeTicketTypeRequest = Static<typeof ChangeTicketTypeRequestSchema>

export const CloseConversationRequestSchema = Type.Object(
  {
    message_type: Type.Literal('close', { examples: ['close'] }),
    type: Type.Literal('admin', { examples: ['admin'] }),
    admin_id: Type.String({
      description: 'The id of the admin who is performing the action.',
      examples: ['12345'],
    }),
    body: Type.Optional(
      Type.String({
        description:
          'Optionally you can leave a message in the conversation to provide additional context to the user and other teammates.',
        examples: [' This conversation is now closed!'],
      }),
    ),
    assignee_id: Type.Optional(
      Type.String({
        description:
          'The `id` of the `admin` or `team` to assign the conversation to when it is closed. Set `0` to unassign it, which clears both the teammate and the team assignee.',
        examples: ['4324241'],
      }),
    ),
    skip_notifications: Type.Optional(
      Type.Boolean({
        description:
          'Option to disable notifications when closing a conversation. Available from API version 2.15.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'close_conversation_request',
    description: 'Payload of the request to close a conversation',
  },
)

export type CloseConversationRequest = Static<typeof CloseConversationRequestSchema>

export const GroupContentSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([
          Type.Literal('group_content', {
            description: 'The type of object - `group_content` .',
            examples: ['group_content'],
          }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.String({
          description: 'The name of the collection or section.',
          examples: ['Collection name'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the collection. Only available for collections.',
          examples: [' Collection description'],
        }),
      ),
    },
    { ref: 'group_content', description: 'The Content of a Group.' },
  ),
  Type.Null(),
])

export type GroupContent = Static<typeof GroupContentSchema>

export const GroupTranslatedContentSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([
          Type.Literal('group_translated_content', {
            description: 'The type of object - group_translated_content.',
            examples: ['group_translated_content'],
          }),
          Type.Null(),
        ]),
      ),
      ar: Type.Optional(GroupContentSchema),
      bg: Type.Optional(GroupContentSchema),
      bs: Type.Optional(GroupContentSchema),
      ca: Type.Optional(GroupContentSchema),
      cs: Type.Optional(GroupContentSchema),
      da: Type.Optional(GroupContentSchema),
      de: Type.Optional(GroupContentSchema),
      el: Type.Optional(GroupContentSchema),
      en: Type.Optional(GroupContentSchema),
      es: Type.Optional(GroupContentSchema),
      et: Type.Optional(GroupContentSchema),
      fi: Type.Optional(GroupContentSchema),
      fr: Type.Optional(GroupContentSchema),
      he: Type.Optional(GroupContentSchema),
      hr: Type.Optional(GroupContentSchema),
      hu: Type.Optional(GroupContentSchema),
      id: Type.Optional(GroupContentSchema),
      it: Type.Optional(GroupContentSchema),
      ja: Type.Optional(GroupContentSchema),
      ko: Type.Optional(GroupContentSchema),
      lt: Type.Optional(GroupContentSchema),
      lv: Type.Optional(GroupContentSchema),
      mn: Type.Optional(GroupContentSchema),
      nb: Type.Optional(GroupContentSchema),
      nl: Type.Optional(GroupContentSchema),
      pl: Type.Optional(GroupContentSchema),
      pt: Type.Optional(GroupContentSchema),
      ro: Type.Optional(GroupContentSchema),
      ru: Type.Optional(GroupContentSchema),
      sl: Type.Optional(GroupContentSchema),
      sr: Type.Optional(GroupContentSchema),
      sv: Type.Optional(GroupContentSchema),
      tr: Type.Optional(GroupContentSchema),
      vi: Type.Optional(GroupContentSchema),
      'pt-BR': Type.Optional(GroupContentSchema),
      'zh-CN': Type.Optional(GroupContentSchema),
      'zh-TW': Type.Optional(GroupContentSchema),
    },
    {
      ref: 'group_translated_content',
      description:
        'The Translated Content of an Group. The keys are the locale codes and the values are the translated content of the Group.',
    },
  ),
  Type.Null(),
])

export type GroupTranslatedContent = Static<typeof GroupTranslatedContentSchema>

export const CollectionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('collection', {
        description: 'The type of object - `collection`.',
        examples: ['collection'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the collection which is given by Intercom.',
        examples: ['6871119'],
      }),
    ),
    workspace_id: Type.Optional(
      Type.String({
        description: 'The id of the workspace which the collection belongs to.',
        examples: ['hfi1bx4l'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
        examples: ['Default language name'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The description of the collection. For multilingual help centers, this will be the description of the collection for the default language.',
          examples: ['Default language description'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          "The time when the article was created (seconds). For multilingual articles, this will be the timestamp of creation of the default language's content.",
        examples: [1672928359],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          "The time when the article was last updated (seconds). For multilingual articles, this will be the timestamp of last update of the default language's content.",
        examples: [1672928610],
      }),
    ),
    url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL of the collection. For multilingual help centers, this will be the URL of the collection for the default language.',
          examples: ['http://intercom.test/help/collection/name'],
        }),
        Type.Null(),
      ]),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({ description: 'The icon of the collection.', examples: ['book-bookmark'] }),
        Type.Null(),
      ]),
    ),
    order: Type.Optional(
      Type.Integer({
        description:
          "The order of the section in relation to others sections within a collection. Values go from `0` upwards. `0` is the default if there's no order.",
        examples: ['1'],
      }),
    ),
    default_locale: Type.Optional(
      Type.String({
        description:
          'The default locale of the help center. This field is only returned for multilingual help centers.',
        examples: ['en'],
      }),
    ),
    translated_content: Type.Optional(Type.Union([GroupTranslatedContentSchema, Type.Null()])),
    parent_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the parent collection. If `null` then it is the first level collection.',
          examples: ['6871118'],
        }),
        Type.Null(),
      ]),
    ),
    help_center_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The id of the help center the collection is in.',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'collection',
    description: 'Collections are top level containers for Articles within the Help Center.',
  },
)

export type Collection = Static<typeof CollectionSchema>

export const HelpCenterRedirectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the redirect.', examples: ['26'] }),
    ),
    type: Type.Optional(
      Type.Literal('help_center_redirect', {
        description: 'The type of the object - `help_center_redirect`.',
        examples: ['help_center_redirect'],
      }),
    ),
    from_url: Type.Optional(
      Type.String({
        description:
          "The source URL that is redirected. This is an absolute URL within the help center's URL space, or a relative path such as `/old-page` for some existing redirects.",
        examples: ['http://help-center.test/lovelyhelpcenter/old-page'],
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          "The locale of the redirect's target. For article targets this is the bound translation's locale, which may differ from the requested locale if no translation exists in that locale.",
        examples: ['en'],
      }),
    ),
    help_center_id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the help center the redirect belongs to.',
        examples: ['7'],
      }),
    ),
    target_type: Type.Optional(
      Type.Union([Type.Literal('article'), Type.Literal('collection')], {
        description: 'The type of the redirect target.',
        examples: ['article'],
      }),
    ),
    target_id: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the target article or collection. For article targets this is the Article ID.',
        examples: ['11'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the redirect was created as a UTC Unix timestamp.',
        examples: [1781619405],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the redirect was last updated as a UTC Unix timestamp.',
        examples: [1781619405],
      }),
    ),
  },
  {
    ref: 'help_center_redirect',
    description:
      'A redirect maps a source URL (`from_url`) to an article or collection within a\nhelp center, so that links to old or external URLs resolve to live content.\n',
  },
)

export type HelpCenterRedirect = Static<typeof HelpCenterRedirectSchema>

export const HelpCenterRedirectListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of redirects.', examples: [1] }),
    ),
    data: Type.Optional(
      Type.Array(HelpCenterRedirectSchema, {
        description: 'An array of help center redirect objects.',
      }),
    ),
  },
  {
    ref: 'help_center_redirect_list',
    description: 'This will return a list of redirects for the help center.',
  },
)

export type HelpCenterRedirectList = Static<typeof HelpCenterRedirectListSchema>

export const CreateHelpCenterRedirectRequestSchema = Type.Object(
  {
    from_url: Type.String({
      description:
        "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
      examples: ['http://help-center.test/lovelyhelpcenter/old-page'],
    }),
    locale: Type.String({
      description:
        'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
      examples: ['en'],
    }),
    target_type: Type.Union([Type.Literal('article'), Type.Literal('collection')], {
      description: 'The type of the redirect target.',
      examples: ['article'],
    }),
    target_id: Type.String({
      description:
        'The unique identifier of the target article or collection. The target must be a member of the help center.',
      examples: ['11'],
    }),
  },
  {
    ref: 'create_help_center_redirect_request',
    description: 'You can create a help center redirect.',
  },
)

export type CreateHelpCenterRedirectRequest = Static<typeof CreateHelpCenterRedirectRequestSchema>

export const DeletedHelpCenterRedirectObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the redirect which you provided in the URL.',
        examples: ['26'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('help_center_redirect', {
        description: 'The type of object which was deleted. - `help_center_redirect`',
        examples: ['help_center_redirect'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the redirect was deleted successfully or not.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'deleted_help_center_redirect_object',
    description: 'Response returned when a redirect is deleted.',
  },
)

export type DeletedHelpCenterRedirectObject = Static<typeof DeletedHelpCenterRedirectObjectSchema>

export const CollectionListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of collections.', examples: [1] }),
    ),
    data: Type.Optional(
      Type.Array(CollectionSchema, { description: 'An array of collection objects' }),
    ),
  },
  { ref: 'collection_list', description: 'This will return a list of Collections for the App.' },
)

export type CollectionList = Static<typeof CollectionListSchema>

export const BulkCreateContactsRequestSchema = Type.Object(
  {
    contacts: Type.Array(
      Type.Object({
        external_id: Type.Optional(
          Type.String({
            description: 'A unique identifier for the contact which you have defined.',
            examples: ['abc123'],
          }),
        ),
        email: Type.Optional(
          Type.String({
            description: "The contact's email address.",
            examples: ['joe@example.com'],
          }),
        ),
        email_verified: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
              examples: [true],
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.String({ description: "The contact's name.", examples: ['Joe Bloggs'] }),
        ),
        role: Type.Optional(
          Type.String({
            description:
              "The contact's role. One of `user` or `lead`. Leads are exempt from the uniqueness check described above.",
            examples: ['user'],
          }),
        ),
        phone: Type.Optional(Type.String({ description: "The contact's phone number." })),
        avatar: Type.Optional(
          Type.String({
            description: 'An image URL containing the avatar of the contact.',
            examples: ['https://www.example.com/avatar_image.jpg'],
          }),
        ),
        language_override: Type.Optional(
          Type.String({
            description:
              'A preferred language setting for the contact, used by the Intercom Messenger.',
            examples: ['fr'],
          }),
        ),
        custom_attributes: Type.Optional(
          Type.Object({}, { description: 'Custom attributes to set on the contact.' }),
        ),
        signed_up_at: Type.Optional(
          Type.Integer({
            description: 'The time the contact signed up, in Unix timestamp format.',
          }),
        ),
        last_seen_at: Type.Optional(
          Type.Integer({
            description: 'The time the contact was last seen, in Unix timestamp format.',
          }),
        ),
        owner_id: Type.Optional(
          Type.String({
            description:
              'The ID of an admin that has been assigned account ownership of the contact.',
            examples: ['321'],
          }),
        ),
        unsubscribed_from_emails: Type.Optional(
          Type.Boolean({
            description: 'Whether the contact is unsubscribed from emails.',
            examples: [true],
          }),
        ),
        companies: Type.Optional(
          Type.Array(
            Type.Object({
              company_id: Type.String({
                description: 'The company ID you have defined for the company.',
                examples: ['6'],
              }),
              name: Type.Optional(
                Type.String({ description: 'The name of the company.', examples: ['Blue Sun'] }),
              ),
            }),
            {
              description:
                'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Object(
            {
              add: Type.Optional(
                Type.Array(
                  Type.Object({
                    id: Type.String({
                      description: 'The ID of an existing tag to add to the contact.',
                      examples: ['123'],
                    }),
                  }),
                  { description: 'Tags to add to the contact.' },
                ),
              ),
            },
            {
              description:
                'Tags to add to the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact create still applies. Per-tag results are not yet returned in the job status.\n',
            },
          ),
        ),
      }),
      {
        maxItems: 100,
        description: 'An array of contact objects to create. Maximum 100 contacts per request.',
      },
    ),
    job: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of an existing bulk job to append to.',
              examples: ['job_v2_1'],
            }),
          ),
        },
        { description: 'Optional. Include to append tasks to an existing job.' },
      ),
    ),
  },
  { ref: 'bulk_create_contacts_request', description: 'Request body for bulk creating contacts.' },
)

export type BulkCreateContactsRequest = Static<typeof BulkCreateContactsRequestSchema>

export const BulkDeleteContactsRequestSchema = Type.Object(
  {
    contacts: Type.Array(
      Type.Object({
        id: Type.String({
          description: 'The unique identifier for the contact.',
          examples: ['abc123'],
        }),
      }),
      {
        maxItems: 1000,
        description:
          'An array of contacts to delete, each identified by `id`. Maximum 1,000 contacts per request.',
      },
    ),
    job: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of an existing bulk job to append to.',
              examples: ['job_v2_1'],
            }),
          ),
        },
        { description: 'Optional. Include to append tasks to an existing job.' },
      ),
    ),
  },
  {
    ref: 'bulk_delete_contacts_request',
    description: 'Request body for permanently bulk deleting contacts.',
  },
)

export type BulkDeleteContactsRequest = Static<typeof BulkDeleteContactsRequestSchema>

export const BulkUpdateContactsRequestSchema = Type.Object(
  {
    contacts: Type.Array(
      Type.Object({
        id: Type.String({
          description: 'The unique identifier for the contact.',
          examples: ['abc123'],
        }),
        external_id: Type.Optional(
          Type.String({
            description: 'A unique identifier for the contact which you have defined.',
            examples: ['abc123'],
          }),
        ),
        email: Type.Optional(
          Type.String({
            description: "The contact's email address.",
            examples: ['joe@example.com'],
          }),
        ),
        email_verified: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
              examples: [true],
            }),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(
          Type.String({ description: "The contact's name.", examples: ['Joe Bloggs'] }),
        ),
        phone: Type.Optional(Type.String({ description: "The contact's phone number." })),
        avatar: Type.Optional(
          Type.String({
            description: 'An image URL containing the avatar of the contact.',
            examples: ['https://www.example.com/avatar_image.jpg'],
          }),
        ),
        owner_id: Type.Optional(
          Type.String({
            description:
              'The ID of an admin that has been assigned account ownership of the contact.',
            examples: ['321'],
          }),
        ),
        unsubscribed_from_emails: Type.Optional(
          Type.Boolean({
            description: 'Whether the contact is unsubscribed from emails.',
            examples: [true],
          }),
        ),
        language_override: Type.Optional(
          Type.String({
            description:
              'A preferred language setting for the contact, used by the Intercom Messenger.',
            examples: ['fr'],
          }),
        ),
        custom_attributes: Type.Optional(
          Type.Object({}, { description: 'Custom attributes to update on the contact.' }),
        ),
        companies: Type.Optional(
          Type.Array(
            Type.Object({
              company_id: Type.String({
                description: 'The company ID you have defined for the company.',
                examples: ['6'],
              }),
              name: Type.Optional(
                Type.String({ description: 'The name of the company.', examples: ['Blue Sun'] }),
              ),
              remove: Type.Optional(
                Type.Boolean({
                  description:
                    'Set to true to detach this company from the contact instead of attaching it.',
                  examples: [true],
                }),
              ),
            }),
            {
              description:
                'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Object(
            {
              add: Type.Optional(
                Type.Array(
                  Type.Object({
                    id: Type.String({
                      description: 'The ID of an existing tag to add to the contact.',
                      examples: ['123'],
                    }),
                  }),
                  { description: 'Tags to add to the contact.' },
                ),
              ),
              remove: Type.Optional(
                Type.Array(
                  Type.Object({
                    id: Type.String({
                      description: 'The ID of an existing tag to remove from the contact.',
                      examples: ['789'],
                    }),
                  }),
                  { description: 'Tags to remove from the contact.' },
                ),
              ),
            },
            {
              description:
                'Tags to add to or remove from the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact update still applies. Per-tag results are not yet returned in the job status.\n',
            },
          ),
        ),
      }),
      {
        maxItems: 100,
        description:
          'An array of contact objects to update. Each must include an `id` and the fields to update. Maximum 100 contacts per request.',
      },
    ),
    job: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'The ID of an existing bulk job to append to.',
              examples: ['job_v2_1'],
            }),
          ),
        },
        { description: 'Optional. Include to append tasks to an existing job.' },
      ),
    ),
  },
  { ref: 'bulk_update_contacts_request', description: 'Request body for bulk updating contacts.' },
)

export type BulkUpdateContactsRequest = Static<typeof BulkUpdateContactsRequestSchema>

export const TagBasicSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'value is "tag"', examples: ['tag'] })),
    id: Type.Optional(Type.String({ description: 'The id of the tag', examples: ['123456'] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the tag', examples: ['Test tag'] }),
    ),
  },
  {
    ref: 'tag_basic',
    description:
      'A tag allows you to label your contacts, companies, and conversations and list them using that tag.',
  },
)

export type TagBasic = Static<typeof TagBasicSchema>

export const SegmentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('segment', { description: 'The type of object.', examples: ['segment'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier representing the segment.',
        examples: ['56203d253cba154d39010062'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the segment.', examples: ['Active'] }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'The time the segment was created.', examples: [1394621988] }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'The time the segment was updated.', examples: [1394622004] }),
    ),
    person_type: Type.Optional(
      Type.Union([Type.Literal('contact'), Type.Literal('user')], {
        description: 'Type of the contact: contact (lead) or user.',
        examples: ['contact'],
      }),
    ),
    count: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The number of items in the user segment. It's returned when the request has `include_count` with a value. A company segment only gets a count when a contact segment has the same name, and it shows that segment's count.",
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'segment',
    description: 'A segment is a group of your contacts defined by the rules that you set.',
  },
)

export type Segment = Static<typeof SegmentSchema>

export const CompanyNoteSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `note`.",
        examples: ['note'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the note.', examples: ['17495962'] })),
    url: Type.Optional(
      Type.String({ description: 'The relative URL of the note.', examples: ['/notes/17495962'] }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'The body text of the note.',
        examples: ['<p>Text for the note.</p>'],
      }),
    ),
  },
  {
    ref: 'company_note',
    description:
      "A note as it appears inside a company's `notes` list. Fetch the full note with the retrieve note endpoint.",
  },
)

export type CompanyNote = Static<typeof CompanyNoteSchema>

export const CompanySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('company', { description: 'Value is `company`', examples: ['company'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The Intercom defined id representing the company.',
        examples: ['531ee472cce572a6ec000006'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the company. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['Blue Sun'],
      }),
    ),
    app_id: Type.Optional(
      Type.String({
        description: 'The Intercom defined code of the workspace the company is associated to.',
        examples: ['ecahpwf5'],
      }),
    ),
    plan: Type.Optional(
      Type.Object({
        type: Type.Optional(
          Type.String({ description: 'Value is always "plan"', examples: ['plan'] }),
        ),
        id: Type.Optional(Type.String({ description: 'The id of the plan', examples: ['269315'] })),
        name: Type.Optional(
          Type.String({ description: 'The name of the plan', examples: ['Pro'] }),
        ),
      }),
    ),
    company_id: Type.Optional(
      Type.String({
        description:
          'The company id you have defined for the company. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['6'],
      }),
    ),
    remote_created_at: Type.Optional(
      Type.Integer({
        description: 'The time the company was created by you.',
        examples: [1663597223],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the company was added in Intercom.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The last time the company was updated.',
        examples: [1663597223],
      }),
    ),
    last_request_at: Type.Optional(
      Type.Integer({
        description: 'The time the company last recorded making a request.',
        examples: [1663597223],
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The number of employees in the company.', examples: [100] }),
    ),
    website: Type.Optional(
      Type.String({
        description: 'The URL for the company website.',
        examples: ['https://www.intercom.com'],
      }),
    ),
    industry: Type.Optional(
      Type.String({
        description: 'The industry that the company operates in.',
        examples: ['Software'],
      }),
    ),
    monthly_spend: Type.Optional(
      Type.Integer({
        description: 'How much revenue the company generates for your business.',
        examples: [100],
      }),
    ),
    session_count: Type.Optional(
      Type.Integer({ description: 'How many sessions the company has recorded.', examples: [100] }),
    ),
    user_count: Type.Optional(
      Type.Integer({ description: 'The number of users in the company.', examples: [100] }),
    ),
    custom_attributes: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Union([Type.String(), Type.Null()]),
          Type.Integer(),
          Type.Number(),
          Type.Boolean(),
        ]),
        {
          description: 'The custom attributes you have set on the company.',
          examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
        },
      ),
    ),
    tags: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('tag.list', { description: 'The type of the object' })),
          tags: Type.Optional(Type.Array(TagBasicSchema)),
        },
        { description: 'The list of tags associated with the company' },
      ),
    ),
    segments: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Literal('segment.list', { description: 'The type of the object' }),
          ),
          segments: Type.Optional(Type.Array(SegmentSchema)),
        },
        {
          description:
            "Always returned empty. Fetch a company's segments with the list attached segments endpoint.",
        },
      ),
    ),
    notes: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('note.list', { description: 'The type of the object' })),
          data: Type.Optional(
            Type.Array(CompanyNoteSchema, {
              description: 'The notes on the company, newest first.',
            }),
          ),
          url: Type.Optional(
            Type.String({
              description: "The relative URL of the company's notes.",
              examples: ['/companies/531ee472cce572a6ec000006/notes'],
            }),
          ),
          total_count: Type.Optional(
            Type.Integer({ description: 'The number of notes in `data`.', examples: [1] }),
          ),
          has_more: Type.Optional(
            Type.Boolean({
              description: 'Always `false`. Every note on the company is returned in `data`.',
              examples: [false],
            }),
          ),
        },
        { description: 'The list of notes associated with the company' },
      ),
    ),
  },
  {
    ref: 'company',
    description:
      'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
  },
)

export type Company = Static<typeof CompanySchema>

export const ContactTagsSchema = Type.Union([
  Type.Object(
    {
      data: Type.Optional(
        Type.Array(AddressableListSchema, {
          description: 'This object represents the tags attached to a contact.',
        }),
      ),
      url: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'url to get more tag resources for this contact',
          examples: ['/contacts/5ba682d23d7cf92bef87bfd4/tags'],
        }),
      ),
      total_count: Type.Optional(
        Type.Integer({
          description: 'Int representing the total number of tags attached to this contact',
          examples: [100],
        }),
      ),
      has_more: Type.Optional(
        Type.Boolean({
          description:
            "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
          examples: [true],
        }),
      ),
    },
    {
      ref: 'contact_tags',
      description:
        'An object containing tags meta data about the tags that a contact has. Up to 10 will be displayed here. Use the url to get more.',
    },
  ),
  Type.Null(),
])

export type ContactTags = Static<typeof ContactTagsSchema>

export const ContactNotesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(AddressableListSchema, {
        description: 'This object represents the notes attached to a contact.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Url to get more company resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'],
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description: 'Int representing the total number of companyies attached to this contact',
        examples: [100],
      }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        examples: [true],
      }),
    ),
  },
  {
    ref: 'contact_notes',
    description:
      'An object containing notes meta data about the notes that a contact has. Up to 10 will be displayed here. Use the url to get more.',
  },
)

export type ContactNotes = Static<typeof ContactNotesSchema>

export const CompanyDataSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the company which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('company', {
        description: 'The type of the object. Always company.',
        examples: ['company'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The relative URL of the company.',
        examples: ['/companies/5ba682d23d7cf92bef87bfd4'],
      }),
    ),
  },
  {
    ref: 'company_data',
    description: 'An object containing data about the companies that a contact is associated with.',
  },
)

export type CompanyData = Static<typeof CompanyDataSchema>

export const ContactCompaniesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(CompanyDataSchema, {
        description: 'An array of company data objects attached to the contact.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Url to get more company resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/companies'],
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description: 'Integer representing the total number of companies attached to this contact',
        examples: [100],
      }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        examples: [true],
      }),
    ),
  },
  {
    ref: 'contact_companies',
    description:
      'An object with metadata about companies attached to a contact . Up to 10 will be displayed here. Use the url to get more.',
  },
)

export type ContactCompanies = Static<typeof ContactCompaniesSchema>

export const ContactLocationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.String({ description: 'Always location', examples: ['location'] }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The country that the contact is located in',
          examples: ['Ireland'],
        }),
        Type.Null(),
      ]),
    ),
    region: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The overal region that the contact is located in',
          examples: ['Dublin'],
        }),
        Type.Null(),
      ]),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The city that the contact is located in',
          examples: ['Dublin'],
        }),
        Type.Null(),
      ]),
    ),
    country_code: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ISO 3166-1 alpha-3 code of the country that the contact is located in',
          examples: ['IRL'],
        }),
        Type.Null(),
      ]),
    ),
    continent_code: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The code of the continent that the contact is located in',
          examples: ['EU'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'contact_location',
    description: 'An object containing location meta data about a Intercom contact.',
  },
)

export type ContactLocation = Static<typeof ContactLocationSchema>

export const SocialProfileSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'value is "social_profile"', examples: ['social_profile'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the Social media profile', examples: ['Facebook'] }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The name of the Social media profile',
        examples: ['http://twitter.com/th1sland'],
      }),
    ),
  },
  {
    ref: 'social_profile',
    description:
      'A Social Profile allows you to label your contacts, companies, and conversations and list them using that Social Profile.',
  },
)

export type SocialProfile = Static<typeof SocialProfileSchema>

export const ContactSocialProfilesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(SocialProfileSchema, {
        description: 'A list of social profiles objects associated with the contact.',
      }),
    ),
  },
  {
    ref: 'contact_social_profiles',
    description: 'An object containing social profiles that a contact has.',
  },
)

export type ContactSocialProfiles = Static<typeof ContactSocialProfilesSchema>

export const ContactSubscriptionTypesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(AddressableListSchema, {
        description: 'This object represents the subscriptions attached to a contact.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Url to get more subscription type resources for this contact',
        examples: ['/contacts/5ba682d23d7cf92bef87bfd4/subscriptions'],
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description:
          'Int representing the total number of subscription types attached to this contact',
        examples: [100],
      }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        examples: [true],
      }),
    ),
  },
  {
    ref: 'contact_subscription_types',
    description:
      'An object containing Subscription Types meta data about the SubscriptionTypes that a contact has.',
  },
)

export type ContactSubscriptionTypes = Static<typeof ContactSubscriptionTypesSchema>

export const MergeHistoryItemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The type of object.', examples: ['merge_history'] }),
    ),
    source_contact_id: Type.Optional(
      Type.String({
        description: 'The Intercom ID of the contact that was merged into this contact.',
        examples: ['5ba682d23d7cf92bef87bfd3'],
      }),
    ),
    source_contact_role: Type.Optional(
      Type.Union([Type.Literal('lead'), Type.Literal('user')], {
        description: 'The role of the contact that was merged in.',
        examples: ['lead'],
      }),
    ),
    merged_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '(Unix timestamp in seconds) The time when the merge occurred.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'merge_history_item',
    description: 'A record of a contact that was merged into another contact.',
  },
)

export type MergeHistoryItem = Static<typeof MergeHistoryItemSchema>

export const ContactSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'The type of object.', examples: ['contact'] })),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the contact which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier for the contact which is provided by the Client.',
          examples: ['f3b87a2e09d514c6c2e79b9a'],
        }),
        Type.Null(),
      ]),
    ),
    workspace_id: Type.Optional(
      Type.String({
        description: 'The id of the workspace which the contact belongs to.',
        examples: ['ecahpwf5'],
      }),
    ),
    role: Type.Optional(
      Type.String({ description: 'The role of the contact.', examples: ['user'] }),
    ),
    email: Type.Optional(
      Type.String({ description: "The contact's email.", examples: ['joe@example.com'] }),
    ),
    email_domain: Type.Optional(
      Type.String({ description: "The contact's email domain.", examples: ['example.com'] }),
    ),
    email_verified: Type.Optional(
      Type.Boolean({
        description:
          "Whether the contact has proved they own their current email address. `true` only when this address was marked verified through the Contacts API (`email_verified: true` on create or update) and has not changed since; it becomes `false` again if the contact's email changes, until the new address is verified. Intercom reuses a lead with a verified email when it later matches an inbound email, or an outbound conversation or ticket, to that address, instead of creating a new lead. In List contacts and Search contacts responses it is left out only if the contact can't be loaded, for example when it is deleted while the request runs.",
        examples: [true],
      }),
    ),
    phone: Type.Optional(
      Type.Union([
        Type.String({ description: 'The contacts phone.', examples: ['+1123456789'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The contacts name.', examples: ['John Doe'] }),
        Type.Null(),
      ]),
    ),
    owner_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of an admin that has been assigned account ownership of the contact.',
          examples: ['321'],
        }),
        Type.Null(),
      ]),
    ),
    has_hard_bounced: Type.Optional(
      Type.Boolean({
        description: 'Whether the contact has had an email sent to them hard bounce.',
        examples: [true],
      }),
    ),
    marked_email_as_spam: Type.Optional(
      Type.Boolean({
        description: 'Whether the contact has marked an email sent to them as spam.',
        examples: [true],
      }),
    ),
    unsubscribed_from_emails: Type.Optional(
      Type.Boolean({
        description: 'Whether the contact is unsubscribed from emails.',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: '(Unix timestamp in seconds) The time when the contact was created.',
        examples: [1571672154],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: '(Unix timestamp in seconds) The time when the contact was last updated.',
        examples: [1571672154],
      }),
    ),
    signed_up_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '(Unix timestamp in seconds) The time specified for when a contact signed up.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    last_seen_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    last_replied_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '(Unix timestamp in seconds) The time when the contact last messaged in.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    last_contacted_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '(Unix timestamp in seconds) The time when the contact was last messaged.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    last_email_opened_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '(Unix timestamp in seconds) The time when the contact last opened an email.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    last_email_clicked_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '(Unix timestamp in seconds) The time when the contact last clicked a link in an email.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    language_override: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
          examples: ['en'],
        }),
        Type.Null(),
      ]),
    ),
    browser: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the browser which the contact is using.',
          examples: ['Chrome'],
        }),
        Type.Null(),
      ]),
    ),
    browser_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The version of the browser which the contact is using.',
          examples: ['80.0.3987.132'],
        }),
        Type.Null(),
      ]),
    ),
    browser_language: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The language set by the browser which the contact is using.',
          examples: ['en-US'],
        }),
        Type.Null(),
      ]),
    ),
    os: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The operating system which the contact is using.',
          examples: ['Mac OS X'],
        }),
        Type.Null(),
      ]),
    ),
    android_app_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the Android app which the contact is using.',
          examples: ['Intercom'],
        }),
        Type.Null(),
      ]),
    ),
    android_app_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The version of the Android app which the contact is using.',
          examples: ['5.0.0'],
        }),
        Type.Null(),
      ]),
    ),
    android_device: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The Android device which the contact is using.',
          examples: ['Pixel 3'],
        }),
        Type.Null(),
      ]),
    ),
    android_os_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The version of the Android OS which the contact is using.',
          examples: ['10'],
        }),
        Type.Null(),
      ]),
    ),
    android_sdk_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The version of the Android SDK which the contact is using.',
          examples: ['28'],
        }),
        Type.Null(),
      ]),
    ),
    android_last_seen_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '(Unix timestamp in seconds) The time when the contact was last seen on an Android device.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    ios_app_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the iOS app which the contact is using.',
          examples: ['Intercom'],
        }),
        Type.Null(),
      ]),
    ),
    ios_app_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The version of the iOS app which the contact is using.',
          examples: ['5.0.0'],
        }),
        Type.Null(),
      ]),
    ),
    ios_device: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The iOS device which the contact is using.',
          examples: ['iPhone 11'],
        }),
        Type.Null(),
      ]),
    ),
    ios_os_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The version of iOS which the contact is using.',
          examples: ['13.3.1'],
        }),
        Type.Null(),
      ]),
    ),
    ios_sdk_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The version of the iOS SDK which the contact is using.',
          examples: ['13.3.1'],
        }),
        Type.Null(),
      ]),
    ),
    ios_last_seen_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: '(Unix timestamp in seconds) The last time the contact used the iOS app.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    custom_attributes: Type.Optional(
      Type.Object({}, { description: 'The custom attributes which are set for the contact.' }),
    ),
    avatar: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'An image URL containing the avatar of a contact.',
          examples: ['https://example.org/128Wash.jpg'],
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(ContactTagsSchema),
    notes: Type.Optional(ContactNotesSchema),
    companies: Type.Optional(ContactCompaniesSchema),
    location: Type.Optional(ContactLocationSchema),
    social_profiles: Type.Optional(ContactSocialProfilesSchema),
    opted_out_subscription_types: Type.Optional(ContactSubscriptionTypesSchema),
    opted_in_subscription_types: Type.Optional(ContactSubscriptionTypesSchema),
    utm_campaign: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The `utm_campaign` value recorded for the contact.',
          examples: ['spring_launch'],
        }),
        Type.Null(),
      ]),
    ),
    utm_content: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The `utm_content` value recorded for the contact.',
          examples: ['banner_ad'],
        }),
        Type.Null(),
      ]),
    ),
    utm_medium: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The `utm_medium` value recorded for the contact.',
          examples: ['email'],
        }),
        Type.Null(),
      ]),
    ),
    utm_source: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The `utm_source` value recorded for the contact.',
          examples: ['newsletter'],
        }),
        Type.Null(),
      ]),
    ),
    utm_term: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The `utm_term` value recorded for the contact.',
          examples: ['support_software'],
        }),
        Type.Null(),
      ]),
    ),
    referrer: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL of the page the contact came from, as recorded by the Messenger.',
          examples: ['https://example.com/pricing'],
        }),
        Type.Null(),
      ]),
    ),
    sms_consent: Type.Optional(
      Type.Boolean({
        description: 'Whether the contact has consented to receive SMS messages.',
        examples: [false],
      }),
    ),
    unsubscribed_from_sms: Type.Optional(
      Type.Boolean({
        description: 'Whether the contact is unsubscribed from SMS messages.',
        examples: [false],
      }),
    ),
    enabled_push_messaging: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the contact has a mobile device registered to receive push messages.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    merge_history: Type.Optional(
      Type.Union([
        Type.Array(MergeHistoryItemSchema, {
          description:
            'A list of contacts that were merged into this contact, most recent first, capped at 10. Only included in the response when `include_merge_history=true` is passed as a query parameter.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'contact', description: 'Contacts represent your leads and users in Intercom.' },
)

export type Contact = Static<typeof ContactSchema>

export const CursorPagesSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Literal('pages', { description: 'the type of object `pages`.', examples: ['pages'] }),
      ),
      page: Type.Optional(Type.Integer({ description: 'The current page', examples: [1] })),
      next: Type.Optional(
        Type.Union([
          Type.Object(
            {
              page: Type.Optional(
                Type.Integer({ description: 'The number of the next page', examples: [2] }),
              ),
              starting_after: Type.Optional(
                Type.String({
                  description:
                    'The cursor to send in the next request to get the next page of results.',
                  examples: ['your-cursor-from-response'],
                }),
              ),
            },
            {
              description:
                'Fetch the next page by sending this `starting_after` cursor. Omitted on the last page.',
            },
          ),
          Type.Null(),
        ]),
      ),
      per_page: Type.Optional(
        Type.Integer({ description: 'Number of results per page', examples: [2] }),
      ),
      total_pages: Type.Optional(
        Type.Integer({ description: 'Total number of pages', examples: [13] }),
      ),
    },
    {
      ref: 'cursor_pages',
      description:
        'Cursor-based pagination is a technique used in the Intercom API to navigate through large amounts of data.\nA "cursor" or pointer is used to keep track of the current position in the result set, allowing the API to return the data in small chunks or "pages" as needed.\n',
    },
  ),
  Type.Null(),
])

export type CursorPages = Static<typeof CursorPagesSchema>

export const CompanyAttachedContactsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object - `list`', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(ContactSchema, { description: 'An array containing Contact Objects' }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of contacts', examples: [100] }),
    ),
    pages: Type.Optional(CursorPagesSchema),
  },
  { ref: 'company_attached_contacts', description: 'A list of Contact Objects' },
)

export type CompanyAttachedContacts = Static<typeof CompanyAttachedContactsSchema>

export const CompanyAttachedSegmentsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object - `list`', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(SegmentSchema, { description: 'An array containing Segment Objects' }),
    ),
  },
  { ref: 'company_attached_segments', description: 'A list of Segment Objects' },
)

export type CompanyAttachedSegments = Static<typeof CompanyAttachedSegmentsSchema>

export const CompanyListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of companies.', examples: [100] }),
    ),
    data: Type.Optional(
      Type.Array(CompanySchema, { description: 'An array containing Company Objects.' }),
    ),
  },
  {
    ref: 'company_list',
    description:
      'This will return a list of companies for the App. On the last page, `pages.next` is `null`.',
  },
)

export type CompanyList = Static<typeof CompanyListSchema>

export const CompanySearchResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(CursorPagesSchema),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of companies.', examples: [100] }),
    ),
    data: Type.Optional(
      Type.Array(CompanySchema, { description: 'An array containing Company Objects.' }),
    ),
  },
  {
    ref: 'company_search_response',
    description: 'This will return a list of companies matching a search query.',
  },
)

export type CompanySearchResponse = Static<typeof CompanySearchResponseSchema>

export const CompanyScrollSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Literal('list', { description: 'The type of object - `list`', examples: ['list'] }),
      ),
      data: Type.Optional(Type.Array(CompanySchema)),
      pages: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            { description: 'Always `null`. Page through a scroll with `scroll_param` instead.' },
          ),
          Type.Null(),
        ]),
      ),
      total_count: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Always `null`. The scroll endpoint does not count the companies it returns.',
          }),
          Type.Null(),
        ]),
      ),
      scroll_param: Type.Optional(
        Type.String({
          description:
            'The scroll parameter to use in the next request to fetch the next page of results.',
          examples: ['25b649f7-4d33-4ef6-88f5-60e5b8244309'],
        }),
      ),
    },
    {
      ref: 'company_scroll',
      description:
        'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
    },
  ),
  Type.Null(),
])

export type CompanyScroll = Static<typeof CompanyScrollSchema>

export const CompanyUserListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('user.list', {
        description: 'The type of object - `user.list`.',
        examples: ['user.list'],
      }),
    ),
    users: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'The contacts attached to the company, in the legacy user format.',
      }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of contacts attached to the company.',
        examples: [1],
      }),
    ),
    limited: Type.Optional(
      Type.Boolean({ description: 'Always `false` for this list.', examples: [false] }),
    ),
  },
  {
    ref: 'company_user_list',
    description:
      'The contacts attached to one company, returned when `type` is `user` or `users` and the request names a single company. Contacts are in the legacy user format. On the last page, `pages.next` is `null`.',
  },
)

export type CompanyUserList = Static<typeof CompanyUserListSchema>

export const ContactAttachedCompaniesSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(CompanySchema, { description: 'An array containing Company Objects' }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of companies associated to this contact',
        examples: [100],
      }),
    ),
    pages: Type.Optional(PagesLinkSchema),
  },
  { ref: 'contact_attached_companies', description: 'A list of Company Objects' },
)

export type ContactAttachedCompanies = Static<typeof ContactAttachedCompaniesSchema>

export const ContactReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('contact', { description: 'always contact', examples: ['contact'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the contact which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier for the contact which is provided by the Client.',
          examples: ['70'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'contact_reference', description: 'reference to contact object' },
)

export type ContactReference = Static<typeof ContactReferenceSchema>

export const ContactDeletedSchema = ContactReferenceSchema

export type ContactDeleted = Static<typeof ContactDeletedSchema>

export const ContactActivitySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('contact_activity', {
        description: 'Always contact_activity',
        examples: ['contact_activity'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the activity event.',
        examples: ['1717000000000.0000a1'],
      }),
    ),
    event_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('contact.created'),
          Type.Literal('contact.role_updated'),
          Type.Literal('contact.deleted'),
          Type.Literal('contact.merged'),
          Type.Literal('contact.merge_failed'),
        ],
        { description: 'The type of activity event.', examples: ['contact.created'] },
      ),
    ),
    contact_id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the contact the event relates to.',
        examples: ['6329bd9ffe4e2e91dc5d6a1e'],
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description: 'The external identifier of the contact. Omitted when not set.',
        examples: ['user-42'],
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'The role of the contact at the time of the event, either user, lead, or visitor. Omitted when not recorded.',
        examples: ['user'],
      }),
    ),
    merge_source_id: Type.Optional(
      Type.String({
        description:
          'For merge events, the identifier of the contact that was merged away. Omitted on other events.',
        examples: ['5f7f0d217c3f2e001a4e8b12'],
      }),
    ),
    merge_target_id: Type.Optional(
      Type.String({
        description:
          'For merge events, the identifier of the contact that was merged into. Omitted on other events.',
        examples: ['6329bd9ffe4e2e91dc5d6a1e'],
      }),
    ),
    failure_reason: Type.Optional(
      Type.String({
        description:
          'For failed events, the reason the activity did not succeed. Omitted on other events.',
        examples: ['duplicate_external_id'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the activity event occurred, as a Unix timestamp in seconds.',
        examples: [1717000000],
      }),
    ),
  },
  {
    ref: 'contact_activity',
    description:
      'An activity event that occurred for a contact, such as creation, merge, or deletion.',
  },
)

export type ContactActivity = Static<typeof ContactActivitySchema>

export const ContactActivityListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('list', { description: 'Always list', examples: ['list'] })),
    data: Type.Optional(
      Type.Array(ContactActivitySchema, { description: 'The list of contact activity objects.' }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
          per_page: Type.Optional(
            Type.Integer({ description: 'The number of results per page.', examples: [10] }),
          ),
          next: Type.Optional(
            Type.Object(
              {
                starting_after: Type.Optional(
                  Type.String({
                    description: 'The cursor value to use for the next page.',
                    examples: ['1717000000000.0000a1'],
                  }),
                ),
              },
              { description: 'Cursor for the next page of results. Omitted on the last page.' },
            ),
          ),
        },
        { description: 'Pagination information.' },
      ),
    ),
  },
  { ref: 'contact_activity_list', description: 'A paginated list of contact activity events.' },
)

export type ContactActivityList = Static<typeof ContactActivityListSchema>

export const ContactListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('list', { description: 'Always list', examples: ['list'] })),
    data: Type.Optional(Type.Array(ContactSchema, { description: 'The list of contact objects' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of objects.', examples: [100] }),
    ),
    pages: Type.Optional(CursorPagesSchema),
  },
  { ref: 'contact_list', description: 'Contacts are your users in Intercom.' },
)

export type ContactList = Static<typeof ContactListSchema>

export const ContactsBulkJobSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the bulk job.',
        examples: ['job_v2_1'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('contacts.bulk.job', {
        description: 'The type of the object.',
        examples: ['contacts.bulk.job'],
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('running'), Type.Literal('completed'), Type.Literal('completed_with_errors')],
        { description: 'The current state of the job.', examples: ['running'] },
      ),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the job was created as a Unix timestamp.',
        examples: [1713360000],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the job was last updated as a Unix timestamp.',
        examples: [1713360060],
      }),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time the most recent task completed as a Unix timestamp. Set as soon as any task completes, so check `state` to know whether the whole job has finished. Null until a task completes.',
          examples: [1713360120],
        }),
        Type.Null(),
      ]),
    ),
    tasks: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier for the task.',
              examples: ['task_v2_1'],
            }),
          ),
          item_count: Type.Optional(
            Type.Integer({ description: 'The number of items in this task.', examples: [3] }),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('running'),
                Type.Literal('completed'),
                Type.Literal('completed_with_errors'),
              ],
              { description: 'The current state of the task.', examples: ['pending'] },
            ),
          ),
          created_at: Type.Optional(
            Type.Integer({
              description: 'The time the task was created as a Unix timestamp.',
              examples: [1713360000],
            }),
          ),
          started_at: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The time the task started as a Unix timestamp. Null if not yet started.',
                examples: [1713360060],
              }),
              Type.Null(),
            ]),
          ),
          completed_at: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The time the task completed as a Unix timestamp. Null if not yet completed.',
                examples: [1713360120],
              }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'The tasks that make up this bulk job.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL to check the job status.',
        examples: ['https://api.intercom.io/contacts/bulk/job_v2_1'],
      }),
    ),
  },
  {
    ref: 'contacts_bulk_job',
    description:
      'A bulk job for updating contacts asynchronously. Track the job status using the `state` field.',
  },
)

export type ContactsBulkJob = Static<typeof ContactsBulkJobSchema>

export const ContactReplyBaseRequestSchema = Type.Object(
  {
    message_type: Type.Literal('comment'),
    type: Type.Literal('user'),
    body: Type.Optional(
      Type.String({
        description:
          'The text body of the comment. Required unless the reply includes attachments. Always required when replying to a ticket.',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'The time the reply was created. If not provided, the current time will be used.',
        examples: [1590000000],
      }),
    ),
    attachment_urls: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    reply_options: Type.Optional(
      Type.Array(
        Type.Object({
          text: Type.String({ description: 'The text of the chosen reply option.' }),
          uuid: Type.String({
            format: 'uuid',
            description: 'The unique identifier for the quick reply option selected.',
          }),
        }),
        {
          description:
            'The quick reply selection the contact wishes to respond with. These map to buttons displayed in the Messenger UI if sent by a bot, or the reply options sent by an Admin via the API.',
        },
      ),
    ),
  },
  { ref: 'contact_reply_base_request' },
)

export type ContactReplyBaseRequest = Static<typeof ContactReplyBaseRequestSchema>

export const ContactReplyIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema

export type ContactReplyIntercomUserIdRequest = Static<
  typeof ContactReplyIntercomUserIdRequestSchema
>

export const ContactReplyEmailRequestSchema = ContactReplyBaseRequestSchema

export type ContactReplyEmailRequest = Static<typeof ContactReplyEmailRequestSchema>

export const ContactReplyUserIdRequestSchema = ContactReplyBaseRequestSchema

export type ContactReplyUserIdRequest = Static<typeof ContactReplyUserIdRequestSchema>

export const ContactReplyConversationRequestSchema = Type.Union(
  [
    ContactReplyIntercomUserIdRequestSchema,
    ContactReplyEmailRequestSchema,
    ContactReplyUserIdRequestSchema,
  ],
  { ref: 'contact_reply_conversation_request' },
)

export type ContactReplyConversationRequest = Static<typeof ContactReplyConversationRequestSchema>

export const ContactReplyTicketEmailRequestSchema = ContactReplyBaseRequestSchema

export type ContactReplyTicketEmailRequest = Static<typeof ContactReplyTicketEmailRequestSchema>

export const ContactReplyTicketIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema

export type ContactReplyTicketIntercomUserIdRequest = Static<
  typeof ContactReplyTicketIntercomUserIdRequestSchema
>

export const ContactReplyTicketUserIdRequestSchema = ContactReplyBaseRequestSchema

export type ContactReplyTicketUserIdRequest = Static<typeof ContactReplyTicketUserIdRequestSchema>

export const ContactReplyTicketRequestSchema = Type.Union(
  [
    ContactReplyTicketIntercomUserIdRequestSchema,
    ContactReplyTicketUserIdRequestSchema,
    ContactReplyTicketEmailRequestSchema,
  ],
  { ref: 'contact_reply_ticket_request' },
)

export type ContactReplyTicketRequest = Static<typeof ContactReplyTicketRequestSchema>

export const SingleFilterSearchRequestSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description: 'The accepted field that you want to search on.',
        examples: ['created_at'],
      }),
    ),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('='),
          Type.Literal('!='),
          Type.Literal('IN'),
          Type.Literal('NIN'),
          Type.Literal('<'),
          Type.Literal('<='),
          Type.Literal('>'),
          Type.Literal('>='),
          Type.Literal('~'),
          Type.Literal('!~'),
          Type.Literal('^'),
          Type.Literal('$'),
        ],
        {
          description:
            "The accepted operators you can use to define how you want to search for the value. Operator support depends on the field's data type. The breakdown below is for Contacts search; the other search endpoints that share this schema accept a different set per field:\n- `string` fields: `=`, `!=`, `IN`, `NIN`, `~`, `!~`, `^`, `$`\n- `tag_id`: `=` and `!=` only. Every other operator returns an error.\n- `boolean` fields: `=`, `!=`, `IN`, `NIN`\n- `integer` fields: `=`, `!=`, `IN`, `NIN`, `<`, `>`, `<=`, `>=`\n- `datetime` fields (standard contact timestamps such as `created_at` and `last_seen_at`): `=`, `!=`, `<`, `>`, `<=`, `>=`. Filtering is on the exact second, in UTC.\n- `date` fields (Date custom attributes): `=`, `<`, `>` only. `!=`, `<=`, and `>=` are not supported and return an error. Values are truncated to a whole UTC day.",
          examples: ['>'],
        },
      ),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.String(),
            Type.Integer(),
            Type.Boolean(),
            Type.Array(Type.Union([Type.String(), Type.Integer()])),
          ],
          { description: 'The value that you want to search on.', examples: ['73732934'] },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'single_filter_search_request',
    description: 'Search using Intercoms Search APIs with a single filter.',
  },
)

export type SingleFilterSearchRequest = Static<typeof SingleFilterSearchRequestSchema>

export const MultipleFilterSearchRequestSchema = Type.Cyclic(
  {
    MultipleFilterSearchRequestSchema: Type.Object(
      {
        operator: Type.Optional(
          Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
            description: 'An operator to allow boolean inspection between multiple fields.',
            examples: ['AND'],
          }),
        ),
        value: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('MultipleFilterSearchRequestSchema'), {
              description: 'Add mutiple filters.',
            }),
            Type.Array(SingleFilterSearchRequestSchema, {
              description: 'Add a single filter field.',
            }),
          ]),
        ),
      },
      { description: 'Search using Intercoms Search APIs with more than one filter.' },
    ),
  },
  'MultipleFilterSearchRequestSchema',
  { ref: 'multiple_filter_search_request' },
)

export type MultipleFilterSearchRequest = Static<typeof MultipleFilterSearchRequestSchema>

export const StartingAfterPagingSchema = Type.Union([
  Type.Object(
    {
      per_page: Type.Optional(
        Type.Integer({ description: 'The number of results to fetch per page.', examples: [2] }),
      ),
      starting_after: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The cursor to use in the next request to get the next page of results.',
            examples: ['your-cursor-from-response'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'starting_after_paging' },
  ),
  Type.Null(),
])

export type StartingAfterPaging = Static<typeof StartingAfterPagingSchema>

export const ContactSearchRequestSchema = Type.Object(
  {
    query: Type.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: Type.Optional(StartingAfterPagingSchema),
    sort: Type.Optional(
      Type.Object(
        {
          field: Type.Optional(
            Type.String({
              description: 'The field to sort the results on.',
              examples: ['created_at'],
            }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
              description:
                'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
              examples: ['descending'],
              default: 'descending',
            }),
          ),
        },
        { description: 'An optional object to sort the results by.' },
      ),
    ),
  },
  {
    ref: 'contact_search_request',
    description: "Search for contacts using Intercom's Search API.",
  },
)

export type ContactSearchRequest = Static<typeof ContactSearchRequestSchema>

export const ContactSegmentsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(SegmentSchema, { description: 'Segment objects associated with the contact.' }),
    ),
  },
  {
    ref: 'contact_segments',
    description: 'A list of segments objects attached to a specific contact.',
  },
)

export type ContactSegments = Static<typeof ContactSegmentsSchema>

export const ContactArchivedSchema = ContactReferenceSchema

export type ContactArchived = Static<typeof ContactArchivedSchema>

export const ContactUnarchivedSchema = ContactReferenceSchema

export type ContactUnarchived = Static<typeof ContactUnarchivedSchema>

export const DeletedContactSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('contact', { description: 'always contact', examples: ['contact'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the contact which is given by Intercom.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier for the contact which is provided by the Client. `null` for permanently deleted contacts.',
          examples: ['70'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: "The contact's email address. `null` for permanently deleted contacts.",
          examples: ['joe@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('lead')], {
        description: 'The role of the contact.',
        examples: ['user'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('archived'),
          Type.Literal('blocked'),
          Type.Literal('merged'),
          Type.Literal('pending_deletion'),
          Type.Literal('permanently_deleted'),
        ],
        { description: 'Why the contact is no longer active.', examples: ['archived'] },
      ),
    ),
    merged_into_id: Type.Optional(
      Type.String({
        description:
          'The id of the contact this one was merged into. Present only when `status` is `merged`.',
        examples: ['5ba682d23d7cf92bef87bfd9'],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'The time the contact record was last updated as a UNIX timestamp. This is a last-modified time, not a deletion time.',
        examples: [1756636800],
      }),
    ),
  },
  {
    ref: 'deleted_contact',
    description:
      'A contact that is no longer active, returned by the list deleted contacts endpoint.',
  },
)

export type DeletedContact = Static<typeof DeletedContactSchema>

export const DeletedContactListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('list', { description: 'Always list', examples: ['list'] })),
    data: Type.Optional(
      Type.Array(DeletedContactSchema, {
        description: 'The list of deleted contact objects.',
        examples: [
          [
            {
              type: 'contact',
              id: '5ba682d23d7cf92bef87bfd4',
              external_id: '70',
              email: 'joe@example.com',
              role: 'user',
              status: 'archived',
              updated_at: 1756636800,
            },
          ],
        ],
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description: 'A count of the total number of deleted contacts.',
        examples: [100],
      }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
          page: Type.Optional(Type.Integer({ examples: [1] })),
          per_page: Type.Optional(Type.Integer({ examples: [10] })),
          total_pages: Type.Optional(Type.Integer({ examples: [1] })),
        },
        {
          description: 'Offset-based pagination metadata.',
          examples: [{ type: 'pages', page: 1, per_page: 10, total_pages: 1 }],
        },
      ),
    ),
  },
  { ref: 'deleted_contact_list', description: 'A paginated list of deleted contacts.' },
)

export type DeletedContactList = Static<typeof DeletedContactListSchema>

export const ContactBlockedSchema = ContactReferenceSchema

export type ContactBlocked = Static<typeof ContactBlockedSchema>

export const ContentBulkActionRequestSchema = Type.Object(
  {
    action: Type.Union(
      [
        Type.Literal('publish'),
        Type.Literal('unpublish'),
        Type.Literal('delete'),
        Type.Literal('set_availability'),
        Type.Literal('set_audience'),
        Type.Literal('update_tags'),
      ],
      {
        description:
          'The bulk action to perform. Allowed `content_ids[].type` values vary per action:\n  * `publish`, `unpublish`: `article_content`\n  * `delete`: `article_content`, `content_snippet`, `file_source_content`, `internal_article`\n  * `set_availability`, `set_audience`: `article_content`, `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n  * `update_tags`: `article` (the parent Article id, not `article_content`), `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n',
        examples: ['publish'],
      },
    ),
    content_ids: Type.Array(
      Type.Object({
        type: Type.Union(
          [
            Type.Literal('article'),
            Type.Literal('article_content'),
            Type.Literal('content_snippet'),
            Type.Literal('external_content'),
            Type.Literal('file_source_content'),
            Type.Literal('internal_article'),
          ],
          { examples: ['article_content'] },
        ),
        id: Type.String({ examples: ['12345678'] }),
      }),
      { maxItems: 1000, description: 'Up to 1,000 content items to apply the action to.' },
    ),
    availability: Type.Optional(
      Type.Object(
        {
          ai_agent: Type.Optional(
            Type.Boolean({ description: 'Toggle Fin AI Agent availability.' }),
          ),
          copilot: Type.Optional(Type.Boolean({ description: 'Toggle Copilot availability.' })),
          sales_agent: Type.Optional(
            Type.Boolean({ description: 'Toggle Sales Agent availability.' }),
          ),
        },
        {
          description:
            'Required when `action` is `set_availability`. Each field is optional — only the\nproperties present in the request are toggled.\n',
        },
      ),
    ),
    audience: Type.Optional(
      Type.Object(
        {
          add_segment_ids: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'Segment IDs to assign to the selected content.',
              examples: [[100]],
            }),
          ),
          remove_segment_ids: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'Segment IDs to remove from the selected content.',
              examples: [[200]],
            }),
          ),
          remove_all: Type.Optional(
            Type.Boolean({
              description: 'When `true`, removes all segments from the selected content.',
              examples: [false],
            }),
          ),
        },
        { description: 'Required when `action` is `set_audience`. Manages segment membership.' },
      ),
    ),
    tags: Type.Optional(
      Type.Object(
        {
          add_tag_ids: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'Tag IDs to apply to the selected content.',
              examples: [[100]],
            }),
          ),
          remove_tag_ids: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'Tag IDs to remove from the selected content.',
              examples: [[200]],
            }),
          ),
        },
        {
          description:
            'Required when `action` is `update_tags`. Applies and/or removes existing tags.\nSupply at least one of `add_tag_ids` / `remove_tag_ids`. At most 100 distinct tag IDs\nmay be supplied across `add_tag_ids` and `remove_tag_ids` combined. Tag IDs must\nreference existing, non-archived tags; exceeding the limit or referencing unknown or\narchived IDs is rejected with `parameter_invalid` (HTTP 422).\n',
        },
      ),
    ),
  },
  { ref: 'content_bulk_action_request' },
)

export type ContentBulkActionRequest = Static<typeof ContentBulkActionRequestSchema>

export const ContentBulkActionResponseSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['content_bulk_action'] })),
    status: Type.Optional(Type.String({ examples: ['queued'] })),
  },
  {
    ref: 'content_bulk_action_response',
    description:
      'Phase 1 envelope returned immediately after the request is enqueued. A future\nPreview release will replace this with a polling-friendly job resource that\nsurfaces progress and per-item results (updated, unchanged, skipped, failed).\n',
  },
)

export type ContentBulkActionResponse = Static<typeof ContentBulkActionResponseSchema>

export const ContentImportSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('content_import_source', {
        description: 'Always content_import_source',
        examples: ['content_import_source'],
        default: 'content_import_source',
      }),
    ),
    id: Type.Integer({
      description:
        'The unique identifier for the content import source which is given by Intercom.',
      examples: [1234],
    }),
    last_synced_at: Type.Integer({
      description: 'The time when the content import source was last synced.',
      examples: [1672928610],
    }),
    sync_behavior: Type.Union(
      [Type.Literal('api'), Type.Literal('automatic'), Type.Literal('manual')],
      {
        description:
          'If you intend to create or update External Pages via the API, this should be set to `api`.',
        examples: ['api'],
      },
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('active'), Type.Literal('deactivated'), Type.Literal('deletion_in_progress')],
        {
          description:
            'The status of the content import source. A source that is being deleted has the status `deletion_in_progress`.',
          examples: ['active'],
          default: 'active',
        },
      ),
    ),
    url: Type.String({
      description: 'The URL of the root of the external source.',
      examples: ['https://help.example.com/'],
    }),
    created_at: Type.Integer({
      description: 'The time when the content import source was created.',
      examples: [1672928359],
    }),
    updated_at: Type.Integer({
      description: 'The time when the content import source was last updated.',
      examples: [1672928610],
    }),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The unique identifiers for the audiences associated with this content import source.',
          examples: [[5678]],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'content_import_source',
    description: 'An external source for External Pages that you add to your Fin Content Library.',
  },
)

export type ContentImportSource = Static<typeof ContentImportSourceSchema>

export const ContentImportSourcesListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({
        description:
          'A count of the total number of content import sources, including deleted ones that the list leaves out.',
        examples: [1],
      }),
    ),
    data: Type.Optional(
      Type.Array(ContentImportSourceSchema, {
        description: 'An array of Content Import Source objects',
      }),
    ),
  },
  {
    ref: 'content_import_sources_list',
    description: 'This will return a list of the content import sources for the App.',
  },
)

export type ContentImportSourcesList = Static<typeof ContentImportSourcesListSchema>

export const ContentSnippetSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "String representing the object's type. Always has the value `content_snippet`.",
        examples: ['content_snippet'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the content snippet.',
        examples: ['123'],
      }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The title of the content snippet.',
          examples: ['How to reset your password'],
        }),
        Type.Null(),
      ]),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the content snippet.', examples: ['en'] }),
    ),
    json_blocks: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'The content blocks that make up the body of the snippet. In responses, the blocks are returned as a JSON-encoded string rather than as an array.',
        examples: [
          [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        ],
      }),
    ),
    body_markdown: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The body of the content snippet in markdown.',
          examples: ['Navigate to Settings \\> Security \\> Reset password.\n'],
        }),
        Type.Null(),
      ]),
    ),
    chatbot_availability: Type.Optional(
      Type.Integer({
        description: 'Deprecated. Use ai_chatbot_availability instead.',
        examples: [2],
        deprecated: true,
      }),
    ),
    copilot_availability: Type.Optional(
      Type.Integer({
        description: 'Deprecated. Use ai_copilot_availability instead.',
        examples: [2],
        deprecated: true,
      }),
    ),
    ai_chatbot_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the content snippet is available for AI Chatbot (Fin).',
        examples: [true],
      }),
    ),
    ai_copilot_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the content snippet is available for AI Copilot.',
        examples: [true],
      }),
    ),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the content snippet is available for AI Sales Agent.',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the snippet was created as a UNIX timestamp.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the snippet was last updated as a UNIX timestamp.',
        examples: [1663597223],
      }),
    ),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The list of audience IDs this content snippet is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'content_snippet',
    description: 'A content snippet is a reusable piece of content for your AI agent and Copilot.',
  },
)

export type ContentSnippet = Static<typeof ContentSnippetSchema>

export const ContentSnippetListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('list', { examples: ['list'] })),
    data: Type.Optional(
      Type.Array(ContentSnippetSchema, { description: 'An array of content snippet objects.' }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of content snippets.', examples: [1] }),
    ),
    page: Type.Optional(Type.Integer({ description: 'The current page number.', examples: [1] })),
    per_page: Type.Optional(
      Type.Integer({ description: 'The number of results per page.', examples: [50] }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages.', examples: [1] }),
    ),
  },
  { ref: 'content_snippet_list', description: 'A paginated list of content snippets.' },
)

export type ContentSnippetList = Static<typeof ContentSnippetListSchema>

export const ContentSnippetCreateRequestSchema = Type.Object(
  {
    title: Type.String({
      maxLength: 255,
      description:
        'The title of the content snippet. The API accepts a missing, `null` or empty title.',
      examples: ['How to reset your password'],
    }),
    json_blocks: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
        examples: [
          [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        ],
      }),
    ),
    body_markdown: Type.Optional(
      Type.String({
        description:
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
        examples: ['# Hello\n\nSome content.\n'],
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'The locale of the content snippet. Defaults to `en`.',
        examples: ['en'],
        default: 'en',
      }),
    ),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The list of audience IDs to target this content snippet to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
    ai_chatbot_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the content snippet should be available for AI Chatbot (Fin). Defaults to true.',
        examples: [true],
        default: true,
      }),
    ),
    ai_copilot_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the content snippet should be available for AI Copilot. Defaults to true.',
        examples: [true],
        default: true,
      }),
    ),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the content snippet should be available for AI Sales Agent. Defaults to true.',
        examples: [true],
        default: true,
      }),
    ),
  },
  {
    ref: 'content_snippet_create_request',
    description:
      'The request payload for creating a content snippet. You can provide either `json_blocks` or `body_markdown` for the snippet content — they are mutually exclusive. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.',
  },
)

export type ContentSnippetCreateRequest = Static<typeof ContentSnippetCreateRequestSchema>

export const ContentSnippetUpdateRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title of the content snippet.',
        examples: ['How to reset your password'],
      }),
    ),
    json_blocks: Type.Optional(
      Type.Array(Type.Object({}), {
        description:
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
        examples: [
          [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        ],
      }),
    ),
    body_markdown: Type.Optional(
      Type.String({
        description:
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
        examples: ['## Updated heading\n\nNew content.\n'],
      }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the content snippet.', examples: ['en'] }),
    ),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
    ai_chatbot_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the content snippet should be available for AI Chatbot (Fin).',
        examples: [true],
      }),
    ),
    ai_copilot_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the content snippet should be available for AI Copilot.',
        examples: [true],
      }),
    ),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the content snippet should be available for AI Sales Agent.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'content_snippet_update_request',
    description:
      'The request payload for updating a content snippet. All fields are optional — only provided fields will be updated. `json_blocks` and `body_markdown` are mutually exclusive.',
  },
)

export type ContentSnippetUpdateRequest = Static<typeof ContentSnippetUpdateRequestSchema>

export const DynamicContentVariationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "String representing the object's type. Always has the value `dynamic_content_variation`.",
        examples: ['dynamic_content_variation'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the variation.', examples: ['456'] }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the variation.', examples: ['en'] }),
    ),
    brand_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier for the brand the variation applies to. `null` for a variation that applies to all brands.',
          examples: ['42'],
        }),
        Type.Null(),
      ]),
    ),
    text_content: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The value of an inline variation. `null` for block dynamic content.',
          examples: ['+1-555-0100'],
        }),
        Type.Null(),
      ]),
    ),
    json_blocks: Type.Optional(
      Type.Union([
        Type.Array(Type.Object({}), {
          description:
            'The content blocks of a block variation. `null` for inline dynamic content.',
          examples: [
            [{ type: 'paragraph', text: 'You can request a refund within 30 days of purchase.' }],
          ],
        }),
        Type.Null(),
      ]),
    ),
    intentionally_empty: Type.Optional(
      Type.Boolean({
        description:
          'Whether the variation is intentionally empty. An intentionally empty variation shows nothing instead of falling back to the default content, and has an empty `text_content` or `json_blocks`.',
        examples: [false],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the variation was created as a Unix timestamp.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the variation was last updated as a Unix timestamp.',
        examples: [1663597223],
      }),
    ),
  },
  {
    ref: 'dynamic_content_variation',
    description: 'The value of a dynamic content for one locale, and optionally one brand.',
  },
)

export type DynamicContentVariation = Static<typeof DynamicContentVariationSchema>

export const DynamicContentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "String representing the object's type. Always has the value `dynamic_content`.",
        examples: ['dynamic_content'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the dynamic content.',
        examples: ['123'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the dynamic content. Returned HTML-escaped, for example `&` as `&amp;`.',
        examples: ['Support phone number'],
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'The identifier that articles use to reference the dynamic content. Derived from the name when the dynamic content is created, and never changes.',
        examples: ['support-phone-number'],
      }),
    ),
    content_type: Type.Optional(
      Type.Union([Type.Literal('inline'), Type.Literal('block')], {
        description:
          'Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`).',
        examples: ['inline'],
      }),
    ),
    default_locale: Type.Optional(
      Type.String({
        description:
          "The locale whose variation is used when there's no variation for the requested locale.",
        examples: ['en'],
      }),
    ),
    variations: Type.Optional(
      Type.Array(DynamicContentVariationSchema, {
        description: 'The variations of the dynamic content.',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the dynamic content was created as a Unix timestamp.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the dynamic content was last updated as a Unix timestamp.',
        examples: [1663597223],
      }),
    ),
  },
  {
    ref: 'dynamic_content',
    description:
      'Dynamic content is a reusable piece of content that you can insert into Help Center articles. It holds one variation per locale, and optionally per brand.',
  },
)

export type DynamicContent = Static<typeof DynamicContentSchema>

export const DynamicContentListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('list', { examples: ['list'] })),
    data: Type.Optional(
      Type.Array(DynamicContentSchema, { description: 'An array of dynamic content objects.' }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of dynamic content.', examples: [1] }),
    ),
    page: Type.Optional(Type.Integer({ description: 'The current page number.', examples: [1] })),
    per_page: Type.Optional(
      Type.Integer({ description: 'The number of results per page.', examples: [50] }),
    ),
    total_pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages.', examples: [1] }),
    ),
  },
  { ref: 'dynamic_content_list', description: 'A paginated list of dynamic content.' },
)

export type DynamicContentList = Static<typeof DynamicContentListSchema>

export const DynamicContentVariationRequestSchema = Type.Object(
  {
    locale: Type.String({
      description: 'The locale of the variation. Each locale can appear once per brand.',
      examples: ['en'],
    }),
    brand_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier for the brand the variation applies to. Omit for a variation that applies to all brands.',
          examples: ['42'],
        }),
        Type.Null(),
      ]),
    ),
    text_content: Type.Optional(
      Type.String({ description: 'The value of an inline variation.', examples: ['+1-555-0100'] }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'The content of a block variation in HTML.',
        examples: ['<p>You can request a refund within 30 days of purchase.</p>'],
      }),
    ),
    intentionally_empty: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` to make the variation show nothing instead of falling back to the default content. Any `text_content` or `body` sent with it is ignored.',
        examples: [false],
        default: false,
      }),
    ),
  },
  {
    ref: 'dynamic_content_variation_request',
    description:
      'A variation of a dynamic content. Provide `text_content` for inline dynamic content, or `body` for block dynamic content.',
  },
)

export type DynamicContentVariationRequest = Static<typeof DynamicContentVariationRequestSchema>

export const DynamicContentCreateRequestSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 255,
      description: 'The name of the dynamic content. Must be unique in the workspace.',
      examples: ['Support phone number'],
    }),
    content_type: Type.Union([Type.Literal('inline'), Type.Literal('block')], {
      description:
        "Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`). Can't be changed later.",
      examples: ['inline'],
    }),
    default_locale: Type.String({
      description:
        "The locale whose variation is used when there's no variation for the requested locale. `variations` must include a variation for this locale that applies to all brands.",
      examples: ['en'],
    }),
    variations: Type.Array(DynamicContentVariationRequestSchema, {
      minItems: 1,
      description:
        'The variations of the dynamic content, one per locale and optionally per brand. Set `brand_id` on a variation to override the all-brands value for that brand. At least one is required.',
    }),
  },
  {
    ref: 'dynamic_content_create_request',
    description: 'The request payload for creating dynamic content.',
  },
)

export type DynamicContentCreateRequest = Static<typeof DynamicContentCreateRequestSchema>

export const DynamicContentUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
        examples: ['Support phone number'],
      }),
    ),
    default_locale: Type.Optional(
      Type.String({
        description:
          "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
        examples: ['en'],
      }),
    ),
    variations: Type.Optional(
      Type.Array(DynamicContentVariationRequestSchema, {
        minItems: 1,
        description:
          "The full set of variations. Existing variations that aren't included are deleted.",
      }),
    ),
  },
  {
    ref: 'dynamic_content_update_request',
    description:
      'The request payload for updating dynamic content. All fields are optional — only provided fields are updated.',
  },
)

export type DynamicContentUpdateRequest = Static<typeof DynamicContentUpdateRequestSchema>

export const ContentSearchArticleContentItemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('article_content', {
        description: 'Always `article_content`.',
        examples: ['article_content'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the article content.',
        examples: ['678'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The localized title of the article.',
        examples: ['Billing FAQ'],
      }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of this article content.', examples: ['en'] }),
    ),
  },
  {
    ref: 'content_search_article_content_item',
    description:
      'A single locale variant of a help center article returned from Knowledge Hub search.',
  },
)

export type ContentSearchArticleContentItem = Static<typeof ContentSearchArticleContentItemSchema>

export const ContentSearchArticleItemSchema = Type.Object(
  {
    type: Type.Literal('article', { description: 'Always `article`.', examples: ['article'] }),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the article.', examples: ['345'] }),
    ),
    title: Type.Optional(
      Type.String({ description: "The article's canonical title.", examples: ['Billing FAQ'] }),
    ),
    contents: Type.Optional(
      Type.Array(ContentSearchArticleContentItemSchema, {
        description: 'One entry per locale of the article.',
      }),
    ),
  },
  {
    ref: 'content_search_article_item',
    description:
      'A help center article result from Knowledge Hub search, with one nested `article_content` entry per locale.',
  },
)

export type ContentSearchArticleItem = Static<typeof ContentSearchArticleItemSchema>

export const ContentSearchDefaultItemSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('content_snippet'),
        Type.Literal('external_content'),
        Type.Literal('file_source_content'),
        Type.Literal('internal_article'),
      ],
      { description: 'The kind of content item.', examples: ['content_snippet'] },
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the content item.', examples: ['123'] }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The display title of the content item.',
        examples: ['Billing FAQ'],
      }),
    ),
  },
  {
    ref: 'content_search_default_item',
    description:
      'The flat result shape returned from Knowledge Hub search for content snippets, external pages, uploaded files, and internal articles.',
  },
)

export type ContentSearchDefaultItem = Static<typeof ContentSearchDefaultItemSchema>

export const ContentSearchResultSchema = Type.Union(
  [
    Type.Intersect([
      ContentSearchDefaultItemSchema,
      Type.Object({
        type: Type.Union([
          Type.Literal('content_snippet'),
          Type.Literal('external_content'),
          Type.Literal('file_source_content'),
          Type.Literal('internal_article'),
        ]),
      }),
    ]),
    Type.Intersect([
      ContentSearchArticleItemSchema,
      Type.Object({ type: Type.Literal('article') }),
    ]),
  ],
  {
    ref: 'content_search_result',
    description:
      'A single search result. The `type` field discriminates between the flat shape used for snippets, external pages, files, and internal articles, and the nested shape used for help center articles.',
  },
)

export type ContentSearchResult = Static<typeof ContentSearchResultSchema>

export const ContentSearchResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'Always `list`.', examples: ['list'] }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total number of results matching the query.', examples: [5] }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
          page: Type.Optional(
            Type.Integer({ description: 'The current page number.', examples: [1] }),
          ),
          per_page: Type.Optional(
            Type.Integer({ description: 'Number of results per page.', examples: [10] }),
          ),
          total_pages: Type.Optional(
            Type.Integer({ description: 'Total number of pages of results.', examples: [1] }),
          ),
          next: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'A link to the next page of results. Omitted when on the last page.',
              examples: ['https://api.intercom.io/content/search?query=billing&per_page=10&page=2'],
            }),
          ),
          prev: Type.Optional(
            Type.String({
              format: 'uri',
              description:
                'A link to the previous page of results. Omitted when on the first page.',
              examples: ['https://api.intercom.io/content/search?query=billing&per_page=10&page=1'],
            }),
          ),
        },
        { description: 'Pagination metadata, including links to neighbouring pages.' },
      ),
    ),
    data: Type.Optional(
      Type.Array(ContentSearchResultSchema, {
        description:
          "The list of matched content items. Each item's `type` field determines its shape.",
      }),
    ),
  },
  {
    ref: 'content_search_response',
    description: 'A paginated list of Knowledge Hub content results matching a search query.',
  },
)

export type ContentSearchResponse = Static<typeof ContentSearchResponseSchema>

export const ConversationRatingSchema = Type.Union([
  Type.Object(
    {
      rating: Type.Optional(
        Type.Integer({
          description: 'The rating, between 1 and 5, for the conversation.',
          examples: [5],
        }),
      ),
      remark: Type.Optional(
        Type.String({
          description: 'An optional field to add a remark to correspond to the number rating',
          examples: [''],
        }),
      ),
      created_at: Type.Optional(
        Type.Integer({
          description: 'The time the rating was requested in the conversation being rated.',
          examples: [1671028894],
        }),
      ),
      updated_at: Type.Optional(
        Type.Integer({
          description: 'The time the rating was last updated.',
          examples: [1671028894],
        }),
      ),
      contact: Type.Optional(ContactReferenceSchema),
      teammate: Type.Optional(
        Type.Union([
          Type.Object(
            {
              type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('admin'),
                    Type.Literal('team'),
                    Type.Literal('bot'),
                    Type.Literal('workflow'),
                  ],
                  {
                    description:
                      'The type of the rated actor. `workflow` when a workflow requested the rating and no teammate took part.',
                    examples: ['admin'],
                  },
                ),
              ),
              id: Type.Optional(
                Type.String({
                  description: 'The unique identifier for the rated actor.',
                  examples: ['123'],
                }),
              ),
            },
            { description: 'The teammate, bot or workflow the rating is attributed to.' },
          ),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'conversation_rating',
      description:
        'The Conversation Rating object which contains information on the rating and/or remark added by a Contact and the Admin assigned to the conversation.',
    },
  ),
  Type.Null(),
])

export type ConversationRating = Static<typeof ConversationRatingSchema>

export const ConversationSourceAuthorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The type of the author.', examples: ['admin'] }),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The id of the author.', examples: ['274'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the author.', examples: ['Jane Doe'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description: 'The email of the author.',
          examples: ['jane.doe@example.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'conversation_source_author',
    description: 'The author who started the conversation. Can be a Contact, Admin, or Bot.',
  },
)

export type ConversationSourceAuthor = Static<typeof ConversationSourceAuthorSchema>

export const PartAttachmentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The type of attachment', examples: ['upload'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the attachment', examples: ['example.png'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL of the attachment',
        examples: ['https://picsum.photos/200/300'],
      }),
    ),
    content_type: Type.Optional(
      Type.String({ description: 'The content type of the attachment', examples: ['image/png'] }),
    ),
    filesize: Type.Optional(
      Type.Integer({ description: 'The size of the attachment', examples: [100] }),
    ),
    width: Type.Optional(
      Type.Integer({ description: 'The width of the attachment', examples: [100] }),
    ),
    height: Type.Optional(
      Type.Integer({ description: 'The height of the attachment', examples: [100] }),
    ),
  },
  { ref: 'part_attachment', description: 'The file attached to a part' },
)

export type PartAttachment = Static<typeof PartAttachmentSchema>

export const EmailAddressHeaderSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The type of email address header', examples: ['from'] }),
    ),
    email_address: Type.Optional(
      Type.String({ description: 'The email address', examples: ['jdoe@example.com'] }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name associated with the email address',
          examples: ['Joe Example'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'email_address_header',
    description:
      'Contains data for an email address header for a conversation part that was sent as an email.',
  },
)

export type EmailAddressHeader = Static<typeof EmailAddressHeaderSchema>

export const SourceEmailMessageMetadataSchema = Type.Object(
  {
    message_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier for the email message as specified in the Message-ID header',
          examples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'],
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'The subject of the email',
        examples: ['Question about my order'],
      }),
    ),
    email_address_headers: Type.Optional(
      Type.Array(EmailAddressHeaderSchema, { description: 'A list of an email address headers.' }),
    ),
    history: Type.Optional(
      Type.String({
        description:
          'The HTML content of any quoted or forwarded email history from the initial inbound message',
        examples: [
          '<div><span>On Jan 28, wrote:</span><blockquote>Previous thread</blockquote></div>',
        ],
      }),
    ),
  },
  {
    ref: 'source_email_message_metadata',
    description: 'Contains metadata if the message was sent as an email',
  },
)

export type SourceEmailMessageMetadata = Static<typeof SourceEmailMessageMetadataSchema>

export const ConversationSourceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The origin of this conversation.', examples: ['email'] }),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The id of the source message.', examples: ['3'] }),
        Type.Null(),
      ]),
    ),
    delivered_as: Type.Optional(
      Type.String({
        description: 'How the conversation was initiated.',
        examples: ['operator_initiated'],
      }),
    ),
    recipients: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            type: Type.Optional(
              Type.String({
                description: 'The recipient type. One of `to`, `cc`, or `bcc`.',
                examples: ['to'],
              }),
            ),
            email: Type.Optional(
              Type.String({
                format: 'email',
                description: 'The recipient email address.',
                examples: ['user@example.com'],
              }),
            ),
            drop_reason: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The reason this recipient was dropped, if applicable.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              'The recipients of the source message. Only present for email conversations.',
          },
        ),
        Type.Null(),
      ]),
    ),
    reply_to: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            email: Type.Optional(
              Type.String({
                format: 'email',
                description: 'The Reply-To email address.',
                examples: ['replies@example.com'],
              }),
            ),
            name: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The display name associated with the Reply-To address.',
                  examples: ['Support Team'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              "The Reply-To header addresses of the source message, where a reply will be routed. Can differ from the sender's From address. Only present for email conversations.",
          },
        ),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'Optional. The message subject. For Twitter, this will show a generic message regarding why the subject is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        examples: [''],
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        examples: ['<p>Hey there!</p>'],
      }),
    ),
    author: Type.Optional(ConversationSourceAuthorSchema),
    attachments: Type.Optional(
      Type.Array(PartAttachmentSchema, { description: 'A list of attachments for the part.' }),
    ),
    url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL where the conversation was started. For Twitter, Email, and Bots, this will be blank.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    redacted: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the source message has been redacted. Only applicable for contact initiated messages.',
        examples: [false],
      }),
    ),
    email_message_metadata: Type.Optional(SourceEmailMessageMetadataSchema),
  },
  {
    ref: 'conversation_source',
    description:
      'The type of the conversation part that started this conversation. Can be Contact, Admin, Campaign, Automated or Operator initiated.',
  },
)

export type ConversationSource = Static<typeof ConversationSourceSchema>

export const ConversationContactsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('contact.list', { description: '', examples: ['contact.list'] }),
    ),
    contacts: Type.Optional(
      Type.Array(ContactReferenceSchema, {
        description:
          'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
      }),
    ),
  },
  {
    ref: 'conversation_contacts',
    description:
      'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
  },
)

export type ConversationContacts = Static<typeof ConversationContactsSchema>

export const ConversationTeammatesSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description: 'The type of the object - `admin.list`.',
          examples: ['admin.list'],
        }),
      ),
      admins: Type.Optional(
        Type.Array(ReferenceSchema, {
          description:
            'The list of teammates who participated in the conversation (wrote at least one conversation part).',
        }),
      ),
    },
    {
      ref: 'conversation_teammates',
      description:
        'The list of teammates who participated in the conversation (wrote at least one conversation part).',
    },
  ),
  Type.Null(),
])

export type ConversationTeammates = Static<typeof ConversationTeammatesSchema>

export const AiTopicSubtopicSchema = Type.Object(
  {
    topic_name: Type.Optional(
      Type.String({ description: 'The name of the AI-generated topic.', examples: ['Billing'] }),
    ),
    subtopic_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the AI-generated subtopic, if any.',
          examples: ['Payment Issues'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The id of the subtopic.', examples: [42] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ai_topic_subtopic',
    description:
      'A single AI-generated topic and subtopic classification for a conversation. Surfaced inside `custom_attributes` under the "AI Topic and Subtopic" key as an array of these objects. Requires the AI add-on; the key is omitted when the conversation has no classification.',
  },
)

export type AiTopicSubtopic = Static<typeof AiTopicSubtopicSchema>

export const CxScoreReasonSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the reason.', examples: ['Resolution speed'] }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value recorded for the reason.', examples: ['Fast'] }),
    ),
  },
  {
    ref: 'cx_score_reason',
    description:
      'A single reason behind a conversation\'s CX Score. Surfaced inside `custom_attributes` under the "CX Score reasons" key as an array of these objects.',
  },
)

export type CxScoreReason = Static<typeof CxScoreReasonSchema>

export const CustomObjectInstanceSchema = Type.Union([
  Type.Object(
    {
      id: Type.Optional(
        Type.String({
          description: 'The Intercom defined id representing the custom object instance.',
          examples: [16032025],
        }),
      ),
      external_id: Type.Optional(
        Type.String({
          description: 'The id you have defined for the custom object instance.',
          examples: ['0001d1c1e65a7a19e9f59ae2'],
        }),
      ),
      external_created_at: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The time when the Custom Object instance was created in the external system it originated from.',
            examples: [1571672154],
          }),
          Type.Null(),
        ]),
      ),
      external_updated_at: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The time when the Custom Object instance was last updated in the external system it originated from.',
            examples: [1571672154],
          }),
          Type.Null(),
        ]),
      ),
      created_at: Type.Optional(
        Type.Integer({
          description: 'The time the attribute was created as a UTC Unix timestamp',
          examples: [1671028894],
        }),
      ),
      updated_at: Type.Optional(
        Type.Integer({
          description: 'The time the attribute was last updated as a UTC Unix timestamp',
          examples: [1671028894],
        }),
      ),
      type: Type.Optional(
        Type.String({
          description:
            'The identifier of the custom object type that defines the structure of the custom object instance.',
          examples: ['Order'],
        }),
      ),
      custom_attributes: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Union([Type.String(), Type.Null()]),
            Type.Integer(),
            Type.Number(),
            Type.Boolean(),
            Type.Object({}),
          ]),
          {
            description:
              'The custom attributes you have set on the custom object instance.\n\nEach value is returned with the type of the attribute it is set on: a string, integer, number or boolean, or `null` when the attribute is unset. A list attribute returns the label of the selected option. A reference attribute returns an object holding the referenced records, under `contacts` for a contact reference, `conversations` for a conversation reference, or `instances` for a reference to another custom object type.',
            examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
          },
        ),
      ),
    },
    {
      ref: 'custom_object_instance',
      description:
        'A Custom Object Instance represents an instance of a custom object type. This allows you to create and set custom attributes to store data about your customers that is not already captured by Intercom. The parent object includes recommended default attributes and you can add your own custom attributes.',
    },
  ),
  Type.Null(),
])

export type CustomObjectInstance = Static<typeof CustomObjectInstanceSchema>

export const CustomObjectInstanceListSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['order.list'] })),
    instances: Type.Optional(
      Type.Array(CustomObjectInstanceSchema, {
        description:
          'The list of associated custom object instances for a given reference attribute on the parent object.',
      }),
    ),
  },
  {
    ref: 'custom_object_instance_list',
    description:
      'The list of associated custom object instances for a given reference attribute on the parent object.',
  },
)

export type CustomObjectInstanceList = Static<typeof CustomObjectInstanceListSchema>

export const CustomAttributesSchema = Type.Object(
  {
    'AI Topic and Subtopic': Type.Optional(
      Type.Array(AiTopicSubtopicSchema, {
        description:
          'Read-only AI Insights classification of the conversation. Present only with the AI add-on; omitted when the conversation has no classification.',
        examples: [[{ topic_name: 'Billing', subtopic_name: 'Payment Issues', id: 42 }]],
        readOnly: true,
      }),
    ),
    'CX Score reasons': Type.Optional(
      Type.Array(CxScoreReasonSchema, {
        description:
          "Read-only reasons behind the conversation's CX Score. Intercom generates this attribute, so it cannot be set. Omitted when the conversation has no CX Score reasons.",
        examples: [[{ name: 'Resolution speed', value: 'Fast' }]],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'custom_attributes',
    additionalProperties: Type.Union([
      Type.String(),
      Type.Integer(),
      Type.Number(),
      Type.Boolean(),
      DatetimeSchema,
      CustomObjectInstanceListSchema,
    ]),
    description:
      'An object containing the custom attributes on a conversation as key-value pairs. For relationship attributes the value is a list of custom object instance models. System-defined attributes such as "AI Topic and Subtopic", "CX Score rating", "CX Score explanation" and "CX Score reasons" may also be included.',
    examples: [
      {
        paid_subscriber: true,
        monthly_spend: 155.5,
        team_mates: 9,
        start_date_iso8601: '2023-03-04T09:46:14Z',
        end_date_timestamp: 1677923174,
        'CX Score rating': 4,
        'CX Score explanation':
          'The conversation was resolved quickly and the customer expressed satisfaction with the outcome.',
        'AI Topic and Subtopic': [
          { topic_name: 'Billing', subtopic_name: 'Payment Issues', id: 42 },
        ],
        'CX Score reasons': [{ name: 'Resolution speed', value: 'Fast' }],
      },
    ],
  },
)

export type CustomAttributes = Static<typeof CustomAttributesSchema>

export const ConversationFirstContactReplySchema = Type.Union([
  Type.Object(
    {
      created_at: Type.Optional(Type.Integer({ description: '', examples: [1663597223] })),
      type: Type.Optional(Type.String({ description: '', examples: ['conversation'] })),
      url: Type.Optional(
        Type.Union([
          Type.String({ description: '', examples: ['https://developers.intercom.com/'] }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'conversation_first_contact_reply',
      description:
        'An object containing information on the first users message. For a contact initiated message this will represent the users original message.',
    },
  ),
  Type.Null(),
])

export type ConversationFirstContactReply = Static<typeof ConversationFirstContactReplySchema>

export const SlaAppliedSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({ description: 'object type', examples: ['conversation_sla_summary'] }),
      ),
      sla_name: Type.Optional(
        Type.String({
          description: 'The name of the SLA as given by the teammate when it was created.',
          examples: [''],
        }),
      ),
      sla_status: Type.Optional(
        Type.Union(
          [
            Type.Literal('hit'),
            Type.Literal('missed'),
            Type.Literal('canceled'),
            Type.Literal('active'),
          ],
          {
            description:
              'SLA statuses:\n            - `hit`: If there’s at least one hit event in the underlying sla_events table, and no “missed” or “canceled” events for the conversation.\n            - `missed`: If there are any missed sla_events for the conversation and no canceled events. If there’s even a single missed sla event, the status will always be missed. A missed status is not applied when the SLA expires, only the next time a teammate replies.\n            - `active`: An SLA has been applied to a conversation, but has not yet been fulfilled. SLA status is active only if there are no “hit, “missed”, or “canceled” events.',
            examples: ['hit'],
          },
        ),
      ),
    },
    {
      ref: 'sla_applied',
      description:
        'The SLA Applied object contains the details for which SLA has been applied to this conversation.\nImportant: if there are any canceled sla_events for the conversation - meaning an SLA has been manually removed from a conversation, the sla_status will always be returned as null.\n',
    },
  ),
  Type.Null(),
])

export type SlaApplied = Static<typeof SlaAppliedSchema>

export const ConversationResponseTimeSchema = Type.Object(
  {
    team_id: Type.Optional(
      Type.Integer({ description: 'Id of the assigned team.', examples: [100] }),
    ),
    team_name: Type.Optional(
      Type.String({
        description:
          'Name of the assigned Team, null if team does not exist, Unassigned if no team is assigned.',
        examples: ['Team One'],
      }),
    ),
    response_time: Type.Optional(
      Type.Integer({
        description: 'First response time of assigned team in seconds.',
        examples: [2310],
      }),
    ),
  },
  {
    ref: 'conversation_response_time',
    description: 'Details of first response time of assigned team in seconds.',
  },
)

export type ConversationResponseTime = Static<typeof ConversationResponseTimeSchema>

export const ConversationStatisticsSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(Type.String({ description: '', examples: ['conversation_statistics'] })),
      time_to_assignment: Type.Optional(
        Type.Integer({
          description: 'Duration until last assignment before first admin reply. In seconds.',
          examples: [2310],
        }),
      ),
      time_to_admin_reply: Type.Optional(
        Type.Integer({
          description:
            'Duration until first admin reply. Subtracts out of business hours. In seconds.',
          examples: [2310],
        }),
      ),
      time_to_first_close: Type.Optional(
        Type.Integer({
          description:
            'Duration until conversation was closed first time. Subtracts out of business hours. In seconds.',
          examples: [2310],
        }),
      ),
      time_to_last_close: Type.Optional(
        Type.Integer({
          description:
            'Duration until conversation was closed last time. Subtracts out of business hours. In seconds.',
          examples: [2310],
        }),
      ),
      median_time_to_reply: Type.Optional(
        Type.Integer({
          description:
            'Median based on all admin replies after a contact reply. Subtracts out of business hours. In seconds.',
          examples: [2310],
        }),
      ),
      first_contact_reply_at: Type.Optional(
        Type.Integer({
          description: 'Time of first text conversation part from a contact.',
          examples: [1663597233],
        }),
      ),
      first_assignment_at: Type.Optional(
        Type.Integer({
          description: 'Time of first assignment after first_contact_reply_at.',
          examples: [1663597233],
        }),
      ),
      first_admin_reply_at: Type.Optional(
        Type.Integer({
          description: 'Time of first admin reply after first_contact_reply_at.',
          examples: [1663597233],
        }),
      ),
      first_close_at: Type.Optional(
        Type.Integer({
          description: 'Time of first close after first_contact_reply_at.',
          examples: [1663597233],
        }),
      ),
      last_assignment_at: Type.Optional(
        Type.Integer({
          description: 'Time of last assignment after first_contact_reply_at.',
          examples: [1663597233],
        }),
      ),
      last_assignment_admin_reply_at: Type.Optional(
        Type.Integer({
          description: 'Time of first admin reply since most recent assignment.',
          examples: [1663597233],
        }),
      ),
      last_contact_reply_at: Type.Optional(
        Type.Integer({
          description: 'Time of the last conversation part from a contact.',
          examples: [1663597233],
        }),
      ),
      last_admin_reply_at: Type.Optional(
        Type.Integer({
          description: 'Time of the last conversation part from an admin.',
          examples: [1663597233],
        }),
      ),
      last_close_at: Type.Optional(
        Type.Integer({
          description: 'Time of the last conversation close.',
          examples: [1663597233],
        }),
      ),
      last_closed_by_id: Type.Optional(
        Type.String({
          description:
            'The last admin who closed the conversation. Returns a reference to an Admin object.',
          examples: ['c3po'],
        }),
      ),
      count_reopens: Type.Optional(
        Type.Integer({
          description: 'Number of reopens after first_contact_reply_at.',
          examples: [1],
        }),
      ),
      count_assignments: Type.Optional(
        Type.Integer({
          description: 'Number of assignments after first_contact_reply_at.',
          examples: [1],
        }),
      ),
      count_conversation_parts: Type.Optional(
        Type.Integer({ description: 'Total number of conversation parts.', examples: [1] }),
      ),
      assigned_team_first_response_time: Type.Optional(
        Type.Array(ConversationResponseTimeSchema, {
          description: 'An array of conversation response time objects',
        }),
      ),
      assigned_team_first_response_time_in_office_hours: Type.Optional(
        Type.Array(ConversationResponseTimeSchema, {
          description: 'An array of conversation response time objects within office hours',
        }),
      ),
      handling_time: Type.Optional(
        Type.Integer({
          description: 'Time from conversation assignment to conversation close in seconds.',
          examples: [2310],
        }),
      ),
      adjusted_handling_time: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Adjusted handling time for conversation in seconds. This is the active handling time excluding idle periods when teammates are not actively working on the conversation.',
            examples: [1800],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'conversation_statistics',
      description:
        'A Statistics object containing all information required for reporting, with timestamps and calculated metrics.',
    },
  ),
  Type.Null(),
])

export type ConversationStatistics = Static<typeof ConversationStatisticsSchema>

export const LinkedObjectSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('ticket'), Type.Literal('conversation')], {
        description: 'ticket or conversation',
        examples: ['ticket'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the linked object', examples: ['7583'] }),
    ),
    category: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('Customer'), Type.Literal('Back-office'), Type.Literal('Tracker')],
          { description: 'Category of the Linked Ticket Object.', examples: ['Customer'] },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'linked_object', description: 'A linked conversation or ticket.' },
)

export type LinkedObject = Static<typeof LinkedObjectSchema>

export const LinkedObjectListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('list', { description: 'Always list.', examples: ['list'] })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of linked objects.', examples: [100] }),
    ),
    has_more: Type.Optional(
      Type.Boolean({
        description: 'Whether or not there are more linked objects than returned.',
        examples: [false],
      }),
    ),
    data: Type.Optional(
      Type.Array(LinkedObjectSchema, {
        description: 'An array containing the linked conversations and linked tickets.',
      }),
    ),
  },
  {
    ref: 'linked_object_list',
    description:
      'An object containing metadata about linked conversations and linked tickets. Up to 1000 can be returned.',
  },
)

export type LinkedObjectList = Static<typeof LinkedObjectListSchema>

export const ConversationChannelSchema = Type.Object(
  {
    initial: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The channel through which the conversation was originally initiated. Possible values include `messenger`, `zendesk_sunshine`, `zendesk_ticket`, `twitter`, `email`. Returns `null` if channel data is unavailable.',
          examples: ['messenger'],
        }),
        Type.Null(),
      ]),
    ),
    current: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The current channel of the conversation. May differ from `initial` if the conversation was migrated between channels. Returns `null` if channel data is unavailable.',
          examples: ['messenger'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'conversation_channel',
    description:
      'The channel through which a conversation was originally initiated and its current channel.',
  },
)

export type ConversationChannel = Static<typeof ConversationChannelSchema>

export const FileAttributeSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ examples: ['upload'] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the file', examples: ['Screenshot.png'] }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The url of the file. This is a temporary URL and will expire after 30 minutes.',
        examples: ['https://intercom-attachments-1.com/.../Screenshot.png'],
      }),
    ),
    content_type: Type.Optional(
      Type.String({ description: 'The type of file', examples: ['image/png'] }),
    ),
    filesize: Type.Optional(
      Type.Integer({ description: 'The size of the file in bytes', examples: [11308309] }),
    ),
    width: Type.Optional(
      Type.Integer({
        description: 'The width of the file in pixels, if applicable',
        examples: [3024],
      }),
    ),
    height: Type.Optional(
      Type.Integer({
        description: 'The height of the file in pixels, if applicable',
        examples: [1964],
      }),
    ),
  },
  {
    ref: 'file_attribute',
    description: 'The value describing a file upload set for a custom attribute',
  },
)

export type FileAttribute = Static<typeof FileAttributeSchema>

export const ConversationExternalReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'The type of external system the reference points to. Possible values include `zendesk_ticket`, `zendesk_sunshine_conversation`, `salesforce_case`, `salesforce_in_app_message_conversation`, `freshdesk_ticket`, `freshchat_conversation`, `hubspot_conversation`, `custom_helpdesk_conversation`, `api_conversation`.',
        examples: ['zendesk_ticket'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The identifier of the record in the external system. Always serialized as a string, since some external IDs exceed 32-bit integer range.',
        examples: ['3633338'],
      }),
    ),
  },
  {
    ref: 'conversation_external_reference',
    description:
      'A reference linking a conversation to a record in an external helpdesk or CRM system, surfaced for Fin Standalone workspaces.',
  },
)

export type ConversationExternalReference = Static<typeof ConversationExternalReferenceSchema>

export const ConversationMonitorEvaluationSchema = Type.Object(
  {
    monitor_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the monitor that produced this evaluation.',
        examples: ['12345'],
      }),
    ),
    monitor_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the monitor at the time of evaluation. Null if the monitor has since been deleted.',
          examples: ['Customer complaint handling'],
        }),
        Type.Null(),
      ]),
    ),
    monitor_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The type of the monitor. Null if the monitor has since been deleted.',
          examples: ['prompt'],
        }),
        Type.Null(),
      ]),
    ),
    result: Type.Optional(
      Type.String({
        description:
          "The evaluation outcome reported by the monitor: `included` (the conversation matches the monitor's criteria), `excluded`, `error` or `awaiting_async_data`.",
        examples: ['included'],
      }),
    ),
    explanation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The reasoning provided by the monitor for its result. May be null if no reasoning was generated.',
          examples: ['The customer mentioned wanting a refund without resolution.'],
        }),
        Type.Null(),
      ]),
    ),
    evaluated_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The time the monitor evaluated this conversation. Null in the rare case the underlying record's timestamp is not yet set.",
          examples: [1719493065],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'conversation_monitor_evaluation',
    description:
      'A QA monitor evaluation of this conversation. Returned in the `monitor_evaluations` array on conversation responses when `include_monitors=true` is passed.',
  },
)

export type ConversationMonitorEvaluation = Static<typeof ConversationMonitorEvaluationSchema>

export const ConversationScorecardReviewedTeammateSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('ai'), Type.Literal('admin')], {
        description:
          'The kind of reviewee. `ai` if the conversation was handled by Fin or scored without a specific teammate; `admin` if a specific teammate was reviewed.',
        examples: ['admin'],
      }),
    ),
    admin_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The id of the admin who was reviewed. Present only when `type` is `admin`.',
          examples: ['991267715'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'conversation_scorecard_reviewed_teammate',
    description:
      'The teammate (or AI agent) whose handling of the conversation was reviewed by this scorecard.',
  },
)

export type ConversationScorecardReviewedTeammate = Static<
  typeof ConversationScorecardReviewedTeammateSchema
>

export const ConversationScorecardReviewerSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([Type.Literal('ai'), Type.Literal('admin')], {
          description:
            'The kind of reviewer. `ai` if the review is assigned to Fin; `admin` if it is assigned to a teammate.',
          examples: ['admin'],
        }),
      ),
      admin_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The id of the admin the review is assigned to. Present only when `type` is `admin`.',
            examples: ['884120017'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'conversation_scorecard_reviewer',
      description:
        'Who the review of this scorecard is assigned to. `ai` when it is assigned to Fin; `admin` when it is assigned to a teammate. Null when no review exists for this scorecard or the review is unassigned.',
    },
  ),
  Type.Null(),
])

export type ConversationScorecardReviewer = Static<typeof ConversationScorecardReviewerSchema>

export const ConversationScorecardSubmittedBySchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([Type.Literal('ai'), Type.Literal('admin')], {
          description:
            'The kind of submitter. `ai` if Fin submitted the review; `admin` if a teammate did.',
          examples: ['admin'],
        }),
      ),
      admin_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The id of the admin who submitted the review. Present only when `type` is `admin`.',
            examples: ['884120017'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'conversation_scorecard_submitted_by',
      description:
        'Who last submitted the review of this scorecard, which can differ from the `reviewer` it is assigned to. `ai` when Fin submitted it; `admin` when a teammate did. Null while the review is unreviewed or when no review exists for this scorecard.',
    },
  ),
  Type.Null(),
])

export type ConversationScorecardSubmittedBy = Static<typeof ConversationScorecardSubmittedBySchema>

export const ConversationScorecardRevisedBySchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([Type.Literal('ai'), Type.Literal('admin')], {
          description:
            'The kind of reviser. `ai` if Fin changed the review; `admin` if a teammate did.',
          examples: ['admin'],
        }),
      ),
      admin_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The id of the admin who last changed the review. Present only when `type` is `admin`.',
            examples: ['884120017'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'conversation_scorecard_revised_by',
      description:
        'Who last changed the review of this scorecard after it was submitted. `ai` when Fin made the change; `admin` when a teammate did. Null while the review is unreviewed, when it has not been changed since it was submitted, or when no review exists for this scorecard.',
    },
  ),
  Type.Null(),
])

export type ConversationScorecardRevisedBy = Static<typeof ConversationScorecardRevisedBySchema>

export const ConversationScorecardNoteAuthorSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Union([Type.Literal('ai'), Type.Literal('admin')], {
          description:
            'The kind of author. `admin` when a teammate wrote the note; `ai` when Fin did.',
          examples: ['admin'],
        }),
      ),
      admin_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The id of the admin who wrote the note. Present only when `type` is `admin`.',
            examples: ['884120017'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'conversation_scorecard_note_author',
      description:
        'Who wrote the note. Null when the teammate who wrote it has since been deleted.',
    },
  ),
  Type.Null(),
])

export type ConversationScorecardNoteAuthor = Static<typeof ConversationScorecardNoteAuthorSchema>

export const ConversationScorecardNoteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The id of the note.', examples: ['9001'] })),
    created_at: Type.Optional(
      Type.Integer({ description: 'The time the note was created.', examples: [1734537900] }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'The time the note was last edited. Equal to `created_at` when the note has never been edited.',
        examples: [1734537900],
      }),
    ),
    author: Type.Optional(ConversationScorecardNoteAuthorSchema),
    body: Type.Optional(
      Type.String({
        description:
          'The text of the note exactly as the teammate entered it. Plain text; it is not rendered as HTML.',
        examples: ['Great empathy in the second reply.'],
      }),
    ),
  },
  {
    ref: 'conversation_scorecard_note',
    description: 'A note a teammate left on the QA review of this scorecard.',
  },
)

export type ConversationScorecardNote = Static<typeof ConversationScorecardNoteSchema>

export const ConversationScorecardEvaluatorReasonSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: "The name of the reason. Null if the reason's name could not be resolved.",
          examples: ['Clear and concise'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'conversation_scorecard_evaluator_reason',
    description: "A single structured reason assigned to an evaluator's result.",
  },
)

export type ConversationScorecardEvaluatorReason = Static<
  typeof ConversationScorecardEvaluatorReasonSchema
>

export const ConversationScorecardEvaluatorResultSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The evaluator's selected value (typically a label such as `pass`, `fail`, or a category identifier).",
          examples: ['pass'],
        }),
        Type.Null(),
      ]),
    ),
    value_label: Type.Optional(
      Type.String({
        description:
          'The label of the rating option matching `value` (for example `Needs improvement`). Omitted when the label could not be resolved.',
        examples: ['Pass'],
      }),
    ),
    source: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The origin of the result (for example, `ai` or `human`).',
          examples: ['ai'],
        }),
        Type.Null(),
      ]),
    ),
    reasoning: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A free-text explanation of the result.',
          examples: ['The agent acknowledged the issue and resolved it within the same response.'],
        }),
        Type.Null(),
      ]),
    ),
    reason_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Identifiers for structured reasons assigned to the result, if any.',
          examples: [['101', '102']],
        }),
        Type.Null(),
      ]),
    ),
    reasons: Type.Optional(
      Type.Array(ConversationScorecardEvaluatorReasonSchema, {
        description:
          'The structured reasons chosen for this result. Omitted when none were chosen.',
        examples: [[{ name: 'Clear and concise' }, { name: 'Empathetic tone' }]],
      }),
    ),
    other_text: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Free-text entered by the reviewer to supplement or stand in for the structured `reason_ids` — typically captured when the reviewer selects an "Other" option or adds a custom note. Null when not provided.',
          examples: [
            'Agent acknowledged the issue but missed the follow-up question about billing.',
          ],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'conversation_scorecard_evaluator_result',
    description: 'The outcome of a single evaluator within a scorecard.',
  },
)

export type ConversationScorecardEvaluatorResult = Static<
  typeof ConversationScorecardEvaluatorResultSchema
>

export const ConversationScorecardEvaluatorSchema = Type.Object(
  {
    evaluator_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the evaluator (criterion) within the scorecard.',
        examples: ['54321'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The name of the evaluator (criterion). Null if the evaluator's name could not be resolved.",
          examples: ['Tone of voice'],
        }),
        Type.Null(),
      ]),
    ),
    result: Type.Optional(Type.Union([ConversationScorecardEvaluatorResultSchema, Type.Null()])),
  },
  {
    ref: 'conversation_scorecard_evaluator',
    description:
      'A single evaluator within a scorecard, including its result for this conversation.',
  },
)

export type ConversationScorecardEvaluator = Static<typeof ConversationScorecardEvaluatorSchema>

export const ConversationScorecardSchema = Type.Object(
  {
    scorecard_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the scorecard definition.',
        examples: ['67890'],
      }),
    ),
    scorecard_version_id: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the specific scorecard version that produced this result.',
        examples: ['67891'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the scorecard.', examples: ['Standard QA Review'] }),
    ),
    scorecard_type: Type.Optional(
      Type.String({ description: 'The type of scorecard.', examples: ['human'] }),
    ),
    passed: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the conversation passed the scorecard. Null when the scorecard has not been scored.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    score: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The numeric score for the scorecard. Null when the scorecard has not been scored.',
          examples: [0.85],
        }),
        Type.Null(),
      ]),
    ),
    ai_score: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The numeric score produced by AI evaluation, if applicable. Null when not AI-scored.',
          examples: [0.9],
        }),
        Type.Null(),
      ]),
    ),
    evaluated_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The time the scorecard was last evaluated. Null in the rare case the underlying record's timestamp is not yet set.",
          examples: [1719493065],
        }),
        Type.Null(),
      ]),
    ),
    reviewed_teammate: Type.Optional(ConversationScorecardReviewedTeammateSchema),
    reviewer: Type.Optional(ConversationScorecardReviewerSchema),
    review_status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('unreviewed'),
            Type.Literal('submitted'),
            Type.Literal('passed_review'),
            Type.Literal('needs_fix'),
            Type.Literal('wont_fix'),
            Type.Literal('fix_complete'),
          ],
          {
            description:
              "The status of the review of this scorecard, as shown in the QA reviews list in Intercom. `unreviewed` while the review is waiting for a reviewer's verdict; `submitted` once the review has been submitted; `passed_review`, `needs_fix`, `wont_fix` or `fix_complete` when a teammate set a specific outcome. Null when no review exists for this scorecard.",
            examples: ['submitted'],
          },
        ),
        Type.Null(),
      ]),
    ),
    submitted_by: Type.Optional(ConversationScorecardSubmittedBySchema),
    revised_by: Type.Optional(ConversationScorecardRevisedBySchema),
    notes: Type.Optional(
      Type.Array(ConversationScorecardNoteSchema, {
        description:
          'The notes teammates left on the QA review linked to this scorecard entry. Empty when the scorecard has no linked review.',
        examples: [
          [
            {
              id: '9001',
              created_at: 1734537900,
              updated_at: 1734537900,
              author: { type: 'admin', admin_id: '884120017' },
              body: 'Great empathy in the second reply.',
            },
          ],
        ],
      }),
    ),
    evaluators: Type.Optional(
      Type.Array(ConversationScorecardEvaluatorSchema, {
        description: 'Per-evaluator results within this scorecard.',
      }),
    ),
  },
  {
    ref: 'conversation_scorecard',
    description:
      'A QA scorecard result for this conversation. Returned in the `scorecards` array on conversation responses when `include_scorecards=true` is passed.',
  },
)

export type ConversationScorecard = Static<typeof ConversationScorecardSchema>

export const ConversationListItemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'Always conversation.', examples: ['conversation'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The id representing the conversation.', examples: ['1295'] }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The title given to the conversation.',
          examples: ['Conversation Title'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the conversation was created.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The last time the conversation was updated.',
        examples: [1663597260],
      }),
    ),
    waiting_since: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
          examples: [1663597260],
        }),
        Type.Null(),
      ]),
    ),
    snoozed_until: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
          examples: [1663597260],
        }),
        Type.Null(),
      ]),
    ),
    open: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a conversation is open (true) or closed (false).',
        examples: [true],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('snoozed')], {
        description: 'Can be set to "open", "closed" or "snoozed".',
        examples: ['open'],
      }),
    ),
    read: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a conversation has been read.',
        examples: [true],
      }),
    ),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('low'),
          Type.Literal('medium'),
          Type.Literal('high'),
          Type.Literal('urgent'),
        ],
        {
          description:
            'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
          examples: ['high'],
        },
      ),
    ),
    admin_assignee_id: Type.Optional(
      Type.Integer({
        description:
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
        examples: [0],
      }),
    ),
    team_assignee_id: Type.Optional(
      Type.Integer({
        description:
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
        examples: [5017691],
      }),
    ),
    company: Type.Optional(Type.Union([CompanySchema, Type.Null()])),
    tags: Type.Optional(TagsSchema),
    conversation_rating: Type.Optional(ConversationRatingSchema),
    source: Type.Optional(ConversationSourceSchema),
    contacts: Type.Optional(ConversationContactsSchema),
    teammates: Type.Optional(ConversationTeammatesSchema),
    custom_attributes: Type.Optional(CustomAttributesSchema),
    first_contact_reply: Type.Optional(ConversationFirstContactReplySchema),
    sla_applied: Type.Optional(SlaAppliedSchema),
    statistics: Type.Optional(ConversationStatisticsSchema),
    linked_objects: Type.Optional(LinkedObjectListSchema),
    ai_agent_participated: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the AI Agent participated in the conversation.',
        examples: [true],
      }),
    ),
    ai_agent: Type.Optional(Type.Union([AiAgentSchema, Type.Null()])),
    sales_agent_participated: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the Sales Agent participated in the conversation.',
        examples: [false],
      }),
    ),
    sales_agent: Type.Optional(Type.Union([SalesAgentSchema, Type.Null()])),
    channel: Type.Optional(Type.Union([ConversationChannelSchema, Type.Null()])),
    topics: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({ description: 'Always `topic.list`.', examples: ['topic.list'] }),
          ),
          topics: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Optional(
                  Type.String({ description: 'Always `topic`.', examples: ['topic'] }),
                ),
                id: Type.Optional(
                  Type.Integer({ description: 'The id of the topic.', examples: [4521] }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'The name of the topic.', examples: ['Billing'] }),
                ),
              }),
              { description: 'The topics of the conversation.' },
            ),
          ),
          total_count: Type.Optional(
            Type.Integer({ description: 'The number of topics.', examples: [1] }),
          ),
        },
        {
          description:
            "The topics of the conversation. An empty object when the workspace doesn't use topics.",
        },
      ),
    ),
    ticket: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(
              Type.String({ description: 'Always `ticket`.', examples: ['ticket'] }),
            ),
            id: Type.Optional(
              Type.Integer({
                description: "The id of the ticket's conversation.",
                examples: [1295],
              }),
            ),
            url: Type.Optional(
              Type.String({
                description: 'The link to the ticket in the inbox.',
                examples: ['https://app.intercom.com/a/apps/abcd1234/conversations/1295'],
              }),
            ),
            custom_attributes: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object({
                  value: Type.Optional(
                    Type.Union(
                      [
                        Type.Union([Type.String(), Type.Null()]),
                        Type.Number(),
                        Type.Boolean(),
                        Type.Array(Type.Integer()),
                        FileAttributeSchema,
                      ],
                      { description: 'The value of the attribute.' },
                    ),
                  ),
                  type: Type.Optional(
                    Type.String({
                      description: 'The data type of the attribute.',
                      examples: ['string'],
                    }),
                  ),
                }),
                { description: "The ticket's attributes, keyed by attribute name." },
              ),
            ),
            state: Type.Optional(
              Type.String({
                description: 'The current state of the ticket.',
                examples: ['submitted'],
              }),
            ),
            ticket_type: Type.Optional(
              Type.String({
                description: 'The name of the ticket type.',
                examples: ['Bug report'],
              }),
            ),
            ticket_type_description: Type.Optional(
              Type.String({
                description: 'The description of the ticket type.',
                examples: ['Something is broken'],
              }),
            ),
            ticket_type_emoji: Type.Optional(
              Type.Union([
                Type.String({ description: 'The emoji of the ticket type.', examples: ['🐛'] }),
                Type.Null(),
              ]),
            ),
            ticket_custom_state_admin_label: Type.Optional(
              Type.Union([
                Type.String({
                  description: "The label of the ticket's state as teammates see it.",
                  examples: ['Submitted'],
                }),
                Type.Null(),
              ]),
            ),
            ticket_custom_state_user_label: Type.Optional(
              Type.Union([
                Type.String({
                  description: "The label of the ticket's state as the customer sees it.",
                  examples: ['Received'],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'The ticket details when the conversation is a ticket. `null` for any other conversation.',
          },
        ),
        Type.Null(),
      ]),
    ),
    external_references: Type.Optional(
      Type.Array(ConversationExternalReferenceSchema, {
        description:
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
        examples: [
          [
            { type: 'zendesk_ticket', id: '3633338' },
            { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
          ],
        ],
      }),
    ),
    monitor_evaluations: Type.Optional(
      Type.Array(ConversationMonitorEvaluationSchema, {
        description:
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
      }),
    ),
    scorecards: Type.Optional(
      Type.Array(ConversationScorecardSchema, {
        description:
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
      }),
    ),
  },
  {
    ref: 'conversation_list_item',
    description: 'The data returned about your conversations when you list or search them.',
  },
)

export type ConversationListItem = Static<typeof ConversationListItemSchema>

export const ConversationPartAuthorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The type of the author', examples: ['admin'] }),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the author', examples: ['274'] })),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the author. `null` if the author is a contact that has since been archived or deleted.',
          examples: ['Operator'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description:
            'The email of the author. `null` if the author is a contact that has since been archived or deleted.',
          examples: ['operator+abcd1234@intercom.io'],
        }),
        Type.Null(),
      ]),
    ),
    from_ai_agent: Type.Optional(
      Type.Boolean({
        description: 'If this conversation part was sent by the AI Agent',
        examples: [true],
      }),
    ),
    is_ai_answer: Type.Optional(
      Type.Boolean({
        description: 'If this conversation part body was generated by the AI Agent',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'conversation_part_author',
    description:
      'The object who initiated the conversation, which can be a Contact, Admin or Team. Bots and campaigns send messages on behalf of Admins or Teams. For Twitter, this will be blank.',
  },
)

export type ConversationPartAuthor = Static<typeof ConversationPartAuthorSchema>

export const EmailMessageMetadataSchema = Type.Object(
  {
    subject: Type.Optional(
      Type.String({
        description: 'The subject of the email',
        examples: ['Question about my order'],
      }),
    ),
    email_address_headers: Type.Optional(
      Type.Array(EmailAddressHeaderSchema, { description: 'A list of an email address headers.' }),
    ),
    message_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier for the email message as specified in the Message-ID header',
          examples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'email_message_metadata',
    description: 'Contains metadata if the message was sent as an email',
  },
)

export type EmailMessageMetadata = Static<typeof EmailMessageMetadataSchema>

export const ConversationPartMetadataSchema = Type.Object(
  {
    quick_reply_options: Type.Optional(
      Type.Array(QuickReplyOptionSchema, {
        description:
          'The quick reply options sent by the Admin or bot, presented in this conversation part.',
      }),
    ),
    quick_reply_option_uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The unique identifier for the quick reply option that was clicked by the end user.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
  },
  { ref: 'conversation_part_metadata', description: 'Metadata for a conversation part' },
)

export type ConversationPartMetadata = Static<typeof ConversationPartMetadataSchema>

export const ConversationAttributeUpdatedByWorkflowSchema = Type.Object(
  {
    workflow: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the workflow', examples: ['Workflow 1'] }),
        ),
      }),
    ),
    attribute: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the CDA updated', examples: ['flight_category'] }),
        ),
      }),
    ),
    value: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Value of the CDA updated', examples: ['vip_status'] }),
        ),
      }),
    ),
  },
  {
    ref: 'conversation_attribute_updated_by_workflow',
    description:
      'Contains details about the workflow that was triggered and any Custom Data Attributes (CDAs) that were modified during the workflow execution for conversation part type <code>conversation_attribute_updated_by_workflow</code>.',
  },
)

export type ConversationAttributeUpdatedByWorkflow = Static<
  typeof ConversationAttributeUpdatedByWorkflowSchema
>

export const ConversationAttributeUpdatedByAdminSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the CDA updated', examples: ['jira_issue_key'] }),
        ),
      }),
    ),
    value: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Current value of the CDA updated', examples: ['PROJ-007'] }),
        ),
        previous: Type.Optional(
          Type.Union([
            Type.String({ description: 'Previous value of the CDA', examples: ['PROJ-006'] }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  {
    ref: 'conversation_attribute_updated_by_admin',
    description:
      'Contains details about Custom Data Attributes (CDAs) that were modified by an admin (operator) for conversation part type <code>conversation_attribute_updated_by_admin</code>.',
  },
)

export type ConversationAttributeUpdatedByAdmin = Static<
  typeof ConversationAttributeUpdatedByAdminSchema
>

export const ConversationAttributeUpdatedByUserSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the CDA updated', examples: ['Priority'] }),
        ),
      }),
    ),
    value: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Current value of the CDA updated', examples: ['High'] }),
        ),
        previous: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Previous value of the CDA (null for older events)',
              examples: ['Medium'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  {
    ref: 'conversation_attribute_updated_by_user',
    description:
      'Contains details about Custom Data Attributes (CDAs) that were modified by a user for conversation part type <code>conversation_attribute_updated_by_user</code>.',
  },
)

export type ConversationAttributeUpdatedByUser = Static<
  typeof ConversationAttributeUpdatedByUserSchema
>

export const CustomActionStartedSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the action', examples: ['Jira Create Issue'] }),
        ),
      }),
    ),
  },
  {
    ref: 'custom_action_started',
    description:
      'Contains details about name of the action that was initiated for conversation part type <code>custom_action_started</code>.',
  },
)

export type CustomActionStarted = Static<typeof CustomActionStartedSchema>

export const CustomActionFinishedSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the action', examples: ['Jira Create Issue'] }),
        ),
        result: Type.Optional(
          Type.Union([Type.Literal('success'), Type.Literal('failed')], {
            description: 'Status of the action',
            examples: ['success'],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'custom_action_finished',
    description:
      'Contains details about final status of the completed action for conversation part type <code>custom_action_finished</code>.',
  },
)

export type CustomActionFinished = Static<typeof CustomActionFinishedSchema>

export const OperatorWorkflowEventSchema = Type.Object(
  {
    workflow: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'The name of the workflow', examples: ['Custom Bot 1'] }),
        ),
      }),
    ),
    event: Type.Optional(
      Type.Object({
        type: Type.Optional(
          Type.String({
            description: 'Type of the workflow event initiated',
            examples: ['wait_finished'],
          }),
        ),
        result: Type.Optional(
          Type.String({
            description: 'Result of the workflow event',
            examples: ['Finsihed waiting'],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'operator_workflow_event',
    description:
      'Contains details about name of the workflow for conversation part type <code>operator_workflow_event</code>.',
  },
)

export type OperatorWorkflowEvent = Static<typeof OperatorWorkflowEventSchema>

export const CallSummarySchema = Type.Object(
  {
    call_id: Type.Optional(
      Type.String({
        description: 'The id of the call the summary describes',
        examples: ['3822007689'],
      }),
    ),
  },
  {
    ref: 'call_summary',
    description:
      'Contains the id of the call the summary describes, for conversation part type <code>call_summary</code>. A conversation can contain several calls, and therefore several call summaries, so this identifies which call each summary belongs to. The id matches the <code>id</code> returned by the Calls API and by the <code>call.started</code>, <code>call.ended</code>, <code>call.recording_available</code> and <code>call.transcription_available</code> webhook topics.',
  },
)

export type CallSummary = Static<typeof CallSummarySchema>

export const AiAgentEventOtpEmailVerificationFailedSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({
              description: 'The event type',
              examples: ['otp_email_verification_failed'],
            }),
          ),
          value: Type.Optional(
            Type.String({
              description: 'A readable label for the event',
              examples: ['OTP email verification failed'],
            }),
          ),
          data: Type.Optional(
            Type.Object(
              {
                otp_email_verification_failed: Type.Optional(
                  Type.Object(
                    {
                      reason: Type.Optional(
                        Type.String({
                          description:
                            'Why the one-time passcode email could not verify the contact. Treat this as a free-form string and fall back to <code>value</code> for a reason you do not recognise. <code>no_email</code> means the contact has no email address on record.',
                          examples: ['no_email'],
                        }),
                      ),
                    },
                    {
                      description: 'Details of the failed verification',
                      examples: [{ reason: 'no_email' }],
                    },
                  ),
                ),
              },
              {
                description:
                  'Data recorded with the event. Empty when the failure was recorded without a reason.',
                examples: [{ otp_email_verification_failed: { reason: 'no_email' } }],
              },
            ),
          ),
        },
        {
          description: 'The event the part records',
          examples: [
            {
              type: 'otp_email_verification_failed',
              value: 'OTP email verification failed',
              data: { otp_email_verification_failed: { reason: 'no_email' } },
            },
          ],
        },
      ),
    ),
  },
  {
    ref: 'ai_agent_event_otp_email_verification_failed',
    description:
      'Contains the reason Fin could not verify a contact by one-time passcode email, for conversation part type <code>ai_agent_event</code> when the event type is <code>otp_email_verification_failed</code>. Other <code>ai_agent_event</code> event types are not described here.',
  },
)

export type AiAgentEventOtpEmailVerificationFailed = Static<
  typeof AiAgentEventOtpEmailVerificationFailedSchema
>

export const EventDetailsSchema = Type.Union(
  [
    ConversationAttributeUpdatedByWorkflowSchema,
    ConversationAttributeUpdatedByAdminSchema,
    ConversationAttributeUpdatedByUserSchema,
    CustomActionStartedSchema,
    CustomActionFinishedSchema,
    OperatorWorkflowEventSchema,
    CallSummarySchema,
    AiAgentEventOtpEmailVerificationFailedSchema,
  ],
  { ref: 'event_details' },
)

export type EventDetails = Static<typeof EventDetailsSchema>

export const ConversationPartSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'Always conversation_part', examples: ['conversation_part'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The id representing the conversation part.', examples: ['3'] }),
    ),
    part_type: Type.Optional(
      Type.String({ description: 'The type of conversation part.', examples: ['comment'] }),
    ),
    body: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
          examples: ['<p>Okay!</p>'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the conversation part was created.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The last time the conversation part was updated.',
        examples: [1663597260],
      }),
    ),
    notified_at: Type.Optional(
      Type.Integer({
        description: 'The time the user was notified with the conversation part.',
        examples: [1663597260],
      }),
    ),
    assigned_to: Type.Optional(Type.Union([ReferenceSchema, Type.Null()])),
    admin_assignee_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the teammate that this conversation_part assigned the conversation to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
          examples: [991267715],
        }),
        Type.Null(),
      ]),
    ),
    team_assignee_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the team that this conversation_part assigned the conversation to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
          examples: [5017691],
        }),
        Type.Null(),
      ]),
    ),
    author: Type.Optional(ConversationPartAuthorSchema),
    attachments: Type.Optional(
      Type.Array(PartAttachmentSchema, { description: 'A list of attachments for the part.' }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The external id of the conversation part',
          examples: ['abcd1234'],
        }),
        Type.Null(),
      ]),
    ),
    redacted: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the conversation part has been redacted.',
        examples: [false],
      }),
    ),
    email_message_metadata: Type.Optional(Type.Union([EmailMessageMetadataSchema, Type.Null()])),
    metadata: Type.Optional(Type.Union([ConversationPartMetadataSchema, Type.Null()])),
    state: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('snoozed')], {
        description:
          'Indicates the current state of conversation when the conversation part was created.',
        examples: ['open'],
      }),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(TagBasicSchema, {
          description: 'A list of tags objects associated with the conversation part.',
        }),
        Type.Null(),
      ]),
    ),
    event_details: Type.Optional(Type.Union([EventDetailsSchema, Type.Null()])),
    app_package_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The app package code if this part was created via API. null if the part was not created via API.',
          examples: ['test-integration'],
        }),
        Type.Null(),
      ]),
    ),
    translations: Type.Optional(
      Type.Union([
        Type.Object(
          {
            original: Type.Optional(
              Type.String({
                description:
                  'The locale code identifying the language the reply was originally written in.',
                examples: ['en'],
              }),
            ),
          },
          {
            additionalProperties: Type.String(),
            description:
              'A map of the reply text keyed by locale code. Backs the `conversation.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
            examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'conversation_part',
    description: 'A Conversation Part represents a message in the conversation.',
  },
)

export type ConversationPart = Static<typeof ConversationPartSchema>

export const ConversationPartsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation_part.list', {
        description: '',
        examples: ['conversation_part.list'],
      }),
    ),
    conversation_parts: Type.Optional(
      Type.Array(ConversationPartSchema, {
        description:
          'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
      }),
    ),
    total_count: Type.Optional(Type.Integer({ description: '', examples: [1] })),
  },
  {
    ref: 'conversation_parts',
    description:
      'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
  },
)

export type ConversationParts = Static<typeof ConversationPartsSchema>

export const ConversationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'Always conversation.', examples: ['conversation'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The id representing the conversation.', examples: ['1295'] }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The title given to the conversation.',
          examples: ['Conversation Title'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the conversation was created.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The last time the conversation was updated.',
        examples: [1663597260],
      }),
    ),
    waiting_since: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
          examples: [1663597260],
        }),
        Type.Null(),
      ]),
    ),
    snoozed_until: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
          examples: [1663597260],
        }),
        Type.Null(),
      ]),
    ),
    open: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a conversation is open (true) or closed (false).',
        examples: [true],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('snoozed')], {
        description: 'Can be set to "open", "closed" or "snoozed".',
        examples: ['open'],
      }),
    ),
    read: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a conversation has been read.',
        examples: [true],
      }),
    ),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('low'),
          Type.Literal('medium'),
          Type.Literal('high'),
          Type.Literal('urgent'),
        ],
        {
          description:
            'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
          examples: ['high'],
        },
      ),
    ),
    admin_assignee_id: Type.Optional(
      Type.Integer({
        description:
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
        examples: [0],
      }),
    ),
    team_assignee_id: Type.Optional(
      Type.Integer({
        description:
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
        examples: [5017691],
      }),
    ),
    company: Type.Optional(Type.Union([CompanySchema, Type.Null()])),
    tags: Type.Optional(TagsSchema),
    conversation_rating: Type.Optional(ConversationRatingSchema),
    source: Type.Optional(ConversationSourceSchema),
    contacts: Type.Optional(ConversationContactsSchema),
    teammates: Type.Optional(ConversationTeammatesSchema),
    custom_attributes: Type.Optional(CustomAttributesSchema),
    first_contact_reply: Type.Optional(ConversationFirstContactReplySchema),
    sla_applied: Type.Optional(SlaAppliedSchema),
    statistics: Type.Optional(ConversationStatisticsSchema),
    conversation_parts: Type.Optional(ConversationPartsSchema),
    linked_objects: Type.Optional(LinkedObjectListSchema),
    ai_agent_participated: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the AI Agent participated in the conversation.',
        examples: [true],
      }),
    ),
    ai_agent: Type.Optional(Type.Union([AiAgentSchema, Type.Null()])),
    sales_agent_participated: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the Sales Agent participated in the conversation.',
        examples: [false],
      }),
    ),
    sales_agent: Type.Optional(Type.Union([SalesAgentSchema, Type.Null()])),
    channel: Type.Optional(Type.Union([ConversationChannelSchema, Type.Null()])),
    external_references: Type.Optional(
      Type.Array(ConversationExternalReferenceSchema, {
        description:
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
        examples: [
          [
            { type: 'zendesk_ticket', id: '3633338' },
            { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
          ],
        ],
      }),
    ),
    monitor_evaluations: Type.Optional(
      Type.Array(ConversationMonitorEvaluationSchema, {
        description:
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
      }),
    ),
    scorecards: Type.Optional(
      Type.Array(ConversationScorecardSchema, {
        description:
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
      }),
    ),
  },
  {
    ref: 'conversation',
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  },
)

export type Conversation = Static<typeof ConversationSchema>

export const ConversationDeletedSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the conversation.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      }),
    ),
    object: Type.Optional(
      Type.Union([Type.Literal('conversation'), Type.Literal('ticket')], {
        description: '`conversation`, or `ticket` when the deleted item is a ticket.',
        examples: ['conversation'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the conversation is deleted or not.',
        examples: [true],
      }),
    ),
  },
  { ref: 'conversation_deleted', description: 'deleted conversation object' },
)

export type ConversationDeleted = Static<typeof ConversationDeletedSchema>

export const DeletedConversationItemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `conversation`.",
        examples: ['conversation'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the deleted conversation.', examples: ['512'] }),
    ),
    metrics_retained: Type.Optional(
      Type.Boolean({
        description: 'Whether reporting metrics are retained for this conversation ID',
        examples: [true],
      }),
    ),
    deleted_at: Type.Optional(
      Type.Integer({
        description: 'The time when the conversation was deleted.',
        examples: [1734537745],
      }),
    ),
  },
  {
    ref: 'deleted_conversation_item',
    description:
      'A deleted conversation record containing its ID, metrics retained status and deletion timestamp.',
  },
)

export type DeletedConversationItem = Static<typeof DeletedConversationItemSchema>

export const CreateConversationStreamTokenRequestSchema = Type.Object(
  {
    external_id: Type.String({
      description: 'The external ID of the contact to issue a token for.',
      examples: ['contact-1234'],
    }),
  },
  { ref: 'create_conversation_stream_token_request' },
)

export type CreateConversationStreamTokenRequest = Static<
  typeof CreateConversationStreamTokenRequestSchema
>

export const ConversationStreamTokenSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation_stream_token', {
        description:
          "String representing the object's type. Always has the value `conversation_stream_token`.",
        examples: ['conversation_stream_token'],
      }),
    ),
    expires_at: Type.Optional(
      Type.Integer({
        description: 'The time the token expires, as a UNIX timestamp.',
        examples: [1731241200],
      }),
    ),
    stream: Type.Optional(
      Type.Object(
        {
          provider: Type.Optional(
            Type.String({
              description: 'The realtime provider that delivers the stream.',
              examples: ['ably'],
            }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'The host to connect to.',
              examples: ['main.realtime.ably.net'],
            }),
          ),
          channel: Type.Optional(
            Type.String({
              description: 'The channel to subscribe to.',
              examples: ['conversation_stream:abc123:6710a1b2c3d4e5f6a7b8c9d0'],
            }),
          ),
          token: Type.Optional(
            Type.String({
              description: 'The token to connect with.',
              examples: ['<stream token>'],
            }),
          ),
        },
        { description: 'What the client needs to connect to the stream.' },
      ),
    ),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(
                  Type.String({
                    description: 'The URL to request.',
                    examples: ['https://api.intercom.io/conversations/stream/token'],
                  }),
                ),
                method: Type.Optional(
                  Type.String({ description: 'The HTTP method to use.', examples: ['POST'] }),
                ),
              },
              { description: 'The request that issues a new token for the contact.' },
            ),
          ),
          revoke: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(
                  Type.String({
                    description: 'The URL to request.',
                    examples: [
                      'https://api.intercom.io/conversations/stream/token?external_id=contact-1234',
                    ],
                  }),
                ),
                method: Type.Optional(
                  Type.String({ description: 'The HTTP method to use.', examples: ['DELETE'] }),
                ),
              },
              { description: 'The request that revokes every active token for the contact.' },
            ),
          ),
        },
        { description: 'The requests you can make with this token.' },
      ),
    ),
  },
  {
    ref: 'conversation_stream_token',
    description:
      "A token that lets a contact's client subscribe to a realtime stream of their conversation events.",
  },
)

export type ConversationStreamToken = Static<typeof ConversationStreamTokenSchema>

export const DeletedConversationListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "String representing the object's type. Always has the value `conversations.list`.",
        examples: ['conversations.list'],
      }),
    ),
    conversations: Type.Optional(
      Type.Array(DeletedConversationItemSchema, {
        description: 'The list of deleted conversation IDs.',
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total number of items available.', examples: [10] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
  },
  {
    ref: 'deleted_conversation_list',
    description: 'A paginated list of deleted conversation IDs.',
  },
)

export type DeletedConversationList = Static<typeof DeletedConversationListSchema>

export const ConversationListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation.list', {
        description: 'Always conversation.list',
        examples: ['conversation.list'],
      }),
    ),
    conversations: Type.Optional(
      Type.Array(ConversationListItemSchema, { description: 'The list of conversation objects' }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of objects.', examples: [12345] }),
    ),
    pages: Type.Optional(CursorPagesSchema),
  },
  {
    ref: 'conversation_list',
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  },
)

export type ConversationList = Static<typeof ConversationListSchema>

export const RateConversationRequestSchema = Type.Object(
  {
    intercom_user_id: Type.String({
      description: 'The unique identifier for the contact the rating request was sent to.',
      examples: ['6541f0a2c3d4e5f607182930'],
    }),
    rating: Type.Integer({
      minimum: 1,
      maximum: 5,
      description: 'The rating, from 1 to 5.',
      examples: [4],
    }),
    remark: Type.Optional(
      Type.String({
        description: 'Free text from the contact to go with the rating.',
        examples: ['Fast and friendly'],
      }),
    ),
  },
  { ref: 'rate_conversation_request' },
)

export type RateConversationRequest = Static<typeof RateConversationRequestSchema>

export const RatedConversationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation_rating', {
        description:
          "String representing the object's type. Always has the value `conversation_rating`.",
        examples: ['conversation_rating'],
      }),
    ),
    conversation_id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the conversation.',
        examples: ['215471234567890'],
      }),
    ),
    rating: Type.Optional(Type.Integer({ description: 'The rating, from 1 to 5.', examples: [4] })),
    remark: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The free text left with the rating.',
          examples: ['Fast and friendly'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the rating request was created, as a UNIX timestamp.',
        examples: [1793664000],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the rating or remark last changed, as a UNIX timestamp.',
        examples: [1793664120],
      }),
    ),
    customer: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Union([Type.Literal('user'), Type.Literal('lead'), Type.Literal('visitor')], {
              description: 'The type of contact.',
              examples: ['user'],
            }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier for the contact.',
              examples: ['6541f0a2c3d4e5f607182930'],
            }),
          ),
        },
        { description: 'The contact who answered.' },
      ),
    ),
    teammate: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Union([Type.Literal('admin'), Type.Literal('bot'), Type.Literal('workflow')], {
              description: '`admin` for a teammate, `bot` for Fin, or `workflow` for a workflow.',
              examples: ['admin'],
            }),
          ),
          id: Type.Optional(
            Type.String({
              description:
                'The unique identifier for the teammate, Fin or workflow. For a deleted workflow, this is the identifier recorded with the rating.',
              examples: ['12345'],
            }),
          ),
        },
        { description: 'Who was rated.' },
      ),
    ),
  },
  { ref: 'rated_conversation', description: 'The CSAT rating recorded on a conversation.' },
)

export type RatedConversation = Static<typeof RatedConversationSchema>

export const TicketRequestCustomAttributesSchema = Type.Record(
  Type.String(),
  Type.Union([
    Type.Union([Type.String(), Type.Null()]),
    Type.Number(),
    Type.Boolean(),
    Type.Array(Type.Integer()),
    Type.Array(Type.String()),
  ]),
  {
    ref: 'ticket_request_custom_attributes',
    description:
      'The attributes set on the ticket. When setting the default title and description attributes, the attribute keys that should be used are `_default_title_` and `_default_description_`. When setting ticket type attributes of the list attribute type, the key should be the attribute name and the value of the attribute should be the list item id, obtainable by [listing the ticket type](ref:get_ticket-types). For example, if the ticket type has an attribute called `priority` of type `list`, the key should be `priority` and the value of the attribute should be the guid of the list item (e.g. `de1825a0-0164-4070-8ca6-13e22462fa7e`). For a `files` attribute, pass an array of upload ids; for a `relationship` attribute, pass an array of related object ids as strings.',
    examples: [
      { _default_title_: 'Found a bug', _default_description_: 'The button is not working' },
    ],
  },
)

export type TicketRequestCustomAttributes = Static<typeof TicketRequestCustomAttributesSchema>

export const ConvertConversationToTicketRequestSchema = Type.Object(
  {
    ticket_type_id: Type.String({
      description: 'The ID of the type of ticket you want to convert the conversation to',
      examples: ['1234'],
    }),
    ticket_state_id: Type.Optional(
      Type.String({ description: 'The ID of the ticket state associated with the ticket type.' }),
    ),
    attributes: Type.Optional(TicketRequestCustomAttributesSchema),
  },
  {
    ref: 'convert_conversation_to_ticket_request',
    description: 'You can convert a Conversation to a Ticket',
  },
)

export type ConvertConversationToTicketRequest = Static<
  typeof ConvertConversationToTicketRequestSchema
>

export const ConvertVisitorRequestSchema = Type.Object(
  {
    type: Type.String({
      description: 'Represents the role of the Contact model. Accepts `lead` or `user`.',
      examples: ['user'],
    }),
    user: Type.Optional(
      Type.Union([Type.Any(), Type.Any(), Type.Any()], {
        description:
          'The unique identifiers retained after converting or merging. Required when `type` is `user`; not read when `type` is `lead`.',
      }),
    ),
    visitor: Type.Union([Type.Any(), Type.Any()], {
      description:
        'The unique identifiers to convert a single Visitor. One of `id` or `user_id` is required; an `email` on its own does not identify a visitor.',
    }),
  },
  {
    ref: 'convert_visitor_request',
    description: 'You can merge a Visitor to a Contact of role type lead or user.',
  },
)

export type ConvertVisitorRequest = Static<typeof ConvertVisitorRequestSchema>

export const CreateAudienceRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the audience.', examples: ['VIP Customers'] }),
    predicates: Type.Optional(
      Type.Array(PredicateSchema, {
        description: 'The predicates that define which contacts belong to the audience.',
        examples: [
          [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
        ],
      }),
    ),
    role_predicates: Type.Optional(
      Type.Array(PredicateSchema, {
        description:
          'Role-based predicates that further filter audience membership by contact role. Defaults to all three contact roles when omitted.',
        examples: [
          [
            {
              attribute: 'role',
              type: 'role',
              comparison: 'in',
              value: ['user_role', 'contact_role', 'visitor_role'],
            },
          ],
        ],
      }),
    ),
  },
  { ref: 'create_audience_request', description: 'The request payload for creating an audience.' },
)

export type CreateAudienceRequest = Static<typeof CreateAudienceRequestSchema>

export const CreateArticleRequestSchema = Type.Union([
  Type.Object(
    {
      title: Type.Optional(
        Type.String({
          description:
            "The title of the article. For multilingual articles, this will be the title of the default language's content. Required unless a title is provided in `translated_content` under the workspace's default Help Center locale.",
          examples: ['Thanks for everything'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          description:
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
          examples: ['Description of the Article'],
        }),
      ),
      body: Type.Optional(
        Type.String({
          description:
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
          examples: ['<p>This is the body in html</p>'],
        }),
      ),
      body_markdown: Type.Optional(
        Type.String({
          description:
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
          examples: ['# Hello\n\nA paragraph with **bold** text.\n'],
        }),
      ),
      author_id: Type.Optional(
        Type.Integer({
          description:
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. Required unless an `author_id` is provided in `translated_content` under the workspace's default Help Center locale.",
          examples: [1295],
        }),
      ),
      state: Type.Optional(
        Type.Union([Type.Literal('published'), Type.Literal('draft')], {
          description:
            "Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content.",
          examples: ['draft'],
        }),
      ),
      parent_id: Type.Optional(
        Type.Integer({
          description:
            "The id of the article's parent collection or section. An article without this field stands alone.",
          examples: [18],
        }),
      ),
      parent_ids: Type.Optional(
        Type.Array(Type.Integer(), {
          description:
            'The ids of the parent collections to place this article in. Send an empty array to leave the article without a collection. When provided, this takes precedence over `parent_id`.',
          examples: [[18, 19]],
        }),
      ),
      locale: Type.Optional(
        Type.String({
          description:
            "The locale of the article's default content, for example `en`. Defaults to the locale of the help center that the parent collection belongs to when `parent_id` is sent, and otherwise to the default Help Center locale. Must be a locale supported by the workspace's Help Center.",
          examples: ['en'],
        }),
      ),
      translated_content: Type.Optional(ArticleTranslatedContentSchema),
      folder_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The ID of the folder to place this article in, or null to leave it without a folder.',
            examples: [6],
          }),
          Type.Null(),
        ]),
      ),
      audience_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description:
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            examples: [[1, 2]],
          }),
          Type.Null(),
        ]),
      ),
      ai_chatbot_availability: Type.Optional(
        Type.Boolean({
          description:
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
          examples: [true],
        }),
      ),
      ai_copilot_availability: Type.Optional(
        Type.Boolean({
          description:
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
          examples: [true],
        }),
      ),
      ai_sales_agent_availability: Type.Optional(
        Type.Boolean({
          description:
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
          examples: [true],
        }),
      ),
      scheduled_publish_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T09:00:00Z'],
          }),
          Type.Null(),
        ]),
      ),
      scheduled_unpublish_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The same request must also publish the article (`state: "published"`), otherwise it returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T17:00:00Z'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'create_article_request', description: 'You can create an Article' },
  ),
  Type.Null(),
])

export type CreateArticleRequest = Static<typeof CreateArticleRequestSchema>

export const CreateInternalArticleRequestSchema = Type.Union([
  Type.Object(
    {
      title: Type.String({
        description: 'The title of the article.',
        examples: ['Thanks for everything'],
      }),
      body: Type.Optional(
        Type.String({
          description:
            'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
          examples: ['<p>This is the body in html</p>'],
        }),
      ),
      body_markdown: Type.Optional(
        Type.String({
          description:
            'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
          examples: ['# Internal Guide\n\nSome instructions.\n'],
        }),
      ),
      json_blocks: Type.Optional(
        Type.Array(Type.Object({}), {
          description:
            'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`.',
        }),
      ),
      locale: Type.Optional(
        Type.String({
          description: 'The locale of the article. Defaults to `en`.',
          examples: ['en'],
        }),
      ),
      author_id: Type.Integer({
        description: 'The id of the author of the article.',
        examples: [1295],
      }),
      owner_id: Type.Integer({
        description: 'The id of the owner of the article.',
        examples: [1295],
      }),
      folder_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The ID of the folder to place this article in. Pass `null` to leave it without a folder.',
            examples: [6],
          }),
          Type.Null(),
        ]),
      ),
      audience_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description:
              'The list of audience IDs to target this internal article to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
            examples: [[1, 2]],
          }),
          Type.Null(),
        ]),
      ),
      ai_chatbot_availability: Type.Optional(
        Type.Boolean({
          description:
            'Whether the internal article should be available for AI Chatbot (Fin). Defaults to false.',
          examples: [true],
          default: false,
        }),
      ),
      ai_copilot_availability: Type.Optional(
        Type.Boolean({
          description:
            'Whether the internal article should be available for AI Copilot. Defaults to false.',
          examples: [true],
          default: false,
        }),
      ),
      ai_sales_agent_availability: Type.Optional(
        Type.Boolean({
          description:
            'Whether the internal article should be available for AI Sales Agent. Defaults to false.',
          examples: [true],
          default: false,
        }),
      ),
    },
    { ref: 'create_internal_article_request', description: 'You can create an Internal Article' },
  ),
  Type.Null(),
])

export type CreateInternalArticleRequest = Static<typeof CreateInternalArticleRequestSchema>

export const CreateCollectionRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content. Required unless a name is provided in `translated_content` under the workspace's default Help Center locale.",
        examples: ['collection 51'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
        examples: ['English description'],
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          'The icon of the collection, for example `book-bookmark`. Defaults to `book-bookmark`.',
        examples: ['book-bookmark'],
      }),
    ),
    translated_content: Type.Optional(Type.Union([GroupTranslatedContentSchema, Type.Null()])),
    parent_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the parent collection. If `null` then it will be created as the first level collection.',
          examples: ['6871118'],
        }),
        Type.Null(),
      ]),
    ),
    help_center_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the help center where the collection will be created. If `null` then it will be created in the default help center.',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'create_collection_request', description: 'You can create a collection' },
)

export type CreateCollectionRequest = Static<typeof CreateCollectionRequestSchema>

export const CreateContactRequestSchema = Type.Union([Type.Any(), Type.Any(), Type.Any()], {
  ref: 'create_contact_request',
  description: 'Payload to create a contact',
})

export type CreateContactRequest = Static<typeof CreateContactRequestSchema>

export const CreateContentImportSourceRequestSchema = Type.Object(
  {
    sync_behavior: Type.Literal('api', {
      description:
        'If you intend to create or update External Pages via the API, this should be set to `api`.',
      examples: ['api'],
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deactivated')], {
        description: 'The status of the content import source.',
        examples: ['active'],
        default: 'active',
      }),
    ),
    url: Type.String({
      description:
        'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name.',
      examples: ['https://help.example.com'],
    }),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Union([Type.Integer(), Type.Array(Type.Integer())], {
          description:
            'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers.',
          examples: [[5678]],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'create_content_import_source_request',
    description: 'You can add an Content Import Source to your Fin Content Library.',
  },
)

export type CreateContentImportSourceRequest = Static<typeof CreateContentImportSourceRequestSchema>

export const CreateConversationRequestSchema = Type.Object(
  {
    from: Type.Object({
      type: Type.Union([Type.Literal('lead'), Type.Literal('user')], {
        description: 'The role associated to the contact - user or lead.',
        examples: ['user'],
      }),
      id: Type.Optional(
        Type.String({
          minLength: 24,
          maxLength: 24,
          description:
            'The identifier for the contact which is given by Intercom. Provide one of `id`, `user_id` or `email`. If you send more than one, `id` is used first, then `user_id`.',
          examples: ['536e564f316c83104c000020'],
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description:
            'The external identifier you gave the user. Matches users only; for a lead, use `id` or `email`.',
          examples: ['25'],
        }),
      ),
      email: Type.Optional(
        Type.String({
          description:
            "The contact's email. Matches a user or a lead, depending on `type`. Used only when `user_id` isn't sent. If several leads share the email and it's the only identifier sent, the request fails with `multiple_users`; use `id` instead.",
          examples: ['joe@example.com'],
        }),
      ),
    }),
    body: Type.String({
      description: 'The content of the message. HTML is not supported.',
      examples: ['Hello'],
    }),
    subject: Type.Optional(
      Type.String({
        description: 'The title of the email. Only applicable if the message type is email.',
        examples: ['Thanks for everything'],
      }),
    ),
    attachment_urls: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'The time the conversation was created as a UTC Unix timestamp. If not provided, the current time will be used. This field is only recommneded for migrating past conversations from another source into Intercom.',
        examples: [1671028894],
      }),
    ),
    brand_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the brand to associate with this conversation.',
        examples: ['123'],
      }),
    ),
  },
  {
    ref: 'create_conversation_request',
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  },
)

export type CreateConversationRequest = Static<typeof CreateConversationRequestSchema>

export const CreateDataAttributeRequestSchema = Type.Union(
  [
    Type.Object({
      data_type: Type.Optional(Type.Literal('options')),
      options: Type.Array(Type.Object({ value: Type.Optional(Type.String()) }), {
        description:
          'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
        examples: [[{ value: '1-10' }, { value: '11-50' }]],
      }),
    }),
    Type.Object({
      data_type: Type.Optional(
        Type.Union([
          Type.Literal('string'),
          Type.Literal('integer'),
          Type.Literal('float'),
          Type.Literal('boolean'),
          Type.Literal('date'),
        ]),
      ),
    }),
  ],
  { ref: 'create_data_attribute_request', description: '' },
)

export type CreateDataAttributeRequest = Static<typeof CreateDataAttributeRequestSchema>

export const CreateDataEventRequestSchema = Type.Union([Type.Any(), Type.Any(), Type.Any()], {
  ref: 'create_data_event_request',
  description: '',
})

export type CreateDataEventRequest = Static<typeof CreateDataEventRequestSchema>

export const CreateDataEventSummariesRequestSchema = Type.Union(
  [Type.Any(), Type.Any(), Type.Any()],
  {
    ref: 'create_data_event_summaries_request',
    description:
      'You can send a list of event summaries for a user. Each event summary should contain the event name, the time the event occurred, and the number of times the event occurred. The event name should be a past tense "verb-noun" combination, to improve readability, for example `updated-plan`.',
  },
)

export type CreateDataEventSummariesRequest = Static<typeof CreateDataEventSummariesRequestSchema>

export const CreateDataExportsRequestSchema = Type.Object(
  {
    created_at_after: Type.Integer({
      description:
        'The start date that you request data for. It must be formatted as a unix timestamp.',
      examples: [1527811200],
    }),
    created_at_before: Type.Integer({
      description:
        'The end date that you request data for. It must be formatted as a unix timestamp.',
      examples: [1527811200],
    }),
  },
  { ref: 'create_data_exports_request', description: 'Request for creating a data export' },
)

export type CreateDataExportsRequest = Static<typeof CreateDataExportsRequestSchema>

export const CreateExternalPageRequestSchema = Type.Object(
  {
    title: Type.String({
      description: 'The title of the external page.',
      examples: ['Getting started with...'],
    }),
    html: Type.String({
      description: 'The body of the external page in HTML.',
      examples: ['<p>Hello world!</p>'],
    }),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. When a URL is not present, Fin will not reference the source.',
        examples: ['https://help.example.com/en/articles/1234-getting-started'],
      }),
    ),
    ai_agent_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the external page should be used to answer questions by AI Agent. Will not default when updating an existing external page.',
        examples: [true],
        default: false,
      }),
    ),
    ai_copilot_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the external page should be used to answer questions by AI Copilot. Will not default when updating an existing external page.',
        examples: [true],
        default: false,
      }),
    ),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent. Will not default when updating an existing external page.',
        examples: [true],
        default: false,
      }),
    ),
    locale: Type.String({
      description:
        'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
      examples: ['en'],
    }),
    source_id: Type.Integer({
      description:
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
      examples: [1234],
    }),
    external_id: Type.String({
      description:
        'The identifier for the external page which was given by the source. Must be unique for the source.',
      examples: ['5678'],
    }),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The list of audience IDs to target this external page to for Fin AI Agent. Omitting the field keeps the default audience inherited from the source. Pass `[]` to clear all audience memberships, including the inherited ones. If an external page already exists with the specified source_id and external_id, omitting the field leaves its audience memberships unchanged. Unknown audience IDs return a `404` error.',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'create_external_page_request',
    description: 'You can add an External Page to your Fin Content Library.',
  },
)

export type CreateExternalPageRequest = Static<typeof CreateExternalPageRequestSchema>

export const RecipientSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user'), Type.Literal('lead')], {
      description: 'The role associated to the contact - `user` or `lead`.',
      examples: ['user'],
    }),
    id: Type.String({
      description: 'The identifier for the contact which is given by Intercom.',
      examples: ['536e564f316c83104c000020'],
    }),
  },
  { ref: 'recipient', description: 'A recipient of a message' },
)

export type Recipient = Static<typeof RecipientSchema>

export const CreateMessageRequestSchema = Type.Union([
  Type.Union([Type.Any(), Type.Any(), Type.Any()], {
    ref: 'create_message_request',
    description: 'You can create a message',
  }),
  Type.Null(),
])

export type CreateMessageRequest = Static<typeof CreateMessageRequestSchema>

export const CreateOrUpdateCompanyRequestSchema = Type.Union([
  Type.Object(
    {
      name: Type.Optional(
        Type.String({
          description: 'The name of the Company. Leading and trailing whitespace is removed.',
          examples: ['Intercom'],
        }),
      ),
      company_id: Type.Optional(
        Type.String({
          description: "The company id you have defined for the company. Can't be updated",
          examples: ['625e90fc55ab113b6d92175f'],
        }),
      ),
      id: Type.Optional(
        Type.String({
          description: 'An alternative name for `company_id`. Supply this or `company_id`.',
          examples: ['625e90fc55ab113b6d92175f'],
        }),
      ),
      plan: Type.Optional(
        Type.String({
          description: 'The name of the plan you have associated with the company.',
          examples: ['Enterprise'],
        }),
      ),
      size: Type.Optional(
        Type.Integer({ description: 'The number of employees in this company.', examples: [100] }),
      ),
      website: Type.Optional(
        Type.String({
          description:
            "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
          examples: ['https://www.example.com'],
        }),
      ),
      industry: Type.Optional(
        Type.String({
          description: 'The industry that this company operates in.',
          examples: ['Manufacturing'],
        }),
      ),
      custom_attributes: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Union([Type.String(), Type.Null()]),
            Type.Integer(),
            Type.Number(),
            Type.Boolean(),
          ]),
          {
            description:
              "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
            examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
          },
        ),
      ),
      remote_created_at: Type.Optional(
        Type.Integer({
          description: 'The time the company was created by you.',
          examples: [1394531169],
        }),
      ),
      update_last_request_at: Type.Optional(
        Type.Boolean({
          description: "Set to true to update the company's last seen time to now.",
          examples: [true],
        }),
      ),
      monthly_spend: Type.Optional(
        Type.Integer({
          description:
            'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
          examples: [1000],
        }),
      ),
    },
    {
      ref: 'create_or_update_company_request',
      description:
        'You can create or update a Company. Send either `company_id` or `id`; a request with neither returns a `400` error.',
    },
  ),
  Type.Null(),
])

export type CreateOrUpdateCompanyRequest = Static<typeof CreateOrUpdateCompanyRequestSchema>

export const UpdateCompanyRequestSchema = Type.Union([
  Type.Object(
    {
      name: Type.Optional(
        Type.String({
          description: 'The name of the Company. Leading and trailing whitespace is removed.',
          examples: ['Intercom'],
        }),
      ),
      update_last_request_at: Type.Optional(
        Type.Boolean({
          description: "Set to true to update the company's last seen time to now.",
          examples: [true],
        }),
      ),
      plan: Type.Optional(
        Type.String({
          description: 'The name of the plan you have associated with the company.',
          examples: ['Enterprise'],
        }),
      ),
      size: Type.Optional(
        Type.Integer({ description: 'The number of employees in this company.', examples: [100] }),
      ),
      website: Type.Optional(
        Type.String({
          description:
            "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
          examples: ['https://www.example.com'],
        }),
      ),
      industry: Type.Optional(
        Type.String({
          description: 'The industry that this company operates in.',
          examples: ['Manufacturing'],
        }),
      ),
      custom_attributes: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Union([Type.String(), Type.Null()]),
            Type.Integer(),
            Type.Number(),
            Type.Boolean(),
          ]),
          {
            description:
              "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
            examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
          },
        ),
      ),
      remote_created_at: Type.Optional(
        Type.Integer({
          description: 'The time the company was created by you.',
          examples: [1394531169],
        }),
      ),
      monthly_spend: Type.Optional(
        Type.Integer({
          description:
            'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
          examples: [1000],
        }),
      ),
    },
    { ref: 'update_company_request', description: 'You can update a Company' },
  ),
  Type.Null(),
])

export type UpdateCompanyRequest = Static<typeof UpdateCompanyRequestSchema>

export const CreateOrUpdateCustomObjectInstanceRequestSchema = Type.Object(
  {
    external_id: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
      }),
    ),
    external_created_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    external_updated_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    custom_attributes: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Union([Type.String(), Type.Null()]),
            Type.Integer(),
            Type.Number(),
            Type.Boolean(),
            Type.Array(Type.String()),
          ]),
          {
            description:
              'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
            examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'create_or_update_custom_object_instance_request',
    description: 'Payload to create or update a Custom Object instance',
  },
)

export type CreateOrUpdateCustomObjectInstanceRequest = Static<
  typeof CreateOrUpdateCustomObjectInstanceRequestSchema
>

export const CreateOrUpdateTagRequestSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 191,
      description:
        'The name of the tag, which will be created if not found, or the new name for the tag if this is an update request. Names are case insensitive and can be at most 191 characters long. Creating a tag with a longer name returns a 400. When updating by `id`, a longer name or one that another tag already has returns 200 with the new name, but the tag keeps its old name.',
      examples: ['Independent'],
    }),
    id: Type.Optional(
      Type.String({ description: 'The id of tag to updates.', examples: ['656452352'] }),
    ),
    ids_to_add: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Intercom ids of the contacts or companies to apply the tag to. A contact id that does not exist returns a 404; a company id that does not exist is skipped. A 404 still leaves the tag created or renamed. The `users` and `companies` arrays in the response are always empty when this field is used.',
        examples: [['536e564f316c83104c000020']],
      }),
    ),
    taggable_type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('company')], {
        description:
          'Whether the ids in `ids_to_add` are contacts or companies. Defaults to `user`.',
        examples: ['user'],
      }),
    ),
  },
  {
    ref: 'create_or_update_tag_request',
    description:
      'You can create or update an existing tag, and optionally apply it to a list of contact or company ids.',
  },
)

export type CreateOrUpdateTagRequest = Static<typeof CreateOrUpdateTagRequestSchema>

export const CreatePhoneSwitchRequestSchema = Type.Union([
  Type.Object(
    {
      phone: Type.String({
        description:
          'Phone number in E.164 format, that will receive the SMS to continue the conversation in the Messenger.',
        examples: ['+1 1234567890'],
      }),
      custom_attributes: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([Type.Union([Type.String(), Type.Null()]), Type.Number(), Type.Boolean()]),
          {
            description:
              "Custom attributes to add to the user or lead's custom data attributes. Values are strings. Numbers and booleans are converted to strings. An empty string, or any array or object value, returns a `422` error with the key `context`. A `null` value is ignored.",
            examples: [{ issue_type: 'Billing', priority: 'High' }],
          },
        ),
      ),
      body: Type.Optional(
        Type.String({
          description:
            "The text of the contact's first message. When you send it, a conversation is created straight away with this text as its first message.",
          examples: ['I need help with my invoice'],
        }),
      ),
      send_notification: Type.Optional(
        Type.Boolean({
          description:
            'Whether to send the SMS with the link to the Messenger. When `false`, no SMS is sent.',
          examples: [true],
          default: true,
        }),
      ),
      user_input_phone: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The phone number as the contact typed it, in national format. When sent with `country`, used in place of `phone` to read the number. `phone` is still required.',
            examples: ['087 234 5678'],
          }),
          Type.Null(),
        ]),
      ),
      country: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The two-letter country code used to read `user_input_phone`. When `country` is `US`, Intercom also looks up the carrier to detect landlines.',
            examples: ['IE'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'create_phone_switch_request', description: 'You can create an phone switch' },
  ),
  Type.Null(),
])

export type CreatePhoneSwitchRequest = Static<typeof CreatePhoneSwitchRequestSchema>

export const CreateTicketReplyWithCommentRequestSchema = Type.Union(
  [ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema],
  { ref: 'create_ticket_reply_with_comment_request' },
)

export type CreateTicketReplyWithCommentRequest = Static<
  typeof CreateTicketReplyWithCommentRequestSchema
>

export const CreateTicketRequestSchema = Type.Object(
  {
    ticket_type_id: Type.String({
      description: 'The ID of the type of ticket you want to create',
      examples: ['1234'],
    }),
    contacts: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            id: Type.String({
              description: 'The identifier for the contact as given by Intercom.',
            }),
          }),
          Type.Object({
            external_id: Type.String({
              description:
                'The external_id you have defined for the contact who is being added as a participant.',
            }),
          }),
          Type.Object({
            email: Type.String({
              description:
                'The email you have defined for the contact who is being added as a participant. If a contact with this email does not exist, one will be created.',
            }),
          }),
        ]),
        {
          description:
            'The list of contacts (users or leads) affected by this ticket. Currently only one is allowed. Required for Customer and Back-office ticket types, and optional for Tracker ticket types.',
          examples: [[{ id: '1234' }]],
        },
      ),
    ),
    conversation_to_link_id: Type.Optional(
      Type.String({
        description:
          'The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:\n - conversation | back-office ticket\n - customer tickets | non-shared back-office ticket\n - conversation | tracker ticket\n - customer ticket | tracker ticket',
        examples: ['1234'],
      }),
    ),
    company_id: Type.Optional(
      Type.String({
        description:
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom',
        examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'The time the ticket was created. If not provided, the current time will be used.',
        examples: [1590000000],
      }),
    ),
    ticket_attributes: Type.Optional(TicketRequestCustomAttributesSchema),
    assignment: Type.Optional(
      Type.Object({
        admin_assignee_id: Type.Optional(
          Type.String({
            description:
              'The ID of the admin to which the ticket is assigned. If not provided, the ticket will be unassigned.',
            examples: ['123'],
          }),
        ),
        team_assignee_id: Type.Optional(
          Type.String({
            description:
              'The ID of the team to which the ticket is assigned. If not provided, the ticket will be unassigned.',
            examples: ['8'],
          }),
        ),
      }),
    ),
    channel: Type.Optional(
      Type.Literal('email', {
        description:
          'The channel for the ticket. Only supported for customer ticket types. Defaults to messenger if not provided.',
        examples: ['email'],
      }),
    ),
  },
  { ref: 'create_ticket_request', description: 'You can create a Ticket' },
)

export type CreateTicketRequest = Static<typeof CreateTicketRequestSchema>

export const CreateTicketTypeAttributeRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the ticket type attribute',
      examples: ['Bug Priority'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'The description of the attribute presented to the teammate or contact',
        examples: ['Priority level of the bug'],
      }),
    ),
    data_type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('list'),
        Type.Literal('integer'),
        Type.Literal('decimal'),
        Type.Literal('boolean'),
        Type.Literal('datetime'),
        Type.Literal('files'),
      ],
      { description: 'The data type of the attribute', examples: ['string'] },
    ),
    required_to_create: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        examples: [false],
        default: false,
      }),
    ),
    required_to_create_for_contacts: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        examples: [false],
        default: false,
      }),
    ),
    visible_on_create: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        examples: [true],
        default: true,
      }),
    ),
    visible_to_contacts: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        examples: [true],
        default: true,
      }),
    ),
    multiline: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        examples: [false],
      }),
    ),
    list_items: Type.Optional(
      Type.String({
        description:
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        examples: ['Low Priority,Medium Priority,High Priority'],
      }),
    ),
    allow_multiple_values: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'create_ticket_type_attribute_request',
    description: 'You can create a Ticket Type Attribute',
  },
)

export type CreateTicketTypeAttributeRequest = Static<typeof CreateTicketTypeAttributeRequestSchema>

export const CreateTicketTypeRequestSchema = Type.Union([
  Type.Object(
    {
      name: Type.String({ description: 'The name of the ticket type.', examples: ['Bug'] }),
      description: Type.Optional(
        Type.String({
          description: 'The description of the ticket type.',
          examples: ['Used for tracking bugs'],
        }),
      ),
      category: Type.Union(
        [Type.Literal('Customer'), Type.Literal('Back-office'), Type.Literal('Tracker')],
        { description: 'Category of the Ticket Type.', examples: ['Customer'] },
      ),
      icon: Type.Optional(
        Type.String({
          description: 'The icon of the ticket type.',
          examples: ['🐞'],
          default: '🎟️',
        }),
      ),
      is_internal: Type.Optional(
        Type.Boolean({
          description:
            'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
          examples: [false],
          default: false,
        }),
      ),
    },
    {
      ref: 'create_ticket_type_request',
      description:
        'The request payload for creating a ticket type.\n  You can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
    },
  ),
  Type.Null(),
])

export type CreateTicketTypeRequest = Static<typeof CreateTicketTypeRequestSchema>

export const CallSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `call`.",
        examples: ['call'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the call.', examples: ['123'] })),
    conversation_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The id of the conversation associated with the call, if any.',
          examples: ['456'],
        }),
        Type.Null(),
      ]),
    ),
    admin_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The id of the admin associated with the call, if any.',
          examples: ['789'],
        }),
        Type.Null(),
      ]),
    ),
    contact_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The id of the contact associated with the call, if any.',
          examples: ['6762f0dd1bb69f9f2193bb83'],
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.String({ description: 'The current state of the call.', examples: ['ended'] }),
    ),
    initiated_at: Type.Optional(DatetimeSchema),
    answered_at: Type.Optional(DatetimeSchema),
    ended_at: Type.Optional(DatetimeSchema),
    created_at: Type.Optional(DatetimeSchema),
    updated_at: Type.Optional(DatetimeSchema),
    recording_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'API URL to download or redirect to the call recording if available.',
          examples: ['https://api.intercom.io/calls/123/recording'],
        }),
        Type.Null(),
      ]),
    ),
    transcription_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'API URL to download or redirect to the call transcript if available.',
          examples: ['https://api.intercom.io/calls/123/transcript'],
        }),
        Type.Null(),
      ]),
    ),
    call_type: Type.Optional(
      Type.String({ description: 'The type of call.', examples: ['phone'] }),
    ),
    direction: Type.Optional(
      Type.String({ description: 'The direction of the call.', examples: ['outbound'] }),
    ),
    ended_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reason for the call end, if applicable.',
          examples: ['missed'],
        }),
        Type.Null(),
      ]),
    ),
    phone: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The phone number involved in the call, in E.164 format.',
          examples: ['+15551234567'],
        }),
        Type.Null(),
      ]),
    ),
    fin_recording_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'API URL to the AI Agent (Fin) call recording if available.',
        }),
        Type.Null(),
      ]),
    ),
    fin_transcription_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'API URL to the AI Agent (Fin) call transcript if available.',
        }),
        Type.Null(),
      ]),
    ),
    duration: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "Total call duration in seconds from the caller's perspective. For inbound calls, measured from initiated to ended. For outbound calls, measured from answered to ended. Null until the call ends, and for outbound calls that were never answered.",
          examples: [900],
        }),
        Type.Null(),
      ]),
    ),
    talk_time: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Total time in seconds the agent and customer were connected.',
          examples: [300],
        }),
        Type.Null(),
      ]),
    ),
    queue_time: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Total time in seconds the caller waited in queue before connecting, when assigned to a team.',
          examples: [45],
        }),
        Type.Null(),
      ]),
    ),
    hold_time: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Total time in seconds the caller was placed on hold during the call.',
          examples: [60],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'call', description: 'Represents a phone call in Intercom' },
)

export type Call = Static<typeof CallSchema>

export const CallListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      }),
    ),
    data: Type.Optional(Type.Array(CallSchema, { description: 'A list of calls.' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total number of items available.', examples: [0] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
  },
  { ref: 'call_list', description: 'A paginated list of calls.' },
)

export type CallList = Static<typeof CallListSchema>

export const CallTranscriptTurnSchema = Type.Object(
  {
    start_time: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description:
          'The start time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
        examples: ['0.0'],
      }),
    ),
    end_time: Type.Optional(
      Type.Union([Type.String(), Type.Number()], {
        description:
          'The end time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
        examples: ['3.00'],
      }),
    ),
    speaker_label: Type.Optional(
      Type.String({
        description: 'The diarization label for the speaker.',
        examples: ['Teammate 1'],
      }),
    ),
    speaker: Type.Optional(
      Type.String({
        description: 'The diarization label for the speaker. Same value as `speaker_label`.',
        examples: ['Teammate 1'],
      }),
    ),
    content: Type.Optional(
      Type.String({
        description: 'The transcribed text spoken during this turn.',
        examples: ['Hello, thanks for calling. How can I help today?'],
      }),
    ),
    speaker_type: Type.Optional(
      Type.String({
        description:
          'The type of the speaker - either `admin` for a teammate or `user` for a contact. Absent on Fin Voice call transcripts and on calls transcribed before speaker attribution shipped, where only `speaker_label` identifies the speaker.',
        examples: ['admin'],
      }),
    ),
    speaker_id: Type.Optional(
      Type.String({
        description: 'The id of the teammate or contact who is the speaker.',
        examples: ['789'],
      }),
    ),
    article_sources: Type.Optional(
      Type.Array(
        Type.Object({
          title: Type.Optional(
            Type.String({
              description: 'The title of the cited source.',
              examples: ['Password Reset Guide'],
            }),
          ),
          entity_type: Type.Optional(
            Type.Integer({ description: 'The type of the cited entity.', examples: [120] }),
          ),
          entity_id: Type.Optional(
            Type.String({ description: 'The id of the cited entity.', examples: ['8185560'] }),
          ),
        }),
        {
          description:
            'Sources Fin cited during this turn. Only present on Fin Voice call transcripts.',
          examples: [[{ title: 'Password Reset Guide', entity_type: 120, entity_id: '8185560' }]],
        },
      ),
    ),
    triggered_guidance: Type.Optional(
      Type.Array(
        Type.Object({
          match_type: Type.Optional(
            Type.String({ description: 'How the rule was matched.', examples: ['clarification'] }),
          ),
          rule_id: Type.Optional(
            Type.String({ description: 'The id of the matched guidance rule.', examples: ['3'] }),
          ),
          rule_text: Type.Optional(
            Type.String({
              description: 'The text of the matched guidance rule.',
              examples: [
                "If the customer asks about pricing, ask which plan they're interested in before answering",
              ],
            }),
          ),
        }),
        {
          description:
            'Guidance rules that Fin matched during this turn. Only present on Fin Voice call transcripts.',
          examples: [
            [
              {
                match_type: 'clarification',
                rule_id: '3',
                rule_text:
                  "If the customer asks about pricing, ask which plan they're interested in before answering",
              },
            ],
          ],
        },
      ),
    ),
  },
  { ref: 'call_transcript_turn', description: 'A single turn in a call transcript.' },
)

export type CallTranscriptTurn = Static<typeof CallTranscriptTurnSchema>

export const CustomAttributesRequestSchema = Type.Record(
  Type.String(),
  Type.Union([
    Type.String(),
    Type.Integer(),
    Type.Number(),
    Type.Boolean(),
    DatetimeSchema,
    CustomObjectInstanceListSchema,
  ]),
  {
    ref: 'custom_attributes_request',
    description:
      'The custom attributes which are set on this object, as key-value pairs. For relationship attributes the value should be a list of custom object instance models. Only attributes a caller may set should be sent here — attributes Intercom generates are returned in responses only.',
    examples: [
      {
        paid_subscriber: true,
        monthly_spend: 155.5,
        team_mates: 9,
        start_date_iso8601: '2023-03-04T09:46:14Z',
        end_date_timestamp: 1677923174,
      },
    ],
  },
)

export type CustomAttributesRequest = Static<typeof CustomAttributesRequestSchema>

export const CustomObjectInstanceDeletedSchema = Type.Object(
  {
    object: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the Custom Object type that defines the structure of the Custom Object instance.',
        examples: ['Order'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The Intercom defined id representing the Custom Object instance.',
        examples: ['123'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the Custom Object instance is deleted or not.',
        examples: [true],
      }),
    ),
  },
  { ref: 'custom_object_instance_deleted', description: 'deleted custom object instance object' },
)

export type CustomObjectInstanceDeleted = Static<typeof CustomObjectInstanceDeletedSchema>

export const CustomObjectInstanceNotFoundSchema = Type.Object(
  {
    found: Type.Boolean({
      description: 'Always `false`. Only present on this response.',
      examples: [false],
    }),
    id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The requested id, echoed back. Null when looked up by `external_id`.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The requested external_id, echoed back. Null when looked up by `id`.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The identifier of the custom object type that was queried.',
        examples: ['Order'],
      }),
    ),
    custom_attributes: Type.Optional(Type.Object({}, { description: 'Always an empty object.' })),
    external_created_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    external_updated_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    created_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    updated_at: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  {
    ref: 'custom_object_instance_not_found',
    description:
      'Returned with HTTP 200 (not 404) when the custom object type exists but no instance matches the requested id or external_id.',
  },
)

export type CustomObjectInstanceNotFound = Static<typeof CustomObjectInstanceNotFoundSchema>

export const CustomObjectInstancesPaginatedListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({
        description: 'A count of the total number of custom object instances.',
        examples: [2],
      }),
    ),
    data: Type.Optional(
      Type.Array(CustomObjectInstanceSchema, {
        description: 'An array of Custom Object Instance objects.',
      }),
    ),
  },
  {
    ref: 'custom_object_instances_paginated_list',
    description: 'A paginated list of custom object instances.',
  },
)

export type CustomObjectInstancesPaginatedList = Static<
  typeof CustomObjectInstancesPaginatedListSchema
>

export const DataAttributeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('data_attribute', {
        description: 'Value is `data_attribute`.',
        examples: ['data_attribute'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier for the data attribute which is given by Intercom. Only available for custom attributes.',
        examples: [12878],
      }),
    ),
    model: Type.Optional(
      Type.Union([Type.Literal('contact'), Type.Literal('company')], {
        description:
          'Value is `contact` for user/lead attributes and `company` for company attributes.',
        examples: ['contact'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the attribute.', examples: ['paid_subscriber'] }),
    ),
    full_name: Type.Optional(
      Type.String({
        description:
          "Full name of the attribute. Should match the name unless it's a nested attribute. We can split full_name on `.` to access nested user object values.",
        examples: ['custom_attributes.paid_subscriber'],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'Readable name of the attribute (i.e. name you see in the UI)',
        examples: ['Paid Subscriber'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Readable description of the attribute.',
        examples: ['Whether the user is a paid subscriber.'],
      }),
    ),
    data_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('string'),
          Type.Literal('integer'),
          Type.Literal('float'),
          Type.Literal('boolean'),
          Type.Literal('date'),
          Type.Literal('datetime'),
          Type.Literal('relationship'),
        ],
        {
          description:
            'The data type of the attribute. A list attribute created with the `options` data type is returned as `string`, with its choices in `options`. `relationship` is a reference to a custom object.',
          examples: ['boolean'],
        },
      ),
    ),
    options: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of predefined options for attribute value.',
        examples: [['true', 'false']],
      }),
    ),
    api_writable: Type.Optional(
      Type.Boolean({ description: 'Can this attribute be updated through API', examples: [true] }),
    ),
    messenger_writable: Type.Optional(
      Type.Boolean({
        description: 'Can this attribute be updated by the Messenger',
        examples: [false],
      }),
    ),
    ui_writable: Type.Optional(
      Type.Boolean({ description: 'Can this attribute be updated in the UI', examples: [true] }),
    ),
    custom: Type.Optional(
      Type.Boolean({ description: 'Set to true if this is a CDA', examples: [true] }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description: 'Is this attribute archived. (Only applicable to CDAs)',
        examples: [false],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the attribute was created as a UTC Unix timestamp',
        examples: [1671028894],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the attribute was last updated as a UTC Unix timestamp',
        examples: [1671028894],
      }),
    ),
    admin_id: Type.Optional(
      Type.String({
        description: 'Teammate who created the attribute. Only applicable to CDAs',
        examples: ['5712945'],
      }),
    ),
  },
  {
    ref: 'data_attribute',
    description:
      'Data Attributes are metadata used to describe your contact and company models. These include standard and custom attributes. By using the data attributes endpoint, you can get the global list of attributes for your workspace, as well as create and archive custom attributes.',
  },
)

export type DataAttribute = Static<typeof DataAttributeSchema>

export const DataAttributeListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(DataAttributeSchema, { description: 'A list of data attributes' }),
    ),
  },
  {
    ref: 'data_attribute_list',
    description:
      'A list of all data attributes belonging to a workspace for contacts or companies.',
  },
)

export type DataAttributeList = Static<typeof DataAttributeListSchema>

export const ConversationAttributeBaseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('conversation_attribute', {
        description: 'Value is `conversation_attribute`.',
        examples: ['conversation_attribute'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The unique identifier for the conversation attribute.',
        examples: [8],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the attribute.', examples: ['api_test_attr'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Readable description of the attribute.',
        examples: ['Created via API test'],
      }),
    ),
    data_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('string'),
          Type.Literal('integer'),
          Type.Literal('list'),
          Type.Literal('decimal'),
          Type.Literal('boolean'),
          Type.Literal('datetime'),
          Type.Literal('relationship'),
          Type.Literal('files'),
        ],
        {
          description:
            'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
          examples: ['string'],
        },
      ),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Whether this attribute is required.', examples: [false] }),
    ),
    visible_to_team_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Team IDs that can see this attribute. Empty array means all teams.',
        examples: [[]],
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({ description: 'Whether this attribute is archived.', examples: [false] }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the attribute was created as a UTC Unix timestamp.',
        examples: [1778239701],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time the attribute was last updated as a UTC Unix timestamp.',
        examples: [1778239701],
      }),
    ),
    admin_id: Type.Optional(
      Type.Union([
        Type.String({
          description: "ID of the admin who created the attribute, or `null` if there isn't one.",
          examples: ['16'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'conversation_attribute_base' },
)

export type ConversationAttributeBase = Static<typeof ConversationAttributeBaseSchema>

export const ConversationAttributeStringTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({
      data_type: Type.Optional(Type.Literal('string')),
      multiline: Type.Optional(
        Type.Boolean({
          description: 'Whether this string attribute is multiline.',
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'conversation_attribute_string_type' },
)

export type ConversationAttributeStringType = Static<typeof ConversationAttributeStringTypeSchema>

export const ConversationAttributeIntegerTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('integer')) }),
  ],
  { ref: 'conversation_attribute_integer_type' },
)

export type ConversationAttributeIntegerType = Static<typeof ConversationAttributeIntegerTypeSchema>

export const ConversationAttributeOptionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique UUID identifier for this option. Use this value as `option_id` in the options management endpoints.',
        examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'The display label for the option.', examples: ['High'] }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description: 'Whether this option is archived (soft-deleted).',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'conversation_attribute_option',
    description: 'A single option on a list-type conversation attribute.',
  },
)

export type ConversationAttributeOption = Static<typeof ConversationAttributeOptionSchema>

export const ConversationAttributeListTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({
      data_type: Type.Optional(Type.Literal('list')),
      options: Type.Optional(
        Type.Array(ConversationAttributeOptionSchema, {
          description:
            'Predefined options for this attribute. Each option has a unique UUID used to identify it in the options management endpoints.',
        }),
      ),
    }),
  ],
  { ref: 'conversation_attribute_list_type' },
)

export type ConversationAttributeListType = Static<typeof ConversationAttributeListTypeSchema>

export const ConversationAttributeDecimalTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('decimal')) }),
  ],
  { ref: 'conversation_attribute_decimal_type' },
)

export type ConversationAttributeDecimalType = Static<typeof ConversationAttributeDecimalTypeSchema>

export const ConversationAttributeBooleanTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('boolean')) }),
  ],
  { ref: 'conversation_attribute_boolean_type' },
)

export type ConversationAttributeBooleanType = Static<typeof ConversationAttributeBooleanTypeSchema>

export const ConversationAttributeDatetimeTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('datetime')) }),
  ],
  { ref: 'conversation_attribute_datetime_type' },
)

export type ConversationAttributeDatetimeType = Static<
  typeof ConversationAttributeDatetimeTypeSchema
>

export const ConversationAttributeRelationshipTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({
      data_type: Type.Optional(Type.Literal('relationship')),
      reference: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(
              Type.Union([Type.Literal('one'), Type.Literal('many')], {
                description: 'The cardinality of the relationship: `one` or `many`.',
                examples: ['many'],
              }),
            ),
            object_type_id: Type.Optional(
              Type.String({
                description: 'The ID of the related custom object type.',
                examples: ['Test_Object'],
              }),
            ),
          },
          { description: 'Reference configuration for related objects.' },
        ),
      ),
    }),
  ],
  { ref: 'conversation_attribute_relationship_type' },
)

export type ConversationAttributeRelationshipType = Static<
  typeof ConversationAttributeRelationshipTypeSchema
>

export const ConversationAttributeFilesTypeSchema = Type.Intersect(
  [
    ConversationAttributeBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('files')) }),
  ],
  { ref: 'conversation_attribute_files_type' },
)

export type ConversationAttributeFilesType = Static<typeof ConversationAttributeFilesTypeSchema>

export const ConversationAttributeSchema = Type.Union(
  [
    Type.Intersect([
      ConversationAttributeStringTypeSchema,
      Type.Object({ data_type: Type.Literal('string') }),
    ]),
    Type.Intersect([
      ConversationAttributeIntegerTypeSchema,
      Type.Object({ data_type: Type.Literal('integer') }),
    ]),
    Type.Intersect([
      ConversationAttributeListTypeSchema,
      Type.Object({ data_type: Type.Literal('list') }),
    ]),
    Type.Intersect([
      ConversationAttributeDecimalTypeSchema,
      Type.Object({ data_type: Type.Literal('decimal') }),
    ]),
    Type.Intersect([
      ConversationAttributeBooleanTypeSchema,
      Type.Object({ data_type: Type.Literal('boolean') }),
    ]),
    Type.Intersect([
      ConversationAttributeDatetimeTypeSchema,
      Type.Object({ data_type: Type.Literal('datetime') }),
    ]),
    Type.Intersect([
      ConversationAttributeRelationshipTypeSchema,
      Type.Object({ data_type: Type.Literal('relationship') }),
    ]),
    Type.Intersect([
      ConversationAttributeFilesTypeSchema,
      Type.Object({ data_type: Type.Literal('files') }),
    ]),
  ],
  {
    ref: 'conversation_attribute',
    description:
      'Conversation Attributes represent custom metadata fields for conversations. They support type-specific properties: strings (multiline), lists (options), and relationships (reference).',
  },
)

export type ConversationAttribute = Static<typeof ConversationAttributeSchema>

export const ConversationAttributeListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(ConversationAttributeSchema, {
        description: 'A list of conversation attributes.',
      }),
    ),
  },
  {
    ref: 'conversation_attribute_list',
    description: 'A list of all conversation attributes belonging to a workspace.',
  },
)

export type ConversationAttributeList = Static<typeof ConversationAttributeListSchema>

export const CreateConversationAttributeOptionRequestSchema = Type.Object(
  { label: Type.String({ description: 'The label for the new option.', examples: ['High'] }) },
  {
    ref: 'create_conversation_attribute_option_request',
    description: 'Payload for adding a new option to a list-type conversation attribute.',
  },
)

export type CreateConversationAttributeOptionRequest = Static<
  typeof CreateConversationAttributeOptionRequestSchema
>

export const UpdateConversationAttributeOptionRequestSchema = Type.Object(
  {
    label: Type.String({ description: 'The updated label for the option.', examples: ['Renamed'] }),
  },
  {
    ref: 'update_conversation_attribute_option_request',
    description: 'Payload for renaming a list option on a conversation attribute.',
  },
)

export type UpdateConversationAttributeOptionRequest = Static<
  typeof UpdateConversationAttributeOptionRequestSchema
>

export const CreateConversationAttributeRequestBaseSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the attribute.', examples: ['api_test_attr'] }),
    description: Type.Optional(
      Type.String({
        description: 'Readable description of the attribute.',
        examples: ['Created via API test'],
      }),
    ),
    data_type: Type.Union(
      [
        Type.Literal('string'),
        Type.Literal('integer'),
        Type.Literal('list'),
        Type.Literal('decimal'),
        Type.Literal('boolean'),
        Type.Literal('datetime'),
        Type.Literal('relationship'),
        Type.Literal('files'),
      ],
      {
        description:
          'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
        examples: ['string'],
      },
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Whether this attribute is required.', examples: [false] }),
    ),
    visible_to_team_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Team IDs that can see this attribute. Empty array means all teams.',
        examples: [[]],
      }),
    ),
  },
  { ref: 'create_conversation_attribute_request_base' },
)

export type CreateConversationAttributeRequestBase = Static<
  typeof CreateConversationAttributeRequestBaseSchema
>

export const CreateConversationAttributeStringRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({
      data_type: Type.Optional(Type.Literal('string')),
      multiline: Type.Optional(
        Type.Boolean({
          description: 'Whether this string attribute is multiline.',
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'create_conversation_attribute_string_request' },
)

export type CreateConversationAttributeStringRequest = Static<
  typeof CreateConversationAttributeStringRequestSchema
>

export const CreateConversationAttributeIntegerRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('integer')) }),
  ],
  { ref: 'create_conversation_attribute_integer_request' },
)

export type CreateConversationAttributeIntegerRequest = Static<
  typeof CreateConversationAttributeIntegerRequestSchema
>

export const CreateConversationAttributeListRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({
      data_type: Type.Optional(Type.Literal('list')),
      options: Type.Array(CreateConversationAttributeOptionRequestSchema, {
        minItems: 2,
        description:
          'Initial options for this list attribute. Each option must have a `label`. A list attribute needs at least 2 options.',
      }),
    }),
  ],
  { ref: 'create_conversation_attribute_list_request' },
)

export type CreateConversationAttributeListRequest = Static<
  typeof CreateConversationAttributeListRequestSchema
>

export const CreateConversationAttributeDecimalRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('decimal')) }),
  ],
  { ref: 'create_conversation_attribute_decimal_request' },
)

export type CreateConversationAttributeDecimalRequest = Static<
  typeof CreateConversationAttributeDecimalRequestSchema
>

export const CreateConversationAttributeBooleanRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('boolean')) }),
  ],
  { ref: 'create_conversation_attribute_boolean_request' },
)

export type CreateConversationAttributeBooleanRequest = Static<
  typeof CreateConversationAttributeBooleanRequestSchema
>

export const CreateConversationAttributeDatetimeRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('datetime')) }),
  ],
  { ref: 'create_conversation_attribute_datetime_request' },
)

export type CreateConversationAttributeDatetimeRequest = Static<
  typeof CreateConversationAttributeDatetimeRequestSchema
>

export const CreateConversationAttributeRelationshipRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({
      data_type: Type.Optional(Type.Literal('relationship')),
      reference: Type.Object(
        {
          type: Type.Union([Type.Literal('one'), Type.Literal('many')], {
            description: 'The cardinality of the relationship: `one` or `many`.',
          }),
          object_type_id: Type.String({
            description:
              'The ID of the related custom object type. It must match an existing custom object type.',
          }),
        },
        { description: 'Reference configuration for related objects.' },
      ),
    }),
  ],
  { ref: 'create_conversation_attribute_relationship_request' },
)

export type CreateConversationAttributeRelationshipRequest = Static<
  typeof CreateConversationAttributeRelationshipRequestSchema
>

export const CreateConversationAttributeFilesRequestSchema = Type.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    Type.Object({ data_type: Type.Optional(Type.Literal('files')) }),
  ],
  { ref: 'create_conversation_attribute_files_request' },
)

export type CreateConversationAttributeFilesRequest = Static<
  typeof CreateConversationAttributeFilesRequestSchema
>

export const CreateConversationAttributeRequestSchema = Type.Union(
  [
    Type.Intersect([
      CreateConversationAttributeStringRequestSchema,
      Type.Object({ data_type: Type.Literal('string') }),
    ]),
    Type.Intersect([
      CreateConversationAttributeIntegerRequestSchema,
      Type.Object({ data_type: Type.Literal('integer') }),
    ]),
    Type.Intersect([
      CreateConversationAttributeListRequestSchema,
      Type.Object({ data_type: Type.Literal('list') }),
    ]),
    Type.Intersect([
      CreateConversationAttributeDecimalRequestSchema,
      Type.Object({ data_type: Type.Literal('decimal') }),
    ]),
    Type.Intersect([
      CreateConversationAttributeBooleanRequestSchema,
      Type.Object({ data_type: Type.Literal('boolean') }),
    ]),
    Type.Intersect([
      CreateConversationAttributeDatetimeRequestSchema,
      Type.Object({ data_type: Type.Literal('datetime') }),
    ]),
    Type.Intersect([
      CreateConversationAttributeRelationshipRequestSchema,
      Type.Object({ data_type: Type.Literal('relationship') }),
    ]),
    Type.Intersect([
      CreateConversationAttributeFilesRequestSchema,
      Type.Object({ data_type: Type.Literal('files') }),
    ]),
  ],
  {
    ref: 'create_conversation_attribute_request',
    description: 'Payload for creating a new conversation attribute.',
  },
)

export type CreateConversationAttributeRequest = Static<
  typeof CreateConversationAttributeRequestSchema
>

export const UpdateConversationAttributeRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the attribute.', examples: ['api_test_renamed'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Readable description of the attribute.',
        examples: ['Updated via API'],
      }),
    ),
    multiline: Type.Optional(
      Type.Boolean({
        description: '(String data type only) Whether this string attribute is multiline.',
        examples: [false],
      }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Whether this attribute is required.', examples: [false] }),
    ),
    visible_to_team_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Team IDs that can see this attribute. Empty array means all teams.',
        examples: [[]],
      }),
    ),
    reference: Type.Optional(
      Type.Object(
        {
          type: Type.Union([Type.Literal('one'), Type.Literal('many')], {
            description: 'The cardinality of the relationship: `one` or `many`.',
          }),
          object_type_id: Type.Optional(
            Type.String({ description: 'The ID of the related custom object type.' }),
          ),
        },
        {
          description: '(Relationship data type only) Reference configuration for related objects.',
        },
      ),
    ),
  },
  {
    ref: 'update_conversation_attribute_request',
    description: 'Payload for updating a conversation attribute.',
  },
)

export type UpdateConversationAttributeRequest = Static<
  typeof UpdateConversationAttributeRequestSchema
>

export const CreateDataConnectorRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the data connector.',
      examples: ['Get Order Status'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A description of what this data connector does.',
        examples: ['Looks up order status from an external service'],
      }),
    ),
    internal_description: Type.Optional(
      Type.String({
        description:
          'The internal description of the data connector. If omitted, it is an empty string.',
      }),
    ),
    http_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('get'),
          Type.Literal('post'),
          Type.Literal('put'),
          Type.Literal('delete'),
          Type.Literal('patch'),
        ],
        { description: 'The HTTP method used when calling the external API.', examples: ['get'] },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        examples: ['https://api.example.com/orders/{{order_id}}/status'],
      }),
    ),
    body: Type.Optional(
      Type.String({ description: 'The request body template. Supports template variables.' }),
    ),
    direct_fin_usage: Type.Optional(
      Type.Boolean({
        description:
          'Whether the connector is used directly by Fin (true) or only in workflows (false). Defaults to false.',
        examples: [false],
      }),
    ),
    audiences: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('leads'), Type.Literal('users'), Type.Literal('visitors')]),
        {
          description: 'The user types this connector is available for.',
          examples: [['leads', 'visitors']],
        },
      ),
    ),
    headers: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'The header name.', examples: ['Content-Type'] }),
          value: Type.String({
            description: 'The header value. Supports template variables.',
            examples: ['application/json'],
          }),
        }),
        {
          description:
            "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        },
      ),
    ),
    data_inputs: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'The parameter name.', examples: ['order_id'] }),
          type: Type.Union(
            [
              Type.Literal('string'),
              Type.Literal('integer'),
              Type.Literal('decimal'),
              Type.Literal('boolean'),
            ],
            { description: 'The parameter type.', examples: ['string'] },
          ),
          description: Type.String({
            description: 'A description of the parameter.',
            examples: ['The order ID to look up'],
          }),
          required: Type.Boolean({
            description: 'Whether the parameter is required.',
            examples: [true],
          }),
          default_value: Type.Optional(
            Type.String({
              description:
                'The default value for the parameter. Defaults to an empty string if omitted.',
            }),
          ),
        }),
        { description: 'Input parameters accepted by the connector.' },
      ),
    ),
    customer_authentication: Type.Optional(
      Type.Boolean({
        description:
          'Whether the connector requires customer authentication before executing. Defaults to false.',
        examples: [false],
      }),
    ),
    bypass_authentication: Type.Optional(
      Type.Boolean({
        description:
          'Whether authentication is bypassed entirely (public endpoint). Defaults to false.',
        examples: [false],
      }),
    ),
    enforce_auth: Type.Optional(
      Type.Boolean({
        description:
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
      }),
    ),
    validate_missing_attributes: Type.Optional(
      Type.Boolean({
        description:
          'Whether to validate that all required data inputs have values before executing.',
        examples: [false],
      }),
    ),
    mock_response: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
          examples: [{ order: { id: 12345, status: 'shipped' } }],
        },
      ),
    ),
    token_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of authentication tokens to attach to this data connector.',
        examples: [['1234', '5678']],
      }),
    ),
  },
  {
    ref: 'create_data_connector_request',
    description: 'You can create a data connector by providing the required parameters.',
  },
)

export type CreateDataConnectorRequest = Static<typeof CreateDataConnectorRequestSchema>

export const UpdateDataConnectorRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the data connector.',
        examples: ['Updated Connector Name'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description of what this data connector does.',
        examples: ['Updated description'],
      }),
    ),
    internal_description: Type.Optional(
      Type.String({
        description:
          "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('live')], {
        description: 'The desired state of the connector.',
      }),
    ),
    http_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('get'),
          Type.Literal('post'),
          Type.Literal('put'),
          Type.Literal('delete'),
          Type.Literal('patch'),
        ],
        { description: 'The HTTP method used by the data connector.', examples: ['post'] },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        examples: ['https://api.example.com/orders/{{order_id}}/status'],
      }),
    ),
    body: Type.Optional(
      Type.String({ description: 'The request body template. Supports template variables.' }),
    ),
    direct_fin_usage: Type.Optional(
      Type.Boolean({
        description: 'Whether this connector is used directly by Fin.',
        examples: [false],
      }),
    ),
    audiences: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('leads'), Type.Literal('users'), Type.Literal('visitors')]),
        {
          description: 'The audience types this connector targets.',
          examples: [['leads', 'users']],
        },
      ),
    ),
    headers: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'The header name.', examples: ['Content-Type'] }),
          value: Type.String({
            description: 'The header value. Supports template variables.',
            examples: ['application/json'],
          }),
        }),
        {
          description:
            "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        },
      ),
    ),
    data_inputs: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({
            description: 'The name of the input parameter.',
            examples: ['order_id'],
          }),
          type: Type.Union(
            [
              Type.Literal('string'),
              Type.Literal('integer'),
              Type.Literal('decimal'),
              Type.Literal('boolean'),
            ],
            { description: 'The data type of the input.', examples: ['string'] },
          ),
          description: Type.String({
            description: 'A description of the input parameter. Required for each input.',
            examples: ['The order ID to look up'],
          }),
          required: Type.Boolean({
            description: 'Whether this input is required.',
            examples: [true],
          }),
          default_value: Type.Optional(
            Type.String({ description: 'The default value for this input, if any.' }),
          ),
        }),
        {
          description:
            'The input parameters accepted by this data connector. Replaces all existing inputs.',
        },
      ),
    ),
    customer_authentication: Type.Optional(
      Type.Boolean({
        description: 'Whether OTP authentication is enabled for this connector.',
        examples: [false],
      }),
    ),
    bypass_authentication: Type.Optional(
      Type.Boolean({
        description: 'Whether authentication is bypassed for this connector.',
        examples: [false],
      }),
    ),
    enforce_auth: Type.Optional(
      Type.Boolean({
        description:
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
      }),
    ),
    validate_missing_attributes: Type.Optional(
      Type.Boolean({
        description: 'Whether to validate missing attributes before execution.',
        examples: [true],
      }),
    ),
    mock_response: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
          examples: [{ order: { id: 12345, status: 'shipped' } }],
        },
      ),
    ),
    token_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
        examples: [['1234', '5678']],
      }),
    ),
  },
  {
    ref: 'update_data_connector_request',
    description:
      "Update an existing data connector. All fields are optional — only provided fields will be updated. Set `state` to `live` or `draft` to change the connector's state.\n",
  },
)

export type UpdateDataConnectorRequest = Static<typeof UpdateDataConnectorRequestSchema>

export const DataConnectorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('data_connector', {
        description: 'The type of object - `data_connector`.',
        examples: ['data_connector'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the data connector.',
        examples: ['12345'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the data connector.',
        examples: ['Order Status Service'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of what this data connector does.',
          examples: ['Fetches order status from external fulfillment API'],
        }),
        Type.Null(),
      ]),
    ),
    internal_description: Type.Optional(
      Type.String({ description: 'The internal description of the data connector.' }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('live')], {
        description: 'The current state of the data connector.',
        examples: ['live'],
      }),
    ),
    http_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('get'),
          Type.Literal('post'),
          Type.Literal('put'),
          Type.Literal('delete'),
          Type.Literal('patch'),
        ],
        { description: 'The HTTP method used by the data connector.', examples: ['post'] },
      ),
    ),
    enforce_auth: Type.Optional(
      Type.Boolean({
        description: 'Whether authentication is enforced for this connector.',
        examples: [true],
      }),
    ),
    direct_fin_usage: Type.Optional(
      Type.Boolean({
        description: 'Whether this data connector is assigned to Fin for direct usage.',
        examples: [false],
      }),
    ),
    created_by_admin_id: Type.Optional(
      Type.String({
        description: 'The ID of the admin who created this data connector.',
        examples: ['12345'],
      }),
    ),
    updated_by_admin_id: Type.Optional(
      Type.String({
        description: 'The ID of the admin who last updated this data connector.',
        examples: ['12345'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the data connector was created.',
        examples: ['2025-11-15T09:30:00Z'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the data connector was last updated.',
        examples: ['2026-01-20T14:22:15Z'],
      }),
    ),
    execution_results_url: Type.Optional(
      Type.String({
        description: 'The URL path to fetch execution results for this connector.',
        examples: ['/data_connectors/12345/execution_results'],
      }),
    ),
  },
  {
    ref: 'data_connector',
    description:
      'A data connector allows you to make HTTP requests to external APIs from Intercom workflows and AI agents.\n',
  },
)

export type DataConnector = Static<typeof DataConnectorSchema>

export const DataConnectorDetailSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('data_connector', {
        description: 'The type of object - `data_connector`.',
        examples: ['data_connector'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the data connector.',
        examples: ['12345'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the data connector.',
        examples: ['Order Status Service'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of what this data connector does.',
          examples: ['Fetches order status from external fulfillment API'],
        }),
        Type.Null(),
      ]),
    ),
    internal_description: Type.Optional(
      Type.String({ description: 'The internal description of the data connector.' }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('live')], {
        description: 'The current state of the data connector.',
        examples: ['live'],
      }),
    ),
    url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
          examples: ['https://api.example.com/orders/{{order_id}}/status'],
        }),
        Type.Null(),
      ]),
    ),
    body: Type.Optional(
      Type.String({
        description: 'The request body template. Supports template variables.',
        examples: ['{"text": "{{message}}"}'],
      }),
    ),
    headers: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'The header name.', examples: ['Authorization'] }),
          ),
          value: Type.Optional(
            Type.String({ description: 'Always `"****"` in responses.', examples: ['****'] }),
          ),
        }),
        {
          description:
            'HTTP headers for the request. Header values are always redacted as `"****"` in responses.',
          examples: [[{ name: 'Authorization', value: '****' }]],
        },
      ),
    ),
    http_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('get'),
          Type.Literal('post'),
          Type.Literal('put'),
          Type.Literal('delete'),
          Type.Literal('patch'),
        ],
        { description: 'The HTTP method used by the data connector.', examples: ['post'] },
      ),
    ),
    direct_fin_usage: Type.Optional(
      Type.Boolean({
        description: 'Whether this connector is used directly by Fin.',
        examples: [false],
      }),
    ),
    audiences: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('users'), Type.Literal('leads'), Type.Literal('visitors')]),
        {
          description: 'The audience types this connector targets.',
          examples: [['users', 'leads']],
        },
      ),
    ),
    execution_type: Type.Optional(
      Type.Union([Type.Literal('server_side'), Type.Literal('client_side')], {
        description: 'How the connector executes.',
        examples: ['server_side'],
      }),
    ),
    configuration_response_type: Type.Optional(
      Type.Union([Type.Literal('test_response_type'), Type.Literal('mock_response_type')], {
        description: 'The expected response format from the connector.',
        examples: ['test_response_type'],
      }),
    ),
    data_transformation_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('full_access'),
          Type.Literal('redacted_access'),
          Type.Literal('code_block_transformation'),
        ],
        { description: 'The type of data transformation applied to the response.' },
      ),
    ),
    transform_code_block: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({
              description:
                "The source code of the transform code block. The API response body is available as `inputs['data']`. The code must `return` the transformed value.",
              examples: [
                'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
              ],
            }),
          ),
          language: Type.Optional(
            Type.String({
              description:
                'The programming language of the transform code block. Currently always `python`.',
              examples: ['python'],
            }),
          ),
        },
        {
          description:
            "The code block used to transform the connector's response. Present only when `data_transformation_type` is\n`code_block_transformation` and a code block exists; otherwise omitted.\n",
          examples: [
            {
              code: 'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
              language: 'python',
            },
          ],
        },
      ),
    ),
    client_function_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the client-side function, if applicable.' }),
        Type.Null(),
      ]),
    ),
    client_function_timeout_ms: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Timeout in milliseconds for the client function, if applicable.',
        }),
        Type.Null(),
      ]),
    ),
    data_inputs: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description: 'The name of the input parameter.',
              examples: ['conversation_id'],
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('string'),
                Type.Literal('integer'),
                Type.Literal('decimal'),
                Type.Literal('boolean'),
              ],
              { description: 'The data type of the input.', examples: ['string'] },
            ),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({ description: 'A description of the input parameter.' }),
              Type.Null(),
            ]),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Whether this input is required.', examples: [true] }),
          ),
          default_value: Type.Optional(
            Type.String({ description: 'The default value for this input, if any.' }),
          ),
        }),
        { description: 'The input parameters accepted by this data connector.' },
      ),
    ),
    response_fields: Type.Optional(
      Type.Array(
        Type.Object({
          path: Type.Optional(
            Type.String({
              description: 'The JSON path of the response field.',
              examples: ['status'],
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('unknown'),
                Type.Literal('string'),
                Type.Literal('integer'),
                Type.Literal('decimal'),
                Type.Literal('datetime'),
                Type.Literal('boolean'),
              ],
              { description: 'The data type of the response field.', examples: ['string'] },
            ),
          ),
          example_value: Type.Optional(
            Type.Union([
              Type.Any({ description: 'An example value for this field.', examples: ['ok'] }),
              Type.Null(),
            ]),
          ),
          redacted: Type.Optional(
            Type.Boolean({
              description: 'Whether this field is redacted in logs.',
              examples: [false],
            }),
          ),
        }),
        { description: 'The fields returned in the connector response.' },
      ),
    ),
    object_mappings: Type.Optional(
      Type.Array(
        Type.Object({
          response_object_path: Type.Optional(Type.String()),
          intercom_object_type: Type.Optional(
            Type.Union([Type.Literal('conversation'), Type.Literal('user')]),
          ),
          attribute_mappings: Type.Optional(
            Type.Array(
              Type.Object({
                response_attribute_path: Type.Optional(Type.String()),
                intercom_attribute_identifier: Type.Optional(Type.String()),
                mapping_type: Type.Optional(
                  Type.Union([Type.Literal('primitive_mapping'), Type.Literal('context_mapping')]),
                ),
              }),
            ),
          ),
          reference_mappings: Type.Optional(
            Type.Array(
              Type.Object({
                intercom_object_type: Type.Optional(
                  Type.Union([Type.Literal('conversation'), Type.Literal('user')]),
                ),
                intercom_attribute_identifier: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
        { description: 'Mappings from connector response objects to Intercom objects.' },
      ),
    ),
    token_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of authentication tokens associated with this connector.',
        examples: [[]],
      }),
    ),
    customer_authentication: Type.Optional(
      Type.Boolean({
        description: 'Whether OTP authentication is enabled for this connector.',
        examples: [false],
      }),
    ),
    bypass_authentication: Type.Optional(
      Type.Boolean({
        description: 'Whether authentication is bypassed for this connector.',
        examples: [false],
      }),
    ),
    enforce_auth: Type.Optional(
      Type.Boolean({
        description: 'Whether authentication is enforced for this connector.',
        examples: [true],
      }),
    ),
    validate_missing_attributes: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether to validate missing attributes before execution.' }),
        Type.Null(),
      ]),
    ),
    created_by_admin_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ID of the admin who created this connector.',
          examples: ['456'],
        }),
        Type.Null(),
      ]),
    ),
    updated_by_admin_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ID of the admin who last updated this connector.',
          examples: ['456'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the data connector was created.',
        examples: ['2025-11-15T09:30:00Z'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the data connector was last updated.',
        examples: ['2026-01-20T14:22:15Z'],
      }),
    ),
    execution_results_url: Type.Optional(
      Type.String({
        description: 'The URL path to fetch execution results for this connector.',
        examples: ['/data_connectors/12345/execution_results'],
      }),
    ),
  },
  {
    ref: 'data_connector_detail',
    description:
      'Full detail view of a data connector, returned by `GET /data_connectors/{id}`, `POST /data_connectors`, and `PATCH /data_connectors/{id}`.\nIncludes configuration, data inputs, response fields, and object mappings.\n',
  },
)

export type DataConnectorDetail = Static<typeof DataConnectorDetailSchema>

export const DataConnectorExecutionResultSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('data_connector.execution', {
        description: 'The type of object - `data_connector.execution`.',
        examples: ['data_connector.execution'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the execution result.',
        examples: ['99001'],
      }),
    ),
    data_connector_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the data connector that produced this result.',
        examples: ['12345'],
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Whether the execution was successful.', examples: [true] }),
    ),
    http_status: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The HTTP status code returned by the external API.',
          examples: [200],
        }),
        Type.Null(),
      ]),
    ),
    http_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('get'),
          Type.Literal('post'),
          Type.Literal('put'),
          Type.Literal('delete'),
          Type.Literal('patch'),
        ],
        { description: 'The HTTP method used for the request.', examples: ['post'] },
      ),
    ),
    error_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('request_configuration_error'),
            Type.Literal('faraday_error'),
            Type.Literal('3rd_party_error'),
            Type.Literal('response_mapping_error'),
            Type.Literal('token_refresh_error'),
            Type.Literal('fin_action_response_formatting_error'),
            Type.Literal('fin_action_identity_verification_error'),
            Type.Literal('email_verification_error'),
            Type.Literal('non_fin_standalone_action_identity_verification_error'),
            Type.Literal('request_validation_error'),
            Type.Literal('client_side_action_error'),
            Type.Literal('code_block_transformation_error'),
            Type.Literal('otp_preview_not_supported_error'),
          ],
          {
            description: 'The type of error that occurred, if any.',
            examples: ['3rd_party_error'],
          },
        ),
        Type.Null(),
      ]),
    ),
    error_message: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A human-readable error message. Any http or https URLs in it are redacted the same way as `request_url`; the rest of the message is returned as is.',
          examples: ['Connection refused'],
        }),
        Type.Null(),
      ]),
    ),
    execution_time_ms: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The execution time in milliseconds.', examples: [245] }),
        Type.Null(),
      ]),
    ),
    source_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('custom_bot'),
            Type.Literal('inbound_custom_bot'),
            Type.Literal('button_custom_bot'),
            Type.Literal('answer'),
            Type.Literal('workflow'),
            Type.Literal('saved_reply'),
            Type.Literal('triggerable_custom_bot'),
            Type.Literal('inbox'),
            Type.Literal('fin'),
            Type.Literal('synthetic_test'),
          ],
          {
            description: 'The type of source that triggered this execution.',
            examples: ['workflow'],
          },
        ),
        Type.Null(),
      ]),
    ),
    source_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The identifier of the source that triggered this execution.',
          examples: ['5001'],
        }),
        Type.Null(),
      ]),
    ),
    conversation_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The conversation associated with this execution, if any.',
          examples: ['8001'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the execution occurred.',
        examples: ['2026-02-10T18:15:32Z'],
      }),
    ),
    request_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The request URL. Query parameters, userinfo, and fragments are redacted. For some hosts that put credentials in the path, the path is removed too. A suffix such as ` [query params redacted]` or ` [credentials redacted]` is appended when anything is redacted, and a URL that cannot be parsed becomes `[invalid URL redacted]`.',
          examples: ['https://api.example.com/webhook'],
        }),
        Type.Null(),
      ]),
    ),
    request_body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The request body sent to the external API.',
          examples: ['{"message": "hello"}'],
        }),
        Type.Null(),
      ]),
    ),
    response_body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The response body from the external API.',
          examples: ['{"status": "ok"}'],
        }),
        Type.Null(),
      ]),
    ),
    raw_response_body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The raw (unmapped) response body.',
          examples: ['{"status": "ok"}'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'data_connector_execution_result',
    description: 'An execution result from a data connector HTTP request.',
  },
)

export type DataConnectorExecutionResult = Static<typeof DataConnectorExecutionResultSchema>

export const DataConnectorExecutionResultListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object - `list`.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(DataConnectorExecutionResultSchema, {
        description: 'An array of execution result objects.',
      }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
          per_page: Type.Optional(
            Type.Integer({ description: 'The number of results per page.', examples: [10] }),
          ),
          next: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  starting_after: Type.Optional(
                    Type.String({
                      description: 'The cursor value to use for the next page.',
                      examples: ['WzE3NzA3NDU1MTUuMCw5OTAwMCxudWxsXQ=='],
                    }),
                  ),
                },
                { description: 'Cursor for the next page of results.' },
              ),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Pagination information.' },
      ),
    ),
  },
  {
    ref: 'data_connector_execution_result_list',
    description: 'A paginated list of data connector execution results.',
  },
)

export type DataConnectorExecutionResultList = Static<typeof DataConnectorExecutionResultListSchema>

export const DataConnectorListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object - `list`.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(DataConnectorSchema, { description: 'An array of data connector objects.' }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
          per_page: Type.Optional(
            Type.Integer({ description: 'The number of results per page.', examples: [20] }),
          ),
          next: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  starting_after: Type.Optional(
                    Type.String({
                      description: 'The cursor value to use for the next page.',
                      examples: ['WzE3Njg5MTg5MzUuMCwxMjM0NSxudWxsXQ=='],
                    }),
                  ),
                },
                { description: 'Cursor for the next page of results.' },
              ),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Pagination information.' },
      ),
    ),
  },
  { ref: 'data_connector_list', description: 'A paginated list of data connectors.' },
)

export type DataConnectorList = Static<typeof DataConnectorListSchema>

export const DataConnectorVersionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('data_connector_version', {
        description: 'The type of object - `data_connector_version`.',
        examples: ['data_connector_version'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('live'),
          Type.Literal('paused'),
          Type.Literal('draft'),
          Type.Literal('previously_live'),
        ],
        { description: 'The status of this version today.', examples: ['live'] },
      ),
    ),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A note describing this version, if one has been set.',
          examples: ['Switched to the v2 orders endpoint'],
        }),
        Type.Null(),
      ]),
    ),
    author: Type.Optional(
      Type.Union([
        Type.Object(
          {
            id: Type.Optional(
              Type.Integer({
                description: 'The unique identifier of the teammate.',
                examples: [456],
              }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the teammate.', examples: ['Alice Admin'] }),
            ),
          },
          { description: 'The teammate who created this version.' },
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this version was created.',
        examples: ['2026-09-14T10:02:11Z'],
      }),
    ),
    entity_version_id: Type.Optional(
      Type.Integer({
        description:
          'The identifier of this version. Use it as `version_id` when retrieving or updating a version.',
        examples: [9821],
      }),
    ),
    definition: Type.Optional(
      Type.Union([
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                description: 'The name of the data connector.',
                examples: ['Order Status Service'],
              }),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ description: 'A description of what this data connector does.' }),
                Type.Null(),
              ]),
            ),
            internal_description: Type.Optional(
              Type.Union([
                Type.String({ description: 'The internal description of the data connector.' }),
                Type.Null(),
              ]),
            ),
            state: Type.Optional(
              Type.String({
                description: 'The state of the data connector at this version.',
                examples: ['live'],
              }),
            ),
            url: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
                }),
                Type.Null(),
              ]),
            ),
            body: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The request body template. Supports template variables.',
                }),
                Type.Null(),
              ]),
            ),
            headers: Type.Optional(
              Type.Array(
                Type.Object({
                  name: Type.Optional(Type.String({ examples: ['Authorization'] })),
                  value: Type.Optional(
                    Type.String({
                      description: 'Always `"****"` in responses.',
                      examples: ['****'],
                    }),
                  ),
                }),
                {
                  description:
                    'HTTP headers for the request. Header values are always redacted as `"****"`.',
                },
              ),
            ),
            http_method: Type.Optional(
              Type.String({
                description: 'The HTTP method used by the data connector.',
                examples: ['get'],
              }),
            ),
            direct_fin_usage: Type.Optional(
              Type.Boolean({ description: 'Whether this connector is used directly by Fin.' }),
            ),
            audiences: Type.Optional(
              Type.Array(Type.String(), {
                description: 'The audience types this connector targets.',
              }),
            ),
            execution_type: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'How the connector executes, for example `server_side` or `client_side`.',
                }),
                Type.Null(),
              ]),
            ),
            configuration_response_type: Type.Optional(
              Type.Union([
                Type.String({ description: 'The expected response format from the connector.' }),
                Type.Null(),
              ]),
            ),
            data_transformation_type: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The type of data transformation applied to the response.',
                }),
                Type.Null(),
              ]),
            ),
            client_function_name: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The name of the client-side function, if applicable.',
                }),
                Type.Null(),
              ]),
            ),
            client_function_timeout_ms: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: 'Timeout in milliseconds for the client function, if applicable.',
                }),
                Type.Null(),
              ]),
            ),
            data_inputs: Type.Optional(
              Type.Array(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  type: Type.Optional(Type.String()),
                  description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  required: Type.Optional(Type.Boolean()),
                  default_value: Type.Optional(Type.Any()),
                }),
                { description: 'The input parameters accepted by this data connector.' },
              ),
            ),
            response_fields: Type.Optional(
              Type.Array(
                Type.Object({
                  path: Type.Optional(Type.String()),
                  type: Type.Optional(Type.String()),
                  example_value: Type.Optional(Type.Any()),
                  redacted: Type.Optional(Type.Boolean()),
                }),
                { description: 'The fields returned in the connector response.' },
              ),
            ),
            object_mappings: Type.Optional(
              Type.Array(
                Type.Object({
                  response_object_path: Type.Optional(Type.String()),
                  intercom_object_type: Type.Optional(Type.String()),
                  attribute_mappings: Type.Optional(
                    Type.Array(
                      Type.Object({
                        response_attribute_path: Type.Optional(Type.String()),
                        intercom_attribute_identifier: Type.Optional(Type.String()),
                        mapping_type: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  reference_mappings: Type.Optional(
                    Type.Array(
                      Type.Object({
                        intercom_object_type: Type.Optional(Type.String()),
                        intercom_attribute_identifier: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
                { description: 'Mappings from connector response objects to Intercom objects.' },
              ),
            ),
            token_ids: Type.Optional(
              Type.Array(Type.String(), {
                description: 'IDs of authentication tokens associated with this connector.',
              }),
            ),
            customer_authentication: Type.Optional(
              Type.Boolean({
                description: 'Whether OTP authentication is enabled for this connector.',
              }),
            ),
            bypass_authentication: Type.Optional(
              Type.Boolean({
                description: 'Whether authentication is bypassed for this connector.',
              }),
            ),
            enforce_auth: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether authentication is enforced for this connector.',
                }),
                Type.Null(),
              ]),
            ),
            validate_missing_attributes: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether to validate missing attributes before execution.',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              "The data connector's configuration at this version. `null` if the snapshot is no longer available. Mirrors the response of [Retrieve a data connector](/docs/references/rest-api/api.intercom.io/data-connectors/retrievedataconnector), without `id`, `type`, `created_by_admin_id`, `updated_by_admin_id`, `created_at`, `updated_at`, `execution_results_url` and `transform_code_block`.",
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'data_connector_version',
    description:
      "A point-in-time snapshot of a data connector's configuration, with the version's status and an optional note.",
  },
)

export type DataConnectorVersion = Static<typeof DataConnectorVersionSchema>

export const DataConnectorVersionListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object - `list`.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(DataConnectorVersionSchema, {
        description: 'An array of data connector version objects.',
      }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
          per_page: Type.Optional(
            Type.Integer({ description: 'The number of results per page.', examples: [20] }),
          ),
          next: Type.Optional(
            Type.Object(
              {
                starting_after: Type.Optional(
                  Type.String({
                    description: 'The cursor value to use for the next page.',
                    examples: ['WzQ0MDksNDQwOSxudWxsXQ=='],
                  }),
                ),
              },
              { description: 'Cursor for the next page of results.' },
            ),
          ),
        },
        { description: 'Pagination information. `next` is omitted on the last page.' },
      ),
    ),
  },
  {
    ref: 'data_connector_version_list',
    description: 'A paginated list of data connector versions, newest first.',
  },
)

export type DataConnectorVersionList = Static<typeof DataConnectorVersionListSchema>

export const UpdateDataConnectorVersionRequestSchema = Type.Object(
  {
    note: Type.Union([
      Type.String({
        description:
          'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
        examples: ['Switched to the v2 orders endpoint'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'update_data_connector_version_request',
    description: 'Payload for updating a data connector version.',
  },
)

export type UpdateDataConnectorVersionRequest = Static<
  typeof UpdateDataConnectorVersionRequestSchema
>

export const DeletedDataConnectorObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the data connector.',
        examples: ['125'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('data_connector', {
        description: 'The type of object which was deleted.',
        examples: ['data_connector'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the data connector was deleted successfully.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'deleted_data_connector_object',
    description: 'Response returned when a data connector is deleted.',
  },
)

export type DeletedDataConnectorObject = Static<typeof DeletedDataConnectorObjectSchema>

export const DataEventSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('event', { description: 'The type of the object', examples: ['event'] }),
    ),
    event_name: Type.String({
      description:
        "The name of the event that occurred. This is presented to your App's admins when filtering and creating segments - a good event name is typically a past tense 'verb-noun' combination, to improve readability, for example `updated-plan`.",
      examples: ['invited-friend'],
    }),
    created_at: Type.Integer({
      description: 'The time the event occurred as a UTC Unix timestamp',
      examples: [1671028894],
    }),
    user_id: Type.Optional(
      Type.String({ description: 'Your identifier for the user.', examples: ['314159'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Your identifier for a lead or a user.',
        examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
      }),
    ),
    intercom_user_id: Type.Optional(
      Type.String({
        description: 'The Intercom identifier for the user.',
        examples: ['63a0979a5eeebeaf28dd56ba'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'An email address for your user. An email should only be used where your application uses email to uniquely identify users.',
        examples: ['frodo.baggins@example.com'],
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Boolean(), Type.Object({})]),
        {
          description:
            'Optional metadata about the event. Values keep the type they were sent with.',
          examples: [{ invite_code: 'ADDAFRIEND' }],
        },
      ),
    ),
  },
  {
    ref: 'data_event',
    description: 'Data events are used to notify Intercom of changes to your data.',
  },
)

export type DataEvent = Static<typeof DataEventSchema>

export const DataEventListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('event.list', {
        description: 'The type of the object',
        examples: ['event.list'],
      }),
    ),
    events: Type.Optional(Type.Array(DataEventSchema, { description: 'A list of data events' })),
    pages: Type.Optional(
      Type.Object(
        {
          next: Type.Optional(
            Type.String({
              examples: [
                'https://api.intercom.io/events?per_page=2&before=1389913941064&intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user"',
              ],
            }),
          ),
          since: Type.Optional(
            Type.String({
              examples: [
                'https://api.intercom.io/events?intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user&since=1389913941065',
              ],
            }),
          ),
        },
        { description: 'Pagination' },
      ),
    ),
  },
  { ref: 'data_event_list', description: 'This will return a list of data events for the App.' },
)

export type DataEventList = Static<typeof DataEventListSchema>

export const DataEventSummaryItemSchema = Type.Union([
  Type.Object(
    {
      name: Type.Optional(
        Type.String({ description: 'The name of the event', examples: ['placed-order'] }),
      ),
      first: Type.Optional(
        Type.String({
          description: 'The first time the event was sent',
          examples: ['2014-01-16T23:12:21.000+00:00'],
        }),
      ),
      last: Type.Optional(
        Type.String({
          description: 'The last time the event was sent',
          examples: ['2014-01-16T23:12:21.000+00:00 '],
        }),
      ),
      count: Type.Optional(
        Type.Integer({ description: 'The number of times the event was sent', examples: [1] }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the event',
          examples: ['A user placed an order'],
        }),
      ),
    },
    {
      ref: 'data_event_summary_item',
      description: 'This will return a summary of a data event for the App.',
    },
  ),
  Type.Null(),
])

export type DataEventSummaryItem = Static<typeof DataEventSummaryItemSchema>

export const DataEventSummarySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('event.summary', {
        description: 'The type of the object',
        examples: ['event.summary'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email address of the user',
        examples: ['Sam.Sung@example.com'],
      }),
    ),
    intercom_user_id: Type.Optional(
      Type.String({
        description: 'The Intercom user ID of the user',
        examples: ['63a0979a5eeebeaf28dd56ba'],
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The user ID of the user',
        examples: ['62b997f288e14803c5006932'],
      }),
    ),
    events: Type.Optional(
      Type.Array(DataEventSummaryItemSchema, { description: 'A summary of data events' }),
    ),
  },
  {
    ref: 'data_event_summary',
    description: 'This will return a summary of data events for the App.',
  },
)

export type DataEventSummary = Static<typeof DataEventSummarySchema>

export const DataExportSchema = Type.Object(
  {
    job_identifier: Type.Optional(
      Type.String({ description: 'The identifier for your job.', examples: ['orzzsbd7hk67xyu'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('in_progress'),
          Type.Literal('failed'),
          Type.Literal('completed'),
          Type.Literal('no_data'),
          Type.Literal('canceled'),
        ],
        { description: 'The current state of your job.', examples: ['pending'] },
      ),
    ),
    download_expires_at: Type.Optional(
      Type.String({
        description:
          'The time after which you will not be able to access the data, as a Unix timestamp. It is one week from the time the job was created. Empty until the job completes.',
        examples: ['1674917488'],
      }),
    ),
    download_url: Type.Optional(
      Type.String({
        description:
          'The location where you can download your data. Empty until the job completes.',
        examples: ['https://api.intercom.io/download/content/data/orzzsbd7hk67xyu'],
      }),
    ),
  },
  {
    ref: 'data_export',
    description:
      'The data export API is used to export message delivery and engagement statistics for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more) sent in a given timeframe. The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces).',
  },
)

export type DataExport = Static<typeof DataExportSchema>

export const DataExportCsvSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.String({ description: 'The user_id of the user who was sent the message.' }),
    ),
    user_external_id: Type.Optional(
      Type.String({ description: 'The external_user_id of the user who was sent the message' }),
    ),
    company_id: Type.Optional(
      Type.String({
        description:
          'The company ID of the user in relation to the message that was sent. Will return -1 if no company is present.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'The users email who was sent the message.' })),
    name: Type.Optional(
      Type.String({ description: 'The full name of the user receiving the message' }),
    ),
    ruleset_id: Type.Optional(Type.String({ description: 'The id of the message.' })),
    content_id: Type.Optional(
      Type.String({
        description:
          'The specific content that was received. In an A/B test each version has its own Content ID.',
      }),
    ),
    content_type: Type.Optional(Type.String({ description: 'Email, Chat, Post etc.' })),
    content_title: Type.Optional(
      Type.String({ description: 'The title of the content you see in your Intercom workspace.' }),
    ),
    ruleset_version_id: Type.Optional(
      Type.String({
        description:
          'As you edit content we record new versions. This ID can help you determine which version of a piece of content that was received.',
      }),
    ),
    receipt_id: Type.Optional(
      Type.String({
        description:
          'ID for this receipt. Will be included with any related stats in other files to identify this specific delivery of a message.',
      }),
    ),
    received_at: Type.Optional(
      Type.Integer({ description: 'Timestamp for when the receipt was recorded.' }),
    ),
    series_id: Type.Optional(
      Type.String({
        description:
          'The id of the series that this content is part of. Will return -1 if not part of a series.',
      }),
    ),
    series_title: Type.Optional(
      Type.String({ description: 'The title of the series that this content is part of.' }),
    ),
    node_id: Type.Optional(
      Type.String({
        description:
          'The id of the series node that this ruleset is associated with. Each block in a series has a corresponding node_id.',
      }),
    ),
    first_reply: Type.Optional(
      Type.Integer({
        description:
          "The first time a user replied to this message if the content was able to receive replies. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_completion: Type.Optional(
      Type.Integer({
        description:
          "The first time a user completed this message if the content was able to be completed e.g. Tours, Surveys. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_series_completion: Type.Optional(
      Type.Integer({
        description:
          "The first time the series this message was a part of was completed by the user. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_series_disengagement: Type.Optional(
      Type.Integer({
        description:
          "The first time the series this message was a part of was disengaged by the user. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_series_exit: Type.Optional(
      Type.Integer({
        description:
          "The first time the series this message was a part of was exited by the user. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_goal_success: Type.Optional(
      Type.Integer({
        description:
          "The first time the user met this messages associated goal if one exists. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_open: Type.Optional(
      Type.Integer({
        description:
          "The first time the user opened this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_click: Type.Optional(
      Type.Integer({
        description:
          "The first time the series the user clicked on a link within this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_dismisall: Type.Optional(
      Type.Integer({
        description:
          "The first time the series the user dismissed this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_unsubscribe: Type.Optional(
      Type.Integer({
        description:
          "The first time the user unsubscribed from this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_hard_bounce: Type.Optional(
      Type.Integer({
        description:
          "The first time this message hard bounced for this user. Only events within the export job's requested date range are counted.",
      }),
    ),
  },
  { ref: 'data_export_csv', description: 'A CSV output file' },
)

export type DataExportCsv = Static<typeof DataExportCsvSchema>

export const DeletedArticleObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the article which you provided in the URL.',
        examples: ['6890762'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('article', {
        description: 'The type of object which was deleted. - article',
        examples: ['article'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the article was deleted successfully or not.',
        examples: [true],
      }),
    ),
  },
  { ref: 'deleted_article_object', description: 'Response returned when an object is deleted' },
)

export type DeletedArticleObject = Static<typeof DeletedArticleObjectSchema>

export const DeletedInternalArticleObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the internal article which you provided in the URL.',
        examples: ['6890762'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('internal_article', {
        description: 'The type of object which was deleted. - internal_article',
        examples: ['internal_article'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the internal article was deleted successfully or not.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'deleted_internal_article_object',
    description: 'Response returned when an object is deleted',
  },
)

export type DeletedInternalArticleObject = Static<typeof DeletedInternalArticleObjectSchema>

export const DeletedCollectionObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the collection which you provided in the URL.',
        examples: ['6890762'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('collection', {
        description: 'The type of object which was deleted. - `collection`',
        examples: ['collection'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the collection was deleted successfully or not.',
        examples: [true],
      }),
    ),
  },
  { ref: 'deleted_collection_object', description: 'Response returned when an object is deleted' },
)

export type DeletedCollectionObject = Static<typeof DeletedCollectionObjectSchema>

export const DeletedCompanyObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the company which is given by Intercom.',
        examples: ['5b7e8b2f-7a1a-4e6c-8e1b-4f9d4f4c4d4f'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('company', {
        description: 'The type of object which was deleted. - `company`',
        examples: ['company'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Always `true`. The contacts are detached after the response is sent.',
        examples: [true],
      }),
    ),
  },
  { ref: 'deleted_company_object', description: 'Response returned when an object is deleted' },
)

export type DeletedCompanyObject = Static<typeof DeletedCompanyObjectSchema>

export const DeletedObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the news item which you provided in the URL.',
        examples: ['6890762'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('news-item', {
        description: 'The type of object which was deleted - news-item.',
        examples: ['news-item'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the news item was deleted successfully or not.',
        examples: [true],
      }),
    ),
  },
  { ref: 'deleted_object', description: 'Response returned when an object is deleted' },
)

export type DeletedObject = Static<typeof DeletedObjectSchema>

export const DeletedNoteObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the note which you provided in the URL.',
        examples: ['34'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('note', {
        description: 'The type of object which was deleted. - `note`',
        examples: ['note'],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Whether the note was deleted successfully or not.',
        examples: [true],
      }),
    ),
  },
  { ref: 'deleted_note_object', description: 'Response returned when an object is deleted' },
)

export type DeletedNoteObject = Static<typeof DeletedNoteObjectSchema>

export const DetachContactFromConversationRequestSchema = Type.Object(
  {
    admin_id: Type.String({
      description: 'The `id` of the admin who is performing the action.',
      examples: ['5017690'],
    }),
  },
  { ref: 'detach_contact_from_conversation_request' },
)

export type DetachContactFromConversationRequest = Static<
  typeof DetachContactFromConversationRequestSchema
>

export const EmailSettingSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The type of object', examples: ['email_setting'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Unique email setting identifier', examples: ['10'] }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Full sender email address', examples: ['support@company.com'] }),
    ),
    verified: Type.Optional(
      Type.Boolean({
        description: 'Whether the email address has been verified',
        examples: [true],
      }),
    ),
    domain: Type.Optional(
      Type.String({
        description: 'Domain portion of the email address',
        examples: ['company.com'],
      }),
    ),
    brand_id: Type.Optional(
      Type.String({ description: 'Associated brand identifier', examples: ['10'] }),
    ),
    forwarding_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether email forwarding is active', examples: [true] }),
    ),
    forwarded_email_last_received_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Unix timestamp of last forwarded email received (null if never)',
          examples: [1710498600],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp of creation', examples: [1692530400] }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp of last modification', examples: [1710498600] }),
    ),
  },
  { ref: 'email_setting', description: 'Represents a sender email address configuration' },
)

export type EmailSetting = Static<typeof EmailSettingSchema>

export const EmailListSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'The type of object', examples: ['list'] })),
    data: Type.Optional(Type.Array(EmailSettingSchema)),
  },
  { ref: 'email_list', description: 'A list of email settings' },
)

export type EmailList = Static<typeof EmailListSchema>

export const ErrorSchema = Type.Object(
  {
    type: Type.String({ description: 'The type is error.list', examples: ['error.list'] }),
    request_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: '',
          examples: ['f93ecfa8-d08a-4325-8694-89aeb89c8f85'],
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Array(
      Type.Object({
        code: Type.Union([Type.String(), Type.Integer()], {
          description:
            'A string indicating the kind of error, used to further qualify the HTTP response code. A few request validation errors send an HTTP status code as an integer here instead, for example `422`.',
          examples: ['unauthorized'],
        }),
        message: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Optional. Human readable description of the error.',
              examples: ['Access Token Invalid'],
            }),
            Type.Null(),
          ]),
        ),
        data: Type.Optional(
          Type.Union([
            Type.Any({
              description:
                'Optional. Extra detail about the error, for example `required_permissions` on a 403 `action_forbidden` error.',
              examples: [{ required_permissions: ['read_conversations'] }],
            }),
            Type.Null(),
          ]),
        ),
      }),
      { description: 'An array of one or more error objects' },
    ),
  },
  {
    ref: 'error',
    description:
      'The API will return an Error List for a failed request, which will contain one or more Error objects.',
  },
)

export type Error = Static<typeof ErrorSchema>

export const ExternalPageSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('external_page', {
        description: 'Always external_page',
        examples: ['external_page'],
        default: 'external_page',
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the external page which is given by Intercom.',
      examples: ['1234'],
    }),
    title: Type.String({
      description: 'The title of the external page.',
      examples: ['Getting started with...'],
    }),
    html: Type.String({
      description: 'The body of the external page in HTML.',
      examples: ['<p>Hello world!</p>'],
    }),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on.',
        examples: ['https://help.example.com/en/articles/1234-getting-started'],
      }),
    ),
    ai_agent_availability: Type.Boolean({
      description: 'Whether the external page should be used to answer questions by AI Agent.',
      examples: [true],
    }),
    ai_copilot_availability: Type.Boolean({
      description: 'Whether the external page should be used to answer questions by AI Copilot.',
      examples: [true],
    }),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent.',
        examples: [true],
      }),
    ),
    fin_availability: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use ai_agent_availability and ai_copilot_availability instead.',
        examples: [true],
      }),
    ),
    locale: Type.String({
      description: 'The language code of the external page, for example `en` or `fr`.',
      examples: ['en'],
    }),
    source_id: Type.Integer({
      description:
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
      examples: [1234],
    }),
    external_id: Type.String({
      description:
        'The identifier for the external page which was given by the source. Must be unique for the source.',
      examples: ['5678'],
    }),
    audience_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The list of audience IDs that this external page is targeted to for Fin AI Agent. Empty when the external page has no audience targeting.',
        examples: [[1, 2]],
      }),
    ),
    created_at: Type.Integer({
      description: 'The time when the external page was created.',
      examples: [1672928359],
    }),
    updated_at: Type.Integer({
      description: 'The time when the external page was last updated.',
      examples: [1672928610],
    }),
    last_ingested_at: Type.Integer({
      description: 'The time when the external page was last ingested.',
      examples: [1672928610],
    }),
    tags: Type.Optional(TagsSchema),
  },
  {
    ref: 'external_page',
    description: 'External pages that you have added to your Fin Content Library.',
  },
)

export type ExternalPage = Static<typeof ExternalPageSchema>

export const ExternalPagesListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({
        description: 'A count of the total number of external pages.',
        examples: [1],
      }),
    ),
    data: Type.Optional(
      Type.Array(ExternalPageSchema, { description: 'An array of External Page objects' }),
    ),
  },
  {
    ref: 'external_pages_list',
    description: 'This will return a list of external pages for the App.',
  },
)

export type ExternalPagesList = Static<typeof ExternalPagesListSchema>

export const FinAgentMessageSchema = Type.Object(
  {
    author: Type.Union([Type.Literal('user'), Type.Literal('agent'), Type.Literal('fin')], {
      description:
        'The author that created the message. In `conversation_metadata.history`, only `user` and `agent` are accepted.',
      examples: ['user'],
    }),
    body: Type.String({
      description:
        "The body of the message. Accepts both plain text and HTML format.\nFor the message you send to Fin, this is the user's message. For an `agent` item in `conversation_metadata.history`, it is the agent's message.\nFin's response is returned in the format set by `response_format` (HTML by default).\n",
      examples: ['How can I see my account details?'],
    }),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp when the message was created.\nUsed to deduplicate messages sent within a 5 minute window.\nIdeally should include milliseconds for higher precision.\nSend `timestamp` or `timestamp_ms`; at least one is required. If you send both, `timestamp_ms` is used.\nOn the top-level `message`, sending neither fails with a 422 error (`message: timestamp_ms is required`). In `conversation_metadata.history`, an item with neither causes the whole history to be ignored.\n',
        examples: ['2025-01-24T10:01:20.000Z'],
      }),
    ),
    timestamp_ms: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp when the message was created, with millisecond precision.\nAccepted in place of `timestamp` when you send a message, and also present in webhook event responses (fin_replied). At least one of `timestamp` or `timestamp_ms` is required.\n',
        examples: ['2025-01-24T10:01:20.456Z'],
      }),
    ),
  },
  { ref: 'fin_agent_message', description: 'A message exchanged within a Fin Agent conversation.' },
)

export type FinAgentMessage = Static<typeof FinAgentMessageSchema>

export const FinAgentUserSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The ID of the user. This value will be used to uniquely identify the user\nduring a conversation with Fin. Maps to the user_id field on the Intercom User object.\n',
      examples: ['123456'],
    }),
    name: Type.Optional(
      Type.String({ description: 'The name of the user.', examples: ['John Doe'] }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The email of the user.',
        examples: ['john.doe@example.com'],
      }),
    ),
    attributes: Type.Optional(
      Type.Any({
        description:
          'A hash of attributes associated with the user.\nAttributes can be used by Fin to target content and responses.\nLimit to 10 attributes.\n',
        examples: [{ plan_type: 'Pro', subscription_status: 'active' }],
      }),
    ),
  },
  {
    ref: 'fin_agent_user',
    description: 'A user object representing the user in a Fin Agent conversation.',
  },
)

export type FinAgentUser = Static<typeof FinAgentUserSchema>

export const FinAgentAttachmentSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('url'), Type.Literal('file')], {
      description: 'The type of attachment.',
      examples: ['url'],
    }),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          "The URL of the attachment. Required when type is 'url'. Must be publicly accessible.",
        examples: ['https://example.com/document.pdf'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "The name of the file. Required when type is 'file'.",
        examples: ['screenshot.png'],
      }),
    ),
    content_type: Type.Optional(
      Type.String({
        description: "The MIME type of the file. Required when type is 'file'.",
        examples: ['image/png'],
      }),
    ),
    data: Type.Optional(
      Type.String({
        description: "Base64-encoded file data. Required when type is 'file'.",
        examples: ['iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk...'],
      }),
    ),
  },
  {
    ref: 'fin_agent_attachment',
    description:
      'An attachment object representing a file or URL attachment included with a message.\nAttachments can be used to provide additional context to Fin.\nMaximum of 10 attachments per request.\n',
  },
)

export type FinAgentAttachment = Static<typeof FinAgentAttachmentSchema>

export const FinAgentConversationMetadataSchema = Type.Object(
  {
    history: Type.Optional(
      Type.Array(FinAgentMessageSchema, {
        maxItems: 10,
        description:
          'An array of previous messages in the conversation before Fin is initialized.\nThis data provides context to Fin and helps generate a better answer.\nLimit to the last 10 messages.\nOnly `user` and `agent` authors are accepted. If any item is invalid, for example it has no `timestamp` or `timestamp_ms`, or has another author, the whole history is ignored.\n',
      }),
    ),
    attributes: Type.Optional(
      Type.Any({
        description:
          'A hash of attributes associated with the conversation.\nThese attributes can be used by Fin to provide more contextual responses.\nLimit to 20 attributes.\n',
        examples: [{ priority_level: 'high', department: 'sales' }],
      }),
    ),
  },
  {
    ref: 'fin_agent_conversation_metadata',
    description: 'Metadata about the conversation, including history and attributes.',
  },
)

export type FinAgentConversationMetadata = Static<typeof FinAgentConversationMetadataSchema>

export const FinAgentAttributeErrorsSchema = Type.Object(
  {
    user: Type.Optional(
      Type.Object(
        {
          attributes: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Map of user attribute names to error messages.',
              examples: [{ invalid_attr: "User attribute 'invalid_attr' does not exist" }],
            }),
          ),
        },
        { description: 'User-related attribute errors.' },
      ),
    ),
    conversation: Type.Optional(
      Type.Object(
        {
          attributes: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Map of conversation attribute names to error messages.',
              examples: [{ bad_attr: "Conversation attribute 'bad_attr' does not exist" }],
            }),
          ),
        },
        { description: 'Conversation-related attribute errors.' },
      ),
    ),
  },
  {
    ref: 'fin_agent_attribute_errors',
    description: 'Contains error details if any user or conversation attribute updates failed.',
  },
)

export type FinAgentAttributeErrors = Static<typeof FinAgentAttributeErrorsSchema>

export const FinAgentStatusUpdatedEventSchema = Type.Object(
  {
    event_name: Type.Literal('fin_status_updated', {
      description: 'The name of the event.',
      examples: ['fin_status_updated'],
    }),
    conversation_id: Type.String({
      description: 'The ID of the conversation.',
      examples: ['123456'],
    }),
    user_id: Type.String({ description: 'The ID of the user.', examples: ['7891'] }),
    status: Type.Union(
      [
        Type.Literal('thinking'),
        Type.Literal('awaiting_user_reply'),
        Type.Literal('escalated'),
        Type.Literal('resolved'),
        Type.Literal('complete'),
      ],
      {
        description:
          "Fin's current status.\n- thinking: Fin has started running a procedure. Not sent on every turn\n- awaiting_user_reply: Fin has finished replying and is waiting for the user to respond\n- escalated: The conversation has been escalated to a human\n- resolved: The user's query has been resolved\n- complete: Fin has completed its workflow. When CSAT is enabled a csat_requested event may follow\n",
        examples: ['escalated'],
      },
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Optional. A human-readable explanation of why the conversation was escalated.\nOnly present when status is \'escalated\'.\n\nWhen you escalate deterministically with `/fin/escalate`, the reason is always\n"Escalation requested via API".\n\nThe following reasons apply to Fin-decided escalations when Fin owns the\nconversation (`/fin/start`, `/fin/procedures/{procedure_id}/run`, and\n`/fin/reply` on a conversation that was started that way). `/fin/ask` can\nreport any of them, because escalation rules still apply and the conversation\ncan still be routed to a team or finish without resolution. On an Ask,\n"Escalation requested by user" normally only follows an escalation rule match.\n- "Escalation requested by user"\n- "Escalation rule: {rule_name}"\n- "Escalation rule matched"\n- "Routed to team"\n- "Conversation finished without resolution"\n\n"Escalation requested by user" is sent whenever Fin decides to hand over, not\nonly when the user asks for a human, for example on a procedure handoff or a\ncustom answer handover. It also follows an escalation rule match, as a second\n`escalated` event after the rule\'s reason. While a procedure is running, every\nescalation Fin decides on reports it.\n',
        examples: ['Escalation requested via API'],
      }),
    ),
    created_at_ms: Type.String({
      format: 'date-time',
      description: 'The timestamp the event was created at, with millisecond precision.',
      examples: ['2025-01-24T10:00:00.123Z'],
    }),
  },
  {
    ref: 'fin_agent_status_updated_event',
    description:
      "Event fired when Fin's status changes during a conversation.\nDelivered via webhooks. Fin will report its status to the client via this event.\n",
  },
)

export type FinAgentStatusUpdatedEvent = Static<typeof FinAgentStatusUpdatedEventSchema>

export const FinAgentRepliedEventSchema = Type.Object(
  {
    event_name: Type.Literal('fin_replied', {
      description: 'The name of the event.',
      examples: ['fin_replied'],
    }),
    conversation_id: Type.String({
      description: 'The ID of the conversation.',
      examples: ['123456'],
    }),
    user_id: Type.String({ description: 'The ID of the user.', examples: ['7891'] }),
    message: Type.Object(
      {
        id: Type.Optional(
          Type.String({
            description: 'A unique identifier for this message.',
            examples: ['98765'],
          }),
        ),
        author: Type.Literal('fin', {
          description: "The author of the message (always 'fin' for this event).",
          examples: ['fin'],
        }),
        body: Type.String({
          description:
            "The body of Fin's response, in the format given by `format` (HTML by default).",
          examples: [
            '<p>You can see your account details by clicking on the <em>Account</em> tab in the top right corner of the screen.</p>',
          ],
        }),
        format: Type.Optional(
          Type.Union([Type.Literal('html'), Type.Literal('markdown')], {
            description:
              'Present only when the request set `response_format` to `markdown`. `markdown` when Fin converted the reply to Markdown, or `html` if it could not convert the reply and sent HTML instead. When absent, `body` is HTML.',
          }),
        ),
        timestamp_ms: Type.String({
          format: 'date-time',
          description: 'The timestamp the message was created at, with millisecond precision.',
          examples: ['2025-01-24T09:01:00.456Z'],
        }),
        sources: Type.Optional(
          Type.Array(
            Type.Object({
              title: Type.String({
                description: 'The title of the source.',
                examples: ['Managing your account'],
              }),
              type: Type.Union([Type.Literal('article'), Type.Literal('external')], {
                description: 'Whether the source is an Intercom article or external content.',
                examples: ['article'],
              }),
              url: Type.String({
                description: 'The URL of the source.',
                examples: ['https://www.example.com/help/en/articles/1-managing-your-account'],
              }),
            }),
            {
              description:
                'The content sources Fin used to generate this reply, in the same order as the\n[n] citation markers in the body. Present only when Fin cited content.\n',
              examples: [
                [
                  {
                    title: 'Managing your account',
                    type: 'article',
                    url: 'https://www.example.com/help/en/articles/1-managing-your-account',
                  },
                ],
              ],
            },
          ),
        ),
      },
      { description: "Fin's answer to the user's query." },
    ),
    status: Type.Union(
      [Type.Literal('replying'), Type.Literal('awaiting_user_reply'), Type.Literal('complete')],
      {
        description:
          "Fin's current status.\n- replying: Intermediate reply part; more parts may follow\n- awaiting_user_reply: Legacy status; instead use the fin_status_updated event with 'awaiting_user_reply', which fires once Fin's reply is done\n- complete: Fin's reply is final and no user reply is expected. Sent for one-shot Ask replies only\n",
        examples: ['replying'],
      },
    ),
    created_at_ms: Type.String({
      format: 'date-time',
      description: 'The timestamp the event was created at, with millisecond precision.',
      examples: ['2025-01-24T10:00:00.123Z'],
    }),
  },
  {
    ref: 'fin_agent_replied_event',
    description:
      "Event fired when Fin replies to a user.\nDelivered via webhooks. The content of the response will be contained in the message object.\nIntermediate replies have status 'replying'; a separate fin_status_updated event with 'awaiting_user_reply' fires once Fin's reply is done.\n",
  },
)

export type FinAgentRepliedEvent = Static<typeof FinAgentRepliedEventSchema>

export const FinAgentCsatRequestedEventSchema = Type.Object(
  {
    event_name: Type.Literal('csat_requested', {
      description: 'The name of the event.',
      examples: ['csat_requested'],
    }),
    conversation_id: Type.String({
      description: 'The ID of the conversation.',
      examples: ['123456'],
    }),
    user_id: Type.String({ description: 'The ID of the user.', examples: ['7891'] }),
    csat: Type.Object(
      {
        options: Type.Array(
          Type.Object({
            key: Type.Union(
              [
                Type.Literal('terrible'),
                Type.Literal('bad'),
                Type.Literal('ok'),
                Type.Literal('good'),
                Type.Literal('amazing'),
              ],
              {
                description: "The stable key to send back as 'rating' on POST /fin/csat.",
                examples: ['amazing'],
              },
            ),
            emoji: Type.String({
              description: 'The emoji representing this rating.',
              examples: ['🤩'],
            }),
            label: Type.String({
              description:
                "The human-readable label for this rating, localised to the conversation's\ndetected language. Distinct from 'key' — display the label, but send back\nthe key.\n",
              examples: ['Amazing'],
            }),
          }),
          {
            description: 'The ordered rating options to show the user.',
            examples: [
              [
                { key: 'good', emoji: '😃', label: 'Great' },
                { key: 'amazing', emoji: '🤩', label: 'Amazing' },
              ],
            ],
          },
        ),
      },
      {
        description: 'The rating survey to present to the user.',
        examples: [
          {
            options: [
              { key: 'good', emoji: '😃', label: 'Great' },
              { key: 'amazing', emoji: '🤩', label: 'Amazing' },
            ],
          },
        ],
      },
    ),
    created_at_ms: Type.String({
      format: 'date-time',
      description: 'The timestamp the event was created at, with millisecond precision.',
      examples: ['2025-01-24T10:00:00.123Z'],
    }),
  },
  {
    ref: 'fin_agent_csat_requested_event',
    description:
      "Event fired when Fin asks the user to rate the conversation.\nDelivered via webhooks. Carries the rating options to present to the user; submit\nthe user's choice with POST /fin/csat. Unlike the reply events it has no message — a\nrating survey is a set of options to choose from, not readable text.\n",
  },
)

export type FinAgentCsatRequestedEvent = Static<typeof FinAgentCsatRequestedEventSchema>

export const TeammateReferenceSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('admin'), Type.Literal('team'), Type.Literal('bot')], {
      description: 'The type of teammate',
      examples: ['admin'],
    }),
    id: Type.Integer({ description: 'The unique identifier of the teammate', examples: [123] }),
    name: Type.String({
      description: 'The display name of the teammate',
      examples: ['Jane Example'],
    }),
    email: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description: 'The email address of the teammate (optional for teams/bots)',
          examples: ['jane@example.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'teammate_reference', description: 'A reference to a teammate' },
)

export type TeammateReference = Static<typeof TeammateReferenceSchema>

export const HandlingEventSchema = Type.Object(
  {
    teammate: TeammateReferenceSchema,
    type: Type.Union([Type.Literal('paused'), Type.Literal('resumed')], {
      description: 'The type of handling event',
      examples: ['paused'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'ISO8601 timestamp when the event occurred',
      examples: ['2026-01-09T09:00:00Z'],
    }),
    reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional reason for the event (e.g., "Paused", "Away")',
          examples: ['Paused'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'handling_event', description: 'A pause or resume event for a conversation' },
)

export type HandlingEvent = Static<typeof HandlingEventSchema>

export const HandlingEventListSchema = Type.Object(
  {
    handling_events: Type.Optional(
      Type.Array(HandlingEventSchema, { description: 'Array of handling events' }),
    ),
  },
  { ref: 'handling_event_list', description: 'A list of handling events for a conversation' },
)

export type HandlingEventList = Static<typeof HandlingEventListSchema>

export const HitlEventSchema = Type.Object(
  {
    hitl_cycle_id: Type.Optional(
      Type.String({
        description:
          'Identifies the consultation this event belongs to. The same on every event of one consultation, so it is not unique per event.',
        examples: ['3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80'],
      }),
    ),
    event_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('fin_consultation_started'),
          Type.Literal('fin_draft_proposed'),
          Type.Literal('fin_teammate_input_received'),
          Type.Literal('fin_draft_revised'),
          Type.Literal('fin_consultation_finished'),
        ],
        { description: 'What happened.', examples: ['fin_consultation_started'] },
      ),
    ),
    conversation_part_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The conversation part this event relates to, where one exists.',
          examples: ['4471002'],
        }),
        Type.Null(),
      ]),
    ),
    rule_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The escalation rule that triggered the consultation, as recorded when it began. Null if no rule triggered it.',
          examples: ['88'],
        }),
        Type.Null(),
      ]),
    ),
    rule_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The rule's name as recorded when the consultation began, which may differ from its current name.",
          examples: ['Refunds over $100'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'Unix timestamp for when the event occurred. Approximate on `fin_draft_proposed`.',
        examples: [1767225600],
      }),
    ),
    data: Type.Optional(
      Type.Object(
        {
          channel: Type.Optional(
            Type.Union(
              [
                Type.Literal('email'),
                Type.Literal('chat'),
                Type.Literal('voice'),
                Type.Literal('unknown'),
              ],
              {
                description: 'The channel the conversation was on when Fin consulted a teammate.',
                examples: ['email'],
              },
            ),
          ),
          rule_threshold_percent: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The confidence threshold the rule required, as a percentage.',
                examples: [60],
              }),
              Type.Null(),
            ]),
          ),
          confidence_percent: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'How confident Fin was in its answer, as a percentage. Compare against `rule_threshold_percent`.',
                examples: [42],
              }),
              Type.Null(),
            ]),
          ),
          sharp_ask: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The question Fin put to the teammate.',
                examples: ['How long do refunds take?'],
              }),
              Type.Null(),
            ]),
          ),
          ask_rationale: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Why Fin needed to ask.',
                examples: ['No article covers refund timelines.'],
              }),
              Type.Null(),
            ]),
          ),
          issue_summary: Type.Optional(
            Type.Union([
              Type.String({
                description: "Fin's summary of what the customer needs.",
                examples: ['Customer chasing a refund.'],
              }),
              Type.Null(),
            ]),
          ),
          customer_question: Type.Optional(
            Type.Union([
              Type.String({
                description: "The customer's message that prompted the consultation.",
                examples: ['Where is my refund?'],
              }),
              Type.Null(),
            ]),
          ),
          draft: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The reply Fin proposed to the teammate.',
                examples: ['Refunds are processed within 30 days.'],
              }),
              Type.Null(),
            ]),
          ),
          round_index: Type.Optional(
            Type.Integer({
              description: 'Which round of teammate feedback this event belongs to, starting at 1.',
              examples: [1],
            }),
          ),
          teammate_input: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The feedback the teammate gave Fin.',
                examples: ['Tell them 5 business days.'],
              }),
              Type.Null(),
            ]),
          ),
          reviewer_admin_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The teammate involved in this event — who gave the feedback, or who approved the draft or took over.',
                examples: ['4001'],
              }),
              Type.Null(),
            ]),
          ),
          regeneration_outcome: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'How Fin responded to the feedback. `answer` means it produced a revised draft, and is the only value accompanied by a `fin_draft_revised` event. `no_answer` means it had nothing to send, `failed` that regeneration failed, `consult_teammate` that it asked the teammate again, and `pending` that the consultation ended before Fin responded.',
                examples: ['answer'],
              }),
              Type.Null(),
            ]),
          ),
          revised_draft: Type.Optional(
            Type.Union([
              Type.String({
                description: "The reply Fin produced after the teammate's feedback.",
                examples: ['Refunds take 5 business days.'],
              }),
              Type.Null(),
            ]),
          ),
          outcome: Type.Optional(
            Type.Union(
              [
                Type.Literal('approved'),
                Type.Literal('taken_over'),
                Type.Literal('timed_out_sent'),
                Type.Literal('timed_out_escalated'),
                Type.Literal('superseded'),
              ],
              { description: 'How the consultation ended.', examples: ['approved'] },
            ),
          ),
          approved_draft_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('original'), Type.Literal('revised')], {
                description:
                  "Whether the teammate approved Fin's original draft or the one it revised after their feedback.",
                examples: ['revised'],
              }),
              Type.Null(),
            ]),
          ),
          final_draft: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The reply as it stood when the consultation ended.',
                examples: ['Refunds take 5 business days.'],
              }),
              Type.Null(),
            ]),
          ),
          sent_text: Type.Optional(
            Type.Union([
              Type.String({
                description: 'What was sent to the customer. Null when nothing was sent.',
                examples: ['Refunds take 5 business days.'],
              }),
              Type.Null(),
            ]),
          ),
          duration_seconds: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'How long the consultation took, in seconds.',
                examples: [180],
              }),
              Type.Null(),
            ]),
          ),
          rounds_count: Type.Optional(
            Type.Integer({
              description:
                'How many rounds of teammate feedback the consultation had. Only the ten most recent are returned as events, so this can exceed the number of `fin_teammate_input_received` events.',
              examples: [1],
            }),
          ),
          payload_truncated: Type.Optional(
            Type.Boolean({
              description:
                'Whether any text on this consultation was too long to store in full and was cut.',
              examples: [false],
            }),
          ),
        },
        {
          description:
            'Fields specific to this event. Which are present depends on `event_type` — see the endpoint description for the full mapping.\n',
        },
      ),
    ),
  },
  {
    ref: 'hitl_event',
    description: 'A single event in a Fin human-in-the-loop consultation on a conversation.',
  },
)

export type HitlEvent = Static<typeof HitlEventSchema>

export const HitlEventListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(HitlEventSchema, { description: 'An array of HITL event objects.' }),
    ),
  },
  {
    ref: 'hitl_event_list',
    description: 'A list of human-in-the-loop events for a conversation, oldest first.',
  },
)

export type HitlEventList = Static<typeof HitlEventListSchema>

export const SideConversationSummarySchema = Type.Object(
  {
    side_conversation_id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the side conversation.',
        examples: ['456'],
      }),
    ),
    conversation_parts: Type.Optional(
      Type.Array(ConversationPartSchema, {
        description: 'The conversation parts (messages) in this side conversation.',
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description: 'The total number of conversation parts in this side conversation.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'side_conversation_summary',
    description: 'A side conversation with its conversation parts.',
  },
)

export type SideConversationSummary = Static<typeof SideConversationSummarySchema>

export const SideConversationListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('side_conversation.list', {
        description: 'The type of the response object.',
        examples: ['side_conversation.list'],
      }),
    ),
    side_conversations: Type.Optional(
      Type.Array(SideConversationSummarySchema, {
        description: 'An array of side conversation objects.',
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of side conversations.', examples: [1] }),
    ),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('pages', { examples: ['pages'] })),
          page: Type.Optional(
            Type.Integer({ description: 'The current page number.', examples: [1] }),
          ),
          per_page: Type.Optional(
            Type.Integer({ description: 'The number of results per page.', examples: [25] }),
          ),
          total_pages: Type.Optional(
            Type.Integer({ description: 'The total number of pages.', examples: [1] }),
          ),
        },
        { description: 'Pagination metadata.' },
      ),
    ),
  },
  {
    ref: 'side_conversation_list',
    description: 'A paginated list of side conversations for a conversation.',
  },
)

export type SideConversationList = Static<typeof SideConversationListSchema>

export const HelpCenterSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the Help Center which is given by Intercom.',
        examples: ['123'],
      }),
    ),
    workspace_id: Type.Optional(
      Type.String({
        description: 'The id of the workspace which the Help Center belongs to.',
        examples: ['hfi1bx4l'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time when the Help Center was created.',
        examples: [1672928359],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The time when the Help Center was last updated.',
        examples: [1672928610],
      }),
    ),
    identifier: Type.Optional(
      Type.String({
        description:
          'The identifier of the Help Center. This is used in the URL of the Help Center.',
        examples: ['intercom'],
      }),
    ),
    website_turned_on: Type.Optional(
      Type.Boolean({
        description:
          'Whether the Help Center is turned on or not. This is controlled in your Help Center settings.',
        examples: [true],
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name of the Help Center only seen by teammates.',
        examples: ['Intercom Help Center'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL for the help center, if you have a custom domain then this will show the URL using the custom domain.',
        examples: ['https://help.mycompany.com'],
      }),
    ),
    custom_domain: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Custom domain configured for the help center',
          examples: ['help.mycompany.com'],
        }),
        Type.Null(),
      ]),
    ),
    default: Type.Optional(
      Type.Boolean({
        description: 'Whether this help center is the default for the workspace.',
        examples: [false],
      }),
    ),
    locales: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The locales in which the help center is available.',
        examples: [['en', 'fr']],
      }),
    ),
  },
  { ref: 'help_center', description: 'Help Centers contain collections' },
)

export type HelpCenter = Static<typeof HelpCenterSchema>

export const HelpCenterListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object - `list`.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(HelpCenterSchema, { description: 'An array of Help Center objects' }),
    ),
  },
  { ref: 'help_center_list', description: 'A list of Help Centers belonging to the App' },
)

export type HelpCenterList = Static<typeof HelpCenterListSchema>

export const JobsSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('job', { description: 'The type of the object' })),
    id: Type.String({
      description: "The id of the job that's currently being processed or has completed.",
      examples: ['20'],
    }),
    url: Type.Optional(
      Type.String({
        description: 'API endpoint URL to check the job status.',
        examples: ['https://api.intercom.io/jobs/status/20'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('success'), Type.Literal('failed')], {
        description: 'The status of the job execution.',
      }),
    ),
    resource_type: Type.Optional(
      Type.String({
        description: 'The type of resource created during job execution.',
        examples: ['ticket'],
      }),
    ),
    resource_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the resource created during job execution (e.g. ticket id). Only set once the job has succeeded.',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
    resource_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The url of the resource created during job execution. Use this url to fetch the resource. Only set once the job has succeeded.',
          examples: ['https://api.intercom.io/tickets/123'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'jobs',
    description:
      'Jobs are tasks that are processed asynchronously by the Intercom system after being enqueued via the API. This allows for efficient handling of operations that may take time to complete, such as data imports or exports. You can check the status of your jobs to monitor their progress and ensure they are completed successfully.',
  },
)

export type Jobs = Static<typeof JobsSchema>

export const IpAllowlistSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `ip_allowlist`.",
        examples: ['ip_allowlist'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the IP allowlist is enabled for the workspace.',
        examples: [true],
      }),
    ),
    ip_allowlist: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of allowed IP addresses and/or IP ranges in CIDR notation.\nExamples:\n- Single IP: `192.168.0.1`\n- IP range: `192.168.0.1/24` (allows 192.168.0.0 - 192.168.0.255)\n',
        examples: [['192.168.1.0/24', '10.0.0.1']],
      }),
    ),
  },
  { ref: 'ip_allowlist', description: 'IP allowlist settings for the workspace.' },
)

export type IpAllowlist = Static<typeof IpAllowlistSchema>

export const IntercomVersionSchema = Type.Union(
  [
    Type.Literal('1.0'),
    Type.Literal('1.1'),
    Type.Literal('1.2'),
    Type.Literal('1.3'),
    Type.Literal('1.4'),
    Type.Literal('2.0'),
    Type.Literal('2.1'),
    Type.Literal('2.2'),
    Type.Literal('2.3'),
    Type.Literal('2.4'),
    Type.Literal('2.5'),
    Type.Literal('2.6'),
    Type.Literal('2.7'),
    Type.Literal('2.8'),
    Type.Literal('2.9'),
    Type.Literal('2.10'),
    Type.Literal('2.11'),
    Type.Literal('2.12'),
    Type.Literal('2.13'),
    Type.Literal('2.14'),
    Type.Literal('2.15'),
    Type.Literal('2.16'),
    Type.Literal('2.17'),
  ],
  {
    ref: 'intercom_version',
    description:
      'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
    examples: ['2.17'],
  },
)

export type IntercomVersion = Static<typeof IntercomVersionSchema>

export const MacroSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Literal('macro', {
          description: "String representing the object's type. Always has the value `macro`.",
          examples: ['macro'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The unique identifier for the macro.', examples: ['123'] }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the macro.', examples: ['Order Status Update'] }),
      ),
      body: Type.Optional(
        Type.String({
          description:
            'The body of the macro in HTML format with placeholders transformed to XML-like format.',
          examples: [
            '<p>Hi <attribute key="user.name" default="there"/>, your order is ready!</p>',
          ],
        }),
      ),
      body_text: Type.Optional(
        Type.String({
          description:
            'The plain text version of the macro body with original Intercom placeholder format.',
          examples: ['Hi {{user.name|fallback:"there"}}, your order is ready!'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time the macro was created in ISO 8601 format.',
          examples: ['2025-07-17T11:18:08.000Z'],
        }),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time the macro was last updated in ISO 8601 format.',
          examples: ['2025-07-17T15:30:24.000Z'],
        }),
      ),
      visible_to: Type.Optional(
        Type.Union([Type.Literal('everyone'), Type.Literal('specific_teams')], {
          description: 'Who can view this macro.',
          examples: ['everyone'],
        }),
      ),
      visible_to_team_ids: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The team IDs that can view this macro when visible_to is set to specific_teams.',
          examples: [['456', '789']],
        }),
      ),
      available_on: Type.Optional(
        Type.Array(Type.Union([Type.Literal('inbox'), Type.Literal('messenger')]), {
          description: 'Where the macro is available for use.',
          examples: [['inbox', 'messenger']],
        }),
      ),
    },
    {
      ref: 'macro',
      description:
        'A macro is a pre-defined response template (saved reply) that can be used to quickly reply to conversations.',
    },
  ),
  Type.Null(),
])

export type Macro = Static<typeof MacroSchema>

export const MacroListSchema = Type.Object(
  {
    type: Type.Optional(Type.Literal('list', { description: 'Always list', examples: ['list'] })),
    data: Type.Optional(Type.Array(MacroSchema, { description: 'The list of macro objects' })),
    pages: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Literal('pages', { description: 'The type of pagination', examples: ['pages'] }),
          ),
          per_page: Type.Optional(
            Type.Integer({ description: 'Number of results per page', examples: [50] }),
          ),
          next: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  starting_after: Type.Optional(
                    Type.String({
                      description:
                        'Base64-encoded cursor containing [updated_at, id] for pagination',
                      examples: ['WzE3MTk0OTM3NTcuMCwgIjEyMyJd'],
                    }),
                  ),
                },
                { description: 'Cursor for the next page' },
              ),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Pagination information' },
      ),
    ),
  },
  {
    ref: 'macro_list',
    description: 'A paginated list of macros (saved replies) in the workspace.',
  },
)

export type MacroList = Static<typeof MacroListSchema>

export const MergeContactsRequestSchema = Type.Object(
  {
    from: Type.String({
      description: 'The unique identifier for the contact to merge away from. Must be a lead.',
      examples: ['5d70dd30de4efd54f42fd526'],
    }),
    into: Type.String({
      description: 'The unique identifier for the contact to merge into. Must be a user.',
      examples: ['5ba682d23d7cf92bef87bfd4'],
    }),
    skip_duplicate_validation: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
        examples: [true],
      }),
    ),
  },
  { ref: 'merge_contacts_request', description: 'Merge contact data.' },
)

export type MergeContactsRequest = Static<typeof MergeContactsRequestSchema>

export const MergeHistoryListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object.', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(MergeHistoryItemSchema, { description: 'An array of merge history entries.' }),
    ),
    next_cursor: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A cursor to pass as the `cursor` query parameter to fetch the next page of results. `null` when there are no more pages.',
          examples: ['WyIxNjM0NTY3ODkwIl0'],
        }),
        Type.Null(),
      ]),
    ),
    has_more: Type.Optional(
      Type.Boolean({ description: 'Whether there are more results to fetch.', examples: [false] }),
    ),
  },
  {
    ref: 'merge_history_list',
    description: 'A paginated list of merge history entries for a contact.',
  },
)

export type MergeHistoryList = Static<typeof MergeHistoryListSchema>

export const MergePreviewRequestSchema = Type.Object(
  {
    from: Type.String({
      description: 'The unique identifier for the contact to merge away from (the source contact).',
      examples: ['6762f0d51bb69f9f2193bb7f'],
    }),
    into: Type.String({
      description:
        'The unique identifier for the contact to merge into (the destination contact). Must have a `role` of `user`.',
      examples: ['6762f0d51bb69f9f2193bb80'],
    }),
    skip_duplicate_validation: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, previews the merge even if the contacts don\'t share a common identifier. Must be a JSON boolean; the string `"true"` does not bypass the check. Defaults to false.',
        default: false,
      }),
    ),
    custom_attribute_names: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Custom attribute names to include in the previewed attribute changes.',
      }),
    ),
  },
  { ref: 'merge_preview_request', description: 'Preview a contact merge.' },
)

export type MergePreviewRequest = Static<typeof MergePreviewRequestSchema>

export const MergePreviewAttributeChangeSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({ description: 'The contact field that would change.', examples: ['name'] }),
    ),
    outcome: Type.Optional(
      Type.Union([Type.Literal('adopted'), Type.Literal('discarded'), Type.Literal('merged')], {
        description:
          "How the value is resolved. adopted = the source's value is taken; discarded = the source's value is dropped and the target's kept; merged = the two values are combined.",
      }),
    ),
    from_value: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            "The source contact's value. Omitted when null. May be a string, array, or object depending on the field.",
        }),
        Type.Null(),
      ]),
    ),
    into_value: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            "The target contact's value. Omitted when null. May be a string, array, or object depending on the field.",
        }),
        Type.Null(),
      ]),
    ),
    new_into_value: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The resulting value on the surviving contact. Always present; may be null. May be a string, array, or object depending on the field.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'merge_preview_attribute_change',
    description: 'A single attribute change on the surviving contact.',
  },
)

export type MergePreviewAttributeChange = Static<typeof MergePreviewAttributeChangeSchema>

export const MergePreviewAttributeChangesSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(MergePreviewAttributeChangeSchema, {
        description:
          'The individual attribute changes. At most 50 custom attribute changes are included; changes to standard fields are always included, so this array can hold more than 50 items. total_count reflects the full number of changes.',
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({
        description:
          'The total number of attribute changes detected, which may exceed the number of items in attributes.',
        examples: [3],
      }),
    ),
  },
  {
    ref: 'merge_preview_attribute_changes',
    description: 'The attribute changes the merge would make to the surviving contact.',
  },
)

export type MergePreviewAttributeChanges = Static<typeof MergePreviewAttributeChangesSchema>

export const MergePreviewReassignmentsSchema = Type.Object(
  {
    conversations: Type.Optional(
      Type.Object(
        {
          from: Type.Integer({
            description:
              'The number of non-ticket conversations on the lead that would be reassigned to the surviving contact.',
            examples: [12],
          }),
          into: Type.Integer({
            description:
              'The number of non-ticket conversations the surviving contact already has.',
            examples: [5],
          }),
        },
        {
          description:
            'Distinct non-ticket conversations, counting both conversations the contact owns and conversations it participates in. Tickets are excluded here and reported separately under `tickets`.',
        },
      ),
    ),
    tickets: Type.Optional(
      Type.Object(
        {
          from: Type.Integer({
            description:
              'The number of tickets on the lead that would be reassigned to the surviving contact.',
            examples: [2],
          }),
          into: Type.Integer({
            description: 'The number of tickets the surviving contact already has.',
            examples: [1],
          }),
        },
        {
          description:
            'Tickets, meaning conversations of any ticket type. Counted separately from `conversations` so a single conversation is never counted twice.',
        },
      ),
    ),
    phone_calls: Type.Optional(
      Type.Object(
        {
          from: Type.Integer({
            description:
              'The number of phone calls on the lead that would be reassigned to the surviving contact.',
            examples: [1],
          }),
          into: Type.Integer({
            description: 'The number of phone calls the surviving contact already has.',
            examples: [0],
          }),
        },
        { description: 'Phone calls. Present only for phone-lead merges.' },
      ),
    ),
    tags: Type.Optional(
      Type.Object(
        {
          from: Type.Integer({
            description:
              'The number of tags on the lead that would be added to the surviving contact.',
            examples: [3],
          }),
          into: Type.Integer({
            description: 'The number of tags the surviving contact already has.',
            examples: [4],
          }),
        },
        {
          description: 'Tags. `from` counts only tags the surviving contact does not already have.',
        },
      ),
    ),
    notes: Type.Optional(
      Type.Object(
        {
          from: Type.Integer({
            description:
              'The number of notes on the lead that would be reassigned to the surviving contact.',
            examples: [2],
          }),
          into: Type.Integer({
            description: 'The number of notes the surviving contact already has.',
            examples: [6],
          }),
        },
        { description: 'Notes attached to the contact.' },
      ),
    ),
  },
  {
    ref: 'merge_preview_reassignments',
    description:
      'Two counts per object type — `from`, how many are on the lead and would move to the surviving contact, and `into`, how many the surviving contact already has. Only types with reassignments are included, and both counts are always present on a type that is included.',
  },
)

export type MergePreviewReassignments = Static<typeof MergePreviewReassignmentsSchema>

export const MergePreviewSummarySchema = Type.Object(
  {
    attribute_changes: Type.Optional(MergePreviewAttributeChangesSchema),
    reassignments: Type.Optional(MergePreviewReassignmentsSchema),
  },
  {
    ref: 'merge_preview_summary',
    description: 'A summary of the changes the merge would make to the surviving contact.',
  },
)

export type MergePreviewSummary = Static<typeof MergePreviewSummarySchema>

export const MergePreviewAllowedSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Literal(true, { description: 'Always true. The merge is allowed.' }),
    ),
    summary: Type.Optional(MergePreviewSummarySchema),
  },
  { ref: 'merge_preview_allowed', description: 'Returned when the merge is allowed.' },
)

export type MergePreviewAllowed = Static<typeof MergePreviewAllowedSchema>

export const MergePreviewReasonSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('source_same_as_target'),
          Type.Literal('invalid_merge_role_pair'),
          Type.Literal('no_shared_identifier'),
          Type.Literal('facebook_user'),
          Type.Literal('external_lead_channel_not_allowed'),
          Type.Literal('mailing_list'),
          Type.Literal('whatsapp_data_cannot_be_merged'),
          Type.Literal('telegram_data_cannot_be_merged'),
          Type.Literal('ms_teams_data_cannot_be_merged'),
          Type.Literal('phone_data_cannot_be_merged'),
        ],
        { description: 'A stable code identifying the reason. Branch on this value.' },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A human-readable explanation. Display this to people; do not match on it, as the wording may change.',
      }),
    ),
  },
  { ref: 'merge_preview_reason', description: 'A reason a merge is not allowed.' },
)

export type MergePreviewReason = Static<typeof MergePreviewReasonSchema>

export const MergePreviewBlockedSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Literal(false, { description: 'Always false. The merge is not allowed.' }),
    ),
    reasons: Type.Optional(
      Type.Array(MergePreviewReasonSchema, {
        description: 'One or more reasons the merge is not allowed.',
      }),
    ),
  },
  { ref: 'merge_preview_blocked', description: 'Returned when the merge is not allowed.' },
)

export type MergePreviewBlocked = Static<typeof MergePreviewBlockedSchema>

export const MergePreviewResponseSchema = Type.Union(
  [MergePreviewAllowedSchema, MergePreviewBlockedSchema],
  {
    ref: 'merge_preview_response',
    description:
      'The result of a merge preview. Either the merge is allowed (with a summary of the changes) or it is not (with reasons).',
  },
)

export type MergePreviewResponse = Static<typeof MergePreviewResponseSchema>

export const MergeConversationsRequestSchema = Type.Object(
  {
    merge_into_conversation_id: Type.Integer({
      description: 'The ID of the primary (target) conversation to merge into.',
      examples: [456],
    }),
  },
  {
    ref: 'merge_conversations_request',
    description: 'Payload to merge a secondary conversation into a primary conversation.',
  },
)

export type MergeConversationsRequest = Static<typeof MergeConversationsRequestSchema>

export const MessageSchema = Type.Object(
  {
    type: Type.String({ description: 'The type of the message', examples: ['user_message'] }),
    id: Type.String({ description: 'The id representing the message.', examples: ['1488971108'] }),
    created_at: Type.Integer({
      description: 'The time the conversation was created.',
      examples: [1667560812],
    }),
    subject: Type.Optional(
      Type.String({
        description: 'The subject of the message. Only present if message_type: email.',
        examples: ['Greetings'],
      }),
    ),
    body: Type.String({
      description: 'The message body, which may contain HTML.',
      examples: ['Hello'],
    }),
    message_type: Type.Union(
      [
        Type.Literal('email'),
        Type.Literal('inapp'),
        Type.Literal('facebook'),
        Type.Literal('twitter'),
        Type.Literal('whatsapp'),
      ],
      {
        description:
          'The type of message that was sent. Can be email, inapp, facebook, twitter or whatsapp.',
        examples: ['inapp'],
      },
    ),
    conversation_id: Type.Optional(
      Type.String({ description: 'The associated conversation_id', examples: ['64619700005570'] }),
    ),
    owner: Type.Optional(AdminSchema),
    template: Type.Optional(
      Type.String({
        description:
          'The style of the email, such as `plain` or `personal`. Only present when `message_type` is `email`.',
        examples: ['plain'],
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description:
          'The external identifier of the message, if one was set when the message was created. Only returned for messages started by a contact.',
        examples: ['api:order-1234'],
      }),
    ),
    whatsapp_message_id: Type.Optional(
      Type.String({
        description:
          'The id WhatsApp gave the message. Only present for `whatsapp` messages that WhatsApp accepted.',
        examples: ['wamid.EXAMPLE123'],
      }),
    ),
  },
  {
    ref: 'message',
    description:
      'Message are how you reach out to contacts in Intercom. They are created when an admin sends an outbound message to a contact.',
  },
)

export type Message = Static<typeof MessageSchema>

export const WhatsappMessageStatusSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'ID of the conversation', examples: ['123456789'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('sent'),
          Type.Literal('delivered'),
          Type.Literal('read'),
          Type.Literal('failed'),
        ],
        { description: 'Current delivery status of the message', examples: ['delivered'] },
      ),
    ),
    type: Type.Optional(
      Type.String({ description: 'Event type', examples: ['broadcast_outbound'] }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Creation timestamp', examples: [1734537980] }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'Last update timestamp', examples: [1734538000] }),
    ),
    template_name: Type.Optional(
      Type.String({
        description: 'Name of the WhatsApp template used',
        examples: ['appointment_reminder'],
      }),
    ),
    message_id: Type.Optional(
      Type.String({ description: 'The WhatsApp message ID', examples: ['wamid_abc123'] }),
    ),
    error: Type.Optional(
      Type.Union([
        Type.Object(
          {
            message: Type.Optional(Type.String({ description: 'Error message' })),
            details: Type.Optional(Type.String({ description: 'Detailed error information' })),
          },
          { description: 'Error details, present only when status is "failed"' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'whatsapp_message_status',
    description: 'The delivery status of a specific WhatsApp message.',
  },
)

export type WhatsappMessageStatus = Static<typeof WhatsappMessageStatusSchema>

export const WhatsappMessageStatusListSchema = Type.Object(
  {
    type: Type.Literal('list'),
    ruleset_id: Type.String({ description: 'The provided ruleset ID' }),
    pages: Type.Object({
      type: Type.Literal('pages'),
      per_page: Type.Integer({ description: 'Number of results per page' }),
      total_pages: Type.Integer({ description: 'Total number of pages' }),
      next: Type.Optional(
        Type.Union([
          Type.Object(
            {
              starting_after: Type.Optional(
                Type.String({ description: 'Cursor for the next page' }),
              ),
            },
            { description: 'Information for fetching next page (null if no more pages)' },
          ),
          Type.Null(),
        ]),
      ),
    }),
    total_count: Type.Integer({ description: 'Total number of events' }),
    events: Type.Array(
      Type.Object({
        id: Type.String({ description: 'Event ID' }),
        conversation_id: Type.String({ description: 'ID of the conversation' }),
        status: Type.Union(
          [
            Type.Literal('sent'),
            Type.Literal('delivered'),
            Type.Literal('read'),
            Type.Literal('failed'),
          ],
          { description: 'Current status of the message' },
        ),
        type: Type.Literal('broadcast_outbound', { description: 'Event type' }),
        created_at: Type.Integer({ description: 'Creation timestamp' }),
        updated_at: Type.Integer({ description: 'Last update timestamp' }),
        whatsapp_message_id: Type.String({ description: "WhatsApp's message identifier" }),
        template_name: Type.Optional(
          Type.String({ description: 'Name of the WhatsApp template used' }),
        ),
      }),
    ),
  },
  { ref: 'whatsapp_message_status_list' },
)

export type WhatsappMessageStatusList = Static<typeof WhatsappMessageStatusListSchema>

export const NewsfeedAssignmentSchema = Type.Object(
  {
    newsfeed_id: Type.Optional(
      Type.Integer({
        description: 'The unique identifier for the newsfeed which is given by Intercom.',
        examples: [198313],
      }),
    ),
    published_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Publish date of the news item on the newsfeed, use this field if you want to set a publish date in the past (e.g. when importing existing news items). On write, this field will be ignored if the news item state is "draft", and a date in the future is rejected with a `400`. Null while the news item isn\'t live.',
          examples: [1674917488],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'newsfeed_assignment', description: 'Assigns a news item to a newsfeed.' },
)

export type NewsfeedAssignment = Static<typeof NewsfeedAssignmentSchema>

export const NewsItemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('news-item', { description: 'The type of object.', examples: ['news-item'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the news item which is given by Intercom.',
        examples: ['141'],
      }),
    ),
    workspace_id: Type.Optional(
      Type.String({
        description: 'The id of the workspace which the news item belongs to.',
        examples: ['t74hdn32'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the news item.',
        examples: ['New feature: News Items'],
      }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'The news item body, which may contain HTML.',
        examples: [
          'We are excited to announce the launch of News Items, a new content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
        ],
      }),
    ),
    sender_id: Type.Optional(
      Type.Integer({
        description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
        examples: [123],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('live')], {
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        examples: ['live'],
      }),
    ),
    newsfeed_assignments: Type.Optional(
      Type.Array(NewsfeedAssignmentSchema, {
        description: 'A list of newsfeed_assignments to assign to the specified newsfeed.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String({ description: 'The label name.', examples: ['Product Update'] }), {
        description:
          'Label names displayed to users to categorize the news item, sorted with uppercase letters before lowercase.',
      }),
    ),
    cover_image_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'URL of the image used as cover. Must have .jpg or .png extension. Intercom copies the image you send on write, so the URL returned here is a signed Intercom URL that expires; fetch the news item again for a fresh one.',
          examples: ['https://example.com/cover.jpg'],
        }),
        Type.Null(),
      ]),
    ),
    reactions: Type.Optional(
      Type.Array(
        Type.String({ description: 'The emoji reaction to the news item.', examples: ['👍'] }),
        {
          description:
            'Ordered list of emoji reactions to the news item. When empty, reactions are disabled. An update that leaves out `reactions` also disables them but leaves this list as it was.',
        },
      ),
    ),
    deliver_silently: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, the news item will appear in the messenger newsfeed without showing a notification badge.',
        examples: [true],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp for when the news item was created.',
        examples: [1610589632],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp for when the news item was last updated.',
        examples: [1610589632],
      }),
    ),
    published_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Timestamp for when the news item last went live. Null if the news item has never been live.',
          examples: [1610589632],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'news_item',
    description:
      'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  },
)

export type NewsItem = Static<typeof NewsItemSchema>

export const NewsItemRequestSchema = Type.Object(
  {
    title: Type.String({
      description: 'The title of the news item.',
      examples: ['Halloween is here!'],
    }),
    body: Type.Optional(
      Type.String({
        description: 'The news item body, which may contain HTML.',
        examples: ['<p>New costumes in store for this spooky season</p>'],
      }),
    ),
    sender_id: Type.Integer({
      description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
      examples: [123],
    }),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('live')], {
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        examples: ['live'],
      }),
    ),
    deliver_silently: Type.Optional(
      Type.Boolean({
        description:
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
        examples: [true],
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Label names displayed to users to categorize the news item.',
        examples: [['Product', 'Update', 'New']],
      }),
    ),
    cover_image_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
        examples: ['https://example.com/cover.jpg'],
      }),
    ),
    reactions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected. More than five returns a 400, but the news item is still saved as a draft, with no reactions or cover image.',
        examples: [['😆', '😅']],
      }),
    ),
    newsfeed_assignments: Type.Optional(
      Type.Array(NewsfeedAssignmentSchema, {
        description: 'A list of newsfeed_assignments to assign to the specified newsfeed.',
      }),
    ),
  },
  {
    ref: 'news_item_request',
    description:
      'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  },
)

export type NewsItemRequest = Static<typeof NewsItemRequestSchema>

export const UpdateNewsItemRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({ description: 'The title of the news item.', examples: ['Halloween is here!'] }),
    ),
    body: Type.Optional(
      Type.String({
        description: 'The news item body, which may contain HTML.',
        examples: ['<p>New costumes in store for this spooky season</p>'],
      }),
    ),
    sender_id: Type.Integer({
      description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
      examples: [123],
    }),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('live')], {
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        examples: ['live'],
      }),
    ),
    deliver_silently: Type.Optional(
      Type.Boolean({
        description:
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
        examples: [true],
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
        examples: [['Product', 'Update', 'New']],
      }),
    ),
    cover_image_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
        examples: ['https://example.com/cover.jpg'],
      }),
    ),
    reactions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
        examples: [['😆', '😅']],
      }),
    ),
    newsfeed_assignments: Type.Optional(
      Type.Array(NewsfeedAssignmentSchema, {
        description:
          'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
      }),
    ),
  },
  {
    ref: 'update_news_item_request',
    description:
      'The body of a request that updates an existing news item. Leaving `labels` or `newsfeed_assignments` out clears them, and leaving `reactions` out disables reactions; every other optional field keeps its current value when left out.',
  },
)

export type UpdateNewsItemRequest = Static<typeof UpdateNewsItemRequestSchema>

export const NewsfeedSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the newsfeed which is given by Intercom.',
        examples: ['12312'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('newsfeed', { description: 'The type of object.', examples: ['newsfeed'] }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the newsfeed. This name will never be visible to your users. Returned HTML-escaped, for example `&` as `&amp;`. The News Center newsfeed always returns the name `News center newsfeed`.',
        examples: ['My Newsfeed'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp for when the newsfeed was created.',
        examples: [1674917488],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp for when the newsfeed was last updated.',
        examples: [1674917488],
      }),
    ),
  },
  {
    ref: 'newsfeed',
    description:
      'A newsfeed is a collection of news items, targeted to a specific audience.\n\nNewsfeeds currently cannot be edited through the API, please refer to [this article](https://www.intercom.com/help/en/articles/6362267-getting-started-with-news) to set up your newsfeeds in Intercom.\n',
  },
)

export type Newsfeed = Static<typeof NewsfeedSchema>

export const NoteSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `note`.",
        examples: ['note'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the note.', examples: ['17495962'] })),
    created_at: Type.Optional(
      Type.Integer({ description: 'The time the note was created.', examples: [1674589321] }),
    ),
    contact: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(
              Type.String({
                description:
                  "String representing the object's type. Always has the value `contact`.",
              }),
            ),
            id: Type.Optional(
              Type.String({
                description: 'The id of the contact.',
                examples: ['214656d0c743eafcfde7f248'],
              }),
            ),
          },
          { description: 'Represents the contact that the note was created about.' },
        ),
        Type.Null(),
      ]),
    ),
    company: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(
              Type.String({
                description:
                  "String representing the object's type. Always has the value `company`.",
              }),
            ),
            id: Type.Optional(
              Type.String({
                description: 'The id of the company.',
                examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
              }),
            ),
          },
          { description: 'Represents the company that the note was created about.' },
        ),
        Type.Null(),
      ]),
    ),
    author: Type.Optional(Type.Union([AdminSchema, Type.Null()])),
    body: Type.Optional(
      Type.String({
        description: 'The body text of the note.',
        examples: ['<p>Text for the note.</p>'],
      }),
    ),
  },
  {
    ref: 'note',
    description:
      'Notes allow you to annotate and comment on your contacts and companies. A note is attached to either a contact or a company, never both.',
  },
)

export type Note = Static<typeof NoteSchema>

export const NoteListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      }),
    ),
    data: Type.Optional(Type.Array(NoteSchema, { description: 'An array of notes.' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of notes.', examples: [1] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
  },
  {
    ref: 'note_list',
    description:
      'A paginated list of notes associated with a contact or a company. On the last page, `pages.next` is `null`. These lists never send `pages.prev`.',
  },
)

export type NoteList = Static<typeof NoteListSchema>

export const OpenConversationRequestSchema = Type.Object(
  {
    message_type: Type.Literal('open', { examples: ['open'] }),
    admin_id: Type.String({
      description: 'The id of the admin who is performing the action.',
      examples: ['5017690'],
    }),
    assignee_id: Type.Optional(
      Type.String({
        description:
          'The `id` of the `admin` or `team` to assign the conversation to when it is opened. Set `0` to unassign it, which clears both the teammate and the team assignee.',
        examples: ['4324241'],
      }),
    ),
    skip_notifications: Type.Optional(
      Type.Boolean({
        description:
          'Option to disable notifications when opening a conversation. Available from API version 2.15.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'open_conversation_request',
    description: 'Payload of the request to open a conversation',
  },
)

export type OpenConversationRequest = Static<typeof OpenConversationRequestSchema>

export const PaginatedResponseSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of object', examples: ['list'] }),
    ),
    pages: Type.Optional(PagesLinkSchema),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of objects.', examples: [1] }),
    ),
    data: Type.Optional(
      Type.Array(Type.Union([NewsItemSchema, NewsfeedSchema]), {
        description: 'An array of Objects',
      }),
    ),
  },
  { ref: 'paginated_response', description: 'Paginated Response' },
)

export type PaginatedResponse = Static<typeof PaginatedResponseSchema>

export const PhoneSwitchSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Literal('phone_call_redirect', {
          description: '',
          examples: ['phone_call_redirect'],
          default: 'phone_call_redirect',
        }),
      ),
      url: Type.Optional(
        Type.String({
          description:
            'The Messenger link for the phone call redirect, which is also the link sent by SMS to the phone number.',
          examples: ['http://via.intercom.io/msgr/1add3dd1-a75e-4a96-96fd-984d16aba059'],
        }),
      ),
    },
    { ref: 'phone_switch', description: 'Phone Switch Response' },
  ),
  Type.Null(),
])

export type PhoneSwitch = Static<typeof PhoneSwitchSchema>

export const RegisterFinVoiceCallRequestSchema = Type.Union([
  Type.Object(
    {
      phone_number: Type.String({
        description: 'Phone number in E.164 format for the call',
        examples: ['+1234567890'],
      }),
      call_id: Type.String({
        description: 'External call identifier from the call provider',
        examples: ['call-123-abc'],
      }),
      source: Type.Optional(
        Type.Union(
          [
            Type.Literal('five9'),
            Type.Literal('zoom_phone'),
            Type.Literal('nice_cxone'),
            Type.Literal('dialpad'),
            Type.Literal('generic'),
            Type.Literal('aws_connect'),
          ],
          {
            description:
              'Source of the call. Can be "five9", "zoom_phone", "nice_cxone", "dialpad", "generic", or "aws_connect". Defaults to "aws_connect", and any other value is treated as "aws_connect".',
            examples: ['aws_connect'],
          },
        ),
      ),
      vendor_internal_id: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 191,
            description:
              "Optional vendor-supplied identifier for linking the Fin Voice session to records in the vendor's own systems. Stored as-is and returned on every lookup. Cannot exceed 191 characters.",
            examples: ['vendor-internal-abc-123'],
          }),
          Type.Null(),
        ]),
      ),
      data: Type.Optional(
        Type.Union(
          [Type.Union([Type.Object({}), Type.Null()]), Type.String({ examples: ['abc123'] })],
          {
            description:
              'Customer-defined data about the call, as an object or a string. Stored as sent and returned unchanged in the register and collect responses.',
            examples: [{ key: 'value' }],
          },
        ),
      ),
    },
    {
      ref: 'register_fin_voice_call_request',
      description: 'Register a Fin Voice call with Intercom',
    },
  ),
  Type.Null(),
])

export type RegisterFinVoiceCallRequest = Static<typeof RegisterFinVoiceCallRequestSchema>

export const RedactConversationRequestSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Literal('conversation_part', {
          description: 'The type of resource being redacted.',
          examples: ['conversation_part'],
        }),
        conversation_id: Type.String({
          description: 'The id of the conversation.',
          examples: ['19894788788'],
        }),
        conversation_part_id: Type.String({
          description: 'The id of the conversation_part.',
          examples: ['19381789428'],
        }),
      },
      { description: 'Payload of the request to redact a conversation part' },
    ),
    Type.Object(
      {
        type: Type.Literal('source', {
          description: 'The type of resource being redacted.',
          examples: ['source'],
        }),
        conversation_id: Type.String({
          description: 'The id of the conversation.',
          examples: ['19894788788'],
        }),
        source_id: Type.String({ description: 'The id of the source.', examples: ['19894781231'] }),
      },
      { description: 'Payload of the request to redact a conversation source' },
    ),
  ],
  { ref: 'redact_conversation_request' },
)

export type RedactConversationRequest = Static<typeof RedactConversationRequestSchema>

export const ReplyConversationRequestSchema = Type.Union(
  [
    ContactReplyConversationRequestSchema,
    AdminReplyConversationRequestSchema,
    BotReplyConversationRequestSchema,
  ],
  { ref: 'reply_conversation_request' },
)

export type ReplyConversationRequest = Static<typeof ReplyConversationRequestSchema>

export const SearchRequestSchema = Type.Object(
  {
    query: Type.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: Type.Optional(StartingAfterPagingSchema),
    sort: Type.Optional(
      Type.Object(
        {
          field: Type.String({
            description:
              "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
            examples: ['updated_at'],
          }),
          order: Type.Optional(
            Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
              description: 'The sort order.',
              examples: ['descending'],
              default: 'descending',
            }),
          ),
        },
        {
          description: "How to sort the results. Without it, the endpoint's default order is used.",
        },
      ),
    ),
  },
  { ref: 'search_request', description: 'Search using Intercoms Search APIs.' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const CompanySearchRequestSchema = Type.Object(
  {
    query: Type.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: Type.Optional(StartingAfterPagingSchema),
    sort: Type.Optional(
      Type.Object(
        {
          field: Type.Optional(
            Type.String({
              description: 'The field to sort the results on.',
              examples: ['created_at'],
            }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
              description:
                'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
              examples: ['descending'],
              default: 'descending',
            }),
          ),
        },
        { description: 'An optional object to sort the results by.' },
      ),
    ),
  },
  {
    ref: 'company_search_request',
    description: "Search for companies using Intercom's Search API.",
  },
)

export type CompanySearchRequest = Static<typeof CompanySearchRequestSchema>

export const SegmentListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('segment.list', {
        description: 'The type of the object',
        examples: ['segment.list'],
      }),
    ),
    segments: Type.Optional(
      Type.Array(SegmentSchema, { description: 'A list of Segment objects' }),
    ),
  },
  {
    ref: 'segment_list',
    description: 'This will return a list of Segment Objects. The list is not paginated.',
  },
)

export type SegmentList = Static<typeof SegmentListSchema>

export const SnoozeConversationRequestSchema = Type.Object(
  {
    message_type: Type.Literal('snoozed', { examples: ['snoozed'] }),
    admin_id: Type.String({
      description: 'The id of the admin who is performing the action.',
      examples: ['5017691'],
    }),
    snoozed_until: Type.Integer({
      description: 'The time you want the conversation to reopen.',
      examples: [1673609604],
    }),
  },
  {
    ref: 'snooze_conversation_request',
    description: 'Payload of the request to snooze a conversation',
  },
)

export type SnoozeConversationRequest = Static<typeof SnoozeConversationRequestSchema>

export const TranslationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The localised name of the subscription type.',
        examples: ['Announcements'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The localised description of the subscription type.',
        examples: ['Offers, product and feature announcements'],
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'The two character identifier for the language of the translation object.',
        examples: ['en'],
      }),
    ),
  },
  {
    ref: 'translation',
    description: 'A translation object contains the localised details of a subscription type.',
  },
)

export type Translation = Static<typeof TranslationSchema>

export const SubscriptionTypeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of the object - subscription',
        examples: ['subscription'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier representing the subscription type.',
        examples: ['123456'],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('live'), Type.Literal('draft'), Type.Literal('archived')], {
        description: 'The state of the subscription type.',
        examples: ['live'],
      }),
    ),
    default_translation: Type.Optional(TranslationSchema),
    translations: Type.Optional(
      Type.Array(TranslationSchema, {
        description:
          'An array of translations objects with the localised version of the subscription type in each available locale within your translation settings.',
      }),
    ),
    consent_type: Type.Optional(
      Type.Union([Type.Literal('opt_out'), Type.Literal('opt_in')], {
        description: 'Describes the type of consent.',
        examples: ['opt_in'],
      }),
    ),
    content_types: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('email'), Type.Literal('sms_message')], { examples: ['email'] }),
        {
          description:
            'The message types that this subscription supports - can contain `email` or `sms_message`.',
        },
      ),
    ),
  },
  {
    ref: 'subscription_type',
    description:
      "A subscription type lets customers easily opt out of non-essential communications without missing what's important to them.",
  },
)

export type SubscriptionType = Static<typeof SubscriptionTypeSchema>

export const SubscriptionTypeListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(SubscriptionTypeSchema, {
        description: 'A list of subscription type objects associated with the workspace .',
      }),
    ),
  },
  { ref: 'subscription_type_list', description: 'A list of subscription type objects.' },
)

export type SubscriptionTypeList = Static<typeof SubscriptionTypeListSchema>

export const TagCreateResponseSchema = Type.Intersect(
  [
    TagBasicSchema,
    Type.Object({
      users: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: 'The Intercom ID of the user.',
                  examples: ['6329e838deab40166d1a53f7'],
                }),
              ),
              tagged: Type.Optional(
                Type.Boolean({
                  description: 'Whether the user was tagged (true) or untagged (false).',
                  examples: [true],
                }),
              ),
            }),
            { description: 'The users that were tagged or untagged.', examples: [[]] },
          ),
          Type.Null(),
        ]),
      ),
      companies: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: 'The Intercom ID of the company.',
                  examples: ['6329e838deab40166d1a5400'],
                }),
              ),
              tagged: Type.Optional(
                Type.Boolean({
                  description: 'Whether the company was tagged (true) or untagged (false).',
                  examples: [true],
                }),
              ),
            }),
            { description: 'The companies that were tagged or untagged.', examples: [[]] },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'tag_create_response',
    description:
      'The response for creating or updating a tag, including the entities that were tagged or untagged.',
  },
)

export type TagCreateResponse = Static<typeof TagCreateResponseSchema>

export const TagCompanyRequestSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 191,
      description:
        'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
      examples: ['Independent'],
    }),
    companies: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.String({
            description: 'The Intercom defined id representing the company.',
            examples: ['531ee472cce572a6ec000006'],
          }),
        ),
        company_id: Type.Optional(
          Type.String({
            description: 'The company id you have defined for the company.',
            examples: ['6'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
            examples: ['Intercom'],
          }),
        ),
      }),
      {
        description:
          'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
      },
    ),
  },
  {
    ref: 'tag_company_request',
    description: 'You can tag a single company or a list of companies.',
  },
)

export type TagCompanyRequest = Static<typeof TagCompanyRequestSchema>

export const TagListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('list', { description: 'The type of the object', examples: ['list'] }),
    ),
    data: Type.Optional(
      Type.Array(TagSchema, {
        description: 'A list of tags objects associated with the workspace .',
      }),
    ),
  },
  { ref: 'tag_list', description: 'A list of tags objects in the workspace.' },
)

export type TagList = Static<typeof TagListSchema>

export const TagMultipleUsersRequestSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 191,
      description:
        'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
      examples: ['Independent'],
    }),
    users: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.String({
            description: 'The Intercom defined id representing the user.',
            examples: ['5f7f0d217289f8d2f4262080'],
          }),
        ),
        user_id: Type.Optional(
          Type.String({
            description:
              'The user id you have defined for the user, used to look it up when `id` is not given.',
            examples: ['25'],
          }),
        ),
        email: Type.Optional(
          Type.String({
            description:
              'The email address of the user, used to look it up when neither `id` nor `user_id` is given.',
            examples: ['jane@example.com'],
          }),
        ),
        untag: Type.Optional(
          Type.Boolean({
            description: 'Set to true to remove the tag from this user instead of applying it.',
            examples: [true],
          }),
        ),
      }),
      {
        description:
          'The id, user_id or email of the user can be passed as input parameters. Users that cannot be found are skipped.',
      },
    ),
  },
  { ref: 'tag_multiple_users_request', description: 'You can tag or untag a list of users.' },
)

export type TagMultipleUsersRequest = Static<typeof TagMultipleUsersRequestSchema>

export const TeamSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'Value is always "team"', examples: ['team'] })),
    id: Type.Optional(Type.String({ description: 'The id of the team', examples: ['814865'] })),
    name: Type.Optional(
      Type.String({ description: 'The name of the team', examples: ['Example Team'] }),
    ),
    admin_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'The list of admin IDs that are a part of the team.',
        examples: [[493881]],
      }),
    ),
    admin_priority_level: Type.Optional(AdminPriorityLevelSchema),
    assignment_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The assignment limit for the team. This field is only present when the team's distribution type is load balanced.",
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    distribution_method: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Describes how assignments are distributed among the team members',
          examples: ['round_robin'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'team', description: 'Teams are groups of admins in Intercom.' },
)

export type Team = Static<typeof TeamSchema>

export const TeamListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('team.list', { description: 'The type of the object', examples: ['team.list'] }),
    ),
    teams: Type.Optional(Type.Array(TeamSchema, { description: 'A list of team objects' })),
  },
  { ref: 'team_list', description: 'This will return a list of team objects for the App.' },
)

export type TeamList = Static<typeof TeamListSchema>

export const TicketCustomAttributesSchema = Type.Record(
  Type.String(),
  Type.Union([
    Type.Union([Type.String(), Type.Null()]),
    Type.Number(),
    Type.Boolean(),
    Type.Array(FileAttributeSchema),
    FileAttributeSchema,
  ]),
  {
    ref: 'ticket_custom_attributes',
    description:
      'An object containing the different attributes associated to the ticket as key-value pairs. For the default title and description attributes, the keys are `_default_title_` and `_default_description_`.',
    examples: [
      { _default_title_: 'Found a bug', _default_description_: "The button's not working" },
    ],
  },
)

export type TicketCustomAttributes = Static<typeof TicketCustomAttributesSchema>

export const TicketStateSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description:
            "String representing the object's type. Always has the value `ticket_state`.",
          examples: ['ticket_state'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The id of the ticket state', examples: ['12'] }),
      ),
      category: Type.Optional(
        Type.Union(
          [
            Type.Literal('submitted'),
            Type.Literal('in_progress'),
            Type.Literal('waiting_on_customer'),
            Type.Literal('resolved'),
          ],
          { description: 'The category of the ticket state', examples: ['in_progress'] },
        ),
      ),
      internal_label: Type.Optional(
        Type.String({
          description:
            'The state the ticket is currently in, in a human readable form - visible in Intercom',
          examples: ['With Dev Team'],
        }),
      ),
      external_label: Type.Optional(
        Type.String({
          description:
            'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
          examples: ['In Progress'],
        }),
      ),
    },
    { ref: 'ticket_state', description: 'A ticket state, used to define the state of a ticket.' },
  ),
  Type.Null(),
])

export type TicketState = Static<typeof TicketStateSchema>

export const TicketTypeAttributeSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description:
            "String representing the object's type. Always has the value `ticket_type_attribute`.",
          examples: ['ticket_type_attribute'],
        }),
      ),
      id: Type.Optional(
        Type.String({
          description: 'The id representing the ticket type attribute.',
          examples: ['1'],
        }),
      ),
      workspace_id: Type.Optional(
        Type.String({
          description: 'The id of the workspace that the ticket type attribute belongs to.',
          examples: ['ecahpwf5'],
        }),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the ticket type attribute', examples: ['Title'] }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the ticket type attribute',
          examples: ['Bug title.'],
        }),
      ),
      data_type: Type.Optional(
        Type.String({
          description:
            'The type of the data attribute (allowed values: "string list integer decimal boolean datetime files")',
          examples: ['string'],
        }),
      ),
      input_options: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            {
              description:
                "Input options for the attribute. For a string attribute this holds `multiline` when it was set; for a list attribute it holds the list's options. When the attribute has no input options, this is `null`, or left out of the create and update ticket type attribute responses.",
              examples: [{ multiline: true }],
            },
          ),
          Type.Null(),
        ]),
      ),
      order: Type.Optional(
        Type.Integer({
          description: 'The order of the attribute against other attributes',
          examples: [1],
        }),
      ),
      required_to_create: Type.Optional(
        Type.Boolean({
          description: 'Whether the attribute is required or not for teammates.',
          examples: [false],
          default: false,
        }),
      ),
      required_to_create_for_contacts: Type.Optional(
        Type.Boolean({
          description: 'Whether the attribute is required or not for contacts.',
          examples: [false],
          default: false,
        }),
      ),
      visible_on_create: Type.Optional(
        Type.Boolean({
          description: 'Whether the attribute is visible or not to teammates.',
          examples: [false],
          default: true,
        }),
      ),
      visible_to_contacts: Type.Optional(
        Type.Boolean({
          description: 'Whether the attribute is visible or not to contacts.',
          examples: [false],
          default: true,
        }),
      ),
      default: Type.Optional(
        Type.Boolean({
          description: 'Whether the attribute is built in or not.',
          examples: [true],
        }),
      ),
      ticket_type_id: Type.Optional(
        Type.Integer({
          description: 'The id of the ticket type that the attribute belongs to.',
          examples: [42],
        }),
      ),
      archived: Type.Optional(
        Type.Boolean({
          description: 'Whether the ticket type attribute is archived or not.',
          examples: [false],
        }),
      ),
      created_at: Type.Optional(
        Type.Integer({ description: 'The date and time the ticket type attribute was created.' }),
      ),
      updated_at: Type.Optional(
        Type.Integer({
          description: 'The date and time the ticket type attribute was last updated.',
        }),
      ),
    },
    {
      ref: 'ticket_type_attribute',
      description:
        'Ticket type attribute, used to define each data field to be captured in a ticket.',
    },
  ),
  Type.Null(),
])

export type TicketTypeAttribute = Static<typeof TicketTypeAttributeSchema>

export const TicketTypeAttributeListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      }),
    ),
    data: Type.Optional(
      Type.Array(TicketTypeAttributeSchema, {
        description: 'A list of ticket type attributes associated with a given ticket type.',
      }),
    ),
  },
  {
    ref: 'ticket_type_attribute_list',
    description: 'A list of attributes associated with a given ticket type.',
  },
)

export type TicketTypeAttributeList = Static<typeof TicketTypeAttributeListSchema>

export const TicketTypeSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description: "String representing the object's type. Always has the value `ticket_type`.",
          examples: ['ticket_type'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The id representing the ticket type.', examples: ['1295'] }),
      ),
      category: Type.Optional(
        Type.Union(
          [Type.Literal('Customer'), Type.Literal('Back-office'), Type.Literal('Tracker')],
          { description: 'Category of the Ticket Type.', examples: ['Customer'] },
        ),
      ),
      name: Type.Optional(
        Type.String({ description: 'The name of the ticket type', examples: ['Bug'] }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the ticket type',
          examples: ['A bug that has been reported.'],
        }),
      ),
      icon: Type.Optional(
        Type.String({ description: 'The icon of the ticket type', examples: ['🐞'] }),
      ),
      workspace_id: Type.Optional(
        Type.String({
          description: 'The id of the workspace that the ticket type belongs to.',
          examples: ['ecahpwf5'],
        }),
      ),
      ticket_type_attributes: Type.Optional(TicketTypeAttributeListSchema),
      ticket_states: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(
              Type.String({
                description: "String representing the object's type. Always has the value `list`.",
                examples: ['list'],
              }),
            ),
            data: Type.Optional(
              Type.Array(TicketStateSchema, {
                description: 'A list of ticket states associated with a given ticket type.',
              }),
            ),
          },
          { description: 'A list of ticket states associated with a given ticket type.' },
        ),
      ),
      archived: Type.Optional(
        Type.Boolean({
          description: 'Whether the ticket type is archived or not.',
          examples: [false],
        }),
      ),
      is_internal: Type.Optional(
        Type.Boolean({
          description:
            '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
          examples: [false],
        }),
      ),
      created_at: Type.Optional(
        Type.Integer({ description: 'The date and time the ticket type was created.' }),
      ),
      updated_at: Type.Optional(
        Type.Integer({ description: 'The date and time the ticket type was last updated.' }),
      ),
    },
    {
      ref: 'ticket_type',
      description: 'A ticket type, used to define the data fields to be captured in a ticket.',
    },
  ),
  Type.Null(),
])

export type TicketType = Static<typeof TicketTypeSchema>

export const TicketContactsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('contact.list', {
        description: 'always contact.list',
        examples: ['contact.list'],
      }),
    ),
    contacts: Type.Optional(
      Type.Array(ContactReferenceSchema, {
        description: 'The list of contacts affected by this ticket.',
      }),
    ),
  },
  { ref: 'ticket_contacts', description: 'The list of contacts affected by a ticket.' },
)

export type TicketContacts = Static<typeof TicketContactsSchema>

export const TicketPartAuthorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('admin'), Type.Literal('bot'), Type.Literal('team'), Type.Literal('user')],
        { description: 'The type of the author', examples: ['admin'] },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'The id of the author', examples: ['274'] })),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the author', examples: ['Operator'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'The email of the author',
        examples: ['operator+abcd1234@intercom.io'],
      }),
    ),
  },
  {
    ref: 'ticket_part_author',
    description: 'The author that wrote or triggered the part. Can be a bot, admin, team or user.',
  },
)

export type TicketPartAuthor = Static<typeof TicketPartAuthorSchema>

export const TicketPartSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'Always ticket_part', examples: ['ticket_part'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The id representing the ticket part.', examples: ['3'] }),
    ),
    part_type: Type.Optional(
      Type.String({ description: 'The type of ticket part.', examples: ['comment'] }),
    ),
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The message body, which may contain HTML.',
          examples: ['<p>Okay!</p>'],
        }),
        Type.Null(),
      ]),
    ),
    previous_ticket_state: Type.Optional(
      Type.Union(
        [
          Type.Literal('submitted'),
          Type.Literal('in_progress'),
          Type.Literal('waiting_on_customer'),
          Type.Literal('resolved'),
        ],
        { description: 'The previous state of the ticket.', examples: ['submitted'] },
      ),
    ),
    ticket_state: Type.Optional(
      Type.Union(
        [
          Type.Literal('submitted'),
          Type.Literal('in_progress'),
          Type.Literal('waiting_on_customer'),
          Type.Literal('resolved'),
        ],
        { description: 'The state of the ticket.', examples: ['submitted'] },
      ),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description: 'The time the ticket part was created.',
        examples: [1663597223],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description: 'The last time the ticket part was updated.',
        examples: [1663597260],
      }),
    ),
    assigned_to: Type.Optional(Type.Union([ReferenceSchema, Type.Null()])),
    admin_assignee_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the teammate that this ticket_part assigned the ticket to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
          examples: [991268013],
        }),
        Type.Null(),
      ]),
    ),
    team_assignee_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the team that this ticket_part assigned the ticket to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
          examples: [5017691],
        }),
        Type.Null(),
      ]),
    ),
    author: Type.Optional(TicketPartAuthorSchema),
    attachments: Type.Optional(
      Type.Array(PartAttachmentSchema, { description: 'A list of attachments for the part.' }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The external id of the ticket part', examples: ['abcd1234'] }),
        Type.Null(),
      ]),
    ),
    redacted: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the ticket part has been redacted.',
        examples: [false],
      }),
    ),
    app_package_code: Type.Optional(
      Type.String({
        description:
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
        examples: ['text-integration'],
      }),
    ),
    translations: Type.Optional(
      Type.Union([
        Type.Object(
          {
            original: Type.Optional(
              Type.String({
                description:
                  'The locale code identifying the language the reply was originally written in.',
                examples: ['en'],
              }),
            ),
          },
          {
            additionalProperties: Type.String(),
            description:
              'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
            examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
          },
        ),
        Type.Null(),
      ]),
    ),
    updated_attribute_data: Type.Optional(
      Type.Union([
        Type.Object(
          {
            attribute: Type.Object(
              {
                type: Type.Literal('attribute', {
                  description: "The type of the object. Always 'attribute'.",
                  examples: ['attribute'],
                }),
                id: Type.String({
                  description: 'The unique identifier of the attribute.',
                  examples: ['7'],
                }),
                label: Type.String({
                  description: 'The human-readable name of the attribute.',
                  examples: ['Progress'],
                }),
              },
              { description: 'Information about the attribute that was updated.' },
            ),
            value: Type.Object(
              {
                type: Type.Literal('value', {
                  description: "The type of the object. Always 'value'.",
                  examples: ['value'],
                }),
                id: Type.Union([
                  Type.Union([
                    Type.String({
                      description:
                        'The value for text/number/decimal/boolean/date attributes, or the ID of the list option for list attributes.',
                      examples: ['Fast'],
                    }),
                    Type.Null(),
                  ]),
                  Type.Array(Type.Integer(), {
                    description: 'Array of file IDs for file attributes.',
                    examples: [[2]],
                  }),
                ]),
                label: Type.Union([
                  Type.String({
                    description:
                      'The display value for text/number/decimal/boolean/date/list attributes.',
                    examples: ['Fast'],
                  }),
                  Type.Array(Type.String(), {
                    description: 'Array of file names for file attributes.',
                    examples: [['photo.png']],
                  }),
                ]),
              },
              { description: 'The new value of the attribute.' },
            ),
          },
          {
            description:
              'The updated attribute data of the ticket part. Only present for attribute update parts.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ticket_part', description: 'A Ticket Part represents a message in the ticket.' },
)

export type TicketPart = Static<typeof TicketPartSchema>

export const TicketPartsSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('ticket_part.list', { description: '', examples: ['ticket_part.list'] }),
    ),
    ticket_parts: Type.Optional(
      Type.Array(TicketPartSchema, {
        description:
          'A list of Ticket Part objects for each ticket. There is a limit of 500 parts.',
      }),
    ),
    total_count: Type.Optional(Type.Integer({ description: '', examples: [2] })),
  },
  {
    ref: 'ticket_parts',
    description:
      'A list of Ticket Part objects for each note and event in the ticket. There is a limit of 500 parts.',
  },
)

export type TicketParts = Static<typeof TicketPartsSchema>

export const TicketSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.Literal('ticket', {
          description: 'Always ticket',
          examples: ['ticket'],
          default: 'ticket',
        }),
      ),
      id: Type.Optional(
        Type.String({
          description: 'The unique identifier for the ticket which is given by Intercom.',
          examples: ['1295'],
        }),
      ),
      ticket_id: Type.Optional(
        Type.String({
          description:
            'The ID of the Ticket used in the Intercom Inbox and Messenger. Do not use ticket_id for API queries.',
          examples: ['1390'],
        }),
      ),
      category: Type.Optional(
        Type.Union(
          [Type.Literal('Customer'), Type.Literal('Back-office'), Type.Literal('Tracker')],
          { description: 'Category of the Ticket.', examples: ['Customer'] },
        ),
      ),
      channel: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The channel the ticket was created through. Defaults to messenger when no channel is specified at creation.',
            examples: ['messenger'],
          }),
          Type.Null(),
        ]),
      ),
      ticket_attributes: Type.Optional(TicketCustomAttributesSchema),
      ticket_state: Type.Optional(TicketStateSchema),
      ticket_type: Type.Optional(TicketTypeSchema),
      contacts: Type.Optional(TicketContactsSchema),
      admin_assignee_id: Type.Optional(
        Type.Integer({
          description:
            "The id representing the admin assigned to the ticket. If it's not assigned to an admin it will return 0.",
          examples: [1295],
        }),
      ),
      team_assignee_id: Type.Optional(
        Type.Integer({
          description:
            "The id representing the team assigned to the ticket. If it's not assigned to a team it will return 0.",
          examples: [1295],
        }),
      ),
      created_at: Type.Optional(
        Type.Integer({
          description: 'The time the ticket was created as a UTC Unix timestamp.',
          examples: [1663597223],
        }),
      ),
      updated_at: Type.Optional(
        Type.Integer({
          description: 'The last time the ticket was updated as a UTC Unix timestamp.',
          examples: [1663597260],
        }),
      ),
      open: Type.Optional(
        Type.Boolean({
          description: 'Whether or not the ticket is open. If false, the ticket is closed.',
          examples: [true],
        }),
      ),
      snoozed_until: Type.Optional(
        Type.Integer({
          description:
            'The time the ticket will be snoozed until as a UTC Unix timestamp. If null, the ticket is not currently snoozed.',
          examples: [1663597260],
        }),
      ),
      linked_objects: Type.Optional(LinkedObjectListSchema),
      ticket_parts: Type.Optional(TicketPartsSchema),
      is_shared: Type.Optional(
        Type.Boolean({
          description: 'Whether or not the ticket is shared with the customer.',
          examples: [true],
        }),
      ),
      company_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The ID of the company the ticket is associated with. Omitted when the ticket has no company.',
            examples: ['531ee472cce572a6ec000006'],
          }),
          Type.Null(),
        ]),
      ),
      previous_ticket_state_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The ID of the previous ticket state from the most recent state change. Returns null if no state change history exists. Useful for tracking state transitions for reporting and compliance.',
            examples: ['7493'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'ticket', description: 'Tickets are how you track requests from your users.' },
  ),
  Type.Null(),
])

export type Ticket = Static<typeof TicketSchema>

export const TicketDeletedSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the ticket.',
        examples: ['5ba682d23d7cf92bef87bfd4'],
      }),
    ),
    object: Type.Optional(
      Type.Literal('ticket', { description: 'always ticket', examples: ['ticket'] }),
    ),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Whether the ticket is deleted or not.', examples: [true] }),
    ),
  },
  { ref: 'ticket_deleted', description: 'deleted ticket object' },
)

export type TicketDeleted = Static<typeof TicketDeletedSchema>

export const TicketListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('ticket.list', { description: 'Always ticket.list', examples: ['ticket.list'] }),
    ),
    tickets: Type.Optional(Type.Array(TicketSchema, { description: 'The list of ticket objects' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'A count of the total number of objects.', examples: [12345] }),
    ),
    pages: Type.Optional(CursorPagesSchema),
  },
  { ref: 'ticket_list', description: 'Tickets are how you track requests from your users.' },
)

export type TicketList = Static<typeof TicketListSchema>

export const TicketReplySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('ticket_part', { description: 'Always ticket_part', examples: ['ticket_part'] }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The id representing the part.', examples: ['3'] }),
    ),
    part_type: Type.Optional(
      Type.Union([Type.Literal('note'), Type.Literal('comment'), Type.Literal('quick_reply')], {
        description: 'Type of the part',
        examples: ['note'],
      }),
    ),
    body: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The message body, which may contain HTML.',
          examples: ['<p>Okay!</p>'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'The time the note was created.', examples: [1663597223] }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'The last time the note was updated.', examples: [1663597260] }),
    ),
    author: Type.Optional(TicketPartAuthorSchema),
    attachments: Type.Optional(
      Type.Array(PartAttachmentSchema, { description: 'A list of attachments for the part.' }),
    ),
    redacted: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the ticket part has been redacted.',
        examples: [false],
      }),
    ),
    app_package_code: Type.Optional(
      Type.String({
        description:
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
        examples: ['text-integration'],
      }),
    ),
    translations: Type.Optional(
      Type.Union([
        Type.Object(
          {
            original: Type.Optional(
              Type.String({
                description:
                  'The locale code identifying the language the reply was originally written in.',
                examples: ['en'],
              }),
            ),
          },
          {
            additionalProperties: Type.String(),
            description:
              'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
            examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ticket_reply',
    description: 'A Ticket Part representing a note, comment, or quick_reply on a ticket',
  },
)

export type TicketReply = Static<typeof TicketReplySchema>

export const TicketStateDetailedSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description:
            "String representing the object's type. Always has the value `ticket_state`.",
          examples: ['ticket_state'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The id of the ticket state', examples: ['12'] }),
      ),
      category: Type.Optional(
        Type.Union(
          [
            Type.Literal('submitted'),
            Type.Literal('in_progress'),
            Type.Literal('waiting_on_customer'),
            Type.Literal('resolved'),
          ],
          { description: 'The category of the ticket state', examples: ['in_progress'] },
        ),
      ),
      internal_label: Type.Optional(
        Type.String({
          description:
            'The state the ticket is currently in, in a human readable form - visible in Intercom',
          examples: ['With Dev Team'],
        }),
      ),
      external_label: Type.Optional(
        Type.String({
          description:
            'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
          examples: ['In Progress'],
        }),
      ),
      archived: Type.Optional(
        Type.Boolean({ description: 'Whether the ticket state is archived', examples: [false] }),
      ),
      ticket_types: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(
              Type.String({
                description: "String representing the object's type. Always has the value `list`.",
                examples: ['list'],
              }),
            ),
            data: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Optional(
                    Type.String({
                      description:
                        "String representing the object's type. Always has the value `ticket_type`.",
                      examples: ['ticket_type'],
                    }),
                  ),
                  id: Type.Optional(
                    Type.String({
                      description: 'The id representing the ticket type.',
                      examples: ['1295'],
                    }),
                  ),
                  name: Type.Optional(
                    Type.String({ description: 'The name of the ticket type', examples: ['Bug'] }),
                  ),
                  description: Type.Optional(
                    Type.String({
                      description: 'The description of the ticket type',
                      examples: ['A bug that has been reported.'],
                    }),
                  ),
                  icon: Type.Optional(
                    Type.String({ description: 'The icon of the ticket type', examples: ['🐞'] }),
                  ),
                  archived: Type.Optional(
                    Type.Boolean({
                      description: 'Whether the ticket type is archived or not.',
                      examples: [false],
                    }),
                  ),
                  is_internal: Type.Optional(
                    Type.Boolean({
                      description:
                        '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
                      examples: [false],
                    }),
                  ),
                  category: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('Customer'),
                        Type.Literal('Back-office'),
                        Type.Literal('Tracker'),
                      ],
                      { description: 'Category of the Ticket Type.', examples: ['Customer'] },
                    ),
                  ),
                }),
                {
                  description:
                    "A summary of each ticket type that uses this ticket state. It doesn't include the ticket type's attributes or ticket states; retrieve the ticket type for those.",
                },
              ),
            ),
          },
          { description: 'A list of the ticket types that use this ticket state.' },
        ),
      ),
    },
    {
      ref: 'ticket_state_detailed',
      description: 'A ticket state, used to define the state of a ticket.',
    },
  ),
  Type.Null(),
])

export type TicketStateDetailed = Static<typeof TicketStateDetailedSchema>

export const TicketStateListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      }),
    ),
    data: Type.Optional(
      Type.Array(TicketStateDetailedSchema, {
        description: 'A list of ticket states associated with a given ticket type.',
      }),
    ),
  },
  {
    ref: 'ticket_state_list',
    description: 'A list of ticket states associated with a given ticket type.',
  },
)

export type TicketStateList = Static<typeof TicketStateListSchema>

export const TicketTypeListSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: "String representing the object's type. Always has the value `list`.",
        examples: ['list'],
      }),
    ),
    data: Type.Optional(
      Type.Array(TicketTypeSchema, {
        description: 'A list of ticket_types associated with a given workspace.',
      }),
    ),
  },
  {
    ref: 'ticket_type_list',
    description: 'A list of ticket types associated with a given workspace.',
  },
)

export type TicketTypeList = Static<typeof TicketTypeListSchema>

export const UntagCompanyRequestSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 191,
      description:
        'The name of the tag which will be untagged from the company. Names can be at most 191 characters long.',
      examples: ['Independent'],
    }),
    companies: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.String({
            description: 'The Intercom defined id representing the company.',
            examples: ['531ee472cce572a6ec000006'],
          }),
        ),
        company_id: Type.Optional(
          Type.String({
            description: 'The company id you have defined for the company.',
            examples: ['6'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
            examples: ['Intercom'],
          }),
        ),
        untag: Type.Boolean({ description: 'Always set to true', examples: [true] }),
      }),
      {
        description:
          'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
      },
    ),
  },
  {
    ref: 'untag_company_request',
    description: 'You can tag a single company or a list of companies.',
  },
)

export type UntagCompanyRequest = Static<typeof UntagCompanyRequestSchema>

export const UpdateAudienceRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the audience.', examples: ['Enterprise Accounts'] }),
    ),
    predicates: Type.Optional(
      Type.Array(PredicateSchema, {
        description: 'The predicates that define which contacts belong to the audience.',
        examples: [
          [
            {
              attribute: 'custom_attributes.plan',
              type: 'string',
              comparison: 'eq',
              value: 'enterprise',
            },
          ],
        ],
      }),
    ),
    role_predicates: Type.Optional(
      Type.Array(PredicateSchema, {
        description:
          'Role-based predicates that further filter audience membership by contact role.',
        examples: [
          [
            {
              attribute: 'role',
              type: 'role',
              comparison: 'in',
              value: ['user_role', 'contact_role', 'visitor_role'],
            },
          ],
        ],
      }),
    ),
  },
  {
    ref: 'update_audience_request',
    description:
      'The request payload for updating an audience. All fields are optional — only provided fields will be updated.',
  },
)

export type UpdateAudienceRequest = Static<typeof UpdateAudienceRequestSchema>

export const PublishArticleDraftRequestSchema = Type.Union([
  Type.Object(
    {
      locales: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
          examples: [['en', 'fr']],
        }),
      ),
      author_id: Type.Optional(
        Type.Integer({
          description:
            'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
          examples: [1295],
        }),
      ),
    },
    {
      ref: 'publish_article_draft_request',
      description:
        "Optional body for publishing a staged article draft. On a single-language\nworkspace the body can be omitted. On a multilingual workspace, `locales`\nis required and lists which locales' drafts to publish.\n",
    },
  ),
  Type.Null(),
])

export type PublishArticleDraftRequest = Static<typeof PublishArticleDraftRequestSchema>

export const UpdateArticleRequestSchema = Type.Union([
  Type.Object(
    {
      title: Type.Optional(
        Type.String({
          description:
            "The title of the article. For multilingual articles, this will be the title of the default language's content.",
          examples: ['Thanks for everything'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          description:
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
          examples: ['Description of the Article'],
        }),
      ),
      body: Type.Optional(
        Type.String({
          description:
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
          examples: ['<p>This is the body in html</p>'],
        }),
      ),
      body_markdown: Type.Optional(
        Type.String({
          description:
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
          examples: ['## Updated heading\n\nNew content.\n'],
        }),
      ),
      author_id: Type.Optional(
        Type.Integer({
          description:
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
          examples: [1295],
        }),
      ),
      state: Type.Optional(
        Type.Union([Type.Literal('published'), Type.Literal('draft')], {
          description:
            "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
          examples: ['draft'],
        }),
      ),
      parent_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
            examples: ['18'],
          }),
          Type.Null(),
        ]),
      ),
      parent_ids: Type.Optional(
        Type.Array(Type.Integer(), {
          description:
            'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
          examples: [[18, 19]],
        }),
      ),
      translated_content: Type.Optional(ArticleTranslatedContentSchema),
      folder_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The ID of the folder to place this article in, or null to remove it from its folder.',
            examples: [6],
          }),
          Type.Null(),
        ]),
      ),
      audience_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description:
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            examples: [[1, 2]],
          }),
          Type.Null(),
        ]),
      ),
      ai_chatbot_availability: Type.Optional(
        Type.Boolean({
          description:
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
          examples: [true],
        }),
      ),
      ai_copilot_availability: Type.Optional(
        Type.Boolean({
          description:
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
          examples: [true],
        }),
      ),
      ai_sales_agent_availability: Type.Optional(
        Type.Boolean({
          description:
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
          examples: [true],
        }),
      ),
      scheduled_publish_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T09:00:00Z'],
          }),
          Type.Null(),
        ]),
      ),
      scheduled_unpublish_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            examples: ['2026-12-31T17:00:00Z'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'update_article_request', description: 'You can Update an Article' },
  ),
  Type.Null(),
])

export type UpdateArticleRequest = Static<typeof UpdateArticleRequestSchema>

export const UpdateInternalArticleRequestSchema = Type.Union([
  Type.Object(
    {
      title: Type.Optional(
        Type.String({
          description: 'The title of the article.',
          examples: ['Thanks for everything'],
        }),
      ),
      body: Type.Optional(
        Type.String({
          description:
            'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
        }),
      ),
      body_markdown: Type.Optional(
        Type.String({
          description:
            'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
          examples: ['## Updated\n\nNew content.\n'],
        }),
      ),
      json_blocks: Type.Optional(
        Type.Array(Type.Object({}), {
          description:
            'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
        }),
      ),
      locale: Type.Optional(
        Type.String({
          description: 'The locale of the article. If omitted, the existing locale is kept.',
          examples: ['en'],
        }),
      ),
      author_id: Type.Optional(
        Type.Integer({ description: 'The id of the author of the article.', examples: [1295] }),
      ),
      owner_id: Type.Optional(
        Type.Integer({ description: 'The id of the author of the article.', examples: [1295] }),
      ),
      folder_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
            examples: [6],
          }),
          Type.Null(),
        ]),
      ),
      audience_ids: Type.Optional(
        Type.Union([
          Type.Array(Type.Integer(), {
            description:
              'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
            examples: [[1, 2]],
          }),
          Type.Null(),
        ]),
      ),
      ai_chatbot_availability: Type.Optional(
        Type.Boolean({
          description: 'Whether the internal article should be available for AI Chatbot (Fin).',
          examples: [true],
        }),
      ),
      ai_copilot_availability: Type.Optional(
        Type.Boolean({
          description: 'Whether the internal article should be available for AI Copilot.',
          examples: [true],
        }),
      ),
      ai_sales_agent_availability: Type.Optional(
        Type.Boolean({
          description: 'Whether the internal article should be available for AI Sales Agent.',
          examples: [true],
        }),
      ),
    },
    { ref: 'update_internal_article_request', description: 'You can Update an Internal Article' },
  ),
  Type.Null(),
])

export type UpdateInternalArticleRequest = Static<typeof UpdateInternalArticleRequestSchema>

export const UpdateCollectionRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
        examples: ['collection 51'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
        examples: ['English description'],
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
        examples: ['book-bookmark'],
      }),
    ),
    translated_content: Type.Optional(Type.Union([GroupTranslatedContentSchema, Type.Null()])),
    parent_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
          examples: ['6871118'],
        }),
        Type.Null(),
      ]),
    ),
    help_center_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
          examples: [123],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'update_collection_request', description: 'You can update a collection' },
)

export type UpdateCollectionRequest = Static<typeof UpdateCollectionRequestSchema>

export const UpdateContactRequestSchema = Type.Object(
  {
    role: Type.Optional(
      Type.String({
        description:
          "The role of the contact, either `user` or `lead`. Any other value is ignored. A user can't be changed to a lead; sending `lead` for a user returns a `400` error.",
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description: 'A unique identifier for the contact which is given to Intercom',
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The contacts email', examples: ['jdoe@example.com'] }),
    ),
    email_verified: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    phone: Type.Optional(
      Type.Union([
        Type.String({ description: 'The contacts phone', examples: ['+353871234567'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The contacts name', examples: ['John Doe'] }),
        Type.Null(),
      ]),
    ),
    avatar: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An image URL containing the avatar of a contact',
          examples: ['https://www.example.com/avatar_image.jpg'],
        }),
        Type.Null(),
      ]),
    ),
    signed_up_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '(Unix timestamp in seconds) The time specified for when a contact signed up.',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    last_seen_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
          examples: [1571672154],
        }),
        Type.Null(),
      ]),
    ),
    owner_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The id of an admin that has been assigned account ownership of the contact',
          examples: ['321'],
        }),
        Type.Null(),
      ]),
    ),
    unsubscribed_from_emails: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the contact is unsubscribed from emails',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    sms_consent: Type.Optional(
      Type.Boolean({
        description: 'Whether the contact has consented to receive SMS messages.',
        examples: [false],
      }),
    ),
    unsubscribed_from_sms: Type.Optional(
      Type.Boolean({
        description: 'Whether the contact is unsubscribed from SMS messages.',
        examples: [false],
      }),
    ),
    language_override: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
          examples: ['en'],
        }),
        Type.Null(),
      ]),
    ),
    custom_attributes: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The custom attributes which are set for the contact' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'update_contact_request', description: 'You can update a contact' },
)

export type UpdateContactRequest = Static<typeof UpdateContactRequestSchema>

export const UpdateContentImportSourceRequestSchema = Type.Object(
  {
    sync_behavior: Type.Union(
      [Type.Literal('api'), Type.Literal('automatic'), Type.Literal('manual')],
      {
        description:
          'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
        examples: ['api'],
      },
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deactivated')], {
        description: 'The status of the content import source.',
        examples: ['active'],
        default: 'active',
      }),
    ),
    url: Type.String({
      description:
        'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
      examples: ['https://help.example.com'],
    }),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Union([Type.Integer(), Type.Array(Type.Integer())], {
          description:
            'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
          examples: [[5678]],
        }),
        Type.Null(),
      ]),
    ),
    apply_audience_to_existing_content: Type.Optional(
      Type.Boolean({
        description:
          'When true, the audience will be applied to all existing external pages belonging to this content import source.',
        examples: [false],
        default: false,
      }),
    ),
  },
  {
    ref: 'update_content_import_source_request',
    description: 'You can modify a Content Import Source of your Fin Content Library.',
  },
)

export type UpdateContentImportSourceRequest = Static<typeof UpdateContentImportSourceRequestSchema>

export const UpdateConversationRequestSchema = Type.Object(
  {
    read: Type.Optional(
      Type.Boolean({
        description: 'Mark a conversation as read within Intercom.',
        examples: [true],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title given to the conversation',
        examples: ['Conversation Title'],
      }),
    ),
    custom_attributes: Type.Optional(CustomAttributesRequestSchema),
    company_id: Type.Optional(
      Type.String({
        description:
          'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
        examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
      }),
    ),
  },
  {
    ref: 'update_conversation_request',
    description: 'Payload of the request to update a conversation',
  },
)

export type UpdateConversationRequest = Static<typeof UpdateConversationRequestSchema>

export const UpdateDataAttributeRequestSchema = Type.Union(
  [
    Type.Object({
      options: Type.Array(Type.Object({ value: Type.Optional(Type.String()) }), {
        description:
          'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
        examples: [[{ value: '1-10' }, { value: '11-50' }]],
      }),
    }),
    Type.Any(),
  ],
  { ref: 'update_data_attribute_request', description: '' },
)

export type UpdateDataAttributeRequest = Static<typeof UpdateDataAttributeRequestSchema>

export const UpdateExternalPageRequestSchema = Type.Object(
  {
    title: Type.String({
      description: 'The title of the external page.',
      examples: ['Getting started with...'],
    }),
    html: Type.String({
      description: 'The body of the external page in HTML.',
      examples: ['<p>Hello world!</p>'],
    }),
    url: Type.Optional(
      Type.String({
        description:
          "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
        examples: ['https://help.example.com/en/articles/1234-getting-started'],
      }),
    ),
    ai_agent_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the external page should be used to answer questions by AI Agent.',
        examples: [true],
      }),
    ),
    ai_copilot_availability: Type.Optional(
      Type.Boolean({
        description: 'Whether the external page should be used to answer questions by AI Copilot.',
        examples: [true],
      }),
    ),
    ai_sales_agent_availability: Type.Optional(
      Type.Boolean({
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent.',
        examples: [true],
      }),
    ),
    locale: Type.String({
      description:
        'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
      examples: ['en'],
    }),
    source_id: Type.Integer({
      description:
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
      examples: [1234],
    }),
    external_id: Type.String({
      description:
        'The identifier for the external page which was given by the source. Must be unique for the source.',
      examples: ['5678'],
    }),
    audience_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
          examples: [[1, 2]],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'update_external_page_request',
    description: 'You can update an External Page in your Fin Content Library.',
  },
)

export type UpdateExternalPageRequest = Static<typeof UpdateExternalPageRequestSchema>

export const UpdateTicketRequestSchema = Type.Object(
  {
    ticket_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The attributes set on the ticket.',
          examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
        },
      ),
    ),
    ticket_state_id: Type.Optional(
      Type.String({
        description: 'The ID of the ticket state associated with the ticket type.',
        examples: ['123'],
      }),
    ),
    company_id: Type.Optional(
      Type.String({
        description:
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
        examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
      }),
    ),
    open: Type.Optional(
      Type.Boolean({
        description:
          'Specify if a ticket is open. Set to false to close a ticket. Closing a ticket will also unsnooze it.',
        examples: [true],
      }),
    ),
    is_shared: Type.Optional(
      Type.Boolean({
        description:
          "Set to `true` to share a ticket with the customer. Only a ticket that isn't shared yet can be shared: a Back-office ticket, of a ticket type that isn't internal, that is linked to a conversation with no other shared linked ticket. Sending `false`, or `true` for a ticket that is already shared (Customer tickets are shared by default) or can't be shared (Tracker tickets), returns a `400`.",
        examples: [true],
      }),
    ),
    snoozed_until: Type.Optional(
      Type.Integer({
        description: 'The time you want the ticket to reopen.',
        examples: [1673609604],
      }),
    ),
    admin_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the admin performing ticket update. Needed for workflows execution and attributing actions to specific admins.',
        examples: [123],
      }),
    ),
    assignee_id: Type.Optional(
      Type.String({
        description:
          'The ID of the admin or team to which the ticket is assigned. Set this 0 to unassign it.',
        examples: ['123'],
      }),
    ),
  },
  { ref: 'update_ticket_request', description: 'You can update a Ticket' },
)

export type UpdateTicketRequest = Static<typeof UpdateTicketRequestSchema>

export const UpdateTicketTypeAttributeRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the ticket type attribute',
        examples: ['Bug Priority'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the attribute presented to the teammate or contact',
        examples: ['Priority level of the bug'],
      }),
    ),
    required_to_create: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        examples: [false],
        default: false,
      }),
    ),
    required_to_create_for_contacts: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        examples: [false],
        default: false,
      }),
    ),
    visible_on_create: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        examples: [true],
        default: true,
      }),
    ),
    visible_to_contacts: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        examples: [true],
        default: true,
      }),
    ),
    multiline: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        examples: [false],
      }),
    ),
    list_items: Type.Optional(
      Type.String({
        description:
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        examples: ['Low Priority,Medium Priority,High Priority'],
      }),
    ),
    allow_multiple_values: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        examples: [false],
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description:
          'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'update_ticket_type_attribute_request',
    description: 'You can update a Ticket Type Attribute',
  },
)

export type UpdateTicketTypeAttributeRequest = Static<typeof UpdateTicketTypeAttributeRequestSchema>

export const UpdateTicketTypeRequestSchema = Type.Union([
  Type.Object(
    {
      name: Type.Optional(
        Type.String({ description: 'The name of the ticket type.', examples: ['Bug'] }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the ticket type.',
          examples: ['A bug has been occured'],
        }),
      ),
      category: Type.Optional(
        Type.Union(
          [Type.Literal('Customer'), Type.Literal('Back-office'), Type.Literal('Tracker')],
          { description: 'Category of the Ticket Type.', examples: ['Customer'] },
        ),
      ),
      icon: Type.Optional(
        Type.String({
          description: 'The icon of the ticket type.',
          examples: ['🐞'],
          default: '🎟️',
        }),
      ),
      archived: Type.Optional(
        Type.Boolean({ description: 'The archived status of the ticket type.', examples: [false] }),
      ),
      is_internal: Type.Optional(
        Type.Boolean({
          description:
            'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
          examples: [false],
          default: false,
        }),
      ),
    },
    {
      ref: 'update_ticket_type_request',
      description:
        'The request payload for updating a ticket type.\nYou can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
    },
  ),
  Type.Null(),
])

export type UpdateTicketTypeRequest = Static<typeof UpdateTicketTypeRequestSchema>

export const UpdateVisitorRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'update_visitor_request',
  description: 'Update an existing visitor.',
})

export type UpdateVisitorRequest = Static<typeof UpdateVisitorRequestSchema>

export const VisitorSchema = Type.Union([
  Type.Object(
    {
      type: Type.Optional(
        Type.String({
          description: "Value is 'visitor'",
          examples: ['visitor'],
          default: 'visitor',
        }),
      ),
      id: Type.Optional(
        Type.String({
          description: 'The Intercom defined id representing the Visitor.',
          examples: ['530370b477ad7120001d'],
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description: 'Automatically generated identifier for the Visitor.',
          examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
        }),
      ),
      anonymous: Type.Optional(
        Type.Boolean({
          description: 'Identifies if this visitor is anonymous.',
          examples: [false],
        }),
      ),
      email: Type.Optional(
        Type.String({
          format: 'email',
          description: 'The email of the visitor.',
          examples: ['jane.doe@example.com'],
        }),
      ),
      phone: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The phone number of the visitor.',
            examples: ['555-555-5555'],
          }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({ description: 'The name of the visitor.', examples: ['Jane Doe'] }),
          Type.Null(),
        ]),
      ),
      pseudonym: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The pseudonym of the visitor.',
            examples: ['Red Duck from Dublin'],
          }),
          Type.Null(),
        ]),
      ),
      avatar: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.String({ description: '', examples: ['avatar'], default: 'avatar' }),
          ),
          image_url: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                description: 'This object represents the avatar associated with the visitor.',
                examples: ['https://example.com/avatar.png'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
      app_id: Type.Optional(
        Type.String({
          description: 'The id of the app the visitor is associated with.',
          examples: ['hfi1bx4l'],
        }),
      ),
      companies: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('company.list', {
              description: 'The type of the object',
              examples: ['company.list'],
            }),
          ),
          companies: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Optional(
                  Type.Literal('company', {
                    description: 'The type of the object',
                    examples: ['company'],
                  }),
                ),
                company_id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The company id you have defined for the company.',
                      examples: ['625'],
                    }),
                    Type.Null(),
                  ]),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The Intercom defined id representing the company.',
                    examples: ['531ee472cce572a6ec000006'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'The name of the company.', examples: ['Blue Sun'] }),
                ),
              }),
              {
                description:
                  'Companies are returned in a reduced form here, with only these four keys.',
              },
            ),
          ),
        }),
      ),
      location_data: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.String({ description: '', examples: ['location_data'], default: 'location_data' }),
          ),
          city_name: Type.Optional(
            Type.String({ description: 'The city name of the visitor.', examples: ['Dublin'] }),
          ),
          continent_code: Type.Optional(
            Type.String({ description: 'The continent code of the visitor.', examples: ['EU'] }),
          ),
          country_code: Type.Optional(
            Type.String({ description: 'The country code of the visitor.', examples: ['IRL'] }),
          ),
          country_name: Type.Optional(
            Type.String({ description: 'The country name of the visitor.', examples: ['Ireland'] }),
          ),
          postal_code: Type.Optional(
            Type.String({ description: 'The postal code of the visitor.', examples: ['D02 N960'] }),
          ),
          region_name: Type.Optional(
            Type.String({ description: 'The region name of the visitor.', examples: ['Leinster'] }),
          ),
          timezone: Type.Optional(
            Type.String({
              description: 'The timezone of the visitor.',
              examples: ['Europe/Dublin'],
            }),
          ),
        }),
      ),
      last_request_at: Type.Optional(
        Type.Integer({
          description: 'The time the Lead last recorded making a request.',
          examples: [1663597260],
        }),
      ),
      created_at: Type.Optional(
        Type.Integer({
          description: 'The time the Visitor was added to Intercom.',
          examples: [1663597223],
        }),
      ),
      remote_created_at: Type.Optional(
        Type.Integer({
          description: 'The time the Visitor was added to Intercom.',
          examples: [1663597223],
        }),
      ),
      signed_up_at: Type.Optional(
        Type.Integer({
          description: 'The time the Visitor signed up for your product.',
          examples: [1663597223],
        }),
      ),
      updated_at: Type.Optional(
        Type.Integer({
          description: 'The last time the Visitor was updated.',
          examples: [1663597260],
        }),
      ),
      session_count: Type.Optional(
        Type.Integer({ description: 'The number of sessions the Visitor has had.', examples: [1] }),
      ),
      social_profiles: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('social_profile.list', {
              description: 'The type of the object',
              examples: ['social_profile.list'],
            }),
          ),
          social_profiles: Type.Optional(Type.Array(Type.String())),
        }),
      ),
      owner_id: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The id of the admin that owns the Visitor.',
            examples: ['5169261'],
          }),
          Type.Null(),
        ]),
      ),
      unsubscribed_from_emails: Type.Optional(
        Type.Boolean({
          description: 'Whether the Visitor is unsubscribed from emails.',
          examples: [false],
        }),
      ),
      marked_email_as_spam: Type.Optional(
        Type.Boolean({
          description: 'Identifies if this visitor has marked an email as spam.',
          examples: [false],
        }),
      ),
      has_hard_bounced: Type.Optional(
        Type.Boolean({
          description: 'Identifies if this visitor has had a hard bounce.',
          examples: [false],
        }),
      ),
      tags: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('tag.list', {
              description: 'The type of the object',
              examples: ['tag.list'],
            }),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Optional(
                  Type.Literal('tag', { description: 'The type of the object', examples: ['tag'] }),
                ),
                id: Type.Optional(
                  Type.String({ description: 'The id of the tag.', examples: ['8482'] }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'The name of the tag.', examples: ['tag_name'] }),
                ),
              }),
            ),
          ),
        }),
      ),
      segments: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('segment.list', {
              description: 'The type of the object',
              examples: ['segment.list'],
            }),
          ),
          segments: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Optional(
                  Type.Literal('segment', {
                    description: 'The type of the object',
                    examples: ['segment'],
                  }),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The Intercom defined id representing the segment.',
                    examples: ['56203d455f71e8285f000020'],
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      custom_attributes: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Union([
            Type.Union([Type.String(), Type.Null()]),
            Type.Integer(),
            Type.Number(),
            Type.Boolean(),
          ]),
          { description: 'The custom attributes you have set on the Visitor.' },
        ),
      ),
      referrer: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The referer of the visitor.',
            examples: ['https://www.google.com/'],
          }),
          Type.Null(),
        ]),
      ),
      utm_campaign: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The utm_campaign of the visitor.',
            examples: ['intercom-link'],
          }),
          Type.Null(),
        ]),
      ),
      utm_content: Type.Optional(
        Type.Union([
          Type.String({ description: 'The utm_content of the visitor.', examples: ['banner'] }),
          Type.Null(),
        ]),
      ),
      utm_medium: Type.Optional(
        Type.Union([
          Type.String({ description: 'The utm_medium of the visitor.', examples: ['email'] }),
          Type.Null(),
        ]),
      ),
      utm_source: Type.Optional(
        Type.Union([
          Type.String({ description: 'The utm_source of the visitor.', examples: ['Intercom'] }),
          Type.Null(),
        ]),
      ),
      utm_term: Type.Optional(
        Type.Union([
          Type.String({ description: 'The utm_term of the visitor.', examples: ['messenger'] }),
          Type.Null(),
        ]),
      ),
      do_not_track: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Identifies if this visitor has do not track enabled.',
            examples: [false],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'visitor',
      description:
        'Visitors are useful for representing anonymous people that have not yet been identified. They usually represent website visitors. Visitors are not visible in Intercom platform. The Visitors resource provides methods to fetch, update, convert and delete.',
    },
  ),
  Type.Null(),
])

export type Visitor = Static<typeof VisitorSchema>

export const VisitorDeletedObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the visitor which is given by Intercom.',
        examples: ['530370b477ad7120001d'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('visitor', {
        description: 'The type of object which was deleted',
        examples: ['visitor'],
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'Automatically generated identifier for the Visitor.',
        examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'],
      }),
    ),
  },
  { ref: 'visitor_deleted_object', description: 'Response returned when an object is deleted' },
)

export type VisitorDeletedObject = Static<typeof VisitorDeletedObjectSchema>

export const WorkflowExportSchema = Type.Object(
  {
    export_version: Type.Optional(
      Type.String({ description: 'The version of the export format.', examples: ['1.0'] }),
    ),
    exported_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the export was generated.',
        examples: ['2026-01-26T12:00:00Z'],
      }),
    ),
    app_id: Type.Optional(
      Type.Integer({ description: 'The workspace identifier.', examples: [12345] }),
    ),
    workflow: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description:
                "The unique identifier for the workflow. This is not the ruleset ID that the export endpoint's `id` path parameter expects.",
              examples: ['67890'],
            }),
          ),
          title: Type.Optional(
            Type.String({ description: 'The title of the workflow.', examples: ['My Workflow'] }),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The description of the workflow.',
                examples: ['A workflow that handles customer inquiries'],
              }),
              Type.Null(),
            ]),
          ),
          trigger_type: Type.Optional(
            Type.String({
              description: 'The type of trigger that starts this workflow.',
              examples: ['inbound_conversation'],
            }),
          ),
          state: Type.Optional(
            Type.Union([Type.Literal('live'), Type.Literal('draft'), Type.Literal('paused')], {
              description: 'The current state of the workflow.',
              examples: ['live'],
            }),
          ),
          target_channels: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The channels this workflow targets.',
              examples: [['chat']],
            }),
          ),
          preferred_devices: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The preferred devices for this workflow.',
              examples: [['desktop', 'mobile']],
            }),
          ),
          created_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'When the workflow was created.',
              examples: ['2025-06-15T10:30:00Z'],
            }),
          ),
          updated_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'When the workflow was last updated.',
              examples: ['2026-01-20T14:45:00Z'],
            }),
          ),
          targeting: Type.Optional(
            Type.Union([
              Type.Object({}, { description: 'The targeting rules for this workflow.' }),
              Type.Null(),
            ]),
          ),
          snapshot: Type.Optional(
            Type.Union([
              Type.Object(
                {},
                { description: 'The current snapshot of workflow steps and configuration.' },
              ),
              Type.Null(),
            ]),
          ),
          attributes: Type.Optional(
            Type.Array(Type.Object({}), {
              description: 'Custom attributes defined for this workflow.',
            }),
          ),
          embedded_rules: Type.Optional(
            Type.Array(Type.Object({}), {
              description: 'Rules embedded within the workflow steps.',
            }),
          ),
        },
        { description: 'The workflow configuration.' },
      ),
    ),
  },
  {
    ref: 'workflow_export',
    description: 'A workflow export containing the complete workflow configuration.',
  },
)

export type WorkflowExport = Static<typeof WorkflowExportSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      examples: {
        Unauthorized: {
          value: {
            type: 'error.list',
            request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
            errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
          },
        },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
}
export const TypeNotFoundResponse = {
  description: 'Not Found',
  content: {
    'application/json': {
      examples: {
        TypeNotFound: {
          value: {
            type: 'error.list',
            request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
            errors: [{ code: 'not_found', message: 'Custom object type `undefined` not found' }],
          },
        },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
}
export const ObjectNotFoundResponse = {
  description: 'Not Found',
  content: {
    'application/json': {
      examples: {
        ObjectNotFound: {
          value: {
            type: 'error.list',
            request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
            errors: [{ code: 'not_found', message: 'Object not found' }],
          },
        },
        CustomObjectNotFound: {
          value: {
            type: 'error.list',
            request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
            errors: [{ code: 'not_found', message: 'Custom object instance not found' }],
          },
        },
        IntegrationNotFound: {
          value: {
            type: 'error.list',
            request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
            errors: [{ code: 'not_found', message: 'Integration not found' }],
          },
        },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
}
export const BadRequestResponse = {
  description: 'Bad Request',
  content: {
    'application/json': {
      examples: {
        BadRequest: {
          value: {
            type: 'error.list',
            request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
            errors: [{ code: 'parameter_invalid', message: 'Parameter invalid' }],
          },
        },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
}
