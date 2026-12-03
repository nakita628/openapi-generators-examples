import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OfficeHoursTimeIntervalSchema = v.pipe(
  v.partial(
    v.object({
      start_minute: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minute the interval starts. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
        ),
        v.metadata({ examples: [540] }),
      ),
      end_minute: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minute the interval ends. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
        ),
        v.metadata({ examples: [1020] }),
      ),
      day_of_week: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Derived day of the week the interval falls on (0 = Monday … 6 = Sunday). For exceptions, this is derived from `exception_date`. It is returned in responses only; a request that includes it is rejected with a 400 error.',
        ),
        v.metadata({ examples: [0], readOnly: true }),
      ),
    }),
  ),
  v.description(
    "A single open interval. For schedules, `start_minute` and `end_minute` are minute offsets from the start of the week (Monday 00:00 = 0), in the range 0 to 10080. For exceptions, they are minute offsets from midnight on `exception_date`, in the range 0 to 1440.\n\nIn requests, `start_minute` and `end_minute` must be multiples of 15. The one exception is a schedule's whole-week interval, `0` to `10079`, which makes the schedule open 24/7. A request interval can contain only `start_minute` and `end_minute`; any other field, including the read-only `day_of_week`, is rejected with a 400 error.\n",
  ),
)

export type OfficeHoursTimeInterval = v.InferOutput<typeof OfficeHoursTimeIntervalSchema>

export const OfficeHoursScheduleSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of the object - always `office_hours_schedule`.'),
        v.metadata({ examples: ['office_hours_schedule'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the office hours schedule.'),
        v.metadata({ examples: ['123'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the office hours schedule.'),
        v.metadata({ examples: ['Standard Support Hours'] }),
      ),
      time_zone_name: v.pipe(
        v.string(),
        v.description("The IANA time zone the schedule's hours are evaluated in."),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      time_intervals: v.pipe(
        v.array(OfficeHoursTimeIntervalSchema),
        v.description('The open intervals that make up the weekly schedule.'),
      ),
      twenty_four_seven: v.pipe(
        v.boolean(),
        v.description('Whether the schedule is open 24/7.'),
        v.metadata({ examples: [false] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the schedule was created as a Unix timestamp.'),
        v.metadata({ examples: [1717200000] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the schedule was last updated as a Unix timestamp.'),
        v.metadata({ examples: [1717200000] }),
      ),
    }),
  ),
  v.description(
    'An office hours schedule defines the recurring weekly hours during which the workspace is open.',
  ),
)

export type OfficeHoursSchedule = v.InferOutput<typeof OfficeHoursScheduleSchema>

export const OfficeHoursScheduleListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of the object - always `office_hours_schedule.list`.'),
        v.metadata({ examples: ['office_hours_schedule.list'] }),
      ),
      data: v.pipe(
        v.array(OfficeHoursScheduleSchema),
        v.description('An array of office hours schedules.'),
      ),
    }),
  ),
  v.description('A list of office hours schedules.'),
)

export type OfficeHoursScheduleList = v.InferOutput<typeof OfficeHoursScheduleListSchema>

export const CreateOfficeHoursScheduleRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
      ),
      v.metadata({ examples: ['Standard Support Hours'] }),
    ),
    time_zone_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The IANA time zone the schedule's hours are evaluated in. Optional; defaults to the workspace's time zone.",
        ),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    ),
    time_intervals: v.pipe(
      v.array(OfficeHoursTimeIntervalSchema),
      v.description(
        "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
      ),
    ),
  }),
  v.description(
    'The request payload for creating an office hours schedule. Any other field, apart from `id`, is rejected with a 400 error.',
  ),
)

export type CreateOfficeHoursScheduleRequest = v.InferOutput<
  typeof CreateOfficeHoursScheduleRequestSchema
>

export const UpdateOfficeHoursScheduleRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
        ),
        v.metadata({ examples: ['Extended Support Hours'] }),
      ),
      time_zone_name: v.pipe(
        v.string(),
        v.description("The IANA time zone the schedule's hours are evaluated in."),
        v.metadata({ examples: ['America/New_York'] }),
      ),
      time_intervals: v.pipe(
        v.array(OfficeHoursTimeIntervalSchema),
        v.description(
          "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
        ),
      ),
    }),
  ),
  v.description(
    'The request payload for updating an office hours schedule. Only the provided fields are updated. Any other field, apart from `id`, is rejected with a 400 error.',
  ),
)

export type UpdateOfficeHoursScheduleRequest = v.InferOutput<
  typeof UpdateOfficeHoursScheduleRequestSchema
>

export const OfficeHoursExceptionSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of the object - always `office_hours_exception`.'),
        v.metadata({ examples: ['office_hours_exception'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the office hours exception.'),
        v.metadata({ examples: ['456'] }),
      ),
      office_hours_schedule_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the schedule this exception belongs to.'),
        v.metadata({ examples: ['123'] }),
      ),
      exception_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date the exception applies to, in `YYYY-MM-DD` format.'),
        v.metadata({ examples: ['2026-12-25'] }),
      ),
      exception_type: v.pipe(
        v.picklist(['closed', 'custom_hours']),
        v.description(
          '`closed` means the workspace is closed all day; `custom_hours` replaces the regular hours with `time_intervals`.',
        ),
        v.metadata({ examples: ['closed'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('An optional name for the exception.'),
        v.metadata({ examples: ['Christmas Day'] }),
      ),
      time_intervals: v.pipe(
        v.nullable(v.array(OfficeHoursTimeIntervalSchema)),
        v.description(
          'The open intervals for the exception date. `null` when `exception_type` is `closed`.',
        ),
      ),
      recurring_annually: v.pipe(
        v.boolean(),
        v.description('Whether the exception repeats every year on the same date.'),
        v.metadata({ examples: [true] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the exception was created as a Unix timestamp.'),
        v.metadata({ examples: [1717200000] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the exception was last updated as a Unix timestamp.'),
        v.metadata({ examples: [1717200000] }),
      ),
    }),
  ),
  v.description(
    "An exception overrides a schedule's regular hours on a specific date, such as a public holiday.",
  ),
)

export type OfficeHoursException = v.InferOutput<typeof OfficeHoursExceptionSchema>

export const OfficeHoursExceptionListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of the object - always `office_hours_exception.list`.'),
        v.metadata({ examples: ['office_hours_exception.list'] }),
      ),
      data: v.pipe(
        v.array(OfficeHoursExceptionSchema),
        v.description('An array of office hours exceptions.'),
      ),
    }),
  ),
  v.description('A list of office hours exceptions.'),
)

export type OfficeHoursExceptionList = v.InferOutput<typeof OfficeHoursExceptionListSchema>

export const CreateOfficeHoursExceptionRequestSchema = v.pipe(
  v.object({
    exception_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
      ),
      v.metadata({ examples: ['2026-12-25'] }),
    ),
    exception_type: v.pipe(
      v.picklist(['closed', 'custom_hours']),
      v.description('The type of exception.'),
      v.metadata({ examples: ['closed'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional name for the exception.'),
        v.metadata({ examples: ['Christmas Day'] }),
      ),
    ),
    time_intervals: v.optional(
      v.pipe(
        v.nullable(v.array(OfficeHoursTimeIntervalSchema)),
        v.description(
          "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        ),
      ),
    ),
    recurring_annually: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the exception repeats every year on the same date.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description(
    'The request payload for creating an office hours exception. Omit `time_intervals` when `exception_type` is `closed`. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  ),
)

export type CreateOfficeHoursExceptionRequest = v.InferOutput<
  typeof CreateOfficeHoursExceptionRequestSchema
>

export const UpdateOfficeHoursExceptionRequestSchema = v.pipe(
  v.partial(
    v.object({
      exception_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
        ),
        v.metadata({ examples: ['2026-12-25'] }),
      ),
      exception_type: v.pipe(
        v.picklist(['closed', 'custom_hours']),
        v.description('The type of exception.'),
        v.metadata({ examples: ['custom_hours'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('An optional name for the exception.'),
        v.metadata({ examples: ['Christmas Day (reduced hours)'] }),
      ),
      time_intervals: v.pipe(
        v.nullable(v.array(OfficeHoursTimeIntervalSchema)),
        v.description(
          "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        ),
      ),
      recurring_annually: v.pipe(
        v.boolean(),
        v.description('Whether the exception repeats every year on the same date.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'The request payload for updating an office hours exception. Only the provided fields are updated. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  ),
)

export type UpdateOfficeHoursExceptionRequest = v.InferOutput<
  typeof UpdateOfficeHoursExceptionRequestSchema
>

export const DatetimeSchema = v.union([
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('A date and time following the ISO8601 notation.'),
  ),
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('A date and time as UNIX timestamp notation.'),
  ),
])

export type Datetime = v.InferOutput<typeof DatetimeSchema>

export const ActivityLogMetadataSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        sign_in_method: v.pipe(
          v.nullable(v.string()),
          v.description('The way the admin signed in.'),
          v.metadata({ examples: ['email_password'] }),
        ),
        external_id: v.pipe(
          v.nullable(v.string()),
          v.description('The unique identifier for the contact which is provided by the Client.'),
          v.metadata({ examples: ['f3b87a2e09d514c6c2e79b9a'] }),
        ),
        away_mode: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'The away mode status which is set to true when away and false when returned.',
          ),
          v.metadata({ examples: [true] }),
        ),
        away_status_reason: v.pipe(
          v.nullable(v.string()),
          v.description('The reason the Admin is away.'),
          v.metadata({ examples: ['😌 On a break'] }),
        ),
        reassign_conversations: v.pipe(
          v.nullable(v.boolean()),
          v.description('Indicates if conversations should be reassigned while an Admin is away.'),
          v.metadata({ examples: [false] }),
        ),
        source: v.pipe(
          v.nullable(v.string()),
          v.description('The action that initiated the status change.'),
          v.metadata({ examples: ['admin update from web - Admin id: 93'] }),
        ),
        auto_changed: v.pipe(
          v.nullable(v.string()),
          v.description('Indicates if the status was changed automatically or manually.'),
          v.metadata({ examples: [false] }),
        ),
        update_by: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The ID of the Admin who initiated the activity.'),
          v.metadata({ examples: [93] }),
        ),
        update_by_name: v.pipe(
          v.nullable(v.string()),
          v.description('The name of the Admin who initiated the activity.'),
          v.metadata({ examples: ['Joe Example'] }),
        ),
        previous_state: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The state before the change. `idle` or `occupied` for an occupancy change, and null when the Admin had not been classified yet; `enabled` or `disabled` for an IP allowlist change.',
          ),
          v.metadata({ examples: ['idle'] }),
        ),
        new_state: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The state after the change. `idle` or `occupied` for an occupancy change; `enabled` or `disabled` for an IP allowlist change.',
          ),
          v.metadata({ examples: ['occupied'] }),
        ),
        threshold_minutes: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The inactivity window, in minutes, used to classify the Admin.'),
          v.metadata({ examples: [15] }),
        ),
        last_activity_at: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description("The time of the Admin's last recorded activity."),
          v.metadata({ examples: [1671028894] }),
        ),
        auto: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Indicates the state was derived automatically rather than set by an Admin.',
          ),
          v.metadata({ examples: [true] }),
        ),
        setting_type: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The group of workspace settings the change belongs to, for example `teammate_occupancy` or `automatic_away_mode`.',
          ),
          v.metadata({ examples: ['teammate_occupancy'] }),
        ),
        changes: v.pipe(
          v.nullable(
            v.record(
              v.string(),
              v.partial(
                v.object({
                  before: v.pipe(v.any(), v.description('The value before the change.')),
                  after: v.pipe(v.any(), v.description('The value after the change.')),
                }),
              ),
            ),
          ),
          v.description(
            'The settings altered by the change, keyed by setting name. Only settings whose value actually moved are included, so an unchanged setting is absent rather than present with equal values.',
          ),
          v.metadata({ examples: [{ occupancy_window_minutes: { before: 15, after: 30 } }] }),
        ),
        conversation_assignment_limit: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The conversation assignment limit value for an admin.'),
          v.metadata({ examples: [15] }),
        ),
        ticket_assignment_limit: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The ticket assignment limit value for an admin.'),
          v.metadata({ examples: [20] }),
        ),
        team: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The ID of the team.'),
                  v.metadata({ examples: [123] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the team.'),
                  v.metadata({ examples: ['Support Team'] }),
                ),
              }),
            ),
          ),
          v.description('Details about the team whose assignment limit was changed.'),
        ),
        team_assignment_limit: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The team assignment limit value (null if limit was removed).'),
          v.metadata({ examples: [50] }),
        ),
        enabled: v.pipe(
          v.nullable(v.boolean()),
          v.description('Indicates if the setting is enabled or disabled.'),
          v.metadata({ examples: [true] }),
        ),
        mode: v.pipe(
          v.nullable(v.string()),
          v.description('The mode of the setting (e.g., when_away_only, when_away_and_reassign).'),
          v.metadata({ examples: ['when_away_only'] }),
        ),
        consent_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The ID of the impersonation consent.'),
          v.metadata({ examples: [149673] }),
        ),
        expired_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The timestamp when the impersonation consent expires.'),
          v.metadata({ examples: ['2025-12-04T09:31:57.000Z'] }),
        ),
        before: v.pipe(
          v.nullable(v.object({})),
          v.description(
            'The state of settings or values before the change. Structure varies by activity type.',
          ),
        ),
        after: v.pipe(
          v.nullable(v.object({})),
          v.description(
            'The state of settings or values after the change. Structure varies by activity type.',
          ),
        ),
      }),
    ),
  ),
  v.description('Additional data provided about Admin activity.'),
)

export type ActivityLogMetadata = v.InferOutput<typeof ActivityLogMetadataSchema>

export const ActivityLogSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            "String representing the object's type. Always has the value `admin_activity_log_event`.",
          ),
          v.metadata({ examples: ['admin_activity_log_event'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The id representing the activity.'),
          v.metadata({ examples: ['6'] }),
        ),
        performed_by: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    "String representing the object's type. Always has the value `admin`.",
                  ),
                  v.metadata({ examples: ['admin'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The id representing the admin.'),
                  v.metadata({ examples: ['1295'] }),
                ),
                email: v.pipe(
                  v.string(),
                  v.description('The email of the admin.'),
                  v.metadata({ examples: ['john@example.com'] }),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description('The IP address of the admin.'),
                  v.metadata({ examples: ['198.51.100.255'] }),
                ),
              }),
            ),
          ),
          v.description(
            "Details about the Admin involved in the activity. `null` when the admin who performed the activity isn't available.",
          ),
        ),
        metadata: ActivityLogMetadataSchema,
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the activity was created.'),
          v.metadata({ examples: [1671028894] }),
        ),
        activity_type: v.pipe(
          v.picklist([
            'admin_avatar_change',
            'admin_away_mode_change',
            'admin_occupancy_state_change',
            'admin_channel_change',
            'admin_deletion',
            'admin_deprovisioned',
            'intercom_teammate_removal',
            'admin_impersonation_consent_approved',
            'admin_impersonation_consent_revoked',
            'admin_impersonation_end',
            'admin_impersonation_start',
            'admin_invite_change',
            'admin_bulk_invite_creation',
            'admin_bulk_notification_settings_change',
            'admin_invite_creation',
            'admin_invite_deletion',
            'admin_unauthorized_sign_in_method',
            'admin_login_failure',
            'admin_login_success',
            'admin_logout',
            'admin_login_attempts_reset',
            'admin_mobile_login_failure',
            'admin_mobile_login_success',
            'admin_sign_in_method_expired',
            'admin_password_reset_request',
            'admin_password_reset_success',
            'admin_permission_change',
            'admin_provisioned',
            'admin_name_change',
            'admin_email_change',
            'admin_password_change',
            'admin_locale_change',
            'app_admin_join',
            'app_authentication_method_change',
            'app_data_deletion',
            'app_data_export',
            'request_log_export_requested',
            'workspace_deletion_request',
            'workspace_owner_designation_change',
            'app_google_sso_domain_change',
            'app_identity_verification_change',
            'app_identity_verification_reminder_disabled',
            'identity_verification_unmarked',
            'app_name_change',
            'app_outbound_address_change',
            'app_package_installation',
            'app_package_token_regeneration',
            'app_package_uninstallation',
            'developer_hub_secret_revealed',
            'developer_hub_secret_copied',
            'app_team_creation',
            'app_team_deletion',
            'app_team_membership_modification',
            'app_timezone_change',
            'app_webhook_creation',
            'app_webhook_deletion',
            'articles_in_messenger_enabled_change',
            'automatic_domain_authentication_started',
            'automatic_domain_authentication_complete',
            'messenger_api_secret_creation',
            'messenger_api_secret_deletion',
            'messenger_search_required_change',
            'messenger_spaces_change',
            'bulk_data_export_creation',
            'bulk_data_export_delete',
            'bulk_data_export_run',
            'bulk_data_export_settings_change',
            'bulk_delete',
            'bulk_export',
            'call_settings_change',
            'campaign_deletion',
            'campaign_state_change',
            'content_sync_pair_creation',
            'content_sync_pair_deletion',
            'content_sync_pair_run',
            'content_sync_pair_update',
            'conversation_attribute_archive',
            'conversation_deletion',
            'conversation_deletion_schedule_creation',
            'conversation_deletion_schedule_state_change',
            'conversation_deletion_schedule_update',
            'conversation_hard_deletion_enqueued',
            'conversation_part_deletion',
            'conversation_part_edited',
            'conversation_part_redaction',
            'conversation_pdf_export',
            'conversation_redaction_enqueued',
            'conversation_sla_change',
            'conversation_topic_change',
            'conversation_topic_creation',
            'conversation_topic_deletion',
            'csv_import_completion',
            'csv_import_creation',
            'taxonomy_upload_creation',
            'automation_roadmap_form_submission_creation',
            'data_connector_log_retention_setting_creation',
            'data_connector_log_retention_setting_update',
            'email_settings_change',
            'strip_inbound_email_links_change',
            'help_center_settings_change',
            'inbound_conversations_change',
            'inbox_access_change',
            'inbox_bulk_action',
            'internal_agent_proposal_applied',
            'message_deletion',
            'ruleset_activation',
            'ruleset_deletion',
            'ruleset_creation',
            'workflow_creation',
            'workflow_deletion',
            'workflow_update',
            'workflow_status_change',
            'workflow_participant_action_configured',
            'oauth_token_revocation',
            'article_creation',
            'article_deletion',
            'article_content_creation',
            'article_content_update',
            'article_content_deletion',
            'article_content_published',
            'article_content_unpublished',
            'article_content_audience_updated',
            'message_state_change',
            'messenger_look_and_feel_change',
            'office_hours_change',
            'office_hours_exception_change',
            'role_change',
            'role_creation',
            'role_deletion',
            'seat_change',
            'seat_revoke',
            'pre_migration_seat_expiration_date_change',
            'post_migration_seat_deletion',
            'post_migration_seat_update',
            'post_migration_seat_creation',
            'security_settings_change',
            'temporary_expectation_auto_expired',
            'temporary_expectation_change',
            'temporary_expectation_messages_change',
            'welcome_message_change',
            'start_conversation_button_text_change',
            'upfront_email_collection_change',
            'admin_assignment_limit_change',
            'admin_channel_limit_change',
            'admin_conversation_assignment_limit_change',
            'admin_ticket_assignment_limit_change',
            'admin_unassign_unsnoozed_at_capacity_change',
            'team_assignment_limit_change',
            'teammate_skills_synced',
            'skill_category_created',
            'skill_category_updated',
            'snooze_presets_change',
            'team_skill_categories_updated',
            'admin_two_factor_auth_change',
            'admin_two_factor_login_failure',
            'email_signature_change',
            'recovery_code_sent',
            'billing_addressees_change',
            'billing_addressees_bounced_and_removed',
            'billing_details_change',
            'broadcast_deletion',
            'fin_opt_in',
            'fin_free_usage_window_create',
            'fin_free_usage_window_extension',
            'fin_ingestion_consent',
            'ip_allowlist_setting_change',
            'rest_api_ip_allowlist_setting_change',
            'messenger_platform_availability_change',
            'messenger_platform_inactivity_disable_event',
            'custom_report_update',
            'custom_report_delete',
            'custom_report_create',
            'reporting_folder_create',
            'reporting_folder_delete',
            'teammate_office_hours_schedule_assign',
            'teammate_office_hours_schedule_unassign',
            'report_snapshot_create',
            'report_scheduled_share_create',
            'report_scheduled_share_update',
            'report_scheduled_share_delete',
            'reporting_folder_name_change',
            'reporting_folder_position_change',
            'reporting_folder_reports_change',
            'reporting_folder_pin_change',
            'reporting_csv_export',
            'pii_data_revealed',
            'privacy_policy_notice_change',
            'privacy_policy_notice_contents_change',
            'report_access_create',
            'report_access_delete',
            'report_access_update',
            'fin_persisted_data_context_attribute_change',
            'fin_sdr_connector_generated',
            'fin_sdr_connector_activated',
            'fin_sdr_marketo_connected',
            'fin_sdr_marketo_partition_selected',
            'fin_sdr_marketo_disconnected',
            'fin_sdr_playbook_updated',
            'generic_ecommerce_connector_creation',
            'ai_agent_customization_settings_change',
            'ai_agent_identity_settings_change',
            'ai_agent_multilingual_settings_change',
            'ai_agent_safety_guard_settings_change',
            'messenger_language_change',
            'ai_agent_guidance_change',
            'ai_category_change',
            'escalation_rule_change',
            'hitl_rule_change',
            'safety_response_category_config_change',
            'hitl_inbox_action',
            'brand_creation',
            'brand_update',
            'brand_deletion',
            'brand_settings_change',
            'action_created',
            'action_risk_accepted_change',
            'data_connector_security_warning_acknowledged',
            'action_published',
            'action_status_change',
            'action_update',
            'allowed_attachment_filetypes_setting_change',
            'ai_agent_fin_playground_change',
            'ai_agent_preview_token_generated',
            'selection_set_creation',
            'selection_set_archive',
            'series_creation',
            'series_deletion',
            'series_settings_update',
            'series_status_change',
            'series_update',
            'messenger_launch_to_conversation_change',
            'messenger_launcher_display_condition_change',
            'alias_mode_change',
            'alias_name_change',
            'hippa_compliance_settings_change',
            'ai_inbox_translation_setting_change',
            'slack_integration_auto_promoted',
            'slack_oauth_fresh_install',
            'slack_oauth_reinstall',
            'slack_oauth_reauthentication',
            'slack_integration_uninstalled',
            'telegram_identity_reset',
            'telegram_integration_installed',
            'telegram_integration_uninstalled',
            'slack_user_association_setting_change',
            'ms_teams_user_association_setting_change',
            'slack_integration_type_change',
            'slack_multi_conversational_changed',
            'whatsapp_direct_send_changed',
            'slack_user_token_creation',
            'standalone_channel_change',
            'standalone_connection_config_change',
            'standalone_schedule_sync_deletion',
            'skill_category_deleted',
            'skill_based_routing_toggled',
            'consent_banner_settings_change',
            'content_redaction_rule_creation',
            'content_redaction_rule_deletion',
            'content_redaction_rule_update',
            'content_suggestions_change',
            'suggestions_limiters_reset',
            'custom_authentication_token_creation',
            'custom_authentication_token_update',
            'custom_authentication_token_deletion',
            'device_token_deletion',
            'predictive_answers_settings_change',
            'custom_emoji_deletion',
            'customer_facing_name_change',
            'attach_uploads_inline_setting_change',
            'user_camera_attachments_setting_change',
            'user_media_attachments_setting_change',
            'user_file_attachments_setting_change',
            'file_upload_audience_predicates_setting_change',
            'user_gifs_setting_change',
            'user_emojis_setting_change',
            'user_voice_notes_setting_change',
            'user_conversation_attachments_setting_change',
            'teammate_gifs_setting_change',
            'scim_group_creation',
            'scim_group_update',
            'scim_groups_bulk_update',
            'scim_group_deletion',
            'scim_group_membership_change',
            'scim_admin_role_change',
            'scim_admin_bulk_role_assignment',
            'scim_admin_profile_update',
            'scim_admin_password_update',
            'scim_system_enabled',
            'scim_system_disabled',
            'scim_settings_change',
            'macro_content_export_run',
            'personal_macro_admin_read',
            'personal_macro_admin_convert',
            'personal_macro_admin_destroy',
            'macro_creation',
            'macro_deletion',
            'macro_update',
            'macro_usage_export',
            'mcp_server_created',
            'mcp_server_updated',
            'mcp_server_deleted',
            'mcp_server_enabled',
            'mcp_server_disabled',
            'mcp_server_oauth_connected',
            'mcp_server_oauth_disconnected',
            'mcp_server_reconnected',
            'mcp_action_added',
            'mcp_actions_batch_added',
            'mcp_action_updated',
            'mcp_action_removed',
            'fin_agent_api_settings_change',
            'fin_procedures_hitl_settings_change',
            'fin_procedures_hitl_access_token_rotated',
            'fin_procedure_teammate_input_submitted',
            'fin_skill_teammate_input_submitted',
            'fin_agent_api_secret_revealed',
            'fin_agent_api_secret_copied',
            'a2a_agent_registered',
            'a2a_agent_oauth_connected',
            'automatic_away_mode_setting_change',
            'admin_occupancy_setting_change',
            'unassign_unsnoozed_at_capacity_setting_change',
            'unassign_unsnoozed_when_away_setting_change',
            'unassign_triggers_setting_change',
            'malicious_domains_setting_change',
            'trusted_domains_setting_change',
            'messenger_allowed_domains_change',
            'qa_monitor_creation',
            'qa_monitor_update',
            'qa_monitor_archive',
            'qa_monitor_restore',
            'qa_scorecard_creation',
            'qa_scorecard_update',
            'qa_scorecard_archive',
            'qa_review_plan_creation',
            'qa_review_plan_archive',
            'lead_to_user_merge',
            'user_to_user_merge',
            'sales_messenger_configuration_change',
            'shopify_refund_order',
            'shopify_replacement_order',
            'shopify_gift_card_compensation',
            'shopify_add_replacement_item',
            'shopify_disable_discount_code',
            'shopify_disable_gift_card',
            'shopify_create_discount_code',
            'shopify_update_shipping_address',
            'channel_identity_rule_change',
            'topic_curation_set_live',
            'hide_csat_from_agents_setting_change',
            'phone_purchase_diagnostic',
            'phone_number_purchase',
            'sip_domain_provisioned',
            'sip_domain_deleted',
            'sip_integration_stage_confirmed',
            'sip_header_mappings_updated',
            'phone_queue_call_pinned',
            'phone_queue_call_unpinned',
            'phone_queue_call_pin_cleared',
            'outbound_phone_campaign_creation',
            'outbound_phone_campaign_change',
            'outbound_phone_campaign_deletion',
            'outbound_phone_campaign_state_change',
            'outbound_phone_campaign_csv_upload',
            'outbound_phone_campaign_import',
            'outbound_phone_campaign_session_start',
            'channel_wrap_up_settings_change',
            'ticket_state_customer_notifications_change',
            'schedule_template_update',
            'schedule_template_creation',
            'schedule_template_deletion',
            'schedule_template_apply',
            'wfm_google_calendar_connected',
            'wfm_google_calendar_disconnected',
            'wfm_google_calendar_sync_setting_change',
            'github_sync_disconnected',
            'github_sync_cleanup_deleted_folder',
            'github_sync_installed',
            'github_sync_connector_cloned',
            'github_sync_pulled',
            'fallback_admin_alias_change',
            'spam_email_deletion',
            'snowflake_share_activated',
            'snowflake_share_torn_down',
            'calendar_mapping_rule_creation',
            'calendar_mapping_rule_deletion',
            'calendar_mapping_rule_update',
            'activity_type_creation',
            'masked_admin_avatar_change',
          ]),
          v.metadata({ examples: ['app_name_change'] }),
        ),
        activity_description: v.pipe(
          v.nullable(v.string()),
          v.description(
            "A sentence or two describing the activity. `null` when the admin who performed the activity isn't available.",
          ),
          v.metadata({ examples: ['Admin updated the app\'s name to "My App".'] }),
        ),
      }),
    ),
  ),
  v.description('Activities performed by Admins.'),
)

export type ActivityLog = v.InferOutput<typeof ActivityLogSchema>

export const ActivityLogEventTypeListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `activity_log_event_type.list`.",
        ),
        v.metadata({ examples: ['activity_log_event_type.list'] }),
      ),
      event_types: v.pipe(
        v.array(v.string()),
        v.description('An array of activity log event type strings.'),
        v.metadata({ examples: [['admin_login_success', 'admin_logout', 'app_name_change']] }),
      ),
    }),
  ),
  v.description('A list of all activity log event types.'),
)

export type ActivityLogEventTypeList = v.InferOutput<typeof ActivityLogEventTypeListSchema>

export const PagesLinkSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      next: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'A link to the next page of results. Omitted or `null` on the last page, depending on the list. Some lists never include `next` or `prev`, so compare `page` with `total_pages` to tell whether more pages remain.',
        ),
      ),
      prev: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('A link to the previous page of results. Omitted on the first page.'),
      ),
      per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
      total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.description(
    'The majority of list resources in the API are paginated to allow clients to traverse data over multiple requests.\n\nTheir responses are likely to contain a pages object that hosts pagination links which a client can use to paginate through the data without having to construct a query. The link relations for the pages field are as follows.\n',
  ),
)

export type PagesLink = v.InferOutput<typeof PagesLinkSchema>

export const ActivityLogListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `activity_log.list`.",
        ),
        v.metadata({ examples: ['activity_log.list'] }),
      ),
      pages: PagesLinkSchema,
      activity_logs: v.pipe(v.array(ActivityLogSchema), v.description('An array of activity logs')),
    }),
  ),
  v.description('A paginated list of activity logs.'),
)

export type ActivityLogList = v.InferOutput<typeof ActivityLogListSchema>

export const AddressableListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The addressable object type'),
        v.metadata({ examples: ['note'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the addressable object'),
        v.metadata({ examples: ['123'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Url to get more company resources for this contact'),
        v.metadata({ examples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'] }),
      ),
    }),
  ),
  v.description('A list used to access other resources from a parent model.'),
)

export type AddressableList = v.InferOutput<typeof AddressableListSchema>

export const TeamPriorityLevelSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        primary_team_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description('The primary team ids for the team'),
          v.metadata({ examples: [[814865]] }),
        ),
        secondary_team_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description('The secondary team ids for the team'),
          v.metadata({ examples: [[493881]] }),
        ),
      }),
    ),
  ),
  v.description('Admin priority levels for teams'),
)

export type TeamPriorityLevel = v.InferOutput<typeof TeamPriorityLevelSchema>

export const AdminSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description("String representing the object's type. Always has the value `admin`."),
          v.metadata({ examples: ['admin'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The id representing the admin.'),
          v.metadata({ examples: ['1295'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the admin.'),
          v.metadata({ examples: ['Joe Example'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email of the admin.'),
          v.metadata({ examples: ['jdoe@example.com'] }),
        ),
        job_title: v.pipe(
          v.string(),
          v.description('The job title of the admin.'),
          v.metadata({ examples: ['Associate'] }),
        ),
        away_mode_enabled: v.pipe(
          v.boolean(),
          v.description('Identifies if this admin is currently set in away mode.'),
          v.metadata({ examples: [false] }),
        ),
        away_mode_reassign: v.pipe(
          v.boolean(),
          v.description(
            'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
        away_status_reason_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The unique identifier of the away status reason. Not returned by List all admins.',
          ),
          v.metadata({ examples: [12345] }),
        ),
        has_inbox_seat: v.pipe(
          v.boolean(),
          v.description(
            'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
          ),
          v.metadata({ examples: [true] }),
        ),
        team_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'The ids of the teams the admin belongs to. When the workspace has a default team, its id is the last item.',
          ),
          v.metadata({ examples: [[814865]] }),
        ),
        avatar: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description('Value is `avatar`. Returned by List all admins only.'),
                  v.metadata({ examples: ['avatar'] }),
                ),
                image_url: v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('The URL of the avatar image.'),
                  v.metadata({ examples: ['https://picsum.photos/200/300'] }),
                ),
              }),
            ),
          ),
          v.description(
            "The teammate's avatar image. On List all admins it is only included when `display_avatar` is `true`. Elsewhere it is left out when the teammate has neither an uploaded avatar nor a gravatar.",
          ),
        ),
        team_priority_level: TeamPriorityLevelSchema,
        role: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    "String representing the object's type. Always has the value `role`.",
                  ),
                  v.metadata({ examples: ['role'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The id of the role.'),
                  v.metadata({ examples: ['1'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the role.'),
                  v.metadata({ examples: ['Support Agent'] }),
                ),
              }),
            ),
          ),
          v.description(
            'The role assigned to this admin. Only present if the admin has a role assigned.',
          ),
        ),
      }),
    ),
  ),
  v.description('Admins are teammate accounts that have access to a workspace.'),
)

export type Admin = v.InferOutput<typeof AdminSchema>

export const AdminListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `admin.list`."),
        v.metadata({ examples: ['admin.list'] }),
      ),
      admins: v.pipe(
        v.array(AdminSchema),
        v.description('A list of admins associated with a given workspace.'),
      ),
    }),
  ),
  v.description('A list of admins associated with a given workspace.'),
)

export type AdminList = v.InferOutput<typeof AdminListSchema>

export const AdminPriorityLevelSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        primary_admin_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description('The primary admin ids for the team'),
          v.metadata({ examples: [[493881]] }),
        ),
        secondary_admin_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description('The secondary admin ids for the team'),
          v.metadata({ examples: [[814865]] }),
        ),
      }),
    ),
  ),
  v.description('Admin priority levels for the team'),
)

export type AdminPriorityLevel = v.InferOutput<typeof AdminPriorityLevelSchema>

export const QuickReplyOptionSchema = v.object({
  text: v.pipe(v.string(), v.description('The text to display in this quick reply option.')),
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'A unique identifier for this quick reply option. This value will be available within the metadata of the comment conversation part that is created when a user clicks on this reply option.',
    ),
  ),
})

export type QuickReplyOption = v.InferOutput<typeof QuickReplyOptionSchema>

export const ConversationAttachmentFilesSchema = v.pipe(
  v.partial(
    v.object({
      content_type: v.pipe(
        v.string(),
        v.description('The content type of the file'),
        v.metadata({ examples: ['application/json'] }),
      ),
      data: v.pipe(
        v.string(),
        v.description('The base64 encoded file data.'),
        v.metadata({ examples: ['ewogICJ0ZXN0IjogMQp9'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the file.'),
        v.metadata({ examples: ['test.json'] }),
      ),
    }),
  ),
  v.description('Properties of the attachment files in a conversation part'),
)

export type ConversationAttachmentFiles = v.InferOutput<typeof ConversationAttachmentFilesSchema>

export const AdminReplyConversationRequestSchema = v.pipe(
  v.object({
    message_type: v.pipe(
      v.picklist(['comment', 'note', 'quick_reply']),
      v.metadata({ examples: ['comment'] }),
    ),
    type: v.pipe(v.literal('admin'), v.metadata({ examples: ['admin'] })),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
        ),
        v.metadata({ examples: ['Hello there!'] }),
      ),
    ),
    admin_id: v.pipe(
      v.string(),
      v.description('The id of the admin who is authoring the comment.'),
      v.metadata({ examples: ['3156780'] }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The time the reply was created. If not provided, the current time will be used.',
        ),
        v.metadata({ examples: [1590000000] }),
      ),
    ),
    reply_options: v.optional(
      v.pipe(
        v.array(QuickReplyOptionSchema),
        v.description(
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
        ),
      ),
    ),
    attachment_urls: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.url())), v.maxLength(10)),
        v.description(
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
        ),
      ),
    ),
    attachment_files: v.optional(
      v.pipe(
        v.pipe(v.array(ConversationAttachmentFilesSchema), v.maxLength(10)),
        v.description(
          'A list of files that will be added as attachments. You can include up to 10 files',
        ),
      ),
    ),
    skip_notifications: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Option to disable notifications when replying to a conversation.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    assignee_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `id` of the admin or team to assign the conversation to with this reply.',
        ),
        v.metadata({ examples: ['4324241'] }),
      ),
    ),
    skip_reopen: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "When true, a reply that assigns the conversation (a `comment` with `assignee_id`) doesn't reopen or unsnooze it. A plain `comment` still reopens a closed conversation. Available from API version 2.17.",
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Payload of the request to reply on behalf of an admin'),
)

export type AdminReplyConversationRequest = v.InferOutput<
  typeof AdminReplyConversationRequestSchema
>

export const BotReplyConversationRequestSchema = v.pipe(
  v.object({
    message_type: v.pipe(
      v.picklist(['comment', 'note', 'quick_reply']),
      v.metadata({ examples: ['comment'] }),
    ),
    type: v.pipe(v.literal('bot'), v.metadata({ examples: ['bot'] })),
    bot_id: v.pipe(
      v.string(),
      v.description(
        "The id of the bot that is authoring the reply. A bot that doesn't exist returns a `404` error.",
      ),
      v.metadata({ examples: ['3156780'] }),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The text body of the reply. Must be present for comment and note message types.',
        ),
        v.metadata({ examples: ['Hello there!'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The time the reply was created. If not provided, the current time will be used.',
        ),
        v.metadata({ examples: [1590000000] }),
      ),
    ),
    reply_options: v.optional(
      v.pipe(
        v.array(QuickReplyOptionSchema),
        v.description(
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
        ),
      ),
    ),
    attachment_urls: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.url())), v.maxLength(10)),
        v.description(
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
        ),
      ),
    ),
    skip_notifications: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Option to disable notifications when replying to a conversation. Available from API version 2.15.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('Payload of the request to reply on behalf of a bot'),
)

export type BotReplyConversationRequest = v.InferOutput<typeof BotReplyConversationRequestSchema>

export const AdminReplyTicketRequestSchema = v.pipe(
  v.object({
    message_type: v.pipe(
      v.picklist(['comment', 'note', 'quick_reply']),
      v.description(
        'The type of reply. Tracker tickets and back-office tickets that are not shared with the customer do not support `comment`; use `note` instead.',
      ),
      v.metadata({ examples: ['comment'] }),
    ),
    type: v.pipe(v.literal('admin'), v.metadata({ examples: ['admin'] })),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
        ),
        v.metadata({ examples: ['Hello there!'] }),
      ),
    ),
    admin_id: v.pipe(
      v.string(),
      v.description('The id of the admin who is authoring the comment.'),
      v.metadata({ examples: ['3156780'] }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The time the reply was created. If not provided, the current time will be used.',
        ),
        v.metadata({ examples: [1590000000] }),
      ),
    ),
    reply_options: v.optional(
      v.pipe(
        v.array(
          v.object({
            text: v.pipe(
              v.string(),
              v.description('The text to display in this quick reply option.'),
            ),
            uuid: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'A unique identifier for this quick reply option. This value will be available within the metadata of the comment ticket part that is created when a user clicks on this reply option.',
              ),
            ),
          }),
        ),
        v.description(
          'The quick reply options to display. Must be present for quick_reply message types.',
        ),
      ),
    ),
    attachment_urls: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.url())), v.maxLength(10)),
        v.description(
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
        ),
      ),
    ),
    attachment_files: v.optional(
      v.pipe(
        v.pipe(v.array(ConversationAttachmentFilesSchema), v.maxLength(10)),
        v.description(
          'A list of files that will be added as attachments. You can include up to 10 files. If both attachment_files and attachment_urls are provided, attachment_files takes precedence.',
        ),
      ),
    ),
    cross_post: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the note will be cross-posted to all linked conversations. Only applicable to note message types on back-office tickets.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('Payload of the request to reply on behalf of an admin'),
)

export type AdminReplyTicketRequest = v.InferOutput<typeof AdminReplyTicketRequestSchema>

export const AppSchema = v.pipe(
  v.nullable(
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'app'),
        v.description(''),
        v.metadata({ examples: ['app'] }),
      ),
      id_code: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the app.'),
          v.metadata({ examples: ['xyz789'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the app.'),
          v.metadata({ examples: ['ACME'] }),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description('The Intercom region the app is located in.'),
          v.metadata({ examples: ['US'] }),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description('The timezone of the region where the app is located.'),
          v.metadata({ examples: ['America/Los_Angeles'] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('When the app was created.'),
          v.metadata({ examples: [1671465577] }),
        ),
      ),
      identity_verification: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not the app uses identity verification.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      secure: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not the app uses identity verification. Same value as `identity_verification`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  ),
  v.description('App is a workspace on Intercom'),
)

export type App = v.InferOutput<typeof AppSchema>

export const AdminWithAppSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description("String representing the object's type. Always has the value `admin`."),
          v.metadata({ examples: ['admin'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The id representing the admin.'),
          v.metadata({ examples: ['1295'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the admin.'),
          v.metadata({ examples: ['Joe Example'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email of the admin.'),
          v.metadata({ examples: ['jdoe@example.com'] }),
        ),
        job_title: v.pipe(
          v.string(),
          v.description('The job title of the admin.'),
          v.metadata({ examples: ['Associate'] }),
        ),
        away_mode_enabled: v.pipe(
          v.boolean(),
          v.description('Identifies if this admin is currently set in away mode.'),
          v.metadata({ examples: [false] }),
        ),
        away_mode_reassign: v.pipe(
          v.boolean(),
          v.description(
            'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
        has_inbox_seat: v.pipe(
          v.boolean(),
          v.description(
            'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
          ),
          v.metadata({ examples: [true] }),
        ),
        team_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('This is a list of ids of the teams that this admin is part of.'),
          v.metadata({ examples: [[814865]] }),
        ),
        avatar: v.pipe(
          v.object({
            type: v.pipe(
              v.optional(v.string(), 'avatar'),
              v.description(
                'This is a string that identifies the type of the object. It will always have the value `avatar`.',
              ),
              v.metadata({ examples: ['avatar'] }),
            ),
            image_url: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description('This object represents the avatar associated with the admin.'),
                v.metadata({ examples: ['https://example.com/avatar.png'] }),
              ),
            ),
          }),
          v.description('This object represents the avatar associated with the admin.'),
        ),
        email_verified: v.pipe(
          v.nullable(v.boolean()),
          v.description("Identifies if this admin's email is verified."),
          v.metadata({ examples: [true] }),
        ),
        role: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    "String representing the object's type. Always has the value `role`.",
                  ),
                  v.metadata({ examples: ['role'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The id of the role.'),
                  v.metadata({ examples: ['1'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the role.'),
                  v.metadata({ examples: ['Support Agent'] }),
                ),
              }),
            ),
          ),
          v.description(
            'The role assigned to this admin. Only present if the admin has a role assigned.',
          ),
        ),
        app: v.pipe(v.nullable(AppSchema), v.description('App that the admin belongs to.')),
      }),
    ),
  ),
  v.description('Admins are the teammate accounts that have access to a workspace'),
)

export type AdminWithApp = v.InferOutput<typeof AdminWithAppSchema>

export const ContentSourceSchema = v.pipe(
  v.partial(
    v.object({
      content_type: v.pipe(
        v.picklist([
          'file',
          'article',
          'external_content',
          'content_snippet',
          'workflow_connector_action',
          'internal_article',
        ]),
        v.description('The type of the content source.'),
        v.metadata({ examples: ['content_snippet'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The internal URL linking to the content source for teammates.'),
        v.metadata({ examples: ['/fin-ai-agent/content?content=content_snippet&id=3234924'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the content source.'),
        v.metadata({ examples: ['My internal content snippet'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The ISO 639 language code of the content source.'),
        v.metadata({ examples: ['en'] }),
      ),
    }),
  ),
  v.description('The content source used by AI Agent in the conversation.'),
)

export type ContentSource = v.InferOutput<typeof ContentSourceSchema>

export const ContentSourcesListSchema = v.partial(
  v.object({
    type: v.pipe(
      v.literal('content_source.list'),
      v.metadata({ examples: ['content_source.list'] }),
    ),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of content sources used by AI Agent in the conversation.'),
      v.metadata({ examples: [1] }),
    ),
    content_sources: v.pipe(
      v.array(ContentSourceSchema),
      v.description('The content sources used by AI Agent in the conversation.'),
    ),
  }),
)

export type ContentSourcesList = v.InferOutput<typeof ContentSourcesListSchema>

export const AiAgentSchema = v.pipe(
  v.partial(
    v.object({
      source_type: v.pipe(
        v.nullable(
          v.picklist([
            'essentials_plan_setup',
            'profile',
            'workflow',
            'workflow_preview',
            'fin_preview',
          ]),
        ),
        v.description(
          'The type of the source that triggered AI Agent involvement in the conversation.',
        ),
        v.metadata({ examples: ['workflow'] }),
      ),
      source_title: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The title of the source that triggered AI Agent involvement in the conversation. If this is `essentials_plan_setup` then it will return `null`.',
        ),
        v.metadata({ examples: ['My AI Workflow'] }),
      ),
      last_answer_type: v.pipe(
        v.nullable(v.picklist(['ai_answer', 'custom_answer'])),
        v.description(
          'The type of the last answer delivered by AI Agent. If no answer was delivered then this will return `null`',
        ),
        v.metadata({ examples: ['ai_answer'] }),
      ),
      resolution_state: v.pipe(
        v.nullable(
          v.picklist([
            'assumed_resolution',
            'confirmed_resolution',
            'escalated',
            'negative_feedback',
            'procedure_handoff',
          ]),
        ),
        v.description(
          'The resolution state of AI Agent. If no AI or custom answer has been delivered then this will return `null`.',
        ),
        v.metadata({ examples: ['assumed_resolution'] }),
      ),
      rating: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The customer satisfaction rating given to AI Agent, from 1-5.'),
        v.metadata({ examples: [4] }),
      ),
      rating_remark: v.pipe(
        v.nullable(v.string()),
        v.description('The customer satisfaction rating remark given to AI Agent.'),
        v.metadata({ examples: ['Very helpful!'] }),
      ),
      created_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The time when the AI agent rating was created.'),
        v.metadata({ examples: [1663597260] }),
      ),
      updated_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The time when the AI agent rating was last updated.'),
        v.metadata({ examples: [1663597260] }),
      ),
      content_sources: ContentSourcesListSchema,
    }),
  ),
  v.description('Data related to AI Agent involvement in the conversation.'),
)

export type AiAgent = v.InferOutput<typeof AiAgentSchema>

export const SalesAgentSchema = v.pipe(
  v.partial(
    v.object({
      outcome: v.pipe(
        v.nullable(
          v.picklist([
            'qualified',
            'disqualified',
            'product_discovery',
            'escalated_to_support',
            'spam',
          ]),
        ),
        v.description(
          'The fixed outcome of the sales agent interaction, used for billing and tracking.',
        ),
        v.metadata({ examples: ['qualified'] }),
      ),
      routing_outcome: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The identifier of the user-defined routing outcome selected by the sales agent.',
        ),
        v.metadata({ examples: ['enterprise_sales'] }),
      ),
      collected_data: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'A flat key-value map of memory fields collected by the sales agent during the conversation.',
        ),
        v.metadata({ examples: [{ email: 'user@example.com', 'company.name': 'Acme Inc' }] }),
      ),
    }),
  ),
  v.description('Data related to Sales Agent involvement in the conversation.'),
)

export type SalesAgent = v.InferOutput<typeof SalesAgentSchema>

export const AiCallResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier for the external reference'),
        v.metadata({ examples: [12345] }),
      ),
      app_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The workspace identifier'),
        v.metadata({ examples: [12345] }),
      ),
      user_phone_number: v.pipe(
        v.string(),
        v.description('Phone number in E.164 format for the call'),
        v.metadata({ examples: ['+1234567890'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'Status of the call. Can be "registered", "in-progress", or a resolution state',
        ),
        v.metadata({ examples: ['registered'] }),
      ),
      intercom_call_id: v.pipe(
        v.nullable(v.string()),
        v.description('The Intercom call identifier, if the call has been matched'),
        v.metadata({ examples: ['1234'] }),
      ),
      external_call_id: v.pipe(
        v.string(),
        v.description('The external call identifier from the call provider'),
        v.metadata({ examples: ['call-123-abc'] }),
      ),
      vendor_internal_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Vendor-supplied identifier provided at registration time, for linking the Fin Voice session to records in the vendor's own systems. Null when the vendor did not supply one.",
        ),
        v.metadata({ examples: ['vendor-internal-abc-123'] }),
      ),
      intercom_conversation_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The Intercom conversation identifier, if a conversation has been created'),
        v.metadata({ examples: [5678] }),
      ),
      call_transcript: v.pipe(
        v.array(v.object({})),
        v.description('Array of transcript entries for the call'),
        v.metadata({ examples: [[]] }),
      ),
      call_summary: v.pipe(
        v.string(),
        v.description(
          'Summary of the call conversation, truncated to 256 characters. Empty string if no summary available.',
        ),
        v.metadata({ examples: ['Customer called about billing issue...'] }),
      ),
      intent: v.pipe(
        v.array(v.object({})),
        v.description('Array of intent classifications for the call'),
        v.metadata({ examples: [[]] }),
      ),
      fin_call_duration: v.pipe(
        v.nullable(v.string()),
        v.description(
          'How long the most recent AI Agent (Fin) part of the call lasted, in seconds, returned as a string. Null until the call is matched and that part has ended, or when the call has no AI Agent part.',
        ),
        v.metadata({ examples: ['45'] }),
      ),
      data: v.pipe(
        v.union([v.object({}), v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))]),
        v.description(
          'The customer-defined data supplied when the call was registered, returned unchanged as an object or a string. Empty object when none was supplied.',
        ),
        v.metadata({ examples: [{ masterContactID: 'abc123', DNIS: '+18005551212' }] }),
      ),
      language: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The language of the call's conversation, as a locale code. Null until the call is matched to a conversation or while no language has been set.",
        ),
        v.metadata({ examples: ['fr'] }),
      ),
    }),
  ),
  v.description('Response containing information about a Fin Voice call'),
)

export type AiCallResponse = v.InferOutput<typeof AiCallResponseSchema>

type PredicateType = {
  attribute?: string | undefined
  type?: string | undefined
  comparison?: string | undefined
  value?: { [key: string]: unknown } | undefined
  predicates?: PredicateType[] | undefined
}

export const PredicateSchema: v.GenericSchema<PredicateType> = v.pipe(
  v.partial(
    v.object({
      attribute: v.pipe(
        v.string(),
        v.description('The attribute to filter on. Required on an attribute predicate.'),
        v.metadata({ examples: ['company.name'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the attribute, or `and`, `or` or `not` on a logical predicate.'),
        v.metadata({ examples: ['string'] }),
      ),
      comparison: v.pipe(
        v.string(),
        v.description('The comparison operator. Required on an attribute predicate.'),
        v.metadata({ examples: ['contains'] }),
      ),
      value: v.pipe(
        v.any(),
        v.description(
          'The value to compare against. The accepted value depends on the attribute and the comparison, and can be a string, a number, a boolean, an array or `null`.',
        ),
        v.metadata({ examples: ['Acme'] }),
      ),
      predicates: v.pipe(
        v.array(v.lazy(() => PredicateSchema)),
        v.description(
          'The predicates grouped by a logical predicate. Only used when `type` is `and`, `or` or `not`.',
        ),
      ),
    }),
  ),
  v.description(
    'A condition used to filter contacts in an audience. An attribute predicate compares one attribute. A logical predicate has a `type` of `and`, `or` or `not` and groups other predicates instead.',
  ),
)

export type Predicate = v.InferOutput<typeof PredicateSchema>

export const AudienceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('audience'),
        v.description('The type of object.'),
        v.metadata({ examples: ['audience'], readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier representing the audience.'),
        v.metadata({ examples: ['123'], readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the audience. Returned HTML-escaped, for example `&` as `&amp;`.',
        ),
        v.metadata({ examples: ['VIP Customers'] }),
      ),
      predicates: v.pipe(
        v.array(PredicateSchema),
        v.description('The predicates that define which contacts belong to the audience.'),
        v.metadata({
          examples: [
            [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
          ],
        }),
      ),
      role_predicates: v.pipe(
        v.array(PredicateSchema),
        v.description(
          'Role-based predicates that further filter audience membership by contact role.',
        ),
        v.metadata({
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
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the audience was created as a Unix timestamp.'),
        v.metadata({ examples: [1717200000], readOnly: true }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the audience was last updated as a Unix timestamp.'),
        v.metadata({ examples: [1717200000], readOnly: true }),
      ),
    }),
  ),
  v.description('An audience represents a group of contacts that can be targeted by Fin.'),
)

export type Audience = v.InferOutput<typeof AudienceSchema>

export const AudienceListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(AudienceSchema), v.description('A list of audience objects.')),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of audiences.'),
        v.metadata({ examples: [2] }),
      ),
      page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number.'),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page.'),
        v.metadata({ examples: [50] }),
      ),
      total_pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('A paginated list of audience objects.'),
)

export type AudienceList = v.InferOutput<typeof AudienceListSchema>

export const ArticleStatisticsSchema = v.pipe(
  v.nullable(
    v.object({
      type: v.pipe(
        v.optional(v.literal('article_statistics'), 'article_statistics'),
        v.description('The type of object - `article_statistics`.'),
        v.metadata({ examples: ['article_statistics'] }),
      ),
      views: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of total views the article has received.'),
          v.metadata({ examples: [10] }),
        ),
      ),
      conversations: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of conversations started from the article.'),
          v.metadata({ examples: [0] }),
        ),
      ),
      reactions: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of total reactions the article has received.'),
          v.metadata({ examples: [10] }),
        ),
      ),
      happy_reaction_percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of happy reactions the article has received against other types of reaction.',
          ),
          v.metadata({ examples: [40] }),
        ),
      ),
      neutral_reaction_percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of neutral reactions the article has received against other types of reaction.',
          ),
          v.metadata({ examples: [40] }),
        ),
      ),
      sad_reaction_percentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The percentage of sad reactions the article has received against'),
        ),
      ),
      fin_involvements: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The number of conversations in which Fin AI Agent used this article, summed across all of the article's locales.",
          ),
          v.metadata({ examples: [10], readOnly: true }),
        ),
      ),
      fin_resolutions: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The number of conversations Fin AI Agent resolved using this article, summed across all of the article's locales.",
          ),
          v.metadata({ examples: [8], readOnly: true }),
        ),
      ),
      fin_resolution_rate: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The percentage of Fin AI Agent involvements that resulted in a resolution (fin_resolutions / fin_involvements * 100).',
          ),
          v.metadata({ examples: [80], readOnly: true }),
        ),
      ),
    }),
  ),
  v.description('The statistics of an article.'),
)

export type ArticleStatistics = v.InferOutput<typeof ArticleStatisticsSchema>

export const ArticleContentSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.nullable(v.literal('article_content')),
          v.description('The type of object - `article_content` .'),
          v.metadata({ examples: ['article_content'] }),
        ),
        content_id: v.pipe(
          v.string(),
          v.description("The unique identifier for the article's content in this locale."),
          v.metadata({ examples: ['6871120'], readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the article.'),
          v.metadata({ examples: ['How to create a new article'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the article.'),
          v.metadata({ examples: ['This article will show you how to create a new article.'] }),
        ),
        body: v.pipe(
          v.string(),
          v.description('The body of the article in HTML.'),
          v.metadata({ examples: ['This is the body of the article.'] }),
        ),
        body_markdown: v.pipe(
          v.nullable(v.string()),
          v.description('The body of the article in markdown.'),
          v.metadata({
            examples: ['# How to create a new article\n\nThis is the body of the article.\n'],
          }),
        ),
        author_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the author of the article.'),
          v.metadata({ examples: ['5017691'] }),
        ),
        state: v.pipe(
          v.picklist(['published', 'draft']),
          v.description('Whether the article is `published` or is a `draft` .'),
          v.metadata({ examples: ['draft'] }),
        ),
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time when the article was created (seconds).'),
          v.metadata({ examples: [1663597223] }),
        ),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time when the article was last updated (seconds).'),
          v.metadata({ examples: [1663597260] }),
        ),
        has_unpublished_changes: v.pipe(
          v.boolean(),
          v.description(
            "Whether this locale's published content has unpublished changes staged as a draft on top of its live content.",
          ),
          v.metadata({ examples: [false] }),
        ),
        draft_updated_at: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            "The time, in seconds, when this locale's staged draft was last edited, or `null` when there is no staged draft.",
          ),
          v.metadata({ examples: [1663597260] }),
        ),
        url: v.pipe(v.string(), v.description('The URL of the article.')),
        audience_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description(
            'The list of audience IDs this article content is targeted to for Fin AI Agent. On multilingual help centers this field appears per-locale inside `translated_content`. On single-language help centers it appears at the article root level. Empty array means no audience targeting is set.',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
        ai_chatbot_availability: v.pipe(
          v.boolean(),
          v.description('Whether the article is available for AI Chatbot.'),
          v.metadata({ examples: [true] }),
        ),
        ai_copilot_availability: v.pipe(
          v.boolean(),
          v.description('Whether the article is available for AI Copilot.'),
          v.metadata({ examples: [true] }),
        ),
        ai_sales_agent_availability: v.pipe(
          v.boolean(),
          v.description('Whether the article is available for AI Sales Agent.'),
          v.metadata({ examples: [true] }),
        ),
        created_by_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The ID of the teammate who created this content version.'),
          v.metadata({ examples: [5017691], readOnly: true }),
        ),
        updated_by_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The ID of the teammate who last updated this content version.'),
          v.metadata({ examples: [5017691], readOnly: true }),
        ),
      }),
    ),
  ),
  v.description('The Content of an Article.'),
)

export type ArticleContent = v.InferOutput<typeof ArticleContentSchema>

export const ArticleTranslatedContentSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.nullable(v.literal('article_translated_content')),
          v.description('The type of object - article_translated_content.'),
          v.metadata({ examples: ['article_translated_content'] }),
        ),
        ar: v.pipe(ArticleContentSchema, v.description('The content of the article in Arabic')),
        bg: v.pipe(ArticleContentSchema, v.description('The content of the article in Bulgarian')),
        bs: v.pipe(ArticleContentSchema, v.description('The content of the article in Bosnian')),
        ca: v.pipe(ArticleContentSchema, v.description('The content of the article in Catalan')),
        cs: v.pipe(ArticleContentSchema, v.description('The content of the article in Czech')),
        da: v.pipe(ArticleContentSchema, v.description('The content of the article in Danish')),
        de: v.pipe(ArticleContentSchema, v.description('The content of the article in German')),
        el: v.pipe(ArticleContentSchema, v.description('The content of the article in Greek')),
        en: v.pipe(ArticleContentSchema, v.description('The content of the article in English')),
        es: v.pipe(ArticleContentSchema, v.description('The content of the article in Spanish')),
        et: v.pipe(ArticleContentSchema, v.description('The content of the article in Estonian')),
        fi: v.pipe(ArticleContentSchema, v.description('The content of the article in Finnish')),
        fr: v.pipe(ArticleContentSchema, v.description('The content of the article in French')),
        he: v.pipe(ArticleContentSchema, v.description('The content of the article in Hebrew')),
        hr: v.pipe(ArticleContentSchema, v.description('The content of the article in Croatian')),
        hu: v.pipe(ArticleContentSchema, v.description('The content of the article in Hungarian')),
        id: v.pipe(ArticleContentSchema, v.description('The content of the article in Indonesian')),
        it: v.pipe(ArticleContentSchema, v.description('The content of the article in Italian')),
        ja: v.pipe(ArticleContentSchema, v.description('The content of the article in Japanese')),
        ko: v.pipe(ArticleContentSchema, v.description('The content of the article in Korean')),
        lt: v.pipe(ArticleContentSchema, v.description('The content of the article in Lithuanian')),
        lv: v.pipe(ArticleContentSchema, v.description('The content of the article in Latvian')),
        mn: v.pipe(ArticleContentSchema, v.description('The content of the article in Mongolian')),
        nb: v.pipe(ArticleContentSchema, v.description('The content of the article in Norwegian')),
        nl: v.pipe(ArticleContentSchema, v.description('The content of the article in Dutch')),
        pl: v.pipe(ArticleContentSchema, v.description('The content of the article in Polish')),
        pt: v.pipe(
          ArticleContentSchema,
          v.description('The content of the article in Portuguese (Portugal)'),
        ),
        ro: v.pipe(ArticleContentSchema, v.description('The content of the article in Romanian')),
        ru: v.pipe(ArticleContentSchema, v.description('The content of the article in Russian')),
        sl: v.pipe(ArticleContentSchema, v.description('The content of the article in Slovenian')),
        sr: v.pipe(ArticleContentSchema, v.description('The content of the article in Serbian')),
        sv: v.pipe(ArticleContentSchema, v.description('The content of the article in Swedish')),
        tr: v.pipe(ArticleContentSchema, v.description('The content of the article in Turkish')),
        vi: v.pipe(ArticleContentSchema, v.description('The content of the article in Vietnamese')),
        'pt-BR': v.pipe(
          ArticleContentSchema,
          v.description('The content of the article in Portuguese (Brazil)'),
        ),
        'zh-CN': v.pipe(
          ArticleContentSchema,
          v.description('The content of the article in Chinese (China)'),
        ),
        'zh-TW': v.pipe(
          ArticleContentSchema,
          v.description('The content of the article in Chinese (Taiwan)'),
        ),
      }),
    ),
  ),
  v.description(
    'The Translated Content of an Article. The keys are the locale codes and the values are the translated content of the article.',
  ),
)

export type ArticleTranslatedContent = v.InferOutput<typeof ArticleTranslatedContentSchema>

export const ReferenceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['contact'] })),
      id: v.pipe(v.nullable(v.string()), v.description(''), v.metadata({ examples: ['1a2b3c'] })),
    }),
  ),
  v.description('reference to another object'),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description('value is "tag"'), v.metadata({ examples: ['tag'] })),
      id: v.pipe(
        v.string(),
        v.description('The id of the tag'),
        v.metadata({ examples: ['123456'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the tag'),
        v.metadata({ examples: ['Test tag'] }),
      ),
      applied_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The time when the tag was applied to the object. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value.',
        ),
        v.metadata({ examples: [1663597223] }),
      ),
      applied_by: v.pipe(
        v.nullable(ReferenceSchema),
        v.description(
          'The admin who applied the tag. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value. When no admin is recorded, `type` is `nobody_admin` and `id` is `null`.',
        ),
      ),
    }),
  ),
  v.description(
    'A tag allows you to label your contacts, companies, conversations, tickets, articles, internal articles, content snippets and external pages, and list them using that tag.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('tag.list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['tag.list'] }),
      ),
      tags: v.pipe(
        v.array(TagSchema),
        v.description('A list of tags objects associated with the object.'),
      ),
    }),
  ),
  v.description(
    'A list of tags objects associated with a conversation, article or internal article',
  ),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const ArticleListItemSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('article'), 'article'),
      v.description('The type of object - `article`.'),
      v.metadata({ examples: ['article'] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the article which is given by Intercom.'),
        v.metadata({ examples: ['6871119'] }),
      ),
    ),
    workspace_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The id of the workspace which the article belongs to.'),
        v.metadata({ examples: ['hfi1bx4l'] }),
      ),
    ),
    content_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The unique identifier for the article's content. For multilingual articles, this will be the identifier of the default language's content.",
        ),
        v.metadata({ examples: ['6871120'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        ),
        v.metadata({ examples: ['Default language title'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        ),
        v.metadata({ examples: ['Default language description'] }),
      ),
    ),
    body: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The body of the article in HTML. For multilingual articles, this will be the body of the default language's content.",
        ),
        v.metadata({ examples: ['Default language body in html'] }),
      ),
    ),
    body_markdown: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The body of the article in markdown. For multilingual articles, this will be the body of the default language's content.",
        ),
        v.metadata({
          examples: ['# Default language title\n\nDefault language body in markdown\n'],
        }),
      ),
    ),
    author_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        ),
        v.metadata({ examples: ['5017691'] }),
      ),
    ),
    state: v.pipe(
      v.optional(v.picklist(['published', 'draft']), 'draft'),
      v.description(
        "Whether the article is `published` or is a `draft`. For multilingual articles, this will be the state of the default language's content.",
      ),
      v.metadata({ examples: ['published'] }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The time when the article was created. For multilingual articles, this will be the timestamp of creation of the default language's content in seconds.",
        ),
        v.metadata({ examples: [1672928359] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The time when the article was last updated. For multilingual articles, this will be the timestamp of last update of the default language's content in seconds.",
        ),
        v.metadata({ examples: [1672928610] }),
      ),
    ),
    has_unpublished_changes: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the published article has unpublished changes staged as a draft on top of its live content. For multilingual articles this reflects the default language's content; a pure draft (never published) reports `false`.",
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    draft_updated_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The time, in seconds, when the staged draft was last edited, or `null` when there is no staged draft.',
        ),
        v.metadata({ examples: [1672928610] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The URL of the article. For multilingual articles, this will be the URL of the default language's content.",
        ),
        v.metadata({ examples: ['http://intercom.test/help/en/articles/3-default-language'] }),
      ),
    ),
    parent_ids: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          "The ids of the article's parent collections or sections. An article without this field stands alone.",
        ),
        v.metadata({ examples: [[18, 19]] }),
      ),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The list of audience IDs this article is targeted to for Fin AI Agent. This field is only returned for single-language help centers. For multilingual help centers it appears per locale inside `translated_content`. Empty array means no audience targeting is set.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
    ),
    ai_chatbot_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the article is available for AI Chatbot. For multilingual articles, this will be the value of the default language's content.",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    ai_copilot_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the article is available for AI Copilot. For multilingual articles, this will be the value of the default language's content.",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    ai_sales_agent_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the article is available for AI Sales Agent. For multilingual articles, this will be the value of the default language's content.",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    created_by_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The ID of the teammate who created the article. For multilingual articles, this will be the creator of the default language's content.",
        ),
        v.metadata({ examples: [5017691], readOnly: true }),
      ),
    ),
    updated_by_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The ID of the teammate who last updated the article. For multilingual articles, this will be the last editor of the default language's content.",
        ),
        v.metadata({ examples: [5017691], readOnly: true }),
      ),
    ),
    exclude_from_article_suggestions: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the article is excluded from Fin AI Agent article suggestions.'),
        v.metadata({ examples: [false], readOnly: true }),
      ),
    ),
    help_center_audience: v.optional(
      v.pipe(
        v.nullable(
          v.picklist([
            'everyone',
            'all_users',
            'all_visitors',
            'all_leads',
            'all_visitors_and_leads',
            'restricted',
          ]),
        ),
        v.description(
          'The audience that can view this article in the Help Center. `everyone` means all users and visitors can view it; `restricted` indicates a custom audience ruleset. For multilingual articles, this is the article-level audience.',
        ),
        v.metadata({ examples: ['everyone'], readOnly: true }),
      ),
    ),
    scheduled_publish_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The Unix timestamp (in seconds) at which the article is scheduled to be published. `null` when no publish is scheduled. Mutually exclusive with `scheduled_unpublish_at` — at most one pending schedule exists per article.',
        ),
        v.metadata({ examples: [1769443200], readOnly: true }),
      ),
    ),
    scheduled_unpublish_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The Unix timestamp (in seconds) at which the article is scheduled to be unpublished. `null` when no unpublish is scheduled. Mutually exclusive with `scheduled_publish_at` — at most one pending schedule exists per article.',
        ),
        v.metadata({ examples: [1769443200], readOnly: true }),
      ),
    ),
    default_locale: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The default locale of the help center. This field is only returned for multilingual help centers.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
    ),
    translated_content: v.optional(v.nullable(ArticleTranslatedContentSchema)),
    tags: v.optional(TagsSchema),
    folder_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The ID of the folder this article belongs to, or null if not in a folder.'),
        v.metadata({ examples: [6] }),
      ),
    ),
  }),
  v.description('The data returned about your articles when you list them.'),
)

export type ArticleListItem = v.InferOutput<typeof ArticleListItemSchema>

export const ArticleSchema = v.pipe(
  ArticleListItemSchema,
  v.description(
    'The Articles API is a central place to gather all information and take actions on your articles. Articles can live within collections and sections, or alternatively they can stand alone.',
  ),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const InternalArticleListItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier for the article which is given by Intercom.'),
        v.metadata({ examples: [6871119] }),
      ),
      title: v.pipe(v.string(), v.description('The title of the article.')),
      body: v.pipe(
        v.nullable(v.string()),
        v.description('The body of the article in HTML.'),
        v.metadata({ examples: ['Default language body in html'] }),
      ),
      body_markdown: v.pipe(
        v.nullable(v.string()),
        v.description('The body of the article in markdown.'),
        v.metadata({ examples: ['# Internal Guide\n\nBody of the article in markdown\n'] }),
      ),
      owner_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the owner of the article.'),
        v.metadata({ examples: [5017691] }),
      ),
      author_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the author of the article.'),
        v.metadata({ examples: [5017691] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time when the article was created.'),
        v.metadata({ examples: [1672928359] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time when the article was last updated.'),
        v.metadata({ examples: [1672928610] }),
      ),
      locale: v.pipe(v.string(), v.description('The default locale of the article.')),
      folder_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The ID of the folder this article belongs to, or null if not in a folder.'),
        v.metadata({ examples: [6] }),
      ),
      audience_ids: v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The list of audience IDs this internal article is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
      ai_chatbot_availability: v.pipe(
        v.boolean(),
        v.description('Whether the internal article is available for AI Chatbot (Fin).'),
        v.metadata({ examples: [true] }),
      ),
      ai_copilot_availability: v.pipe(
        v.boolean(),
        v.description('Whether the internal article is available for AI Copilot.'),
        v.metadata({ examples: [true] }),
      ),
      ai_sales_agent_availability: v.pipe(
        v.boolean(),
        v.description('Whether the internal article is available for AI Sales Agent.'),
        v.metadata({ examples: [true] }),
      ),
      tags: TagsSchema,
    }),
  ),
  v.description('The data returned about your internal articles when you list them.'),
)

export type InternalArticleListItem = v.InferOutput<typeof InternalArticleListItemSchema>

export const InternalArticleSchema = v.pipe(
  InternalArticleListItemSchema,
  v.description(
    'The Internal Articles API is a central place to gather all information and take actions on your internal articles.',
  ),
)

export type InternalArticle = v.InferOutput<typeof InternalArticleSchema>

export const InternalArticleListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of internal articles.'),
        v.metadata({ examples: [1] }),
      ),
      data: v.pipe(
        v.array(InternalArticleListItemSchema),
        v.description('An array of Internal Article objects'),
      ),
    }),
  ),
  v.description('This will return a list of internal articles for the App.'),
)

export type InternalArticleList = v.InferOutput<typeof InternalArticleListSchema>

export const FolderSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier for the folder'),
        v.metadata({ examples: [6] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the folder. Returned HTML-escaped, for example `&` as `&amp;`.'),
        v.metadata({ examples: ['Product Documentation'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The description of the folder'),
        v.metadata({ examples: ['Internal product documentation'] }),
      ),
      emoji: v.pipe(
        v.nullable(v.string()),
        v.description('An emoji associated with the folder'),
        v.metadata({ examples: ['📚'] }),
      ),
      parent_folder_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The ID of the parent folder, or null if this is a root folder'),
        v.metadata({ examples: [null] }),
      ),
      content_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of content items in this folder'),
        v.metadata({ examples: [5] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time when the folder was created (seconds)'),
        v.metadata({ examples: [1672928359] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time when the folder was last updated (seconds)'),
        v.metadata({ examples: [1672928610] }),
      ),
    }),
  ),
  v.description('A folder for organizing content'),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const DeletedFolderObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the deleted folder'),
        v.metadata({ examples: ['6'] }),
      ),
      object: v.pipe(
        v.literal('folder'),
        v.description('The type of object - `folder`.'),
        v.metadata({ examples: ['folder'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the folder was successfully deleted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when a folder is deleted'),
)

export type DeletedFolderObject = v.InferOutput<typeof DeletedFolderObjectSchema>

export const ArticleListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of articles.'),
        v.metadata({ examples: [1] }),
      ),
      data: v.pipe(v.array(ArticleListItemSchema), v.description('An array of Article objects')),
    }),
  ),
  v.description('This will return a list of articles for the App.'),
)

export type ArticleList = v.InferOutput<typeof ArticleListSchema>

export const ArticleSearchHighlightsSchema = v.pipe(
  v.partial(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.description('The ID of the corresponding article.'),
        v.metadata({ examples: ['123'] }),
      ),
      highlighted_title: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.picklist(['highlight', 'plain']),
                  v.description('The type of text - `highlight` or `plain`.'),
                  v.metadata({ examples: ['The highlight is '] }),
                ),
                text: v.pipe(
                  v.string(),
                  v.description('The text of the title.'),
                  v.metadata({ examples: ['my query'] }),
                ),
              }),
            ),
            v.description('A highlighted article title.'),
          ),
        ),
        v.description('An Article title highlighted.'),
      ),
      highlighted_summary: v.pipe(
        v.array(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    type: v.pipe(
                      v.picklist(['highlight', 'plain']),
                      v.description('The type of text - `highlight` or `plain`.'),
                      v.metadata({ examples: ['How to highlight '] }),
                    ),
                    text: v.pipe(
                      v.string(),
                      v.description('The text of the title.'),
                      v.metadata({ examples: ['my query'] }),
                    ),
                  }),
                ),
                v.description('An instance of highlighted summary text.'),
              ),
            ),
            v.description(
              'An array containing the highlighted summary text split into chunks of plain and highlighted text.',
            ),
          ),
        ),
        v.description('An Article description and body text highlighted.'),
      ),
    }),
  ),
  v.description(
    'The highlighted results of an Article search. In the examples provided my search query is always "my query".',
  ),
)

export type ArticleSearchHighlights = v.InferOutput<typeof ArticleSearchHighlightsSchema>

export const ArticleSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of Articles matching the search query'),
        v.metadata({ examples: [5] }),
      ),
      data: v.pipe(
        v.partial(
          v.object({
            articles: v.pipe(v.array(ArticleSchema), v.description('An array of Article objects')),
            highlights: v.pipe(
              v.array(ArticleSearchHighlightsSchema),
              v.description('A corresponding array of highlighted Article content'),
            ),
          }),
        ),
        v.description(
          'An object containing the results of the search. When no articles match, this is an empty array instead.',
        ),
      ),
      pages: PagesLinkSchema,
    }),
  ),
  v.description('The results of an Article search'),
)

export type ArticleSearchResponse = v.InferOutput<typeof ArticleSearchResponseSchema>

export const InternalArticleSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of Internal Articles matching the search query'),
        v.metadata({ examples: [5] }),
      ),
      internal_articles: v.pipe(
        v.array(InternalArticleSchema),
        v.description('An array of Internal Article objects'),
      ),
      pages: PagesLinkSchema,
    }),
  ),
  v.description('The results of an Internal Article search'),
)

export type InternalArticleSearchResponse = v.InferOutput<
  typeof InternalArticleSearchResponseSchema
>

export const ArticleVersionSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('article_version'),
        v.description(
          "String representing the object's type. Always has the value `article_version`.",
        ),
        v.metadata({ examples: ['article_version'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the version.'),
        v.metadata({ examples: ['301'] }),
      ),
      article_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the article this version belongs to.'),
        v.metadata({ examples: ['123'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the article at this version.'),
        v.metadata({ examples: ['This is the article title'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The description of the article at this version.'),
        v.metadata({ examples: [''] }),
      ),
      body: v.pipe(
        v.nullable(v.string()),
        v.description('The HTML body of the article at this version.'),
        v.metadata({ examples: ['<p class="no-margin">Body of this version</p>'] }),
      ),
      body_markdown: v.pipe(
        v.nullable(v.string()),
        v.description('The Markdown body of the article at this version.'),
        v.metadata({ examples: ['Body of this version\n'] }),
      ),
      author_id: v.pipe(
        v.string(),
        v.description("The id of the teammate listed as the article's author at this version."),
        v.metadata({ examples: ['991267502'] }),
      ),
      created_by_id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the teammate who created this version.'),
        v.metadata({ examples: ['5017691'] }),
      ),
      created_via: v.pipe(
        v.string(),
        v.description('How this version was created (for example `web`, `api`).'),
        v.metadata({ examples: ['web'] }),
      ),
      from_version_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the version this version was created from, or `null` if this is the first version.',
        ),
        v.metadata({ examples: ['300'] }),
      ),
      state: v.pipe(
        v.picklist(['published', 'draft']),
        v.description(
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        ),
        v.metadata({ examples: ['published'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the version was created, as a UTC Unix timestamp.'),
        v.metadata({ examples: [1734537292] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the version was last updated, as a UTC Unix timestamp.'),
        v.metadata({ examples: [1734537292] }),
      ),
    }),
  ),
  v.description('A historical version of an article, including its content.'),
)

export type ArticleVersion = v.InferOutput<typeof ArticleVersionSchema>

export const ArticleVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('article_version'),
        v.description(
          "String representing the object's type. Always has the value `article_version`.",
        ),
        v.metadata({ examples: ['article_version'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the version.'),
        v.metadata({ examples: ['301'] }),
      ),
      article_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the article this version belongs to.'),
        v.metadata({ examples: ['123'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the article at this version.'),
        v.metadata({ examples: ['This is the article title'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The description of the article at this version.'),
        v.metadata({ examples: [''] }),
      ),
      author_id: v.pipe(
        v.string(),
        v.description("The id of the teammate listed as the article's author at this version."),
        v.metadata({ examples: ['991267502'] }),
      ),
      created_by_id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the teammate who created this version.'),
        v.metadata({ examples: ['5017691'] }),
      ),
      created_via: v.pipe(
        v.string(),
        v.description('How this version was created (for example `web`, `api`).'),
        v.metadata({ examples: ['web'] }),
      ),
      from_version_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the version this version was created from, or `null` if this is the first version.',
        ),
        v.metadata({ examples: ['300'] }),
      ),
      state: v.pipe(
        v.picklist(['published', 'draft']),
        v.description(
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        ),
        v.metadata({ examples: ['published'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the version was created, as a UTC Unix timestamp.'),
        v.metadata({ examples: [1734537292] }),
      ),
    }),
  ),
  v.description(
    "A metadata summary of an article version, as returned by the version-history list endpoint. Omits the version's body content - fetch a single version to retrieve its `body` and `body_markdown`.",
  ),
)

export type ArticleVersionSummary = v.InferOutput<typeof ArticleVersionSummarySchema>

export const ArticleVersionListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of versions.'),
        v.metadata({ examples: [2] }),
      ),
      data: v.pipe(
        v.array(ArticleVersionSummarySchema),
        v.description('An array of Article version summary objects.'),
      ),
    }),
  ),
  v.description('A paginated list of versions of an article.'),
)

export type ArticleVersionList = v.InferOutput<typeof ArticleVersionListSchema>

export const AssignConversationRequestSchema = v.pipe(
  v.object({
    message_type: v.pipe(v.literal('assignment'), v.metadata({ examples: ['assignment'] })),
    type: v.pipe(v.picklist(['admin', 'team']), v.metadata({ examples: ['admin'] })),
    admin_id: v.pipe(
      v.string(),
      v.description('The id of the admin who is performing the action.'),
      v.metadata({ examples: ['12345'] }),
    ),
    assignee_id: v.pipe(
      v.string(),
      v.description(
        'The `id` of the `admin` or `team` which will be assigned the conversation. A conversation can be assigned both an admin and a team.\\nSet `0` if you want this assign to no admin or team (ie. Unassigned).',
      ),
      v.metadata({ examples: ['4324241'] }),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optionally you can send a response in the conversation when it is assigned.',
        ),
        v.metadata({ examples: ['Let me pass you over to one of my colleagues.'] }),
      ),
    ),
    skip_reopen: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, assigning a closed conversation leaves it closed instead of reopening it. No reopen event is recorded, so the conversation keeps its original close timestamp and the assignment does not count as a new closure in reporting.',
      ),
      v.metadata({ examples: [true] }),
    ),
    skip_notifications: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Option to disable notifications when assigning a conversation. Available from API version 2.15.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('Payload of the request to assign a conversation'),
)

export type AssignConversationRequest = v.InferOutput<typeof AssignConversationRequestSchema>

export const CustomerRequestSchema = v.nullable(
  v.union([
    v.object({
      intercom_user_id: v.pipe(
        v.string(),
        v.description('The identifier for the contact as given by Intercom.'),
        v.metadata({ examples: ['6329bd9ffe4e2e91dac76188'] }),
      ),
    }),
    v.object({
      user_id: v.pipe(
        v.string(),
        v.description(
          'The external_id you have defined for the contact who is being added as a participant.',
        ),
        v.metadata({ examples: ['2e91dac761886329bd9ffe4e'] }),
      ),
    }),
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'The email you have defined for the contact who is being added as a participant.',
        ),
        v.metadata({ examples: ['sam.sung@example.com'] }),
      ),
    }),
  ]),
)

export type CustomerRequest = v.InferOutput<typeof CustomerRequestSchema>

export const AttachContactToConversationRequestSchema = v.pipe(
  v.object({
    admin_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
    ),
    intercom_user_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
        ),
        v.metadata({ examples: ['6329bd9ffe4e2e91dac76188'] }),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `external_id` you have defined for the contact who is adding the new participant.',
        ),
        v.metadata({ examples: ['2e91dac761886329bd9ffe4e'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('The email of the contact who is adding the new participant.'),
        v.metadata({ examples: ['winstonsmith@truth.org'] }),
      ),
    ),
    customer: v.pipe(
      CustomerRequestSchema,
      v.description(
        'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
      ),
    ),
  }),
  v.description(
    'Payload of the request to add a contact to a conversation. Say who is adding the contact in one of two ways: send `admin_id` to act as an admin, or send one of `intercom_user_id`, `user_id` or `email` to act as a contact. Sending both, or neither, returns a `422` error. Use `customer` to identify the contact to add.',
  ),
)

export type AttachContactToConversationRequest = v.InferOutput<
  typeof AttachContactToConversationRequestSchema
>

export const ConversationParticipantsResponseSchema = v.pipe(
  v.object({
    customers: v.pipe(
      v.array(
        v.object({
          type: v.pipe(
            v.string(),
            v.description('The role of the participant. Can be "user" or "lead"'),
            v.metadata({ examples: ['user'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier for the participant'),
            v.metadata({ examples: ['6762f1a61bb69f9f2193bbd8'] }),
          ),
        }),
      ),
      v.description('The conversation participants after the change'),
      v.metadata({ examples: [[{ type: 'user', id: '6762f1a61bb69f9f2193bbd8' }]] }),
    ),
  }),
  v.description(
    'The participants of the conversation, returned after attaching or detaching a contact',
  ),
)

export type ConversationParticipantsResponse = v.InferOutput<
  typeof ConversationParticipantsResponseSchema
>

export const BrandSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of object'),
        v.metadata({ examples: ['brand'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique brand identifier. For default brand, matches the workspace ID'),
        v.metadata({ examples: ['10'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Display name of the brand'),
        v.metadata({ examples: ['Default Brand'] }),
      ),
      is_default: v.pipe(
        v.boolean(),
        v.description("Whether this is the workspace's default brand"),
        v.metadata({ examples: [true] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp of brand creation'),
        v.metadata({ examples: [1673778600] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp of last modification'),
        v.metadata({ examples: [1711031100] }),
      ),
      help_center_id: v.pipe(
        v.string(),
        v.description('Associated help center identifier'),
        v.metadata({ examples: ['10'] }),
      ),
      default_address_settings_id: v.pipe(
        v.string(),
        v.description('Default email settings ID for this brand'),
        v.metadata({ examples: ['15'] }),
      ),
    }),
  ),
  v.description('Represents a branding configuration for the workspace'),
)

export type Brand = v.InferOutput<typeof BrandSchema>

export const BrandListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.array(BrandSchema),
    }),
  ),
  v.description('A list of brands'),
)

export type BrandList = v.InferOutput<typeof BrandListSchema>

export const TeamMetricSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['team_metric'] })),
      admin_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the admin.'),
        v.metadata({ examples: ['123'] }),
      ),
      open: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of open conversations assigned to the admin.'),
        v.metadata({ examples: [5] }),
      ),
      idle: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of idle conversations assigned to the admin. A conversation is idle when it has been open and waiting for an admin reply longer than the idle_threshold.',
        ),
        v.metadata({ examples: [2] }),
      ),
      snoozed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of snoozed conversations assigned to the admin.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('Per-admin activity metrics within a team.'),
)

export type TeamMetric = v.InferOutput<typeof TeamMetricSchema>

export const TeamMetricListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['team_metric.list'] })),
      data: v.array(TeamMetricSchema),
    }),
  ),
  v.description('A list of team metrics.'),
)

export type TeamMetricList = v.InferOutput<typeof TeamMetricListSchema>

export const AwayStatusReasonSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['away_status_reason'] })),
    id: v.pipe(v.string(), v.description('The unique identifier for the away status reason')),
    label: v.pipe(
      v.string(),
      v.description('The display text for the away status reason'),
      v.metadata({ examples: ['On a break'] }),
    ),
    emoji: v.pipe(
      v.string(),
      v.description('The emoji associated with the status reason'),
      v.metadata({ examples: ['☕'] }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The display order of the status reason'),
      v.metadata({ examples: [1] }),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Whether the status reason has been soft deleted'),
      v.metadata({ examples: [false] }),
    ),
    associated_to_phone_status: v.pipe(
      v.nullable(v.picklist(['wrap_up', 'on_a_call', 'coaching'])),
      v.description(
        'The phone status this away status reason is configured for, or null if it is not associated with one.',
      ),
      v.metadata({ examples: ['wrap_up'] }),
    ),
  }),
)

export type AwayStatusReason = v.InferOutput<typeof AwayStatusReasonSchema>

export const AwayStatusReasonListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(AwayStatusReasonSchema),
        v.description('A list of away status reason objects.'),
      ),
    }),
  ),
  v.description('A list of away status reasons.'),
)

export type AwayStatusReasonList = v.InferOutput<typeof AwayStatusReasonListSchema>

export const BannerSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `banner`."),
        v.metadata({ examples: ['banner'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the banner.'),
        v.metadata({ examples: ['486517'] }),
      ),
      view_id: v.pipe(
        v.string(),
        v.description(
          "The id of the contact's view of this banner. Pass this to the dismiss endpoint to record a dismissal.",
        ),
        v.metadata({ examples: ['645719311'] }),
      ),
      title: v.pipe(
        v.nullable(v.string()),
        v.description("The banner's title. `null` when the banner has no title."),
        v.metadata({ examples: ['Hi there'] }),
      ),
      body: v.pipe(
        v.nullable(v.string()),
        v.description("The banner's body content as HTML."),
        v.metadata({ examples: ['<p class="no-margin">Hi there!</p>'] }),
      ),
      style: v.pipe(
        v.string(),
        v.description('How the banner is displayed.'),
        v.metadata({ examples: ['inline'] }),
      ),
      position: v.pipe(
        v.string(),
        v.description('Where the banner is positioned.'),
        v.metadata({ examples: ['top'] }),
      ),
      show_dismiss_button: v.pipe(
        v.boolean(),
        v.description('Whether the banner should display a dismiss control.'),
        v.metadata({ examples: [true] }),
      ),
      action: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  'The kind of action. One of `url`, `reaction`, `email_collector`, or `product_tour`.',
                ),
                v.metadata({ examples: ['url'] }),
              ),
              label: v.pipe(
                v.nullable(v.string()),
                v.description('For `url` actions, the label shown on the action link or button.'),
                v.metadata({ examples: ['Learn more'] }),
              ),
              target: v.pipe(
                v.nullable(v.string()),
                v.description('For `url` actions, the URL the contact is sent to.'),
                v.metadata({ examples: ['https://www.intercom.com/pricing'] }),
              ),
              reaction_set: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      index: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description("The reaction's position in the set."),
                        v.metadata({ examples: [0] }),
                      ),
                      unicode_emoticon: v.pipe(
                        v.string(),
                        v.description("The reaction's unicode emoji."),
                        v.metadata({ examples: ['👍'] }),
                      ),
                    }),
                  ),
                ),
                v.description('For `reaction` actions, the reactions a contact can choose from.'),
              ),
              tour_id: v.pipe(
                v.nullable(v.string()),
                v.description('For `product_tour` actions, the id of the product tour to launch.'),
                v.metadata({ examples: ['12345'] }),
              ),
              tour_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'For `product_tour` actions, the URL that launches the product tour.',
                ),
                v.metadata({ examples: ['https://app.intercom.com/tours/12345'] }),
              ),
            }),
          ),
        ),
        v.description(
          'The action a contact can take on the banner, or `null` when the banner has\nno action. The fields present depend on `type`:\n`url` (`label`, `target`), `reaction` (`reaction_set`),\n`email_collector`, or `product_tour` (`tour_id`, `tour_url`).\n',
        ),
      ),
      client_targeting: v.pipe(
        v.nullable(v.array(v.object({}))),
        v.description(
          'Reserved for future use. Always `null` in the current version — banners\nthat depend on client-side targeting rules (such as page URL or time on\npage) are not returned by this endpoint.\n',
        ),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The time the contact's view of this banner was created."),
        v.metadata({ examples: [1780580493] }),
      ),
    }),
  ),
  v.description(
    'A banner the contact currently matches, with the content and view identifier needed to display and dismiss it.',
  ),
)

export type Banner = v.InferOutput<typeof BannerSchema>

export const BannerListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `list`."),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(BannerSchema), v.description('An array of banners.')),
    }),
  ),
  v.description('A list of banners a contact currently matches.'),
)

export type BannerList = v.InferOutput<typeof BannerListSchema>

export const BannerDismissSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `banner_dismiss`.",
        ),
        v.metadata({ examples: ['banner_dismiss'] }),
      ),
      view_id: v.pipe(
        v.string(),
        v.description('The id of the dismissed banner view.'),
        v.metadata({ examples: ['645719311'] }),
      ),
      dismissed: v.pipe(
        v.boolean(),
        v.description('Whether the banner view is dismissed.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('The result of dismissing a banner for a contact.'),
)

export type BannerDismiss = v.InferOutput<typeof BannerDismissSchema>

export const ChangeTicketTypeRequestSchema = v.pipe(
  v.object({
    ticket_type_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the new ticket type. Must be in the same category as the current type.',
      ),
      v.metadata({ examples: ['1234'] }),
    ),
    ticket_state_id: v.pipe(
      v.string(),
      v.description('The ID of the ticket state for the new ticket type.'),
      v.metadata({ examples: ['5678'] }),
    ),
    ticket_attributes: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
        ),
        v.metadata({
          examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
        }),
      ),
    ),
  }),
  v.description('You can change the type of a Ticket'),
)

export type ChangeTicketTypeRequest = v.InferOutput<typeof ChangeTicketTypeRequestSchema>

export const CloseConversationRequestSchema = v.pipe(
  v.object({
    message_type: v.pipe(v.literal('close'), v.metadata({ examples: ['close'] })),
    type: v.pipe(v.literal('admin'), v.metadata({ examples: ['admin'] })),
    admin_id: v.pipe(
      v.string(),
      v.description('The id of the admin who is performing the action.'),
      v.metadata({ examples: ['12345'] }),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optionally you can leave a message in the conversation to provide additional context to the user and other teammates.',
        ),
        v.metadata({ examples: [' This conversation is now closed!'] }),
      ),
    ),
    assignee_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `id` of the `admin` or `team` to assign the conversation to when it is closed. Set `0` to unassign it, which clears both the teammate and the team assignee.',
        ),
        v.metadata({ examples: ['4324241'] }),
      ),
    ),
    skip_notifications: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Option to disable notifications when closing a conversation. Available from API version 2.15.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('Payload of the request to close a conversation'),
)

export type CloseConversationRequest = v.InferOutput<typeof CloseConversationRequestSchema>

export const GroupContentSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.nullable(v.literal('group_content')),
          v.description('The type of object - `group_content` .'),
          v.metadata({ examples: ['group_content'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the collection or section.'),
          v.metadata({ examples: ['Collection name'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the collection. Only available for collections.'),
          v.metadata({ examples: [' Collection description'] }),
        ),
      }),
    ),
  ),
  v.description('The Content of a Group.'),
)

export type GroupContent = v.InferOutput<typeof GroupContentSchema>

export const GroupTranslatedContentSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.nullable(v.literal('group_translated_content')),
          v.description('The type of object - group_translated_content.'),
          v.metadata({ examples: ['group_translated_content'] }),
        ),
        ar: v.pipe(GroupContentSchema, v.description('The content of the group in Arabic')),
        bg: v.pipe(GroupContentSchema, v.description('The content of the group in Bulgarian')),
        bs: v.pipe(GroupContentSchema, v.description('The content of the group in Bosnian')),
        ca: v.pipe(GroupContentSchema, v.description('The content of the group in Catalan')),
        cs: v.pipe(GroupContentSchema, v.description('The content of the group in Czech')),
        da: v.pipe(GroupContentSchema, v.description('The content of the group in Danish')),
        de: v.pipe(GroupContentSchema, v.description('The content of the group in German')),
        el: v.pipe(GroupContentSchema, v.description('The content of the group in Greek')),
        en: v.pipe(GroupContentSchema, v.description('The content of the group in English')),
        es: v.pipe(GroupContentSchema, v.description('The content of the group in Spanish')),
        et: v.pipe(GroupContentSchema, v.description('The content of the group in Estonian')),
        fi: v.pipe(GroupContentSchema, v.description('The content of the group in Finnish')),
        fr: v.pipe(GroupContentSchema, v.description('The content of the group in French')),
        he: v.pipe(GroupContentSchema, v.description('The content of the group in Hebrew')),
        hr: v.pipe(GroupContentSchema, v.description('The content of the group in Croatian')),
        hu: v.pipe(GroupContentSchema, v.description('The content of the group in Hungarian')),
        id: v.pipe(GroupContentSchema, v.description('The content of the group in Indonesian')),
        it: v.pipe(GroupContentSchema, v.description('The content of the group in Italian')),
        ja: v.pipe(GroupContentSchema, v.description('The content of the group in Japanese')),
        ko: v.pipe(GroupContentSchema, v.description('The content of the group in Korean')),
        lt: v.pipe(GroupContentSchema, v.description('The content of the group in Lithuanian')),
        lv: v.pipe(GroupContentSchema, v.description('The content of the group in Latvian')),
        mn: v.pipe(GroupContentSchema, v.description('The content of the group in Mongolian')),
        nb: v.pipe(GroupContentSchema, v.description('The content of the group in Norwegian')),
        nl: v.pipe(GroupContentSchema, v.description('The content of the group in Dutch')),
        pl: v.pipe(GroupContentSchema, v.description('The content of the group in Polish')),
        pt: v.pipe(
          GroupContentSchema,
          v.description('The content of the group in Portuguese (Portugal)'),
        ),
        ro: v.pipe(GroupContentSchema, v.description('The content of the group in Romanian')),
        ru: v.pipe(GroupContentSchema, v.description('The content of the group in Russian')),
        sl: v.pipe(GroupContentSchema, v.description('The content of the group in Slovenian')),
        sr: v.pipe(GroupContentSchema, v.description('The content of the group in Serbian')),
        sv: v.pipe(GroupContentSchema, v.description('The content of the group in Swedish')),
        tr: v.pipe(GroupContentSchema, v.description('The content of the group in Turkish')),
        vi: v.pipe(GroupContentSchema, v.description('The content of the group in Vietnamese')),
        'pt-BR': v.pipe(
          GroupContentSchema,
          v.description('The content of the group in Portuguese (Brazil)'),
        ),
        'zh-CN': v.pipe(
          GroupContentSchema,
          v.description('The content of the group in Chinese (China)'),
        ),
        'zh-TW': v.pipe(
          GroupContentSchema,
          v.description('The content of the group in Chinese (Taiwan)'),
        ),
      }),
    ),
  ),
  v.description(
    'The Translated Content of an Group. The keys are the locale codes and the values are the translated content of the Group.',
  ),
)

export type GroupTranslatedContent = v.InferOutput<typeof GroupTranslatedContentSchema>

export const CollectionSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('collection'),
        v.description('The type of object - `collection`.'),
        v.metadata({ examples: ['collection'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the collection which is given by Intercom.'),
        v.metadata({ examples: ['6871119'] }),
      ),
      workspace_id: v.pipe(
        v.string(),
        v.description('The id of the workspace which the collection belongs to.'),
        v.metadata({ examples: ['hfi1bx4l'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
        ),
        v.metadata({ examples: ['Default language name'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The description of the collection. For multilingual help centers, this will be the description of the collection for the default language.',
        ),
        v.metadata({ examples: ['Default language description'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The time when the article was created (seconds). For multilingual articles, this will be the timestamp of creation of the default language's content.",
        ),
        v.metadata({ examples: [1672928359] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The time when the article was last updated (seconds). For multilingual articles, this will be the timestamp of last update of the default language's content.",
        ),
        v.metadata({ examples: [1672928610] }),
      ),
      url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL of the collection. For multilingual help centers, this will be the URL of the collection for the default language.',
        ),
        v.metadata({ examples: ['http://intercom.test/help/collection/name'] }),
      ),
      icon: v.pipe(
        v.nullable(v.string()),
        v.description('The icon of the collection.'),
        v.metadata({ examples: ['book-bookmark'] }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The order of the section in relation to others sections within a collection. Values go from `0` upwards. `0` is the default if there's no order.",
        ),
        v.metadata({ examples: ['1'] }),
      ),
      default_locale: v.pipe(
        v.string(),
        v.description(
          'The default locale of the help center. This field is only returned for multilingual help centers.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
      translated_content: v.nullable(GroupTranslatedContentSchema),
      parent_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the parent collection. If `null` then it is the first level collection.',
        ),
        v.metadata({ examples: ['6871118'] }),
      ),
      help_center_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The id of the help center the collection is in.'),
        v.metadata({ examples: ['123'] }),
      ),
    }),
  ),
  v.description('Collections are top level containers for Articles within the Help Center.'),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const HelpCenterRedirectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the redirect.'),
        v.metadata({ examples: ['26'] }),
      ),
      type: v.pipe(
        v.literal('help_center_redirect'),
        v.description('The type of the object - `help_center_redirect`.'),
        v.metadata({ examples: ['help_center_redirect'] }),
      ),
      from_url: v.pipe(
        v.string(),
        v.description(
          "The source URL that is redirected. This is an absolute URL within the help center's URL space, or a relative path such as `/old-page` for some existing redirects.",
        ),
        v.metadata({ examples: ['http://help-center.test/lovelyhelpcenter/old-page'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description(
          "The locale of the redirect's target. For article targets this is the bound translation's locale, which may differ from the requested locale if no translation exists in that locale.",
        ),
        v.metadata({ examples: ['en'] }),
      ),
      help_center_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the help center the redirect belongs to.'),
        v.metadata({ examples: ['7'] }),
      ),
      target_type: v.pipe(
        v.picklist(['article', 'collection']),
        v.description('The type of the redirect target.'),
        v.metadata({ examples: ['article'] }),
      ),
      target_id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the target article or collection. For article targets this is the Article ID.',
        ),
        v.metadata({ examples: ['11'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the redirect was created as a UTC Unix timestamp.'),
        v.metadata({ examples: [1781619405] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the redirect was last updated as a UTC Unix timestamp.'),
        v.metadata({ examples: [1781619405] }),
      ),
    }),
  ),
  v.description(
    'A redirect maps a source URL (`from_url`) to an article or collection within a\nhelp center, so that links to old or external URLs resolve to live content.\n',
  ),
)

export type HelpCenterRedirect = v.InferOutput<typeof HelpCenterRedirectSchema>

export const HelpCenterRedirectListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of redirects.'),
        v.metadata({ examples: [1] }),
      ),
      data: v.pipe(
        v.array(HelpCenterRedirectSchema),
        v.description('An array of help center redirect objects.'),
      ),
    }),
  ),
  v.description('This will return a list of redirects for the help center.'),
)

export type HelpCenterRedirectList = v.InferOutput<typeof HelpCenterRedirectListSchema>

export const CreateHelpCenterRedirectRequestSchema = v.pipe(
  v.object({
    from_url: v.pipe(
      v.string(),
      v.description(
        "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
      ),
      v.metadata({ examples: ['http://help-center.test/lovelyhelpcenter/old-page'] }),
    ),
    locale: v.pipe(
      v.string(),
      v.description(
        'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
      ),
      v.metadata({ examples: ['en'] }),
    ),
    target_type: v.pipe(
      v.picklist(['article', 'collection']),
      v.description('The type of the redirect target.'),
      v.metadata({ examples: ['article'] }),
    ),
    target_id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the target article or collection. The target must be a member of the help center.',
      ),
      v.metadata({ examples: ['11'] }),
    ),
  }),
  v.description('You can create a help center redirect.'),
)

export type CreateHelpCenterRedirectRequest = v.InferOutput<
  typeof CreateHelpCenterRedirectRequestSchema
>

export const DeletedHelpCenterRedirectObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the redirect which you provided in the URL.'),
        v.metadata({ examples: ['26'] }),
      ),
      object: v.pipe(
        v.literal('help_center_redirect'),
        v.description('The type of object which was deleted. - `help_center_redirect`'),
        v.metadata({ examples: ['help_center_redirect'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the redirect was deleted successfully or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when a redirect is deleted.'),
)

export type DeletedHelpCenterRedirectObject = v.InferOutput<
  typeof DeletedHelpCenterRedirectObjectSchema
>

export const CollectionListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of collections.'),
        v.metadata({ examples: [1] }),
      ),
      data: v.pipe(v.array(CollectionSchema), v.description('An array of collection objects')),
    }),
  ),
  v.description('This will return a list of Collections for the App.'),
)

export type CollectionList = v.InferOutput<typeof CollectionListSchema>

export const BulkCreateContactsRequestSchema = v.pipe(
  v.object({
    contacts: v.pipe(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              external_id: v.pipe(
                v.string(),
                v.description('A unique identifier for the contact which you have defined.'),
                v.metadata({ examples: ['abc123'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description("The contact's email address."),
                v.metadata({ examples: ['joe@example.com'] }),
              ),
              email_verified: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
                ),
                v.metadata({ examples: [true] }),
              ),
              name: v.pipe(
                v.string(),
                v.description("The contact's name."),
                v.metadata({ examples: ['Joe Bloggs'] }),
              ),
              role: v.pipe(
                v.string(),
                v.description(
                  "The contact's role. One of `user` or `lead`. Leads are exempt from the uniqueness check described above.",
                ),
                v.metadata({ examples: ['user'] }),
              ),
              phone: v.pipe(v.string(), v.description("The contact's phone number.")),
              avatar: v.pipe(
                v.string(),
                v.description('An image URL containing the avatar of the contact.'),
                v.metadata({ examples: ['https://www.example.com/avatar_image.jpg'] }),
              ),
              language_override: v.pipe(
                v.string(),
                v.description(
                  'A preferred language setting for the contact, used by the Intercom Messenger.',
                ),
                v.metadata({ examples: ['fr'] }),
              ),
              custom_attributes: v.pipe(
                v.object({}),
                v.description('Custom attributes to set on the contact.'),
              ),
              signed_up_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The time the contact signed up, in Unix timestamp format.'),
              ),
              last_seen_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The time the contact was last seen, in Unix timestamp format.'),
              ),
              owner_id: v.pipe(
                v.string(),
                v.description(
                  'The ID of an admin that has been assigned account ownership of the contact.',
                ),
                v.metadata({ examples: ['321'] }),
              ),
              unsubscribed_from_emails: v.pipe(
                v.boolean(),
                v.description('Whether the contact is unsubscribed from emails.'),
                v.metadata({ examples: [true] }),
              ),
              companies: v.pipe(
                v.array(
                  v.object({
                    company_id: v.pipe(
                      v.string(),
                      v.description('The company ID you have defined for the company.'),
                      v.metadata({ examples: ['6'] }),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The name of the company.'),
                        v.metadata({ examples: ['Blue Sun'] }),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
                ),
              ),
              tags: v.pipe(
                v.partial(
                  v.object({
                    add: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The ID of an existing tag to add to the contact.'),
                            v.metadata({ examples: ['123'] }),
                          ),
                        }),
                      ),
                      v.description('Tags to add to the contact.'),
                    ),
                  }),
                ),
                v.description(
                  'Tags to add to the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact create still applies. Per-tag results are not yet returned in the job status.\n',
                ),
              ),
            }),
          ),
        ),
        v.maxLength(100),
      ),
      v.description('An array of contact objects to create. Maximum 100 contacts per request.'),
    ),
    job: v.optional(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of an existing bulk job to append to.'),
              v.metadata({ examples: ['job_v2_1'] }),
            ),
          }),
        ),
        v.description('Optional. Include to append tasks to an existing job.'),
      ),
    ),
  }),
  v.description('Request body for bulk creating contacts.'),
)

export type BulkCreateContactsRequest = v.InferOutput<typeof BulkCreateContactsRequestSchema>

export const BulkDeleteContactsRequestSchema = v.pipe(
  v.object({
    contacts: v.pipe(
      v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The unique identifier for the contact.'),
              v.metadata({ examples: ['abc123'] }),
            ),
          }),
        ),
        v.maxLength(1000),
      ),
      v.description(
        'An array of contacts to delete, each identified by `id`. Maximum 1,000 contacts per request.',
      ),
    ),
    job: v.optional(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of an existing bulk job to append to.'),
              v.metadata({ examples: ['job_v2_1'] }),
            ),
          }),
        ),
        v.description('Optional. Include to append tasks to an existing job.'),
      ),
    ),
  }),
  v.description('Request body for permanently bulk deleting contacts.'),
)

export type BulkDeleteContactsRequest = v.InferOutput<typeof BulkDeleteContactsRequestSchema>

export const BulkUpdateContactsRequestSchema = v.pipe(
  v.object({
    contacts: v.pipe(
      v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The unique identifier for the contact.'),
              v.metadata({ examples: ['abc123'] }),
            ),
            external_id: v.optional(
              v.pipe(
                v.string(),
                v.description('A unique identifier for the contact which you have defined.'),
                v.metadata({ examples: ['abc123'] }),
              ),
            ),
            email: v.optional(
              v.pipe(
                v.string(),
                v.description("The contact's email address."),
                v.metadata({ examples: ['joe@example.com'] }),
              ),
            ),
            email_verified: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description("The contact's name."),
                v.metadata({ examples: ['Joe Bloggs'] }),
              ),
            ),
            phone: v.optional(v.pipe(v.string(), v.description("The contact's phone number."))),
            avatar: v.optional(
              v.pipe(
                v.string(),
                v.description('An image URL containing the avatar of the contact.'),
                v.metadata({ examples: ['https://www.example.com/avatar_image.jpg'] }),
              ),
            ),
            owner_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ID of an admin that has been assigned account ownership of the contact.',
                ),
                v.metadata({ examples: ['321'] }),
              ),
            ),
            unsubscribed_from_emails: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether the contact is unsubscribed from emails.'),
                v.metadata({ examples: [true] }),
              ),
            ),
            language_override: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A preferred language setting for the contact, used by the Intercom Messenger.',
                ),
                v.metadata({ examples: ['fr'] }),
              ),
            ),
            custom_attributes: v.optional(
              v.pipe(v.object({}), v.description('Custom attributes to update on the contact.')),
            ),
            companies: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    company_id: v.pipe(
                      v.string(),
                      v.description('The company ID you have defined for the company.'),
                      v.metadata({ examples: ['6'] }),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The name of the company.'),
                        v.metadata({ examples: ['Blue Sun'] }),
                      ),
                    ),
                    remove: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Set to true to detach this company from the contact instead of attaching it.',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                    ),
                  }),
                ),
                v.description(
                  'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
                ),
              ),
            ),
            tags: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    add: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The ID of an existing tag to add to the contact.'),
                            v.metadata({ examples: ['123'] }),
                          ),
                        }),
                      ),
                      v.description('Tags to add to the contact.'),
                    ),
                    remove: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The ID of an existing tag to remove from the contact.'),
                            v.metadata({ examples: ['789'] }),
                          ),
                        }),
                      ),
                      v.description('Tags to remove from the contact.'),
                    ),
                  }),
                ),
                v.description(
                  'Tags to add to or remove from the contact. Each tag is identified by its `id`, which must be a positive integer for a tag that already exists in your workspace. Tag application is best-effort: unknown tag IDs are skipped while the rest of the contact update still applies. Per-tag results are not yet returned in the job status.\n',
                ),
              ),
            ),
          }),
        ),
        v.maxLength(100),
      ),
      v.description(
        'An array of contact objects to update. Each must include an `id` and the fields to update. Maximum 100 contacts per request.',
      ),
    ),
    job: v.optional(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of an existing bulk job to append to.'),
              v.metadata({ examples: ['job_v2_1'] }),
            ),
          }),
        ),
        v.description('Optional. Include to append tasks to an existing job.'),
      ),
    ),
  }),
  v.description('Request body for bulk updating contacts.'),
)

export type BulkUpdateContactsRequest = v.InferOutput<typeof BulkUpdateContactsRequestSchema>

export const TagBasicSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description('value is "tag"'), v.metadata({ examples: ['tag'] })),
      id: v.pipe(
        v.string(),
        v.description('The id of the tag'),
        v.metadata({ examples: ['123456'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the tag'),
        v.metadata({ examples: ['Test tag'] }),
      ),
    }),
  ),
  v.description(
    'A tag allows you to label your contacts, companies, and conversations and list them using that tag.',
  ),
)

export type TagBasic = v.InferOutput<typeof TagBasicSchema>

export const SegmentSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('segment'),
        v.description('The type of object.'),
        v.metadata({ examples: ['segment'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier representing the segment.'),
        v.metadata({ examples: ['56203d253cba154d39010062'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the segment.'),
        v.metadata({ examples: ['Active'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the segment was created.'),
        v.metadata({ examples: [1394621988] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the segment was updated.'),
        v.metadata({ examples: [1394622004] }),
      ),
      person_type: v.pipe(
        v.picklist(['contact', 'user']),
        v.description('Type of the contact: contact (lead) or user.'),
        v.metadata({ examples: ['contact'] }),
      ),
      count: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The number of items in the user segment. It's returned when the request has `include_count` with a value. A company segment only gets a count when a contact segment has the same name, and it shows that segment's count.",
        ),
        v.metadata({ examples: [3] }),
      ),
    }),
  ),
  v.description('A segment is a group of your contacts defined by the rules that you set.'),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const CompanyNoteSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `note`."),
        v.metadata({ examples: ['note'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the note.'),
        v.metadata({ examples: ['17495962'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The relative URL of the note.'),
        v.metadata({ examples: ['/notes/17495962'] }),
      ),
      body: v.pipe(
        v.string(),
        v.description('The body text of the note.'),
        v.metadata({ examples: ['<p>Text for the note.</p>'] }),
      ),
    }),
  ),
  v.description(
    "A note as it appears inside a company's `notes` list. Fetch the full note with the retrieve note endpoint.",
  ),
)

export type CompanyNote = v.InferOutput<typeof CompanyNoteSchema>

export const CompanySchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('company'),
        v.description('Value is `company`'),
        v.metadata({ examples: ['company'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The Intercom defined id representing the company.'),
        v.metadata({ examples: ['531ee472cce572a6ec000006'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the company. Returned HTML-escaped, for example `&` as `&amp;`.',
        ),
        v.metadata({ examples: ['Blue Sun'] }),
      ),
      app_id: v.pipe(
        v.string(),
        v.description('The Intercom defined code of the workspace the company is associated to.'),
        v.metadata({ examples: ['ecahpwf5'] }),
      ),
      plan: v.partial(
        v.object({
          type: v.pipe(
            v.string(),
            v.description('Value is always "plan"'),
            v.metadata({ examples: ['plan'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The id of the plan'),
            v.metadata({ examples: ['269315'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the plan'),
            v.metadata({ examples: ['Pro'] }),
          ),
        }),
      ),
      company_id: v.pipe(
        v.string(),
        v.description(
          'The company id you have defined for the company. Returned HTML-escaped, for example `&` as `&amp;`.',
        ),
        v.metadata({ examples: ['6'] }),
      ),
      remote_created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the company was created by you.'),
        v.metadata({ examples: [1663597223] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the company was added in Intercom.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The last time the company was updated.'),
        v.metadata({ examples: [1663597223] }),
      ),
      last_request_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the company last recorded making a request.'),
        v.metadata({ examples: [1663597223] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of employees in the company.'),
        v.metadata({ examples: [100] }),
      ),
      website: v.pipe(
        v.string(),
        v.description('The URL for the company website.'),
        v.metadata({ examples: ['https://www.intercom.com'] }),
      ),
      industry: v.pipe(
        v.string(),
        v.description('The industry that the company operates in.'),
        v.metadata({ examples: ['Software'] }),
      ),
      monthly_spend: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How much revenue the company generates for your business.'),
        v.metadata({ examples: [100] }),
      ),
      session_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many sessions the company has recorded.'),
        v.metadata({ examples: [100] }),
      ),
      user_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of users in the company.'),
        v.metadata({ examples: [100] }),
      ),
      custom_attributes: v.pipe(
        v.record(
          v.string(),
          v.union([
            v.nullable(v.string()),
            v.pipe(v.number(), v.integer()),
            v.number(),
            v.boolean(),
          ]),
        ),
        v.description('The custom attributes you have set on the company.'),
        v.metadata({ examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }] }),
      ),
      tags: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('tag.list'), v.description('The type of the object')),
            tags: v.array(TagBasicSchema),
          }),
        ),
        v.description('The list of tags associated with the company'),
      ),
      segments: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('segment.list'), v.description('The type of the object')),
            segments: v.array(SegmentSchema),
          }),
        ),
        v.description(
          "Always returned empty. Fetch a company's segments with the list attached segments endpoint.",
        ),
      ),
      notes: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('note.list'), v.description('The type of the object')),
            data: v.pipe(
              v.array(CompanyNoteSchema),
              v.description('The notes on the company, newest first.'),
            ),
            url: v.pipe(
              v.string(),
              v.description("The relative URL of the company's notes."),
              v.metadata({ examples: ['/companies/531ee472cce572a6ec000006/notes'] }),
            ),
            total_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of notes in `data`.'),
              v.metadata({ examples: [1] }),
            ),
            has_more: v.pipe(
              v.boolean(),
              v.description('Always `false`. Every note on the company is returned in `data`.'),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('The list of notes associated with the company'),
      ),
    }),
  ),
  v.description(
    'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
  ),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const ContactTagsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(AddressableListSchema),
          v.description('This object represents the tags attached to a contact.'),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('url to get more tag resources for this contact'),
          v.metadata({ examples: ['/contacts/5ba682d23d7cf92bef87bfd4/tags'] }),
        ),
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Int representing the total number of tags attached to this contact'),
          v.metadata({ examples: [100] }),
        ),
        has_more: v.pipe(
          v.boolean(),
          v.description(
            "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ),
  v.description(
    'An object containing tags meta data about the tags that a contact has. Up to 10 will be displayed here. Use the url to get more.',
  ),
)

export type ContactTags = v.InferOutput<typeof ContactTagsSchema>

export const ContactNotesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(AddressableListSchema),
        v.description('This object represents the notes attached to a contact.'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Url to get more company resources for this contact'),
        v.metadata({ examples: ['/contacts/5ba682d23d7cf92bef87bfd4/notes'] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Int representing the total number of companyies attached to this contact'),
        v.metadata({ examples: [100] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description(
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'An object containing notes meta data about the notes that a contact has. Up to 10 will be displayed here. Use the url to get more.',
  ),
)

export type ContactNotes = v.InferOutput<typeof ContactNotesSchema>

export const CompanyDataSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the company which is given by Intercom.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
      ),
      type: v.pipe(
        v.literal('company'),
        v.description('The type of the object. Always company.'),
        v.metadata({ examples: ['company'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The relative URL of the company.'),
        v.metadata({ examples: ['/companies/5ba682d23d7cf92bef87bfd4'] }),
      ),
    }),
  ),
  v.description('An object containing data about the companies that a contact is associated with.'),
)

export type CompanyData = v.InferOutput<typeof CompanyDataSchema>

export const ContactCompaniesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(CompanyDataSchema),
        v.description('An array of company data objects attached to the contact.'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Url to get more company resources for this contact'),
        v.metadata({ examples: ['/contacts/5ba682d23d7cf92bef87bfd4/companies'] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Integer representing the total number of companies attached to this contact',
        ),
        v.metadata({ examples: [100] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description(
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'An object with metadata about companies attached to a contact . Up to 10 will be displayed here. Use the url to get more.',
  ),
)

export type ContactCompanies = v.InferOutput<typeof ContactCompaniesSchema>

export const ContactLocationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.nullable(v.string()),
        v.description('Always location'),
        v.metadata({ examples: ['location'] }),
      ),
      country: v.pipe(
        v.nullable(v.string()),
        v.description('The country that the contact is located in'),
        v.metadata({ examples: ['Ireland'] }),
      ),
      region: v.pipe(
        v.nullable(v.string()),
        v.description('The overal region that the contact is located in'),
        v.metadata({ examples: ['Dublin'] }),
      ),
      city: v.pipe(
        v.nullable(v.string()),
        v.description('The city that the contact is located in'),
        v.metadata({ examples: ['Dublin'] }),
      ),
      country_code: v.pipe(
        v.nullable(v.string()),
        v.description('The ISO 3166-1 alpha-3 code of the country that the contact is located in'),
        v.metadata({ examples: ['IRL'] }),
      ),
      continent_code: v.pipe(
        v.nullable(v.string()),
        v.description('The code of the continent that the contact is located in'),
        v.metadata({ examples: ['EU'] }),
      ),
    }),
  ),
  v.description('An object containing location meta data about a Intercom contact.'),
)

export type ContactLocation = v.InferOutput<typeof ContactLocationSchema>

export const SocialProfileSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('value is "social_profile"'),
        v.metadata({ examples: ['social_profile'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the Social media profile'),
        v.metadata({ examples: ['Facebook'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The name of the Social media profile'),
        v.metadata({ examples: ['http://twitter.com/th1sland'] }),
      ),
    }),
  ),
  v.description(
    'A Social Profile allows you to label your contacts, companies, and conversations and list them using that Social Profile.',
  ),
)

export type SocialProfile = v.InferOutput<typeof SocialProfileSchema>

export const ContactSocialProfilesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(SocialProfileSchema),
        v.description('A list of social profiles objects associated with the contact.'),
      ),
    }),
  ),
  v.description('An object containing social profiles that a contact has.'),
)

export type ContactSocialProfiles = v.InferOutput<typeof ContactSocialProfilesSchema>

export const ContactSubscriptionTypesSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(AddressableListSchema),
        v.description('This object represents the subscriptions attached to a contact.'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Url to get more subscription type resources for this contact'),
        v.metadata({ examples: ['/contacts/5ba682d23d7cf92bef87bfd4/subscriptions'] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Int representing the total number of subscription types attached to this contact',
        ),
        v.metadata({ examples: [100] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description(
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'An object containing Subscription Types meta data about the SubscriptionTypes that a contact has.',
  ),
)

export type ContactSubscriptionTypes = v.InferOutput<typeof ContactSubscriptionTypesSchema>

export const MergeHistoryItemSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['merge_history'] }),
      ),
      source_contact_id: v.pipe(
        v.string(),
        v.description('The Intercom ID of the contact that was merged into this contact.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd3'] }),
      ),
      source_contact_role: v.pipe(
        v.picklist(['lead', 'user']),
        v.description('The role of the contact that was merged in.'),
        v.metadata({ examples: ['lead'] }),
      ),
      merged_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('(Unix timestamp in seconds) The time when the merge occurred.'),
        v.metadata({ examples: [1571672154] }),
      ),
    }),
  ),
  v.description('A record of a contact that was merged into another contact.'),
)

export type MergeHistoryItem = v.InferOutput<typeof MergeHistoryItemSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of object.'),
        v.metadata({ examples: ['contact'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact which is given by Intercom.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
      ),
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description('The unique identifier for the contact which is provided by the Client.'),
        v.metadata({ examples: ['f3b87a2e09d514c6c2e79b9a'] }),
      ),
      workspace_id: v.pipe(
        v.string(),
        v.description('The id of the workspace which the contact belongs to.'),
        v.metadata({ examples: ['ecahpwf5'] }),
      ),
      role: v.pipe(
        v.string(),
        v.description('The role of the contact.'),
        v.metadata({ examples: ['user'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description("The contact's email."),
        v.metadata({ examples: ['joe@example.com'] }),
      ),
      email_domain: v.pipe(
        v.string(),
        v.description("The contact's email domain."),
        v.metadata({ examples: ['example.com'] }),
      ),
      email_verified: v.pipe(
        v.boolean(),
        v.description(
          "Whether the contact has proved they own their current email address. `true` only when this address was marked verified through the Contacts API (`email_verified: true` on create or update) and has not changed since; it becomes `false` again if the contact's email changes, until the new address is verified. Intercom reuses a lead with a verified email when it later matches an inbound email, or an outbound conversation or ticket, to that address, instead of creating a new lead. In List contacts and Search contacts responses it is left out only if the contact can't be loaded, for example when it is deleted while the request runs.",
        ),
        v.metadata({ examples: [true] }),
      ),
      phone: v.pipe(
        v.nullable(v.string()),
        v.description('The contacts phone.'),
        v.metadata({ examples: ['+1123456789'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The contacts name.'),
        v.metadata({ examples: ['John Doe'] }),
      ),
      owner_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of an admin that has been assigned account ownership of the contact.',
        ),
        v.metadata({ examples: ['321'] }),
      ),
      has_hard_bounced: v.pipe(
        v.boolean(),
        v.description('Whether the contact has had an email sent to them hard bounce.'),
        v.metadata({ examples: [true] }),
      ),
      marked_email_as_spam: v.pipe(
        v.boolean(),
        v.description('Whether the contact has marked an email sent to them as spam.'),
        v.metadata({ examples: [true] }),
      ),
      unsubscribed_from_emails: v.pipe(
        v.boolean(),
        v.description('Whether the contact is unsubscribed from emails.'),
        v.metadata({ examples: [true] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('(Unix timestamp in seconds) The time when the contact was created.'),
        v.metadata({ examples: [1571672154] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('(Unix timestamp in seconds) The time when the contact was last updated.'),
        v.metadata({ examples: [1571672154] }),
      ),
      signed_up_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '(Unix timestamp in seconds) The time specified for when a contact signed up.',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      last_seen_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      last_replied_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('(Unix timestamp in seconds) The time when the contact last messaged in.'),
        v.metadata({ examples: [1571672154] }),
      ),
      last_contacted_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('(Unix timestamp in seconds) The time when the contact was last messaged.'),
        v.metadata({ examples: [1571672154] }),
      ),
      last_email_opened_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '(Unix timestamp in seconds) The time when the contact last opened an email.',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      last_email_clicked_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '(Unix timestamp in seconds) The time when the contact last clicked a link in an email.',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      language_override: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
      browser: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the browser which the contact is using.'),
        v.metadata({ examples: ['Chrome'] }),
      ),
      browser_version: v.pipe(
        v.nullable(v.string()),
        v.description('The version of the browser which the contact is using.'),
        v.metadata({ examples: ['80.0.3987.132'] }),
      ),
      browser_language: v.pipe(
        v.nullable(v.string()),
        v.description('The language set by the browser which the contact is using.'),
        v.metadata({ examples: ['en-US'] }),
      ),
      os: v.pipe(
        v.nullable(v.string()),
        v.description('The operating system which the contact is using.'),
        v.metadata({ examples: ['Mac OS X'] }),
      ),
      android_app_name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the Android app which the contact is using.'),
        v.metadata({ examples: ['Intercom'] }),
      ),
      android_app_version: v.pipe(
        v.nullable(v.string()),
        v.description('The version of the Android app which the contact is using.'),
        v.metadata({ examples: ['5.0.0'] }),
      ),
      android_device: v.pipe(
        v.nullable(v.string()),
        v.description('The Android device which the contact is using.'),
        v.metadata({ examples: ['Pixel 3'] }),
      ),
      android_os_version: v.pipe(
        v.nullable(v.string()),
        v.description('The version of the Android OS which the contact is using.'),
        v.metadata({ examples: ['10'] }),
      ),
      android_sdk_version: v.pipe(
        v.nullable(v.string()),
        v.description('The version of the Android SDK which the contact is using.'),
        v.metadata({ examples: ['28'] }),
      ),
      android_last_seen_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '(Unix timestamp in seconds) The time when the contact was last seen on an Android device.',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      ios_app_name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the iOS app which the contact is using.'),
        v.metadata({ examples: ['Intercom'] }),
      ),
      ios_app_version: v.pipe(
        v.nullable(v.string()),
        v.description('The version of the iOS app which the contact is using.'),
        v.metadata({ examples: ['5.0.0'] }),
      ),
      ios_device: v.pipe(
        v.nullable(v.string()),
        v.description('The iOS device which the contact is using.'),
        v.metadata({ examples: ['iPhone 11'] }),
      ),
      ios_os_version: v.pipe(
        v.nullable(v.string()),
        v.description('The version of iOS which the contact is using.'),
        v.metadata({ examples: ['13.3.1'] }),
      ),
      ios_sdk_version: v.pipe(
        v.nullable(v.string()),
        v.description('The version of the iOS SDK which the contact is using.'),
        v.metadata({ examples: ['13.3.1'] }),
      ),
      ios_last_seen_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('(Unix timestamp in seconds) The last time the contact used the iOS app.'),
        v.metadata({ examples: [1571672154] }),
      ),
      custom_attributes: v.pipe(
        v.object({}),
        v.description('The custom attributes which are set for the contact.'),
      ),
      avatar: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('An image URL containing the avatar of a contact.'),
        v.metadata({ examples: ['https://example.org/128Wash.jpg'] }),
      ),
      tags: ContactTagsSchema,
      notes: ContactNotesSchema,
      companies: ContactCompaniesSchema,
      location: ContactLocationSchema,
      social_profiles: ContactSocialProfilesSchema,
      opted_out_subscription_types: ContactSubscriptionTypesSchema,
      opted_in_subscription_types: ContactSubscriptionTypesSchema,
      utm_campaign: v.pipe(
        v.nullable(v.string()),
        v.description('The `utm_campaign` value recorded for the contact.'),
        v.metadata({ examples: ['spring_launch'] }),
      ),
      utm_content: v.pipe(
        v.nullable(v.string()),
        v.description('The `utm_content` value recorded for the contact.'),
        v.metadata({ examples: ['banner_ad'] }),
      ),
      utm_medium: v.pipe(
        v.nullable(v.string()),
        v.description('The `utm_medium` value recorded for the contact.'),
        v.metadata({ examples: ['email'] }),
      ),
      utm_source: v.pipe(
        v.nullable(v.string()),
        v.description('The `utm_source` value recorded for the contact.'),
        v.metadata({ examples: ['newsletter'] }),
      ),
      utm_term: v.pipe(
        v.nullable(v.string()),
        v.description('The `utm_term` value recorded for the contact.'),
        v.metadata({ examples: ['support_software'] }),
      ),
      referrer: v.pipe(
        v.nullable(v.string()),
        v.description('The URL of the page the contact came from, as recorded by the Messenger.'),
        v.metadata({ examples: ['https://example.com/pricing'] }),
      ),
      sms_consent: v.pipe(
        v.boolean(),
        v.description('Whether the contact has consented to receive SMS messages.'),
        v.metadata({ examples: [false] }),
      ),
      unsubscribed_from_sms: v.pipe(
        v.boolean(),
        v.description('Whether the contact is unsubscribed from SMS messages.'),
        v.metadata({ examples: [false] }),
      ),
      enabled_push_messaging: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the contact has a mobile device registered to receive push messages.',
        ),
        v.metadata({ examples: [true] }),
      ),
      merge_history: v.pipe(
        v.nullable(v.array(MergeHistoryItemSchema)),
        v.description(
          'A list of contacts that were merged into this contact, most recent first, capped at 10. Only included in the response when `include_merge_history=true` is passed as a query parameter.',
        ),
      ),
    }),
  ),
  v.description('Contacts represent your leads and users in Intercom.'),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const CursorPagesSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('pages'),
          v.description('the type of object `pages`.'),
          v.metadata({ examples: ['pages'] }),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The current page'),
          v.metadata({ examples: [1] }),
        ),
        next: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                page: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of the next page'),
                  v.metadata({ examples: [2] }),
                ),
                starting_after: v.pipe(
                  v.string(),
                  v.description(
                    'The cursor to send in the next request to get the next page of results.',
                  ),
                  v.metadata({ examples: ['your-cursor-from-response'] }),
                ),
              }),
            ),
          ),
          v.description(
            'Fetch the next page by sending this `starting_after` cursor. Omitted on the last page.',
          ),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of results per page'),
          v.metadata({ examples: [2] }),
        ),
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of pages'),
          v.metadata({ examples: [13] }),
        ),
      }),
    ),
  ),
  v.description(
    'Cursor-based pagination is a technique used in the Intercom API to navigate through large amounts of data.\nA "cursor" or pointer is used to keep track of the current position in the result set, allowing the API to return the data in small chunks or "pages" as needed.\n',
  ),
)

export type CursorPages = v.InferOutput<typeof CursorPagesSchema>

export const CompanyAttachedContactsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object - `list`'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(ContactSchema), v.description('An array containing Contact Objects')),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of contacts'),
        v.metadata({ examples: [100] }),
      ),
      pages: CursorPagesSchema,
    }),
  ),
  v.description('A list of Contact Objects'),
)

export type CompanyAttachedContacts = v.InferOutput<typeof CompanyAttachedContactsSchema>

export const CompanyAttachedSegmentsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object - `list`'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(SegmentSchema), v.description('An array containing Segment Objects')),
    }),
  ),
  v.description('A list of Segment Objects'),
)

export type CompanyAttachedSegments = v.InferOutput<typeof CompanyAttachedSegmentsSchema>

export const CompanyListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of companies.'),
        v.metadata({ examples: [100] }),
      ),
      data: v.pipe(v.array(CompanySchema), v.description('An array containing Company Objects.')),
    }),
  ),
  v.description(
    'This will return a list of companies for the App. On the last page, `pages.next` is `null`.',
  ),
)

export type CompanyList = v.InferOutput<typeof CompanyListSchema>

export const CompanySearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: CursorPagesSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of companies.'),
        v.metadata({ examples: [100] }),
      ),
      data: v.pipe(v.array(CompanySchema), v.description('An array containing Company Objects.')),
    }),
  ),
  v.description('This will return a list of companies matching a search query.'),
)

export type CompanySearchResponse = v.InferOutput<typeof CompanySearchResponseSchema>

export const CompanyScrollSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('list'),
          v.description('The type of object - `list`'),
          v.metadata({ examples: ['list'] }),
        ),
        data: v.array(CompanySchema),
        pages: v.pipe(
          v.nullable(v.object({})),
          v.description('Always `null`. Page through a scroll with `scroll_param` instead.'),
        ),
        total_count: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Always `null`. The scroll endpoint does not count the companies it returns.',
          ),
        ),
        scroll_param: v.pipe(
          v.string(),
          v.description(
            'The scroll parameter to use in the next request to fetch the next page of results.',
          ),
          v.metadata({ examples: ['25b649f7-4d33-4ef6-88f5-60e5b8244309'] }),
        ),
      }),
    ),
  ),
  v.description(
    'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
  ),
)

export type CompanyScroll = v.InferOutput<typeof CompanyScrollSchema>

export const CompanyUserListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('user.list'),
        v.description('The type of object - `user.list`.'),
        v.metadata({ examples: ['user.list'] }),
      ),
      users: v.pipe(
        v.array(v.object({})),
        v.description('The contacts attached to the company, in the legacy user format.'),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of contacts attached to the company.'),
        v.metadata({ examples: [1] }),
      ),
      limited: v.pipe(
        v.boolean(),
        v.description('Always `false` for this list.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description(
    'The contacts attached to one company, returned when `type` is `user` or `users` and the request names a single company. Contacts are in the legacy user format. On the last page, `pages.next` is `null`.',
  ),
)

export type CompanyUserList = v.InferOutput<typeof CompanyUserListSchema>

export const ContactAttachedCompaniesSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(CompanySchema), v.description('An array containing Company Objects')),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of companies associated to this contact'),
        v.metadata({ examples: [100] }),
      ),
      pages: PagesLinkSchema,
    }),
  ),
  v.description('A list of Company Objects'),
)

export type ContactAttachedCompanies = v.InferOutput<typeof ContactAttachedCompaniesSchema>

export const ContactReferenceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('contact'),
        v.description('always contact'),
        v.metadata({ examples: ['contact'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact which is given by Intercom.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
      ),
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description('The unique identifier for the contact which is provided by the Client.'),
        v.metadata({ examples: ['70'] }),
      ),
    }),
  ),
  v.description('reference to contact object'),
)

export type ContactReference = v.InferOutput<typeof ContactReferenceSchema>

export const ContactDeletedSchema = v.pipe(
  ContactReferenceSchema,
  v.description('deleted contact object'),
)

export type ContactDeleted = v.InferOutput<typeof ContactDeletedSchema>

export const ContactActivitySchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('contact_activity'),
        v.description('Always contact_activity'),
        v.metadata({ examples: ['contact_activity'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the activity event.'),
        v.metadata({ examples: ['1717000000000.0000a1'] }),
      ),
      event_type: v.pipe(
        v.picklist([
          'contact.created',
          'contact.role_updated',
          'contact.deleted',
          'contact.merged',
          'contact.merge_failed',
        ]),
        v.description('The type of activity event.'),
        v.metadata({ examples: ['contact.created'] }),
      ),
      contact_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact the event relates to.'),
        v.metadata({ examples: ['6329bd9ffe4e2e91dc5d6a1e'] }),
      ),
      external_id: v.pipe(
        v.string(),
        v.description('The external identifier of the contact. Omitted when not set.'),
        v.metadata({ examples: ['user-42'] }),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'The role of the contact at the time of the event, either user, lead, or visitor. Omitted when not recorded.',
        ),
        v.metadata({ examples: ['user'] }),
      ),
      merge_source_id: v.pipe(
        v.string(),
        v.description(
          'For merge events, the identifier of the contact that was merged away. Omitted on other events.',
        ),
        v.metadata({ examples: ['5f7f0d217c3f2e001a4e8b12'] }),
      ),
      merge_target_id: v.pipe(
        v.string(),
        v.description(
          'For merge events, the identifier of the contact that was merged into. Omitted on other events.',
        ),
        v.metadata({ examples: ['6329bd9ffe4e2e91dc5d6a1e'] }),
      ),
      failure_reason: v.pipe(
        v.string(),
        v.description(
          'For failed events, the reason the activity did not succeed. Omitted on other events.',
        ),
        v.metadata({ examples: ['duplicate_external_id'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the activity event occurred, as a Unix timestamp in seconds.'),
        v.metadata({ examples: [1717000000] }),
      ),
    }),
  ),
  v.description(
    'An activity event that occurred for a contact, such as creation, merge, or deletion.',
  ),
)

export type ContactActivity = v.InferOutput<typeof ContactActivitySchema>

export const ContactActivityListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('Always list'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(ContactActivitySchema),
        v.description('The list of contact activity objects.'),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
            per_page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of results per page.'),
              v.metadata({ examples: [10] }),
            ),
            next: v.pipe(
              v.partial(
                v.object({
                  starting_after: v.pipe(
                    v.string(),
                    v.description('The cursor value to use for the next page.'),
                    v.metadata({ examples: ['1717000000000.0000a1'] }),
                  ),
                }),
              ),
              v.description('Cursor for the next page of results. Omitted on the last page.'),
            ),
          }),
        ),
        v.description('Pagination information.'),
      ),
    }),
  ),
  v.description('A paginated list of contact activity events.'),
)

export type ContactActivityList = v.InferOutput<typeof ContactActivityListSchema>

export const ContactListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('Always list'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(ContactSchema), v.description('The list of contact objects')),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of objects.'),
        v.metadata({ examples: [100] }),
      ),
      pages: CursorPagesSchema,
    }),
  ),
  v.description('Contacts are your users in Intercom.'),
)

export type ContactList = v.InferOutput<typeof ContactListSchema>

export const ContactsBulkJobSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the bulk job.'),
        v.metadata({ examples: ['job_v2_1'] }),
      ),
      type: v.pipe(
        v.literal('contacts.bulk.job'),
        v.description('The type of the object.'),
        v.metadata({ examples: ['contacts.bulk.job'] }),
      ),
      state: v.pipe(
        v.picklist(['running', 'completed', 'completed_with_errors']),
        v.description('The current state of the job.'),
        v.metadata({ examples: ['running'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the job was created as a Unix timestamp.'),
        v.metadata({ examples: [1713360000] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the job was last updated as a Unix timestamp.'),
        v.metadata({ examples: [1713360060] }),
      ),
      completed_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The time the most recent task completed as a Unix timestamp. Set as soon as any task completes, so check `state` to know whether the whole job has finished. Null until a task completes.',
        ),
        v.metadata({ examples: [1713360120] }),
      ),
      tasks: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The unique identifier for the task.'),
                v.metadata({ examples: ['task_v2_1'] }),
              ),
              item_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of items in this task.'),
                v.metadata({ examples: [3] }),
              ),
              state: v.pipe(
                v.picklist(['pending', 'running', 'completed', 'completed_with_errors']),
                v.description('The current state of the task.'),
                v.metadata({ examples: ['pending'] }),
              ),
              created_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The time the task was created as a Unix timestamp.'),
                v.metadata({ examples: [1713360000] }),
              ),
              started_at: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The time the task started as a Unix timestamp. Null if not yet started.',
                ),
                v.metadata({ examples: [1713360060] }),
              ),
              completed_at: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The time the task completed as a Unix timestamp. Null if not yet completed.',
                ),
                v.metadata({ examples: [1713360120] }),
              ),
            }),
          ),
        ),
        v.description('The tasks that make up this bulk job.'),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL to check the job status.'),
        v.metadata({ examples: ['https://api.intercom.io/contacts/bulk/job_v2_1'] }),
      ),
    }),
  ),
  v.description(
    'A bulk job for updating contacts asynchronously. Track the job status using the `state` field.',
  ),
)

export type ContactsBulkJob = v.InferOutput<typeof ContactsBulkJobSchema>

export const ContactReplyBaseRequestSchema = v.object({
  message_type: v.literal('comment'),
  type: v.literal('user'),
  body: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The text body of the comment. Required unless the reply includes attachments. Always required when replying to a ticket.',
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The time the reply was created. If not provided, the current time will be used.',
      ),
      v.metadata({ examples: [1590000000] }),
    ),
  ),
  attachment_urls: v.optional(
    v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.url())), v.maxLength(10)),
      v.description(
        'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      ),
    ),
  ),
  reply_options: v.optional(
    v.pipe(
      v.array(
        v.object({
          text: v.pipe(v.string(), v.description('The text of the chosen reply option.')),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique identifier for the quick reply option selected.'),
          ),
        }),
      ),
      v.description(
        'The quick reply selection the contact wishes to respond with. These map to buttons displayed in the Messenger UI if sent by a bot, or the reply options sent by an Admin via the API.',
      ),
    ),
  ),
})

export type ContactReplyBaseRequest = v.InferOutput<typeof ContactReplyBaseRequestSchema>

export const ContactReplyIntercomUserIdRequestSchema = v.pipe(
  ContactReplyBaseRequestSchema,
  v.description(
    'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
  ),
)

export type ContactReplyIntercomUserIdRequest = v.InferOutput<
  typeof ContactReplyIntercomUserIdRequestSchema
>

export const ContactReplyEmailRequestSchema = v.pipe(
  ContactReplyBaseRequestSchema,
  v.description('Payload of the request to reply on behalf of a contact using their `email`'),
)

export type ContactReplyEmailRequest = v.InferOutput<typeof ContactReplyEmailRequestSchema>

export const ContactReplyUserIdRequestSchema = v.pipe(
  ContactReplyBaseRequestSchema,
  v.description('Payload of the request to reply on behalf of a contact using their `user_id`'),
)

export type ContactReplyUserIdRequest = v.InferOutput<typeof ContactReplyUserIdRequestSchema>

export const ContactReplyConversationRequestSchema = v.union([
  ContactReplyIntercomUserIdRequestSchema,
  ContactReplyEmailRequestSchema,
  ContactReplyUserIdRequestSchema,
])

export type ContactReplyConversationRequest = v.InferOutput<
  typeof ContactReplyConversationRequestSchema
>

export const ContactReplyTicketEmailRequestSchema = v.pipe(
  ContactReplyBaseRequestSchema,
  v.description('Payload of the request to reply on behalf of a contact using their `email`'),
)

export type ContactReplyTicketEmailRequest = v.InferOutput<
  typeof ContactReplyTicketEmailRequestSchema
>

export const ContactReplyTicketIntercomUserIdRequestSchema = v.pipe(
  ContactReplyBaseRequestSchema,
  v.description(
    'Payload of the request to reply on behalf of a contact using their `intercom_user_id`',
  ),
)

export type ContactReplyTicketIntercomUserIdRequest = v.InferOutput<
  typeof ContactReplyTicketIntercomUserIdRequestSchema
>

export const ContactReplyTicketUserIdRequestSchema = v.pipe(
  ContactReplyBaseRequestSchema,
  v.description('Payload of the request to reply on behalf of a contact using their `user_id`'),
)

export type ContactReplyTicketUserIdRequest = v.InferOutput<
  typeof ContactReplyTicketUserIdRequestSchema
>

export const ContactReplyTicketRequestSchema = v.union([
  ContactReplyTicketIntercomUserIdRequestSchema,
  ContactReplyTicketUserIdRequestSchema,
  ContactReplyTicketEmailRequestSchema,
])

export type ContactReplyTicketRequest = v.InferOutput<typeof ContactReplyTicketRequestSchema>

export const SingleFilterSearchRequestSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.string(),
        v.description('The accepted field that you want to search on.'),
        v.metadata({ examples: ['created_at'] }),
      ),
      operator: v.pipe(
        v.picklist(['=', '!=', 'IN', 'NIN', '<', '<=', '>', '>=', '~', '!~', '^', '$']),
        v.description(
          "The accepted operators you can use to define how you want to search for the value. Operator support depends on the field's data type. The breakdown below is for Contacts search; the other search endpoints that share this schema accept a different set per field:\n- `string` fields: `=`, `!=`, `IN`, `NIN`, `~`, `!~`, `^`, `$`\n- `tag_id`: `=` and `!=` only. Every other operator returns an error.\n- `boolean` fields: `=`, `!=`, `IN`, `NIN`\n- `integer` fields: `=`, `!=`, `IN`, `NIN`, `<`, `>`, `<=`, `>=`\n- `datetime` fields (standard contact timestamps such as `created_at` and `last_seen_at`): `=`, `!=`, `<`, `>`, `<=`, `>=`. Filtering is on the exact second, in UTC.\n- `date` fields (Date custom attributes): `=`, `<`, `>` only. `!=`, `<=`, and `>=` are not supported and return an error. Values are truncated to a whole UTC day.",
        ),
        v.metadata({ examples: ['>'] }),
      ),
      value: v.pipe(
        v.nullable(
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer()),
            v.boolean(),
            v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
          ]),
        ),
        v.description('The value that you want to search on.'),
        v.metadata({ examples: ['73732934'] }),
      ),
    }),
  ),
  v.description('Search using Intercoms Search APIs with a single filter.'),
)

export type SingleFilterSearchRequest = v.InferOutput<typeof SingleFilterSearchRequestSchema>

type MultipleFilterSearchRequestType = {
  operator?: 'AND' | 'OR' | undefined
  value?:
    | (MultipleFilterSearchRequestType[] | v.InferOutput<typeof SingleFilterSearchRequestSchema>[])
    | undefined
}

export const MultipleFilterSearchRequestSchema: v.GenericSchema<MultipleFilterSearchRequestType> =
  v.pipe(
    v.partial(
      v.object({
        operator: v.pipe(
          v.picklist(['AND', 'OR']),
          v.description('An operator to allow boolean inspection between multiple fields.'),
          v.metadata({ examples: ['AND'] }),
        ),
        value: v.union([
          v.pipe(
            v.array(v.lazy(() => MultipleFilterSearchRequestSchema)),
            v.description('Add mutiple filters.'),
          ),
          v.pipe(
            v.array(SingleFilterSearchRequestSchema),
            v.description('Add a single filter field.'),
          ),
        ]),
      }),
    ),
    v.description('Search using Intercoms Search APIs with more than one filter.'),
  )

export type MultipleFilterSearchRequest = v.InferOutput<typeof MultipleFilterSearchRequestSchema>

export const StartingAfterPagingSchema = v.nullable(
  v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results to fetch per page.'),
        v.metadata({ examples: [2] }),
      ),
      starting_after: v.pipe(
        v.nullable(v.string()),
        v.description('The cursor to use in the next request to get the next page of results.'),
        v.metadata({ examples: ['your-cursor-from-response'] }),
      ),
    }),
  ),
)

export type StartingAfterPaging = v.InferOutput<typeof StartingAfterPagingSchema>

export const ContactSearchRequestSchema = v.pipe(
  v.object({
    query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: v.optional(StartingAfterPagingSchema),
    sort: v.optional(
      v.pipe(
        v.object({
          field: v.optional(
            v.pipe(
              v.string(),
              v.description('The field to sort the results on.'),
              v.metadata({ examples: ['created_at'] }),
            ),
          ),
          order: v.pipe(
            v.optional(v.picklist(['ascending', 'descending']), 'descending'),
            v.description(
              'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
            ),
            v.metadata({ examples: ['descending'] }),
          ),
        }),
        v.description('An optional object to sort the results by.'),
      ),
    ),
  }),
  v.description("Search for contacts using Intercom's Search API."),
)

export type ContactSearchRequest = v.InferOutput<typeof ContactSearchRequestSchema>

export const ContactSegmentsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(SegmentSchema),
        v.description('Segment objects associated with the contact.'),
      ),
    }),
  ),
  v.description('A list of segments objects attached to a specific contact.'),
)

export type ContactSegments = v.InferOutput<typeof ContactSegmentsSchema>

export const ContactArchivedSchema = v.pipe(
  ContactReferenceSchema,
  v.description('archived contact object'),
)

export type ContactArchived = v.InferOutput<typeof ContactArchivedSchema>

export const ContactUnarchivedSchema = v.pipe(
  ContactReferenceSchema,
  v.description('unarchived contact object'),
)

export type ContactUnarchived = v.InferOutput<typeof ContactUnarchivedSchema>

export const DeletedContactSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('contact'),
        v.description('always contact'),
        v.metadata({ examples: ['contact'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact which is given by Intercom.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
      ),
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier for the contact which is provided by the Client. `null` for permanently deleted contacts.',
        ),
        v.metadata({ examples: ['70'] }),
      ),
      email: v.pipe(
        v.nullable(v.string()),
        v.description("The contact's email address. `null` for permanently deleted contacts."),
        v.metadata({ examples: ['joe@example.com'] }),
      ),
      role: v.pipe(
        v.picklist(['user', 'lead']),
        v.description('The role of the contact.'),
        v.metadata({ examples: ['user'] }),
      ),
      status: v.pipe(
        v.picklist(['archived', 'blocked', 'merged', 'pending_deletion', 'permanently_deleted']),
        v.description('Why the contact is no longer active.'),
        v.metadata({ examples: ['archived'] }),
      ),
      merged_into_id: v.pipe(
        v.string(),
        v.description(
          'The id of the contact this one was merged into. Present only when `status` is `merged`.',
        ),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd9'] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The time the contact record was last updated as a UNIX timestamp. This is a last-modified time, not a deletion time.',
        ),
        v.metadata({ examples: [1756636800] }),
      ),
    }),
  ),
  v.description(
    'A contact that is no longer active, returned by the list deleted contacts endpoint.',
  ),
)

export type DeletedContact = v.InferOutput<typeof DeletedContactSchema>

export const DeletedContactListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('Always list'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(DeletedContactSchema),
        v.description('The list of deleted contact objects.'),
        v.metadata({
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
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of deleted contacts.'),
        v.metadata({ examples: [100] }),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
            page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
            total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          }),
        ),
        v.description('Offset-based pagination metadata.'),
        v.metadata({ examples: [{ type: 'pages', page: 1, per_page: 10, total_pages: 1 }] }),
      ),
    }),
  ),
  v.description('A paginated list of deleted contacts.'),
)

export type DeletedContactList = v.InferOutput<typeof DeletedContactListSchema>

export const ContactBlockedSchema = v.pipe(
  ContactReferenceSchema,
  v.description('blocked contact object'),
)

export type ContactBlocked = v.InferOutput<typeof ContactBlockedSchema>

export const ContentBulkActionRequestSchema = v.object({
  action: v.pipe(
    v.picklist([
      'publish',
      'unpublish',
      'delete',
      'set_availability',
      'set_audience',
      'update_tags',
    ]),
    v.description(
      'The bulk action to perform. Allowed `content_ids[].type` values vary per action:\n  * `publish`, `unpublish`: `article_content`\n  * `delete`: `article_content`, `content_snippet`, `file_source_content`, `internal_article`\n  * `set_availability`, `set_audience`: `article_content`, `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n  * `update_tags`: `article` (the parent Article id, not `article_content`), `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n',
    ),
    v.metadata({ examples: ['publish'] }),
  ),
  content_ids: v.pipe(
    v.pipe(
      v.array(
        v.object({
          type: v.pipe(
            v.picklist([
              'article',
              'article_content',
              'content_snippet',
              'external_content',
              'file_source_content',
              'internal_article',
            ]),
            v.metadata({ examples: ['article_content'] }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
        }),
      ),
      v.maxLength(1000),
    ),
    v.description('Up to 1,000 content items to apply the action to.'),
  ),
  availability: v.optional(
    v.pipe(
      v.partial(
        v.object({
          ai_agent: v.pipe(v.boolean(), v.description('Toggle Fin AI Agent availability.')),
          copilot: v.pipe(v.boolean(), v.description('Toggle Copilot availability.')),
          sales_agent: v.pipe(v.boolean(), v.description('Toggle Sales Agent availability.')),
        }),
      ),
      v.description(
        'Required when `action` is `set_availability`. Each field is optional — only the\nproperties present in the request are toggled.\n',
      ),
    ),
  ),
  audience: v.optional(
    v.pipe(
      v.partial(
        v.object({
          add_segment_ids: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Segment IDs to assign to the selected content.'),
            v.metadata({ examples: [[100]] }),
          ),
          remove_segment_ids: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Segment IDs to remove from the selected content.'),
            v.metadata({ examples: [[200]] }),
          ),
          remove_all: v.pipe(
            v.boolean(),
            v.description('When `true`, removes all segments from the selected content.'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
      v.description('Required when `action` is `set_audience`. Manages segment membership.'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.partial(
        v.object({
          add_tag_ids: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Tag IDs to apply to the selected content.'),
            v.metadata({ examples: [[100]] }),
          ),
          remove_tag_ids: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Tag IDs to remove from the selected content.'),
            v.metadata({ examples: [[200]] }),
          ),
        }),
      ),
      v.description(
        'Required when `action` is `update_tags`. Applies and/or removes existing tags.\nSupply at least one of `add_tag_ids` / `remove_tag_ids`. At most 100 distinct tag IDs\nmay be supplied across `add_tag_ids` and `remove_tag_ids` combined. Tag IDs must\nreference existing, non-archived tags; exceeding the limit or referencing unknown or\narchived IDs is rejected with `parameter_invalid` (HTTP 422).\n',
      ),
    ),
  ),
})

export type ContentBulkActionRequest = v.InferOutput<typeof ContentBulkActionRequestSchema>

export const ContentBulkActionResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['content_bulk_action'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['queued'] })),
    }),
  ),
  v.description(
    'Phase 1 envelope returned immediately after the request is enqueued. A future\nPreview release will replace this with a polling-friendly job resource that\nsurfaces progress and per-item results (updated, unchanged, skipped, failed).\n',
  ),
)

export type ContentBulkActionResponse = v.InferOutput<typeof ContentBulkActionResponseSchema>

export const ContentImportSourceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('content_import_source'), 'content_import_source'),
      v.description('Always content_import_source'),
      v.metadata({ examples: ['content_import_source'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The unique identifier for the content import source which is given by Intercom.',
      ),
      v.metadata({ examples: [1234] }),
    ),
    last_synced_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time when the content import source was last synced.'),
      v.metadata({ examples: [1672928610] }),
    ),
    sync_behavior: v.pipe(
      v.picklist(['api', 'automatic', 'manual']),
      v.description(
        'If you intend to create or update External Pages via the API, this should be set to `api`.',
      ),
      v.metadata({ examples: ['api'] }),
    ),
    status: v.pipe(
      v.optional(v.picklist(['active', 'deactivated', 'deletion_in_progress']), 'active'),
      v.description(
        'The status of the content import source. A source that is being deleted has the status `deletion_in_progress`.',
      ),
      v.metadata({ examples: ['active'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL of the root of the external source.'),
      v.metadata({ examples: ['https://help.example.com/'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time when the content import source was created.'),
      v.metadata({ examples: [1672928359] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time when the content import source was last updated.'),
      v.metadata({ examples: [1672928610] }),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The unique identifiers for the audiences associated with this content import source.',
        ),
        v.metadata({ examples: [[5678]] }),
      ),
    ),
  }),
  v.description('An external source for External Pages that you add to your Fin Content Library.'),
)

export type ContentImportSource = v.InferOutput<typeof ContentImportSourceSchema>

export const ContentImportSourcesListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A count of the total number of content import sources, including deleted ones that the list leaves out.',
        ),
        v.metadata({ examples: [1] }),
      ),
      data: v.pipe(
        v.array(ContentImportSourceSchema),
        v.description('An array of Content Import Source objects'),
      ),
    }),
  ),
  v.description('This will return a list of the content import sources for the App.'),
)

export type ContentImportSourcesList = v.InferOutput<typeof ContentImportSourcesListSchema>

export const ContentSnippetSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `content_snippet`.",
        ),
        v.metadata({ examples: ['content_snippet'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the content snippet.'),
        v.metadata({ examples: ['123'] }),
      ),
      title: v.pipe(
        v.nullable(v.string()),
        v.description('The title of the content snippet.'),
        v.metadata({ examples: ['How to reset your password'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The locale of the content snippet.'),
        v.metadata({ examples: ['en'] }),
      ),
      json_blocks: v.pipe(
        v.array(v.object({})),
        v.description(
          'The content blocks that make up the body of the snippet. In responses, the blocks are returned as a JSON-encoded string rather than as an array.',
        ),
        v.metadata({
          examples: [
            [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
          ],
        }),
      ),
      body_markdown: v.pipe(
        v.nullable(v.string()),
        v.description('The body of the content snippet in markdown.'),
        v.metadata({ examples: ['Navigate to Settings \\> Security \\> Reset password.\n'] }),
      ),
      chatbot_availability: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Deprecated. Use ai_chatbot_availability instead.'),
        v.metadata({ examples: [2], deprecated: true }),
      ),
      copilot_availability: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Deprecated. Use ai_copilot_availability instead.'),
        v.metadata({ examples: [2], deprecated: true }),
      ),
      ai_chatbot_availability: v.pipe(
        v.boolean(),
        v.description('Whether the content snippet is available for AI Chatbot (Fin).'),
        v.metadata({ examples: [true] }),
      ),
      ai_copilot_availability: v.pipe(
        v.boolean(),
        v.description('Whether the content snippet is available for AI Copilot.'),
        v.metadata({ examples: [true] }),
      ),
      ai_sales_agent_availability: v.pipe(
        v.boolean(),
        v.description('Whether the content snippet is available for AI Sales Agent.'),
        v.metadata({ examples: [true] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the snippet was created as a UNIX timestamp.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the snippet was last updated as a UNIX timestamp.'),
        v.metadata({ examples: [1663597223] }),
      ),
      audience_ids: v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The list of audience IDs this content snippet is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
    }),
  ),
  v.description('A content snippet is a reusable piece of content for your AI agent and Copilot.'),
)

export type ContentSnippet = v.InferOutput<typeof ContentSnippetSchema>

export const ContentSnippetListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.literal('list'), v.metadata({ examples: ['list'] })),
      data: v.pipe(
        v.array(ContentSnippetSchema),
        v.description('An array of content snippet objects.'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of content snippets.'),
        v.metadata({ examples: [1] }),
      ),
      page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number.'),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page.'),
        v.metadata({ examples: [50] }),
      ),
      total_pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('A paginated list of content snippets.'),
)

export type ContentSnippetList = v.InferOutput<typeof ContentSnippetListSchema>

export const ContentSnippetCreateRequestSchema = v.pipe(
  v.object({
    title: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The title of the content snippet. The API accepts a missing, `null` or empty title.',
      ),
      v.metadata({ examples: ['How to reset your password'] }),
    ),
    json_blocks: v.optional(
      v.pipe(
        v.array(v.object({})),
        v.description(
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
        ),
        v.metadata({
          examples: [
            [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
          ],
        }),
      ),
    ),
    body_markdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
        ),
        v.metadata({ examples: ['# Hello\n\nSome content.\n'] }),
      ),
    ),
    locale: v.pipe(
      v.optional(v.string(), 'en'),
      v.description('The locale of the content snippet. Defaults to `en`.'),
      v.metadata({ examples: ['en'] }),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The list of audience IDs to target this content snippet to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
    ),
    ai_chatbot_availability: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the content snippet should be available for AI Chatbot (Fin). Defaults to true.',
      ),
      v.metadata({ examples: [true] }),
    ),
    ai_copilot_availability: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the content snippet should be available for AI Copilot. Defaults to true.',
      ),
      v.metadata({ examples: [true] }),
    ),
    ai_sales_agent_availability: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the content snippet should be available for AI Sales Agent. Defaults to true.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description(
    'The request payload for creating a content snippet. You can provide either `json_blocks` or `body_markdown` for the snippet content — they are mutually exclusive. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.',
  ),
)

export type ContentSnippetCreateRequest = v.InferOutput<typeof ContentSnippetCreateRequestSchema>

export const ContentSnippetUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title of the content snippet.'),
        v.metadata({ examples: ['How to reset your password'] }),
      ),
      json_blocks: v.pipe(
        v.array(v.object({})),
        v.description(
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
        ),
        v.metadata({
          examples: [
            [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
          ],
        }),
      ),
      body_markdown: v.pipe(
        v.string(),
        v.description(
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
        ),
        v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The locale of the content snippet.'),
        v.metadata({ examples: ['en'] }),
      ),
      audience_ids: v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
      ai_chatbot_availability: v.pipe(
        v.boolean(),
        v.description('Whether the content snippet should be available for AI Chatbot (Fin).'),
        v.metadata({ examples: [true] }),
      ),
      ai_copilot_availability: v.pipe(
        v.boolean(),
        v.description('Whether the content snippet should be available for AI Copilot.'),
        v.metadata({ examples: [true] }),
      ),
      ai_sales_agent_availability: v.pipe(
        v.boolean(),
        v.description('Whether the content snippet should be available for AI Sales Agent.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    'The request payload for updating a content snippet. All fields are optional — only provided fields will be updated. `json_blocks` and `body_markdown` are mutually exclusive.',
  ),
)

export type ContentSnippetUpdateRequest = v.InferOutput<typeof ContentSnippetUpdateRequestSchema>

export const DynamicContentVariationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `dynamic_content_variation`.",
        ),
        v.metadata({ examples: ['dynamic_content_variation'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the variation.'),
        v.metadata({ examples: ['456'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The locale of the variation.'),
        v.metadata({ examples: ['en'] }),
      ),
      brand_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier for the brand the variation applies to. `null` for a variation that applies to all brands.',
        ),
        v.metadata({ examples: ['42'] }),
      ),
      text_content: v.pipe(
        v.nullable(v.string()),
        v.description('The value of an inline variation. `null` for block dynamic content.'),
        v.metadata({ examples: ['+1-555-0100'] }),
      ),
      json_blocks: v.pipe(
        v.nullable(v.array(v.object({}))),
        v.description(
          'The content blocks of a block variation. `null` for inline dynamic content.',
        ),
        v.metadata({
          examples: [
            [{ type: 'paragraph', text: 'You can request a refund within 30 days of purchase.' }],
          ],
        }),
      ),
      intentionally_empty: v.pipe(
        v.boolean(),
        v.description(
          'Whether the variation is intentionally empty. An intentionally empty variation shows nothing instead of falling back to the default content, and has an empty `text_content` or `json_blocks`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the variation was created as a Unix timestamp.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the variation was last updated as a Unix timestamp.'),
        v.metadata({ examples: [1663597223] }),
      ),
    }),
  ),
  v.description('The value of a dynamic content for one locale, and optionally one brand.'),
)

export type DynamicContentVariation = v.InferOutput<typeof DynamicContentVariationSchema>

export const DynamicContentSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `dynamic_content`.",
        ),
        v.metadata({ examples: ['dynamic_content'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the dynamic content.'),
        v.metadata({ examples: ['123'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the dynamic content. Returned HTML-escaped, for example `&` as `&amp;`.',
        ),
        v.metadata({ examples: ['Support phone number'] }),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'The identifier that articles use to reference the dynamic content. Derived from the name when the dynamic content is created, and never changes.',
        ),
        v.metadata({ examples: ['support-phone-number'] }),
      ),
      content_type: v.pipe(
        v.picklist(['inline', 'block']),
        v.description(
          'Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`).',
        ),
        v.metadata({ examples: ['inline'] }),
      ),
      default_locale: v.pipe(
        v.string(),
        v.description(
          "The locale whose variation is used when there's no variation for the requested locale.",
        ),
        v.metadata({ examples: ['en'] }),
      ),
      variations: v.pipe(
        v.array(DynamicContentVariationSchema),
        v.description('The variations of the dynamic content.'),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the dynamic content was created as a Unix timestamp.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the dynamic content was last updated as a Unix timestamp.'),
        v.metadata({ examples: [1663597223] }),
      ),
    }),
  ),
  v.description(
    'Dynamic content is a reusable piece of content that you can insert into Help Center articles. It holds one variation per locale, and optionally per brand.',
  ),
)

export type DynamicContent = v.InferOutput<typeof DynamicContentSchema>

export const DynamicContentListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.literal('list'), v.metadata({ examples: ['list'] })),
      data: v.pipe(
        v.array(DynamicContentSchema),
        v.description('An array of dynamic content objects.'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of dynamic content.'),
        v.metadata({ examples: [1] }),
      ),
      page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number.'),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page.'),
        v.metadata({ examples: [50] }),
      ),
      total_pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('A paginated list of dynamic content.'),
)

export type DynamicContentList = v.InferOutput<typeof DynamicContentListSchema>

export const DynamicContentVariationRequestSchema = v.pipe(
  v.object({
    locale: v.pipe(
      v.string(),
      v.description('The locale of the variation. Each locale can appear once per brand.'),
      v.metadata({ examples: ['en'] }),
    ),
    brand_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier for the brand the variation applies to. Omit for a variation that applies to all brands.',
        ),
        v.metadata({ examples: ['42'] }),
      ),
    ),
    text_content: v.optional(
      v.pipe(
        v.string(),
        v.description('The value of an inline variation.'),
        v.metadata({ examples: ['+1-555-0100'] }),
      ),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description('The content of a block variation in HTML.'),
        v.metadata({ examples: ['<p>You can request a refund within 30 days of purchase.</p>'] }),
      ),
    ),
    intentionally_empty: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Set to `true` to make the variation show nothing instead of falling back to the default content. Any `text_content` or `body` sent with it is ignored.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.description(
    'A variation of a dynamic content. Provide `text_content` for inline dynamic content, or `body` for block dynamic content.',
  ),
)

export type DynamicContentVariationRequest = v.InferOutput<
  typeof DynamicContentVariationRequestSchema
>

export const DynamicContentCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The name of the dynamic content. Must be unique in the workspace.'),
      v.metadata({ examples: ['Support phone number'] }),
    ),
    content_type: v.pipe(
      v.picklist(['inline', 'block']),
      v.description(
        "Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`). Can't be changed later.",
      ),
      v.metadata({ examples: ['inline'] }),
    ),
    default_locale: v.pipe(
      v.string(),
      v.description(
        "The locale whose variation is used when there's no variation for the requested locale. `variations` must include a variation for this locale that applies to all brands.",
      ),
      v.metadata({ examples: ['en'] }),
    ),
    variations: v.pipe(
      v.pipe(v.array(DynamicContentVariationRequestSchema), v.minLength(1)),
      v.description(
        'The variations of the dynamic content, one per locale and optionally per brand. Set `brand_id` on a variation to override the all-brands value for that brand. At least one is required.',
      ),
    ),
  }),
  v.description('The request payload for creating dynamic content.'),
)

export type DynamicContentCreateRequest = v.InferOutput<typeof DynamicContentCreateRequestSchema>

export const DynamicContentUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
        ),
        v.metadata({ examples: ['Support phone number'] }),
      ),
      default_locale: v.pipe(
        v.string(),
        v.description(
          "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
        ),
        v.metadata({ examples: ['en'] }),
      ),
      variations: v.pipe(
        v.pipe(v.array(DynamicContentVariationRequestSchema), v.minLength(1)),
        v.description(
          "The full set of variations. Existing variations that aren't included are deleted.",
        ),
      ),
    }),
  ),
  v.description(
    'The request payload for updating dynamic content. All fields are optional — only provided fields are updated.',
  ),
)

export type DynamicContentUpdateRequest = v.InferOutput<typeof DynamicContentUpdateRequestSchema>

export const ContentSearchArticleContentItemSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('article_content'),
        v.description('Always `article_content`.'),
        v.metadata({ examples: ['article_content'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the article content.'),
        v.metadata({ examples: ['678'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The localized title of the article.'),
        v.metadata({ examples: ['Billing FAQ'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The locale of this article content.'),
        v.metadata({ examples: ['en'] }),
      ),
    }),
  ),
  v.description(
    'A single locale variant of a help center article returned from Knowledge Hub search.',
  ),
)

export type ContentSearchArticleContentItem = v.InferOutput<
  typeof ContentSearchArticleContentItemSchema
>

export const ContentSearchArticleItemSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('article'),
      v.description('Always `article`.'),
      v.metadata({ examples: ['article'] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the article.'),
        v.metadata({ examples: ['345'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description("The article's canonical title."),
        v.metadata({ examples: ['Billing FAQ'] }),
      ),
    ),
    contents: v.optional(
      v.pipe(
        v.array(ContentSearchArticleContentItemSchema),
        v.description('One entry per locale of the article.'),
      ),
    ),
  }),
  v.description(
    'A help center article result from Knowledge Hub search, with one nested `article_content` entry per locale.',
  ),
)

export type ContentSearchArticleItem = v.InferOutput<typeof ContentSearchArticleItemSchema>

export const ContentSearchDefaultItemSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist([
        'content_snippet',
        'external_content',
        'file_source_content',
        'internal_article',
      ]),
      v.description('The kind of content item.'),
      v.metadata({ examples: ['content_snippet'] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the content item.'),
        v.metadata({ examples: ['123'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('The display title of the content item.'),
        v.metadata({ examples: ['Billing FAQ'] }),
      ),
    ),
  }),
  v.description(
    'The flat result shape returned from Knowledge Hub search for content snippets, external pages, uploaded files, and internal articles.',
  ),
)

export type ContentSearchDefaultItem = v.InferOutput<typeof ContentSearchDefaultItemSchema>

export const ContentSearchResultSchema = v.pipe(
  v.union([
    v.intersect([
      ContentSearchDefaultItemSchema,
      v.object({
        type: v.picklist([
          'content_snippet',
          'external_content',
          'file_source_content',
          'internal_article',
        ]),
      }),
    ]),
    v.intersect([ContentSearchArticleItemSchema, v.object({ type: v.literal('article') })]),
  ]),
  v.description(
    'A single search result. The `type` field discriminates between the flat shape used for snippets, external pages, files, and internal articles, and the nested shape used for help center articles.',
  ),
)

export type ContentSearchResult = v.InferOutput<typeof ContentSearchResultSchema>

export const ContentSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('Always `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of results matching the query.'),
        v.metadata({ examples: [5] }),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
            page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The current page number.'),
              v.metadata({ examples: [1] }),
            ),
            per_page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of results per page.'),
              v.metadata({ examples: [10] }),
            ),
            total_pages: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of pages of results.'),
              v.metadata({ examples: [1] }),
            ),
            next: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('A link to the next page of results. Omitted when on the last page.'),
              v.metadata({
                examples: [
                  'https://api.intercom.io/content/search?query=billing&per_page=10&page=2',
                ],
              }),
            ),
            prev: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'A link to the previous page of results. Omitted when on the first page.',
              ),
              v.metadata({
                examples: [
                  'https://api.intercom.io/content/search?query=billing&per_page=10&page=1',
                ],
              }),
            ),
          }),
        ),
        v.description('Pagination metadata, including links to neighbouring pages.'),
      ),
      data: v.pipe(
        v.array(ContentSearchResultSchema),
        v.description(
          "The list of matched content items. Each item's `type` field determines its shape.",
        ),
      ),
    }),
  ),
  v.description('A paginated list of Knowledge Hub content results matching a search query.'),
)

export type ContentSearchResponse = v.InferOutput<typeof ContentSearchResponseSchema>

export const ConversationRatingSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        rating: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The rating, between 1 and 5, for the conversation.'),
          v.metadata({ examples: [5] }),
        ),
        remark: v.pipe(
          v.string(),
          v.description('An optional field to add a remark to correspond to the number rating'),
          v.metadata({ examples: [''] }),
        ),
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the rating was requested in the conversation being rated.'),
          v.metadata({ examples: [1671028894] }),
        ),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the rating was last updated.'),
          v.metadata({ examples: [1671028894] }),
        ),
        contact: ContactReferenceSchema,
        teammate: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                type: v.pipe(
                  v.picklist(['admin', 'team', 'bot', 'workflow']),
                  v.description(
                    'The type of the rated actor. `workflow` when a workflow requested the rating and no teammate took part.',
                  ),
                  v.metadata({ examples: ['admin'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier for the rated actor.'),
                  v.metadata({ examples: ['123'] }),
                ),
              }),
            ),
          ),
          v.description('The teammate, bot or workflow the rating is attributed to.'),
        ),
      }),
    ),
  ),
  v.description(
    'The Conversation Rating object which contains information on the rating and/or remark added by a Contact and the Admin assigned to the conversation.',
  ),
)

export type ConversationRating = v.InferOutput<typeof ConversationRatingSchema>

export const ConversationSourceAuthorSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of the author.'),
        v.metadata({ examples: ['admin'] }),
      ),
      id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the author.'),
        v.metadata({ examples: ['274'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the author.'),
        v.metadata({ examples: ['Jane Doe'] }),
      ),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('The email of the author.'),
        v.metadata({ examples: ['jane.doe@example.com'] }),
      ),
    }),
  ),
  v.description('The author who started the conversation. Can be a Contact, Admin, or Bot.'),
)

export type ConversationSourceAuthor = v.InferOutput<typeof ConversationSourceAuthorSchema>

export const PartAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of attachment'),
        v.metadata({ examples: ['upload'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the attachment'),
        v.metadata({ examples: ['example.png'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL of the attachment'),
        v.metadata({ examples: ['https://picsum.photos/200/300'] }),
      ),
      content_type: v.pipe(
        v.string(),
        v.description('The content type of the attachment'),
        v.metadata({ examples: ['image/png'] }),
      ),
      filesize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The size of the attachment'),
        v.metadata({ examples: [100] }),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The width of the attachment'),
        v.metadata({ examples: [100] }),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The height of the attachment'),
        v.metadata({ examples: [100] }),
      ),
    }),
  ),
  v.description('The file attached to a part'),
)

export type PartAttachment = v.InferOutput<typeof PartAttachmentSchema>

export const EmailAddressHeaderSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of email address header'),
        v.metadata({ examples: ['from'] }),
      ),
      email_address: v.pipe(
        v.string(),
        v.description('The email address'),
        v.metadata({ examples: ['jdoe@example.com'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name associated with the email address'),
        v.metadata({ examples: ['Joe Example'] }),
      ),
    }),
  ),
  v.description(
    'Contains data for an email address header for a conversation part that was sent as an email.',
  ),
)

export type EmailAddressHeader = v.InferOutput<typeof EmailAddressHeaderSchema>

export const SourceEmailMessageMetadataSchema = v.pipe(
  v.partial(
    v.object({
      message_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier for the email message as specified in the Message-ID header',
        ),
        v.metadata({ examples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('The subject of the email'),
        v.metadata({ examples: ['Question about my order'] }),
      ),
      email_address_headers: v.pipe(
        v.array(EmailAddressHeaderSchema),
        v.description('A list of an email address headers.'),
      ),
      history: v.pipe(
        v.string(),
        v.description(
          'The HTML content of any quoted or forwarded email history from the initial inbound message',
        ),
        v.metadata({
          examples: [
            '<div><span>On Jan 28, wrote:</span><blockquote>Previous thread</blockquote></div>',
          ],
        }),
      ),
    }),
  ),
  v.description('Contains metadata if the message was sent as an email'),
)

export type SourceEmailMessageMetadata = v.InferOutput<typeof SourceEmailMessageMetadataSchema>

export const ConversationSourceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The origin of this conversation.'),
        v.metadata({ examples: ['email'] }),
      ),
      id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the source message.'),
        v.metadata({ examples: ['3'] }),
      ),
      delivered_as: v.pipe(
        v.string(),
        v.description('How the conversation was initiated.'),
        v.metadata({ examples: ['operator_initiated'] }),
      ),
      recipients: v.pipe(
        v.nullable(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description('The recipient type. One of `to`, `cc`, or `bcc`.'),
                  v.metadata({ examples: ['to'] }),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('The recipient email address.'),
                  v.metadata({ examples: ['user@example.com'] }),
                ),
                drop_reason: v.pipe(
                  v.nullable(v.string()),
                  v.description('The reason this recipient was dropped, if applicable.'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
          ),
        ),
        v.description(
          'The recipients of the source message. Only present for email conversations.',
        ),
      ),
      reply_to: v.pipe(
        v.nullable(
          v.array(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('The Reply-To email address.'),
                  v.metadata({ examples: ['replies@example.com'] }),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description('The display name associated with the Reply-To address.'),
                  v.metadata({ examples: ['Support Team'] }),
                ),
              }),
            ),
          ),
        ),
        v.description(
          "The Reply-To header addresses of the source message, where a reply will be routed. Can differ from the sender's From address. Only present for email conversations.",
        ),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'Optional. The message subject. For Twitter, this will show a generic message regarding why the subject is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        ),
        v.metadata({ examples: [''] }),
      ),
      body: v.pipe(
        v.string(),
        v.description(
          'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        ),
        v.metadata({ examples: ['<p>Hey there!</p>'] }),
      ),
      author: ConversationSourceAuthorSchema,
      attachments: v.pipe(
        v.array(PartAttachmentSchema),
        v.description('A list of attachments for the part.'),
      ),
      url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL where the conversation was started. For Twitter, Email, and Bots, this will be blank.',
        ),
        v.metadata({ examples: [null] }),
      ),
      redacted: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not the source message has been redacted. Only applicable for contact initiated messages.',
        ),
        v.metadata({ examples: [false] }),
      ),
      email_message_metadata: SourceEmailMessageMetadataSchema,
    }),
  ),
  v.description(
    'The type of the conversation part that started this conversation. Can be Contact, Admin, Campaign, Automated or Operator initiated.',
  ),
)

export type ConversationSource = v.InferOutput<typeof ConversationSourceSchema>

export const ConversationContactsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('contact.list'),
        v.description(''),
        v.metadata({ examples: ['contact.list'] }),
      ),
      contacts: v.pipe(
        v.array(ContactReferenceSchema),
        v.description(
          'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
        ),
      ),
    }),
  ),
  v.description(
    'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
  ),
)

export type ConversationContacts = v.InferOutput<typeof ConversationContactsSchema>

export const ConversationTeammatesSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The type of the object - `admin.list`.'),
          v.metadata({ examples: ['admin.list'] }),
        ),
        admins: v.pipe(
          v.array(ReferenceSchema),
          v.description(
            'The list of teammates who participated in the conversation (wrote at least one conversation part).',
          ),
        ),
      }),
    ),
  ),
  v.description(
    'The list of teammates who participated in the conversation (wrote at least one conversation part).',
  ),
)

export type ConversationTeammates = v.InferOutput<typeof ConversationTeammatesSchema>

export const AiTopicSubtopicSchema = v.pipe(
  v.partial(
    v.object({
      topic_name: v.pipe(
        v.string(),
        v.description('The name of the AI-generated topic.'),
        v.metadata({ examples: ['Billing'] }),
      ),
      subtopic_name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the AI-generated subtopic, if any.'),
        v.metadata({ examples: ['Payment Issues'] }),
      ),
      id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The id of the subtopic.'),
        v.metadata({ examples: [42] }),
      ),
    }),
  ),
  v.description(
    'A single AI-generated topic and subtopic classification for a conversation. Surfaced inside `custom_attributes` under the "AI Topic and Subtopic" key as an array of these objects. Requires the AI add-on; the key is omitted when the conversation has no classification.',
  ),
)

export type AiTopicSubtopic = v.InferOutput<typeof AiTopicSubtopicSchema>

export const CxScoreReasonSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the reason.'),
        v.metadata({ examples: ['Resolution speed'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value recorded for the reason.'),
        v.metadata({ examples: ['Fast'] }),
      ),
    }),
  ),
  v.description(
    'A single reason behind a conversation\'s CX Score. Surfaced inside `custom_attributes` under the "CX Score reasons" key as an array of these objects.',
  ),
)

export type CxScoreReason = v.InferOutput<typeof CxScoreReasonSchema>

export const CustomObjectInstanceSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The Intercom defined id representing the custom object instance.'),
          v.metadata({ examples: [16032025] }),
        ),
        external_id: v.pipe(
          v.string(),
          v.description('The id you have defined for the custom object instance.'),
          v.metadata({ examples: ['0001d1c1e65a7a19e9f59ae2'] }),
        ),
        external_created_at: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The time when the Custom Object instance was created in the external system it originated from.',
          ),
          v.metadata({ examples: [1571672154] }),
        ),
        external_updated_at: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The time when the Custom Object instance was last updated in the external system it originated from.',
          ),
          v.metadata({ examples: [1571672154] }),
        ),
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the attribute was created as a UTC Unix timestamp'),
          v.metadata({ examples: [1671028894] }),
        ),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the attribute was last updated as a UTC Unix timestamp'),
          v.metadata({ examples: [1671028894] }),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The identifier of the custom object type that defines the structure of the custom object instance.',
          ),
          v.metadata({ examples: ['Order'] }),
        ),
        custom_attributes: v.pipe(
          v.record(
            v.string(),
            v.union([
              v.nullable(v.string()),
              v.pipe(v.number(), v.integer()),
              v.number(),
              v.boolean(),
              v.object({}),
            ]),
          ),
          v.description(
            'The custom attributes you have set on the custom object instance.\n\nEach value is returned with the type of the attribute it is set on: a string, integer, number or boolean, or `null` when the attribute is unset. A list attribute returns the label of the selected option. A reference attribute returns an object holding the referenced records, under `contacts` for a contact reference, `conversations` for a conversation reference, or `instances` for a reference to another custom object type.',
          ),
          v.metadata({ examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }] }),
        ),
      }),
    ),
  ),
  v.description(
    'A Custom Object Instance represents an instance of a custom object type. This allows you to create and set custom attributes to store data about your customers that is not already captured by Intercom. The parent object includes recommended default attributes and you can add your own custom attributes.',
  ),
)

export type CustomObjectInstance = v.InferOutput<typeof CustomObjectInstanceSchema>

export const CustomObjectInstanceListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['order.list'] })),
      instances: v.pipe(
        v.array(CustomObjectInstanceSchema),
        v.description(
          'The list of associated custom object instances for a given reference attribute on the parent object.',
        ),
      ),
    }),
  ),
  v.description(
    'The list of associated custom object instances for a given reference attribute on the parent object.',
  ),
)

export type CustomObjectInstanceList = v.InferOutput<typeof CustomObjectInstanceListSchema>

export const CustomAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        'AI Topic and Subtopic': v.pipe(
          v.array(AiTopicSubtopicSchema),
          v.description(
            'Read-only AI Insights classification of the conversation. Present only with the AI add-on; omitted when the conversation has no classification.',
          ),
          v.metadata({
            examples: [[{ topic_name: 'Billing', subtopic_name: 'Payment Issues', id: 42 }]],
            readOnly: true,
          }),
        ),
        'CX Score reasons': v.pipe(
          v.array(CxScoreReasonSchema),
          v.description(
            "Read-only reasons behind the conversation's CX Score. Intercom generates this attribute, so it cannot be set. Omitted when the conversation has no CX Score reasons.",
          ),
          v.metadata({ examples: [[{ name: 'Resolution speed', value: 'Fast' }]], readOnly: true }),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['AI Topic and Subtopic', 'CX Score reasons'].includes(key) ||
          v.safeParse(
            v.union([
              v.string(),
              v.pipe(v.number(), v.integer()),
              v.number(),
              v.boolean(),
              DatetimeSchema,
              CustomObjectInstanceListSchema,
            ]),
            value,
          ).success,
      ),
    ),
  ),
  v.description(
    'An object containing the custom attributes on a conversation as key-value pairs. For relationship attributes the value is a list of custom object instance models. System-defined attributes such as "AI Topic and Subtopic", "CX Score rating", "CX Score explanation" and "CX Score reasons" may also be included.',
  ),
  v.metadata({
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
  }),
)

export type CustomAttributes = v.InferOutput<typeof CustomAttributesSchema>

export const ConversationFirstContactReplySchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ examples: [1663597223] }),
        ),
        type: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['conversation'] })),
        url: v.pipe(
          v.nullable(v.string()),
          v.description(''),
          v.metadata({ examples: ['https://developers.intercom.com/'] }),
        ),
      }),
    ),
  ),
  v.description(
    'An object containing information on the first users message. For a contact initiated message this will represent the users original message.',
  ),
)

export type ConversationFirstContactReply = v.InferOutput<
  typeof ConversationFirstContactReplySchema
>

export const SlaAppliedSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('object type'),
          v.metadata({ examples: ['conversation_sla_summary'] }),
        ),
        sla_name: v.pipe(
          v.string(),
          v.description('The name of the SLA as given by the teammate when it was created.'),
          v.metadata({ examples: [''] }),
        ),
        sla_status: v.pipe(
          v.picklist(['hit', 'missed', 'canceled', 'active']),
          v.description(
            'SLA statuses:\n            - `hit`: If there’s at least one hit event in the underlying sla_events table, and no “missed” or “canceled” events for the conversation.\n            - `missed`: If there are any missed sla_events for the conversation and no canceled events. If there’s even a single missed sla event, the status will always be missed. A missed status is not applied when the SLA expires, only the next time a teammate replies.\n            - `active`: An SLA has been applied to a conversation, but has not yet been fulfilled. SLA status is active only if there are no “hit, “missed”, or “canceled” events.',
          ),
          v.metadata({ examples: ['hit'] }),
        ),
      }),
    ),
  ),
  v.description(
    'The SLA Applied object contains the details for which SLA has been applied to this conversation.\nImportant: if there are any canceled sla_events for the conversation - meaning an SLA has been manually removed from a conversation, the sla_status will always be returned as null.\n',
  ),
)

export type SlaApplied = v.InferOutput<typeof SlaAppliedSchema>

export const ConversationResponseTimeSchema = v.pipe(
  v.partial(
    v.object({
      team_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the assigned team.'),
        v.metadata({ examples: [100] }),
      ),
      team_name: v.pipe(
        v.string(),
        v.description(
          'Name of the assigned Team, null if team does not exist, Unassigned if no team is assigned.',
        ),
        v.metadata({ examples: ['Team One'] }),
      ),
      response_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('First response time of assigned team in seconds.'),
        v.metadata({ examples: [2310] }),
      ),
    }),
  ),
  v.description('Details of first response time of assigned team in seconds.'),
)

export type ConversationResponseTime = v.InferOutput<typeof ConversationResponseTimeSchema>

export const ConversationStatisticsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['conversation_statistics'] }),
        ),
        time_to_assignment: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Duration until last assignment before first admin reply. In seconds.'),
          v.metadata({ examples: [2310] }),
        ),
        time_to_admin_reply: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Duration until first admin reply. Subtracts out of business hours. In seconds.',
          ),
          v.metadata({ examples: [2310] }),
        ),
        time_to_first_close: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Duration until conversation was closed first time. Subtracts out of business hours. In seconds.',
          ),
          v.metadata({ examples: [2310] }),
        ),
        time_to_last_close: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Duration until conversation was closed last time. Subtracts out of business hours. In seconds.',
          ),
          v.metadata({ examples: [2310] }),
        ),
        median_time_to_reply: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Median based on all admin replies after a contact reply. Subtracts out of business hours. In seconds.',
          ),
          v.metadata({ examples: [2310] }),
        ),
        first_contact_reply_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of first text conversation part from a contact.'),
          v.metadata({ examples: [1663597233] }),
        ),
        first_assignment_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of first assignment after first_contact_reply_at.'),
          v.metadata({ examples: [1663597233] }),
        ),
        first_admin_reply_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of first admin reply after first_contact_reply_at.'),
          v.metadata({ examples: [1663597233] }),
        ),
        first_close_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of first close after first_contact_reply_at.'),
          v.metadata({ examples: [1663597233] }),
        ),
        last_assignment_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of last assignment after first_contact_reply_at.'),
          v.metadata({ examples: [1663597233] }),
        ),
        last_assignment_admin_reply_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of first admin reply since most recent assignment.'),
          v.metadata({ examples: [1663597233] }),
        ),
        last_contact_reply_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of the last conversation part from a contact.'),
          v.metadata({ examples: [1663597233] }),
        ),
        last_admin_reply_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of the last conversation part from an admin.'),
          v.metadata({ examples: [1663597233] }),
        ),
        last_close_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of the last conversation close.'),
          v.metadata({ examples: [1663597233] }),
        ),
        last_closed_by_id: v.pipe(
          v.string(),
          v.description(
            'The last admin who closed the conversation. Returns a reference to an Admin object.',
          ),
          v.metadata({ examples: ['c3po'] }),
        ),
        count_reopens: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of reopens after first_contact_reply_at.'),
          v.metadata({ examples: [1] }),
        ),
        count_assignments: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of assignments after first_contact_reply_at.'),
          v.metadata({ examples: [1] }),
        ),
        count_conversation_parts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of conversation parts.'),
          v.metadata({ examples: [1] }),
        ),
        assigned_team_first_response_time: v.pipe(
          v.array(ConversationResponseTimeSchema),
          v.description('An array of conversation response time objects'),
        ),
        assigned_team_first_response_time_in_office_hours: v.pipe(
          v.array(ConversationResponseTimeSchema),
          v.description('An array of conversation response time objects within office hours'),
        ),
        handling_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time from conversation assignment to conversation close in seconds.'),
          v.metadata({ examples: [2310] }),
        ),
        adjusted_handling_time: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Adjusted handling time for conversation in seconds. This is the active handling time excluding idle periods when teammates are not actively working on the conversation.',
          ),
          v.metadata({ examples: [1800] }),
        ),
      }),
    ),
  ),
  v.description(
    'A Statistics object containing all information required for reporting, with timestamps and calculated metrics.',
  ),
)

export type ConversationStatistics = v.InferOutput<typeof ConversationStatisticsSchema>

export const LinkedObjectSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['ticket', 'conversation']),
        v.description('ticket or conversation'),
        v.metadata({ examples: ['ticket'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the linked object'),
        v.metadata({ examples: ['7583'] }),
      ),
      category: v.pipe(
        v.nullable(v.picklist(['Customer', 'Back-office', 'Tracker'])),
        v.description('Category of the Linked Ticket Object.'),
        v.metadata({ examples: ['Customer'] }),
      ),
    }),
  ),
  v.description('A linked conversation or ticket.'),
)

export type LinkedObject = v.InferOutput<typeof LinkedObjectSchema>

export const LinkedObjectListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('Always list.'),
        v.metadata({ examples: ['list'] }),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of linked objects.'),
        v.metadata({ examples: [100] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Whether or not there are more linked objects than returned.'),
        v.metadata({ examples: [false] }),
      ),
      data: v.pipe(
        v.array(LinkedObjectSchema),
        v.description('An array containing the linked conversations and linked tickets.'),
      ),
    }),
  ),
  v.description(
    'An object containing metadata about linked conversations and linked tickets. Up to 1000 can be returned.',
  ),
)

export type LinkedObjectList = v.InferOutput<typeof LinkedObjectListSchema>

export const ConversationChannelSchema = v.pipe(
  v.partial(
    v.object({
      initial: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The channel through which the conversation was originally initiated. Possible values include `messenger`, `zendesk_sunshine`, `zendesk_ticket`, `twitter`, `email`. Returns `null` if channel data is unavailable.',
        ),
        v.metadata({ examples: ['messenger'] }),
      ),
      current: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The current channel of the conversation. May differ from `initial` if the conversation was migrated between channels. Returns `null` if channel data is unavailable.',
        ),
        v.metadata({ examples: ['messenger'] }),
      ),
    }),
  ),
  v.description(
    'The channel through which a conversation was originally initiated and its current channel.',
  ),
)

export type ConversationChannel = v.InferOutput<typeof ConversationChannelSchema>

export const FileAttributeSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['upload'] })),
      name: v.pipe(
        v.string(),
        v.description('The name of the file'),
        v.metadata({ examples: ['Screenshot.png'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The url of the file. This is a temporary URL and will expire after 30 minutes.',
        ),
        v.metadata({ examples: ['https://intercom-attachments-1.com/.../Screenshot.png'] }),
      ),
      content_type: v.pipe(
        v.string(),
        v.description('The type of file'),
        v.metadata({ examples: ['image/png'] }),
      ),
      filesize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The size of the file in bytes'),
        v.metadata({ examples: [11308309] }),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The width of the file in pixels, if applicable'),
        v.metadata({ examples: [3024] }),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The height of the file in pixels, if applicable'),
        v.metadata({ examples: [1964] }),
      ),
    }),
  ),
  v.description('The value describing a file upload set for a custom attribute'),
)

export type FileAttribute = v.InferOutput<typeof FileAttributeSchema>

export const ConversationExternalReferenceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          'The type of external system the reference points to. Possible values include `zendesk_ticket`, `zendesk_sunshine_conversation`, `salesforce_case`, `salesforce_in_app_message_conversation`, `freshdesk_ticket`, `freshchat_conversation`, `hubspot_conversation`, `custom_helpdesk_conversation`, `api_conversation`.',
        ),
        v.metadata({ examples: ['zendesk_ticket'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The identifier of the record in the external system. Always serialized as a string, since some external IDs exceed 32-bit integer range.',
        ),
        v.metadata({ examples: ['3633338'] }),
      ),
    }),
  ),
  v.description(
    'A reference linking a conversation to a record in an external helpdesk or CRM system, surfaced for Fin Standalone workspaces.',
  ),
)

export type ConversationExternalReference = v.InferOutput<
  typeof ConversationExternalReferenceSchema
>

export const ConversationMonitorEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      monitor_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the monitor that produced this evaluation.'),
        v.metadata({ examples: ['12345'] }),
      ),
      monitor_name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the monitor at the time of evaluation. Null if the monitor has since been deleted.',
        ),
        v.metadata({ examples: ['Customer complaint handling'] }),
      ),
      monitor_type: v.pipe(
        v.nullable(v.string()),
        v.description('The type of the monitor. Null if the monitor has since been deleted.'),
        v.metadata({ examples: ['prompt'] }),
      ),
      result: v.pipe(
        v.string(),
        v.description(
          "The evaluation outcome reported by the monitor: `included` (the conversation matches the monitor's criteria), `excluded`, `error` or `awaiting_async_data`.",
        ),
        v.metadata({ examples: ['included'] }),
      ),
      explanation: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The reasoning provided by the monitor for its result. May be null if no reasoning was generated.',
        ),
        v.metadata({ examples: ['The customer mentioned wanting a refund without resolution.'] }),
      ),
      evaluated_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The time the monitor evaluated this conversation. Null in the rare case the underlying record's timestamp is not yet set.",
        ),
        v.metadata({ examples: [1719493065] }),
      ),
    }),
  ),
  v.description(
    'A QA monitor evaluation of this conversation. Returned in the `monitor_evaluations` array on conversation responses when `include_monitors=true` is passed.',
  ),
)

export type ConversationMonitorEvaluation = v.InferOutput<
  typeof ConversationMonitorEvaluationSchema
>

export const ConversationScorecardReviewedTeammateSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['ai', 'admin']),
        v.description(
          'The kind of reviewee. `ai` if the conversation was handled by Fin or scored without a specific teammate; `admin` if a specific teammate was reviewed.',
        ),
        v.metadata({ examples: ['admin'] }),
      ),
      admin_id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the admin who was reviewed. Present only when `type` is `admin`.'),
        v.metadata({ examples: ['991267715'] }),
      ),
    }),
  ),
  v.description(
    'The teammate (or AI agent) whose handling of the conversation was reviewed by this scorecard.',
  ),
)

export type ConversationScorecardReviewedTeammate = v.InferOutput<
  typeof ConversationScorecardReviewedTeammateSchema
>

export const ConversationScorecardReviewerSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['ai', 'admin']),
          v.description(
            'The kind of reviewer. `ai` if the review is assigned to Fin; `admin` if it is assigned to a teammate.',
          ),
          v.metadata({ examples: ['admin'] }),
        ),
        admin_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The id of the admin the review is assigned to. Present only when `type` is `admin`.',
          ),
          v.metadata({ examples: ['884120017'] }),
        ),
      }),
    ),
  ),
  v.description(
    'Who the review of this scorecard is assigned to. `ai` when it is assigned to Fin; `admin` when it is assigned to a teammate. Null when no review exists for this scorecard or the review is unassigned.',
  ),
)

export type ConversationScorecardReviewer = v.InferOutput<
  typeof ConversationScorecardReviewerSchema
>

export const ConversationScorecardSubmittedBySchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['ai', 'admin']),
          v.description(
            'The kind of submitter. `ai` if Fin submitted the review; `admin` if a teammate did.',
          ),
          v.metadata({ examples: ['admin'] }),
        ),
        admin_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The id of the admin who submitted the review. Present only when `type` is `admin`.',
          ),
          v.metadata({ examples: ['884120017'] }),
        ),
      }),
    ),
  ),
  v.description(
    'Who last submitted the review of this scorecard, which can differ from the `reviewer` it is assigned to. `ai` when Fin submitted it; `admin` when a teammate did. Null while the review is unreviewed or when no review exists for this scorecard.',
  ),
)

export type ConversationScorecardSubmittedBy = v.InferOutput<
  typeof ConversationScorecardSubmittedBySchema
>

export const ConversationScorecardRevisedBySchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['ai', 'admin']),
          v.description(
            'The kind of reviser. `ai` if Fin changed the review; `admin` if a teammate did.',
          ),
          v.metadata({ examples: ['admin'] }),
        ),
        admin_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The id of the admin who last changed the review. Present only when `type` is `admin`.',
          ),
          v.metadata({ examples: ['884120017'] }),
        ),
      }),
    ),
  ),
  v.description(
    'Who last changed the review of this scorecard after it was submitted. `ai` when Fin made the change; `admin` when a teammate did. Null while the review is unreviewed, when it has not been changed since it was submitted, or when no review exists for this scorecard.',
  ),
)

export type ConversationScorecardRevisedBy = v.InferOutput<
  typeof ConversationScorecardRevisedBySchema
>

export const ConversationScorecardNoteAuthorSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['ai', 'admin']),
          v.description(
            'The kind of author. `admin` when a teammate wrote the note; `ai` when Fin did.',
          ),
          v.metadata({ examples: ['admin'] }),
        ),
        admin_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The id of the admin who wrote the note. Present only when `type` is `admin`.',
          ),
          v.metadata({ examples: ['884120017'] }),
        ),
      }),
    ),
  ),
  v.description('Who wrote the note. Null when the teammate who wrote it has since been deleted.'),
)

export type ConversationScorecardNoteAuthor = v.InferOutput<
  typeof ConversationScorecardNoteAuthorSchema
>

export const ConversationScorecardNoteSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The id of the note.'),
        v.metadata({ examples: ['9001'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the note was created.'),
        v.metadata({ examples: [1734537900] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The time the note was last edited. Equal to `created_at` when the note has never been edited.',
        ),
        v.metadata({ examples: [1734537900] }),
      ),
      author: ConversationScorecardNoteAuthorSchema,
      body: v.pipe(
        v.string(),
        v.description(
          'The text of the note exactly as the teammate entered it. Plain text; it is not rendered as HTML.',
        ),
        v.metadata({ examples: ['Great empathy in the second reply.'] }),
      ),
    }),
  ),
  v.description('A note a teammate left on the QA review of this scorecard.'),
)

export type ConversationScorecardNote = v.InferOutput<typeof ConversationScorecardNoteSchema>

export const ConversationScorecardEvaluatorReasonSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.string()),
        v.description("The name of the reason. Null if the reason's name could not be resolved."),
        v.metadata({ examples: ['Clear and concise'] }),
      ),
    }),
  ),
  v.description("A single structured reason assigned to an evaluator's result."),
)

export type ConversationScorecardEvaluatorReason = v.InferOutput<
  typeof ConversationScorecardEvaluatorReasonSchema
>

export const ConversationScorecardEvaluatorResultSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The evaluator's selected value (typically a label such as `pass`, `fail`, or a category identifier).",
        ),
        v.metadata({ examples: ['pass'] }),
      ),
      value_label: v.pipe(
        v.string(),
        v.description(
          'The label of the rating option matching `value` (for example `Needs improvement`). Omitted when the label could not be resolved.',
        ),
        v.metadata({ examples: ['Pass'] }),
      ),
      source: v.pipe(
        v.nullable(v.string()),
        v.description('The origin of the result (for example, `ai` or `human`).'),
        v.metadata({ examples: ['ai'] }),
      ),
      reasoning: v.pipe(
        v.nullable(v.string()),
        v.description('A free-text explanation of the result.'),
        v.metadata({
          examples: ['The agent acknowledged the issue and resolved it within the same response.'],
        }),
      ),
      reason_ids: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Identifiers for structured reasons assigned to the result, if any.'),
        v.metadata({ examples: [['101', '102']] }),
      ),
      reasons: v.pipe(
        v.array(ConversationScorecardEvaluatorReasonSchema),
        v.description(
          'The structured reasons chosen for this result. Omitted when none were chosen.',
        ),
        v.metadata({ examples: [[{ name: 'Clear and concise' }, { name: 'Empathetic tone' }]] }),
      ),
      other_text: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Free-text entered by the reviewer to supplement or stand in for the structured `reason_ids` — typically captured when the reviewer selects an "Other" option or adds a custom note. Null when not provided.',
        ),
        v.metadata({
          examples: [
            'Agent acknowledged the issue but missed the follow-up question about billing.',
          ],
        }),
      ),
    }),
  ),
  v.description('The outcome of a single evaluator within a scorecard.'),
)

export type ConversationScorecardEvaluatorResult = v.InferOutput<
  typeof ConversationScorecardEvaluatorResultSchema
>

export const ConversationScorecardEvaluatorSchema = v.pipe(
  v.partial(
    v.object({
      evaluator_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the evaluator (criterion) within the scorecard.'),
        v.metadata({ examples: ['54321'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The name of the evaluator (criterion). Null if the evaluator's name could not be resolved.",
        ),
        v.metadata({ examples: ['Tone of voice'] }),
      ),
      result: v.pipe(
        v.nullable(ConversationScorecardEvaluatorResultSchema),
        v.description(
          "The evaluator's result for this conversation. Null if the evaluator was not scored.",
        ),
      ),
    }),
  ),
  v.description(
    'A single evaluator within a scorecard, including its result for this conversation.',
  ),
)

export type ConversationScorecardEvaluator = v.InferOutput<
  typeof ConversationScorecardEvaluatorSchema
>

export const ConversationScorecardSchema = v.pipe(
  v.partial(
    v.object({
      scorecard_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the scorecard definition.'),
        v.metadata({ examples: ['67890'] }),
      ),
      scorecard_version_id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the specific scorecard version that produced this result.',
        ),
        v.metadata({ examples: ['67891'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the scorecard.'),
        v.metadata({ examples: ['Standard QA Review'] }),
      ),
      scorecard_type: v.pipe(
        v.string(),
        v.description('The type of scorecard.'),
        v.metadata({ examples: ['human'] }),
      ),
      passed: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether the conversation passed the scorecard. Null when the scorecard has not been scored.',
        ),
        v.metadata({ examples: [true] }),
      ),
      score: v.pipe(
        v.nullable(v.number()),
        v.description(
          'The numeric score for the scorecard. Null when the scorecard has not been scored.',
        ),
        v.metadata({ examples: [0.85] }),
      ),
      ai_score: v.pipe(
        v.nullable(v.number()),
        v.description(
          'The numeric score produced by AI evaluation, if applicable. Null when not AI-scored.',
        ),
        v.metadata({ examples: [0.9] }),
      ),
      evaluated_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The time the scorecard was last evaluated. Null in the rare case the underlying record's timestamp is not yet set.",
        ),
        v.metadata({ examples: [1719493065] }),
      ),
      reviewed_teammate: ConversationScorecardReviewedTeammateSchema,
      reviewer: ConversationScorecardReviewerSchema,
      review_status: v.pipe(
        v.nullable(
          v.picklist([
            'unreviewed',
            'submitted',
            'passed_review',
            'needs_fix',
            'wont_fix',
            'fix_complete',
          ]),
        ),
        v.description(
          "The status of the review of this scorecard, as shown in the QA reviews list in Intercom. `unreviewed` while the review is waiting for a reviewer's verdict; `submitted` once the review has been submitted; `passed_review`, `needs_fix`, `wont_fix` or `fix_complete` when a teammate set a specific outcome. Null when no review exists for this scorecard.",
        ),
        v.metadata({ examples: ['submitted'] }),
      ),
      submitted_by: ConversationScorecardSubmittedBySchema,
      revised_by: ConversationScorecardRevisedBySchema,
      notes: v.pipe(
        v.array(ConversationScorecardNoteSchema),
        v.description(
          'The notes teammates left on the QA review linked to this scorecard entry. Empty when the scorecard has no linked review.',
        ),
        v.metadata({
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
      evaluators: v.pipe(
        v.array(ConversationScorecardEvaluatorSchema),
        v.description('Per-evaluator results within this scorecard.'),
      ),
    }),
  ),
  v.description(
    'A QA scorecard result for this conversation. Returned in the `scorecards` array on conversation responses when `include_scorecards=true` is passed.',
  ),
)

export type ConversationScorecard = v.InferOutput<typeof ConversationScorecardSchema>

export const ConversationListItemSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Always conversation.'),
        v.metadata({ examples: ['conversation'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id representing the conversation.'),
        v.metadata({ examples: ['1295'] }),
      ),
      title: v.pipe(
        v.nullable(v.string()),
        v.description('The title given to the conversation.'),
        v.metadata({ examples: ['Conversation Title'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the conversation was created.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The last time the conversation was updated.'),
        v.metadata({ examples: [1663597260] }),
      ),
      waiting_since: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
        ),
        v.metadata({ examples: [1663597260] }),
      ),
      snoozed_until: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
        ),
        v.metadata({ examples: [1663597260] }),
      ),
      open: v.pipe(
        v.boolean(),
        v.description('Indicates whether a conversation is open (true) or closed (false).'),
        v.metadata({ examples: [true] }),
      ),
      state: v.pipe(
        v.picklist(['open', 'closed', 'snoozed']),
        v.description('Can be set to "open", "closed" or "snoozed".'),
        v.metadata({ examples: ['open'] }),
      ),
      read: v.pipe(
        v.boolean(),
        v.description('Indicates whether a conversation has been read.'),
        v.metadata({ examples: [true] }),
      ),
      priority: v.pipe(
        v.picklist(['none', 'low', 'medium', 'high', 'urgent']),
        v.description(
          'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
        ),
        v.metadata({ examples: ['high'] }),
      ),
      admin_assignee_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
        ),
        v.metadata({ examples: [0] }),
      ),
      team_assignee_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
        ),
        v.metadata({ examples: [5017691] }),
      ),
      company: v.pipe(
        v.nullable(CompanySchema),
        v.description('The company associated with the conversation.'),
      ),
      tags: TagsSchema,
      conversation_rating: ConversationRatingSchema,
      source: ConversationSourceSchema,
      contacts: ConversationContactsSchema,
      teammates: ConversationTeammatesSchema,
      custom_attributes: CustomAttributesSchema,
      first_contact_reply: ConversationFirstContactReplySchema,
      sla_applied: SlaAppliedSchema,
      statistics: ConversationStatisticsSchema,
      linked_objects: LinkedObjectListSchema,
      ai_agent_participated: v.pipe(
        v.boolean(),
        v.description('Indicates whether the AI Agent participated in the conversation.'),
        v.metadata({ examples: [true] }),
      ),
      ai_agent: v.nullable(AiAgentSchema),
      sales_agent_participated: v.pipe(
        v.boolean(),
        v.description('Indicates whether the Sales Agent participated in the conversation.'),
        v.metadata({ examples: [false] }),
      ),
      sales_agent: v.nullable(SalesAgentSchema),
      channel: v.pipe(
        v.nullable(ConversationChannelSchema),
        v.description(
          'The channel through which the conversation was initiated and its current channel.',
        ),
      ),
      topics: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('Always `topic.list`.'),
              v.metadata({ examples: ['topic.list'] }),
            ),
            topics: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    type: v.pipe(
                      v.string(),
                      v.description('Always `topic`.'),
                      v.metadata({ examples: ['topic'] }),
                    ),
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The id of the topic.'),
                      v.metadata({ examples: [4521] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the topic.'),
                      v.metadata({ examples: ['Billing'] }),
                    ),
                  }),
                ),
              ),
              v.description('The topics of the conversation.'),
            ),
            total_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of topics.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description(
          "The topics of the conversation. An empty object when the workspace doesn't use topics.",
        ),
      ),
      ticket: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description('Always `ticket`.'),
                v.metadata({ examples: ['ticket'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("The id of the ticket's conversation."),
                v.metadata({ examples: [1295] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('The link to the ticket in the inbox.'),
                v.metadata({
                  examples: ['https://app.intercom.com/a/apps/abcd1234/conversations/1295'],
                }),
              ),
              custom_attributes: v.pipe(
                v.record(
                  v.string(),
                  v.partial(
                    v.object({
                      value: v.pipe(
                        v.union([
                          v.nullable(v.string()),
                          v.number(),
                          v.boolean(),
                          v.array(v.pipe(v.number(), v.integer())),
                          FileAttributeSchema,
                        ]),
                        v.description('The value of the attribute.'),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The data type of the attribute.'),
                        v.metadata({ examples: ['string'] }),
                      ),
                    }),
                  ),
                ),
                v.description("The ticket's attributes, keyed by attribute name."),
              ),
              state: v.pipe(
                v.string(),
                v.description('The current state of the ticket.'),
                v.metadata({ examples: ['submitted'] }),
              ),
              ticket_type: v.pipe(
                v.string(),
                v.description('The name of the ticket type.'),
                v.metadata({ examples: ['Bug report'] }),
              ),
              ticket_type_description: v.pipe(
                v.string(),
                v.description('The description of the ticket type.'),
                v.metadata({ examples: ['Something is broken'] }),
              ),
              ticket_type_emoji: v.pipe(
                v.nullable(v.string()),
                v.description('The emoji of the ticket type.'),
                v.metadata({ examples: ['🐛'] }),
              ),
              ticket_custom_state_admin_label: v.pipe(
                v.nullable(v.string()),
                v.description("The label of the ticket's state as teammates see it."),
                v.metadata({ examples: ['Submitted'] }),
              ),
              ticket_custom_state_user_label: v.pipe(
                v.nullable(v.string()),
                v.description("The label of the ticket's state as the customer sees it."),
                v.metadata({ examples: ['Received'] }),
              ),
            }),
          ),
        ),
        v.description(
          'The ticket details when the conversation is a ticket. `null` for any other conversation.',
        ),
      ),
      external_references: v.pipe(
        v.array(ConversationExternalReferenceSchema),
        v.description(
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
        ),
        v.metadata({
          examples: [
            [
              { type: 'zendesk_ticket', id: '3633338' },
              { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
            ],
          ],
        }),
      ),
      monitor_evaluations: v.pipe(
        v.array(ConversationMonitorEvaluationSchema),
        v.description(
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
        ),
      ),
      scorecards: v.pipe(
        v.array(ConversationScorecardSchema),
        v.description(
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
        ),
      ),
    }),
  ),
  v.description('The data returned about your conversations when you list or search them.'),
)

export type ConversationListItem = v.InferOutput<typeof ConversationListItemSchema>

export const ConversationPartAuthorSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of the author'),
        v.metadata({ examples: ['admin'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the author'),
        v.metadata({ examples: ['274'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the author. `null` if the author is a contact that has since been archived or deleted.',
        ),
        v.metadata({ examples: ['Operator'] }),
      ),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description(
          'The email of the author. `null` if the author is a contact that has since been archived or deleted.',
        ),
        v.metadata({ examples: ['operator+abcd1234@intercom.io'] }),
      ),
      from_ai_agent: v.pipe(
        v.boolean(),
        v.description('If this conversation part was sent by the AI Agent'),
        v.metadata({ examples: [true] }),
      ),
      is_ai_answer: v.pipe(
        v.boolean(),
        v.description('If this conversation part body was generated by the AI Agent'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description(
    'The object who initiated the conversation, which can be a Contact, Admin or Team. Bots and campaigns send messages on behalf of Admins or Teams. For Twitter, this will be blank.',
  ),
)

export type ConversationPartAuthor = v.InferOutput<typeof ConversationPartAuthorSchema>

export const EmailMessageMetadataSchema = v.pipe(
  v.partial(
    v.object({
      subject: v.pipe(
        v.string(),
        v.description('The subject of the email'),
        v.metadata({ examples: ['Question about my order'] }),
      ),
      email_address_headers: v.pipe(
        v.array(EmailAddressHeaderSchema),
        v.description('A list of an email address headers.'),
      ),
      message_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier for the email message as specified in the Message-ID header',
        ),
        v.metadata({ examples: ['<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>'] }),
      ),
    }),
  ),
  v.description('Contains metadata if the message was sent as an email'),
)

export type EmailMessageMetadata = v.InferOutput<typeof EmailMessageMetadataSchema>

export const ConversationPartMetadataSchema = v.pipe(
  v.partial(
    v.object({
      quick_reply_options: v.pipe(
        v.array(QuickReplyOptionSchema),
        v.description(
          'The quick reply options sent by the Admin or bot, presented in this conversation part.',
        ),
      ),
      quick_reply_option_uuid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The unique identifier for the quick reply option that was clicked by the end user.',
        ),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    }),
  ),
  v.description('Metadata for a conversation part'),
)

export type ConversationPartMetadata = v.InferOutput<typeof ConversationPartMetadataSchema>

export const ConversationAttributeUpdatedByWorkflowSchema = v.pipe(
  v.partial(
    v.object({
      workflow: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the workflow'),
            v.metadata({ examples: ['Workflow 1'] }),
          ),
        }),
      ),
      attribute: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the CDA updated'),
            v.metadata({ examples: ['flight_category'] }),
          ),
        }),
      ),
      value: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Value of the CDA updated'),
            v.metadata({ examples: ['vip_status'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Contains details about the workflow that was triggered and any Custom Data Attributes (CDAs) that were modified during the workflow execution for conversation part type <code>conversation_attribute_updated_by_workflow</code>.',
  ),
)

export type ConversationAttributeUpdatedByWorkflow = v.InferOutput<
  typeof ConversationAttributeUpdatedByWorkflowSchema
>

export const ConversationAttributeUpdatedByAdminSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the CDA updated'),
            v.metadata({ examples: ['jira_issue_key'] }),
          ),
        }),
      ),
      value: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Current value of the CDA updated'),
            v.metadata({ examples: ['PROJ-007'] }),
          ),
          previous: v.pipe(
            v.nullable(v.string()),
            v.description('Previous value of the CDA'),
            v.metadata({ examples: ['PROJ-006'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Contains details about Custom Data Attributes (CDAs) that were modified by an admin (operator) for conversation part type <code>conversation_attribute_updated_by_admin</code>.',
  ),
)

export type ConversationAttributeUpdatedByAdmin = v.InferOutput<
  typeof ConversationAttributeUpdatedByAdminSchema
>

export const ConversationAttributeUpdatedByUserSchema = v.pipe(
  v.partial(
    v.object({
      attribute: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the CDA updated'),
            v.metadata({ examples: ['Priority'] }),
          ),
        }),
      ),
      value: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Current value of the CDA updated'),
            v.metadata({ examples: ['High'] }),
          ),
          previous: v.pipe(
            v.nullable(v.string()),
            v.description('Previous value of the CDA (null for older events)'),
            v.metadata({ examples: ['Medium'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Contains details about Custom Data Attributes (CDAs) that were modified by a user for conversation part type <code>conversation_attribute_updated_by_user</code>.',
  ),
)

export type ConversationAttributeUpdatedByUser = v.InferOutput<
  typeof ConversationAttributeUpdatedByUserSchema
>

export const CustomActionStartedSchema = v.pipe(
  v.partial(
    v.object({
      action: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the action'),
            v.metadata({ examples: ['Jira Create Issue'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Contains details about name of the action that was initiated for conversation part type <code>custom_action_started</code>.',
  ),
)

export type CustomActionStarted = v.InferOutput<typeof CustomActionStartedSchema>

export const CustomActionFinishedSchema = v.pipe(
  v.partial(
    v.object({
      action: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the action'),
            v.metadata({ examples: ['Jira Create Issue'] }),
          ),
          result: v.pipe(
            v.picklist(['success', 'failed']),
            v.description('Status of the action'),
            v.metadata({ examples: ['success'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Contains details about final status of the completed action for conversation part type <code>custom_action_finished</code>.',
  ),
)

export type CustomActionFinished = v.InferOutput<typeof CustomActionFinishedSchema>

export const OperatorWorkflowEventSchema = v.pipe(
  v.partial(
    v.object({
      workflow: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the workflow'),
            v.metadata({ examples: ['Custom Bot 1'] }),
          ),
        }),
      ),
      event: v.partial(
        v.object({
          type: v.pipe(
            v.string(),
            v.description('Type of the workflow event initiated'),
            v.metadata({ examples: ['wait_finished'] }),
          ),
          result: v.pipe(
            v.string(),
            v.description('Result of the workflow event'),
            v.metadata({ examples: ['Finsihed waiting'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Contains details about name of the workflow for conversation part type <code>operator_workflow_event</code>.',
  ),
)

export type OperatorWorkflowEvent = v.InferOutput<typeof OperatorWorkflowEventSchema>

export const CallSummarySchema = v.pipe(
  v.partial(
    v.object({
      call_id: v.pipe(
        v.string(),
        v.description('The id of the call the summary describes'),
        v.metadata({ examples: ['3822007689'] }),
      ),
    }),
  ),
  v.description(
    'Contains the id of the call the summary describes, for conversation part type <code>call_summary</code>. A conversation can contain several calls, and therefore several call summaries, so this identifies which call each summary belongs to. The id matches the <code>id</code> returned by the Calls API and by the <code>call.started</code>, <code>call.ended</code>, <code>call.recording_available</code> and <code>call.transcription_available</code> webhook topics.',
  ),
)

export type CallSummary = v.InferOutput<typeof CallSummarySchema>

export const AiAgentEventOtpEmailVerificationFailedSchema = v.pipe(
  v.partial(
    v.object({
      event: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('The event type'),
              v.metadata({ examples: ['otp_email_verification_failed'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('A readable label for the event'),
              v.metadata({ examples: ['OTP email verification failed'] }),
            ),
            data: v.pipe(
              v.partial(
                v.object({
                  otp_email_verification_failed: v.pipe(
                    v.partial(
                      v.object({
                        reason: v.pipe(
                          v.string(),
                          v.description(
                            'Why the one-time passcode email could not verify the contact. Treat this as a free-form string and fall back to <code>value</code> for a reason you do not recognise. <code>no_email</code> means the contact has no email address on record.',
                          ),
                          v.metadata({ examples: ['no_email'] }),
                        ),
                      }),
                    ),
                    v.description('Details of the failed verification'),
                    v.metadata({ examples: [{ reason: 'no_email' }] }),
                  ),
                }),
              ),
              v.description(
                'Data recorded with the event. Empty when the failure was recorded without a reason.',
              ),
              v.metadata({ examples: [{ otp_email_verification_failed: { reason: 'no_email' } }] }),
            ),
          }),
        ),
        v.description('The event the part records'),
        v.metadata({
          examples: [
            {
              type: 'otp_email_verification_failed',
              value: 'OTP email verification failed',
              data: { otp_email_verification_failed: { reason: 'no_email' } },
            },
          ],
        }),
      ),
    }),
  ),
  v.description(
    'Contains the reason Fin could not verify a contact by one-time passcode email, for conversation part type <code>ai_agent_event</code> when the event type is <code>otp_email_verification_failed</code>. Other <code>ai_agent_event</code> event types are not described here.',
  ),
)

export type AiAgentEventOtpEmailVerificationFailed = v.InferOutput<
  typeof AiAgentEventOtpEmailVerificationFailedSchema
>

export const EventDetailsSchema = v.union([
  ConversationAttributeUpdatedByWorkflowSchema,
  ConversationAttributeUpdatedByAdminSchema,
  ConversationAttributeUpdatedByUserSchema,
  CustomActionStartedSchema,
  CustomActionFinishedSchema,
  OperatorWorkflowEventSchema,
  CallSummarySchema,
  AiAgentEventOtpEmailVerificationFailedSchema,
])

export type EventDetails = v.InferOutput<typeof EventDetailsSchema>

export const ConversationPartSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Always conversation_part'),
        v.metadata({ examples: ['conversation_part'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id representing the conversation part.'),
        v.metadata({ examples: ['3'] }),
      ),
      part_type: v.pipe(
        v.string(),
        v.description('The type of conversation part.'),
        v.metadata({ examples: ['comment'] }),
      ),
      body: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        ),
        v.metadata({ examples: ['<p>Okay!</p>'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the conversation part was created.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The last time the conversation part was updated.'),
        v.metadata({ examples: [1663597260] }),
      ),
      notified_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the user was notified with the conversation part.'),
        v.metadata({ examples: [1663597260] }),
      ),
      assigned_to: v.pipe(
        v.nullable(ReferenceSchema),
        v.description(
          'The assignee this conversation_part assigned the conversation to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the conversation, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
        ),
      ),
      admin_assignee_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The id of the teammate that this conversation_part assigned the conversation to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
        ),
        v.metadata({ examples: [991267715] }),
      ),
      team_assignee_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The id of the team that this conversation_part assigned the conversation to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
        ),
        v.metadata({ examples: [5017691] }),
      ),
      author: ConversationPartAuthorSchema,
      attachments: v.pipe(
        v.array(PartAttachmentSchema),
        v.description('A list of attachments for the part.'),
      ),
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description('The external id of the conversation part'),
        v.metadata({ examples: ['abcd1234'] }),
      ),
      redacted: v.pipe(
        v.boolean(),
        v.description('Whether or not the conversation part has been redacted.'),
        v.metadata({ examples: [false] }),
      ),
      email_message_metadata: v.nullable(EmailMessageMetadataSchema),
      metadata: v.nullable(ConversationPartMetadataSchema),
      state: v.pipe(
        v.picklist(['open', 'closed', 'snoozed']),
        v.description(
          'Indicates the current state of conversation when the conversation part was created.',
        ),
        v.metadata({ examples: ['open'] }),
      ),
      tags: v.pipe(
        v.nullable(v.array(TagBasicSchema)),
        v.description('A list of tags objects associated with the conversation part.'),
      ),
      event_details: v.nullable(EventDetailsSchema),
      app_package_code: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The app package code if this part was created via API. null if the part was not created via API.',
        ),
        v.metadata({ examples: ['test-integration'] }),
      ),
      translations: v.pipe(
        v.nullable(
          v.pipe(
            v.partial(
              v.looseObject({
                original: v.pipe(
                  v.string(),
                  v.description(
                    'The locale code identifying the language the reply was originally written in.',
                  ),
                  v.metadata({ examples: ['en'] }),
                ),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['original'].includes(key) || v.safeParse(v.string(), value).success,
              ),
            ),
          ),
        ),
        v.description(
          'A map of the reply text keyed by locale code. Backs the `conversation.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
        ),
        v.metadata({ examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }] }),
      ),
    }),
  ),
  v.description('A Conversation Part represents a message in the conversation.'),
)

export type ConversationPart = v.InferOutput<typeof ConversationPartSchema>

export const ConversationPartsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('conversation_part.list'),
        v.description(''),
        v.metadata({ examples: ['conversation_part.list'] }),
      ),
      conversation_parts: v.pipe(
        v.array(ConversationPartSchema),
        v.description(
          'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
        ),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(''),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description(
    'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
  ),
)

export type ConversationParts = v.InferOutput<typeof ConversationPartsSchema>

export const ConversationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Always conversation.'),
        v.metadata({ examples: ['conversation'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id representing the conversation.'),
        v.metadata({ examples: ['1295'] }),
      ),
      title: v.pipe(
        v.nullable(v.string()),
        v.description('The title given to the conversation.'),
        v.metadata({ examples: ['Conversation Title'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the conversation was created.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The last time the conversation was updated.'),
        v.metadata({ examples: [1663597260] }),
      ),
      waiting_since: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
        ),
        v.metadata({ examples: [1663597260] }),
      ),
      snoozed_until: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
        ),
        v.metadata({ examples: [1663597260] }),
      ),
      open: v.pipe(
        v.boolean(),
        v.description('Indicates whether a conversation is open (true) or closed (false).'),
        v.metadata({ examples: [true] }),
      ),
      state: v.pipe(
        v.picklist(['open', 'closed', 'snoozed']),
        v.description('Can be set to "open", "closed" or "snoozed".'),
        v.metadata({ examples: ['open'] }),
      ),
      read: v.pipe(
        v.boolean(),
        v.description('Indicates whether a conversation has been read.'),
        v.metadata({ examples: [true] }),
      ),
      priority: v.pipe(
        v.picklist(['none', 'low', 'medium', 'high', 'urgent']),
        v.description(
          'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
        ),
        v.metadata({ examples: ['high'] }),
      ),
      admin_assignee_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
        ),
        v.metadata({ examples: [0] }),
      ),
      team_assignee_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
        ),
        v.metadata({ examples: [5017691] }),
      ),
      company: v.pipe(
        v.nullable(CompanySchema),
        v.description('The company associated with the conversation.'),
      ),
      tags: TagsSchema,
      conversation_rating: ConversationRatingSchema,
      source: ConversationSourceSchema,
      contacts: ConversationContactsSchema,
      teammates: ConversationTeammatesSchema,
      custom_attributes: CustomAttributesSchema,
      first_contact_reply: ConversationFirstContactReplySchema,
      sla_applied: SlaAppliedSchema,
      statistics: ConversationStatisticsSchema,
      conversation_parts: ConversationPartsSchema,
      linked_objects: LinkedObjectListSchema,
      ai_agent_participated: v.pipe(
        v.boolean(),
        v.description('Indicates whether the AI Agent participated in the conversation.'),
        v.metadata({ examples: [true] }),
      ),
      ai_agent: v.nullable(AiAgentSchema),
      sales_agent_participated: v.pipe(
        v.boolean(),
        v.description('Indicates whether the Sales Agent participated in the conversation.'),
        v.metadata({ examples: [false] }),
      ),
      sales_agent: v.nullable(SalesAgentSchema),
      channel: v.pipe(
        v.nullable(ConversationChannelSchema),
        v.description(
          'The channel through which the conversation was initiated and its current channel.',
        ),
      ),
      external_references: v.pipe(
        v.array(ConversationExternalReferenceSchema),
        v.description(
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
        ),
        v.metadata({
          examples: [
            [
              { type: 'zendesk_ticket', id: '3633338' },
              { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
            ],
          ],
        }),
      ),
      monitor_evaluations: v.pipe(
        v.array(ConversationMonitorEvaluationSchema),
        v.description(
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
        ),
      ),
      scorecards: v.pipe(
        v.array(ConversationScorecardSchema),
        v.description(
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
        ),
      ),
    }),
  ),
  v.description(
    'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  ),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

export const ConversationDeletedSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the conversation.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
      ),
      object: v.pipe(
        v.picklist(['conversation', 'ticket']),
        v.description('`conversation`, or `ticket` when the deleted item is a ticket.'),
        v.metadata({ examples: ['conversation'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the conversation is deleted or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('deleted conversation object'),
)

export type ConversationDeleted = v.InferOutput<typeof ConversationDeletedSchema>

export const DeletedConversationItemSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `conversation`.",
        ),
        v.metadata({ examples: ['conversation'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the deleted conversation.'),
        v.metadata({ examples: ['512'] }),
      ),
      metrics_retained: v.pipe(
        v.boolean(),
        v.description('Whether reporting metrics are retained for this conversation ID'),
        v.metadata({ examples: [true] }),
      ),
      deleted_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time when the conversation was deleted.'),
        v.metadata({ examples: [1734537745] }),
      ),
    }),
  ),
  v.description(
    'A deleted conversation record containing its ID, metrics retained status and deletion timestamp.',
  ),
)

export type DeletedConversationItem = v.InferOutput<typeof DeletedConversationItemSchema>

export const CreateConversationStreamTokenRequestSchema = v.object({
  external_id: v.pipe(
    v.string(),
    v.description('The external ID of the contact to issue a token for.'),
    v.metadata({ examples: ['contact-1234'] }),
  ),
})

export type CreateConversationStreamTokenRequest = v.InferOutput<
  typeof CreateConversationStreamTokenRequestSchema
>

export const ConversationStreamTokenSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('conversation_stream_token'),
        v.description(
          "String representing the object's type. Always has the value `conversation_stream_token`.",
        ),
        v.metadata({ examples: ['conversation_stream_token'] }),
      ),
      expires_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the token expires, as a UNIX timestamp.'),
        v.metadata({ examples: [1731241200] }),
      ),
      stream: v.pipe(
        v.partial(
          v.object({
            provider: v.pipe(
              v.string(),
              v.description('The realtime provider that delivers the stream.'),
              v.metadata({ examples: ['ably'] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('The host to connect to.'),
              v.metadata({ examples: ['main.realtime.ably.net'] }),
            ),
            channel: v.pipe(
              v.string(),
              v.description('The channel to subscribe to.'),
              v.metadata({ examples: ['conversation_stream:abc123:6710a1b2c3d4e5f6a7b8c9d0'] }),
            ),
            token: v.pipe(
              v.string(),
              v.description('The token to connect with.'),
              v.metadata({ examples: ['<stream token>'] }),
            ),
          }),
        ),
        v.description('What the client needs to connect to the stream.'),
      ),
      links: v.pipe(
        v.partial(
          v.object({
            self: v.pipe(
              v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('The URL to request.'),
                    v.metadata({
                      examples: ['https://api.intercom.io/conversations/stream/token'],
                    }),
                  ),
                  method: v.pipe(
                    v.string(),
                    v.description('The HTTP method to use.'),
                    v.metadata({ examples: ['POST'] }),
                  ),
                }),
              ),
              v.description('The request that issues a new token for the contact.'),
            ),
            revoke: v.pipe(
              v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('The URL to request.'),
                    v.metadata({
                      examples: [
                        'https://api.intercom.io/conversations/stream/token?external_id=contact-1234',
                      ],
                    }),
                  ),
                  method: v.pipe(
                    v.string(),
                    v.description('The HTTP method to use.'),
                    v.metadata({ examples: ['DELETE'] }),
                  ),
                }),
              ),
              v.description('The request that revokes every active token for the contact.'),
            ),
          }),
        ),
        v.description('The requests you can make with this token.'),
      ),
    }),
  ),
  v.description(
    "A token that lets a contact's client subscribe to a realtime stream of their conversation events.",
  ),
)

export type ConversationStreamToken = v.InferOutput<typeof ConversationStreamTokenSchema>

export const DeletedConversationListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `conversations.list`.",
        ),
        v.metadata({ examples: ['conversations.list'] }),
      ),
      conversations: v.pipe(
        v.array(DeletedConversationItemSchema),
        v.description('The list of deleted conversation IDs.'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of items available.'),
        v.metadata({ examples: [10] }),
      ),
      pages: PagesLinkSchema,
    }),
  ),
  v.description('A paginated list of deleted conversation IDs.'),
)

export type DeletedConversationList = v.InferOutput<typeof DeletedConversationListSchema>

export const ConversationListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('conversation.list'),
        v.description('Always conversation.list'),
        v.metadata({ examples: ['conversation.list'] }),
      ),
      conversations: v.pipe(
        v.array(ConversationListItemSchema),
        v.description('The list of conversation objects'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of objects.'),
        v.metadata({ examples: [12345] }),
      ),
      pages: CursorPagesSchema,
    }),
  ),
  v.description(
    'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  ),
)

export type ConversationList = v.InferOutput<typeof ConversationListSchema>

export const RateConversationRequestSchema = v.object({
  intercom_user_id: v.pipe(
    v.string(),
    v.description('The unique identifier for the contact the rating request was sent to.'),
    v.metadata({ examples: ['6541f0a2c3d4e5f607182930'] }),
  ),
  rating: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
    v.description('The rating, from 1 to 5.'),
    v.metadata({ examples: [4] }),
  ),
  remark: v.optional(
    v.pipe(
      v.string(),
      v.description('Free text from the contact to go with the rating.'),
      v.metadata({ examples: ['Fast and friendly'] }),
    ),
  ),
})

export type RateConversationRequest = v.InferOutput<typeof RateConversationRequestSchema>

export const RatedConversationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('conversation_rating'),
        v.description(
          "String representing the object's type. Always has the value `conversation_rating`.",
        ),
        v.metadata({ examples: ['conversation_rating'] }),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the conversation.'),
        v.metadata({ examples: ['215471234567890'] }),
      ),
      rating: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The rating, from 1 to 5.'),
        v.metadata({ examples: [4] }),
      ),
      remark: v.pipe(
        v.nullable(v.string()),
        v.description('The free text left with the rating.'),
        v.metadata({ examples: ['Fast and friendly'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the rating request was created, as a UNIX timestamp.'),
        v.metadata({ examples: [1793664000] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the rating or remark last changed, as a UNIX timestamp.'),
        v.metadata({ examples: [1793664120] }),
      ),
      customer: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.picklist(['user', 'lead', 'visitor']),
              v.description('The type of contact.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The unique identifier for the contact.'),
              v.metadata({ examples: ['6541f0a2c3d4e5f607182930'] }),
            ),
          }),
        ),
        v.description('The contact who answered.'),
      ),
      teammate: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.picklist(['admin', 'bot', 'workflow']),
              v.description('`admin` for a teammate, `bot` for Fin, or `workflow` for a workflow.'),
              v.metadata({ examples: ['admin'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description(
                'The unique identifier for the teammate, Fin or workflow. For a deleted workflow, this is the identifier recorded with the rating.',
              ),
              v.metadata({ examples: ['12345'] }),
            ),
          }),
        ),
        v.description('Who was rated.'),
      ),
    }),
  ),
  v.description('The CSAT rating recorded on a conversation.'),
)

export type RatedConversation = v.InferOutput<typeof RatedConversationSchema>

export const TicketRequestCustomAttributesSchema = v.pipe(
  v.record(
    v.string(),
    v.union([
      v.nullable(v.string()),
      v.number(),
      v.boolean(),
      v.array(v.pipe(v.number(), v.integer())),
      v.array(v.string()),
    ]),
  ),
  v.description(
    'The attributes set on the ticket. When setting the default title and description attributes, the attribute keys that should be used are `_default_title_` and `_default_description_`. When setting ticket type attributes of the list attribute type, the key should be the attribute name and the value of the attribute should be the list item id, obtainable by [listing the ticket type](ref:get_ticket-types). For example, if the ticket type has an attribute called `priority` of type `list`, the key should be `priority` and the value of the attribute should be the guid of the list item (e.g. `de1825a0-0164-4070-8ca6-13e22462fa7e`). For a `files` attribute, pass an array of upload ids; for a `relationship` attribute, pass an array of related object ids as strings.',
  ),
  v.metadata({
    examples: [
      { _default_title_: 'Found a bug', _default_description_: 'The button is not working' },
    ],
  }),
)

export type TicketRequestCustomAttributes = v.InferOutput<
  typeof TicketRequestCustomAttributesSchema
>

export const ConvertConversationToTicketRequestSchema = v.pipe(
  v.object({
    ticket_type_id: v.pipe(
      v.string(),
      v.description('The ID of the type of ticket you want to convert the conversation to'),
      v.metadata({ examples: ['1234'] }),
    ),
    ticket_state_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the ticket state associated with the ticket type.'),
      ),
    ),
    attributes: v.optional(TicketRequestCustomAttributesSchema),
  }),
  v.description('You can convert a Conversation to a Ticket'),
)

export type ConvertConversationToTicketRequest = v.InferOutput<
  typeof ConvertConversationToTicketRequestSchema
>

export const ConvertVisitorRequestSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('Represents the role of the Contact model. Accepts `lead` or `user`.'),
      v.metadata({ examples: ['user'] }),
    ),
    user: v.optional(
      v.pipe(
        v.union([v.any(), v.any(), v.any()]),
        v.description(
          'The unique identifiers retained after converting or merging. Required when `type` is `user`; not read when `type` is `lead`.',
        ),
      ),
    ),
    visitor: v.pipe(
      v.union([v.any(), v.any()]),
      v.description(
        'The unique identifiers to convert a single Visitor. One of `id` or `user_id` is required; an `email` on its own does not identify a visitor.',
      ),
    ),
  }),
  v.description('You can merge a Visitor to a Contact of role type lead or user.'),
)

export type ConvertVisitorRequest = v.InferOutput<typeof ConvertVisitorRequestSchema>

export const CreateAudienceRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the audience.'),
      v.metadata({ examples: ['VIP Customers'] }),
    ),
    predicates: v.optional(
      v.pipe(
        v.array(PredicateSchema),
        v.description('The predicates that define which contacts belong to the audience.'),
        v.metadata({
          examples: [
            [{ attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' }],
          ],
        }),
      ),
    ),
    role_predicates: v.optional(
      v.pipe(
        v.array(PredicateSchema),
        v.description(
          'Role-based predicates that further filter audience membership by contact role. Defaults to all three contact roles when omitted.',
        ),
        v.metadata({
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
    ),
  }),
  v.description('The request payload for creating an audience.'),
)

export type CreateAudienceRequest = v.InferOutput<typeof CreateAudienceRequestSchema>

export const CreateArticleRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description(
            "The title of the article. For multilingual articles, this will be the title of the default language's content. Required unless a title is provided in `translated_content` under the workspace's default Help Center locale.",
          ),
          v.metadata({ examples: ['Thanks for everything'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
          ),
          v.metadata({ examples: ['Description of the Article'] }),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
          ),
          v.metadata({ examples: ['<p>This is the body in html</p>'] }),
        ),
        body_markdown: v.pipe(
          v.string(),
          v.description(
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
          ),
          v.metadata({ examples: ['# Hello\n\nA paragraph with **bold** text.\n'] }),
        ),
        author_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. Required unless an `author_id` is provided in `translated_content` under the workspace's default Help Center locale.",
          ),
          v.metadata({ examples: [1295] }),
        ),
        state: v.pipe(
          v.picklist(['published', 'draft']),
          v.description(
            "Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content.",
          ),
          v.metadata({ examples: ['draft'] }),
        ),
        parent_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The id of the article's parent collection or section. An article without this field stands alone.",
          ),
          v.metadata({ examples: [18] }),
        ),
        parent_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'The ids of the parent collections to place this article in. Send an empty array to leave the article without a collection. When provided, this takes precedence over `parent_id`.',
          ),
          v.metadata({ examples: [[18, 19]] }),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            "The locale of the article's default content, for example `en`. Defaults to the locale of the help center that the parent collection belongs to when `parent_id` is sent, and otherwise to the default Help Center locale. Must be a locale supported by the workspace's Help Center.",
          ),
          v.metadata({ examples: ['en'] }),
        ),
        translated_content: v.pipe(
          ArticleTranslatedContentSchema,
          v.description(
            "Content for other locales, keyed by locale code. Content for the article's default locale can also be given here instead of at the top level. If it is given in both places, the values must match.",
          ),
        ),
        folder_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the folder to place this article in, or null to leave it without a folder.',
          ),
          v.metadata({ examples: [6] }),
        ),
        audience_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description(
            'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
        ai_chatbot_availability: v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
        ai_copilot_availability: v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
        ai_sales_agent_availability: v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
        scheduled_publish_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
        ),
        scheduled_unpublish_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future unpublish of the article. The same request must also publish the article (`state: "published"`), otherwise it returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
        ),
      }),
    ),
  ),
  v.description('You can create an Article'),
)

export type CreateArticleRequest = v.InferOutput<typeof CreateArticleRequestSchema>

export const CreateInternalArticleRequestSchema = v.pipe(
  v.nullable(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('The title of the article.'),
        v.metadata({ examples: ['Thanks for everything'] }),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
          ),
          v.metadata({ examples: ['<p>This is the body in html</p>'] }),
        ),
      ),
      body_markdown: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
          ),
          v.metadata({ examples: ['# Internal Guide\n\nSome instructions.\n'] }),
        ),
      ),
      json_blocks: v.optional(
        v.pipe(
          v.array(v.object({})),
          v.description(
            'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`.',
          ),
        ),
      ),
      locale: v.optional(
        v.pipe(
          v.string(),
          v.description('The locale of the article. Defaults to `en`.'),
          v.metadata({ examples: ['en'] }),
        ),
      ),
      author_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the author of the article.'),
        v.metadata({ examples: [1295] }),
      ),
      owner_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the owner of the article.'),
        v.metadata({ examples: [1295] }),
      ),
      folder_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the folder to place this article in. Pass `null` to leave it without a folder.',
          ),
          v.metadata({ examples: [6] }),
        ),
      ),
      audience_ids: v.optional(
        v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description(
            'The list of audience IDs to target this internal article to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
      ai_chatbot_availability: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the internal article should be available for AI Chatbot (Fin). Defaults to false.',
        ),
        v.metadata({ examples: [true] }),
      ),
      ai_copilot_availability: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the internal article should be available for AI Copilot. Defaults to false.',
        ),
        v.metadata({ examples: [true] }),
      ),
      ai_sales_agent_availability: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the internal article should be available for AI Sales Agent. Defaults to false.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('You can create an Internal Article'),
)

export type CreateInternalArticleRequest = v.InferOutput<typeof CreateInternalArticleRequestSchema>

export const CreateCollectionRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the collection. For multilingual collections, this will be the name of the default language's content. Required unless a name is provided in `translated_content` under the workspace's default Help Center locale.",
        ),
        v.metadata({ examples: ['collection 51'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
        ),
        v.metadata({ examples: ['English description'] }),
      ),
      icon: v.pipe(
        v.string(),
        v.description(
          'The icon of the collection, for example `book-bookmark`. Defaults to `book-bookmark`.',
        ),
        v.metadata({ examples: ['book-bookmark'] }),
      ),
      translated_content: v.nullable(GroupTranslatedContentSchema),
      parent_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the parent collection. If `null` then it will be created as the first level collection.',
        ),
        v.metadata({ examples: ['6871118'] }),
      ),
      help_center_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The id of the help center where the collection will be created. If `null` then it will be created in the default help center.',
        ),
        v.metadata({ examples: ['123'] }),
      ),
    }),
  ),
  v.description('You can create a collection'),
)

export type CreateCollectionRequest = v.InferOutput<typeof CreateCollectionRequestSchema>

export const CreateContactRequestSchema = v.pipe(
  v.union([v.any(), v.any(), v.any()]),
  v.description('Payload to create a contact'),
)

export type CreateContactRequest = v.InferOutput<typeof CreateContactRequestSchema>

export const CreateContentImportSourceRequestSchema = v.pipe(
  v.object({
    sync_behavior: v.pipe(
      v.literal('api'),
      v.description(
        'If you intend to create or update External Pages via the API, this should be set to `api`.',
      ),
      v.metadata({ examples: ['api'] }),
    ),
    status: v.pipe(
      v.optional(v.picklist(['active', 'deactivated']), 'active'),
      v.description('The status of the content import source.'),
      v.metadata({ examples: ['active'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name.',
      ),
      v.metadata({ examples: ['https://help.example.com'] }),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.nullable(
          v.union([v.pipe(v.number(), v.integer()), v.array(v.pipe(v.number(), v.integer()))]),
        ),
        v.description(
          'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers.',
        ),
        v.metadata({ examples: [[5678]] }),
      ),
    ),
  }),
  v.description('You can add an Content Import Source to your Fin Content Library.'),
)

export type CreateContentImportSourceRequest = v.InferOutput<
  typeof CreateContentImportSourceRequestSchema
>

export const CreateConversationRequestSchema = v.pipe(
  v.object({
    from: v.object({
      type: v.pipe(
        v.picklist(['lead', 'user']),
        v.description('The role associated to the contact - user or lead.'),
        v.metadata({ examples: ['user'] }),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(24)),
          v.description(
            'The identifier for the contact which is given by Intercom. Provide one of `id`, `user_id` or `email`. If you send more than one, `id` is used first, then `user_id`.',
          ),
          v.metadata({ examples: ['536e564f316c83104c000020'] }),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The external identifier you gave the user. Matches users only; for a lead, use `id` or `email`.',
          ),
          v.metadata({ examples: ['25'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The contact's email. Matches a user or a lead, depending on `type`. Used only when `user_id` isn't sent. If several leads share the email and it's the only identifier sent, the request fails with `multiple_users`; use `id` instead.",
          ),
          v.metadata({ examples: ['joe@example.com'] }),
        ),
      ),
    }),
    body: v.pipe(
      v.string(),
      v.description('The content of the message. HTML is not supported.'),
      v.metadata({ examples: ['Hello'] }),
    ),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the email. Only applicable if the message type is email.'),
        v.metadata({ examples: ['Thanks for everything'] }),
      ),
    ),
    attachment_urls: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.url())), v.maxLength(10)),
        v.description(
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The time the conversation was created as a UTC Unix timestamp. If not provided, the current time will be used. This field is only recommneded for migrating past conversations from another source into Intercom.',
        ),
        v.metadata({ examples: [1671028894] }),
      ),
    ),
    brand_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the brand to associate with this conversation.'),
        v.metadata({ examples: ['123'] }),
      ),
    ),
  }),
  v.description(
    'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  ),
)

export type CreateConversationRequest = v.InferOutput<typeof CreateConversationRequestSchema>

export const CreateDataAttributeRequestSchema = v.pipe(
  v.union([
    v.object({
      data_type: v.optional(v.literal('options')),
      options: v.pipe(
        v.array(v.partial(v.object({ value: v.string() }))),
        v.description(
          'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
        ),
        v.metadata({ examples: [[{ value: '1-10' }, { value: '11-50' }]] }),
      ),
    }),
    v.partial(
      v.object({ data_type: v.picklist(['string', 'integer', 'float', 'boolean', 'date']) }),
    ),
  ]),
  v.description(''),
)

export type CreateDataAttributeRequest = v.InferOutput<typeof CreateDataAttributeRequestSchema>

export const CreateDataEventRequestSchema = v.pipe(
  v.union([v.any(), v.any(), v.any()]),
  v.description(''),
)

export type CreateDataEventRequest = v.InferOutput<typeof CreateDataEventRequestSchema>

export const CreateDataEventSummariesRequestSchema = v.pipe(
  v.union([v.any(), v.any(), v.any()]),
  v.description(
    'You can send a list of event summaries for a user. Each event summary should contain the event name, the time the event occurred, and the number of times the event occurred. The event name should be a past tense "verb-noun" combination, to improve readability, for example `updated-plan`.',
  ),
)

export type CreateDataEventSummariesRequest = v.InferOutput<
  typeof CreateDataEventSummariesRequestSchema
>

export const CreateDataExportsRequestSchema = v.pipe(
  v.object({
    created_at_after: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The start date that you request data for. It must be formatted as a unix timestamp.',
      ),
      v.metadata({ examples: [1527811200] }),
    ),
    created_at_before: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The end date that you request data for. It must be formatted as a unix timestamp.',
      ),
      v.metadata({ examples: [1527811200] }),
    ),
  }),
  v.description('Request for creating a data export'),
)

export type CreateDataExportsRequest = v.InferOutput<typeof CreateDataExportsRequestSchema>

export const CreateExternalPageRequestSchema = v.pipe(
  v.object({
    title: v.pipe(
      v.string(),
      v.description('The title of the external page.'),
      v.metadata({ examples: ['Getting started with...'] }),
    ),
    html: v.pipe(
      v.string(),
      v.description('The body of the external page in HTML.'),
      v.metadata({ examples: ['<p>Hello world!</p>'] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. When a URL is not present, Fin will not reference the source.',
        ),
        v.metadata({ examples: ['https://help.example.com/en/articles/1234-getting-started'] }),
      ),
    ),
    ai_agent_availability: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the external page should be used to answer questions by AI Agent. Will not default when updating an existing external page.',
      ),
      v.metadata({ examples: [true] }),
    ),
    ai_copilot_availability: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the external page should be used to answer questions by AI Copilot. Will not default when updating an existing external page.',
      ),
      v.metadata({ examples: [true] }),
    ),
    ai_sales_agent_availability: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the external page should be used to answer questions by AI Sales Agent. Will not default when updating an existing external page.',
      ),
      v.metadata({ examples: [true] }),
    ),
    locale: v.pipe(
      v.string(),
      v.description(
        'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
      ),
      v.metadata({ examples: ['en'] }),
    ),
    source_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
      ),
      v.metadata({ examples: [1234] }),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'The identifier for the external page which was given by the source. Must be unique for the source.',
      ),
      v.metadata({ examples: ['5678'] }),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The list of audience IDs to target this external page to for Fin AI Agent. Omitting the field keeps the default audience inherited from the source. Pass `[]` to clear all audience memberships, including the inherited ones. If an external page already exists with the specified source_id and external_id, omitting the field leaves its audience memberships unchanged. Unknown audience IDs return a `404` error.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
    ),
  }),
  v.description('You can add an External Page to your Fin Content Library.'),
)

export type CreateExternalPageRequest = v.InferOutput<typeof CreateExternalPageRequestSchema>

export const RecipientSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['user', 'lead']),
      v.description('The role associated to the contact - `user` or `lead`.'),
      v.metadata({ examples: ['user'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The identifier for the contact which is given by Intercom.'),
      v.metadata({ examples: ['536e564f316c83104c000020'] }),
    ),
  }),
  v.description('A recipient of a message'),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const CreateMessageRequestSchema = v.pipe(
  v.nullable(v.union([v.any(), v.any(), v.any()])),
  v.description('You can create a message'),
)

export type CreateMessageRequest = v.InferOutput<typeof CreateMessageRequestSchema>

export const CreateOrUpdateCompanyRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the Company. Leading and trailing whitespace is removed.'),
          v.metadata({ examples: ['Intercom'] }),
        ),
        company_id: v.pipe(
          v.string(),
          v.description("The company id you have defined for the company. Can't be updated"),
          v.metadata({ examples: ['625e90fc55ab113b6d92175f'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('An alternative name for `company_id`. Supply this or `company_id`.'),
          v.metadata({ examples: ['625e90fc55ab113b6d92175f'] }),
        ),
        plan: v.pipe(
          v.string(),
          v.description('The name of the plan you have associated with the company.'),
          v.metadata({ examples: ['Enterprise'] }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of employees in this company.'),
          v.metadata({ examples: [100] }),
        ),
        website: v.pipe(
          v.string(),
          v.description(
            "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
          ),
          v.metadata({ examples: ['https://www.example.com'] }),
        ),
        industry: v.pipe(
          v.string(),
          v.description('The industry that this company operates in.'),
          v.metadata({ examples: ['Manufacturing'] }),
        ),
        custom_attributes: v.pipe(
          v.record(
            v.string(),
            v.union([
              v.nullable(v.string()),
              v.pipe(v.number(), v.integer()),
              v.number(),
              v.boolean(),
            ]),
          ),
          v.description(
            "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
          ),
          v.metadata({
            examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
          }),
        ),
        remote_created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the company was created by you.'),
          v.metadata({ examples: [1394531169] }),
        ),
        update_last_request_at: v.pipe(
          v.boolean(),
          v.description("Set to true to update the company's last seen time to now."),
          v.metadata({ examples: [true] }),
        ),
        monthly_spend: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
          ),
          v.metadata({ examples: [1000] }),
        ),
      }),
    ),
  ),
  v.description(
    'You can create or update a Company. Send either `company_id` or `id`; a request with neither returns a `400` error.',
  ),
)

export type CreateOrUpdateCompanyRequest = v.InferOutput<typeof CreateOrUpdateCompanyRequestSchema>

export const UpdateCompanyRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the Company. Leading and trailing whitespace is removed.'),
          v.metadata({ examples: ['Intercom'] }),
        ),
        update_last_request_at: v.pipe(
          v.boolean(),
          v.description("Set to true to update the company's last seen time to now."),
          v.metadata({ examples: [true] }),
        ),
        plan: v.pipe(
          v.string(),
          v.description('The name of the plan you have associated with the company.'),
          v.metadata({ examples: ['Enterprise'] }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of employees in this company.'),
          v.metadata({ examples: [100] }),
        ),
        website: v.pipe(
          v.string(),
          v.description(
            "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
          ),
          v.metadata({ examples: ['https://www.example.com'] }),
        ),
        industry: v.pipe(
          v.string(),
          v.description('The industry that this company operates in.'),
          v.metadata({ examples: ['Manufacturing'] }),
        ),
        custom_attributes: v.pipe(
          v.record(
            v.string(),
            v.union([
              v.nullable(v.string()),
              v.pipe(v.number(), v.integer()),
              v.number(),
              v.boolean(),
            ]),
          ),
          v.description(
            "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
          ),
          v.metadata({
            examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
          }),
        ),
        remote_created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the company was created by you.'),
          v.metadata({ examples: [1394531169] }),
        ),
        monthly_spend: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
          ),
          v.metadata({ examples: [1000] }),
        ),
      }),
    ),
  ),
  v.description('You can update a Company'),
)

export type UpdateCompanyRequest = v.InferOutput<typeof UpdateCompanyRequestSchema>

export const CreateOrUpdateCustomObjectInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      external_id: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
        ),
      ),
      external_created_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      external_updated_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      custom_attributes: v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.union([
              v.nullable(v.string()),
              v.pipe(v.number(), v.integer()),
              v.number(),
              v.boolean(),
              v.array(v.string()),
            ]),
          ),
        ),
        v.description(
          'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
        ),
        v.metadata({ examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }] }),
      ),
    }),
  ),
  v.description('Payload to create or update a Custom Object instance'),
)

export type CreateOrUpdateCustomObjectInstanceRequest = v.InferOutput<
  typeof CreateOrUpdateCustomObjectInstanceRequestSchema
>

export const CreateOrUpdateTagRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(191)),
      v.description(
        'The name of the tag, which will be created if not found, or the new name for the tag if this is an update request. Names are case insensitive and can be at most 191 characters long. Creating a tag with a longer name returns a 400. When updating by `id`, a longer name or one that another tag already has returns 200 with the new name, but the tag keeps its old name.',
      ),
      v.metadata({ examples: ['Independent'] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The id of tag to updates.'),
        v.metadata({ examples: ['656452352'] }),
      ),
    ),
    ids_to_add: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The Intercom ids of the contacts or companies to apply the tag to. A contact id that does not exist returns a 404; a company id that does not exist is skipped. A 404 still leaves the tag created or renamed. The `users` and `companies` arrays in the response are always empty when this field is used.',
        ),
        v.metadata({ examples: [['536e564f316c83104c000020']] }),
      ),
    ),
    taggable_type: v.optional(
      v.pipe(
        v.picklist(['user', 'company']),
        v.description(
          'Whether the ids in `ids_to_add` are contacts or companies. Defaults to `user`.',
        ),
        v.metadata({ examples: ['user'] }),
      ),
    ),
  }),
  v.description(
    'You can create or update an existing tag, and optionally apply it to a list of contact or company ids.',
  ),
)

export type CreateOrUpdateTagRequest = v.InferOutput<typeof CreateOrUpdateTagRequestSchema>

export const CreatePhoneSwitchRequestSchema = v.pipe(
  v.nullable(
    v.object({
      phone: v.pipe(
        v.string(),
        v.description(
          'Phone number in E.164 format, that will receive the SMS to continue the conversation in the Messenger.',
        ),
        v.metadata({ examples: ['+1 1234567890'] }),
      ),
      custom_attributes: v.optional(
        v.pipe(
          v.record(v.string(), v.union([v.nullable(v.string()), v.number(), v.boolean()])),
          v.description(
            "Custom attributes to add to the user or lead's custom data attributes. Values are strings. Numbers and booleans are converted to strings. An empty string, or any array or object value, returns a `422` error with the key `context`. A `null` value is ignored.",
          ),
          v.metadata({ examples: [{ issue_type: 'Billing', priority: 'High' }] }),
        ),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The text of the contact's first message. When you send it, a conversation is created straight away with this text as its first message.",
          ),
          v.metadata({ examples: ['I need help with my invoice'] }),
        ),
      ),
      send_notification: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether to send the SMS with the link to the Messenger. When `false`, no SMS is sent.',
        ),
        v.metadata({ examples: [true] }),
      ),
      user_input_phone: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The phone number as the contact typed it, in national format. When sent with `country`, used in place of `phone` to read the number. `phone` is still required.',
          ),
          v.metadata({ examples: ['087 234 5678'] }),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The two-letter country code used to read `user_input_phone`. When `country` is `US`, Intercom also looks up the carrier to detect landlines.',
          ),
          v.metadata({ examples: ['IE'] }),
        ),
      ),
    }),
  ),
  v.description('You can create an phone switch'),
)

export type CreatePhoneSwitchRequest = v.InferOutput<typeof CreatePhoneSwitchRequestSchema>

export const CreateTicketReplyWithCommentRequestSchema = v.union([
  ContactReplyTicketRequestSchema,
  AdminReplyTicketRequestSchema,
])

export type CreateTicketReplyWithCommentRequest = v.InferOutput<
  typeof CreateTicketReplyWithCommentRequestSchema
>

export const CreateTicketRequestSchema = v.pipe(
  v.object({
    ticket_type_id: v.pipe(
      v.string(),
      v.description('The ID of the type of ticket you want to create'),
      v.metadata({ examples: ['1234'] }),
    ),
    contacts: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The identifier for the contact as given by Intercom.'),
              ),
            }),
            v.object({
              external_id: v.pipe(
                v.string(),
                v.description(
                  'The external_id you have defined for the contact who is being added as a participant.',
                ),
              ),
            }),
            v.object({
              email: v.pipe(
                v.string(),
                v.description(
                  'The email you have defined for the contact who is being added as a participant. If a contact with this email does not exist, one will be created.',
                ),
              ),
            }),
          ]),
        ),
        v.description(
          'The list of contacts (users or leads) affected by this ticket. Currently only one is allowed. Required for Customer and Back-office ticket types, and optional for Tracker ticket types.',
        ),
        v.metadata({ examples: [[{ id: '1234' }]] }),
      ),
    ),
    conversation_to_link_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:\n - conversation | back-office ticket\n - customer tickets | non-shared back-office ticket\n - conversation | tracker ticket\n - customer ticket | tracker ticket',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
    company_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom',
        ),
        v.metadata({ examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The time the ticket was created. If not provided, the current time will be used.',
        ),
        v.metadata({ examples: [1590000000] }),
      ),
    ),
    ticket_attributes: v.optional(TicketRequestCustomAttributesSchema),
    assignment: v.optional(
      v.partial(
        v.object({
          admin_assignee_id: v.pipe(
            v.string(),
            v.description(
              'The ID of the admin to which the ticket is assigned. If not provided, the ticket will be unassigned.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
          team_assignee_id: v.pipe(
            v.string(),
            v.description(
              'The ID of the team to which the ticket is assigned. If not provided, the ticket will be unassigned.',
            ),
            v.metadata({ examples: ['8'] }),
          ),
        }),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.literal('email'),
        v.description(
          'The channel for the ticket. Only supported for customer ticket types. Defaults to messenger if not provided.',
        ),
        v.metadata({ examples: ['email'] }),
      ),
    ),
  }),
  v.description('You can create a Ticket'),
)

export type CreateTicketRequest = v.InferOutput<typeof CreateTicketRequestSchema>

export const CreateTicketTypeAttributeRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the ticket type attribute'),
      v.metadata({ examples: ['Bug Priority'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the attribute presented to the teammate or contact'),
        v.metadata({ examples: ['Priority level of the bug'] }),
      ),
    ),
    data_type: v.pipe(
      v.picklist(['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files']),
      v.description('The data type of the attribute'),
      v.metadata({ examples: ['string'] }),
    ),
    required_to_create: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
      ),
      v.metadata({ examples: [false] }),
    ),
    required_to_create_for_contacts: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
      ),
      v.metadata({ examples: [false] }),
    ),
    visible_on_create: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
      ),
      v.metadata({ examples: [true] }),
    ),
    visible_to_contacts: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
      ),
      v.metadata({ examples: [true] }),
    ),
    multiline: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    list_items: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        ),
        v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
      ),
    ),
    allow_multiple_values: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.description('You can create a Ticket Type Attribute'),
)

export type CreateTicketTypeAttributeRequest = v.InferOutput<
  typeof CreateTicketTypeAttributeRequestSchema
>

export const CreateTicketTypeRequestSchema = v.pipe(
  v.nullable(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the ticket type.'),
        v.metadata({ examples: ['Bug'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the ticket type.'),
          v.metadata({ examples: ['Used for tracking bugs'] }),
        ),
      ),
      category: v.pipe(
        v.picklist(['Customer', 'Back-office', 'Tracker']),
        v.description('Category of the Ticket Type.'),
        v.metadata({ examples: ['Customer'] }),
      ),
      icon: v.pipe(
        v.optional(v.string(), '🎟️'),
        v.description('The icon of the ticket type.'),
        v.metadata({ examples: ['🐞'] }),
      ),
      is_internal: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description(
    'The request payload for creating a ticket type.\n  You can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
  ),
)

export type CreateTicketTypeRequest = v.InferOutput<typeof CreateTicketTypeRequestSchema>

export const CallSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `call`."),
        v.metadata({ examples: ['call'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the call.'),
        v.metadata({ examples: ['123'] }),
      ),
      conversation_id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the conversation associated with the call, if any.'),
        v.metadata({ examples: ['456'] }),
      ),
      admin_id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the admin associated with the call, if any.'),
        v.metadata({ examples: ['789'] }),
      ),
      contact_id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of the contact associated with the call, if any.'),
        v.metadata({ examples: ['6762f0dd1bb69f9f2193bb83'] }),
      ),
      state: v.pipe(
        v.string(),
        v.description('The current state of the call.'),
        v.metadata({ examples: ['ended'] }),
      ),
      initiated_at: DatetimeSchema,
      answered_at: DatetimeSchema,
      ended_at: DatetimeSchema,
      created_at: DatetimeSchema,
      updated_at: DatetimeSchema,
      recording_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('API URL to download or redirect to the call recording if available.'),
        v.metadata({ examples: ['https://api.intercom.io/calls/123/recording'] }),
      ),
      transcription_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('API URL to download or redirect to the call transcript if available.'),
        v.metadata({ examples: ['https://api.intercom.io/calls/123/transcript'] }),
      ),
      call_type: v.pipe(
        v.string(),
        v.description('The type of call.'),
        v.metadata({ examples: ['phone'] }),
      ),
      direction: v.pipe(
        v.string(),
        v.description('The direction of the call.'),
        v.metadata({ examples: ['outbound'] }),
      ),
      ended_reason: v.pipe(
        v.nullable(v.string()),
        v.description('The reason for the call end, if applicable.'),
        v.metadata({ examples: ['missed'] }),
      ),
      phone: v.pipe(
        v.nullable(v.string()),
        v.description('The phone number involved in the call, in E.164 format.'),
        v.metadata({ examples: ['+15551234567'] }),
      ),
      fin_recording_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('API URL to the AI Agent (Fin) call recording if available.'),
      ),
      fin_transcription_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('API URL to the AI Agent (Fin) call transcript if available.'),
      ),
      duration: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "Total call duration in seconds from the caller's perspective. For inbound calls, measured from initiated to ended. For outbound calls, measured from answered to ended. Null until the call ends, and for outbound calls that were never answered.",
        ),
        v.metadata({ examples: [900] }),
      ),
      talk_time: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Total time in seconds the agent and customer were connected.'),
        v.metadata({ examples: [300] }),
      ),
      queue_time: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Total time in seconds the caller waited in queue before connecting, when assigned to a team.',
        ),
        v.metadata({ examples: [45] }),
      ),
      hold_time: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Total time in seconds the caller was placed on hold during the call.'),
        v.metadata({ examples: [60] }),
      ),
    }),
  ),
  v.description('Represents a phone call in Intercom'),
)

export type Call = v.InferOutput<typeof CallSchema>

export const CallListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `list`."),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(CallSchema), v.description('A list of calls.')),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of items available.'),
        v.metadata({ examples: [0] }),
      ),
      pages: PagesLinkSchema,
    }),
  ),
  v.description('A paginated list of calls.'),
)

export type CallList = v.InferOutput<typeof CallListSchema>

export const CallTranscriptTurnSchema = v.pipe(
  v.partial(
    v.object({
      start_time: v.pipe(
        v.union([v.string(), v.number()]),
        v.description(
          'The start time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
        ),
        v.metadata({ examples: ['0.0'] }),
      ),
      end_time: v.pipe(
        v.union([v.string(), v.number()]),
        v.description(
          'The end time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
        ),
        v.metadata({ examples: ['3.00'] }),
      ),
      speaker_label: v.pipe(
        v.string(),
        v.description('The diarization label for the speaker.'),
        v.metadata({ examples: ['Teammate 1'] }),
      ),
      speaker: v.pipe(
        v.string(),
        v.description('The diarization label for the speaker. Same value as `speaker_label`.'),
        v.metadata({ examples: ['Teammate 1'] }),
      ),
      content: v.pipe(
        v.string(),
        v.description('The transcribed text spoken during this turn.'),
        v.metadata({ examples: ['Hello, thanks for calling. How can I help today?'] }),
      ),
      speaker_type: v.pipe(
        v.string(),
        v.description(
          'The type of the speaker - either `admin` for a teammate or `user` for a contact. Absent on Fin Voice call transcripts and on calls transcribed before speaker attribution shipped, where only `speaker_label` identifies the speaker.',
        ),
        v.metadata({ examples: ['admin'] }),
      ),
      speaker_id: v.pipe(
        v.string(),
        v.description('The id of the teammate or contact who is the speaker.'),
        v.metadata({ examples: ['789'] }),
      ),
      article_sources: v.pipe(
        v.array(
          v.partial(
            v.object({
              title: v.pipe(
                v.string(),
                v.description('The title of the cited source.'),
                v.metadata({ examples: ['Password Reset Guide'] }),
              ),
              entity_type: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The type of the cited entity.'),
                v.metadata({ examples: [120] }),
              ),
              entity_id: v.pipe(
                v.string(),
                v.description('The id of the cited entity.'),
                v.metadata({ examples: ['8185560'] }),
              ),
            }),
          ),
        ),
        v.description(
          'Sources Fin cited during this turn. Only present on Fin Voice call transcripts.',
        ),
        v.metadata({
          examples: [[{ title: 'Password Reset Guide', entity_type: 120, entity_id: '8185560' }]],
        }),
      ),
      triggered_guidance: v.pipe(
        v.array(
          v.partial(
            v.object({
              match_type: v.pipe(
                v.string(),
                v.description('How the rule was matched.'),
                v.metadata({ examples: ['clarification'] }),
              ),
              rule_id: v.pipe(
                v.string(),
                v.description('The id of the matched guidance rule.'),
                v.metadata({ examples: ['3'] }),
              ),
              rule_text: v.pipe(
                v.string(),
                v.description('The text of the matched guidance rule.'),
                v.metadata({
                  examples: [
                    "If the customer asks about pricing, ask which plan they're interested in before answering",
                  ],
                }),
              ),
            }),
          ),
        ),
        v.description(
          'Guidance rules that Fin matched during this turn. Only present on Fin Voice call transcripts.',
        ),
        v.metadata({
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
        }),
      ),
    }),
  ),
  v.description('A single turn in a call transcript.'),
)

export type CallTranscriptTurn = v.InferOutput<typeof CallTranscriptTurnSchema>

export const CustomAttributesRequestSchema = v.pipe(
  v.record(
    v.string(),
    v.union([
      v.string(),
      v.pipe(v.number(), v.integer()),
      v.number(),
      v.boolean(),
      DatetimeSchema,
      CustomObjectInstanceListSchema,
    ]),
  ),
  v.description(
    'The custom attributes which are set on this object, as key-value pairs. For relationship attributes the value should be a list of custom object instance models. Only attributes a caller may set should be sent here — attributes Intercom generates are returned in responses only.',
  ),
  v.metadata({
    examples: [
      {
        paid_subscriber: true,
        monthly_spend: 155.5,
        team_mates: 9,
        start_date_iso8601: '2023-03-04T09:46:14Z',
        end_date_timestamp: 1677923174,
      },
    ],
  }),
)

export type CustomAttributesRequest = v.InferOutput<typeof CustomAttributesRequestSchema>

export const CustomObjectInstanceDeletedSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the Custom Object type that defines the structure of the Custom Object instance.',
        ),
        v.metadata({ examples: ['Order'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The Intercom defined id representing the Custom Object instance.'),
        v.metadata({ examples: ['123'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the Custom Object instance is deleted or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('deleted custom object instance object'),
)

export type CustomObjectInstanceDeleted = v.InferOutput<typeof CustomObjectInstanceDeletedSchema>

export const CustomObjectInstanceNotFoundSchema = v.pipe(
  v.object({
    found: v.pipe(
      v.boolean(),
      v.description('Always `false`. Only present on this response.'),
      v.metadata({ examples: [false] }),
    ),
    id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The requested id, echoed back. Null when looked up by `external_id`.'),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The requested external_id, echoed back. Null when looked up by `id`.'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the custom object type that was queried.'),
        v.metadata({ examples: ['Order'] }),
      ),
    ),
    custom_attributes: v.optional(v.pipe(v.object({}), v.description('Always an empty object.'))),
    external_created_at: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    external_updated_at: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    created_at: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    updated_at: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  }),
  v.description(
    'Returned with HTTP 200 (not 404) when the custom object type exists but no instance matches the requested id or external_id.',
  ),
)

export type CustomObjectInstanceNotFound = v.InferOutput<typeof CustomObjectInstanceNotFoundSchema>

export const CustomObjectInstancesPaginatedListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of custom object instances.'),
        v.metadata({ examples: [2] }),
      ),
      data: v.pipe(
        v.array(CustomObjectInstanceSchema),
        v.description('An array of Custom Object Instance objects.'),
      ),
    }),
  ),
  v.description('A paginated list of custom object instances.'),
)

export type CustomObjectInstancesPaginatedList = v.InferOutput<
  typeof CustomObjectInstancesPaginatedListSchema
>

export const DataAttributeSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('data_attribute'),
        v.description('Value is `data_attribute`.'),
        v.metadata({ examples: ['data_attribute'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The unique identifier for the data attribute which is given by Intercom. Only available for custom attributes.',
        ),
        v.metadata({ examples: [12878] }),
      ),
      model: v.pipe(
        v.picklist(['contact', 'company']),
        v.description(
          'Value is `contact` for user/lead attributes and `company` for company attributes.',
        ),
        v.metadata({ examples: ['contact'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the attribute.'),
        v.metadata({ examples: ['paid_subscriber'] }),
      ),
      full_name: v.pipe(
        v.string(),
        v.description(
          "Full name of the attribute. Should match the name unless it's a nested attribute. We can split full_name on `.` to access nested user object values.",
        ),
        v.metadata({ examples: ['custom_attributes.paid_subscriber'] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('Readable name of the attribute (i.e. name you see in the UI)'),
        v.metadata({ examples: ['Paid Subscriber'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Readable description of the attribute.'),
        v.metadata({ examples: ['Whether the user is a paid subscriber.'] }),
      ),
      data_type: v.pipe(
        v.picklist(['string', 'integer', 'float', 'boolean', 'date', 'datetime', 'relationship']),
        v.description(
          'The data type of the attribute. A list attribute created with the `options` data type is returned as `string`, with its choices in `options`. `relationship` is a reference to a custom object.',
        ),
        v.metadata({ examples: ['boolean'] }),
      ),
      options: v.pipe(
        v.array(v.string()),
        v.description('List of predefined options for attribute value.'),
        v.metadata({ examples: [['true', 'false']] }),
      ),
      api_writable: v.pipe(
        v.boolean(),
        v.description('Can this attribute be updated through API'),
        v.metadata({ examples: [true] }),
      ),
      messenger_writable: v.pipe(
        v.boolean(),
        v.description('Can this attribute be updated by the Messenger'),
        v.metadata({ examples: [false] }),
      ),
      ui_writable: v.pipe(
        v.boolean(),
        v.description('Can this attribute be updated in the UI'),
        v.metadata({ examples: [true] }),
      ),
      custom: v.pipe(
        v.boolean(),
        v.description('Set to true if this is a CDA'),
        v.metadata({ examples: [true] }),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description('Is this attribute archived. (Only applicable to CDAs)'),
        v.metadata({ examples: [false] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the attribute was created as a UTC Unix timestamp'),
        v.metadata({ examples: [1671028894] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the attribute was last updated as a UTC Unix timestamp'),
        v.metadata({ examples: [1671028894] }),
      ),
      admin_id: v.pipe(
        v.string(),
        v.description('Teammate who created the attribute. Only applicable to CDAs'),
        v.metadata({ examples: ['5712945'] }),
      ),
    }),
  ),
  v.description(
    'Data Attributes are metadata used to describe your contact and company models. These include standard and custom attributes. By using the data attributes endpoint, you can get the global list of attributes for your workspace, as well as create and archive custom attributes.',
  ),
)

export type DataAttribute = v.InferOutput<typeof DataAttributeSchema>

export const DataAttributeListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(DataAttributeSchema), v.description('A list of data attributes')),
    }),
  ),
  v.description(
    'A list of all data attributes belonging to a workspace for contacts or companies.',
  ),
)

export type DataAttributeList = v.InferOutput<typeof DataAttributeListSchema>

export const ConversationAttributeBaseSchema = v.partial(
  v.object({
    type: v.pipe(
      v.literal('conversation_attribute'),
      v.description('Value is `conversation_attribute`.'),
      v.metadata({ examples: ['conversation_attribute'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier for the conversation attribute.'),
      v.metadata({ examples: [8] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the attribute.'),
      v.metadata({ examples: ['api_test_attr'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Readable description of the attribute.'),
      v.metadata({ examples: ['Created via API test'] }),
    ),
    data_type: v.pipe(
      v.picklist([
        'string',
        'integer',
        'list',
        'decimal',
        'boolean',
        'datetime',
        'relationship',
        'files',
      ]),
      v.description(
        'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
      ),
      v.metadata({ examples: ['string'] }),
    ),
    required: v.pipe(
      v.boolean(),
      v.description('Whether this attribute is required.'),
      v.metadata({ examples: [false] }),
    ),
    visible_to_team_ids: v.pipe(
      v.array(v.string()),
      v.description('Team IDs that can see this attribute. Empty array means all teams.'),
      v.metadata({ examples: [[]] }),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('Whether this attribute is archived.'),
      v.metadata({ examples: [false] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time the attribute was created as a UTC Unix timestamp.'),
      v.metadata({ examples: [1778239701] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time the attribute was last updated as a UTC Unix timestamp.'),
      v.metadata({ examples: [1778239701] }),
    ),
    admin_id: v.pipe(
      v.nullable(v.string()),
      v.description("ID of the admin who created the attribute, or `null` if there isn't one."),
      v.metadata({ examples: ['16'] }),
    ),
  }),
)

export type ConversationAttributeBase = v.InferOutput<typeof ConversationAttributeBaseSchema>

export const ConversationAttributeStringTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(
    v.object({
      data_type: v.literal('string'),
      multiline: v.pipe(
        v.boolean(),
        v.description('Whether this string attribute is multiline.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
])

export type ConversationAttributeStringType = v.InferOutput<
  typeof ConversationAttributeStringTypeSchema
>

export const ConversationAttributeIntegerTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(v.object({ data_type: v.literal('integer') })),
])

export type ConversationAttributeIntegerType = v.InferOutput<
  typeof ConversationAttributeIntegerTypeSchema
>

export const ConversationAttributeOptionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique UUID identifier for this option. Use this value as `option_id` in the options management endpoints.',
        ),
        v.metadata({ examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The display label for the option.'),
        v.metadata({ examples: ['High'] }),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description('Whether this option is archived (soft-deleted).'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('A single option on a list-type conversation attribute.'),
)

export type ConversationAttributeOption = v.InferOutput<typeof ConversationAttributeOptionSchema>

export const ConversationAttributeListTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(
    v.object({
      data_type: v.literal('list'),
      options: v.pipe(
        v.array(ConversationAttributeOptionSchema),
        v.description(
          'Predefined options for this attribute. Each option has a unique UUID used to identify it in the options management endpoints.',
        ),
      ),
    }),
  ),
])

export type ConversationAttributeListType = v.InferOutput<
  typeof ConversationAttributeListTypeSchema
>

export const ConversationAttributeDecimalTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(v.object({ data_type: v.literal('decimal') })),
])

export type ConversationAttributeDecimalType = v.InferOutput<
  typeof ConversationAttributeDecimalTypeSchema
>

export const ConversationAttributeBooleanTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(v.object({ data_type: v.literal('boolean') })),
])

export type ConversationAttributeBooleanType = v.InferOutput<
  typeof ConversationAttributeBooleanTypeSchema
>

export const ConversationAttributeDatetimeTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(v.object({ data_type: v.literal('datetime') })),
])

export type ConversationAttributeDatetimeType = v.InferOutput<
  typeof ConversationAttributeDatetimeTypeSchema
>

export const ConversationAttributeRelationshipTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(
    v.object({
      data_type: v.literal('relationship'),
      reference: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.picklist(['one', 'many']),
              v.description('The cardinality of the relationship: `one` or `many`.'),
              v.metadata({ examples: ['many'] }),
            ),
            object_type_id: v.pipe(
              v.string(),
              v.description('The ID of the related custom object type.'),
              v.metadata({ examples: ['Test_Object'] }),
            ),
          }),
        ),
        v.description('Reference configuration for related objects.'),
      ),
    }),
  ),
])

export type ConversationAttributeRelationshipType = v.InferOutput<
  typeof ConversationAttributeRelationshipTypeSchema
>

export const ConversationAttributeFilesTypeSchema = v.intersect([
  ConversationAttributeBaseSchema,
  v.partial(v.object({ data_type: v.literal('files') })),
])

export type ConversationAttributeFilesType = v.InferOutput<
  typeof ConversationAttributeFilesTypeSchema
>

export const ConversationAttributeSchema = v.pipe(
  v.union([
    v.intersect([
      ConversationAttributeStringTypeSchema,
      v.object({ data_type: v.literal('string') }),
    ]),
    v.intersect([
      ConversationAttributeIntegerTypeSchema,
      v.object({ data_type: v.literal('integer') }),
    ]),
    v.intersect([ConversationAttributeListTypeSchema, v.object({ data_type: v.literal('list') })]),
    v.intersect([
      ConversationAttributeDecimalTypeSchema,
      v.object({ data_type: v.literal('decimal') }),
    ]),
    v.intersect([
      ConversationAttributeBooleanTypeSchema,
      v.object({ data_type: v.literal('boolean') }),
    ]),
    v.intersect([
      ConversationAttributeDatetimeTypeSchema,
      v.object({ data_type: v.literal('datetime') }),
    ]),
    v.intersect([
      ConversationAttributeRelationshipTypeSchema,
      v.object({ data_type: v.literal('relationship') }),
    ]),
    v.intersect([
      ConversationAttributeFilesTypeSchema,
      v.object({ data_type: v.literal('files') }),
    ]),
  ]),
  v.description(
    'Conversation Attributes represent custom metadata fields for conversations. They support type-specific properties: strings (multiline), lists (options), and relationships (reference).',
  ),
)

export type ConversationAttribute = v.InferOutput<typeof ConversationAttributeSchema>

export const ConversationAttributeListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(ConversationAttributeSchema),
        v.description('A list of conversation attributes.'),
      ),
    }),
  ),
  v.description('A list of all conversation attributes belonging to a workspace.'),
)

export type ConversationAttributeList = v.InferOutput<typeof ConversationAttributeListSchema>

export const CreateConversationAttributeOptionRequestSchema = v.pipe(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('The label for the new option.'),
      v.metadata({ examples: ['High'] }),
    ),
  }),
  v.description('Payload for adding a new option to a list-type conversation attribute.'),
)

export type CreateConversationAttributeOptionRequest = v.InferOutput<
  typeof CreateConversationAttributeOptionRequestSchema
>

export const UpdateConversationAttributeOptionRequestSchema = v.pipe(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('The updated label for the option.'),
      v.metadata({ examples: ['Renamed'] }),
    ),
  }),
  v.description('Payload for renaming a list option on a conversation attribute.'),
)

export type UpdateConversationAttributeOptionRequest = v.InferOutput<
  typeof UpdateConversationAttributeOptionRequestSchema
>

export const CreateConversationAttributeRequestBaseSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name of the attribute.'),
    v.metadata({ examples: ['api_test_attr'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Readable description of the attribute.'),
      v.metadata({ examples: ['Created via API test'] }),
    ),
  ),
  data_type: v.pipe(
    v.picklist([
      'string',
      'integer',
      'list',
      'decimal',
      'boolean',
      'datetime',
      'relationship',
      'files',
    ]),
    v.description(
      'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
    ),
    v.metadata({ examples: ['string'] }),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether this attribute is required.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  visible_to_team_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Team IDs that can see this attribute. Empty array means all teams.'),
      v.metadata({ examples: [[]] }),
    ),
  ),
})

export type CreateConversationAttributeRequestBase = v.InferOutput<
  typeof CreateConversationAttributeRequestBaseSchema
>

export const CreateConversationAttributeStringRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.partial(
    v.object({
      data_type: v.literal('string'),
      multiline: v.pipe(
        v.boolean(),
        v.description('Whether this string attribute is multiline.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
])

export type CreateConversationAttributeStringRequest = v.InferOutput<
  typeof CreateConversationAttributeStringRequestSchema
>

export const CreateConversationAttributeIntegerRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.partial(v.object({ data_type: v.literal('integer') })),
])

export type CreateConversationAttributeIntegerRequest = v.InferOutput<
  typeof CreateConversationAttributeIntegerRequestSchema
>

export const CreateConversationAttributeListRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.object({
    data_type: v.optional(v.literal('list')),
    options: v.pipe(
      v.pipe(v.array(CreateConversationAttributeOptionRequestSchema), v.minLength(2)),
      v.description(
        'Initial options for this list attribute. Each option must have a `label`. A list attribute needs at least 2 options.',
      ),
    ),
  }),
])

export type CreateConversationAttributeListRequest = v.InferOutput<
  typeof CreateConversationAttributeListRequestSchema
>

export const CreateConversationAttributeDecimalRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.partial(v.object({ data_type: v.literal('decimal') })),
])

export type CreateConversationAttributeDecimalRequest = v.InferOutput<
  typeof CreateConversationAttributeDecimalRequestSchema
>

export const CreateConversationAttributeBooleanRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.partial(v.object({ data_type: v.literal('boolean') })),
])

export type CreateConversationAttributeBooleanRequest = v.InferOutput<
  typeof CreateConversationAttributeBooleanRequestSchema
>

export const CreateConversationAttributeDatetimeRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.partial(v.object({ data_type: v.literal('datetime') })),
])

export type CreateConversationAttributeDatetimeRequest = v.InferOutput<
  typeof CreateConversationAttributeDatetimeRequestSchema
>

export const CreateConversationAttributeRelationshipRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.object({
    data_type: v.optional(v.literal('relationship')),
    reference: v.pipe(
      v.object({
        type: v.pipe(
          v.picklist(['one', 'many']),
          v.description('The cardinality of the relationship: `one` or `many`.'),
        ),
        object_type_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the related custom object type. It must match an existing custom object type.',
          ),
        ),
      }),
      v.description('Reference configuration for related objects.'),
    ),
  }),
])

export type CreateConversationAttributeRelationshipRequest = v.InferOutput<
  typeof CreateConversationAttributeRelationshipRequestSchema
>

export const CreateConversationAttributeFilesRequestSchema = v.intersect([
  CreateConversationAttributeRequestBaseSchema,
  v.partial(v.object({ data_type: v.literal('files') })),
])

export type CreateConversationAttributeFilesRequest = v.InferOutput<
  typeof CreateConversationAttributeFilesRequestSchema
>

export const CreateConversationAttributeRequestSchema = v.pipe(
  v.union([
    v.intersect([
      CreateConversationAttributeStringRequestSchema,
      v.object({ data_type: v.literal('string') }),
    ]),
    v.intersect([
      CreateConversationAttributeIntegerRequestSchema,
      v.object({ data_type: v.literal('integer') }),
    ]),
    v.intersect([
      CreateConversationAttributeListRequestSchema,
      v.object({ data_type: v.literal('list') }),
    ]),
    v.intersect([
      CreateConversationAttributeDecimalRequestSchema,
      v.object({ data_type: v.literal('decimal') }),
    ]),
    v.intersect([
      CreateConversationAttributeBooleanRequestSchema,
      v.object({ data_type: v.literal('boolean') }),
    ]),
    v.intersect([
      CreateConversationAttributeDatetimeRequestSchema,
      v.object({ data_type: v.literal('datetime') }),
    ]),
    v.intersect([
      CreateConversationAttributeRelationshipRequestSchema,
      v.object({ data_type: v.literal('relationship') }),
    ]),
    v.intersect([
      CreateConversationAttributeFilesRequestSchema,
      v.object({ data_type: v.literal('files') }),
    ]),
  ]),
  v.description('Payload for creating a new conversation attribute.'),
)

export type CreateConversationAttributeRequest = v.InferOutput<
  typeof CreateConversationAttributeRequestSchema
>

export const UpdateConversationAttributeRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the attribute.'),
        v.metadata({ examples: ['api_test_renamed'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Readable description of the attribute.'),
        v.metadata({ examples: ['Updated via API'] }),
      ),
      multiline: v.pipe(
        v.boolean(),
        v.description('(String data type only) Whether this string attribute is multiline.'),
        v.metadata({ examples: [false] }),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Whether this attribute is required.'),
        v.metadata({ examples: [false] }),
      ),
      visible_to_team_ids: v.pipe(
        v.array(v.string()),
        v.description('Team IDs that can see this attribute. Empty array means all teams.'),
        v.metadata({ examples: [[]] }),
      ),
      reference: v.pipe(
        v.object({
          type: v.pipe(
            v.picklist(['one', 'many']),
            v.description('The cardinality of the relationship: `one` or `many`.'),
          ),
          object_type_id: v.optional(
            v.pipe(v.string(), v.description('The ID of the related custom object type.')),
          ),
        }),
        v.description('(Relationship data type only) Reference configuration for related objects.'),
      ),
    }),
  ),
  v.description('Payload for updating a conversation attribute.'),
)

export type UpdateConversationAttributeRequest = v.InferOutput<
  typeof UpdateConversationAttributeRequestSchema
>

export const CreateDataConnectorRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the data connector.'),
      v.metadata({ examples: ['Get Order Status'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of what this data connector does.'),
        v.metadata({ examples: ['Looks up order status from an external service'] }),
      ),
    ),
    internal_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The internal description of the data connector. If omitted, it is an empty string.',
        ),
      ),
    ),
    http_method: v.optional(
      v.pipe(
        v.picklist(['get', 'post', 'put', 'delete', 'patch']),
        v.description('The HTTP method used when calling the external API.'),
        v.metadata({ examples: ['get'] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        ),
        v.metadata({ examples: ['https://api.example.com/orders/{{order_id}}/status'] }),
      ),
    ),
    body: v.optional(
      v.pipe(v.string(), v.description('The request body template. Supports template variables.')),
    ),
    direct_fin_usage: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the connector is used directly by Fin (true) or only in workflows (false). Defaults to false.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    audiences: v.optional(
      v.pipe(
        v.array(v.picklist(['leads', 'users', 'visitors'])),
        v.description('The user types this connector is available for.'),
        v.metadata({ examples: [['leads', 'visitors']] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The header name.'),
              v.metadata({ examples: ['Content-Type'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('The header value. Supports template variables.'),
              v.metadata({ examples: ['application/json'] }),
            ),
          }),
        ),
        v.description(
          "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        ),
      ),
    ),
    data_inputs: v.optional(
      v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The parameter name.'),
              v.metadata({ examples: ['order_id'] }),
            ),
            type: v.pipe(
              v.picklist(['string', 'integer', 'decimal', 'boolean']),
              v.description('The parameter type.'),
              v.metadata({ examples: ['string'] }),
            ),
            description: v.pipe(
              v.string(),
              v.description('A description of the parameter.'),
              v.metadata({ examples: ['The order ID to look up'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether the parameter is required.'),
              v.metadata({ examples: [true] }),
            ),
            default_value: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The default value for the parameter. Defaults to an empty string if omitted.',
                ),
              ),
            ),
          }),
        ),
        v.description('Input parameters accepted by the connector.'),
      ),
    ),
    customer_authentication: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the connector requires customer authentication before executing. Defaults to false.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    bypass_authentication: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether authentication is bypassed entirely (public endpoint). Defaults to false.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    enforce_auth: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
        ),
      ),
    ),
    validate_missing_attributes: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to validate that all required data inputs have values before executing.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    mock_response: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
        ),
        v.metadata({ examples: [{ order: { id: 12345, status: 'shipped' } }] }),
      ),
    ),
    token_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('IDs of authentication tokens to attach to this data connector.'),
        v.metadata({ examples: [['1234', '5678']] }),
      ),
    ),
  }),
  v.description('You can create a data connector by providing the required parameters.'),
)

export type CreateDataConnectorRequest = v.InferOutput<typeof CreateDataConnectorRequestSchema>

export const UpdateDataConnectorRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the data connector.'),
        v.metadata({ examples: ['Updated Connector Name'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A description of what this data connector does.'),
        v.metadata({ examples: ['Updated description'] }),
      ),
      internal_description: v.pipe(
        v.string(),
        v.description(
          "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
        ),
      ),
      state: v.pipe(
        v.picklist(['draft', 'live']),
        v.description('The desired state of the connector.'),
      ),
      http_method: v.pipe(
        v.picklist(['get', 'post', 'put', 'delete', 'patch']),
        v.description('The HTTP method used by the data connector.'),
        v.metadata({ examples: ['post'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        ),
        v.metadata({ examples: ['https://api.example.com/orders/{{order_id}}/status'] }),
      ),
      body: v.pipe(
        v.string(),
        v.description('The request body template. Supports template variables.'),
      ),
      direct_fin_usage: v.pipe(
        v.boolean(),
        v.description('Whether this connector is used directly by Fin.'),
        v.metadata({ examples: [false] }),
      ),
      audiences: v.pipe(
        v.array(v.picklist(['leads', 'users', 'visitors'])),
        v.description('The audience types this connector targets.'),
        v.metadata({ examples: [['leads', 'users']] }),
      ),
      headers: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The header name.'),
              v.metadata({ examples: ['Content-Type'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('The header value. Supports template variables.'),
              v.metadata({ examples: ['application/json'] }),
            ),
          }),
        ),
        v.description(
          "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        ),
      ),
      data_inputs: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the input parameter.'),
              v.metadata({ examples: ['order_id'] }),
            ),
            type: v.pipe(
              v.picklist(['string', 'integer', 'decimal', 'boolean']),
              v.description('The data type of the input.'),
              v.metadata({ examples: ['string'] }),
            ),
            description: v.pipe(
              v.string(),
              v.description('A description of the input parameter. Required for each input.'),
              v.metadata({ examples: ['The order ID to look up'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Whether this input is required.'),
              v.metadata({ examples: [true] }),
            ),
            default_value: v.optional(
              v.pipe(v.string(), v.description('The default value for this input, if any.')),
            ),
          }),
        ),
        v.description(
          'The input parameters accepted by this data connector. Replaces all existing inputs.',
        ),
      ),
      customer_authentication: v.pipe(
        v.boolean(),
        v.description('Whether OTP authentication is enabled for this connector.'),
        v.metadata({ examples: [false] }),
      ),
      bypass_authentication: v.pipe(
        v.boolean(),
        v.description('Whether authentication is bypassed for this connector.'),
        v.metadata({ examples: [false] }),
      ),
      enforce_auth: v.pipe(
        v.boolean(),
        v.description(
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
        ),
      ),
      validate_missing_attributes: v.pipe(
        v.boolean(),
        v.description('Whether to validate missing attributes before execution.'),
        v.metadata({ examples: [true] }),
      ),
      mock_response: v.pipe(
        v.object({}),
        v.description(
          'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
        ),
        v.metadata({ examples: [{ order: { id: 12345, status: 'shipped' } }] }),
      ),
      token_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
        ),
        v.metadata({ examples: [['1234', '5678']] }),
      ),
    }),
  ),
  v.description(
    "Update an existing data connector. All fields are optional — only provided fields will be updated. Set `state` to `live` or `draft` to change the connector's state.\n",
  ),
)

export type UpdateDataConnectorRequest = v.InferOutput<typeof UpdateDataConnectorRequestSchema>

export const DataConnectorSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('data_connector'),
        v.description('The type of object - `data_connector`.'),
        v.metadata({ examples: ['data_connector'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the data connector.'),
        v.metadata({ examples: ['12345'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the data connector.'),
        v.metadata({ examples: ['Order Status Service'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('A description of what this data connector does.'),
        v.metadata({ examples: ['Fetches order status from external fulfillment API'] }),
      ),
      internal_description: v.pipe(
        v.string(),
        v.description('The internal description of the data connector.'),
      ),
      state: v.pipe(
        v.picklist(['draft', 'live']),
        v.description('The current state of the data connector.'),
        v.metadata({ examples: ['live'] }),
      ),
      http_method: v.pipe(
        v.picklist(['get', 'post', 'put', 'delete', 'patch']),
        v.description('The HTTP method used by the data connector.'),
        v.metadata({ examples: ['post'] }),
      ),
      enforce_auth: v.pipe(
        v.boolean(),
        v.description('Whether authentication is enforced for this connector.'),
        v.metadata({ examples: [true] }),
      ),
      direct_fin_usage: v.pipe(
        v.boolean(),
        v.description('Whether this data connector is assigned to Fin for direct usage.'),
        v.metadata({ examples: [false] }),
      ),
      created_by_admin_id: v.pipe(
        v.string(),
        v.description('The ID of the admin who created this data connector.'),
        v.metadata({ examples: ['12345'] }),
      ),
      updated_by_admin_id: v.pipe(
        v.string(),
        v.description('The ID of the admin who last updated this data connector.'),
        v.metadata({ examples: ['12345'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the data connector was created.'),
        v.metadata({ examples: ['2025-11-15T09:30:00Z'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the data connector was last updated.'),
        v.metadata({ examples: ['2026-01-20T14:22:15Z'] }),
      ),
      execution_results_url: v.pipe(
        v.string(),
        v.description('The URL path to fetch execution results for this connector.'),
        v.metadata({ examples: ['/data_connectors/12345/execution_results'] }),
      ),
    }),
  ),
  v.description(
    'A data connector allows you to make HTTP requests to external APIs from Intercom workflows and AI agents.\n',
  ),
)

export type DataConnector = v.InferOutput<typeof DataConnectorSchema>

export const DataConnectorDetailSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('data_connector'),
        v.description('The type of object - `data_connector`.'),
        v.metadata({ examples: ['data_connector'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the data connector.'),
        v.metadata({ examples: ['12345'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the data connector.'),
        v.metadata({ examples: ['Order Status Service'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('A description of what this data connector does.'),
        v.metadata({ examples: ['Fetches order status from external fulfillment API'] }),
      ),
      internal_description: v.pipe(
        v.string(),
        v.description('The internal description of the data connector.'),
      ),
      state: v.pipe(
        v.picklist(['draft', 'live']),
        v.description('The current state of the data connector.'),
        v.metadata({ examples: ['live'] }),
      ),
      url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        ),
        v.metadata({ examples: ['https://api.example.com/orders/{{order_id}}/status'] }),
      ),
      body: v.pipe(
        v.string(),
        v.description('The request body template. Supports template variables.'),
        v.metadata({ examples: ['{"text": "{{message}}"}'] }),
      ),
      headers: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The header name.'),
                v.metadata({ examples: ['Authorization'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Always `"****"` in responses.'),
                v.metadata({ examples: ['****'] }),
              ),
            }),
          ),
        ),
        v.description(
          'HTTP headers for the request. Header values are always redacted as `"****"` in responses.',
        ),
        v.metadata({ examples: [[{ name: 'Authorization', value: '****' }]] }),
      ),
      http_method: v.pipe(
        v.picklist(['get', 'post', 'put', 'delete', 'patch']),
        v.description('The HTTP method used by the data connector.'),
        v.metadata({ examples: ['post'] }),
      ),
      direct_fin_usage: v.pipe(
        v.boolean(),
        v.description('Whether this connector is used directly by Fin.'),
        v.metadata({ examples: [false] }),
      ),
      audiences: v.pipe(
        v.array(v.picklist(['users', 'leads', 'visitors'])),
        v.description('The audience types this connector targets.'),
        v.metadata({ examples: [['users', 'leads']] }),
      ),
      execution_type: v.pipe(
        v.picklist(['server_side', 'client_side']),
        v.description('How the connector executes.'),
        v.metadata({ examples: ['server_side'] }),
      ),
      configuration_response_type: v.pipe(
        v.picklist(['test_response_type', 'mock_response_type']),
        v.description('The expected response format from the connector.'),
        v.metadata({ examples: ['test_response_type'] }),
      ),
      data_transformation_type: v.pipe(
        v.picklist(['full_access', 'redacted_access', 'code_block_transformation']),
        v.description('The type of data transformation applied to the response.'),
      ),
      transform_code_block: v.pipe(
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description(
                "The source code of the transform code block. The API response body is available as `inputs['data']`. The code must `return` the transformed value.",
              ),
              v.metadata({
                examples: [
                  'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
                ],
              }),
            ),
            language: v.pipe(
              v.string(),
              v.description(
                'The programming language of the transform code block. Currently always `python`.',
              ),
              v.metadata({ examples: ['python'] }),
            ),
          }),
        ),
        v.description(
          "The code block used to transform the connector's response. Present only when `data_transformation_type` is\n`code_block_transformation` and a code block exists; otherwise omitted.\n",
        ),
        v.metadata({
          examples: [
            {
              code: 'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
              language: 'python',
            },
          ],
        }),
      ),
      client_function_name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the client-side function, if applicable.'),
      ),
      client_function_timeout_ms: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Timeout in milliseconds for the client function, if applicable.'),
      ),
      data_inputs: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the input parameter.'),
                v.metadata({ examples: ['conversation_id'] }),
              ),
              type: v.pipe(
                v.picklist(['string', 'integer', 'decimal', 'boolean']),
                v.description('The data type of the input.'),
                v.metadata({ examples: ['string'] }),
              ),
              description: v.pipe(
                v.nullable(v.string()),
                v.description('A description of the input parameter.'),
              ),
              required: v.pipe(
                v.boolean(),
                v.description('Whether this input is required.'),
                v.metadata({ examples: [true] }),
              ),
              default_value: v.pipe(
                v.string(),
                v.description('The default value for this input, if any.'),
              ),
            }),
          ),
        ),
        v.description('The input parameters accepted by this data connector.'),
      ),
      response_fields: v.pipe(
        v.array(
          v.partial(
            v.object({
              path: v.pipe(
                v.string(),
                v.description('The JSON path of the response field.'),
                v.metadata({ examples: ['status'] }),
              ),
              type: v.pipe(
                v.picklist(['unknown', 'string', 'integer', 'decimal', 'datetime', 'boolean']),
                v.description('The data type of the response field.'),
                v.metadata({ examples: ['string'] }),
              ),
              example_value: v.pipe(
                v.nullable(v.any()),
                v.description('An example value for this field.'),
                v.metadata({ examples: ['ok'] }),
              ),
              redacted: v.pipe(
                v.boolean(),
                v.description('Whether this field is redacted in logs.'),
                v.metadata({ examples: [false] }),
              ),
            }),
          ),
        ),
        v.description('The fields returned in the connector response.'),
      ),
      object_mappings: v.pipe(
        v.array(
          v.partial(
            v.object({
              response_object_path: v.string(),
              intercom_object_type: v.picklist(['conversation', 'user']),
              attribute_mappings: v.array(
                v.partial(
                  v.object({
                    response_attribute_path: v.string(),
                    intercom_attribute_identifier: v.string(),
                    mapping_type: v.picklist(['primitive_mapping', 'context_mapping']),
                  }),
                ),
              ),
              reference_mappings: v.array(
                v.partial(
                  v.object({
                    intercom_object_type: v.picklist(['conversation', 'user']),
                    intercom_attribute_identifier: v.string(),
                  }),
                ),
              ),
            }),
          ),
        ),
        v.description('Mappings from connector response objects to Intercom objects.'),
      ),
      token_ids: v.pipe(
        v.array(v.string()),
        v.description('IDs of authentication tokens associated with this connector.'),
        v.metadata({ examples: [[]] }),
      ),
      customer_authentication: v.pipe(
        v.boolean(),
        v.description('Whether OTP authentication is enabled for this connector.'),
        v.metadata({ examples: [false] }),
      ),
      bypass_authentication: v.pipe(
        v.boolean(),
        v.description('Whether authentication is bypassed for this connector.'),
        v.metadata({ examples: [false] }),
      ),
      enforce_auth: v.pipe(
        v.boolean(),
        v.description('Whether authentication is enforced for this connector.'),
        v.metadata({ examples: [true] }),
      ),
      validate_missing_attributes: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether to validate missing attributes before execution.'),
      ),
      created_by_admin_id: v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the admin who created this connector.'),
        v.metadata({ examples: ['456'] }),
      ),
      updated_by_admin_id: v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the admin who last updated this connector.'),
        v.metadata({ examples: ['456'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the data connector was created.'),
        v.metadata({ examples: ['2025-11-15T09:30:00Z'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the data connector was last updated.'),
        v.metadata({ examples: ['2026-01-20T14:22:15Z'] }),
      ),
      execution_results_url: v.pipe(
        v.string(),
        v.description('The URL path to fetch execution results for this connector.'),
        v.metadata({ examples: ['/data_connectors/12345/execution_results'] }),
      ),
    }),
  ),
  v.description(
    'Full detail view of a data connector, returned by `GET /data_connectors/{id}`, `POST /data_connectors`, and `PATCH /data_connectors/{id}`.\nIncludes configuration, data inputs, response fields, and object mappings.\n',
  ),
)

export type DataConnectorDetail = v.InferOutput<typeof DataConnectorDetailSchema>

export const DataConnectorExecutionResultSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('data_connector.execution'),
        v.description('The type of object - `data_connector.execution`.'),
        v.metadata({ examples: ['data_connector.execution'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the execution result.'),
        v.metadata({ examples: ['99001'] }),
      ),
      data_connector_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the data connector that produced this result.'),
        v.metadata({ examples: ['12345'] }),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Whether the execution was successful.'),
        v.metadata({ examples: [true] }),
      ),
      http_status: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The HTTP status code returned by the external API.'),
        v.metadata({ examples: [200] }),
      ),
      http_method: v.pipe(
        v.picklist(['get', 'post', 'put', 'delete', 'patch']),
        v.description('The HTTP method used for the request.'),
        v.metadata({ examples: ['post'] }),
      ),
      error_type: v.pipe(
        v.nullable(
          v.picklist([
            'request_configuration_error',
            'faraday_error',
            '3rd_party_error',
            'response_mapping_error',
            'token_refresh_error',
            'fin_action_response_formatting_error',
            'fin_action_identity_verification_error',
            'email_verification_error',
            'non_fin_standalone_action_identity_verification_error',
            'request_validation_error',
            'client_side_action_error',
            'code_block_transformation_error',
            'otp_preview_not_supported_error',
          ]),
        ),
        v.description('The type of error that occurred, if any.'),
        v.metadata({ examples: ['3rd_party_error'] }),
      ),
      error_message: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A human-readable error message. Any http or https URLs in it are redacted the same way as `request_url`; the rest of the message is returned as is.',
        ),
        v.metadata({ examples: ['Connection refused'] }),
      ),
      execution_time_ms: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The execution time in milliseconds.'),
        v.metadata({ examples: [245] }),
      ),
      source_type: v.pipe(
        v.nullable(
          v.picklist([
            'custom_bot',
            'inbound_custom_bot',
            'button_custom_bot',
            'answer',
            'workflow',
            'saved_reply',
            'triggerable_custom_bot',
            'inbox',
            'fin',
            'synthetic_test',
          ]),
        ),
        v.description('The type of source that triggered this execution.'),
        v.metadata({ examples: ['workflow'] }),
      ),
      source_id: v.pipe(
        v.nullable(v.string()),
        v.description('The identifier of the source that triggered this execution.'),
        v.metadata({ examples: ['5001'] }),
      ),
      conversation_id: v.pipe(
        v.nullable(v.string()),
        v.description('The conversation associated with this execution, if any.'),
        v.metadata({ examples: ['8001'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the execution occurred.'),
        v.metadata({ examples: ['2026-02-10T18:15:32Z'] }),
      ),
      request_url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The request URL. Query parameters, userinfo, and fragments are redacted. For some hosts that put credentials in the path, the path is removed too. A suffix such as ` [query params redacted]` or ` [credentials redacted]` is appended when anything is redacted, and a URL that cannot be parsed becomes `[invalid URL redacted]`.',
        ),
        v.metadata({ examples: ['https://api.example.com/webhook'] }),
      ),
      request_body: v.pipe(
        v.nullable(v.string()),
        v.description('The request body sent to the external API.'),
        v.metadata({ examples: ['{"message": "hello"}'] }),
      ),
      response_body: v.pipe(
        v.nullable(v.string()),
        v.description('The response body from the external API.'),
        v.metadata({ examples: ['{"status": "ok"}'] }),
      ),
      raw_response_body: v.pipe(
        v.nullable(v.string()),
        v.description('The raw (unmapped) response body.'),
        v.metadata({ examples: ['{"status": "ok"}'] }),
      ),
    }),
  ),
  v.description('An execution result from a data connector HTTP request.'),
)

export type DataConnectorExecutionResult = v.InferOutput<typeof DataConnectorExecutionResultSchema>

export const DataConnectorExecutionResultListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(DataConnectorExecutionResultSchema),
        v.description('An array of execution result objects.'),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
            per_page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of results per page.'),
              v.metadata({ examples: [10] }),
            ),
            next: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    starting_after: v.pipe(
                      v.string(),
                      v.description('The cursor value to use for the next page.'),
                      v.metadata({ examples: ['WzE3NzA3NDU1MTUuMCw5OTAwMCxudWxsXQ=='] }),
                    ),
                  }),
                ),
              ),
              v.description('Cursor for the next page of results.'),
            ),
          }),
        ),
        v.description('Pagination information.'),
      ),
    }),
  ),
  v.description('A paginated list of data connector execution results.'),
)

export type DataConnectorExecutionResultList = v.InferOutput<
  typeof DataConnectorExecutionResultListSchema
>

export const DataConnectorListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(DataConnectorSchema),
        v.description('An array of data connector objects.'),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
            per_page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of results per page.'),
              v.metadata({ examples: [20] }),
            ),
            next: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    starting_after: v.pipe(
                      v.string(),
                      v.description('The cursor value to use for the next page.'),
                      v.metadata({ examples: ['WzE3Njg5MTg5MzUuMCwxMjM0NSxudWxsXQ=='] }),
                    ),
                  }),
                ),
              ),
              v.description('Cursor for the next page of results.'),
            ),
          }),
        ),
        v.description('Pagination information.'),
      ),
    }),
  ),
  v.description('A paginated list of data connectors.'),
)

export type DataConnectorList = v.InferOutput<typeof DataConnectorListSchema>

export const DataConnectorVersionSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('data_connector_version'),
        v.description('The type of object - `data_connector_version`.'),
        v.metadata({ examples: ['data_connector_version'] }),
      ),
      status: v.pipe(
        v.picklist(['live', 'paused', 'draft', 'previously_live']),
        v.description('The status of this version today.'),
        v.metadata({ examples: ['live'] }),
      ),
      note: v.pipe(
        v.nullable(v.string()),
        v.description('A note describing this version, if one has been set.'),
        v.metadata({ examples: ['Switched to the v2 orders endpoint'] }),
      ),
      author: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The unique identifier of the teammate.'),
                v.metadata({ examples: [456] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the teammate.'),
                v.metadata({ examples: ['Alice Admin'] }),
              ),
            }),
          ),
        ),
        v.description('The teammate who created this version.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this version was created.'),
        v.metadata({ examples: ['2026-09-14T10:02:11Z'] }),
      ),
      entity_version_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The identifier of this version. Use it as `version_id` when retrieving or updating a version.',
        ),
        v.metadata({ examples: [9821] }),
      ),
      definition: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the data connector.'),
                v.metadata({ examples: ['Order Status Service'] }),
              ),
              description: v.pipe(
                v.nullable(v.string()),
                v.description('A description of what this data connector does.'),
              ),
              internal_description: v.pipe(
                v.nullable(v.string()),
                v.description('The internal description of the data connector.'),
              ),
              state: v.pipe(
                v.string(),
                v.description('The state of the data connector at this version.'),
                v.metadata({ examples: ['live'] }),
              ),
              url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
                ),
              ),
              body: v.pipe(
                v.nullable(v.string()),
                v.description('The request body template. Supports template variables.'),
              ),
              headers: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.metadata({ examples: ['Authorization'] })),
                      value: v.pipe(
                        v.string(),
                        v.description('Always `"****"` in responses.'),
                        v.metadata({ examples: ['****'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'HTTP headers for the request. Header values are always redacted as `"****"`.',
                ),
              ),
              http_method: v.pipe(
                v.string(),
                v.description('The HTTP method used by the data connector.'),
                v.metadata({ examples: ['get'] }),
              ),
              direct_fin_usage: v.pipe(
                v.boolean(),
                v.description('Whether this connector is used directly by Fin.'),
              ),
              audiences: v.pipe(
                v.array(v.string()),
                v.description('The audience types this connector targets.'),
              ),
              execution_type: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'How the connector executes, for example `server_side` or `client_side`.',
                ),
              ),
              configuration_response_type: v.pipe(
                v.nullable(v.string()),
                v.description('The expected response format from the connector.'),
              ),
              data_transformation_type: v.pipe(
                v.nullable(v.string()),
                v.description('The type of data transformation applied to the response.'),
              ),
              client_function_name: v.pipe(
                v.nullable(v.string()),
                v.description('The name of the client-side function, if applicable.'),
              ),
              client_function_timeout_ms: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Timeout in milliseconds for the client function, if applicable.'),
              ),
              data_inputs: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      name: v.string(),
                      type: v.string(),
                      description: v.nullable(v.string()),
                      required: v.boolean(),
                      default_value: v.any(),
                    }),
                  ),
                ),
                v.description('The input parameters accepted by this data connector.'),
              ),
              response_fields: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      path: v.string(),
                      type: v.string(),
                      example_value: v.any(),
                      redacted: v.boolean(),
                    }),
                  ),
                ),
                v.description('The fields returned in the connector response.'),
              ),
              object_mappings: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      response_object_path: v.string(),
                      intercom_object_type: v.string(),
                      attribute_mappings: v.array(
                        v.partial(
                          v.object({
                            response_attribute_path: v.string(),
                            intercom_attribute_identifier: v.string(),
                            mapping_type: v.string(),
                          }),
                        ),
                      ),
                      reference_mappings: v.array(
                        v.partial(
                          v.object({
                            intercom_object_type: v.string(),
                            intercom_attribute_identifier: v.string(),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Mappings from connector response objects to Intercom objects.'),
              ),
              token_ids: v.pipe(
                v.array(v.string()),
                v.description('IDs of authentication tokens associated with this connector.'),
              ),
              customer_authentication: v.pipe(
                v.boolean(),
                v.description('Whether OTP authentication is enabled for this connector.'),
              ),
              bypass_authentication: v.pipe(
                v.boolean(),
                v.description('Whether authentication is bypassed for this connector.'),
              ),
              enforce_auth: v.pipe(
                v.nullable(v.boolean()),
                v.description('Whether authentication is enforced for this connector.'),
              ),
              validate_missing_attributes: v.pipe(
                v.nullable(v.boolean()),
                v.description('Whether to validate missing attributes before execution.'),
              ),
            }),
          ),
        ),
        v.description(
          "The data connector's configuration at this version. `null` if the snapshot is no longer available. Mirrors the response of [Retrieve a data connector](/docs/references/rest-api/api.intercom.io/data-connectors/retrievedataconnector), without `id`, `type`, `created_by_admin_id`, `updated_by_admin_id`, `created_at`, `updated_at`, `execution_results_url` and `transform_code_block`.",
        ),
      ),
    }),
  ),
  v.description(
    "A point-in-time snapshot of a data connector's configuration, with the version's status and an optional note.",
  ),
)

export type DataConnectorVersion = v.InferOutput<typeof DataConnectorVersionSchema>

export const DataConnectorVersionListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(DataConnectorVersionSchema),
        v.description('An array of data connector version objects.'),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
            per_page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of results per page.'),
              v.metadata({ examples: [20] }),
            ),
            next: v.pipe(
              v.partial(
                v.object({
                  starting_after: v.pipe(
                    v.string(),
                    v.description('The cursor value to use for the next page.'),
                    v.metadata({ examples: ['WzQ0MDksNDQwOSxudWxsXQ=='] }),
                  ),
                }),
              ),
              v.description('Cursor for the next page of results.'),
            ),
          }),
        ),
        v.description('Pagination information. `next` is omitted on the last page.'),
      ),
    }),
  ),
  v.description('A paginated list of data connector versions, newest first.'),
)

export type DataConnectorVersionList = v.InferOutput<typeof DataConnectorVersionListSchema>

export const UpdateDataConnectorVersionRequestSchema = v.pipe(
  v.object({
    note: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
      ),
      v.metadata({ examples: ['Switched to the v2 orders endpoint'] }),
    ),
  }),
  v.description('Payload for updating a data connector version.'),
)

export type UpdateDataConnectorVersionRequest = v.InferOutput<
  typeof UpdateDataConnectorVersionRequestSchema
>

export const DeletedDataConnectorObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the data connector.'),
        v.metadata({ examples: ['125'] }),
      ),
      object: v.pipe(
        v.literal('data_connector'),
        v.description('The type of object which was deleted.'),
        v.metadata({ examples: ['data_connector'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the data connector was deleted successfully.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when a data connector is deleted.'),
)

export type DeletedDataConnectorObject = v.InferOutput<typeof DeletedDataConnectorObjectSchema>

export const DataEventSchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(
        v.literal('event'),
        v.description('The type of the object'),
        v.metadata({ examples: ['event'] }),
      ),
    ),
    event_name: v.pipe(
      v.string(),
      v.description(
        "The name of the event that occurred. This is presented to your App's admins when filtering and creating segments - a good event name is typically a past tense 'verb-noun' combination, to improve readability, for example `updated-plan`.",
      ),
      v.metadata({ examples: ['invited-friend'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time the event occurred as a UTC Unix timestamp'),
      v.metadata({ examples: [1671028894] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Your identifier for the user.'),
        v.metadata({ examples: ['314159'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Your identifier for a lead or a user.'),
        v.metadata({ examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'] }),
      ),
    ),
    intercom_user_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The Intercom identifier for the user.'),
        v.metadata({ examples: ['63a0979a5eeebeaf28dd56ba'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An email address for your user. An email should only be used where your application uses email to uniquely identify users.',
        ),
        v.metadata({ examples: ['frodo.baggins@example.com'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.union([
            v.string(),
            v.pipe(v.number(), v.integer()),
            v.number(),
            v.boolean(),
            v.object({}),
          ]),
        ),
        v.description(
          'Optional metadata about the event. Values keep the type they were sent with.',
        ),
        v.metadata({ examples: [{ invite_code: 'ADDAFRIEND' }] }),
      ),
    ),
  }),
  v.description('Data events are used to notify Intercom of changes to your data.'),
)

export type DataEvent = v.InferOutput<typeof DataEventSchema>

export const DataEventListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('event.list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['event.list'] }),
      ),
      events: v.pipe(v.array(DataEventSchema), v.description('A list of data events')),
      pages: v.pipe(
        v.partial(
          v.object({
            next: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://api.intercom.io/events?per_page=2&before=1389913941064&intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user"',
                ],
              }),
            ),
            since: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://api.intercom.io/events?intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user&since=1389913941065',
                ],
              }),
            ),
          }),
        ),
        v.description('Pagination'),
      ),
    }),
  ),
  v.description('This will return a list of data events for the App.'),
)

export type DataEventList = v.InferOutput<typeof DataEventListSchema>

export const DataEventSummaryItemSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the event'),
          v.metadata({ examples: ['placed-order'] }),
        ),
        first: v.pipe(
          v.string(),
          v.description('The first time the event was sent'),
          v.metadata({ examples: ['2014-01-16T23:12:21.000+00:00'] }),
        ),
        last: v.pipe(
          v.string(),
          v.description('The last time the event was sent'),
          v.metadata({ examples: ['2014-01-16T23:12:21.000+00:00 '] }),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of times the event was sent'),
          v.metadata({ examples: [1] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the event'),
          v.metadata({ examples: ['A user placed an order'] }),
        ),
      }),
    ),
  ),
  v.description('This will return a summary of a data event for the App.'),
)

export type DataEventSummaryItem = v.InferOutput<typeof DataEventSummaryItemSchema>

export const DataEventSummarySchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('event.summary'),
        v.description('The type of the object'),
        v.metadata({ examples: ['event.summary'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email address of the user'),
        v.metadata({ examples: ['Sam.Sung@example.com'] }),
      ),
      intercom_user_id: v.pipe(
        v.string(),
        v.description('The Intercom user ID of the user'),
        v.metadata({ examples: ['63a0979a5eeebeaf28dd56ba'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The user ID of the user'),
        v.metadata({ examples: ['62b997f288e14803c5006932'] }),
      ),
      events: v.pipe(
        v.array(DataEventSummaryItemSchema),
        v.description('A summary of data events'),
      ),
    }),
  ),
  v.description('This will return a summary of data events for the App.'),
)

export type DataEventSummary = v.InferOutput<typeof DataEventSummarySchema>

export const DataExportSchema = v.pipe(
  v.partial(
    v.object({
      job_identifier: v.pipe(
        v.string(),
        v.description('The identifier for your job.'),
        v.metadata({ examples: ['orzzsbd7hk67xyu'] }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'in_progress', 'failed', 'completed', 'no_data', 'canceled']),
        v.description('The current state of your job.'),
        v.metadata({ examples: ['pending'] }),
      ),
      download_expires_at: v.pipe(
        v.string(),
        v.description(
          'The time after which you will not be able to access the data, as a Unix timestamp. It is one week from the time the job was created. Empty until the job completes.',
        ),
        v.metadata({ examples: ['1674917488'] }),
      ),
      download_url: v.pipe(
        v.string(),
        v.description(
          'The location where you can download your data. Empty until the job completes.',
        ),
        v.metadata({ examples: ['https://api.intercom.io/download/content/data/orzzsbd7hk67xyu'] }),
      ),
    }),
  ),
  v.description(
    'The data export API is used to export message delivery and engagement statistics for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more) sent in a given timeframe. The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces).',
  ),
)

export type DataExport = v.InferOutput<typeof DataExportSchema>

export const DataExportCsvSchema = v.pipe(
  v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.description('The user_id of the user who was sent the message.'),
      ),
      user_external_id: v.pipe(
        v.string(),
        v.description('The external_user_id of the user who was sent the message'),
      ),
      company_id: v.pipe(
        v.string(),
        v.description(
          'The company ID of the user in relation to the message that was sent. Will return -1 if no company is present.',
        ),
      ),
      email: v.pipe(v.string(), v.description('The users email who was sent the message.')),
      name: v.pipe(v.string(), v.description('The full name of the user receiving the message')),
      ruleset_id: v.pipe(v.string(), v.description('The id of the message.')),
      content_id: v.pipe(
        v.string(),
        v.description(
          'The specific content that was received. In an A/B test each version has its own Content ID.',
        ),
      ),
      content_type: v.pipe(v.string(), v.description('Email, Chat, Post etc.')),
      content_title: v.pipe(
        v.string(),
        v.description('The title of the content you see in your Intercom workspace.'),
      ),
      ruleset_version_id: v.pipe(
        v.string(),
        v.description(
          'As you edit content we record new versions. This ID can help you determine which version of a piece of content that was received.',
        ),
      ),
      receipt_id: v.pipe(
        v.string(),
        v.description(
          'ID for this receipt. Will be included with any related stats in other files to identify this specific delivery of a message.',
        ),
      ),
      received_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp for when the receipt was recorded.'),
      ),
      series_id: v.pipe(
        v.string(),
        v.description(
          'The id of the series that this content is part of. Will return -1 if not part of a series.',
        ),
      ),
      series_title: v.pipe(
        v.string(),
        v.description('The title of the series that this content is part of.'),
      ),
      node_id: v.pipe(
        v.string(),
        v.description(
          'The id of the series node that this ruleset is associated with. Each block in a series has a corresponding node_id.',
        ),
      ),
      first_reply: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time a user replied to this message if the content was able to receive replies. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_completion: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time a user completed this message if the content was able to be completed e.g. Tours, Surveys. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_series_completion: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the series this message was a part of was completed by the user. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_series_disengagement: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the series this message was a part of was disengaged by the user. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_series_exit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the series this message was a part of was exited by the user. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_goal_success: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the user met this messages associated goal if one exists. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_open: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the user opened this message. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_click: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the series the user clicked on a link within this message. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_dismisall: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the series the user dismissed this message. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_unsubscribe: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time the user unsubscribed from this message. Only events within the export job's requested date range are counted.",
        ),
      ),
      first_hard_bounce: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The first time this message hard bounced for this user. Only events within the export job's requested date range are counted.",
        ),
      ),
    }),
  ),
  v.description('A CSV output file'),
)

export type DataExportCsv = v.InferOutput<typeof DataExportCsvSchema>

export const DeletedArticleObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the article which you provided in the URL.'),
        v.metadata({ examples: ['6890762'] }),
      ),
      object: v.pipe(
        v.literal('article'),
        v.description('The type of object which was deleted. - article'),
        v.metadata({ examples: ['article'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the article was deleted successfully or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when an object is deleted'),
)

export type DeletedArticleObject = v.InferOutput<typeof DeletedArticleObjectSchema>

export const DeletedInternalArticleObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the internal article which you provided in the URL.',
        ),
        v.metadata({ examples: ['6890762'] }),
      ),
      object: v.pipe(
        v.literal('internal_article'),
        v.description('The type of object which was deleted. - internal_article'),
        v.metadata({ examples: ['internal_article'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the internal article was deleted successfully or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when an object is deleted'),
)

export type DeletedInternalArticleObject = v.InferOutput<typeof DeletedInternalArticleObjectSchema>

export const DeletedCollectionObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the collection which you provided in the URL.'),
        v.metadata({ examples: ['6890762'] }),
      ),
      object: v.pipe(
        v.literal('collection'),
        v.description('The type of object which was deleted. - `collection`'),
        v.metadata({ examples: ['collection'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the collection was deleted successfully or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when an object is deleted'),
)

export type DeletedCollectionObject = v.InferOutput<typeof DeletedCollectionObjectSchema>

export const DeletedCompanyObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the company which is given by Intercom.'),
        v.metadata({ examples: ['5b7e8b2f-7a1a-4e6c-8e1b-4f9d4f4c4d4f'] }),
      ),
      object: v.pipe(
        v.literal('company'),
        v.description('The type of object which was deleted. - `company`'),
        v.metadata({ examples: ['company'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Always `true`. The contacts are detached after the response is sent.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when an object is deleted'),
)

export type DeletedCompanyObject = v.InferOutput<typeof DeletedCompanyObjectSchema>

export const DeletedObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the news item which you provided in the URL.'),
        v.metadata({ examples: ['6890762'] }),
      ),
      object: v.pipe(
        v.literal('news-item'),
        v.description('The type of object which was deleted - news-item.'),
        v.metadata({ examples: ['news-item'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the news item was deleted successfully or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when an object is deleted'),
)

export type DeletedObject = v.InferOutput<typeof DeletedObjectSchema>

export const DeletedNoteObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the note which you provided in the URL.'),
        v.metadata({ examples: ['34'] }),
      ),
      type: v.pipe(
        v.literal('note'),
        v.description('The type of object which was deleted. - `note`'),
        v.metadata({ examples: ['note'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the note was deleted successfully or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response returned when an object is deleted'),
)

export type DeletedNoteObject = v.InferOutput<typeof DeletedNoteObjectSchema>

export const DetachContactFromConversationRequestSchema = v.object({
  admin_id: v.pipe(
    v.string(),
    v.description('The `id` of the admin who is performing the action.'),
    v.metadata({ examples: ['5017690'] }),
  ),
})

export type DetachContactFromConversationRequest = v.InferOutput<
  typeof DetachContactFromConversationRequestSchema
>

export const EmailSettingSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of object'),
        v.metadata({ examples: ['email_setting'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique email setting identifier'),
        v.metadata({ examples: ['10'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Full sender email address'),
        v.metadata({ examples: ['support@company.com'] }),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description('Whether the email address has been verified'),
        v.metadata({ examples: [true] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('Domain portion of the email address'),
        v.metadata({ examples: ['company.com'] }),
      ),
      brand_id: v.pipe(
        v.string(),
        v.description('Associated brand identifier'),
        v.metadata({ examples: ['10'] }),
      ),
      forwarding_enabled: v.pipe(
        v.boolean(),
        v.description('Whether email forwarding is active'),
        v.metadata({ examples: [true] }),
      ),
      forwarded_email_last_received_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Unix timestamp of last forwarded email received (null if never)'),
        v.metadata({ examples: [1710498600] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp of creation'),
        v.metadata({ examples: [1692530400] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp of last modification'),
        v.metadata({ examples: [1710498600] }),
      ),
    }),
  ),
  v.description('Represents a sender email address configuration'),
)

export type EmailSetting = v.InferOutput<typeof EmailSettingSchema>

export const EmailListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.array(EmailSettingSchema),
    }),
  ),
  v.description('A list of email settings'),
)

export type EmailList = v.InferOutput<typeof EmailListSchema>

export const ErrorSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type is error.list'),
      v.metadata({ examples: ['error.list'] }),
    ),
    request_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(''),
        v.metadata({ examples: ['f93ecfa8-d08a-4325-8694-89aeb89c8f85'] }),
      ),
    ),
    errors: v.pipe(
      v.array(
        v.object({
          code: v.pipe(
            v.union([v.string(), v.pipe(v.number(), v.integer())]),
            v.description(
              'A string indicating the kind of error, used to further qualify the HTTP response code. A few request validation errors send an HTTP status code as an integer here instead, for example `422`.',
            ),
            v.metadata({ examples: ['unauthorized'] }),
          ),
          message: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Optional. Human readable description of the error.'),
              v.metadata({ examples: ['Access Token Invalid'] }),
            ),
          ),
          data: v.optional(
            v.pipe(
              v.nullable(v.any()),
              v.description(
                'Optional. Extra detail about the error, for example `required_permissions` on a 403 `action_forbidden` error.',
              ),
              v.metadata({ examples: [{ required_permissions: ['read_conversations'] }] }),
            ),
          ),
        }),
      ),
      v.description('An array of one or more error objects'),
    ),
  }),
  v.description(
    'The API will return an Error List for a failed request, which will contain one or more Error objects.',
  ),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExternalPageSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('external_page'), 'external_page'),
      v.description('Always external_page'),
      v.metadata({ examples: ['external_page'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the external page which is given by Intercom.'),
      v.metadata({ examples: ['1234'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of the external page.'),
      v.metadata({ examples: ['Getting started with...'] }),
    ),
    html: v.pipe(
      v.string(),
      v.description('The body of the external page in HTML.'),
      v.metadata({ examples: ['<p>Hello world!</p>'] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on.',
        ),
        v.metadata({ examples: ['https://help.example.com/en/articles/1234-getting-started'] }),
      ),
    ),
    ai_agent_availability: v.pipe(
      v.boolean(),
      v.description('Whether the external page should be used to answer questions by AI Agent.'),
      v.metadata({ examples: [true] }),
    ),
    ai_copilot_availability: v.pipe(
      v.boolean(),
      v.description('Whether the external page should be used to answer questions by AI Copilot.'),
      v.metadata({ examples: [true] }),
    ),
    ai_sales_agent_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the external page should be used to answer questions by AI Sales Agent.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    fin_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Deprecated. Use ai_agent_availability and ai_copilot_availability instead.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    locale: v.pipe(
      v.string(),
      v.description('The language code of the external page, for example `en` or `fr`.'),
      v.metadata({ examples: ['en'] }),
    ),
    source_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
      ),
      v.metadata({ examples: [1234] }),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'The identifier for the external page which was given by the source. Must be unique for the source.',
      ),
      v.metadata({ examples: ['5678'] }),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'The list of audience IDs that this external page is targeted to for Fin AI Agent. Empty when the external page has no audience targeting.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time when the external page was created.'),
      v.metadata({ examples: [1672928359] }),
    ),
    updated_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time when the external page was last updated.'),
      v.metadata({ examples: [1672928610] }),
    ),
    last_ingested_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time when the external page was last ingested.'),
      v.metadata({ examples: [1672928610] }),
    ),
    tags: v.optional(v.pipe(TagsSchema, v.description('The tags applied to the external page.'))),
  }),
  v.description('External pages that you have added to your Fin Content Library.'),
)

export type ExternalPage = v.InferOutput<typeof ExternalPageSchema>

export const ExternalPagesListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of external pages.'),
        v.metadata({ examples: [1] }),
      ),
      data: v.pipe(v.array(ExternalPageSchema), v.description('An array of External Page objects')),
    }),
  ),
  v.description('This will return a list of external pages for the App.'),
)

export type ExternalPagesList = v.InferOutput<typeof ExternalPagesListSchema>

export const FinAgentMessageSchema = v.pipe(
  v.object({
    author: v.pipe(
      v.picklist(['user', 'agent', 'fin']),
      v.description(
        'The author that created the message. In `conversation_metadata.history`, only `user` and `agent` are accepted.',
      ),
      v.metadata({ examples: ['user'] }),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        "The body of the message. Accepts both plain text and HTML format.\nFor the message you send to Fin, this is the user's message. For an `agent` item in `conversation_metadata.history`, it is the agent's message.\nFin's response is returned in the format set by `response_format` (HTML by default).\n",
      ),
      v.metadata({ examples: ['How can I see my account details?'] }),
    ),
    timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp when the message was created.\nUsed to deduplicate messages sent within a 5 minute window.\nIdeally should include milliseconds for higher precision.\nSend `timestamp` or `timestamp_ms`; at least one is required. If you send both, `timestamp_ms` is used.\nOn the top-level `message`, sending neither fails with a 422 error (`message: timestamp_ms is required`). In `conversation_metadata.history`, an item with neither causes the whole history to be ignored.\n',
        ),
        v.metadata({ examples: ['2025-01-24T10:01:20.000Z'] }),
      ),
    ),
    timestamp_ms: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp when the message was created, with millisecond precision.\nAccepted in place of `timestamp` when you send a message, and also present in webhook event responses (fin_replied). At least one of `timestamp` or `timestamp_ms` is required.\n',
        ),
        v.metadata({ examples: ['2025-01-24T10:01:20.456Z'] }),
      ),
    ),
  }),
  v.description('A message exchanged within a Fin Agent conversation.'),
)

export type FinAgentMessage = v.InferOutput<typeof FinAgentMessageSchema>

export const FinAgentUserSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the user. This value will be used to uniquely identify the user\nduring a conversation with Fin. Maps to the user_id field on the Intercom User object.\n',
      ),
      v.metadata({ examples: ['123456'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the user.'),
        v.metadata({ examples: ['John Doe'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email of the user.'),
        v.metadata({ examples: ['john.doe@example.com'] }),
      ),
    ),
    attributes: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'A hash of attributes associated with the user.\nAttributes can be used by Fin to target content and responses.\nLimit to 10 attributes.\n',
        ),
        v.metadata({ examples: [{ plan_type: 'Pro', subscription_status: 'active' }] }),
      ),
    ),
  }),
  v.description('A user object representing the user in a Fin Agent conversation.'),
)

export type FinAgentUser = v.InferOutput<typeof FinAgentUserSchema>

export const FinAgentAttachmentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['url', 'file']),
      v.description('The type of attachment.'),
      v.metadata({ examples: ['url'] }),
    ),
    url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL of the attachment. Required when type is 'url'. Must be publicly accessible.",
        ),
        v.metadata({ examples: ['https://example.com/document.pdf'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description("The name of the file. Required when type is 'file'."),
        v.metadata({ examples: ['screenshot.png'] }),
      ),
    ),
    content_type: v.optional(
      v.pipe(
        v.string(),
        v.description("The MIME type of the file. Required when type is 'file'."),
        v.metadata({ examples: ['image/png'] }),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.string(),
        v.description("Base64-encoded file data. Required when type is 'file'."),
        v.metadata({
          examples: ['iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk...'],
        }),
      ),
    ),
  }),
  v.description(
    'An attachment object representing a file or URL attachment included with a message.\nAttachments can be used to provide additional context to Fin.\nMaximum of 10 attachments per request.\n',
  ),
)

export type FinAgentAttachment = v.InferOutput<typeof FinAgentAttachmentSchema>

export const FinAgentConversationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      history: v.pipe(
        v.pipe(v.array(FinAgentMessageSchema), v.maxLength(10)),
        v.description(
          'An array of previous messages in the conversation before Fin is initialized.\nThis data provides context to Fin and helps generate a better answer.\nLimit to the last 10 messages.\nOnly `user` and `agent` authors are accepted. If any item is invalid, for example it has no `timestamp` or `timestamp_ms`, or has another author, the whole history is ignored.\n',
        ),
      ),
      attributes: v.pipe(
        v.any(),
        v.description(
          'A hash of attributes associated with the conversation.\nThese attributes can be used by Fin to provide more contextual responses.\nLimit to 20 attributes.\n',
        ),
        v.metadata({ examples: [{ priority_level: 'high', department: 'sales' }] }),
      ),
    }),
  ),
  v.description('Metadata about the conversation, including history and attributes.'),
)

export type FinAgentConversationMetadata = v.InferOutput<typeof FinAgentConversationMetadataSchema>

export const FinAgentAttributeErrorsSchema = v.pipe(
  v.partial(
    v.object({
      user: v.pipe(
        v.partial(
          v.object({
            attributes: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Map of user attribute names to error messages.'),
              v.metadata({
                examples: [{ invalid_attr: "User attribute 'invalid_attr' does not exist" }],
              }),
            ),
          }),
        ),
        v.description('User-related attribute errors.'),
      ),
      conversation: v.pipe(
        v.partial(
          v.object({
            attributes: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Map of conversation attribute names to error messages.'),
              v.metadata({
                examples: [{ bad_attr: "Conversation attribute 'bad_attr' does not exist" }],
              }),
            ),
          }),
        ),
        v.description('Conversation-related attribute errors.'),
      ),
    }),
  ),
  v.description('Contains error details if any user or conversation attribute updates failed.'),
)

export type FinAgentAttributeErrors = v.InferOutput<typeof FinAgentAttributeErrorsSchema>

export const FinAgentStatusUpdatedEventSchema = v.pipe(
  v.object({
    event_name: v.pipe(
      v.literal('fin_status_updated'),
      v.description('The name of the event.'),
      v.metadata({ examples: ['fin_status_updated'] }),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.description('The ID of the conversation.'),
      v.metadata({ examples: ['123456'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the user.'),
      v.metadata({ examples: ['7891'] }),
    ),
    status: v.pipe(
      v.picklist(['thinking', 'awaiting_user_reply', 'escalated', 'resolved', 'complete']),
      v.description(
        "Fin's current status.\n- thinking: Fin has started running a procedure. Not sent on every turn\n- awaiting_user_reply: Fin has finished replying and is waiting for the user to respond\n- escalated: The conversation has been escalated to a human\n- resolved: The user's query has been resolved\n- complete: Fin has completed its workflow. When CSAT is enabled a csat_requested event may follow\n",
      ),
      v.metadata({ examples: ['escalated'] }),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. A human-readable explanation of why the conversation was escalated.\nOnly present when status is \'escalated\'.\n\nWhen you escalate deterministically with `/fin/escalate`, the reason is always\n"Escalation requested via API".\n\nThe following reasons apply to Fin-decided escalations when Fin owns the\nconversation (`/fin/start`, `/fin/procedures/{procedure_id}/run`, and\n`/fin/reply` on a conversation that was started that way). `/fin/ask` can\nreport any of them, because escalation rules still apply and the conversation\ncan still be routed to a team or finish without resolution. On an Ask,\n"Escalation requested by user" normally only follows an escalation rule match.\n- "Escalation requested by user"\n- "Escalation rule: {rule_name}"\n- "Escalation rule matched"\n- "Routed to team"\n- "Conversation finished without resolution"\n\n"Escalation requested by user" is sent whenever Fin decides to hand over, not\nonly when the user asks for a human, for example on a procedure handoff or a\ncustom answer handover. It also follows an escalation rule match, as a second\n`escalated` event after the rule\'s reason. While a procedure is running, every\nescalation Fin decides on reports it.\n',
        ),
        v.metadata({ examples: ['Escalation requested via API'] }),
      ),
    ),
    created_at_ms: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp the event was created at, with millisecond precision.'),
      v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
    ),
  }),
  v.description(
    "Event fired when Fin's status changes during a conversation.\nDelivered via webhooks. Fin will report its status to the client via this event.\n",
  ),
)

export type FinAgentStatusUpdatedEvent = v.InferOutput<typeof FinAgentStatusUpdatedEventSchema>

export const FinAgentRepliedEventSchema = v.pipe(
  v.object({
    event_name: v.pipe(
      v.literal('fin_replied'),
      v.description('The name of the event.'),
      v.metadata({ examples: ['fin_replied'] }),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.description('The ID of the conversation.'),
      v.metadata({ examples: ['123456'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the user.'),
      v.metadata({ examples: ['7891'] }),
    ),
    message: v.pipe(
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for this message.'),
            v.metadata({ examples: ['98765'] }),
          ),
        ),
        author: v.pipe(
          v.literal('fin'),
          v.description("The author of the message (always 'fin' for this event)."),
          v.metadata({ examples: ['fin'] }),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            "The body of Fin's response, in the format given by `format` (HTML by default).",
          ),
          v.metadata({
            examples: [
              '<p>You can see your account details by clicking on the <em>Account</em> tab in the top right corner of the screen.</p>',
            ],
          }),
        ),
        format: v.optional(
          v.pipe(
            v.picklist(['html', 'markdown']),
            v.description(
              'Present only when the request set `response_format` to `markdown`. `markdown` when Fin converted the reply to Markdown, or `html` if it could not convert the reply and sent HTML instead. When absent, `body` is HTML.',
            ),
          ),
        ),
        timestamp_ms: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp the message was created at, with millisecond precision.'),
          v.metadata({ examples: ['2025-01-24T09:01:00.456Z'] }),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.object({
                title: v.pipe(
                  v.string(),
                  v.description('The title of the source.'),
                  v.metadata({ examples: ['Managing your account'] }),
                ),
                type: v.pipe(
                  v.picklist(['article', 'external']),
                  v.description('Whether the source is an Intercom article or external content.'),
                  v.metadata({ examples: ['article'] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.description('The URL of the source.'),
                  v.metadata({
                    examples: ['https://www.example.com/help/en/articles/1-managing-your-account'],
                  }),
                ),
              }),
            ),
            v.description(
              'The content sources Fin used to generate this reply, in the same order as the\n[n] citation markers in the body. Present only when Fin cited content.\n',
            ),
            v.metadata({
              examples: [
                [
                  {
                    title: 'Managing your account',
                    type: 'article',
                    url: 'https://www.example.com/help/en/articles/1-managing-your-account',
                  },
                ],
              ],
            }),
          ),
        ),
      }),
      v.description("Fin's answer to the user's query."),
    ),
    status: v.pipe(
      v.picklist(['replying', 'awaiting_user_reply', 'complete']),
      v.description(
        "Fin's current status.\n- replying: Intermediate reply part; more parts may follow\n- awaiting_user_reply: Legacy status; instead use the fin_status_updated event with 'awaiting_user_reply', which fires once Fin's reply is done\n- complete: Fin's reply is final and no user reply is expected. Sent for one-shot Ask replies only\n",
      ),
      v.metadata({ examples: ['replying'] }),
    ),
    created_at_ms: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp the event was created at, with millisecond precision.'),
      v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
    ),
  }),
  v.description(
    "Event fired when Fin replies to a user.\nDelivered via webhooks. The content of the response will be contained in the message object.\nIntermediate replies have status 'replying'; a separate fin_status_updated event with 'awaiting_user_reply' fires once Fin's reply is done.\n",
  ),
)

export type FinAgentRepliedEvent = v.InferOutput<typeof FinAgentRepliedEventSchema>

export const FinAgentCsatRequestedEventSchema = v.pipe(
  v.object({
    event_name: v.pipe(
      v.literal('csat_requested'),
      v.description('The name of the event.'),
      v.metadata({ examples: ['csat_requested'] }),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.description('The ID of the conversation.'),
      v.metadata({ examples: ['123456'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the user.'),
      v.metadata({ examples: ['7891'] }),
    ),
    csat: v.pipe(
      v.object({
        options: v.pipe(
          v.array(
            v.object({
              key: v.pipe(
                v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
                v.description("The stable key to send back as 'rating' on POST /fin/csat."),
                v.metadata({ examples: ['amazing'] }),
              ),
              emoji: v.pipe(
                v.string(),
                v.description('The emoji representing this rating.'),
                v.metadata({ examples: ['🤩'] }),
              ),
              label: v.pipe(
                v.string(),
                v.description(
                  "The human-readable label for this rating, localised to the conversation's\ndetected language. Distinct from 'key' — display the label, but send back\nthe key.\n",
                ),
                v.metadata({ examples: ['Amazing'] }),
              ),
            }),
          ),
          v.description('The ordered rating options to show the user.'),
          v.metadata({
            examples: [
              [
                { key: 'good', emoji: '😃', label: 'Great' },
                { key: 'amazing', emoji: '🤩', label: 'Amazing' },
              ],
            ],
          }),
        ),
      }),
      v.description('The rating survey to present to the user.'),
      v.metadata({
        examples: [
          {
            options: [
              { key: 'good', emoji: '😃', label: 'Great' },
              { key: 'amazing', emoji: '🤩', label: 'Amazing' },
            ],
          },
        ],
      }),
    ),
    created_at_ms: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp the event was created at, with millisecond precision.'),
      v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
    ),
  }),
  v.description(
    "Event fired when Fin asks the user to rate the conversation.\nDelivered via webhooks. Carries the rating options to present to the user; submit\nthe user's choice with POST /fin/csat. Unlike the reply events it has no message — a\nrating survey is a set of options to choose from, not readable text.\n",
  ),
)

export type FinAgentCsatRequestedEvent = v.InferOutput<typeof FinAgentCsatRequestedEventSchema>

export const TeammateReferenceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['admin', 'team', 'bot']),
      v.description('The type of teammate'),
      v.metadata({ examples: ['admin'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The unique identifier of the teammate'),
      v.metadata({ examples: [123] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The display name of the teammate'),
      v.metadata({ examples: ['Jane Example'] }),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('The email address of the teammate (optional for teams/bots)'),
        v.metadata({ examples: ['jane@example.com'] }),
      ),
    ),
  }),
  v.description('A reference to a teammate'),
)

export type TeammateReference = v.InferOutput<typeof TeammateReferenceSchema>

export const HandlingEventSchema = v.pipe(
  v.object({
    teammate: TeammateReferenceSchema,
    type: v.pipe(
      v.picklist(['paused', 'resumed']),
      v.description('The type of handling event'),
      v.metadata({ examples: ['paused'] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO8601 timestamp when the event occurred'),
      v.metadata({ examples: ['2026-01-09T09:00:00Z'] }),
    ),
    reason: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Optional reason for the event (e.g., "Paused", "Away")'),
        v.metadata({ examples: ['Paused'] }),
      ),
    ),
  }),
  v.description('A pause or resume event for a conversation'),
)

export type HandlingEvent = v.InferOutput<typeof HandlingEventSchema>

export const HandlingEventListSchema = v.pipe(
  v.partial(
    v.object({
      handling_events: v.pipe(
        v.array(HandlingEventSchema),
        v.description('Array of handling events'),
      ),
    }),
  ),
  v.description('A list of handling events for a conversation'),
)

export type HandlingEventList = v.InferOutput<typeof HandlingEventListSchema>

export const HitlEventSchema = v.pipe(
  v.partial(
    v.object({
      hitl_cycle_id: v.pipe(
        v.string(),
        v.description(
          'Identifies the consultation this event belongs to. The same on every event of one consultation, so it is not unique per event.',
        ),
        v.metadata({ examples: ['3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80'] }),
      ),
      event_type: v.pipe(
        v.picklist([
          'fin_consultation_started',
          'fin_draft_proposed',
          'fin_teammate_input_received',
          'fin_draft_revised',
          'fin_consultation_finished',
        ]),
        v.description('What happened.'),
        v.metadata({ examples: ['fin_consultation_started'] }),
      ),
      conversation_part_id: v.pipe(
        v.nullable(v.string()),
        v.description('The conversation part this event relates to, where one exists.'),
        v.metadata({ examples: ['4471002'] }),
      ),
      rule_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The escalation rule that triggered the consultation, as recorded when it began. Null if no rule triggered it.',
        ),
        v.metadata({ examples: ['88'] }),
      ),
      rule_name: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The rule's name as recorded when the consultation began, which may differ from its current name.",
        ),
        v.metadata({ examples: ['Refunds over $100'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Unix timestamp for when the event occurred. Approximate on `fin_draft_proposed`.',
        ),
        v.metadata({ examples: [1767225600] }),
      ),
      data: v.pipe(
        v.partial(
          v.object({
            channel: v.pipe(
              v.picklist(['email', 'chat', 'voice', 'unknown']),
              v.description('The channel the conversation was on when Fin consulted a teammate.'),
              v.metadata({ examples: ['email'] }),
            ),
            rule_threshold_percent: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The confidence threshold the rule required, as a percentage.'),
              v.metadata({ examples: [60] }),
            ),
            confidence_percent: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'How confident Fin was in its answer, as a percentage. Compare against `rule_threshold_percent`.',
              ),
              v.metadata({ examples: [42] }),
            ),
            sharp_ask: v.pipe(
              v.nullable(v.string()),
              v.description('The question Fin put to the teammate.'),
              v.metadata({ examples: ['How long do refunds take?'] }),
            ),
            ask_rationale: v.pipe(
              v.nullable(v.string()),
              v.description('Why Fin needed to ask.'),
              v.metadata({ examples: ['No article covers refund timelines.'] }),
            ),
            issue_summary: v.pipe(
              v.nullable(v.string()),
              v.description("Fin's summary of what the customer needs."),
              v.metadata({ examples: ['Customer chasing a refund.'] }),
            ),
            customer_question: v.pipe(
              v.nullable(v.string()),
              v.description("The customer's message that prompted the consultation."),
              v.metadata({ examples: ['Where is my refund?'] }),
            ),
            draft: v.pipe(
              v.nullable(v.string()),
              v.description('The reply Fin proposed to the teammate.'),
              v.metadata({ examples: ['Refunds are processed within 30 days.'] }),
            ),
            round_index: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Which round of teammate feedback this event belongs to, starting at 1.',
              ),
              v.metadata({ examples: [1] }),
            ),
            teammate_input: v.pipe(
              v.nullable(v.string()),
              v.description('The feedback the teammate gave Fin.'),
              v.metadata({ examples: ['Tell them 5 business days.'] }),
            ),
            reviewer_admin_id: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The teammate involved in this event — who gave the feedback, or who approved the draft or took over.',
              ),
              v.metadata({ examples: ['4001'] }),
            ),
            regeneration_outcome: v.pipe(
              v.nullable(v.string()),
              v.description(
                'How Fin responded to the feedback. `answer` means it produced a revised draft, and is the only value accompanied by a `fin_draft_revised` event. `no_answer` means it had nothing to send, `failed` that regeneration failed, `consult_teammate` that it asked the teammate again, and `pending` that the consultation ended before Fin responded.',
              ),
              v.metadata({ examples: ['answer'] }),
            ),
            revised_draft: v.pipe(
              v.nullable(v.string()),
              v.description("The reply Fin produced after the teammate's feedback."),
              v.metadata({ examples: ['Refunds take 5 business days.'] }),
            ),
            outcome: v.pipe(
              v.picklist([
                'approved',
                'taken_over',
                'timed_out_sent',
                'timed_out_escalated',
                'superseded',
              ]),
              v.description('How the consultation ended.'),
              v.metadata({ examples: ['approved'] }),
            ),
            approved_draft_type: v.pipe(
              v.nullable(v.picklist(['original', 'revised'])),
              v.description(
                "Whether the teammate approved Fin's original draft or the one it revised after their feedback.",
              ),
              v.metadata({ examples: ['revised'] }),
            ),
            final_draft: v.pipe(
              v.nullable(v.string()),
              v.description('The reply as it stood when the consultation ended.'),
              v.metadata({ examples: ['Refunds take 5 business days.'] }),
            ),
            sent_text: v.pipe(
              v.nullable(v.string()),
              v.description('What was sent to the customer. Null when nothing was sent.'),
              v.metadata({ examples: ['Refunds take 5 business days.'] }),
            ),
            duration_seconds: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('How long the consultation took, in seconds.'),
              v.metadata({ examples: [180] }),
            ),
            rounds_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'How many rounds of teammate feedback the consultation had. Only the ten most recent are returned as events, so this can exceed the number of `fin_teammate_input_received` events.',
              ),
              v.metadata({ examples: [1] }),
            ),
            payload_truncated: v.pipe(
              v.boolean(),
              v.description(
                'Whether any text on this consultation was too long to store in full and was cut.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description(
          'Fields specific to this event. Which are present depends on `event_type` — see the endpoint description for the full mapping.\n',
        ),
      ),
    }),
  ),
  v.description('A single event in a Fin human-in-the-loop consultation on a conversation.'),
)

export type HitlEvent = v.InferOutput<typeof HitlEventSchema>

export const HitlEventListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(HitlEventSchema), v.description('An array of HITL event objects.')),
    }),
  ),
  v.description('A list of human-in-the-loop events for a conversation, oldest first.'),
)

export type HitlEventList = v.InferOutput<typeof HitlEventListSchema>

export const SideConversationSummarySchema = v.pipe(
  v.partial(
    v.object({
      side_conversation_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the side conversation.'),
        v.metadata({ examples: ['456'] }),
      ),
      conversation_parts: v.pipe(
        v.array(ConversationPartSchema),
        v.description('The conversation parts (messages) in this side conversation.'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of conversation parts in this side conversation.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('A side conversation with its conversation parts.'),
)

export type SideConversationSummary = v.InferOutput<typeof SideConversationSummarySchema>

export const SideConversationListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('side_conversation.list'),
        v.description('The type of the response object.'),
        v.metadata({ examples: ['side_conversation.list'] }),
      ),
      side_conversations: v.pipe(
        v.array(SideConversationSummarySchema),
        v.description('An array of side conversation objects.'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of side conversations.'),
        v.metadata({ examples: [1] }),
      ),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.literal('pages'), v.metadata({ examples: ['pages'] })),
            page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The current page number.'),
              v.metadata({ examples: [1] }),
            ),
            per_page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of results per page.'),
              v.metadata({ examples: [25] }),
            ),
            total_pages: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The total number of pages.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description('Pagination metadata.'),
      ),
    }),
  ),
  v.description('A paginated list of side conversations for a conversation.'),
)

export type SideConversationList = v.InferOutput<typeof SideConversationListSchema>

export const HelpCenterSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the Help Center which is given by Intercom.'),
        v.metadata({ examples: ['123'] }),
      ),
      workspace_id: v.pipe(
        v.string(),
        v.description('The id of the workspace which the Help Center belongs to.'),
        v.metadata({ examples: ['hfi1bx4l'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time when the Help Center was created.'),
        v.metadata({ examples: [1672928359] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time when the Help Center was last updated.'),
        v.metadata({ examples: [1672928610] }),
      ),
      identifier: v.pipe(
        v.string(),
        v.description(
          'The identifier of the Help Center. This is used in the URL of the Help Center.',
        ),
        v.metadata({ examples: ['intercom'] }),
      ),
      website_turned_on: v.pipe(
        v.boolean(),
        v.description(
          'Whether the Help Center is turned on or not. This is controlled in your Help Center settings.',
        ),
        v.metadata({ examples: [true] }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name of the Help Center only seen by teammates.'),
        v.metadata({ examples: ['Intercom Help Center'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL for the help center, if you have a custom domain then this will show the URL using the custom domain.',
        ),
        v.metadata({ examples: ['https://help.mycompany.com'] }),
      ),
      custom_domain: v.pipe(
        v.nullable(v.string()),
        v.description('Custom domain configured for the help center'),
        v.metadata({ examples: ['help.mycompany.com'] }),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('Whether this help center is the default for the workspace.'),
        v.metadata({ examples: [false] }),
      ),
      locales: v.pipe(
        v.array(v.string()),
        v.description('The locales in which the help center is available.'),
        v.metadata({ examples: [['en', 'fr']] }),
      ),
    }),
  ),
  v.description('Help Centers contain collections'),
)

export type HelpCenter = v.InferOutput<typeof HelpCenterSchema>

export const HelpCenterListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object - `list`.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(HelpCenterSchema), v.description('An array of Help Center objects')),
    }),
  ),
  v.description('A list of Help Centers belonging to the App'),
)

export type HelpCenterList = v.InferOutput<typeof HelpCenterListSchema>

export const JobsSchema = v.pipe(
  v.object({
    type: v.optional(v.pipe(v.literal('job'), v.description('The type of the object'))),
    id: v.pipe(
      v.string(),
      v.description("The id of the job that's currently being processed or has completed."),
      v.metadata({ examples: ['20'] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('API endpoint URL to check the job status.'),
        v.metadata({ examples: ['https://api.intercom.io/jobs/status/20'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['pending', 'success', 'failed']),
        v.description('The status of the job execution.'),
      ),
    ),
    resource_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of resource created during job execution.'),
        v.metadata({ examples: ['ticket'] }),
      ),
    ),
    resource_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the resource created during job execution (e.g. ticket id). Only set once the job has succeeded.',
        ),
        v.metadata({ examples: ['123'] }),
      ),
    ),
    resource_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The url of the resource created during job execution. Use this url to fetch the resource. Only set once the job has succeeded.',
        ),
        v.metadata({ examples: ['https://api.intercom.io/tickets/123'] }),
      ),
    ),
  }),
  v.description(
    'Jobs are tasks that are processed asynchronously by the Intercom system after being enqueued via the API. This allows for efficient handling of operations that may take time to complete, such as data imports or exports. You can check the status of your jobs to monitor their progress and ensure they are completed successfully.',
  ),
)

export type Jobs = v.InferOutput<typeof JobsSchema>

export const IpAllowlistSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          "String representing the object's type. Always has the value `ip_allowlist`.",
        ),
        v.metadata({ examples: ['ip_allowlist'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the IP allowlist is enabled for the workspace.'),
        v.metadata({ examples: [true] }),
      ),
      ip_allowlist: v.pipe(
        v.array(v.string()),
        v.description(
          'List of allowed IP addresses and/or IP ranges in CIDR notation.\nExamples:\n- Single IP: `192.168.0.1`\n- IP range: `192.168.0.1/24` (allows 192.168.0.0 - 192.168.0.255)\n',
        ),
        v.metadata({ examples: [['192.168.1.0/24', '10.0.0.1']] }),
      ),
    }),
  ),
  v.description('IP allowlist settings for the workspace.'),
)

export type IpAllowlist = v.InferOutput<typeof IpAllowlistSchema>

export const IntercomVersionSchema = v.pipe(
  v.picklist([
    '1.0',
    '1.1',
    '1.2',
    '1.3',
    '1.4',
    '2.0',
    '2.1',
    '2.2',
    '2.3',
    '2.4',
    '2.5',
    '2.6',
    '2.7',
    '2.8',
    '2.9',
    '2.10',
    '2.11',
    '2.12',
    '2.13',
    '2.14',
    '2.15',
    '2.16',
    '2.17',
  ]),
  v.description(
    'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
  ),
  v.metadata({ examples: ['2.17'] }),
)

export type IntercomVersion = v.InferOutput<typeof IntercomVersionSchema>

export const MacroSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('macro'),
          v.description("String representing the object's type. Always has the value `macro`."),
          v.metadata({ examples: ['macro'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the macro.'),
          v.metadata({ examples: ['123'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the macro.'),
          v.metadata({ examples: ['Order Status Update'] }),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            'The body of the macro in HTML format with placeholders transformed to XML-like format.',
          ),
          v.metadata({
            examples: [
              '<p>Hi <attribute key="user.name" default="there"/>, your order is ready!</p>',
            ],
          }),
        ),
        body_text: v.pipe(
          v.string(),
          v.description(
            'The plain text version of the macro body with original Intercom placeholder format.',
          ),
          v.metadata({ examples: ['Hi {{user.name|fallback:"there"}}, your order is ready!'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the macro was created in ISO 8601 format.'),
          v.metadata({ examples: ['2025-07-17T11:18:08.000Z'] }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the macro was last updated in ISO 8601 format.'),
          v.metadata({ examples: ['2025-07-17T15:30:24.000Z'] }),
        ),
        visible_to: v.pipe(
          v.picklist(['everyone', 'specific_teams']),
          v.description('Who can view this macro.'),
          v.metadata({ examples: ['everyone'] }),
        ),
        visible_to_team_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'The team IDs that can view this macro when visible_to is set to specific_teams.',
          ),
          v.metadata({ examples: [['456', '789']] }),
        ),
        available_on: v.pipe(
          v.array(v.picklist(['inbox', 'messenger'])),
          v.description('Where the macro is available for use.'),
          v.metadata({ examples: [['inbox', 'messenger']] }),
        ),
      }),
    ),
  ),
  v.description(
    'A macro is a pre-defined response template (saved reply) that can be used to quickly reply to conversations.',
  ),
)

export type Macro = v.InferOutput<typeof MacroSchema>

export const MacroListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('Always list'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(MacroSchema), v.description('The list of macro objects')),
      pages: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.literal('pages'),
              v.description('The type of pagination'),
              v.metadata({ examples: ['pages'] }),
            ),
            per_page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of results per page'),
              v.metadata({ examples: [50] }),
            ),
            next: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    starting_after: v.pipe(
                      v.string(),
                      v.description(
                        'Base64-encoded cursor containing [updated_at, id] for pagination',
                      ),
                      v.metadata({ examples: ['WzE3MTk0OTM3NTcuMCwgIjEyMyJd'] }),
                    ),
                  }),
                ),
              ),
              v.description('Cursor for the next page'),
            ),
          }),
        ),
        v.description('Pagination information'),
      ),
    }),
  ),
  v.description('A paginated list of macros (saved replies) in the workspace.'),
)

export type MacroList = v.InferOutput<typeof MacroListSchema>

export const MergeContactsRequestSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.string(),
      v.description('The unique identifier for the contact to merge away from. Must be a lead.'),
      v.metadata({ examples: ['5d70dd30de4efd54f42fd526'] }),
    ),
    into: v.pipe(
      v.string(),
      v.description('The unique identifier for the contact to merge into. Must be a user.'),
      v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
    ),
    skip_duplicate_validation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('Merge contact data.'),
)

export type MergeContactsRequest = v.InferOutput<typeof MergeContactsRequestSchema>

export const MergeHistoryListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object.'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(MergeHistoryItemSchema),
        v.description('An array of merge history entries.'),
      ),
      next_cursor: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A cursor to pass as the `cursor` query parameter to fetch the next page of results. `null` when there are no more pages.',
        ),
        v.metadata({ examples: ['WyIxNjM0NTY3ODkwIl0'] }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Whether there are more results to fetch.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('A paginated list of merge history entries for a contact.'),
)

export type MergeHistoryList = v.InferOutput<typeof MergeHistoryListSchema>

export const MergePreviewRequestSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the contact to merge away from (the source contact).',
      ),
      v.metadata({ examples: ['6762f0d51bb69f9f2193bb7f'] }),
    ),
    into: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the contact to merge into (the destination contact). Must have a `role` of `user`.',
      ),
      v.metadata({ examples: ['6762f0d51bb69f9f2193bb80'] }),
    ),
    skip_duplicate_validation: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When `true`, previews the merge even if the contacts don\'t share a common identifier. Must be a JSON boolean; the string `"true"` does not bypass the check. Defaults to false.',
      ),
    ),
    custom_attribute_names: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Custom attribute names to include in the previewed attribute changes.'),
      ),
    ),
  }),
  v.description('Preview a contact merge.'),
)

export type MergePreviewRequest = v.InferOutput<typeof MergePreviewRequestSchema>

export const MergePreviewAttributeChangeSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.string(),
        v.description('The contact field that would change.'),
        v.metadata({ examples: ['name'] }),
      ),
      outcome: v.pipe(
        v.picklist(['adopted', 'discarded', 'merged']),
        v.description(
          "How the value is resolved. adopted = the source's value is taken; discarded = the source's value is dropped and the target's kept; merged = the two values are combined.",
        ),
      ),
      from_value: v.pipe(
        v.nullable(v.any()),
        v.description(
          "The source contact's value. Omitted when null. May be a string, array, or object depending on the field.",
        ),
      ),
      into_value: v.pipe(
        v.nullable(v.any()),
        v.description(
          "The target contact's value. Omitted when null. May be a string, array, or object depending on the field.",
        ),
      ),
      new_into_value: v.pipe(
        v.nullable(v.any()),
        v.description(
          'The resulting value on the surviving contact. Always present; may be null. May be a string, array, or object depending on the field.',
        ),
      ),
    }),
  ),
  v.description('A single attribute change on the surviving contact.'),
)

export type MergePreviewAttributeChange = v.InferOutput<typeof MergePreviewAttributeChangeSchema>

export const MergePreviewAttributeChangesSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.array(MergePreviewAttributeChangeSchema),
        v.description(
          'The individual attribute changes. At most 50 custom attribute changes are included; changes to standard fields are always included, so this array can hold more than 50 items. total_count reflects the full number of changes.',
        ),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total number of attribute changes detected, which may exceed the number of items in attributes.',
        ),
        v.metadata({ examples: [3] }),
      ),
    }),
  ),
  v.description('The attribute changes the merge would make to the surviving contact.'),
)

export type MergePreviewAttributeChanges = v.InferOutput<typeof MergePreviewAttributeChangesSchema>

export const MergePreviewReassignmentsSchema = v.pipe(
  v.partial(
    v.object({
      conversations: v.pipe(
        v.object({
          from: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of non-ticket conversations on the lead that would be reassigned to the surviving contact.',
            ),
            v.metadata({ examples: [12] }),
          ),
          into: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of non-ticket conversations the surviving contact already has.',
            ),
            v.metadata({ examples: [5] }),
          ),
        }),
        v.description(
          'Distinct non-ticket conversations, counting both conversations the contact owns and conversations it participates in. Tickets are excluded here and reported separately under `tickets`.',
        ),
      ),
      tickets: v.pipe(
        v.object({
          from: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of tickets on the lead that would be reassigned to the surviving contact.',
            ),
            v.metadata({ examples: [2] }),
          ),
          into: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of tickets the surviving contact already has.'),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.description(
          'Tickets, meaning conversations of any ticket type. Counted separately from `conversations` so a single conversation is never counted twice.',
        ),
      ),
      phone_calls: v.pipe(
        v.object({
          from: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of phone calls on the lead that would be reassigned to the surviving contact.',
            ),
            v.metadata({ examples: [1] }),
          ),
          into: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of phone calls the surviving contact already has.'),
            v.metadata({ examples: [0] }),
          ),
        }),
        v.description('Phone calls. Present only for phone-lead merges.'),
      ),
      tags: v.pipe(
        v.object({
          from: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of tags on the lead that would be added to the surviving contact.',
            ),
            v.metadata({ examples: [3] }),
          ),
          into: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of tags the surviving contact already has.'),
            v.metadata({ examples: [4] }),
          ),
        }),
        v.description('Tags. `from` counts only tags the surviving contact does not already have.'),
      ),
      notes: v.pipe(
        v.object({
          from: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of notes on the lead that would be reassigned to the surviving contact.',
            ),
            v.metadata({ examples: [2] }),
          ),
          into: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of notes the surviving contact already has.'),
            v.metadata({ examples: [6] }),
          ),
        }),
        v.description('Notes attached to the contact.'),
      ),
    }),
  ),
  v.description(
    'Two counts per object type — `from`, how many are on the lead and would move to the surviving contact, and `into`, how many the surviving contact already has. Only types with reassignments are included, and both counts are always present on a type that is included.',
  ),
)

export type MergePreviewReassignments = v.InferOutput<typeof MergePreviewReassignmentsSchema>

export const MergePreviewSummarySchema = v.pipe(
  v.partial(
    v.object({
      attribute_changes: MergePreviewAttributeChangesSchema,
      reassignments: MergePreviewReassignmentsSchema,
    }),
  ),
  v.description('A summary of the changes the merge would make to the surviving contact.'),
)

export type MergePreviewSummary = v.InferOutput<typeof MergePreviewSummarySchema>

export const MergePreviewAllowedSchema = v.pipe(
  v.partial(
    v.object({
      allowed: v.pipe(v.literal(true), v.description('Always true. The merge is allowed.')),
      summary: MergePreviewSummarySchema,
    }),
  ),
  v.description('Returned when the merge is allowed.'),
)

export type MergePreviewAllowed = v.InferOutput<typeof MergePreviewAllowedSchema>

export const MergePreviewReasonSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
          'source_same_as_target',
          'invalid_merge_role_pair',
          'no_shared_identifier',
          'facebook_user',
          'external_lead_channel_not_allowed',
          'mailing_list',
          'whatsapp_data_cannot_be_merged',
          'telegram_data_cannot_be_merged',
          'ms_teams_data_cannot_be_merged',
          'phone_data_cannot_be_merged',
        ]),
        v.description('A stable code identifying the reason. Branch on this value.'),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human-readable explanation. Display this to people; do not match on it, as the wording may change.',
        ),
      ),
    }),
  ),
  v.description('A reason a merge is not allowed.'),
)

export type MergePreviewReason = v.InferOutput<typeof MergePreviewReasonSchema>

export const MergePreviewBlockedSchema = v.pipe(
  v.partial(
    v.object({
      allowed: v.pipe(v.literal(false), v.description('Always false. The merge is not allowed.')),
      reasons: v.pipe(
        v.array(MergePreviewReasonSchema),
        v.description('One or more reasons the merge is not allowed.'),
      ),
    }),
  ),
  v.description('Returned when the merge is not allowed.'),
)

export type MergePreviewBlocked = v.InferOutput<typeof MergePreviewBlockedSchema>

export const MergePreviewResponseSchema = v.pipe(
  v.union([MergePreviewAllowedSchema, MergePreviewBlockedSchema]),
  v.description(
    'The result of a merge preview. Either the merge is allowed (with a summary of the changes) or it is not (with reasons).',
  ),
)

export type MergePreviewResponse = v.InferOutput<typeof MergePreviewResponseSchema>

export const MergeConversationsRequestSchema = v.pipe(
  v.object({
    merge_into_conversation_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the primary (target) conversation to merge into.'),
      v.metadata({ examples: [456] }),
    ),
  }),
  v.description('Payload to merge a secondary conversation into a primary conversation.'),
)

export type MergeConversationsRequest = v.InferOutput<typeof MergeConversationsRequestSchema>

export const MessageSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type of the message'),
      v.metadata({ examples: ['user_message'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The id representing the message.'),
      v.metadata({ examples: ['1488971108'] }),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time the conversation was created.'),
      v.metadata({ examples: [1667560812] }),
    ),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description('The subject of the message. Only present if message_type: email.'),
        v.metadata({ examples: ['Greetings'] }),
      ),
    ),
    body: v.pipe(
      v.string(),
      v.description('The message body, which may contain HTML.'),
      v.metadata({ examples: ['Hello'] }),
    ),
    message_type: v.pipe(
      v.picklist(['email', 'inapp', 'facebook', 'twitter', 'whatsapp']),
      v.description(
        'The type of message that was sent. Can be email, inapp, facebook, twitter or whatsapp.',
      ),
      v.metadata({ examples: ['inapp'] }),
    ),
    conversation_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The associated conversation_id'),
        v.metadata({ examples: ['64619700005570'] }),
      ),
    ),
    owner: v.optional(
      v.pipe(
        AdminSchema,
        v.description(
          'The admin who sent the message. Only present when the message has an owner.',
        ),
      ),
    ),
    template: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The style of the email, such as `plain` or `personal`. Only present when `message_type` is `email`.',
        ),
        v.metadata({ examples: ['plain'] }),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The external identifier of the message, if one was set when the message was created. Only returned for messages started by a contact.',
        ),
        v.metadata({ examples: ['api:order-1234'] }),
      ),
    ),
    whatsapp_message_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The id WhatsApp gave the message. Only present for `whatsapp` messages that WhatsApp accepted.',
        ),
        v.metadata({ examples: ['wamid.EXAMPLE123'] }),
      ),
    ),
  }),
  v.description(
    'Message are how you reach out to contacts in Intercom. They are created when an admin sends an outbound message to a contact.',
  ),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const WhatsappMessageStatusSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('ID of the conversation'),
        v.metadata({ examples: ['123456789'] }),
      ),
      status: v.pipe(
        v.picklist(['sent', 'delivered', 'read', 'failed']),
        v.description('Current delivery status of the message'),
        v.metadata({ examples: ['delivered'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Event type'),
        v.metadata({ examples: ['broadcast_outbound'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Creation timestamp'),
        v.metadata({ examples: [1734537980] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Last update timestamp'),
        v.metadata({ examples: [1734538000] }),
      ),
      template_name: v.pipe(
        v.string(),
        v.description('Name of the WhatsApp template used'),
        v.metadata({ examples: ['appointment_reminder'] }),
      ),
      message_id: v.pipe(
        v.string(),
        v.description('The WhatsApp message ID'),
        v.metadata({ examples: ['wamid_abc123'] }),
      ),
      error: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              message: v.pipe(v.string(), v.description('Error message')),
              details: v.pipe(v.string(), v.description('Detailed error information')),
            }),
          ),
        ),
        v.description('Error details, present only when status is "failed"'),
      ),
    }),
  ),
  v.description('The delivery status of a specific WhatsApp message.'),
)

export type WhatsappMessageStatus = v.InferOutput<typeof WhatsappMessageStatusSchema>

export const WhatsappMessageStatusListSchema = v.object({
  type: v.literal('list'),
  ruleset_id: v.pipe(v.string(), v.description('The provided ruleset ID')),
  pages: v.object({
    type: v.literal('pages'),
    per_page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of pages')),
    next: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              starting_after: v.pipe(v.string(), v.description('Cursor for the next page')),
            }),
          ),
        ),
        v.description('Information for fetching next page (null if no more pages)'),
      ),
    ),
  }),
  total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of events')),
  events: v.array(
    v.object({
      id: v.pipe(v.string(), v.description('Event ID')),
      conversation_id: v.pipe(v.string(), v.description('ID of the conversation')),
      status: v.pipe(
        v.picklist(['sent', 'delivered', 'read', 'failed']),
        v.description('Current status of the message'),
      ),
      type: v.pipe(v.literal('broadcast_outbound'), v.description('Event type')),
      created_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Creation timestamp')),
      updated_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Last update timestamp')),
      whatsapp_message_id: v.pipe(v.string(), v.description("WhatsApp's message identifier")),
      template_name: v.optional(
        v.pipe(v.string(), v.description('Name of the WhatsApp template used')),
      ),
    }),
  ),
})

export type WhatsappMessageStatusList = v.InferOutput<typeof WhatsappMessageStatusListSchema>

export const NewsfeedAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      newsfeed_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The unique identifier for the newsfeed which is given by Intercom.'),
        v.metadata({ examples: [198313] }),
      ),
      published_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Publish date of the news item on the newsfeed, use this field if you want to set a publish date in the past (e.g. when importing existing news items). On write, this field will be ignored if the news item state is "draft", and a date in the future is rejected with a `400`. Null while the news item isn\'t live.',
        ),
        v.metadata({ examples: [1674917488] }),
      ),
    }),
  ),
  v.description('Assigns a news item to a newsfeed.'),
)

export type NewsfeedAssignment = v.InferOutput<typeof NewsfeedAssignmentSchema>

export const NewsItemSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('news-item'),
        v.description('The type of object.'),
        v.metadata({ examples: ['news-item'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the news item which is given by Intercom.'),
        v.metadata({ examples: ['141'] }),
      ),
      workspace_id: v.pipe(
        v.string(),
        v.description('The id of the workspace which the news item belongs to.'),
        v.metadata({ examples: ['t74hdn32'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the news item.'),
        v.metadata({ examples: ['New feature: News Items'] }),
      ),
      body: v.pipe(
        v.string(),
        v.description('The news item body, which may contain HTML.'),
        v.metadata({
          examples: [
            'We are excited to announce the launch of News Items, a new content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
          ],
        }),
      ),
      sender_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The id of the sender of the news item. Must be a teammate on the workspace.',
        ),
        v.metadata({ examples: [123] }),
      ),
      state: v.pipe(
        v.picklist(['draft', 'live']),
        v.description(
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        ),
        v.metadata({ examples: ['live'] }),
      ),
      newsfeed_assignments: v.pipe(
        v.array(NewsfeedAssignmentSchema),
        v.description('A list of newsfeed_assignments to assign to the specified newsfeed.'),
      ),
      labels: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The label name.'),
            v.metadata({ examples: ['Product Update'] }),
          ),
        ),
        v.description(
          'Label names displayed to users to categorize the news item, sorted with uppercase letters before lowercase.',
        ),
      ),
      cover_image_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'URL of the image used as cover. Must have .jpg or .png extension. Intercom copies the image you send on write, so the URL returned here is a signed Intercom URL that expires; fetch the news item again for a fresh one.',
        ),
        v.metadata({ examples: ['https://example.com/cover.jpg'] }),
      ),
      reactions: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The emoji reaction to the news item.'),
            v.metadata({ examples: ['👍'] }),
          ),
        ),
        v.description(
          'Ordered list of emoji reactions to the news item. When empty, reactions are disabled. An update that leaves out `reactions` also disables them but leaves this list as it was.',
        ),
      ),
      deliver_silently: v.pipe(
        v.boolean(),
        v.description(
          'When set to true, the news item will appear in the messenger newsfeed without showing a notification badge.',
        ),
        v.metadata({ examples: [true] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp for when the news item was created.'),
        v.metadata({ examples: [1610589632] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp for when the news item was last updated.'),
        v.metadata({ examples: [1610589632] }),
      ),
      published_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Timestamp for when the news item last went live. Null if the news item has never been live.',
        ),
        v.metadata({ examples: [1610589632] }),
      ),
    }),
  ),
  v.description(
    'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  ),
)

export type NewsItem = v.InferOutput<typeof NewsItemSchema>

export const NewsItemRequestSchema = v.pipe(
  v.object({
    title: v.pipe(
      v.string(),
      v.description('The title of the news item.'),
      v.metadata({ examples: ['Halloween is here!'] }),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description('The news item body, which may contain HTML.'),
        v.metadata({ examples: ['<p>New costumes in store for this spooky season</p>'] }),
      ),
    ),
    sender_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the sender of the news item. Must be a teammate on the workspace.'),
      v.metadata({ examples: [123] }),
    ),
    state: v.optional(
      v.pipe(
        v.picklist(['draft', 'live']),
        v.description(
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        ),
        v.metadata({ examples: ['live'] }),
      ),
    ),
    deliver_silently: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Label names displayed to users to categorize the news item.'),
        v.metadata({ examples: [['Product', 'Update', 'New']] }),
      ),
    ),
    cover_image_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
        ),
        v.metadata({ examples: ['https://example.com/cover.jpg'] }),
      ),
    ),
    reactions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected. More than five returns a 400, but the news item is still saved as a draft, with no reactions or cover image.',
        ),
        v.metadata({ examples: [['😆', '😅']] }),
      ),
    ),
    newsfeed_assignments: v.optional(
      v.pipe(
        v.array(NewsfeedAssignmentSchema),
        v.description('A list of newsfeed_assignments to assign to the specified newsfeed.'),
      ),
    ),
  }),
  v.description(
    'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  ),
)

export type NewsItemRequest = v.InferOutput<typeof NewsItemRequestSchema>

export const UpdateNewsItemRequestSchema = v.pipe(
  v.object({
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the news item.'),
        v.metadata({ examples: ['Halloween is here!'] }),
      ),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description('The news item body, which may contain HTML.'),
        v.metadata({ examples: ['<p>New costumes in store for this spooky season</p>'] }),
      ),
    ),
    sender_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the sender of the news item. Must be a teammate on the workspace.'),
      v.metadata({ examples: [123] }),
    ),
    state: v.optional(
      v.pipe(
        v.picklist(['draft', 'live']),
        v.description(
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        ),
        v.metadata({ examples: ['live'] }),
      ),
    ),
    deliver_silently: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
        ),
        v.metadata({ examples: [['Product', 'Update', 'New']] }),
      ),
    ),
    cover_image_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
        ),
        v.metadata({ examples: ['https://example.com/cover.jpg'] }),
      ),
    ),
    reactions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
        ),
        v.metadata({ examples: [['😆', '😅']] }),
      ),
    ),
    newsfeed_assignments: v.optional(
      v.pipe(
        v.array(NewsfeedAssignmentSchema),
        v.description(
          'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
        ),
      ),
    ),
  }),
  v.description(
    'The body of a request that updates an existing news item. Leaving `labels` or `newsfeed_assignments` out clears them, and leaving `reactions` out disables reactions; every other optional field keeps its current value when left out.',
  ),
)

export type UpdateNewsItemRequest = v.InferOutput<typeof UpdateNewsItemRequestSchema>

export const NewsfeedSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the newsfeed which is given by Intercom.'),
        v.metadata({ examples: ['12312'] }),
      ),
      type: v.pipe(
        v.literal('newsfeed'),
        v.description('The type of object.'),
        v.metadata({ examples: ['newsfeed'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the newsfeed. This name will never be visible to your users. Returned HTML-escaped, for example `&` as `&amp;`. The News Center newsfeed always returns the name `News center newsfeed`.',
        ),
        v.metadata({ examples: ['My Newsfeed'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp for when the newsfeed was created.'),
        v.metadata({ examples: [1674917488] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp for when the newsfeed was last updated.'),
        v.metadata({ examples: [1674917488] }),
      ),
    }),
  ),
  v.description(
    'A newsfeed is a collection of news items, targeted to a specific audience.\n\nNewsfeeds currently cannot be edited through the API, please refer to [this article](https://www.intercom.com/help/en/articles/6362267-getting-started-with-news) to set up your newsfeeds in Intercom.\n',
  ),
)

export type Newsfeed = v.InferOutput<typeof NewsfeedSchema>

export const NoteSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `note`."),
        v.metadata({ examples: ['note'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the note.'),
        v.metadata({ examples: ['17495962'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the note was created.'),
        v.metadata({ examples: [1674589321] }),
      ),
      contact: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  "String representing the object's type. Always has the value `contact`.",
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the contact.'),
                v.metadata({ examples: ['214656d0c743eafcfde7f248'] }),
              ),
            }),
          ),
        ),
        v.description('Represents the contact that the note was created about.'),
      ),
      company: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  "String representing the object's type. Always has the value `company`.",
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the company.'),
                v.metadata({ examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'] }),
              ),
            }),
          ),
        ),
        v.description('Represents the company that the note was created about.'),
      ),
      author: v.pipe(
        v.nullable(AdminSchema),
        v.description(
          'Represents the Admin that created the note. When the note has no recorded admin, this is `null` on a single note and left out of each note in a list.',
        ),
      ),
      body: v.pipe(
        v.string(),
        v.description('The body text of the note.'),
        v.metadata({ examples: ['<p>Text for the note.</p>'] }),
      ),
    }),
  ),
  v.description(
    'Notes allow you to annotate and comment on your contacts and companies. A note is attached to either a contact or a company, never both.',
  ),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const NoteListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `list`."),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(v.array(NoteSchema), v.description('An array of notes.')),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of notes.'),
        v.metadata({ examples: [1] }),
      ),
      pages: PagesLinkSchema,
    }),
  ),
  v.description(
    'A paginated list of notes associated with a contact or a company. On the last page, `pages.next` is `null`. These lists never send `pages.prev`.',
  ),
)

export type NoteList = v.InferOutput<typeof NoteListSchema>

export const OpenConversationRequestSchema = v.pipe(
  v.object({
    message_type: v.pipe(v.literal('open'), v.metadata({ examples: ['open'] })),
    admin_id: v.pipe(
      v.string(),
      v.description('The id of the admin who is performing the action.'),
      v.metadata({ examples: ['5017690'] }),
    ),
    assignee_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `id` of the `admin` or `team` to assign the conversation to when it is opened. Set `0` to unassign it, which clears both the teammate and the team assignee.',
        ),
        v.metadata({ examples: ['4324241'] }),
      ),
    ),
    skip_notifications: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Option to disable notifications when opening a conversation. Available from API version 2.15.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('Payload of the request to open a conversation'),
)

export type OpenConversationRequest = v.InferOutput<typeof OpenConversationRequestSchema>

export const PaginatedResponseSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of object'),
        v.metadata({ examples: ['list'] }),
      ),
      pages: PagesLinkSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of objects.'),
        v.metadata({ examples: [1] }),
      ),
      data: v.pipe(
        v.array(v.union([NewsItemSchema, NewsfeedSchema])),
        v.description('An array of Objects'),
      ),
    }),
  ),
  v.description('Paginated Response'),
)

export type PaginatedResponse = v.InferOutput<typeof PaginatedResponseSchema>

export const PhoneSwitchSchema = v.pipe(
  v.nullable(
    v.object({
      type: v.pipe(
        v.optional(v.literal('phone_call_redirect'), 'phone_call_redirect'),
        v.description(''),
        v.metadata({ examples: ['phone_call_redirect'] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Messenger link for the phone call redirect, which is also the link sent by SMS to the phone number.',
          ),
          v.metadata({
            examples: ['http://via.intercom.io/msgr/1add3dd1-a75e-4a96-96fd-984d16aba059'],
          }),
        ),
      ),
    }),
  ),
  v.description('Phone Switch Response'),
)

export type PhoneSwitch = v.InferOutput<typeof PhoneSwitchSchema>

export const RegisterFinVoiceCallRequestSchema = v.pipe(
  v.nullable(
    v.object({
      phone_number: v.pipe(
        v.string(),
        v.description('Phone number in E.164 format for the call'),
        v.metadata({ examples: ['+1234567890'] }),
      ),
      call_id: v.pipe(
        v.string(),
        v.description('External call identifier from the call provider'),
        v.metadata({ examples: ['call-123-abc'] }),
      ),
      source: v.optional(
        v.pipe(
          v.picklist(['five9', 'zoom_phone', 'nice_cxone', 'dialpad', 'generic', 'aws_connect']),
          v.description(
            'Source of the call. Can be "five9", "zoom_phone", "nice_cxone", "dialpad", "generic", or "aws_connect". Defaults to "aws_connect", and any other value is treated as "aws_connect".',
          ),
          v.metadata({ examples: ['aws_connect'] }),
        ),
      ),
      vendor_internal_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(191))),
          v.description(
            "Optional vendor-supplied identifier for linking the Fin Voice session to records in the vendor's own systems. Stored as-is and returned on every lookup. Cannot exceed 191 characters.",
          ),
          v.metadata({ examples: ['vendor-internal-abc-123'] }),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.union([
            v.nullable(v.object({})),
            v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
          ]),
          v.description(
            'Customer-defined data about the call, as an object or a string. Stored as sent and returned unchanged in the register and collect responses.',
          ),
          v.metadata({ examples: [{ key: 'value' }] }),
        ),
      ),
    }),
  ),
  v.description('Register a Fin Voice call with Intercom'),
)

export type RegisterFinVoiceCallRequest = v.InferOutput<typeof RegisterFinVoiceCallRequestSchema>

export const RedactConversationRequestSchema = v.union([
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('conversation_part'),
        v.description('The type of resource being redacted.'),
        v.metadata({ examples: ['conversation_part'] }),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.description('The id of the conversation.'),
        v.metadata({ examples: ['19894788788'] }),
      ),
      conversation_part_id: v.pipe(
        v.string(),
        v.description('The id of the conversation_part.'),
        v.metadata({ examples: ['19381789428'] }),
      ),
    }),
    v.description('Payload of the request to redact a conversation part'),
  ),
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('source'),
        v.description('The type of resource being redacted.'),
        v.metadata({ examples: ['source'] }),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.description('The id of the conversation.'),
        v.metadata({ examples: ['19894788788'] }),
      ),
      source_id: v.pipe(
        v.string(),
        v.description('The id of the source.'),
        v.metadata({ examples: ['19894781231'] }),
      ),
    }),
    v.description('Payload of the request to redact a conversation source'),
  ),
])

export type RedactConversationRequest = v.InferOutput<typeof RedactConversationRequestSchema>

export const ReplyConversationRequestSchema = v.union([
  ContactReplyConversationRequestSchema,
  AdminReplyConversationRequestSchema,
  BotReplyConversationRequestSchema,
])

export type ReplyConversationRequest = v.InferOutput<typeof ReplyConversationRequestSchema>

export const SearchRequestSchema = v.pipe(
  v.object({
    query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: v.optional(StartingAfterPagingSchema),
    sort: v.optional(
      v.pipe(
        v.object({
          field: v.pipe(
            v.string(),
            v.description(
              "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
            ),
            v.metadata({ examples: ['updated_at'] }),
          ),
          order: v.pipe(
            v.optional(v.picklist(['ascending', 'descending']), 'descending'),
            v.description('The sort order.'),
            v.metadata({ examples: ['descending'] }),
          ),
        }),
        v.description("How to sort the results. Without it, the endpoint's default order is used."),
      ),
    ),
  }),
  v.description('Search using Intercoms Search APIs.'),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const CompanySearchRequestSchema = v.pipe(
  v.object({
    query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: v.optional(StartingAfterPagingSchema),
    sort: v.optional(
      v.pipe(
        v.object({
          field: v.optional(
            v.pipe(
              v.string(),
              v.description('The field to sort the results on.'),
              v.metadata({ examples: ['created_at'] }),
            ),
          ),
          order: v.pipe(
            v.optional(v.picklist(['ascending', 'descending']), 'descending'),
            v.description(
              'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
            ),
            v.metadata({ examples: ['descending'] }),
          ),
        }),
        v.description('An optional object to sort the results by.'),
      ),
    ),
  }),
  v.description("Search for companies using Intercom's Search API."),
)

export type CompanySearchRequest = v.InferOutput<typeof CompanySearchRequestSchema>

export const SegmentListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('segment.list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['segment.list'] }),
      ),
      segments: v.pipe(v.array(SegmentSchema), v.description('A list of Segment objects')),
    }),
  ),
  v.description('This will return a list of Segment Objects. The list is not paginated.'),
)

export type SegmentList = v.InferOutput<typeof SegmentListSchema>

export const SnoozeConversationRequestSchema = v.pipe(
  v.object({
    message_type: v.pipe(v.literal('snoozed'), v.metadata({ examples: ['snoozed'] })),
    admin_id: v.pipe(
      v.string(),
      v.description('The id of the admin who is performing the action.'),
      v.metadata({ examples: ['5017691'] }),
    ),
    snoozed_until: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time you want the conversation to reopen.'),
      v.metadata({ examples: [1673609604] }),
    ),
  }),
  v.description('Payload of the request to snooze a conversation'),
)

export type SnoozeConversationRequest = v.InferOutput<typeof SnoozeConversationRequestSchema>

export const TranslationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The localised name of the subscription type.'),
        v.metadata({ examples: ['Announcements'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The localised description of the subscription type.'),
        v.metadata({ examples: ['Offers, product and feature announcements'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The two character identifier for the language of the translation object.'),
        v.metadata({ examples: ['en'] }),
      ),
    }),
  ),
  v.description('A translation object contains the localised details of a subscription type.'),
)

export type Translation = v.InferOutput<typeof TranslationSchema>

export const SubscriptionTypeSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of the object - subscription'),
        v.metadata({ examples: ['subscription'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier representing the subscription type.'),
        v.metadata({ examples: ['123456'] }),
      ),
      state: v.pipe(
        v.picklist(['live', 'draft', 'archived']),
        v.description('The state of the subscription type.'),
        v.metadata({ examples: ['live'] }),
      ),
      default_translation: TranslationSchema,
      translations: v.pipe(
        v.array(TranslationSchema),
        v.description(
          'An array of translations objects with the localised version of the subscription type in each available locale within your translation settings.',
        ),
      ),
      consent_type: v.pipe(
        v.picklist(['opt_out', 'opt_in']),
        v.description('Describes the type of consent.'),
        v.metadata({ examples: ['opt_in'] }),
      ),
      content_types: v.pipe(
        v.array(v.pipe(v.picklist(['email', 'sms_message']), v.metadata({ examples: ['email'] }))),
        v.description(
          'The message types that this subscription supports - can contain `email` or `sms_message`.',
        ),
      ),
    }),
  ),
  v.description(
    "A subscription type lets customers easily opt out of non-essential communications without missing what's important to them.",
  ),
)

export type SubscriptionType = v.InferOutput<typeof SubscriptionTypeSchema>

export const SubscriptionTypeListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(SubscriptionTypeSchema),
        v.description('A list of subscription type objects associated with the workspace .'),
      ),
    }),
  ),
  v.description('A list of subscription type objects.'),
)

export type SubscriptionTypeList = v.InferOutput<typeof SubscriptionTypeListSchema>

export const TagCreateResponseSchema = v.pipe(
  v.intersect([
    TagBasicSchema,
    v.partial(
      v.object({
        users: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The Intercom ID of the user.'),
                    v.metadata({ examples: ['6329e838deab40166d1a53f7'] }),
                  ),
                  tagged: v.pipe(
                    v.boolean(),
                    v.description('Whether the user was tagged (true) or untagged (false).'),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
            ),
          ),
          v.description('The users that were tagged or untagged.'),
          v.metadata({ examples: [[]] }),
        ),
        companies: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The Intercom ID of the company.'),
                    v.metadata({ examples: ['6329e838deab40166d1a5400'] }),
                  ),
                  tagged: v.pipe(
                    v.boolean(),
                    v.description('Whether the company was tagged (true) or untagged (false).'),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
            ),
          ),
          v.description('The companies that were tagged or untagged.'),
          v.metadata({ examples: [[]] }),
        ),
      }),
    ),
  ]),
  v.description(
    'The response for creating or updating a tag, including the entities that were tagged or untagged.',
  ),
)

export type TagCreateResponse = v.InferOutput<typeof TagCreateResponseSchema>

export const TagCompanyRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(191)),
      v.description(
        'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
      ),
      v.metadata({ examples: ['Independent'] }),
    ),
    companies: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The Intercom defined id representing the company.'),
              v.metadata({ examples: ['531ee472cce572a6ec000006'] }),
            ),
            company_id: v.pipe(
              v.string(),
              v.description('The company id you have defined for the company.'),
              v.metadata({ examples: ['6'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
              ),
              v.metadata({ examples: ['Intercom'] }),
            ),
          }),
        ),
      ),
      v.description(
        'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
      ),
    ),
  }),
  v.description('You can tag a single company or a list of companies.'),
)

export type TagCompanyRequest = v.InferOutput<typeof TagCompanyRequestSchema>

export const TagListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(TagSchema),
        v.description('A list of tags objects associated with the workspace .'),
      ),
    }),
  ),
  v.description('A list of tags objects in the workspace.'),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagMultipleUsersRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(191)),
      v.description(
        'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
      ),
      v.metadata({ examples: ['Independent'] }),
    ),
    users: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The Intercom defined id representing the user.'),
              v.metadata({ examples: ['5f7f0d217289f8d2f4262080'] }),
            ),
            user_id: v.pipe(
              v.string(),
              v.description(
                'The user id you have defined for the user, used to look it up when `id` is not given.',
              ),
              v.metadata({ examples: ['25'] }),
            ),
            email: v.pipe(
              v.string(),
              v.description(
                'The email address of the user, used to look it up when neither `id` nor `user_id` is given.',
              ),
              v.metadata({ examples: ['jane@example.com'] }),
            ),
            untag: v.pipe(
              v.boolean(),
              v.description('Set to true to remove the tag from this user instead of applying it.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
      ),
      v.description(
        'The id, user_id or email of the user can be passed as input parameters. Users that cannot be found are skipped.',
      ),
    ),
  }),
  v.description('You can tag or untag a list of users.'),
)

export type TagMultipleUsersRequest = v.InferOutput<typeof TagMultipleUsersRequestSchema>

export const TeamSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Value is always "team"'),
        v.metadata({ examples: ['team'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the team'),
        v.metadata({ examples: ['814865'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the team'),
        v.metadata({ examples: ['Example Team'] }),
      ),
      admin_ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('The list of admin IDs that are a part of the team.'),
        v.metadata({ examples: [[493881]] }),
      ),
      admin_priority_level: AdminPriorityLevelSchema,
      assignment_limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The assignment limit for the team. This field is only present when the team's distribution type is load balanced.",
        ),
        v.metadata({ examples: [10] }),
      ),
      distribution_method: v.pipe(
        v.nullable(v.string()),
        v.description('Describes how assignments are distributed among the team members'),
        v.metadata({ examples: ['round_robin'] }),
      ),
    }),
  ),
  v.description('Teams are groups of admins in Intercom.'),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('team.list'),
        v.description('The type of the object'),
        v.metadata({ examples: ['team.list'] }),
      ),
      teams: v.pipe(v.array(TeamSchema), v.description('A list of team objects')),
    }),
  ),
  v.description('This will return a list of team objects for the App.'),
)

export type TeamList = v.InferOutput<typeof TeamListSchema>

export const TicketCustomAttributesSchema = v.pipe(
  v.record(
    v.string(),
    v.union([
      v.nullable(v.string()),
      v.number(),
      v.boolean(),
      v.array(FileAttributeSchema),
      FileAttributeSchema,
    ]),
  ),
  v.description(
    'An object containing the different attributes associated to the ticket as key-value pairs. For the default title and description attributes, the keys are `_default_title_` and `_default_description_`.',
  ),
  v.metadata({
    examples: [
      { _default_title_: 'Found a bug', _default_description_: "The button's not working" },
    ],
  }),
)

export type TicketCustomAttributes = v.InferOutput<typeof TicketCustomAttributesSchema>

export const TicketStateSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            "String representing the object's type. Always has the value `ticket_state`.",
          ),
          v.metadata({ examples: ['ticket_state'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The id of the ticket state'),
          v.metadata({ examples: ['12'] }),
        ),
        category: v.pipe(
          v.picklist(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']),
          v.description('The category of the ticket state'),
          v.metadata({ examples: ['in_progress'] }),
        ),
        internal_label: v.pipe(
          v.string(),
          v.description(
            'The state the ticket is currently in, in a human readable form - visible in Intercom',
          ),
          v.metadata({ examples: ['With Dev Team'] }),
        ),
        external_label: v.pipe(
          v.string(),
          v.description(
            'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
          ),
          v.metadata({ examples: ['In Progress'] }),
        ),
      }),
    ),
  ),
  v.description('A ticket state, used to define the state of a ticket.'),
)

export type TicketState = v.InferOutput<typeof TicketStateSchema>

export const TicketTypeAttributeSchema = v.pipe(
  v.nullable(
    v.object({
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "String representing the object's type. Always has the value `ticket_type_attribute`.",
          ),
          v.metadata({ examples: ['ticket_type_attribute'] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The id representing the ticket type attribute.'),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      workspace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the workspace that the ticket type attribute belongs to.'),
          v.metadata({ examples: ['ecahpwf5'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the ticket type attribute'),
          v.metadata({ examples: ['Title'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the ticket type attribute'),
          v.metadata({ examples: ['Bug title.'] }),
        ),
      ),
      data_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The type of the data attribute (allowed values: "string list integer decimal boolean datetime files")',
          ),
          v.metadata({ examples: ['string'] }),
        ),
      ),
      input_options: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            "Input options for the attribute. For a string attribute this holds `multiline` when it was set; for a list attribute it holds the list's options. When the attribute has no input options, this is `null`, or left out of the create and update ticket type attribute responses.",
          ),
          v.metadata({ examples: [{ multiline: true }] }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The order of the attribute against other attributes'),
          v.metadata({ examples: [1] }),
        ),
      ),
      required_to_create: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the attribute is required or not for teammates.'),
        v.metadata({ examples: [false] }),
      ),
      required_to_create_for_contacts: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the attribute is required or not for contacts.'),
        v.metadata({ examples: [false] }),
      ),
      visible_on_create: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether the attribute is visible or not to teammates.'),
        v.metadata({ examples: [false] }),
      ),
      visible_to_contacts: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether the attribute is visible or not to contacts.'),
        v.metadata({ examples: [false] }),
      ),
      default: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the attribute is built in or not.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      ticket_type_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the ticket type that the attribute belongs to.'),
          v.metadata({ examples: [42] }),
        ),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the ticket type attribute is archived or not.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The date and time the ticket type attribute was created.'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The date and time the ticket type attribute was last updated.'),
        ),
      ),
    }),
  ),
  v.description(
    'Ticket type attribute, used to define each data field to be captured in a ticket.',
  ),
)

export type TicketTypeAttribute = v.InferOutput<typeof TicketTypeAttributeSchema>

export const TicketTypeAttributeListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `list`."),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(TicketTypeAttributeSchema),
        v.description('A list of ticket type attributes associated with a given ticket type.'),
      ),
    }),
  ),
  v.description('A list of attributes associated with a given ticket type.'),
)

export type TicketTypeAttributeList = v.InferOutput<typeof TicketTypeAttributeListSchema>

export const TicketTypeSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            "String representing the object's type. Always has the value `ticket_type`.",
          ),
          v.metadata({ examples: ['ticket_type'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The id representing the ticket type.'),
          v.metadata({ examples: ['1295'] }),
        ),
        category: v.pipe(
          v.picklist(['Customer', 'Back-office', 'Tracker']),
          v.description('Category of the Ticket Type.'),
          v.metadata({ examples: ['Customer'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the ticket type'),
          v.metadata({ examples: ['Bug'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the ticket type'),
          v.metadata({ examples: ['A bug that has been reported.'] }),
        ),
        icon: v.pipe(
          v.string(),
          v.description('The icon of the ticket type'),
          v.metadata({ examples: ['🐞'] }),
        ),
        workspace_id: v.pipe(
          v.string(),
          v.description('The id of the workspace that the ticket type belongs to.'),
          v.metadata({ examples: ['ecahpwf5'] }),
        ),
        ticket_type_attributes: TicketTypeAttributeListSchema,
        ticket_states: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  "String representing the object's type. Always has the value `list`.",
                ),
                v.metadata({ examples: ['list'] }),
              ),
              data: v.pipe(
                v.array(TicketStateSchema),
                v.description('A list of ticket states associated with a given ticket type.'),
              ),
            }),
          ),
          v.description('A list of ticket states associated with a given ticket type.'),
        ),
        archived: v.pipe(
          v.boolean(),
          v.description('Whether the ticket type is archived or not.'),
          v.metadata({ examples: [false] }),
        ),
        is_internal: v.pipe(
          v.boolean(),
          v.description(
            '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
          ),
          v.metadata({ examples: [false] }),
        ),
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The date and time the ticket type was created.'),
        ),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The date and time the ticket type was last updated.'),
        ),
      }),
    ),
  ),
  v.description('A ticket type, used to define the data fields to be captured in a ticket.'),
)

export type TicketType = v.InferOutput<typeof TicketTypeSchema>

export const TicketContactsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('contact.list'),
        v.description('always contact.list'),
        v.metadata({ examples: ['contact.list'] }),
      ),
      contacts: v.pipe(
        v.array(ContactReferenceSchema),
        v.description('The list of contacts affected by this ticket.'),
      ),
    }),
  ),
  v.description('The list of contacts affected by a ticket.'),
)

export type TicketContacts = v.InferOutput<typeof TicketContactsSchema>

export const TicketPartAuthorSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['admin', 'bot', 'team', 'user']),
        v.description('The type of the author'),
        v.metadata({ examples: ['admin'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the author'),
        v.metadata({ examples: ['274'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the author'),
        v.metadata({ examples: ['Operator'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email of the author'),
        v.metadata({ examples: ['operator+abcd1234@intercom.io'] }),
      ),
    }),
  ),
  v.description('The author that wrote or triggered the part. Can be a bot, admin, team or user.'),
)

export type TicketPartAuthor = v.InferOutput<typeof TicketPartAuthorSchema>

export const TicketPartSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Always ticket_part'),
        v.metadata({ examples: ['ticket_part'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id representing the ticket part.'),
        v.metadata({ examples: ['3'] }),
      ),
      part_type: v.pipe(
        v.string(),
        v.description('The type of ticket part.'),
        v.metadata({ examples: ['comment'] }),
      ),
      body: v.pipe(
        v.nullable(v.string()),
        v.description('The message body, which may contain HTML.'),
        v.metadata({ examples: ['<p>Okay!</p>'] }),
      ),
      previous_ticket_state: v.pipe(
        v.picklist(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']),
        v.description('The previous state of the ticket.'),
        v.metadata({ examples: ['submitted'] }),
      ),
      ticket_state: v.pipe(
        v.picklist(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']),
        v.description('The state of the ticket.'),
        v.metadata({ examples: ['submitted'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the ticket part was created.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The last time the ticket part was updated.'),
        v.metadata({ examples: [1663597260] }),
      ),
      assigned_to: v.pipe(
        v.nullable(ReferenceSchema),
        v.description(
          'The assignee this ticket_part assigned the ticket to, as a reference whose `type` is `admin`, `team` or `bot`. When the part unassigned the ticket, `type` is `nobody_admin` and `id` is `null`. Null when the part did not change the assignment, or when the assignee has since been deleted.',
        ),
      ),
      admin_assignee_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The id of the teammate that this ticket_part assigned the ticket to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
        ),
        v.metadata({ examples: [991268013] }),
      ),
      team_assignee_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The id of the team that this ticket_part assigned the ticket to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
        ),
        v.metadata({ examples: [5017691] }),
      ),
      author: TicketPartAuthorSchema,
      attachments: v.pipe(
        v.array(PartAttachmentSchema),
        v.description('A list of attachments for the part.'),
      ),
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description('The external id of the ticket part'),
        v.metadata({ examples: ['abcd1234'] }),
      ),
      redacted: v.pipe(
        v.boolean(),
        v.description('Whether or not the ticket part has been redacted.'),
        v.metadata({ examples: [false] }),
      ),
      app_package_code: v.pipe(
        v.string(),
        v.description(
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
        ),
        v.metadata({ examples: ['text-integration'] }),
      ),
      translations: v.pipe(
        v.nullable(
          v.pipe(
            v.partial(
              v.looseObject({
                original: v.pipe(
                  v.string(),
                  v.description(
                    'The locale code identifying the language the reply was originally written in.',
                  ),
                  v.metadata({ examples: ['en'] }),
                ),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['original'].includes(key) || v.safeParse(v.string(), value).success,
              ),
            ),
          ),
        ),
        v.description(
          'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
        ),
        v.metadata({ examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }] }),
      ),
      updated_attribute_data: v.pipe(
        v.nullable(
          v.object({
            attribute: v.pipe(
              v.object({
                type: v.pipe(
                  v.literal('attribute'),
                  v.description("The type of the object. Always 'attribute'."),
                  v.metadata({ examples: ['attribute'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The unique identifier of the attribute.'),
                  v.metadata({ examples: ['7'] }),
                ),
                label: v.pipe(
                  v.string(),
                  v.description('The human-readable name of the attribute.'),
                  v.metadata({ examples: ['Progress'] }),
                ),
              }),
              v.description('Information about the attribute that was updated.'),
            ),
            value: v.pipe(
              v.object({
                type: v.pipe(
                  v.literal('value'),
                  v.description("The type of the object. Always 'value'."),
                  v.metadata({ examples: ['value'] }),
                ),
                id: v.union([
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The value for text/number/decimal/boolean/date attributes, or the ID of the list option for list attributes.',
                    ),
                    v.metadata({ examples: ['Fast'] }),
                  ),
                  v.pipe(
                    v.array(v.pipe(v.number(), v.integer())),
                    v.description('Array of file IDs for file attributes.'),
                    v.metadata({ examples: [[2]] }),
                  ),
                ]),
                label: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'The display value for text/number/decimal/boolean/date/list attributes.',
                    ),
                    v.metadata({ examples: ['Fast'] }),
                  ),
                  v.pipe(
                    v.array(v.string()),
                    v.description('Array of file names for file attributes.'),
                    v.metadata({ examples: [['photo.png']] }),
                  ),
                ]),
              }),
              v.description('The new value of the attribute.'),
            ),
          }),
        ),
        v.description(
          'The updated attribute data of the ticket part. Only present for attribute update parts.',
        ),
      ),
    }),
  ),
  v.description('A Ticket Part represents a message in the ticket.'),
)

export type TicketPart = v.InferOutput<typeof TicketPartSchema>

export const TicketPartsSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('ticket_part.list'),
        v.description(''),
        v.metadata({ examples: ['ticket_part.list'] }),
      ),
      ticket_parts: v.pipe(
        v.array(TicketPartSchema),
        v.description(
          'A list of Ticket Part objects for each ticket. There is a limit of 500 parts.',
        ),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(''),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.description(
    'A list of Ticket Part objects for each note and event in the ticket. There is a limit of 500 parts.',
  ),
)

export type TicketParts = v.InferOutput<typeof TicketPartsSchema>

export const TicketSchema = v.pipe(
  v.nullable(
    v.object({
      type: v.pipe(
        v.optional(v.literal('ticket'), 'ticket'),
        v.description('Always ticket'),
        v.metadata({ examples: ['ticket'] }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier for the ticket which is given by Intercom.'),
          v.metadata({ examples: ['1295'] }),
        ),
      ),
      ticket_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the Ticket used in the Intercom Inbox and Messenger. Do not use ticket_id for API queries.',
          ),
          v.metadata({ examples: ['1390'] }),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.picklist(['Customer', 'Back-office', 'Tracker']),
          v.description('Category of the Ticket.'),
          v.metadata({ examples: ['Customer'] }),
        ),
      ),
      channel: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The channel the ticket was created through. Defaults to messenger when no channel is specified at creation.',
          ),
          v.metadata({ examples: ['messenger'] }),
        ),
      ),
      ticket_attributes: v.optional(TicketCustomAttributesSchema),
      ticket_state: v.optional(TicketStateSchema),
      ticket_type: v.optional(TicketTypeSchema),
      contacts: v.optional(TicketContactsSchema),
      admin_assignee_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The id representing the admin assigned to the ticket. If it's not assigned to an admin it will return 0.",
          ),
          v.metadata({ examples: [1295] }),
        ),
      ),
      team_assignee_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The id representing the team assigned to the ticket. If it's not assigned to a team it will return 0.",
          ),
          v.metadata({ examples: [1295] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the ticket was created as a UTC Unix timestamp.'),
          v.metadata({ examples: [1663597223] }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The last time the ticket was updated as a UTC Unix timestamp.'),
          v.metadata({ examples: [1663597260] }),
        ),
      ),
      open: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not the ticket is open. If false, the ticket is closed.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      snoozed_until: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The time the ticket will be snoozed until as a UTC Unix timestamp. If null, the ticket is not currently snoozed.',
          ),
          v.metadata({ examples: [1663597260] }),
        ),
      ),
      linked_objects: v.optional(LinkedObjectListSchema),
      ticket_parts: v.optional(TicketPartsSchema),
      is_shared: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not the ticket is shared with the customer.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      company_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the company the ticket is associated with. Omitted when the ticket has no company.',
          ),
          v.metadata({ examples: ['531ee472cce572a6ec000006'] }),
        ),
      ),
      previous_ticket_state_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the previous ticket state from the most recent state change. Returns null if no state change history exists. Useful for tracking state transitions for reporting and compliance.',
          ),
          v.metadata({ examples: ['7493'] }),
        ),
      ),
    }),
  ),
  v.description('Tickets are how you track requests from your users.'),
)

export type Ticket = v.InferOutput<typeof TicketSchema>

export const TicketDeletedSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the ticket.'),
        v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
      ),
      object: v.pipe(
        v.literal('ticket'),
        v.description('always ticket'),
        v.metadata({ examples: ['ticket'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Whether the ticket is deleted or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('deleted ticket object'),
)

export type TicketDeleted = v.InferOutput<typeof TicketDeletedSchema>

export const TicketListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('ticket.list'),
        v.description('Always ticket.list'),
        v.metadata({ examples: ['ticket.list'] }),
      ),
      tickets: v.pipe(v.array(TicketSchema), v.description('The list of ticket objects')),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A count of the total number of objects.'),
        v.metadata({ examples: [12345] }),
      ),
      pages: CursorPagesSchema,
    }),
  ),
  v.description('Tickets are how you track requests from your users.'),
)

export type TicketList = v.InferOutput<typeof TicketListSchema>

export const TicketReplySchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('ticket_part'),
        v.description('Always ticket_part'),
        v.metadata({ examples: ['ticket_part'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id representing the part.'),
        v.metadata({ examples: ['3'] }),
      ),
      part_type: v.pipe(
        v.picklist(['note', 'comment', 'quick_reply']),
        v.description('Type of the part'),
        v.metadata({ examples: ['note'] }),
      ),
      body: v.pipe(
        v.nullable(v.string()),
        v.description('The message body, which may contain HTML.'),
        v.metadata({ examples: ['<p>Okay!</p>'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time the note was created.'),
        v.metadata({ examples: [1663597223] }),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The last time the note was updated.'),
        v.metadata({ examples: [1663597260] }),
      ),
      author: TicketPartAuthorSchema,
      attachments: v.pipe(
        v.array(PartAttachmentSchema),
        v.description('A list of attachments for the part.'),
      ),
      redacted: v.pipe(
        v.boolean(),
        v.description('Whether or not the ticket part has been redacted.'),
        v.metadata({ examples: [false] }),
      ),
      app_package_code: v.pipe(
        v.string(),
        v.description(
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
        ),
        v.metadata({ examples: ['text-integration'] }),
      ),
      translations: v.pipe(
        v.nullable(
          v.pipe(
            v.partial(
              v.looseObject({
                original: v.pipe(
                  v.string(),
                  v.description(
                    'The locale code identifying the language the reply was originally written in.',
                  ),
                  v.metadata({ examples: ['en'] }),
                ),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['original'].includes(key) || v.safeParse(v.string(), value).success,
              ),
            ),
          ),
        ),
        v.description(
          'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
        ),
        v.metadata({ examples: [{ original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' }] }),
      ),
    }),
  ),
  v.description('A Ticket Part representing a note, comment, or quick_reply on a ticket'),
)

export type TicketReply = v.InferOutput<typeof TicketReplySchema>

export const TicketStateDetailedSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            "String representing the object's type. Always has the value `ticket_state`.",
          ),
          v.metadata({ examples: ['ticket_state'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The id of the ticket state'),
          v.metadata({ examples: ['12'] }),
        ),
        category: v.pipe(
          v.picklist(['submitted', 'in_progress', 'waiting_on_customer', 'resolved']),
          v.description('The category of the ticket state'),
          v.metadata({ examples: ['in_progress'] }),
        ),
        internal_label: v.pipe(
          v.string(),
          v.description(
            'The state the ticket is currently in, in a human readable form - visible in Intercom',
          ),
          v.metadata({ examples: ['With Dev Team'] }),
        ),
        external_label: v.pipe(
          v.string(),
          v.description(
            'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
          ),
          v.metadata({ examples: ['In Progress'] }),
        ),
        archived: v.pipe(
          v.boolean(),
          v.description('Whether the ticket state is archived'),
          v.metadata({ examples: [false] }),
        ),
        ticket_types: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description(
                  "String representing the object's type. Always has the value `list`.",
                ),
                v.metadata({ examples: ['list'] }),
              ),
              data: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.string(),
                        v.description(
                          "String representing the object's type. Always has the value `ticket_type`.",
                        ),
                        v.metadata({ examples: ['ticket_type'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The id representing the ticket type.'),
                        v.metadata({ examples: ['1295'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The name of the ticket type'),
                        v.metadata({ examples: ['Bug'] }),
                      ),
                      description: v.pipe(
                        v.string(),
                        v.description('The description of the ticket type'),
                        v.metadata({ examples: ['A bug that has been reported.'] }),
                      ),
                      icon: v.pipe(
                        v.string(),
                        v.description('The icon of the ticket type'),
                        v.metadata({ examples: ['🐞'] }),
                      ),
                      archived: v.pipe(
                        v.boolean(),
                        v.description('Whether the ticket type is archived or not.'),
                        v.metadata({ examples: [false] }),
                      ),
                      is_internal: v.pipe(
                        v.boolean(),
                        v.description(
                          '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                      category: v.pipe(
                        v.picklist(['Customer', 'Back-office', 'Tracker']),
                        v.description('Category of the Ticket Type.'),
                        v.metadata({ examples: ['Customer'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  "A summary of each ticket type that uses this ticket state. It doesn't include the ticket type's attributes or ticket states; retrieve the ticket type for those.",
                ),
              ),
            }),
          ),
          v.description('A list of the ticket types that use this ticket state.'),
        ),
      }),
    ),
  ),
  v.description('A ticket state, used to define the state of a ticket.'),
)

export type TicketStateDetailed = v.InferOutput<typeof TicketStateDetailedSchema>

export const TicketStateListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `list`."),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(TicketStateDetailedSchema),
        v.description('A list of ticket states associated with a given ticket type.'),
      ),
    }),
  ),
  v.description('A list of ticket states associated with a given ticket type.'),
)

export type TicketStateList = v.InferOutput<typeof TicketStateListSchema>

export const TicketTypeListSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description("String representing the object's type. Always has the value `list`."),
        v.metadata({ examples: ['list'] }),
      ),
      data: v.pipe(
        v.array(TicketTypeSchema),
        v.description('A list of ticket_types associated with a given workspace.'),
      ),
    }),
  ),
  v.description('A list of ticket types associated with a given workspace.'),
)

export type TicketTypeList = v.InferOutput<typeof TicketTypeListSchema>

export const UntagCompanyRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(191)),
      v.description(
        'The name of the tag which will be untagged from the company. Names can be at most 191 characters long.',
      ),
      v.metadata({ examples: ['Independent'] }),
    ),
    companies: v.pipe(
      v.array(
        v.object({
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('The Intercom defined id representing the company.'),
              v.metadata({ examples: ['531ee472cce572a6ec000006'] }),
            ),
          ),
          company_id: v.optional(
            v.pipe(
              v.string(),
              v.description('The company id you have defined for the company.'),
              v.metadata({ examples: ['6'] }),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
              ),
              v.metadata({ examples: ['Intercom'] }),
            ),
          ),
          untag: v.pipe(
            v.boolean(),
            v.description('Always set to true'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description(
        'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
      ),
    ),
  }),
  v.description('You can tag a single company or a list of companies.'),
)

export type UntagCompanyRequest = v.InferOutput<typeof UntagCompanyRequestSchema>

export const UpdateAudienceRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the audience.'),
        v.metadata({ examples: ['Enterprise Accounts'] }),
      ),
      predicates: v.pipe(
        v.array(PredicateSchema),
        v.description('The predicates that define which contacts belong to the audience.'),
        v.metadata({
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
      role_predicates: v.pipe(
        v.array(PredicateSchema),
        v.description(
          'Role-based predicates that further filter audience membership by contact role.',
        ),
        v.metadata({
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
    }),
  ),
  v.description(
    'The request payload for updating an audience. All fields are optional — only provided fields will be updated.',
  ),
)

export type UpdateAudienceRequest = v.InferOutput<typeof UpdateAudienceRequestSchema>

export const PublishArticleDraftRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        locales: v.pipe(
          v.array(v.string()),
          v.description(
            'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
          ),
          v.metadata({ examples: [['en', 'fr']] }),
        ),
        author_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
          ),
          v.metadata({ examples: [1295] }),
        ),
      }),
    ),
  ),
  v.description(
    "Optional body for publishing a staged article draft. On a single-language\nworkspace the body can be omitted. On a multilingual workspace, `locales`\nis required and lists which locales' drafts to publish.\n",
  ),
)

export type PublishArticleDraftRequest = v.InferOutput<typeof PublishArticleDraftRequestSchema>

export const UpdateArticleRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description(
            "The title of the article. For multilingual articles, this will be the title of the default language's content.",
          ),
          v.metadata({ examples: ['Thanks for everything'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
          ),
          v.metadata({ examples: ['Description of the Article'] }),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
          ),
          v.metadata({ examples: ['<p>This is the body in html</p>'] }),
        ),
        body_markdown: v.pipe(
          v.string(),
          v.description(
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
          ),
          v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
        ),
        author_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
          ),
          v.metadata({ examples: [1295] }),
        ),
        state: v.pipe(
          v.picklist(['published', 'draft']),
          v.description(
            "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
          ),
          v.metadata({ examples: ['draft'] }),
        ),
        parent_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
          ),
          v.metadata({ examples: ['18'] }),
        ),
        parent_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
          ),
          v.metadata({ examples: [[18, 19]] }),
        ),
        translated_content: ArticleTranslatedContentSchema,
        folder_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the folder to place this article in, or null to remove it from its folder.',
          ),
          v.metadata({ examples: [6] }),
        ),
        audience_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description(
            'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
        ai_chatbot_availability: v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
        ai_copilot_availability: v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
        ai_sales_agent_availability: v.pipe(
          v.boolean(),
          v.description(
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
          ),
          v.metadata({ examples: [true] }),
        ),
        scheduled_publish_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
        ),
        scheduled_unpublish_at: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
          v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
        ),
      }),
    ),
  ),
  v.description('You can Update an Article'),
)

export type UpdateArticleRequest = v.InferOutput<typeof UpdateArticleRequestSchema>

export const UpdateInternalArticleRequestSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description('The title of the article.'),
          v.metadata({ examples: ['Thanks for everything'] }),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
          ),
        ),
        body_markdown: v.pipe(
          v.string(),
          v.description(
            'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
          ),
          v.metadata({ examples: ['## Updated\n\nNew content.\n'] }),
        ),
        json_blocks: v.pipe(
          v.array(v.object({})),
          v.description(
            'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
          ),
        ),
        locale: v.pipe(
          v.string(),
          v.description('The locale of the article. If omitted, the existing locale is kept.'),
          v.metadata({ examples: ['en'] }),
        ),
        author_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the author of the article.'),
          v.metadata({ examples: [1295] }),
        ),
        owner_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the author of the article.'),
          v.metadata({ examples: [1295] }),
        ),
        folder_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
          ),
          v.metadata({ examples: [6] }),
        ),
        audience_ids: v.pipe(
          v.nullable(v.array(v.pipe(v.number(), v.integer()))),
          v.description(
            'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
        ai_chatbot_availability: v.pipe(
          v.boolean(),
          v.description('Whether the internal article should be available for AI Chatbot (Fin).'),
          v.metadata({ examples: [true] }),
        ),
        ai_copilot_availability: v.pipe(
          v.boolean(),
          v.description('Whether the internal article should be available for AI Copilot.'),
          v.metadata({ examples: [true] }),
        ),
        ai_sales_agent_availability: v.pipe(
          v.boolean(),
          v.description('Whether the internal article should be available for AI Sales Agent.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ),
  v.description('You can Update an Internal Article'),
)

export type UpdateInternalArticleRequest = v.InferOutput<typeof UpdateInternalArticleRequestSchema>

export const UpdateCollectionRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
        ),
        v.metadata({ examples: ['collection 51'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
        ),
        v.metadata({ examples: ['English description'] }),
      ),
      icon: v.pipe(
        v.string(),
        v.description(
          "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
        ),
        v.metadata({ examples: ['book-bookmark'] }),
      ),
      translated_content: v.nullable(GroupTranslatedContentSchema),
      parent_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
        ),
        v.metadata({ examples: ['6871118'] }),
      ),
      help_center_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
        ),
        v.metadata({ examples: [123] }),
      ),
    }),
  ),
  v.description('You can update a collection'),
)

export type UpdateCollectionRequest = v.InferOutput<typeof UpdateCollectionRequestSchema>

export const UpdateContactRequestSchema = v.pipe(
  v.partial(
    v.object({
      role: v.pipe(
        v.string(),
        v.description(
          "The role of the contact, either `user` or `lead`. Any other value is ignored. A user can't be changed to a lead; sending `lead` for a user returns a `400` error.",
        ),
      ),
      external_id: v.pipe(
        v.string(),
        v.description('A unique identifier for the contact which is given to Intercom'),
      ),
      email: v.pipe(
        v.string(),
        v.description('The contacts email'),
        v.metadata({ examples: ['jdoe@example.com'] }),
      ),
      email_verified: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
        ),
        v.metadata({ examples: [true] }),
      ),
      phone: v.pipe(
        v.nullable(v.string()),
        v.description('The contacts phone'),
        v.metadata({ examples: ['+353871234567'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The contacts name'),
        v.metadata({ examples: ['John Doe'] }),
      ),
      avatar: v.pipe(
        v.nullable(v.string()),
        v.description('An image URL containing the avatar of a contact'),
        v.metadata({ examples: ['https://www.example.com/avatar_image.jpg'] }),
      ),
      signed_up_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '(Unix timestamp in seconds) The time specified for when a contact signed up.',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      last_seen_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
        ),
        v.metadata({ examples: [1571672154] }),
      ),
      owner_id: v.pipe(
        v.nullable(v.string()),
        v.description('The id of an admin that has been assigned account ownership of the contact'),
        v.metadata({ examples: ['321'] }),
      ),
      unsubscribed_from_emails: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the contact is unsubscribed from emails'),
        v.metadata({ examples: [true] }),
      ),
      sms_consent: v.pipe(
        v.boolean(),
        v.description('Whether the contact has consented to receive SMS messages.'),
        v.metadata({ examples: [false] }),
      ),
      unsubscribed_from_sms: v.pipe(
        v.boolean(),
        v.description('Whether the contact is unsubscribed from SMS messages.'),
        v.metadata({ examples: [false] }),
      ),
      language_override: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
      custom_attributes: v.pipe(
        v.nullable(v.object({})),
        v.description('The custom attributes which are set for the contact'),
      ),
    }),
  ),
  v.description('You can update a contact'),
)

export type UpdateContactRequest = v.InferOutput<typeof UpdateContactRequestSchema>

export const UpdateContentImportSourceRequestSchema = v.pipe(
  v.object({
    sync_behavior: v.pipe(
      v.picklist(['api', 'automatic', 'manual']),
      v.description(
        'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
      ),
      v.metadata({ examples: ['api'] }),
    ),
    status: v.pipe(
      v.optional(v.picklist(['active', 'deactivated']), 'active'),
      v.description('The status of the content import source.'),
      v.metadata({ examples: ['active'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
      ),
      v.metadata({ examples: ['https://help.example.com'] }),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.nullable(
          v.union([v.pipe(v.number(), v.integer()), v.array(v.pipe(v.number(), v.integer()))]),
        ),
        v.description(
          'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
        ),
        v.metadata({ examples: [[5678]] }),
      ),
    ),
    apply_audience_to_existing_content: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, the audience will be applied to all existing external pages belonging to this content import source.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.description('You can modify a Content Import Source of your Fin Content Library.'),
)

export type UpdateContentImportSourceRequest = v.InferOutput<
  typeof UpdateContentImportSourceRequestSchema
>

export const UpdateConversationRequestSchema = v.pipe(
  v.partial(
    v.object({
      read: v.pipe(
        v.boolean(),
        v.description('Mark a conversation as read within Intercom.'),
        v.metadata({ examples: [true] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title given to the conversation'),
        v.metadata({ examples: ['Conversation Title'] }),
      ),
      custom_attributes: CustomAttributesRequestSchema,
      company_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
        ),
        v.metadata({ examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'] }),
      ),
    }),
  ),
  v.description('Payload of the request to update a conversation'),
)

export type UpdateConversationRequest = v.InferOutput<typeof UpdateConversationRequestSchema>

export const UpdateDataAttributeRequestSchema = v.pipe(
  v.union([
    v.object({
      options: v.pipe(
        v.array(v.partial(v.object({ value: v.string() }))),
        v.description(
          'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
        ),
        v.metadata({ examples: [[{ value: '1-10' }, { value: '11-50' }]] }),
      ),
    }),
    v.any(),
  ]),
  v.description(''),
)

export type UpdateDataAttributeRequest = v.InferOutput<typeof UpdateDataAttributeRequestSchema>

export const UpdateExternalPageRequestSchema = v.pipe(
  v.object({
    title: v.pipe(
      v.string(),
      v.description('The title of the external page.'),
      v.metadata({ examples: ['Getting started with...'] }),
    ),
    html: v.pipe(
      v.string(),
      v.description('The body of the external page in HTML.'),
      v.metadata({ examples: ['<p>Hello world!</p>'] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
        ),
        v.metadata({ examples: ['https://help.example.com/en/articles/1234-getting-started'] }),
      ),
    ),
    ai_agent_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the external page should be used to answer questions by AI Agent.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    ai_copilot_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the external page should be used to answer questions by AI Copilot.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    ai_sales_agent_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the external page should be used to answer questions by AI Sales Agent.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    locale: v.pipe(
      v.string(),
      v.description(
        'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
      ),
      v.metadata({ examples: ['en'] }),
    ),
    source_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
      ),
      v.metadata({ examples: [1234] }),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'The identifier for the external page which was given by the source. Must be unique for the source.',
      ),
      v.metadata({ examples: ['5678'] }),
    ),
    audience_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
    ),
  }),
  v.description('You can update an External Page in your Fin Content Library.'),
)

export type UpdateExternalPageRequest = v.InferOutput<typeof UpdateExternalPageRequestSchema>

export const UpdateTicketRequestSchema = v.pipe(
  v.partial(
    v.object({
      ticket_attributes: v.pipe(
        v.object({}),
        v.description('The attributes set on the ticket.'),
        v.metadata({
          examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
        }),
      ),
      ticket_state_id: v.pipe(
        v.string(),
        v.description('The ID of the ticket state associated with the ticket type.'),
        v.metadata({ examples: ['123'] }),
      ),
      company_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
        ),
        v.metadata({ examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'] }),
      ),
      open: v.pipe(
        v.boolean(),
        v.description(
          'Specify if a ticket is open. Set to false to close a ticket. Closing a ticket will also unsnooze it.',
        ),
        v.metadata({ examples: [true] }),
      ),
      is_shared: v.pipe(
        v.boolean(),
        v.description(
          "Set to `true` to share a ticket with the customer. Only a ticket that isn't shared yet can be shared: a Back-office ticket, of a ticket type that isn't internal, that is linked to a conversation with no other shared linked ticket. Sending `false`, or `true` for a ticket that is already shared (Customer tickets are shared by default) or can't be shared (Tracker tickets), returns a `400`.",
        ),
        v.metadata({ examples: [true] }),
      ),
      snoozed_until: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time you want the ticket to reopen.'),
        v.metadata({ examples: [1673609604] }),
      ),
      admin_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the admin performing ticket update. Needed for workflows execution and attributing actions to specific admins.',
        ),
        v.metadata({ examples: [123] }),
      ),
      assignee_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the admin or team to which the ticket is assigned. Set this 0 to unassign it.',
        ),
        v.metadata({ examples: ['123'] }),
      ),
    }),
  ),
  v.description('You can update a Ticket'),
)

export type UpdateTicketRequest = v.InferOutput<typeof UpdateTicketRequestSchema>

export const UpdateTicketTypeAttributeRequestSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the ticket type attribute'),
        v.metadata({ examples: ['Bug Priority'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the attribute presented to the teammate or contact'),
        v.metadata({ examples: ['Priority level of the bug'] }),
      ),
    ),
    required_to_create: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
      ),
      v.metadata({ examples: [false] }),
    ),
    required_to_create_for_contacts: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
      ),
      v.metadata({ examples: [false] }),
    ),
    visible_on_create: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
      ),
      v.metadata({ examples: [true] }),
    ),
    visible_to_contacts: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
      ),
      v.metadata({ examples: [true] }),
    ),
    multiline: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    list_items: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
        ),
        v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
      ),
    ),
    allow_multiple_values: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.description('You can update a Ticket Type Attribute'),
)

export type UpdateTicketTypeAttributeRequest = v.InferOutput<
  typeof UpdateTicketTypeAttributeRequestSchema
>

export const UpdateTicketTypeRequestSchema = v.pipe(
  v.nullable(
    v.object({
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the ticket type.'),
          v.metadata({ examples: ['Bug'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the ticket type.'),
          v.metadata({ examples: ['A bug has been occured'] }),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.picklist(['Customer', 'Back-office', 'Tracker']),
          v.description('Category of the Ticket Type.'),
          v.metadata({ examples: ['Customer'] }),
        ),
      ),
      icon: v.pipe(
        v.optional(v.string(), '🎟️'),
        v.description('The icon of the ticket type.'),
        v.metadata({ examples: ['🐞'] }),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('The archived status of the ticket type.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      is_internal: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description(
    'The request payload for updating a ticket type.\nYou can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
  ),
)

export type UpdateTicketTypeRequest = v.InferOutput<typeof UpdateTicketTypeRequestSchema>

export const UpdateVisitorRequestSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.description('Update an existing visitor.'),
)

export type UpdateVisitorRequest = v.InferOutput<typeof UpdateVisitorRequestSchema>

export const VisitorSchema = v.pipe(
  v.nullable(
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'visitor'),
        v.description("Value is 'visitor'"),
        v.metadata({ examples: ['visitor'] }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The Intercom defined id representing the Visitor.'),
          v.metadata({ examples: ['530370b477ad7120001d'] }),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Automatically generated identifier for the Visitor.'),
          v.metadata({ examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'] }),
        ),
      ),
      anonymous: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Identifies if this visitor is anonymous.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email of the visitor.'),
          v.metadata({ examples: ['jane.doe@example.com'] }),
        ),
      ),
      phone: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The phone number of the visitor.'),
          v.metadata({ examples: ['555-555-5555'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the visitor.'),
          v.metadata({ examples: ['Jane Doe'] }),
        ),
      ),
      pseudonym: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The pseudonym of the visitor.'),
          v.metadata({ examples: ['Red Duck from Dublin'] }),
        ),
      ),
      avatar: v.optional(
        v.object({
          type: v.pipe(
            v.optional(v.string(), 'avatar'),
            v.description(''),
            v.metadata({ examples: ['avatar'] }),
          ),
          image_url: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.url())),
              v.description('This object represents the avatar associated with the visitor.'),
              v.metadata({ examples: ['https://example.com/avatar.png'] }),
            ),
          ),
        }),
      ),
      app_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The id of the app the visitor is associated with.'),
          v.metadata({ examples: ['hfi1bx4l'] }),
        ),
      ),
      companies: v.optional(
        v.partial(
          v.object({
            type: v.pipe(
              v.literal('company.list'),
              v.description('The type of the object'),
              v.metadata({ examples: ['company.list'] }),
            ),
            companies: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    type: v.pipe(
                      v.literal('company'),
                      v.description('The type of the object'),
                      v.metadata({ examples: ['company'] }),
                    ),
                    company_id: v.pipe(
                      v.nullable(v.string()),
                      v.description('The company id you have defined for the company.'),
                      v.metadata({ examples: ['625'] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The Intercom defined id representing the company.'),
                      v.metadata({ examples: ['531ee472cce572a6ec000006'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the company.'),
                      v.metadata({ examples: ['Blue Sun'] }),
                    ),
                  }),
                ),
              ),
              v.description(
                'Companies are returned in a reduced form here, with only these four keys.',
              ),
            ),
          }),
        ),
      ),
      location_data: v.optional(
        v.object({
          type: v.pipe(
            v.optional(v.string(), 'location_data'),
            v.description(''),
            v.metadata({ examples: ['location_data'] }),
          ),
          city_name: v.optional(
            v.pipe(
              v.string(),
              v.description('The city name of the visitor.'),
              v.metadata({ examples: ['Dublin'] }),
            ),
          ),
          continent_code: v.optional(
            v.pipe(
              v.string(),
              v.description('The continent code of the visitor.'),
              v.metadata({ examples: ['EU'] }),
            ),
          ),
          country_code: v.optional(
            v.pipe(
              v.string(),
              v.description('The country code of the visitor.'),
              v.metadata({ examples: ['IRL'] }),
            ),
          ),
          country_name: v.optional(
            v.pipe(
              v.string(),
              v.description('The country name of the visitor.'),
              v.metadata({ examples: ['Ireland'] }),
            ),
          ),
          postal_code: v.optional(
            v.pipe(
              v.string(),
              v.description('The postal code of the visitor.'),
              v.metadata({ examples: ['D02 N960'] }),
            ),
          ),
          region_name: v.optional(
            v.pipe(
              v.string(),
              v.description('The region name of the visitor.'),
              v.metadata({ examples: ['Leinster'] }),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.string(),
              v.description('The timezone of the visitor.'),
              v.metadata({ examples: ['Europe/Dublin'] }),
            ),
          ),
        }),
      ),
      last_request_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the Lead last recorded making a request.'),
          v.metadata({ examples: [1663597260] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the Visitor was added to Intercom.'),
          v.metadata({ examples: [1663597223] }),
        ),
      ),
      remote_created_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the Visitor was added to Intercom.'),
          v.metadata({ examples: [1663597223] }),
        ),
      ),
      signed_up_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The time the Visitor signed up for your product.'),
          v.metadata({ examples: [1663597223] }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The last time the Visitor was updated.'),
          v.metadata({ examples: [1663597260] }),
        ),
      ),
      session_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of sessions the Visitor has had.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      social_profiles: v.optional(
        v.partial(
          v.object({
            type: v.pipe(
              v.literal('social_profile.list'),
              v.description('The type of the object'),
              v.metadata({ examples: ['social_profile.list'] }),
            ),
            social_profiles: v.array(v.string()),
          }),
        ),
      ),
      owner_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The id of the admin that owns the Visitor.'),
          v.metadata({ examples: ['5169261'] }),
        ),
      ),
      unsubscribed_from_emails: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the Visitor is unsubscribed from emails.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      marked_email_as_spam: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Identifies if this visitor has marked an email as spam.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      has_hard_bounced: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Identifies if this visitor has had a hard bounce.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      tags: v.optional(
        v.partial(
          v.object({
            type: v.pipe(
              v.literal('tag.list'),
              v.description('The type of the object'),
              v.metadata({ examples: ['tag.list'] }),
            ),
            tags: v.array(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.literal('tag'),
                    v.description('The type of the object'),
                    v.metadata({ examples: ['tag'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The id of the tag.'),
                    v.metadata({ examples: ['8482'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the tag.'),
                    v.metadata({ examples: ['tag_name'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
      segments: v.optional(
        v.partial(
          v.object({
            type: v.pipe(
              v.literal('segment.list'),
              v.description('The type of the object'),
              v.metadata({ examples: ['segment.list'] }),
            ),
            segments: v.array(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.literal('segment'),
                    v.description('The type of the object'),
                    v.metadata({ examples: ['segment'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The Intercom defined id representing the segment.'),
                    v.metadata({ examples: ['56203d455f71e8285f000020'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
      custom_attributes: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.union([
              v.nullable(v.string()),
              v.pipe(v.number(), v.integer()),
              v.number(),
              v.boolean(),
            ]),
          ),
          v.description('The custom attributes you have set on the Visitor.'),
        ),
      ),
      referrer: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The referer of the visitor.'),
          v.metadata({ examples: ['https://www.google.com/'] }),
        ),
      ),
      utm_campaign: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The utm_campaign of the visitor.'),
          v.metadata({ examples: ['intercom-link'] }),
        ),
      ),
      utm_content: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The utm_content of the visitor.'),
          v.metadata({ examples: ['banner'] }),
        ),
      ),
      utm_medium: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The utm_medium of the visitor.'),
          v.metadata({ examples: ['email'] }),
        ),
      ),
      utm_source: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The utm_source of the visitor.'),
          v.metadata({ examples: ['Intercom'] }),
        ),
      ),
      utm_term: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The utm_term of the visitor.'),
          v.metadata({ examples: ['messenger'] }),
        ),
      ),
      do_not_track: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Identifies if this visitor has do not track enabled.'),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  ),
  v.description(
    'Visitors are useful for representing anonymous people that have not yet been identified. They usually represent website visitors. Visitors are not visible in Intercom platform. The Visitors resource provides methods to fetch, update, convert and delete.',
  ),
)

export type Visitor = v.InferOutput<typeof VisitorSchema>

export const VisitorDeletedObjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the visitor which is given by Intercom.'),
        v.metadata({ examples: ['530370b477ad7120001d'] }),
      ),
      type: v.pipe(
        v.literal('visitor'),
        v.description('The type of object which was deleted'),
        v.metadata({ examples: ['visitor'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('Automatically generated identifier for the Visitor.'),
        v.metadata({ examples: ['8a88a590-e1c3-41e2-a502-e0649dbf721c'] }),
      ),
    }),
  ),
  v.description('Response returned when an object is deleted'),
)

export type VisitorDeletedObject = v.InferOutput<typeof VisitorDeletedObjectSchema>

export const WorkflowExportSchema = v.pipe(
  v.partial(
    v.object({
      export_version: v.pipe(
        v.string(),
        v.description('The version of the export format.'),
        v.metadata({ examples: ['1.0'] }),
      ),
      exported_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the export was generated.'),
        v.metadata({ examples: ['2026-01-26T12:00:00Z'] }),
      ),
      app_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The workspace identifier.'),
        v.metadata({ examples: [12345] }),
      ),
      workflow: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                "The unique identifier for the workflow. This is not the ruleset ID that the export endpoint's `id` path parameter expects.",
              ),
              v.metadata({ examples: ['67890'] }),
            ),
            title: v.pipe(
              v.string(),
              v.description('The title of the workflow.'),
              v.metadata({ examples: ['My Workflow'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description('The description of the workflow.'),
              v.metadata({ examples: ['A workflow that handles customer inquiries'] }),
            ),
            trigger_type: v.pipe(
              v.string(),
              v.description('The type of trigger that starts this workflow.'),
              v.metadata({ examples: ['inbound_conversation'] }),
            ),
            state: v.pipe(
              v.picklist(['live', 'draft', 'paused']),
              v.description('The current state of the workflow.'),
              v.metadata({ examples: ['live'] }),
            ),
            target_channels: v.pipe(
              v.array(v.string()),
              v.description('The channels this workflow targets.'),
              v.metadata({ examples: [['chat']] }),
            ),
            preferred_devices: v.pipe(
              v.array(v.string()),
              v.description('The preferred devices for this workflow.'),
              v.metadata({ examples: [['desktop', 'mobile']] }),
            ),
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the workflow was created.'),
              v.metadata({ examples: ['2025-06-15T10:30:00Z'] }),
            ),
            updated_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the workflow was last updated.'),
              v.metadata({ examples: ['2026-01-20T14:45:00Z'] }),
            ),
            targeting: v.pipe(
              v.nullable(v.object({})),
              v.description('The targeting rules for this workflow.'),
            ),
            snapshot: v.pipe(
              v.nullable(v.object({})),
              v.description('The current snapshot of workflow steps and configuration.'),
            ),
            attributes: v.pipe(
              v.array(v.object({})),
              v.description('Custom attributes defined for this workflow.'),
            ),
            embedded_rules: v.pipe(
              v.array(v.object({})),
              v.description('Rules embedded within the workflow steps.'),
            ),
          }),
        ),
        v.description('The workflow configuration.'),
      ),
    }),
  ),
  v.description('A workflow export containing the complete workflow configuration.'),
)

export type WorkflowExport = v.InferOutput<typeof WorkflowExportSchema>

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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
    },
  },
}

export const getMeHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AdminWithAppSchema,
})

export const getMacrosIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: MacroSchema,
})

export const getMacrosHandler = defineHandler({
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    starting_after: v.optional(v.string()),
    updated_since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: MacroListSchema,
})

export const putAdminsAdminIdAwayHandler = defineHandler({
  param: v.object({
    admin_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    away_mode_enabled: v.pipe(
      v.boolean(),
      v.description(
        'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
      ),
      v.metadata({ examples: [true] }),
    ),
    away_mode_reassign: v.pipe(
      v.boolean(),
      v.description('Set to "true" to assign any new conversation replies to your default inbox.'),
      v.metadata({ examples: [false] }),
    ),
    away_status_reason_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
        ),
        v.metadata({ examples: [12345] }),
      ),
    ),
  }),
  response: AdminSchema,
})

export const getAdminsActivityLogsHandler = defineHandler({
  query: v.object({
    created_at_after: v.optional(v.string()),
    created_at_before: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ActivityLogListSchema,
})

export const postAdminsActivityLogsSearchHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    created_at_after: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
        ),
        v.metadata({ examples: [1677253093] }),
      ),
    ),
    created_at_before: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
        ),
        v.metadata({ examples: [1677861493] }),
      ),
    ),
    event_types: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
        ),
        v.metadata({ examples: [['app_name_change', 'message_state_change']] }),
      ),
    ),
    page: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description('The page number of results to return.'),
      v.metadata({ examples: [1] }),
    ),
    per_page: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 20),
      v.description('The number of results per page. Must be between 1 and 250.'),
      v.metadata({ examples: [20] }),
    ),
  }),
  response: ActivityLogListSchema,
})

export const getAdminsActivityLogEventTypesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ActivityLogEventTypeListSchema,
})

export const getAdminsHandler = defineHandler({
  query: v.partial(
    v.object({
      display_avatar: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AdminListSchema,
})

export const getAdminsAdminIdHandler = defineHandler({
  param: v.object({
    admin_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AdminSchema,
})

export const deleteAdminsRemoveHandler = defineHandler({
  query: v.object({
    admin_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    reassign_messages_admin_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    reassign_owner_admin_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    reassign_articles_author_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    reassign_conversations_admin_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    reassign_replies_teams: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              team_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.metadata({ examples: [789] }),
              ),
              assignee_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.metadata({ examples: [456] }),
              ),
            }),
          ),
        ),
      ),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the removed admin.'),
        v.metadata({ examples: ['123'] }),
      ),
      object: v.pipe(v.literal('admin'), v.metadata({ examples: ['admin'] })),
      removed: v.pipe(
        v.literal('true'),
        v.description('Whether the admin was removed. Returned as the string `"true"`.'),
        v.metadata({ examples: ['true'] }),
      ),
    }),
  ),
})

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: v.object({ office_hours_schedule_id: v.string(), id: v.string() }),
    header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
    response: OfficeHoursExceptionSchema,
  })

export const putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: v.object({ office_hours_schedule_id: v.string(), id: v.string() }),
    header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
    json: UpdateOfficeHoursExceptionRequestSchema,
    response: OfficeHoursExceptionSchema,
  })

export const deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsIdHandler =
  defineHandler({
    param: v.object({ office_hours_schedule_id: v.string(), id: v.string() }),
    header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
    response: v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['456'] })),
        object: v.pipe(v.string(), v.metadata({ examples: ['office_hours_exception'] })),
        deleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
  })

export const getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: v.object({ office_hours_schedule_id: v.string() }),
    header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
    response: OfficeHoursExceptionListSchema,
  })

export const postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsHandler =
  defineHandler({
    param: v.object({ office_hours_schedule_id: v.string() }),
    header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
    json: CreateOfficeHoursExceptionRequestSchema,
    response: OfficeHoursExceptionSchema,
  })

export const getOfficeHoursSchedulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: OfficeHoursScheduleSchema,
})

export const putOfficeHoursSchedulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateOfficeHoursScheduleRequestSchema,
  response: OfficeHoursScheduleSchema,
})

export const deleteOfficeHoursSchedulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
      object: v.pipe(v.string(), v.metadata({ examples: ['office_hours_schedule'] })),
      deleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
})

export const getOfficeHoursSchedulesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: OfficeHoursScheduleListSchema,
})

export const postOfficeHoursSchedulesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateOfficeHoursScheduleRequestSchema,
  response: OfficeHoursScheduleSchema,
})

export const getAiContentImportSourcesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContentImportSourcesListSchema,
})

export const postAiContentImportSourcesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateContentImportSourceRequestSchema,
  response: ContentImportSourceSchema,
})

export const getAiContentImportSourcesSourceIdHandler = defineHandler({
  param: v.object({ source_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContentImportSourceSchema,
})

export const putAiContentImportSourcesSourceIdHandler = defineHandler({
  param: v.object({ source_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateContentImportSourceRequestSchema,
  response: ContentImportSourceSchema,
})

export const deleteAiContentImportSourcesSourceIdHandler = defineHandler({
  param: v.object({ source_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const getAiExternalPagesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ExternalPagesListSchema,
})

export const postAiExternalPagesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateExternalPageRequestSchema,
  response: ExternalPageSchema,
})

export const getAiExternalPagesPageIdHandler = defineHandler({
  param: v.object({ page_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ExternalPageSchema,
})

export const putAiExternalPagesPageIdHandler = defineHandler({
  param: v.object({ page_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateExternalPageRequestSchema,
  response: ExternalPageSchema,
})

export const deleteAiExternalPagesPageIdHandler = defineHandler({
  param: v.object({ page_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ExternalPageSchema,
})

export const postAiExternalPagesExternalPageIdTagsHandler = defineHandler({
  param: v.object({ external_page_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the tag to apply, as given by Intercom.'),
      v.metadata({ examples: ['7522907'] }),
    ),
    admin_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
  }),
  response: TagSchema,
})

export const deleteAiExternalPagesExternalPageIdTagsIdHandler = defineHandler({
  param: v.object({ external_page_id: v.string(), id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TagSchema,
})

export const getArticlesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(250),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ArticleListSchema,
})

export const postArticlesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateArticleRequestSchema,
  response: ArticleSchema,
})

export const getArticlesArticleIdHandler = defineHandler({
  param: v.object({
    article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ArticleSchema,
})

export const putArticlesArticleIdHandler = defineHandler({
  param: v.object({
    article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateArticleRequestSchema,
  response: ArticleSchema,
})

export const deleteArticlesArticleIdHandler = defineHandler({
  param: v.object({
    article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedArticleObjectSchema,
})

export const getArticlesIdDraftHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ArticleSchema,
})

export const putArticlesIdDraftHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateArticleRequestSchema,
  response: ArticleSchema,
})

export const postArticlesIdDraftPublishHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: PublishArticleDraftRequestSchema,
  response: ArticleSchema,
})

export const postArticlesArticleIdTagsHandler = defineHandler({
  param: v.object({
    article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the tag to apply, as given by Intercom.'),
      v.metadata({ examples: ['7522907'] }),
    ),
    admin_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
  }),
  response: TagSchema,
})

export const deleteArticlesArticleIdTagsIdHandler = defineHandler({
  param: v.object({
    article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.string(),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TagSchema,
})

export const getArticlesArticleIdVersionsHandler = defineHandler({
  param: v.object({
    article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      locale: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ArticleVersionListSchema,
})

export const getArticlesArticleIdVersionsIdHandler = defineHandler({
  param: v.object({
    article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.string(),
  }),
  query: v.partial(v.object({ locale: v.string() })),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ArticleVersionSchema,
})

export const getArticlesSearchHandler = defineHandler({
  query: v.object({
    phrase: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
    state: v.optional(v.picklist(['published', 'draft', 'all']), 'published'),
    help_center_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    highlight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ArticleSearchResponseSchema,
})

export const getAwayStatusReasonsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AwayStatusReasonListSchema,
})

export const getAudiencesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AudienceListSchema,
})

export const postAudiencesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateAudienceRequestSchema,
  response: AudienceSchema,
})

export const getAudiencesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AudienceSchema,
})

export const putAudiencesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateAudienceRequestSchema,
  response: AudienceSchema,
})

export const deleteAudiencesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const postExportReportingDataEnqueueHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    dataset_id: v.pipe(v.string(), v.metadata({ examples: ['conversation'] })),
    attribute_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
      ),
      v.metadata({ examples: [['standard.conversation_id', 'timestamp.conversation_started_at']] }),
    ),
    start_time: v.pipe(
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
        "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
      ),
      v.metadata({ examples: [1788220800] }),
    ),
    end_time: v.pipe(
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
        'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
      ),
      v.metadata({ examples: [1788307200] }),
    ),
  }),
  response: v.partial(
    v.object({
      job_identifier: v.pipe(v.string(), v.metadata({ examples: ['job1'] })),
      status: v.pipe(
        v.string(),
        v.description('The status of the job. A newly enqueued job is `pending`.'),
        v.metadata({ examples: ['pending'] }),
      ),
      download_url: v.pipe(v.string(), v.description('Empty until the job is complete.')),
      download_expires_at: v.pipe(v.string(), v.description('Empty until the job is complete.')),
    }),
  ),
})

export const getExportReportingDataJobIdentifierHandler = defineHandler({
  param: v.object({ job_identifier: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.partial(
    v.object({
      job_identifier: v.pipe(v.string(), v.description('Unique identifier of the job.')),
      status: v.pipe(
        v.picklist(['pending', 'complete', 'failed']),
        v.description('The status of the job.'),
      ),
      download_url: v.pipe(
        v.string(),
        v.description('The URL to download the export from. Empty until the job is complete.'),
      ),
      download_expires_at: v.pipe(
        v.union([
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
          v.pipe(v.string(), v.maxCodePoints(0)),
        ]),
        v.description(
          'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
        ),
      ),
    }),
  ),
})

export const getExportReportingDataGetDatasetsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
      data: v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['conversation'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Conversation'] })),
            description: v.pipe(
              v.string(),
              v.metadata({ examples: ['Conversation-level details: status, channel, assignee.'] }),
            ),
            default_time_attribute_id: v.pipe(
              v.string(),
              v.metadata({ examples: ['conversation.conversation_created_at'] }),
            ),
            attributes: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                    ),
                    v.metadata({ examples: ['conversation_id'] }),
                  ),
                  qualified_id: v.pipe(
                    v.string(),
                    v.description(
                      'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                    ),
                    v.metadata({ examples: ['standard.conversation_id'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Conversation ID'] })),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postExportContentDataHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateDataExportsRequestSchema,
  response: DataExportSchema,
})

export const getExportContentDataJobIdentifierHandler = defineHandler({
  param: v.object({ job_identifier: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataExportSchema,
})

export const postExportCancelJobIdentifierHandler = defineHandler({
  param: v.object({ job_identifier: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataExportSchema,
})

export const getExportWorkflowsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })) }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: WorkflowExportSchema,
})

export const getDownloadReportingDataJobIdentifierHandler = defineHandler({
  param: v.object({ job_identifier: v.string() }),
  header: v.object({
    'intercom-version': v.optional(IntercomVersionSchema),
    accept: v.pipe(
      v.literal('application/octet-stream'),
      v.metadata({ examples: ['application/octet-stream'] }),
    ),
  }),
})

export const getDownloadContentDataJobIdentifierHandler = defineHandler({
  param: v.object({ job_identifier: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const postFinStartHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.description('The ID of the conversation that is calling Fin via this API.'),
      v.metadata({ examples: ['ext-123'] }),
    ),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    attachments: v.optional(
      v.pipe(
        v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
        v.description(
          'An array of attachments to include with the message. Maximum of 10 attachments.',
        ),
      ),
    ),
    conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
    environment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        ),
        v.metadata({ examples: ['a1b2c3d4e5'] }),
      ),
    ),
    response_format: v.pipe(
      v.optional(v.picklist(['html', 'markdown']), 'html'),
      v.description(
        "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
      ),
      v.metadata({ examples: ['html'] }),
    ),
  }),
  response: v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The ID of the conversation.'),
        v.metadata({ examples: ['ext-123'] }),
      ),
      intercom_conversation_id: v.pipe(
        v.string(),
        v.description(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        v.metadata({ examples: ['192837465'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The ID of the user.'),
        v.metadata({ examples: ['user-456'] }),
      ),
      status: v.pipe(
        v.picklist([
          'thinking',
          'replying',
          'awaiting_user_reply',
          'escalated',
          'resolved',
          'complete',
        ]),
        v.description(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        v.metadata({ examples: ['thinking'] }),
      ),
      created_at_ms: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp the response was created at, with millisecond precision.'),
        v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
      ),
      errors: FinAgentAttributeErrorsSchema,
    }),
  ),
})

export const postFinReplyHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.description('The ID of the conversation.'),
      v.metadata({ examples: ['123456'] }),
    ),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    attachments: v.optional(
      v.pipe(
        v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
        v.description(
          'An array of attachments to include with the message. Maximum of 10 attachments.',
        ),
      ),
    ),
    response_format: v.pipe(
      v.optional(v.picklist(['html', 'markdown']), 'html'),
      v.description(
        "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
      ),
      v.metadata({ examples: ['html'] }),
    ),
  }),
  response: v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The ID of the conversation.'),
        v.metadata({ examples: ['ext-123'] }),
      ),
      intercom_conversation_id: v.pipe(
        v.string(),
        v.description(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        v.metadata({ examples: ['192837465'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The ID of the user.'),
        v.metadata({ examples: ['user-456'] }),
      ),
      status: v.pipe(
        v.picklist([
          'thinking',
          'replying',
          'awaiting_user_reply',
          'escalated',
          'resolved',
          'complete',
        ]),
        v.description(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        v.metadata({ examples: ['thinking'] }),
      ),
      created_at_ms: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp the response was created at, with millisecond precision.'),
        v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
      ),
      errors: FinAgentAttributeErrorsSchema,
    }),
  ),
})

export const postFinCsatHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.description(
        'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
      ),
      v.metadata({ examples: ['ext-123'] }),
    ),
    rating: v.pipe(
      v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
      v.description(
        "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
      ),
      v.metadata({ examples: ['amazing'] }),
    ),
    remark: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
        ),
        v.metadata({ examples: ['Fin solved my problem in seconds.'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The external ID of the rated conversation.'),
        v.metadata({ examples: ['ext-123'] }),
      ),
      rating: v.pipe(
        v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
        v.description('The rating now recorded on the conversation.'),
        v.metadata({ examples: ['amazing'] }),
      ),
      status: v.pipe(
        v.literal('rated'),
        v.description('The result of the submission.'),
        v.metadata({ examples: ['rated'] }),
      ),
    }),
  ),
})

export const postFinCapabilitiesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    user: v.intersect([
      FinAgentUserSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
        ),
      ),
    ]),
  }),
  response: v.partial(
    v.object({
      version: v.pipe(
        v.string(),
        v.description('The API version the capabilities document was generated for.'),
        v.metadata({ examples: ['2.17'] }),
      ),
      capabilities: v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
                ),
                v.metadata({ examples: ['run_procedure_reset_password_12345'] }),
              ),
              description: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
                ),
                v.metadata({
                  examples: [
                    "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                  ],
                }),
              ),
              inputSchema: v.pipe(
                v.any(),
                v.description(
                  "A JSON Schema describing the request body to send to the capability's endpoint.",
                ),
              ),
              endpoint: v.pipe(
                v.string(),
                v.description('The endpoint path to call to use this capability.'),
                v.metadata({ examples: ['/fin/procedures/12345/run'] }),
              ),
              method: v.pipe(
                v.string(),
                v.description('The HTTP method to use.'),
                v.metadata({ examples: ['POST'] }),
              ),
            }),
          ),
        ),
        v.description('The list of capabilities available to this user, as tool definitions.'),
      ),
      errors: FinAgentAttributeErrorsSchema,
    }),
  ),
})

export const postFinAskHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.description(
        'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
      ),
      v.metadata({ examples: ['ext-123'] }),
    ),
    message: FinAgentMessageSchema,
    user: FinAgentUserSchema,
    conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
    attachments: v.optional(
      v.pipe(
        v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
        v.description(
          'An array of attachments to include with the message. Maximum of 10 attachments.',
        ),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        ),
        v.metadata({ examples: ['a1b2c3d4e5'] }),
      ),
    ),
    response_format: v.pipe(
      v.optional(v.picklist(['html', 'markdown']), 'html'),
      v.description(
        "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
      ),
      v.metadata({ examples: ['html'] }),
    ),
  }),
  response: v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The external ID of the conversation.'),
        v.metadata({ examples: ['ext-123'] }),
      ),
      intercom_conversation_id: v.pipe(
        v.string(),
        v.description(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        v.metadata({ examples: ['192837465'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The ID of the user.'),
        v.metadata({ examples: ['user-456'] }),
      ),
      status: v.pipe(
        v.picklist(['thinking', 'replying', 'resolved', 'complete']),
        v.description(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        v.metadata({ examples: ['thinking'] }),
      ),
      created_at_ms: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp the response was created at, with millisecond precision.'),
        v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
      ),
      errors: FinAgentAttributeErrorsSchema,
    }),
  ),
})

export const postFinProceduresProcedureIdRunHandler = defineHandler({
  param: v.object({ procedure_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.description(
        'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
      ),
      v.metadata({ examples: ['ext-123'] }),
    ),
    user: FinAgentUserSchema,
    message: v.optional(
      v.pipe(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('The body of the message.'),
            v.metadata({ examples: ['Starting your refund request.'] }),
          ),
          author: v.optional(
            v.pipe(
              v.picklist(['user', 'agent', 'fin']),
              v.description(
                'Accepted but has no effect. The trigger message is always posted as an operator message.',
              ),
              v.metadata({ examples: ['agent'] }),
            ),
          ),
        }),
        v.description(
          'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
        ),
      ),
    ),
    conversation_metadata: v.optional(
      v.pipe(
        v.partial(
          v.object({
            attributes: v.pipe(
              v.any(),
              v.description('A hash of conversation attributes. Limit to 20 attributes.\n'),
              v.metadata({ examples: [{ order_id: '98765' }] }),
            ),
          }),
        ),
        v.description(
          'Metadata about the conversation. Only attributes are accepted (no history).',
        ),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        ),
        v.metadata({ examples: ['a1b2c3d4e5'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The ID of the conversation.'),
        v.metadata({ examples: ['ext-123'] }),
      ),
      intercom_conversation_id: v.pipe(
        v.string(),
        v.description(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        v.metadata({ examples: ['192837465'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The ID of the user.'),
        v.metadata({ examples: ['user-456'] }),
      ),
      procedure_id: v.pipe(
        v.string(),
        v.description('The ID of the procedure that was run.'),
        v.metadata({ examples: ['12345'] }),
      ),
      status: v.pipe(
        v.picklist([
          'thinking',
          'replying',
          'awaiting_user_reply',
          'escalated',
          'resolved',
          'complete',
        ]),
        v.description(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        v.metadata({ examples: ['thinking'] }),
      ),
      created_at_ms: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp the response was created at, with millisecond precision.'),
        v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
      ),
      errors: FinAgentAttributeErrorsSchema,
    }),
  ),
})

export const postFinEscalateHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.union([v.any(), v.any()]),
  response: v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description(
          'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
        ),
        v.metadata({ examples: ['ext-123'] }),
      ),
      intercom_conversation_id: v.pipe(
        v.string(),
        v.description(
          'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
        ),
        v.metadata({ examples: ['987654321'] }),
      ),
      status: v.pipe(
        v.literal('escalated'),
        v.description('The resulting status of the conversation.'),
        v.metadata({ examples: ['escalated'] }),
      ),
    }),
  ),
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: v.object({ help_center_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: HelpCenterRedirectListSchema,
})

export const postHelpCenterHelpCentersHelpCenterIdRedirectsHandler = defineHandler({
  param: v.object({ help_center_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateHelpCenterRedirectRequestSchema,
  response: HelpCenterRedirectSchema,
})

export const getHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: v.object({ help_center_id: v.string(), id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: HelpCenterRedirectSchema,
})

export const deleteHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler = defineHandler({
  param: v.object({ help_center_id: v.string(), id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedHelpCenterRedirectObjectSchema,
})

export const getHelpCenterCollectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(250),
      ),
      help_center_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CollectionListSchema,
})

export const postHelpCenterCollectionsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateCollectionRequestSchema,
  response: CollectionSchema,
})

export const getHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collection_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CollectionSchema,
})

export const putHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collection_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateCollectionRequestSchema,
  response: CollectionSchema,
})

export const deleteHelpCenterCollectionsCollectionIdHandler = defineHandler({
  param: v.object({
    collection_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedCollectionObjectSchema,
})

export const getHelpCenterHelpCentersHelpCenterIdHandler = defineHandler({
  param: v.object({
    help_center_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: HelpCenterSchema,
})

export const getHelpCenterHelpCentersHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: HelpCenterListSchema,
})

export const getInternalArticlesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: InternalArticleListSchema,
})

export const postInternalArticlesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateInternalArticleRequestSchema,
  response: InternalArticleSchema,
})

export const getInternalArticlesInternalArticleIdHandler = defineHandler({
  param: v.object({
    internal_article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: InternalArticleSchema,
})

export const putInternalArticlesInternalArticleIdHandler = defineHandler({
  param: v.object({
    internal_article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateInternalArticleRequestSchema,
  response: InternalArticleSchema,
})

export const deleteInternalArticlesInternalArticleIdHandler = defineHandler({
  param: v.object({
    internal_article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedInternalArticleObjectSchema,
})

export const postInternalArticlesInternalArticleIdTagsHandler = defineHandler({
  param: v.object({
    internal_article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the tag to apply, as given by Intercom.'),
      v.metadata({ examples: ['7522907'] }),
    ),
    admin_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
  }),
  response: TagSchema,
})

export const deleteInternalArticlesInternalArticleIdTagsIdHandler = defineHandler({
  param: v.object({
    internal_article_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.string(),
  }),
  query: v.partial(v.object({ admin_id: v.string() })),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TagSchema,
})

export const getInternalArticlesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      folder_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: InternalArticleSearchResponseSchema,
})

export const getFoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [50] }),
      ),
      parent_folder_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.partial(
    v.object({
      type: v.pipe(v.literal('list'), v.metadata({ examples: ['list'] })),
      data: v.pipe(
        v.array(FolderSchema),
        v.description(
          'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
        ),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of folders'),
        v.metadata({ examples: [2] }),
      ),
      pages: PagesLinkSchema,
    }),
  ),
})

export const postFoldersHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    folder: v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the folder'),
        v.metadata({ examples: ['Product Documentation'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the folder'),
          v.metadata({ examples: ['Internal product documentation'] }),
        ),
      ),
      emoji: v.optional(
        v.pipe(
          v.string(),
          v.description('An emoji for the folder'),
          v.metadata({ examples: ['📚'] }),
        ),
      ),
      parent_folder_id: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The ID of the parent folder'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  }),
  response: FolderSchema,
})

export const getFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: FolderSchema,
})

export const putFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    folder: v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the folder'),
          v.metadata({ examples: ['Updated Product Documentation'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the folder'),
          v.metadata({ examples: ['Updated internal product documentation'] }),
        ),
        emoji: v.pipe(
          v.string(),
          v.description('An emoji for the folder'),
          v.metadata({ examples: ['📖'] }),
        ),
        parent_folder_id: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  }),
  response: FolderSchema,
})

export const deleteFoldersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedFolderObjectSchema,
})

export const getIpAllowlistHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: IpAllowlistSchema,
})

export const putIpAllowlistHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: IpAllowlistSchema,
  response: IpAllowlistSchema,
})

export const getCompaniesHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      company_id: v.string(),
      tag_id: v.string(),
      segment_id: v.string(),
      type: v.picklist(['user', 'users']),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 60 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(60),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.union([CompanySchema, CompanyListSchema, CompanyUserListSchema]),
})

export const postCompaniesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateOrUpdateCompanyRequestSchema,
  response: CompanySchema,
})

export const getCompaniesCompanyIdHandler = defineHandler({
  param: v.object({ company_id: v.string() }),
  query: v.partial(
    v.object({
      type: v.picklist(['user', 'users']),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 60 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(60),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.union([CompanySchema, CompanyUserListSchema]),
})

export const putCompaniesCompanyIdHandler = defineHandler({
  param: v.object({ company_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateCompanyRequestSchema,
  response: CompanySchema,
})

export const deleteCompaniesCompanyIdHandler = defineHandler({
  param: v.object({ company_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedCompanyObjectSchema,
})

export const getCompaniesCompanyIdContactsHandler = defineHandler({
  param: v.object({ company_id: v.string() }),
  query: v.partial(
    v.object({
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      include_merge_history: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CompanyAttachedContactsSchema,
})

export const getCompaniesCompanyIdSegmentsHandler = defineHandler({
  param: v.object({ company_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CompanyAttachedSegmentsSchema,
})

export const getCompaniesCompanyIdNotesHandler = defineHandler({
  param: v.object({ company_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order: v.picklist(['asc', 'desc']),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: NoteListSchema,
})

export const postCompaniesCompanyIdNotesHandler = defineHandler({
  param: v.object({ company_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    body: v.pipe(
      v.string(),
      v.description('The text of the note.'),
      v.metadata({ examples: ['New note'] }),
    ),
    admin_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
        ),
        v.metadata({ examples: ['991267583'] }),
      ),
    ),
  }),
  response: NoteSchema,
})

export const postCompaniesSearchHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CompanySearchRequestSchema,
  response: CompanySearchResponseSchema,
})

export const postCompaniesListHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 60 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(60),
      ),
      order: v.picklist(['asc', 'desc']),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CompanyListSchema,
})

export const getCompaniesScrollHandler = defineHandler({
  query: v.partial(v.object({ scroll_param: v.string() })),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CompanyScrollSchema,
})

export const getContactsContactIdCompaniesHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 60 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(60),
        ),
        '50',
      ),
      v.metadata({ examples: [50], default: 50 }),
    ),
    order: v.pipe(
      v.optional(v.picklist(['asc', 'desc']), 'desc'),
      v.metadata({ examples: ['desc'] }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactAttachedCompaniesSchema,
})

export const postContactsContactIdCompaniesHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the company which is given by Intercom'),
      v.metadata({ examples: ['58a430d35458202d41b1e65b'] }),
    ),
  }),
  response: CompanySchema,
})

export const deleteContactsContactIdCompaniesCompanyIdHandler = defineHandler({
  param: v.object({ contact_id: v.string(), company_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CompanySchema,
})

export const getContactsContactIdNotesHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order: v.picklist(['asc', 'desc']),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: NoteListSchema,
})

export const postContactsContactIdNotesHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    body: v.pipe(
      v.string(),
      v.description('The text of the note.'),
      v.metadata({ examples: ['New note'] }),
    ),
    admin_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of a given admin.'),
        v.metadata({ examples: ['123'] }),
      ),
    ),
  }),
  response: NoteSchema,
})

export const getContactsContactIdSegmentsHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactSegmentsSchema,
})

export const getContactsContactIdSubscriptionsHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: SubscriptionTypeListSchema,
})

export const postContactsContactIdSubscriptionsHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the subscription which is given by Intercom'),
      v.metadata({ examples: ['37846'] }),
    ),
    consent_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
        ),
        v.metadata({ examples: ['opt_in'] }),
      ),
    ),
  }),
  response: SubscriptionTypeSchema,
})

export const deleteContactsContactIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ contact_id: v.string(), subscription_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: SubscriptionTypeSchema,
})

export const getContactsContactIdTagsHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TagListSchema,
})

export const postContactsContactIdTagsHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the tag which is given by Intercom'),
      v.metadata({ examples: ['7522907'] }),
    ),
  }),
  response: TagSchema,
})

export const deleteContactsContactIdTagsTagIdHandler = defineHandler({
  param: v.object({ contact_id: v.string(), tag_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TagSchema,
})

export const getContactsDeletedHandler = defineHandler({
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    escape_identity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedContactListSchema,
})

export const getContactsContactIdHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  query: v.object({
    include_merge_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    escape_identity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactSchema,
})

export const putContactsContactIdHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  query: v.object({
    include_merge_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.union([UpdateContactRequestSchema]),
  response: ContactSchema,
})

export const deleteContactsContactIdHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactDeletedSchema,
})

export const postContactsMergeHandler = defineHandler({
  query: v.object({
    include_merge_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: MergeContactsRequestSchema,
  response: ContactSchema,
})

export const postContactsMergePreviewHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: MergePreviewRequestSchema,
  response: MergePreviewResponseSchema,
})

export const postContactsSearchHandler = defineHandler({
  query: v.object({
    include_merge_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    escape_identity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ContactSearchRequestSchema,
  response: ContactListSchema,
})

export const getContactsActivitiesHandler = defineHandler({
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    starting_after: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactActivityListSchema,
})

export const getContactsHandler = defineHandler({
  query: v.object({
    include_merge_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    escape_identity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    starting_after: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactListSchema,
})

export const postContactsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateContactRequestSchema,
  response: ContactSchema,
})

export const getContactsFindByExternalIdExternalIdHandler = defineHandler({
  param: v.object({ external_id: v.string() }),
  query: v.object({
    include_merge_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    escape_identity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactSchema,
})

export const postContactsContactIdArchiveHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactArchivedSchema,
})

export const postContactsContactIdUnarchiveHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactUnarchivedSchema,
})

export const getContactsIdBannersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: BannerListSchema,
})

export const postContactsIdBannersViewIdDismissHandler = defineHandler({
  param: v.object({ id: v.string(), view_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: BannerDismissSchema,
})

export const postContactsContactIdBlockHandler = defineHandler({
  param: v.object({ contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactBlockedSchema,
})

export const getContactsIdMergeHistoriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    cursor: v.optional(v.string()),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    order: v.optional(v.picklist(['asc', 'desc'])),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: MergeHistoryListSchema,
})

export const putContactsBulkHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: BulkUpdateContactsRequestSchema,
  response: ContactsBulkJobSchema,
})

export const postContactsBulkHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: BulkCreateContactsRequestSchema,
  response: ContactsBulkJobSchema,
})

export const postContactsBulkDeleteHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: BulkDeleteContactsRequestSchema,
  response: ContactsBulkJobSchema,
})

export const getContactsBulkIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContactsBulkJobSchema,
})

export const postContentBulkActionsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ContentBulkActionRequestSchema,
  response: ContentBulkActionResponseSchema,
})

export const getContentSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    states: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['published', 'draft'])),
      ),
    ),
    locales: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    tag_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    tag_operator: v.optional(v.picklist(['IN', 'NIN'])),
    any_tag_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    folder_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    folder_entity_type: v.optional(v.literal('folder')),
    content_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'snippet',
            'external_content',
            'file_source_content',
            'internal_article',
            'article',
          ]),
        ),
      ),
    ),
    copilot_state: v.optional(v.picklist(['on', 'off'])),
    fin_service_state: v.optional(v.picklist(['on', 'off'])),
    fin_sales_state: v.optional(v.picklist(['on', 'off'])),
    created_by_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    last_updated_by_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    ),
    created_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    created_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    updated_at_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    updated_at_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContentSearchResponseSchema,
})

export const getContentSnippetsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContentSnippetListSchema,
})

export const postContentSnippetsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ContentSnippetCreateRequestSchema,
  response: ContentSnippetSchema,
})

export const getContentSnippetsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ContentSnippetSchema,
})

export const putContentSnippetsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ContentSnippetUpdateRequestSchema,
  response: ContentSnippetSchema,
})

export const deleteContentSnippetsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const postContentSnippetsContentSnippetIdTagsHandler = defineHandler({
  param: v.object({ content_snippet_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the tag to apply, as given by Intercom.'),
      v.metadata({ examples: ['7522907'] }),
    ),
    admin_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
  }),
  response: TagSchema,
})

export const deleteContentSnippetsContentSnippetIdTagsIdHandler = defineHandler({
  param: v.object({ content_snippet_id: v.string(), id: v.string() }),
  query: v.partial(v.object({ admin_id: v.string() })),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TagSchema,
})

export const getDynamicContentsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(50),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DynamicContentListSchema,
})

export const postDynamicContentsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: DynamicContentCreateRequestSchema,
  response: DynamicContentSchema,
})

export const getDynamicContentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DynamicContentSchema,
})

export const putDynamicContentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: DynamicContentUpdateRequestSchema,
  response: DynamicContentSchema,
})

export const deleteDynamicContentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const postConversationsConversationIdTagsHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the tag which is given by Intercom'),
      v.metadata({ examples: ['7522907'] }),
    ),
    admin_id: v.pipe(
      v.string(),
      v.description('The unique identifier for the admin which is given by Intercom.'),
      v.metadata({ examples: ['780'] }),
    ),
  }),
  response: TagSchema,
})

export const deleteConversationsConversationIdTagsTagIdHandler = defineHandler({
  param: v.object({ conversation_id: v.string(), tag_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    admin_id: v.pipe(
      v.string(),
      v.description('The unique identifier for the admin which is given by Intercom.'),
      v.metadata({ examples: ['123'] }),
    ),
  }),
  response: TagSchema,
})

export const getConversationsHandler = defineHandler({
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(150),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    starting_after: v.optional(v.string()),
    include_monitors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    include_scorecards: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationListSchema,
})

export const postConversationsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateConversationRequestSchema,
  response: MessageSchema,
})

export const getConversationsConversationIdHandler = defineHandler({
  param: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    display_as: v.optional(v.string()),
    include_translations: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_email_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    parts_created_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    parts_created_before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    include_monitors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    include_scorecards: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationSchema,
})

export const putConversationsConversationIdHandler = defineHandler({
  param: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ display_as: v.string() })),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateConversationRequestSchema,
  response: ConversationSchema,
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      retain_metrics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationDeletedSchema,
})

export const postConversationsSearchHandler = defineHandler({
  query: v.object({
    include_monitors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    include_scorecards: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: SearchRequestSchema,
  response: ConversationListSchema,
})

export const postConversationsConversationIdReplyHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ReplyConversationRequestSchema,
  response: ConversationSchema,
})

export const postConversationsConversationIdPartsHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.union([
    CloseConversationRequestSchema,
    SnoozeConversationRequestSchema,
    OpenConversationRequestSchema,
    AssignConversationRequestSchema,
  ]),
  response: ConversationSchema,
})

export const postConversationsConversationIdCustomersHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: AttachContactToConversationRequestSchema,
  response: ConversationParticipantsResponseSchema,
})

export const deleteConversationsConversationIdCustomersContactIdHandler = defineHandler({
  param: v.object({ conversation_id: v.string(), contact_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: DetachContactFromConversationRequestSchema,
  response: ConversationParticipantsResponseSchema,
})

export const getConversationsIdHandlingEventsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: HandlingEventListSchema,
})

export const getConversationsIdHitlEventsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: HitlEventListSchema,
})

export const getConversationsIdSideConversationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(50),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: SideConversationListSchema,
})

export const postConversationsConversationIdRatingHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: RateConversationRequestSchema,
  response: RatedConversationSchema,
})

export const postConversationsRedactHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: RedactConversationRequestSchema,
  response: ConversationSchema,
})

export const postConversationsIdMergeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: MergeConversationsRequestSchema,
  response: ConversationSchema,
})

export const postConversationsConversationIdConvertHandler = defineHandler({
  param: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ConvertConversationToTicketRequestSchema,
  response: TicketSchema,
})

export const getConversationsDeletedHandler = defineHandler({
  query: v.object({
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 60 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(60),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    order: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedConversationListSchema,
})

export const postConversationsStreamTokenHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateConversationStreamTokenRequestSchema,
  response: ConversationStreamTokenSchema,
})

export const deleteConversationsStreamTokenHandler = defineHandler({
  query: v.object({ external_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const getConversationsAttributesHandler = defineHandler({
  query: v.partial(
    v.object({
      include_archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationAttributeListSchema,
})

export const postConversationsAttributesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateConversationAttributeRequestSchema,
  response: ConversationAttributeSchema,
})

export const getConversationsAttributesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationAttributeSchema,
})

export const putConversationsAttributesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateConversationAttributeRequestSchema,
  response: ConversationAttributeSchema,
})

export const deleteConversationsAttributesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationAttributeSchema,
})

export const postConversationsAttributesIdOptionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateConversationAttributeOptionRequestSchema,
  response: ConversationAttributeSchema,
})

export const putConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    option_id: v.string(),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateConversationAttributeOptionRequestSchema,
  response: ConversationAttributeSchema,
})

export const deleteConversationsAttributesIdOptionsOptionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    option_id: v.string(),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationAttributeSchema,
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: v.object({ custom_object_type_identifier: v.string() }),
  query: v.partial(
    v.object({
      references_contact_id: v.string(),
      references_conversation_id: v.string(),
      external_id: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 150 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(150),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.union([
    CustomObjectInstancesPaginatedListSchema,
    CustomObjectInstanceSchema,
    CustomObjectInstanceNotFoundSchema,
  ]),
})

export const postCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: v.object({ custom_object_type_identifier: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateOrUpdateCustomObjectInstanceRequestSchema,
  response: CustomObjectInstanceSchema,
})

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierHandler = defineHandler({
  param: v.object({ custom_object_type_identifier: v.string() }),
  query: v.object({
    external_id: v.pipe(
      v.object({ external_id: v.string() }),
      v.description(
        'The unique identifier for the instance in the external system it originated from.',
      ),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CustomObjectInstanceDeletedSchema,
})

export const getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: v.object({
      custom_object_type_identifier: v.string(),
      custom_object_instance_id: v.string(),
    }),
    header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
    response: v.union([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema]),
  })

export const deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceIdHandler =
  defineHandler({
    param: v.object({
      custom_object_type_identifier: v.string(),
      custom_object_instance_id: v.string(),
    }),
    header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
    response: CustomObjectInstanceDeletedSchema,
  })

export const getDataAttributesHandler = defineHandler({
  query: v.partial(
    v.object({
      model: v.picklist(['contact', 'company']),
      include_archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataAttributeListSchema,
})

export const postDataAttributesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateDataAttributeRequestSchema,
  response: DataAttributeSchema,
})

export const putDataAttributesDataAttributeIdHandler = defineHandler({
  param: v.object({
    data_attribute_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateDataAttributeRequestSchema,
  response: DataAttributeSchema,
})

export const getDataConnectorsHandler = defineHandler({
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    starting_after: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataConnectorListSchema,
})

export const postDataConnectorsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateDataConnectorRequestSchema,
  response: DataConnectorDetailSchema,
})

export const getDataConnectorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ state_version: v.optional(v.picklist(['draft', 'live']), 'live') }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataConnectorDetailSchema,
})

export const deleteDataConnectorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedDataConnectorObjectSchema,
})

export const patchDataConnectorsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateDataConnectorRequestSchema,
  response: DataConnectorDetailSchema,
})

export const getDataConnectorsDataConnectorIdExecutionResultsHandler = defineHandler({
  param: v.object({ data_connector_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })) }),
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(30),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    starting_after: v.optional(v.string()),
    success: v.optional(v.picklist(['true', 'false'])),
    error_type: v.optional(
      v.picklist([
        'request_configuration_error',
        'faraday_error',
        '3rd_party_error',
        'response_mapping_error',
        'token_refresh_error',
        'fin_action_response_formatting_error',
        'fin_action_identity_verification_error',
        'email_verification_error',
        'non_fin_standalone_action_identity_verification_error',
        'request_validation_error',
        'client_side_action_error',
        'code_block_transformation_error',
        'otp_preview_not_supported_error',
      ]),
    ),
    start_ts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    end_ts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    include_bodies: v.optional(v.picklist(['true', 'false'])),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataConnectorExecutionResultListSchema,
})

export const getDataConnectorsDataConnectorIdExecutionResultsIdHandler = defineHandler({
  param: v.object({
    data_connector_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['99001'] })),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataConnectorExecutionResultSchema,
})

export const getDataConnectorsIdVersionsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })) }),
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    starting_after: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataConnectorVersionListSchema,
})

export const getDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    version_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [9821] }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DataConnectorVersionSchema,
})

export const patchDataConnectorsIdVersionsVersionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    version_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [9821] }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateDataConnectorVersionRequestSchema,
  response: DataConnectorVersionSchema,
})

export const getEventsHandler = defineHandler({
  query: v.object({
    filter: v.union([
      v.strictObject({ user_id: v.string() }),
      v.strictObject({ intercom_user_id: v.string() }),
      v.strictObject({ email: v.string() }),
      v.strictObject({ anonymous_id: v.string() }),
    ]),
    type: v.picklist(['user', 'lead']),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    summary: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.union([DataEventListSchema, DataEventSummarySchema]),
})

export const postEventsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateDataEventRequestSchema,
})

export const postEventsSummariesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateDataEventSummariesRequestSchema,
})

export const getJobsStatusJobIdHandler = defineHandler({
  param: v.object({ job_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: JobsSchema,
})

export const postMessagesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateMessageRequestSchema,
  response: MessageSchema,
})

export const getMessagesWhatsappStatusHandler = defineHandler({
  query: v.object({ message_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: WhatsappMessageStatusSchema,
})

export const getMessagesStatusHandler = defineHandler({
  query: v.object({
    ruleset_id: v.string(),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    starting_after: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: WhatsappMessageStatusListSchema,
})

export const getNewsNewsItemsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(20),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: PaginatedResponseSchema,
})

export const postNewsNewsItemsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: NewsItemRequestSchema,
  response: NewsItemSchema,
})

export const getNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: v.object({
    news_item_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: NewsItemSchema,
})

export const putNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: v.object({
    news_item_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateNewsItemRequestSchema,
  response: NewsItemSchema,
})

export const deleteNewsNewsItemsNewsItemIdHandler = defineHandler({
  param: v.object({
    news_item_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedObjectSchema,
})

export const getNewsNewsfeedsNewsfeedIdItemsHandler = defineHandler({
  param: v.object({ newsfeed_id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(20),
        ),
        '20',
      ),
      v.metadata({ examples: [20], default: 20 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: PaginatedResponseSchema,
})

export const getNewsNewsfeedsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(20),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: PaginatedResponseSchema,
})

export const getNewsNewsfeedsNewsfeedIdHandler = defineHandler({
  param: v.object({ newsfeed_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: NewsfeedSchema,
})

export const getNotesNoteIdHandler = defineHandler({
  param: v.object({ note_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: NoteSchema,
})

export const deleteNotesNoteIdHandler = defineHandler({
  param: v.object({ note_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: DeletedNoteObjectSchema,
})

export const getSegmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      include_count: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      type: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: SegmentListSchema,
})

export const getSegmentsSegmentIdHandler = defineHandler({
  param: v.object({ segment_id: v.string() }),
  query: v.partial(
    v.object({
      include_count: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: SegmentSchema,
})

export const getSubscriptionTypesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: SubscriptionTypeListSchema,
})

export const getSubscriptionTypesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: SubscriptionTypeSchema,
})

export const postPhoneCallRedirectsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreatePhoneSwitchRequestSchema,
  response: PhoneSwitchSchema,
})

export const getCallsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(25),
      ),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CallListSchema,
})

export const getCallsCallIdHandler = defineHandler({
  param: v.object({ call_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: CallSchema,
})

export const getCallsCallIdRecordingHandler = defineHandler({
  param: v.object({ call_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const getCallsIdTranscriptHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.array(CallTranscriptTurnSchema),
})

export const postCallsSearchHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    conversation_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(20)),
      v.description('A list of conversation ids to fetch calls for. Maximum 20.'),
    ),
  }),
  response: v.partial(
    v.object({
      type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
      data: v.array(
        v.intersect([
          CallSchema,
          v.partial(
            v.object({
              transcript: v.pipe(
                v.array(v.any()),
                v.description('The call transcript if available, otherwise an empty array.'),
              ),
              transcript_status: v.pipe(
                v.nullable(v.string()),
                v.description('The status of the transcript if available.'),
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
})

export const getTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      taggable_type: v.picklist(['user', 'company']),
      taggable_id: v.string(),
      user_id: v.string(),
      email: v.string(),
      company_id: v.string(),
      name: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.union([TagListSchema, TagBasicSchema]),
})

export const postTagsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.union([
    CreateOrUpdateTagRequestSchema,
    TagCompanyRequestSchema,
    UntagCompanyRequestSchema,
    TagMultipleUsersRequestSchema,
  ]),
  response: TagCreateResponseSchema,
})

export const getTagsTagIdHandler = defineHandler({
  param: v.object({ tag_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TagBasicSchema,
})

export const deleteTagsTagIdHandler = defineHandler({
  param: v.object({ tag_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
})

export const getTeamsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TeamListSchema,
})

export const getTeamsTeamIdHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TeamSchema,
})

export const getTeamsTeamIdMetricsHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  query: v.object({
    idle_threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1800',
      ),
      v.metadata({ examples: [1800], default: 1800 }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TeamMetricListSchema,
})

export const getTicketStatesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TicketStateListSchema,
})

export const postTicketTypesTicketTypeIdAttributesHandler = defineHandler({
  param: v.object({ ticket_type_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateTicketTypeAttributeRequestSchema,
  response: TicketTypeAttributeSchema,
})

export const putTicketTypesTicketTypeIdAttributesAttributeIdHandler = defineHandler({
  param: v.object({ ticket_type_id: v.string(), attribute_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateTicketTypeAttributeRequestSchema,
  response: TicketTypeAttributeSchema,
})

export const getTicketTypesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TicketTypeListSchema,
})

export const postTicketTypesHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateTicketTypeRequestSchema,
  response: TicketTypeSchema,
})

export const getTicketTypesTicketTypeIdHandler = defineHandler({
  param: v.object({ ticket_type_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TicketTypeSchema,
})

export const putTicketTypesTicketTypeIdHandler = defineHandler({
  param: v.object({ ticket_type_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateTicketTypeRequestSchema,
  response: TicketTypeSchema,
})

export const postTicketsTicketIdReplyHandler = defineHandler({
  param: v.object({
    ticket_id: v.pipe(
      v.string(),
      v.description(
        'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
      ),
      v.metadata({ examples: ['123'] }),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.union([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema]),
  response: TicketReplySchema,
})

export const postTicketsTicketIdTagsHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the tag which is given by Intercom'),
      v.metadata({ examples: ['7522907'] }),
    ),
    admin_id: v.pipe(
      v.string(),
      v.description('The unique identifier for the admin which is given by Intercom.'),
      v.metadata({ examples: ['780'] }),
    ),
  }),
  response: TagSchema,
})

export const deleteTicketsTicketIdTagsTagIdHandler = defineHandler({
  param: v.object({ ticket_id: v.string(), tag_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    admin_id: v.pipe(
      v.string(),
      v.description('The unique identifier for the admin which is given by Intercom.'),
      v.metadata({ examples: ['123'] }),
    ),
  }),
  response: TagSchema,
})

export const postTicketsTicketIdLinkedConversationsHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: v.object({
    conversation_id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
      ),
      v.metadata({ examples: ['204'] }),
    ),
  }),
  response: ConversationSchema,
})

export const deleteTicketsTicketIdLinkedConversationsIdHandler = defineHandler({
  param: v.object({ ticket_id: v.string(), id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: ConversationSchema,
})

export const postTicketsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateTicketRequestSchema,
  response: TicketSchema,
})

export const postTicketsEnqueueHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: CreateTicketRequestSchema,
  response: JobsSchema,
})

export const getTicketsTicketIdHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TicketSchema,
})

export const putTicketsTicketIdHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateTicketRequestSchema,
  response: TicketSchema,
})

export const deleteTicketsTicketIdHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: TicketDeletedSchema,
})

export const postTicketsTicketIdChangeTypeHandler = defineHandler({
  param: v.object({ ticket_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ChangeTicketTypeRequestSchema,
  response: TicketSchema,
})

export const postTicketsSearchHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: SearchRequestSchema,
  response: TicketListSchema,
})

export const getVisitorsHandler = defineHandler({
  query: v.object({ user_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: VisitorSchema,
})

export const putVisitorsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: UpdateVisitorRequestSchema,
  response: VisitorSchema,
})

export const postVisitorsConvertHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: ConvertVisitorRequestSchema,
  response: ContactSchema,
})

export const getBrandsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: BrandListSchema,
})

export const getBrandsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: BrandSchema,
})

export const getEmailsHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: EmailListSchema,
})

export const getEmailsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: EmailSettingSchema,
})

export const postFinVoiceRegisterHandler = defineHandler({
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  json: RegisterFinVoiceCallRequestSchema,
  response: AiCallResponseSchema,
})

export const getFinVoiceCollectIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AiCallResponseSchema,
})

export const getFinVoiceExternalIdExternalIdHandler = defineHandler({
  param: v.object({ external_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AiCallResponseSchema,
})

export const getFinVoicePhoneNumberPhoneNumberHandler = defineHandler({
  param: v.object({ phone_number: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: AiCallResponseSchema,
})

export const getFinVoiceConversationConversationIdHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  header: v.partial(v.object({ 'intercom-version': IntercomVersionSchema })),
  response: v.array(AiCallResponseSchema),
})
