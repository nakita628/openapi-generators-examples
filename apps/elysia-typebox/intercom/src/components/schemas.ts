import { t } from 'elysia'

export const OfficeHoursTimeIntervalSchema = t.Object(
  {
    start_minute: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 540,
        description:
          'Minute the interval starts. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
      }),
    ),
    end_minute: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1020,
        description:
          'Minute the interval ends. For schedules, offset from the start of the week (Monday 00:00 = 0); for exceptions, offset from midnight on `exception_date`.',
      }),
    ),
    day_of_week: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'Derived day of the week the interval falls on (0 = Monday … 6 = Sunday). For exceptions, this is derived from `exception_date`. It is returned in responses only; a request that includes it is rejected with a 400 error.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Office Hours Time Interval',
    description:
      "A single open interval. For schedules, `start_minute` and `end_minute` are minute offsets from the start of the week (Monday 00:00 = 0), in the range 0 to 10080. For exceptions, they are minute offsets from midnight on `exception_date`, in the range 0 to 1440.\n\nIn requests, `start_minute` and `end_minute` must be multiples of 15. The one exception is a schedule's whole-week interval, `0` to `10079`, which makes the schedule open 24/7. A request interval can contain only `start_minute` and `end_minute`; any other field, including the read-only `day_of_week`, is rejected with a 400 error.\n",
  },
)

export const OfficeHoursScheduleSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'office_hours_schedule',
        description: 'The type of the object - always `office_hours_schedule`.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '123',
        description: 'The unique identifier for the office hours schedule.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Standard Support Hours',
        description: 'The name of the office hours schedule.',
      }),
    ),
    time_zone_name: t.Optional(
      t.String({
        example: 'America/New_York',
        description: "The IANA time zone the schedule's hours are evaluated in.",
      }),
    ),
    time_intervals: t.Optional(
      t.Array(OfficeHoursTimeIntervalSchema, {
        description: 'The open intervals that make up the weekly schedule.',
      }),
    ),
    twenty_four_seven: t.Optional(
      t.Boolean({ example: false, description: 'Whether the schedule is open 24/7.' }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1717200000,
        description: 'The time the schedule was created as a Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1717200000,
        description: 'The time the schedule was last updated as a Unix timestamp.',
      }),
    ),
  },
  {
    title: 'Office Hours Schedule',
    description:
      'An office hours schedule defines the recurring weekly hours during which the workspace is open.',
  },
)

export const OfficeHoursScheduleListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'office_hours_schedule.list',
        description: 'The type of the object - always `office_hours_schedule.list`.',
      }),
    ),
    data: t.Optional(
      t.Array(OfficeHoursScheduleSchema, { description: 'An array of office hours schedules.' }),
    ),
  },
  { title: 'Office Hours Schedule List', description: 'A list of office hours schedules.' },
)

export const CreateOfficeHoursScheduleRequestSchema = t.Object(
  {
    name: t.String({
      example: 'Standard Support Hours',
      description:
        "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
    }),
    time_zone_name: t.Optional(
      t.String({
        example: 'America/New_York',
        description:
          "The IANA time zone the schedule's hours are evaluated in. Optional; defaults to the workspace's time zone.",
      }),
    ),
    time_intervals: t.Array(OfficeHoursTimeIntervalSchema, {
      description:
        "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
    }),
  },
  {
    title: 'Create Office Hours Schedule Request',
    description:
      'The request payload for creating an office hours schedule. Any other field, apart from `id`, is rejected with a 400 error.',
  },
)

export const UpdateOfficeHoursScheduleRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Extended Support Hours',
        description:
          "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
      }),
    ),
    time_zone_name: t.Optional(
      t.String({
        example: 'America/New_York',
        description: "The IANA time zone the schedule's hours are evaluated in.",
      }),
    ),
    time_intervals: t.Optional(
      t.Array(OfficeHoursTimeIntervalSchema, {
        description:
          "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
      }),
    ),
  },
  {
    title: 'Update Office Hours Schedule Request',
    description:
      'The request payload for updating an office hours schedule. Only the provided fields are updated. Any other field, apart from `id`, is rejected with a 400 error.',
  },
)

export const OfficeHoursExceptionSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'office_hours_exception',
        description: 'The type of the object - always `office_hours_exception`.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '456',
        description: 'The unique identifier for the office hours exception.',
      }),
    ),
    office_hours_schedule_id: t.Optional(
      t.String({
        example: '123',
        description: 'The unique identifier for the schedule this exception belongs to.',
      }),
    ),
    exception_date: t.Optional(
      t.Date({
        example: '2026-12-25',
        description: 'The date the exception applies to, in `YYYY-MM-DD` format.',
      }),
    ),
    exception_type: t.Optional(
      t.UnionEnum(['closed', 'custom_hours'], {
        example: 'closed',
        description:
          '`closed` means the workspace is closed all day; `custom_hours` replaces the regular hours with `time_intervals`.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Christmas Day', description: 'An optional name for the exception.' }),
        t.Null(),
      ]),
    ),
    time_intervals: t.Optional(
      t.Union([
        t.Array(OfficeHoursTimeIntervalSchema, {
          description:
            'The open intervals for the exception date. `null` when `exception_type` is `closed`.',
        }),
        t.Null(),
      ]),
    ),
    recurring_annually: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the exception repeats every year on the same date.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1717200000,
        description: 'The time the exception was created as a Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1717200000,
        description: 'The time the exception was last updated as a Unix timestamp.',
      }),
    ),
  },
  {
    title: 'Office Hours Exception',
    description:
      "An exception overrides a schedule's regular hours on a specific date, such as a public holiday.",
  },
)

export const OfficeHoursExceptionListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'office_hours_exception.list',
        description: 'The type of the object - always `office_hours_exception.list`.',
      }),
    ),
    data: t.Optional(
      t.Array(OfficeHoursExceptionSchema, { description: 'An array of office hours exceptions.' }),
    ),
  },
  { title: 'Office Hours Exception List', description: 'A list of office hours exceptions.' },
)

export const CreateOfficeHoursExceptionRequestSchema = t.Object(
  {
    exception_date: t.Date({
      example: '2026-12-25',
      description:
        'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
    }),
    exception_type: t.UnionEnum(['closed', 'custom_hours'], {
      example: 'closed',
      description: 'The type of exception.',
      default: undefined,
    }),
    name: t.Optional(
      t.String({ example: 'Christmas Day', description: 'An optional name for the exception.' }),
    ),
    time_intervals: t.Optional(
      t.Union([
        t.Array(OfficeHoursTimeIntervalSchema, {
          description:
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        }),
        t.Null(),
      ]),
    ),
    recurring_annually: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the exception repeats every year on the same date.',
      }),
    ),
  },
  {
    title: 'Create Office Hours Exception Request',
    description:
      'The request payload for creating an office hours exception. Omit `time_intervals` when `exception_type` is `closed`. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  },
)

export const UpdateOfficeHoursExceptionRequestSchema = t.Object(
  {
    exception_date: t.Optional(
      t.Date({
        example: '2026-12-25',
        description:
          'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
      }),
    ),
    exception_type: t.Optional(
      t.UnionEnum(['closed', 'custom_hours'], {
        example: 'custom_hours',
        description: 'The type of exception.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Christmas Day (reduced hours)',
        description: 'An optional name for the exception.',
      }),
    ),
    time_intervals: t.Optional(
      t.Union([
        t.Array(OfficeHoursTimeIntervalSchema, {
          description:
            "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
        }),
        t.Null(),
      ]),
    ),
    recurring_annually: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the exception repeats every year on the same date.',
      }),
    ),
  },
  {
    title: 'Update Office Hours Exception Request',
    description:
      'The request payload for updating an office hours exception. Only the provided fields are updated. Any other field, apart from `id` and `office_hours_schedule_id`, is rejected with a 400 error.',
  },
)

export const DatetimeSchema = t.Union([
  t.Date({ title: 'string', description: 'A date and time following the ISO8601 notation.' }),
  t.Integer({
    maximum: 9007199254740991,
    title: 'integer',
    description: 'A date and time as UNIX timestamp notation.',
  }),
])

export const ActivityLogMetadataSchema = t.Union([
  t.Object(
    {
      sign_in_method: t.Optional(
        t.Union([
          t.String({ example: 'email_password', description: 'The way the admin signed in.' }),
          t.Null(),
        ]),
      ),
      external_id: t.Optional(
        t.Union([
          t.String({
            example: 'f3b87a2e09d514c6c2e79b9a',
            description: 'The unique identifier for the contact which is provided by the Client.',
          }),
          t.Null(),
        ]),
      ),
      away_mode: t.Optional(
        t.Union([
          t.Boolean({
            example: true,
            description:
              'The away mode status which is set to true when away and false when returned.',
          }),
          t.Null(),
        ]),
      ),
      away_status_reason: t.Optional(
        t.Union([
          t.String({ example: '😌 On a break', description: 'The reason the Admin is away.' }),
          t.Null(),
        ]),
      ),
      reassign_conversations: t.Optional(
        t.Union([
          t.Boolean({
            example: false,
            description: 'Indicates if conversations should be reassigned while an Admin is away.',
          }),
          t.Null(),
        ]),
      ),
      source: t.Optional(
        t.Union([
          t.String({
            example: 'admin update from web - Admin id: 93',
            description: 'The action that initiated the status change.',
          }),
          t.Null(),
        ]),
      ),
      auto_changed: t.Optional(
        t.Union([
          t.String({
            example: false,
            description: 'Indicates if the status was changed automatically or manually.',
          }),
          t.Null(),
        ]),
      ),
      update_by: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 93,
            description: 'The ID of the Admin who initiated the activity.',
          }),
          t.Null(),
        ]),
      ),
      update_by_name: t.Optional(
        t.Union([
          t.String({
            example: 'Joe Example',
            description: 'The name of the Admin who initiated the activity.',
          }),
          t.Null(),
        ]),
      ),
      previous_state: t.Optional(
        t.Union([
          t.String({
            example: 'idle',
            description:
              'The state before the change. `idle` or `occupied` for an occupancy change, and null when the Admin had not been classified yet; `enabled` or `disabled` for an IP allowlist change.',
          }),
          t.Null(),
        ]),
      ),
      new_state: t.Optional(
        t.Union([
          t.String({
            example: 'occupied',
            description:
              'The state after the change. `idle` or `occupied` for an occupancy change; `enabled` or `disabled` for an IP allowlist change.',
          }),
          t.Null(),
        ]),
      ),
      threshold_minutes: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 15,
            description: 'The inactivity window, in minutes, used to classify the Admin.',
          }),
          t.Null(),
        ]),
      ),
      last_activity_at: t.Optional(
        t.Union([
          t.Integer({
            format: 'date-time',
            maximum: 9007199254740991,
            example: 1671028894,
            description: "The time of the Admin's last recorded activity.",
          }),
          t.Null(),
        ]),
      ),
      auto: t.Optional(
        t.Union([
          t.Boolean({
            example: true,
            description:
              'Indicates the state was derived automatically rather than set by an Admin.',
          }),
          t.Null(),
        ]),
      ),
      setting_type: t.Optional(
        t.Union([
          t.String({
            example: 'teammate_occupancy',
            description:
              'The group of workspace settings the change belongs to, for example `teammate_occupancy` or `automatic_away_mode`.',
          }),
          t.Null(),
        ]),
      ),
      changes: t.Optional(
        t.Union([
          t.Record(
            t.String(),
            t.Object({ before: t.Optional(t.Unknown()), after: t.Optional(t.Unknown()) }),
            {
              example: { occupancy_window_minutes: { before: 15, after: 30 } },
              description:
                'The settings altered by the change, keyed by setting name. Only settings whose value actually moved are included, so an unchanged setting is absent rather than present with equal values.',
            },
          ),
          t.Null(),
        ]),
      ),
      conversation_assignment_limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 15,
            description: 'The conversation assignment limit value for an admin.',
          }),
          t.Null(),
        ]),
      ),
      ticket_assignment_limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 20,
            description: 'The ticket assignment limit value for an admin.',
          }),
          t.Null(),
        ]),
      ),
      team: t.Optional(
        t.Union([
          t.Object(
            {
              id: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 123,
                  description: 'The ID of the team.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Support Team', description: 'The name of the team.' }),
              ),
            },
            { description: 'Details about the team whose assignment limit was changed.' },
          ),
          t.Null(),
        ]),
      ),
      team_assignment_limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 50,
            description: 'The team assignment limit value (null if limit was removed).',
          }),
          t.Null(),
        ]),
      ),
      enabled: t.Optional(
        t.Union([
          t.Boolean({
            example: true,
            description: 'Indicates if the setting is enabled or disabled.',
          }),
          t.Null(),
        ]),
      ),
      mode: t.Optional(
        t.Union([
          t.String({
            example: 'when_away_only',
            description: 'The mode of the setting (e.g., when_away_only, when_away_and_reassign).',
          }),
          t.Null(),
        ]),
      ),
      consent_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 149673,
            description: 'The ID of the impersonation consent.',
          }),
          t.Null(),
        ]),
      ),
      expired_at: t.Optional(
        t.Union([
          t.Date({
            example: '2025-12-04T09:31:57.000Z',
            description: 'The timestamp when the impersonation consent expires.',
          }),
          t.Null(),
        ]),
      ),
      before: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'The state of settings or values before the change. Structure varies by activity type.',
            },
          ),
          t.Null(),
        ]),
      ),
      after: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'The state of settings or values after the change. Structure varies by activity type.',
            },
          ),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Activity Log Metadata',
      description: 'Additional data provided about Admin activity.',
    },
  ),
  t.Null(),
])

export const ActivityLogSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({
          example: 'admin_activity_log_event',
          description:
            "String representing the object's type. Always has the value `admin_activity_log_event`.",
        }),
      ),
      id: t.Optional(t.String({ example: '6', description: 'The id representing the activity.' })),
      performed_by: t.Optional(
        t.Union([
          t.Object(
            {
              type: t.Optional(
                t.String({
                  example: 'admin',
                  description:
                    "String representing the object's type. Always has the value `admin`.",
                }),
              ),
              id: t.Optional(
                t.String({ example: '1295', description: 'The id representing the admin.' }),
              ),
              email: t.Optional(
                t.String({ example: 'john@example.com', description: 'The email of the admin.' }),
              ),
              ip: t.Optional(
                t.String({
                  example: '198.51.100.255',
                  description: 'The IP address of the admin.',
                }),
              ),
            },
            {
              description:
                "Details about the Admin involved in the activity. `null` when the admin who performed the activity isn't available.",
            },
          ),
          t.Null(),
        ]),
      ),
      metadata: t.Optional(ActivityLogMetadataSchema),
      created_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1671028894,
          description: 'The time the activity was created.',
        }),
      ),
      activity_type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { example: 'app_name_change', default: undefined },
        ),
      ),
      activity_description: t.Optional(
        t.Union([
          t.String({
            example: 'Admin updated the app\'s name to "My App".',
            description:
              "A sentence or two describing the activity. `null` when the admin who performed the activity isn't available.",
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Activity Log', description: 'Activities performed by Admins.' },
  ),
  t.Null(),
])

export const ActivityLogEventTypeListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'activity_log_event_type.list',
        description:
          "String representing the object's type. Always has the value `activity_log_event_type.list`.",
      }),
    ),
    event_types: t.Optional(
      t.Array(t.String(), {
        example: ['admin_login_success', 'admin_logout', 'app_name_change'],
        description: 'An array of activity log event type strings.',
      }),
    ),
  },
  { title: 'Activity Log Event Types', description: 'A list of all activity log event types.' },
)

export const PagesLinkSchema = t.Object(
  {
    type: t.Optional(t.Literal('pages', { example: 'pages' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    next: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description:
            'A link to the next page of results. Omitted or `null` on the last page, depending on the list. Some lists never include `next` or `prev`, so compare `page` with `total_pages` to tell whether more pages remain.',
        }),
        t.Null(),
      ]),
    ),
    prev: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description: 'A link to the previous page of results. Omitted on the first page.',
        }),
        t.Null(),
      ]),
    ),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 50 })),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  {
    title: 'Pagination Object',
    description:
      'The majority of list resources in the API are paginated to allow clients to traverse data over multiple requests.\n\nTheir responses are likely to contain a pages object that hosts pagination links which a client can use to paginate through the data without having to construct a query. The link relations for the pages field are as follows.\n',
  },
)

export const ActivityLogListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'activity_log.list',
        description:
          "String representing the object's type. Always has the value `activity_log.list`.",
      }),
    ),
    pages: t.Optional(PagesLinkSchema),
    activity_logs: t.Optional(
      t.Array(ActivityLogSchema, { description: 'An array of activity logs' }),
    ),
  },
  { title: 'Paginated Response', description: 'A paginated list of activity logs.' },
)

export const AddressableListSchema = t.Object(
  {
    type: t.Optional(
      t.String({ format: 'uri', example: 'note', description: 'The addressable object type' }),
    ),
    id: t.Optional(t.String({ example: '123', description: 'The id of the addressable object' })),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: '/contacts/5ba682d23d7cf92bef87bfd4/notes',
        description: 'Url to get more company resources for this contact',
      }),
    ),
  },
  {
    title: 'Addressable List',
    description: 'A list used to access other resources from a parent model.',
  },
)

export const TeamPriorityLevelSchema = t.Union([
  t.Object(
    {
      primary_team_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [814865],
            description: 'The primary team ids for the team',
          }),
          t.Null(),
        ]),
      ),
      secondary_team_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [493881],
            description: 'The secondary team ids for the team',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Team Priority Level', description: 'Admin priority levels for teams' },
  ),
  t.Null(),
])

export const AdminSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({
          example: 'admin',
          description: "String representing the object's type. Always has the value `admin`.",
        }),
      ),
      id: t.Optional(t.String({ example: '1295', description: 'The id representing the admin.' })),
      name: t.Optional(t.String({ example: 'Joe Example', description: 'The name of the admin.' })),
      email: t.Optional(
        t.String({ example: 'jdoe@example.com', description: 'The email of the admin.' }),
      ),
      job_title: t.Optional(
        t.String({ example: 'Associate', description: 'The job title of the admin.' }),
      ),
      away_mode_enabled: t.Optional(
        t.Boolean({
          example: false,
          description: 'Identifies if this admin is currently set in away mode.',
        }),
      ),
      away_mode_reassign: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
        }),
      ),
      away_status_reason_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 12345,
            description:
              'The unique identifier of the away status reason. Not returned by List all admins.',
          }),
          t.Null(),
        ]),
      ),
      has_inbox_seat: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
        }),
      ),
      team_ids: t.Optional(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [814865],
          description:
            'The ids of the teams the admin belongs to. When the workspace has a default team, its id is the last item.',
        }),
      ),
      avatar: t.Optional(
        t.Union([
          t.Object(
            {
              type: t.Optional(
                t.String({
                  example: 'avatar',
                  description: 'Value is `avatar`. Returned by List all admins only.',
                }),
              ),
              image_url: t.Optional(
                t.Union([
                  t.String({
                    format: 'uri',
                    example: 'https://picsum.photos/200/300',
                    description: 'The URL of the avatar image.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                "The teammate's avatar image. On List all admins it is only included when `display_avatar` is `true`. Elsewhere it is left out when the teammate has neither an uploaded avatar nor a gravatar.",
            },
          ),
          t.Null(),
        ]),
      ),
      team_priority_level: t.Optional(TeamPriorityLevelSchema),
      role: t.Optional(
        t.Union([
          t.Object(
            {
              type: t.Optional(
                t.String({
                  example: 'role',
                  description:
                    "String representing the object's type. Always has the value `role`.",
                }),
              ),
              id: t.Optional(t.String({ example: '1', description: 'The id of the role.' })),
              name: t.Optional(
                t.String({ example: 'Support Agent', description: 'The name of the role.' }),
              ),
            },
            {
              description:
                'The role assigned to this admin. Only present if the admin has a role assigned.',
            },
          ),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Admin',
      description: 'Admins are teammate accounts that have access to a workspace.',
    },
  ),
  t.Null(),
])

export const AdminListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'admin.list',
        description: "String representing the object's type. Always has the value `admin.list`.",
      }),
    ),
    admins: t.Optional(
      t.Array(AdminSchema, { description: 'A list of admins associated with a given workspace.' }),
    ),
  },
  { title: 'Admins', description: 'A list of admins associated with a given workspace.' },
)

export const AdminPriorityLevelSchema = t.Union([
  t.Object(
    {
      primary_admin_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [493881],
            description: 'The primary admin ids for the team',
          }),
          t.Null(),
        ]),
      ),
      secondary_admin_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [814865],
            description: 'The secondary admin ids for the team',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Admin Priority Level', description: 'Admin priority levels for the team' },
  ),
  t.Null(),
])

export const QuickReplyOptionSchema = t.Object(
  {
    text: t.String({ description: 'The text to display in this quick reply option.' }),
    uuid: t.String({
      format: 'uuid',
      description:
        'A unique identifier for this quick reply option. This value will be available within the metadata of the comment conversation part that is created when a user clicks on this reply option.',
    }),
  },
  { title: 'Quick Reply Option' },
)

export const ConversationAttachmentFilesSchema = t.Object(
  {
    content_type: t.Optional(
      t.String({ example: 'application/json', description: 'The content type of the file' }),
    ),
    data: t.Optional(
      t.String({ example: 'ewogICJ0ZXN0IjogMQp9', description: 'The base64 encoded file data.' }),
    ),
    name: t.Optional(t.String({ example: 'test.json', description: 'The name of the file.' })),
  },
  {
    title: 'Conversation attachment files',
    description: 'Properties of the attachment files in a conversation part',
  },
)

export const AdminReplyConversationRequestSchema = t.Object(
  {
    message_type: t.UnionEnum(['comment', 'note', 'quick_reply'], {
      example: 'comment',
      default: undefined,
    }),
    type: t.Literal('admin', { example: 'admin' }),
    body: t.Optional(
      t.String({
        example: 'Hello there!',
        description:
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
      }),
    ),
    admin_id: t.String({
      example: '3156780',
      description: 'The id of the admin who is authoring the comment.',
    }),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1590000000,
        description:
          'The time the reply was created. If not provided, the current time will be used.',
      }),
    ),
    reply_options: t.Optional(
      t.Array(QuickReplyOptionSchema, {
        title: 'Quick Reply Options',
        description:
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
      }),
    ),
    attachment_urls: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    attachment_files: t.Optional(
      t.Array(ConversationAttachmentFilesSchema, {
        maxItems: 10,
        description:
          'A list of files that will be added as attachments. You can include up to 10 files',
      }),
    ),
    skip_notifications: t.Optional(
      t.Boolean({
        example: true,
        description: 'Option to disable notifications when replying to a conversation.',
      }),
    ),
    assignee_id: t.Optional(
      t.String({
        example: '4324241',
        description: 'The `id` of the admin or team to assign the conversation to with this reply.',
      }),
    ),
    skip_reopen: t.Optional(
      t.Boolean({
        example: true,
        description:
          "When true, a reply that assigns the conversation (a `comment` with `assignee_id`) doesn't reopen or unsnooze it. A plain `comment` still reopens a closed conversation. Available from API version 2.17.",
        default: false,
      }),
    ),
  },
  { title: 'Admin Reply', description: 'Payload of the request to reply on behalf of an admin' },
)

export const BotReplyConversationRequestSchema = t.Object(
  {
    message_type: t.UnionEnum(['comment', 'note', 'quick_reply'], {
      example: 'comment',
      default: undefined,
    }),
    type: t.Literal('bot', { example: 'bot' }),
    bot_id: t.String({
      example: '3156780',
      description:
        "The id of the bot that is authoring the reply. A bot that doesn't exist returns a `404` error.",
    }),
    body: t.Optional(
      t.String({
        example: 'Hello there!',
        description:
          'The text body of the reply. Must be present for comment and note message types.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1590000000,
        description:
          'The time the reply was created. If not provided, the current time will be used.',
      }),
    ),
    reply_options: t.Optional(
      t.Array(QuickReplyOptionSchema, {
        title: 'Quick Reply Options',
        description:
          'The quick reply options to display to the end user. Must be present for quick_reply message types.',
      }),
    ),
    attachment_urls: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    skip_notifications: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Option to disable notifications when replying to a conversation. Available from API version 2.15.',
      }),
    ),
  },
  { title: 'Bot Reply', description: 'Payload of the request to reply on behalf of a bot' },
)

export const AdminReplyTicketRequestSchema = t.Object(
  {
    message_type: t.UnionEnum(['comment', 'note', 'quick_reply'], {
      example: 'comment',
      description:
        'The type of reply. Tracker tickets and back-office tickets that are not shared with the customer do not support `comment`; use `note` instead.',
      default: undefined,
    }),
    type: t.Literal('admin', { example: 'admin' }),
    body: t.Optional(
      t.String({
        example: 'Hello there!',
        description:
          'The text body of the reply. Notes accept some HTML formatting. Must be present for comment and note message types.',
      }),
    ),
    admin_id: t.String({
      example: '3156780',
      description: 'The id of the admin who is authoring the comment.',
    }),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1590000000,
        description:
          'The time the reply was created. If not provided, the current time will be used.',
      }),
    ),
    reply_options: t.Optional(
      t.Array(
        t.Object(
          {
            text: t.String({ description: 'The text to display in this quick reply option.' }),
            uuid: t.String({
              format: 'uuid',
              description:
                'A unique identifier for this quick reply option. This value will be available within the metadata of the comment ticket part that is created when a user clicks on this reply option.',
            }),
          },
          { title: 'Quick Reply Option' },
        ),
        {
          title: 'Quick Reply Options',
          description:
            'The quick reply options to display. Must be present for quick_reply message types.',
        },
      ),
    ),
    attachment_urls: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    attachment_files: t.Optional(
      t.Array(ConversationAttachmentFilesSchema, {
        maxItems: 10,
        description:
          'A list of files that will be added as attachments. You can include up to 10 files. If both attachment_files and attachment_urls are provided, attachment_files takes precedence.',
      }),
    ),
    cross_post: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If set to true, the note will be cross-posted to all linked conversations. Only applicable to note message types on back-office tickets.',
      }),
    ),
  },
  {
    title: 'Admin Reply on ticket',
    description: 'Payload of the request to reply on behalf of an admin',
  },
)

export const AppSchema = t.Union([
  t.Object(
    {
      type: t.Optional(t.String({ example: 'app', description: '', default: 'app' })),
      id_code: t.Optional(t.String({ example: 'xyz789', description: 'The id of the app.' })),
      name: t.Optional(t.String({ example: 'ACME', description: 'The name of the app.' })),
      region: t.Optional(
        t.String({ example: 'US', description: 'The Intercom region the app is located in.' }),
      ),
      timezone: t.Optional(
        t.String({
          example: 'America/Los_Angeles',
          description: 'The timezone of the region where the app is located.',
        }),
      ),
      created_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1671465577,
          description: 'When the app was created.',
        }),
      ),
      identity_verification: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether or not the app uses identity verification.',
        }),
      ),
      secure: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether or not the app uses identity verification. Same value as `identity_verification`.',
        }),
      ),
    },
    { title: 'App', description: 'App is a workspace on Intercom' },
  ),
  t.Null(),
])

export const AdminWithAppSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({
          example: 'admin',
          description: "String representing the object's type. Always has the value `admin`.",
        }),
      ),
      id: t.Optional(t.String({ example: '1295', description: 'The id representing the admin.' })),
      name: t.Optional(t.String({ example: 'Joe Example', description: 'The name of the admin.' })),
      email: t.Optional(
        t.String({ example: 'jdoe@example.com', description: 'The email of the admin.' }),
      ),
      job_title: t.Optional(
        t.String({ example: 'Associate', description: 'The job title of the admin.' }),
      ),
      away_mode_enabled: t.Optional(
        t.Boolean({
          example: false,
          description: 'Identifies if this admin is currently set in away mode.',
        }),
      ),
      away_mode_reassign: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Identifies if this admin is set to automatically reassign new conversations to the apps default inbox.',
        }),
      ),
      has_inbox_seat: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Identifies if this admin has a paid inbox seat to restrict/allow features that require them.',
        }),
      ),
      team_ids: t.Optional(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [814865],
          description: 'This is a list of ids of the teams that this admin is part of.',
        }),
      ),
      avatar: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.String({
                example: 'avatar',
                description:
                  'This is a string that identifies the type of the object. It will always have the value `avatar`.',
                default: 'avatar',
              }),
            ),
            image_url: t.Optional(
              t.Union([
                t.String({
                  format: 'uri',
                  example: 'https://example.com/avatar.png',
                  description: 'This object represents the avatar associated with the admin.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'This object represents the avatar associated with the admin.' },
        ),
      ),
      email_verified: t.Optional(
        t.Union([
          t.Boolean({
            example: true,
            description: "Identifies if this admin's email is verified.",
          }),
          t.Null(),
        ]),
      ),
      role: t.Optional(
        t.Union([
          t.Object(
            {
              type: t.Optional(
                t.String({
                  example: 'role',
                  description:
                    "String representing the object's type. Always has the value `role`.",
                }),
              ),
              id: t.Optional(t.String({ example: '1', description: 'The id of the role.' })),
              name: t.Optional(
                t.String({ example: 'Support Agent', description: 'The name of the role.' }),
              ),
            },
            {
              description:
                'The role assigned to this admin. Only present if the admin has a role assigned.',
            },
          ),
          t.Null(),
        ]),
      ),
      app: t.Optional(AppSchema),
    },
    {
      title: 'Admin',
      description: 'Admins are the teammate accounts that have access to a workspace',
    },
  ),
  t.Null(),
])

export const ContentSourceSchema = t.Object(
  {
    content_type: t.Optional(
      t.UnionEnum(
        [
          'file',
          'article',
          'external_content',
          'content_snippet',
          'workflow_connector_action',
          'internal_article',
        ],
        {
          example: 'content_snippet',
          description: 'The type of the content source.',
          default: undefined,
        },
      ),
    ),
    url: t.Optional(
      t.String({
        example: '/fin-ai-agent/content?content=content_snippet&id=3234924',
        description: 'The internal URL linking to the content source for teammates.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'My internal content snippet',
        description: 'The title of the content source.',
      }),
    ),
    locale: t.Optional(
      t.String({ example: 'en', description: 'The ISO 639 language code of the content source.' }),
    ),
  },
  {
    title: 'Content Source',
    description: 'The content source used by AI Agent in the conversation.',
  },
)

export const ContentSourcesListSchema = t.Object(
  {
    type: t.Optional(t.Literal('content_source.list', { example: 'content_source.list' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of content sources used by AI Agent in the conversation.',
      }),
    ),
    content_sources: t.Optional(
      t.Array(ContentSourceSchema, {
        description: 'The content sources used by AI Agent in the conversation.',
      }),
    ),
  },
  { title: 'Content Source List' },
)

export const AiAgentSchema = t.Object(
  {
    source_type: t.Optional(
      t.Union([
        t.UnionEnum(
          ['essentials_plan_setup', 'profile', 'workflow', 'workflow_preview', 'fin_preview'],
          {
            example: 'workflow',
            description:
              'The type of the source that triggered AI Agent involvement in the conversation.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    source_title: t.Optional(
      t.Union([
        t.String({
          example: 'My AI Workflow',
          description:
            'The title of the source that triggered AI Agent involvement in the conversation. If this is `essentials_plan_setup` then it will return `null`.',
        }),
        t.Null(),
      ]),
    ),
    last_answer_type: t.Optional(
      t.Union([
        t.Union([t.Null(), t.Literal('ai_answer'), t.Literal('custom_answer')], {
          example: 'ai_answer',
          description:
            'The type of the last answer delivered by AI Agent. If no answer was delivered then this will return `null`',
        }),
        t.Null(),
      ]),
    ),
    resolution_state: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('assumed_resolution'),
            t.Literal('confirmed_resolution'),
            t.Literal('escalated'),
            t.Literal('negative_feedback'),
            t.Literal('procedure_handoff'),
            t.Null(),
          ],
          {
            example: 'assumed_resolution',
            description:
              'The resolution state of AI Agent. If no AI or custom answer has been delivered then this will return `null`.',
          },
        ),
        t.Null(),
      ]),
    ),
    rating: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 4,
          description: 'The customer satisfaction rating given to AI Agent, from 1-5.',
        }),
        t.Null(),
      ]),
    ),
    rating_remark: t.Optional(
      t.Union([
        t.String({
          example: 'Very helpful!',
          description: 'The customer satisfaction rating remark given to AI Agent.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description: 'The time when the AI agent rating was created.',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description: 'The time when the AI agent rating was last updated.',
        }),
        t.Null(),
      ]),
    ),
    content_sources: t.Optional(ContentSourcesListSchema),
  },
  { title: 'AI Agent', description: 'Data related to AI Agent involvement in the conversation.' },
)

export const SalesAgentSchema = t.Object(
  {
    outcome: t.Optional(
      t.Union([
        t.UnionEnum(
          ['qualified', 'disqualified', 'product_discovery', 'escalated_to_support', 'spam'],
          {
            example: 'qualified',
            description:
              'The fixed outcome of the sales agent interaction, used for billing and tracking.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    routing_outcome: t.Optional(
      t.Union([
        t.String({
          example: 'enterprise_sales',
          description:
            'The identifier of the user-defined routing outcome selected by the sales agent.',
        }),
        t.Null(),
      ]),
    ),
    collected_data: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          example: { email: 'user@example.com', 'company.name': 'Acme Inc' },
          description:
            'A flat key-value map of memory fields collected by the sales agent during the conversation.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Sales Agent',
    description: 'Data related to Sales Agent involvement in the conversation.',
  },
)

export const AiCallResponseSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'The unique identifier for the external reference',
      }),
    ),
    app_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'The workspace identifier',
      }),
    ),
    user_phone_number: t.Optional(
      t.String({
        example: '+1234567890',
        description: 'Phone number in E.164 format for the call',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 'registered',
        description:
          'Status of the call. Can be "registered", "in-progress", or a resolution state',
      }),
    ),
    intercom_call_id: t.Optional(
      t.Union([
        t.String({
          example: '1234',
          description: 'The Intercom call identifier, if the call has been matched',
        }),
        t.Null(),
      ]),
    ),
    external_call_id: t.Optional(
      t.String({
        example: 'call-123-abc',
        description: 'The external call identifier from the call provider',
      }),
    ),
    vendor_internal_id: t.Optional(
      t.Union([
        t.String({
          example: 'vendor-internal-abc-123',
          description:
            "Vendor-supplied identifier provided at registration time, for linking the Fin Voice session to records in the vendor's own systems. Null when the vendor did not supply one.",
        }),
        t.Null(),
      ]),
    ),
    intercom_conversation_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 5678,
          description: 'The Intercom conversation identifier, if a conversation has been created',
        }),
        t.Null(),
      ]),
    ),
    call_transcript: t.Optional(
      t.Array(t.Object({}), {
        example: [],
        description: 'Array of transcript entries for the call',
      }),
    ),
    call_summary: t.Optional(
      t.String({
        example: 'Customer called about billing issue...',
        description:
          'Summary of the call conversation, truncated to 256 characters. Empty string if no summary available.',
      }),
    ),
    intent: t.Optional(
      t.Array(t.Object({}), {
        example: [],
        description: 'Array of intent classifications for the call',
      }),
    ),
    fin_call_duration: t.Optional(
      t.Union([
        t.String({
          example: '45',
          description:
            'How long the most recent AI Agent (Fin) part of the call lasted, in seconds, returned as a string. Null until the call is matched and that part has ended, or when the call has no AI Agent part.',
        }),
        t.Null(),
      ]),
    ),
    data: t.Optional(
      t.Union([t.Object({}), t.String({ example: 'abc123' })], {
        example: { masterContactID: 'abc123', DNIS: '+18005551212' },
        description:
          'The customer-defined data supplied when the call was registered, returned unchanged as an object or a string. Empty object when none was supplied.',
      }),
    ),
    language: t.Optional(
      t.Union([
        t.String({
          example: 'fr',
          description:
            "The language of the call's conversation, as a locale code. Null until the call is matched to a conversation or while no language has been set.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'AI Call Response',
    description: 'Response containing information about a Fin Voice call',
  },
)

export const PredicateSchema = t.Recursive((Self) =>
  t.Object(
    {
      attribute: t.Optional(
        t.String({
          example: 'company.name',
          description: 'The attribute to filter on. Required on an attribute predicate.',
        }),
      ),
      type: t.Optional(
        t.String({
          example: 'string',
          description: 'The type of the attribute, or `and`, `or` or `not` on a logical predicate.',
        }),
      ),
      comparison: t.Optional(
        t.String({
          example: 'contains',
          description: 'The comparison operator. Required on an attribute predicate.',
        }),
      ),
      value: t.Optional(t.Unknown()),
      predicates: t.Optional(
        t.Array(Self, {
          description:
            'The predicates grouped by a logical predicate. Only used when `type` is `and`, `or` or `not`.',
        }),
      ),
    },
    {
      title: 'Predicate',
      description:
        'A condition used to filter contacts in an audience. An attribute predicate compares one attribute. A logical predicate has a `type` of `and`, `or` or `not` and groups other predicates instead.',
    },
  ),
)

export const AudienceSchema = t.Object(
  {
    type: t.ReadonlyOptional(
      t.Literal('audience', {
        example: 'audience',
        description: 'The type of object.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        example: '123',
        description: 'The unique identifier representing the audience.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'VIP Customers',
        description: 'The name of the audience. Returned HTML-escaped, for example `&` as `&amp;`.',
      }),
    ),
    predicates: t.Optional(
      t.Array(PredicateSchema, {
        example: [
          { attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' },
        ],
        description: 'The predicates that define which contacts belong to the audience.',
      }),
    ),
    role_predicates: t.Optional(
      t.Array(PredicateSchema, {
        example: [
          {
            attribute: 'role',
            type: 'role',
            comparison: 'in',
            value: ['user_role', 'contact_role', 'visitor_role'],
          },
        ],
        description:
          'Role-based predicates that further filter audience membership by contact role.',
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1717200000,
        description: 'The time the audience was created as a Unix timestamp.',
        readOnly: true,
      }),
    ),
    updated_at: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1717200000,
        description: 'The time the audience was last updated as a Unix timestamp.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Audience',
    description: 'An audience represents a group of contacts that can be targeted by Fin.',
  },
)

export const AudienceListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object.' }),
    ),
    data: t.Optional(t.Array(AudienceSchema, { description: 'A list of audience objects.' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The total number of audiences.',
      }),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'The current page number.' }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'The number of results per page.',
      }),
    ),
    total_pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of pages.',
      }),
    ),
  },
  { title: 'Audience List', description: 'A paginated list of audience objects.' },
)

export const ArticleStatisticsSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Literal('article_statistics', {
          example: 'article_statistics',
          description: 'The type of object - `article_statistics`.',
          default: 'article_statistics',
        }),
      ),
      views: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'The number of total views the article has received.',
        }),
      ),
      conversations: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description: 'The number of conversations started from the article.',
        }),
      ),
      reactions: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'The number of total reactions the article has received.',
        }),
      ),
      happy_reaction_percentage: t.Optional(
        t.Number({
          format: 'float',
          example: 40,
          description:
            'The percentage of happy reactions the article has received against other types of reaction.',
        }),
      ),
      neutral_reaction_percentage: t.Optional(
        t.Number({
          format: 'float',
          example: 40,
          description:
            'The percentage of neutral reactions the article has received against other types of reaction.',
        }),
      ),
      sad_reaction_percentage: t.Optional(
        t.Number({
          format: 'float',
          description: 'The percentage of sad reactions the article has received against',
        }),
      ),
      fin_involvements: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description:
            "The number of conversations in which Fin AI Agent used this article, summed across all of the article's locales.",
          readOnly: true,
        }),
      ),
      fin_resolutions: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          example: 8,
          description:
            "The number of conversations Fin AI Agent resolved using this article, summed across all of the article's locales.",
          readOnly: true,
        }),
      ),
      fin_resolution_rate: t.ReadonlyOptional(
        t.Number({
          format: 'float',
          example: 80,
          description:
            'The percentage of Fin AI Agent involvements that resulted in a resolution (fin_resolutions / fin_involvements * 100).',
          readOnly: true,
        }),
      ),
    },
    { title: 'Article Statistics', description: 'The statistics of an article.' },
  ),
  t.Null(),
])

export const ArticleContentSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Union([
          t.Union([t.Null(), t.Literal('article_content')], {
            example: 'article_content',
            description: 'The type of object - `article_content` .',
          }),
          t.Null(),
        ]),
      ),
      content_id: t.ReadonlyOptional(
        t.String({
          example: '6871120',
          description: "The unique identifier for the article's content in this locale.",
          readOnly: true,
        }),
      ),
      title: t.Optional(
        t.String({
          example: 'How to create a new article',
          description: 'The title of the article.',
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'This article will show you how to create a new article.',
          description: 'The description of the article.',
        }),
      ),
      body: t.Optional(
        t.String({
          example: 'This is the body of the article.',
          description: 'The body of the article in HTML.',
        }),
      ),
      body_markdown: t.Optional(
        t.Union([
          t.String({
            example: '# How to create a new article\n\nThis is the body of the article.\n',
            description: 'The body of the article in markdown.',
          }),
          t.Null(),
        ]),
      ),
      author_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: '5017691',
          description: 'The ID of the author of the article.',
        }),
      ),
      state: t.Optional(
        t.UnionEnum(['published', 'draft'], {
          example: 'draft',
          description: 'Whether the article is `published` or is a `draft` .',
          default: undefined,
        }),
      ),
      created_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597223,
          description: 'The time when the article was created (seconds).',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description: 'The time when the article was last updated (seconds).',
        }),
      ),
      has_unpublished_changes: t.Optional(
        t.Boolean({
          example: false,
          description:
            "Whether this locale's published content has unpublished changes staged as a draft on top of its live content.",
        }),
      ),
      draft_updated_at: t.Optional(
        t.Union([
          t.Integer({
            format: 'date-time',
            maximum: 9007199254740991,
            example: 1663597260,
            description:
              "The time, in seconds, when this locale's staged draft was last edited, or `null` when there is no staged draft.",
          }),
          t.Null(),
        ]),
      ),
      url: t.Optional(t.String({ description: 'The URL of the article.' })),
      audience_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2],
            description:
              'The list of audience IDs this article content is targeted to for Fin AI Agent. On multilingual help centers this field appears per-locale inside `translated_content`. On single-language help centers it appears at the article root level. Empty array means no audience targeting is set.',
          }),
          t.Null(),
        ]),
      ),
      ai_chatbot_availability: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the article is available for AI Chatbot.',
        }),
      ),
      ai_copilot_availability: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the article is available for AI Copilot.',
        }),
      ),
      ai_sales_agent_availability: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the article is available for AI Sales Agent.',
        }),
      ),
      created_by_id: t.ReadonlyOptional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 5017691,
            description: 'The ID of the teammate who created this content version.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      updated_by_id: t.ReadonlyOptional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 5017691,
            description: 'The ID of the teammate who last updated this content version.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Article Content', description: 'The Content of an Article.' },
  ),
  t.Null(),
])

export const ArticleTranslatedContentSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Union([
          t.Union([t.Null(), t.Literal('article_translated_content')], {
            example: 'article_translated_content',
            description: 'The type of object - article_translated_content.',
          }),
          t.Null(),
        ]),
      ),
      ar: t.Optional(ArticleContentSchema),
      bg: t.Optional(ArticleContentSchema),
      bs: t.Optional(ArticleContentSchema),
      ca: t.Optional(ArticleContentSchema),
      cs: t.Optional(ArticleContentSchema),
      da: t.Optional(ArticleContentSchema),
      de: t.Optional(ArticleContentSchema),
      el: t.Optional(ArticleContentSchema),
      en: t.Optional(ArticleContentSchema),
      es: t.Optional(ArticleContentSchema),
      et: t.Optional(ArticleContentSchema),
      fi: t.Optional(ArticleContentSchema),
      fr: t.Optional(ArticleContentSchema),
      he: t.Optional(ArticleContentSchema),
      hr: t.Optional(ArticleContentSchema),
      hu: t.Optional(ArticleContentSchema),
      id: t.Optional(ArticleContentSchema),
      it: t.Optional(ArticleContentSchema),
      ja: t.Optional(ArticleContentSchema),
      ko: t.Optional(ArticleContentSchema),
      lt: t.Optional(ArticleContentSchema),
      lv: t.Optional(ArticleContentSchema),
      mn: t.Optional(ArticleContentSchema),
      nb: t.Optional(ArticleContentSchema),
      nl: t.Optional(ArticleContentSchema),
      pl: t.Optional(ArticleContentSchema),
      pt: t.Optional(ArticleContentSchema),
      ro: t.Optional(ArticleContentSchema),
      ru: t.Optional(ArticleContentSchema),
      sl: t.Optional(ArticleContentSchema),
      sr: t.Optional(ArticleContentSchema),
      sv: t.Optional(ArticleContentSchema),
      tr: t.Optional(ArticleContentSchema),
      vi: t.Optional(ArticleContentSchema),
      'pt-BR': t.Optional(ArticleContentSchema),
      'zh-CN': t.Optional(ArticleContentSchema),
      'zh-TW': t.Optional(ArticleContentSchema),
    },
    {
      title: 'Article Translated Content',
      description:
        'The Translated Content of an Article. The keys are the locale codes and the values are the translated content of the article.',
    },
  ),
  t.Null(),
])

export const ReferenceSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'contact', description: '' })),
    id: t.Optional(t.Union([t.String({ example: '1a2b3c', description: '' }), t.Null()])),
  },
  { title: 'Reference', description: 'reference to another object' },
)

export const TagSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'tag', description: 'value is "tag"' })),
    id: t.Optional(t.String({ example: '123456', description: 'The id of the tag' })),
    name: t.Optional(t.String({ example: 'Test tag', description: 'The name of the tag' })),
    applied_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'timestamp',
          maximum: 9007199254740991,
          example: 1663597223,
          description:
            'The time when the tag was applied to the object. Only present when the tag is returned as part of a tagging operation on a contact, conversation, ticket, article, internal article, content snippet, or external page, when listing the tags on a contact, or when it is returned as part of an external page. `null` when the tag has just been removed from an article, internal article, content snippet or external page. Removing a tag from a contact, conversation or ticket returns the original value.',
        }),
        t.Null(),
      ]),
    ),
    applied_by: t.Optional(t.Union([ReferenceSchema, t.Null()])),
  },
  {
    title: 'Tag',
    description:
      'A tag allows you to label your contacts, companies, conversations, tickets, articles, internal articles, content snippets and external pages, and list them using that tag.',
  },
)

export const TagsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('tag.list', { example: 'tag.list', description: 'The type of the object' }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, { description: 'A list of tags objects associated with the object.' }),
    ),
  },
  {
    title: 'Tags',
    description:
      'A list of tags objects associated with a conversation, article or internal article',
  },
)

export const ArticleListItemSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('article', {
        example: 'article',
        description: 'The type of object - `article`.',
        default: 'article',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '6871119',
        description: 'The unique identifier for the article which is given by Intercom.',
      }),
    ),
    workspace_id: t.Optional(
      t.String({
        example: 'hfi1bx4l',
        description: 'The id of the workspace which the article belongs to.',
      }),
    ),
    content_id: t.Optional(
      t.String({
        example: '6871120',
        description:
          "The unique identifier for the article's content. For multilingual articles, this will be the identifier of the default language's content.",
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Default language title',
        description:
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Default language description',
          description:
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        }),
        t.Null(),
      ]),
    ),
    body: t.Optional(
      t.Union([
        t.String({
          example: 'Default language body in html',
          description:
            "The body of the article in HTML. For multilingual articles, this will be the body of the default language's content.",
        }),
        t.Null(),
      ]),
    ),
    body_markdown: t.Optional(
      t.Union([
        t.String({
          example: '# Default language title\n\nDefault language body in markdown\n',
          description:
            "The body of the article in markdown. For multilingual articles, this will be the body of the default language's content.",
        }),
        t.Null(),
      ]),
    ),
    author_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '5017691',
        description:
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['published', 'draft'], {
        example: 'published',
        description:
          "Whether the article is `published` or is a `draft`. For multilingual articles, this will be the state of the default language's content.",
        default: 'draft',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928359,
        description:
          "The time when the article was created. For multilingual articles, this will be the timestamp of creation of the default language's content in seconds.",
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928610,
        description:
          "The time when the article was last updated. For multilingual articles, this will be the timestamp of last update of the default language's content in seconds.",
      }),
    ),
    has_unpublished_changes: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Whether the published article has unpublished changes staged as a draft on top of its live content. For multilingual articles this reflects the default language's content; a pure draft (never published) reports `false`.",
      }),
    ),
    draft_updated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1672928610,
          description:
            'The time, in seconds, when the staged draft was last edited, or `null` when there is no staged draft.',
        }),
        t.Null(),
      ]),
    ),
    url: t.Optional(
      t.Union([
        t.String({
          example: 'http://intercom.test/help/en/articles/3-default-language',
          description:
            "The URL of the article. For multilingual articles, this will be the URL of the default language's content.",
        }),
        t.Null(),
      ]),
    ),
    parent_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [18, 19],
        description:
          "The ids of the article's parent collections or sections. An article without this field stands alone.",
      }),
    ),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [1, 2],
          description:
            'The list of audience IDs this article is targeted to for Fin AI Agent. This field is only returned for single-language help centers. For multilingual help centers it appears per locale inside `translated_content`. Empty array means no audience targeting is set.',
        }),
        t.Null(),
      ]),
    ),
    ai_chatbot_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether the article is available for AI Chatbot. For multilingual articles, this will be the value of the default language's content.",
      }),
    ),
    ai_copilot_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether the article is available for AI Copilot. For multilingual articles, this will be the value of the default language's content.",
      }),
    ),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether the article is available for AI Sales Agent. For multilingual articles, this will be the value of the default language's content.",
      }),
    ),
    created_by_id: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 5017691,
          description:
            "The ID of the teammate who created the article. For multilingual articles, this will be the creator of the default language's content.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    updated_by_id: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 5017691,
          description:
            "The ID of the teammate who last updated the article. For multilingual articles, this will be the last editor of the default language's content.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    exclude_from_article_suggestions: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: 'Whether the article is excluded from Fin AI Agent article suggestions.',
        readOnly: true,
      }),
    ),
    help_center_audience: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(
          [
            'everyone',
            'all_users',
            'all_visitors',
            'all_leads',
            'all_visitors_and_leads',
            'restricted',
          ],
          {
            example: 'everyone',
            description:
              'The audience that can view this article in the Help Center. `everyone` means all users and visitors can view it; `restricted` indicates a custom audience ruleset. For multilingual articles, this is the article-level audience.',
            readOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    scheduled_publish_at: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1769443200,
          description:
            'The Unix timestamp (in seconds) at which the article is scheduled to be published. `null` when no publish is scheduled. Mutually exclusive with `scheduled_unpublish_at` — at most one pending schedule exists per article.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    scheduled_unpublish_at: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1769443200,
          description:
            'The Unix timestamp (in seconds) at which the article is scheduled to be unpublished. `null` when no unpublish is scheduled. Mutually exclusive with `scheduled_publish_at` — at most one pending schedule exists per article.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    default_locale: t.Optional(
      t.String({
        example: 'en',
        description:
          'The default locale of the help center. This field is only returned for multilingual help centers.',
      }),
    ),
    translated_content: t.Optional(ArticleTranslatedContentSchema),
    tags: t.Optional(TagsSchema),
    folder_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 6,
          description: 'The ID of the folder this article belongs to, or null if not in a folder.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Articles', description: 'The data returned about your articles when you list them.' },
)

export const ArticleSchema = ArticleListItemSchema

export const InternalArticleListItemSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 6871119,
        description: 'The unique identifier for the article which is given by Intercom.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the article.' })),
    body: t.Optional(
      t.Union([
        t.String({
          example: 'Default language body in html',
          description: 'The body of the article in HTML.',
        }),
        t.Null(),
      ]),
    ),
    body_markdown: t.Optional(
      t.Union([
        t.String({
          example: '# Internal Guide\n\nBody of the article in markdown\n',
          description: 'The body of the article in markdown.',
        }),
        t.Null(),
      ]),
    ),
    owner_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5017691,
        description: 'The id of the owner of the article.',
      }),
    ),
    author_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5017691,
        description: 'The id of the author of the article.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928359,
        description: 'The time when the article was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928610,
        description: 'The time when the article was last updated.',
      }),
    ),
    locale: t.Optional(t.String({ description: 'The default locale of the article.' })),
    folder_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 6,
          description: 'The ID of the folder this article belongs to, or null if not in a folder.',
        }),
        t.Null(),
      ]),
    ),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [1, 2],
          description:
            'The list of audience IDs this internal article is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
        }),
        t.Null(),
      ]),
    ),
    ai_chatbot_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the internal article is available for AI Chatbot (Fin).',
      }),
    ),
    ai_copilot_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the internal article is available for AI Copilot.',
      }),
    ),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the internal article is available for AI Sales Agent.',
      }),
    ),
    tags: t.Optional(TagsSchema),
  },
  {
    title: 'Internal Articles',
    description: 'The data returned about your internal articles when you list them.',
  },
)

export const InternalArticleSchema = InternalArticleListItemSchema

export const InternalArticleListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the total number of internal articles.',
      }),
    ),
    data: t.Optional(
      t.Array(InternalArticleListItemSchema, {
        description: 'An array of Internal Article objects',
      }),
    ),
  },
  {
    title: 'Internal Articles',
    description: 'This will return a list of internal articles for the App.',
  },
)

export const FolderSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 6,
        description: 'The unique identifier for the folder',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Product Documentation',
        description: 'The name of the folder. Returned HTML-escaped, for example `&` as `&amp;`.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Internal product documentation',
          description: 'The description of the folder',
        }),
        t.Null(),
      ]),
    ),
    emoji: t.Optional(
      t.Union([
        t.String({ example: '📚', description: 'An emoji associated with the folder' }),
        t.Null(),
      ]),
    ),
    parent_folder_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: null,
          description: 'The ID of the parent folder, or null if this is a root folder',
        }),
        t.Null(),
      ]),
    ),
    content_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The number of content items in this folder',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928359,
        description: 'The time when the folder was created (seconds)',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928610,
        description: 'The time when the folder was last updated (seconds)',
      }),
    ),
  },
  { title: 'Folder', description: 'A folder for organizing content' },
)

export const DeletedFolderObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '6', description: 'The unique identifier for the deleted folder' }),
    ),
    object: t.Optional(
      t.Literal('folder', { example: 'folder', description: 'The type of object - `folder`.' }),
    ),
    deleted: t.Optional(
      t.Boolean({ example: true, description: 'Whether the folder was successfully deleted.' }),
    ),
  },
  { title: 'Deleted Folder Object', description: 'Response returned when a folder is deleted' },
)

export const ArticleListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the total number of articles.',
      }),
    ),
    data: t.Optional(
      t.Array(ArticleListItemSchema, { description: 'An array of Article objects' }),
    ),
  },
  { title: 'Articles', description: 'This will return a list of articles for the App.' },
)

export const ArticleSearchHighlightsSchema = t.Object(
  {
    article_id: t.Optional(
      t.String({ example: '123', description: 'The ID of the corresponding article.' }),
    ),
    highlighted_title: t.Optional(
      t.Array(
        t.Object(
          {
            type: t.Optional(
              t.UnionEnum(['highlight', 'plain'], {
                example: 'The highlight is ',
                description: 'The type of text - `highlight` or `plain`.',
                default: undefined,
              }),
            ),
            text: t.Optional(
              t.String({ example: 'my query', description: 'The text of the title.' }),
            ),
          },
          { description: 'A highlighted article title.' },
        ),
        { description: 'An Article title highlighted.' },
      ),
    ),
    highlighted_summary: t.Optional(
      t.Array(
        t.Array(
          t.Object(
            {
              type: t.Optional(
                t.UnionEnum(['highlight', 'plain'], {
                  example: 'How to highlight ',
                  description: 'The type of text - `highlight` or `plain`.',
                  default: undefined,
                }),
              ),
              text: t.Optional(
                t.String({ example: 'my query', description: 'The text of the title.' }),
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
    title: 'Article Search Highlights',
    description:
      'The highlighted results of an Article search. In the examples provided my search query is always "my query".',
  },
)

export const ArticleSearchResponseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The total number of Articles matching the search query',
      }),
    ),
    data: t.Optional(
      t.Object(
        {
          articles: t.Optional(
            t.Array(ArticleSchema, { description: 'An array of Article objects' }),
          ),
          highlights: t.Optional(
            t.Array(ArticleSearchHighlightsSchema, {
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
    pages: t.Optional(PagesLinkSchema),
  },
  { title: 'Article Search Response', description: 'The results of an Article search' },
)

export const InternalArticleSearchResponseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The total number of Internal Articles matching the search query',
      }),
    ),
    internal_articles: t.Optional(
      t.Array(InternalArticleSchema, { description: 'An array of Internal Article objects' }),
    ),
    pages: t.Optional(PagesLinkSchema),
  },
  {
    title: 'Internal Article Search Response',
    description: 'The results of an Internal Article search',
  },
)

export const ArticleVersionSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('article_version', {
        example: 'article_version',
        description:
          "String representing the object's type. Always has the value `article_version`.",
      }),
    ),
    id: t.Optional(
      t.String({ example: '301', description: 'The unique identifier for the version.' }),
    ),
    article_id: t.Optional(
      t.String({
        example: '123',
        description: 'The unique identifier of the article this version belongs to.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'This is the article title',
        description: 'The title of the article at this version.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({ example: '', description: 'The description of the article at this version.' }),
        t.Null(),
      ]),
    ),
    body: t.Optional(
      t.Union([
        t.String({
          example: '<p class="no-margin">Body of this version</p>',
          description: 'The HTML body of the article at this version.',
        }),
        t.Null(),
      ]),
    ),
    body_markdown: t.Optional(
      t.Union([
        t.String({
          example: 'Body of this version\n',
          description: 'The Markdown body of the article at this version.',
        }),
        t.Null(),
      ]),
    ),
    author_id: t.Optional(
      t.String({
        example: '991267502',
        description: "The id of the teammate listed as the article's author at this version.",
      }),
    ),
    created_by_id: t.Optional(
      t.Union([
        t.String({
          example: '5017691',
          description: 'The id of the teammate who created this version.',
        }),
        t.Null(),
      ]),
    ),
    created_via: t.Optional(
      t.String({
        example: 'web',
        description: 'How this version was created (for example `web`, `api`).',
      }),
    ),
    from_version_id: t.Optional(
      t.Union([
        t.String({
          example: '300',
          description:
            'The id of the version this version was created from, or `null` if this is the first version.',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.UnionEnum(['published', 'draft'], {
        example: 'published',
        description:
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1734537292,
        description: 'The time the version was created, as a UTC Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1734537292,
        description: 'The time the version was last updated, as a UTC Unix timestamp.',
      }),
    ),
  },
  {
    title: 'Article Version',
    description: 'A historical version of an article, including its content.',
  },
)

export const ArticleVersionSummarySchema = t.Object(
  {
    type: t.Optional(
      t.Literal('article_version', {
        example: 'article_version',
        description:
          "String representing the object's type. Always has the value `article_version`.",
      }),
    ),
    id: t.Optional(
      t.String({ example: '301', description: 'The unique identifier for the version.' }),
    ),
    article_id: t.Optional(
      t.String({
        example: '123',
        description: 'The unique identifier of the article this version belongs to.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'This is the article title',
        description: 'The title of the article at this version.',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({ example: '', description: 'The description of the article at this version.' }),
        t.Null(),
      ]),
    ),
    author_id: t.Optional(
      t.String({
        example: '991267502',
        description: "The id of the teammate listed as the article's author at this version.",
      }),
    ),
    created_by_id: t.Optional(
      t.Union([
        t.String({
          example: '5017691',
          description: 'The id of the teammate who created this version.',
        }),
        t.Null(),
      ]),
    ),
    created_via: t.Optional(
      t.String({
        example: 'web',
        description: 'How this version was created (for example `web`, `api`).',
      }),
    ),
    from_version_id: t.Optional(
      t.Union([
        t.String({
          example: '300',
          description:
            'The id of the version this version was created from, or `null` if this is the first version.',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.UnionEnum(['published', 'draft'], {
        example: 'published',
        description:
          '`published` if this is the version that is currently live; `draft` for every other version, including earlier versions that are no longer live and staged changes that have not been published.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1734537292,
        description: 'The time the version was created, as a UTC Unix timestamp.',
      }),
    ),
  },
  {
    title: 'Article Version Summary',
    description:
      "A metadata summary of an article version, as returned by the version-history list endpoint. Omits the version's body content - fetch a single version to retrieve its `body` and `body_markdown`.",
  },
)

export const ArticleVersionListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'A count of the total number of versions.',
      }),
    ),
    data: t.Optional(
      t.Array(ArticleVersionSummarySchema, {
        description: 'An array of Article version summary objects.',
      }),
    ),
  },
  { title: 'Article Versions', description: 'A paginated list of versions of an article.' },
)

export const AssignConversationRequestSchema = t.Object(
  {
    message_type: t.Literal('assignment', { example: 'assignment' }),
    type: t.UnionEnum(['admin', 'team'], { example: 'admin', default: undefined }),
    admin_id: t.String({
      example: '12345',
      description: 'The id of the admin who is performing the action.',
    }),
    assignee_id: t.String({
      example: '4324241',
      description:
        'The `id` of the `admin` or `team` which will be assigned the conversation. A conversation can be assigned both an admin and a team.\\nSet `0` if you want this assign to no admin or team (ie. Unassigned).',
    }),
    body: t.Optional(
      t.String({
        example: 'Let me pass you over to one of my colleagues.',
        description: 'Optionally you can send a response in the conversation when it is assigned.',
      }),
    ),
    skip_reopen: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When true, assigning a closed conversation leaves it closed instead of reopening it. No reopen event is recorded, so the conversation keeps its original close timestamp and the assignment does not count as a new closure in reporting.',
        default: false,
      }),
    ),
    skip_notifications: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Option to disable notifications when assigning a conversation. Available from API version 2.15.',
      }),
    ),
  },
  {
    title: 'Assign Conversation Request',
    description: 'Payload of the request to assign a conversation',
  },
)

export const CustomerRequestSchema = t.Union([
  t.Union([
    t.Object(
      {
        intercom_user_id: t.String({
          example: '6329bd9ffe4e2e91dac76188',
          description: 'The identifier for the contact as given by Intercom.',
        }),
      },
      { title: 'Intercom User ID' },
    ),
    t.Object(
      {
        user_id: t.String({
          example: '2e91dac761886329bd9ffe4e',
          description:
            'The external_id you have defined for the contact who is being added as a participant.',
        }),
      },
      { title: 'User ID' },
    ),
    t.Object(
      {
        email: t.String({
          example: 'sam.sung@example.com',
          description:
            'The email you have defined for the contact who is being added as a participant.',
        }),
      },
      { title: 'Email' },
    ),
  ]),
  t.Null(),
])

export const AttachContactToConversationRequestSchema = t.Object(
  {
    admin_id: t.Optional(
      t.String({
        example: '12345',
        description:
          'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
      }),
    ),
    intercom_user_id: t.Optional(
      t.String({
        example: '6329bd9ffe4e2e91dac76188',
        description:
          'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
      }),
    ),
    user_id: t.Optional(
      t.String({
        example: '2e91dac761886329bd9ffe4e',
        description:
          'The `external_id` you have defined for the contact who is adding the new participant.',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'winstonsmith@truth.org',
        description: 'The email of the contact who is adding the new participant.',
      }),
    ),
    customer: CustomerRequestSchema,
  },
  {
    title: 'Attach Contact To Conversation Request',
    description:
      'Payload of the request to add a contact to a conversation. Say who is adding the contact in one of two ways: send `admin_id` to act as an admin, or send one of `intercom_user_id`, `user_id` or `email` to act as a contact. Sending both, or neither, returns a `422` error. Use `customer` to identify the contact to add.',
  },
)

export const ConversationParticipantsResponseSchema = t.Object(
  {
    customers: t.Array(
      t.Object({
        type: t.String({
          example: 'user',
          description: 'The role of the participant. Can be "user" or "lead"',
        }),
        id: t.String({
          example: '6762f1a61bb69f9f2193bbd8',
          description: 'The unique identifier for the participant',
        }),
      }),
      {
        example: [{ type: 'user', id: '6762f1a61bb69f9f2193bbd8' }],
        description: 'The conversation participants after the change',
      },
    ),
  },
  {
    title: 'Conversation Participants Response',
    description:
      'The participants of the conversation, returned after attaching or detaching a contact',
  },
)

export const BrandSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'brand', description: 'The type of object' })),
    id: t.Optional(
      t.String({
        example: '10',
        description: 'Unique brand identifier. For default brand, matches the workspace ID',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Default Brand', description: 'Display name of the brand' }),
    ),
    is_default: t.Optional(
      t.Boolean({ example: true, description: "Whether this is the workspace's default brand" }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1673778600,
        description: 'Unix timestamp of brand creation',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1711031100,
        description: 'Unix timestamp of last modification',
      }),
    ),
    help_center_id: t.Optional(
      t.String({ example: '10', description: 'Associated help center identifier' }),
    ),
    default_address_settings_id: t.Optional(
      t.String({ example: '15', description: 'Default email settings ID for this brand' }),
    ),
  },
  { title: 'Brand', description: 'Represents a branding configuration for the workspace' },
)

export const BrandListSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'list', description: 'The type of object' })),
    data: t.Optional(t.Array(BrandSchema)),
  },
  { title: 'Brand List', description: 'A list of brands' },
)

export const TeamMetricSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'team_metric' })),
    admin_id: t.Optional(
      t.String({ example: '123', description: 'The unique identifier for the admin.' }),
    ),
    open: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The number of open conversations assigned to the admin.',
      }),
    ),
    idle: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'The number of idle conversations assigned to the admin. A conversation is idle when it has been open and waiting for an admin reply longer than the idle_threshold.',
      }),
    ),
    snoozed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of snoozed conversations assigned to the admin.',
      }),
    ),
  },
  { description: 'Per-admin activity metrics within a team.' },
)

export const TeamMetricListSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'team_metric.list' })),
    data: t.Optional(t.Array(TeamMetricSchema)),
  },
  { description: 'A list of team metrics.' },
)

export const AwayStatusReasonSchema = t.Object({
  type: t.Optional(t.String({ example: 'away_status_reason' })),
  id: t.Optional(t.String({ description: 'The unique identifier for the away status reason' })),
  label: t.Optional(
    t.String({ example: 'On a break', description: 'The display text for the away status reason' }),
  ),
  emoji: t.Optional(
    t.String({ example: '☕', description: 'The emoji associated with the status reason' }),
  ),
  order: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The display order of the status reason',
    }),
  ),
  deleted: t.Optional(
    t.Boolean({ example: false, description: 'Whether the status reason has been soft deleted' }),
  ),
  associated_to_phone_status: t.Optional(
    t.Union([
      t.Union([t.Literal('wrap_up'), t.Literal('on_a_call'), t.Literal('coaching'), t.Null()], {
        example: 'wrap_up',
        description:
          'The phone status this away status reason is configured for, or null if it is not associated with one.',
      }),
      t.Null(),
    ]),
  ),
})

export const AwayStatusReasonListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of the object' })),
    data: t.Optional(
      t.Array(AwayStatusReasonSchema, { description: 'A list of away status reason objects.' }),
    ),
  },
  { title: 'Away Status Reasons', description: 'A list of away status reasons.' },
)

export const BannerSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'banner',
        description: "String representing the object's type. Always has the value `banner`.",
      }),
    ),
    id: t.Optional(t.String({ example: '486517', description: 'The id of the banner.' })),
    view_id: t.Optional(
      t.String({
        example: '645719311',
        description:
          "The id of the contact's view of this banner. Pass this to the dismiss endpoint to record a dismissal.",
      }),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Hi there',
          description: "The banner's title. `null` when the banner has no title.",
        }),
        t.Null(),
      ]),
    ),
    body: t.Optional(
      t.Union([
        t.String({
          example: '<p class="no-margin">Hi there!</p>',
          description: "The banner's body content as HTML.",
        }),
        t.Null(),
      ]),
    ),
    style: t.Optional(t.String({ example: 'inline', description: 'How the banner is displayed.' })),
    position: t.Optional(
      t.String({ example: 'top', description: 'Where the banner is positioned.' }),
    ),
    show_dismiss_button: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the banner should display a dismiss control.',
      }),
    ),
    action: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.Optional(
              t.String({
                example: 'url',
                description:
                  'The kind of action. One of `url`, `reaction`, `email_collector`, or `product_tour`.',
              }),
            ),
            label: t.Optional(
              t.Union([
                t.String({
                  example: 'Learn more',
                  description: 'For `url` actions, the label shown on the action link or button.',
                }),
                t.Null(),
              ]),
            ),
            target: t.Optional(
              t.Union([
                t.String({
                  example: 'https://www.intercom.com/pricing',
                  description: 'For `url` actions, the URL the contact is sent to.',
                }),
                t.Null(),
              ]),
            ),
            reaction_set: t.Optional(
              t.Array(
                t.Object({
                  index: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 0,
                      description: "The reaction's position in the set.",
                    }),
                  ),
                  unicode_emoticon: t.Optional(
                    t.String({ example: '👍', description: "The reaction's unicode emoji." }),
                  ),
                }),
                { description: 'For `reaction` actions, the reactions a contact can choose from.' },
              ),
            ),
            tour_id: t.Optional(
              t.Union([
                t.String({
                  example: '12345',
                  description: 'For `product_tour` actions, the id of the product tour to launch.',
                }),
                t.Null(),
              ]),
            ),
            tour_url: t.Optional(
              t.Union([
                t.String({
                  example: 'https://app.intercom.com/tours/12345',
                  description:
                    'For `product_tour` actions, the URL that launches the product tour.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'The action a contact can take on the banner, or `null` when the banner has\nno action. The fields present depend on `type`:\n`url` (`label`, `target`), `reaction` (`reaction_set`),\n`email_collector`, or `product_tour` (`tour_id`, `tour_url`).\n',
          },
        ),
        t.Null(),
      ]),
    ),
    client_targeting: t.Optional(
      t.Union([
        t.Array(t.Object({}), {
          description:
            'Reserved for future use. Always `null` in the current version — banners\nthat depend on client-side targeting rules (such as page URL or time on\npage) are not returned by this endpoint.\n',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'timestamp',
        maximum: 9007199254740991,
        example: 1780580493,
        description: "The time the contact's view of this banner was created.",
      }),
    ),
  },
  {
    title: 'Banner',
    description:
      'A banner the contact currently matches, with the content and view identifier needed to display and dismiss it.',
  },
)

export const BannerListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'list',
        description: "String representing the object's type. Always has the value `list`.",
      }),
    ),
    data: t.Optional(t.Array(BannerSchema, { description: 'An array of banners.' })),
  },
  { title: 'Banner List', description: 'A list of banners a contact currently matches.' },
)

export const BannerDismissSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'banner_dismiss',
        description:
          "String representing the object's type. Always has the value `banner_dismiss`.",
      }),
    ),
    view_id: t.Optional(
      t.String({ example: '645719311', description: 'The id of the dismissed banner view.' }),
    ),
    dismissed: t.Optional(
      t.Boolean({ example: true, description: 'Whether the banner view is dismissed.' }),
    ),
  },
  { title: 'Banner Dismiss', description: 'The result of dismissing a banner for a contact.' },
)

export const ChangeTicketTypeRequestSchema = t.Object(
  {
    ticket_type_id: t.String({
      example: '1234',
      description:
        'The ID of the new ticket type. Must be in the same category as the current type.',
    }),
    ticket_state_id: t.String({
      example: '5678',
      description: 'The ID of the ticket state for the new ticket type.',
    }),
    ticket_attributes: t.Optional(
      t.Object(
        {},
        {
          example: { _default_title_: 'example', _default_description_: 'having a problem' },
          description:
            'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
        },
      ),
    ),
  },
  { title: 'Change Ticket Type Request', description: 'You can change the type of a Ticket' },
)

export const CloseConversationRequestSchema = t.Object(
  {
    message_type: t.Literal('close', { example: 'close' }),
    type: t.Literal('admin', { example: 'admin' }),
    admin_id: t.String({
      example: '12345',
      description: 'The id of the admin who is performing the action.',
    }),
    body: t.Optional(
      t.String({
        example: ' This conversation is now closed!',
        description:
          'Optionally you can leave a message in the conversation to provide additional context to the user and other teammates.',
      }),
    ),
    assignee_id: t.Optional(
      t.String({
        example: '4324241',
        description:
          'The `id` of the `admin` or `team` to assign the conversation to when it is closed. Set `0` to unassign it, which clears both the teammate and the team assignee.',
      }),
    ),
    skip_notifications: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Option to disable notifications when closing a conversation. Available from API version 2.15.',
      }),
    ),
  },
  {
    title: 'Close Conversation Request',
    description: 'Payload of the request to close a conversation',
  },
)

export const GroupContentSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Union([
          t.Union([t.Null(), t.Literal('group_content')], {
            example: 'group_content',
            description: 'The type of object - `group_content` .',
          }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.String({
          example: 'Collection name',
          description: 'The name of the collection or section.',
        }),
      ),
      description: t.Optional(
        t.String({
          example: ' Collection description',
          description: 'The description of the collection. Only available for collections.',
        }),
      ),
    },
    { title: 'Group Content', description: 'The Content of a Group.' },
  ),
  t.Null(),
])

export const GroupTranslatedContentSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Union([
          t.Union([t.Null(), t.Literal('group_translated_content')], {
            example: 'group_translated_content',
            description: 'The type of object - group_translated_content.',
          }),
          t.Null(),
        ]),
      ),
      ar: t.Optional(GroupContentSchema),
      bg: t.Optional(GroupContentSchema),
      bs: t.Optional(GroupContentSchema),
      ca: t.Optional(GroupContentSchema),
      cs: t.Optional(GroupContentSchema),
      da: t.Optional(GroupContentSchema),
      de: t.Optional(GroupContentSchema),
      el: t.Optional(GroupContentSchema),
      en: t.Optional(GroupContentSchema),
      es: t.Optional(GroupContentSchema),
      et: t.Optional(GroupContentSchema),
      fi: t.Optional(GroupContentSchema),
      fr: t.Optional(GroupContentSchema),
      he: t.Optional(GroupContentSchema),
      hr: t.Optional(GroupContentSchema),
      hu: t.Optional(GroupContentSchema),
      id: t.Optional(GroupContentSchema),
      it: t.Optional(GroupContentSchema),
      ja: t.Optional(GroupContentSchema),
      ko: t.Optional(GroupContentSchema),
      lt: t.Optional(GroupContentSchema),
      lv: t.Optional(GroupContentSchema),
      mn: t.Optional(GroupContentSchema),
      nb: t.Optional(GroupContentSchema),
      nl: t.Optional(GroupContentSchema),
      pl: t.Optional(GroupContentSchema),
      pt: t.Optional(GroupContentSchema),
      ro: t.Optional(GroupContentSchema),
      ru: t.Optional(GroupContentSchema),
      sl: t.Optional(GroupContentSchema),
      sr: t.Optional(GroupContentSchema),
      sv: t.Optional(GroupContentSchema),
      tr: t.Optional(GroupContentSchema),
      vi: t.Optional(GroupContentSchema),
      'pt-BR': t.Optional(GroupContentSchema),
      'zh-CN': t.Optional(GroupContentSchema),
      'zh-TW': t.Optional(GroupContentSchema),
    },
    {
      title: 'Group Translated Content',
      description:
        'The Translated Content of an Group. The keys are the locale codes and the values are the translated content of the Group.',
    },
  ),
  t.Null(),
])

export const CollectionSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('collection', {
        example: 'collection',
        description: 'The type of object - `collection`.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '6871119',
        description: 'The unique identifier for the collection which is given by Intercom.',
      }),
    ),
    workspace_id: t.Optional(
      t.String({
        example: 'hfi1bx4l',
        description: 'The id of the workspace which the collection belongs to.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Default language name',
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Default language description',
          description:
            'The description of the collection. For multilingual help centers, this will be the description of the collection for the default language.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928359,
        description:
          "The time when the article was created (seconds). For multilingual articles, this will be the timestamp of creation of the default language's content.",
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928610,
        description:
          "The time when the article was last updated (seconds). For multilingual articles, this will be the timestamp of last update of the default language's content.",
      }),
    ),
    url: t.Optional(
      t.Union([
        t.String({
          example: 'http://intercom.test/help/collection/name',
          description:
            'The URL of the collection. For multilingual help centers, this will be the URL of the collection for the default language.',
        }),
        t.Null(),
      ]),
    ),
    icon: t.Optional(
      t.Union([
        t.String({ example: 'book-bookmark', description: 'The icon of the collection.' }),
        t.Null(),
      ]),
    ),
    order: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: '1',
        description:
          "The order of the section in relation to others sections within a collection. Values go from `0` upwards. `0` is the default if there's no order.",
      }),
    ),
    default_locale: t.Optional(
      t.String({
        example: 'en',
        description:
          'The default locale of the help center. This field is only returned for multilingual help centers.',
      }),
    ),
    translated_content: t.Optional(GroupTranslatedContentSchema),
    parent_id: t.Optional(
      t.Union([
        t.String({
          example: '6871118',
          description:
            'The id of the parent collection. If `null` then it is the first level collection.',
        }),
        t.Null(),
      ]),
    ),
    help_center_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: '123',
          description: 'The id of the help center the collection is in.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Collection',
    description: 'Collections are top level containers for Articles within the Help Center.',
  },
)

export const HelpCenterRedirectSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '26', description: 'The unique identifier for the redirect.' }),
    ),
    type: t.Optional(
      t.Literal('help_center_redirect', {
        example: 'help_center_redirect',
        description: 'The type of the object - `help_center_redirect`.',
      }),
    ),
    from_url: t.Optional(
      t.String({
        example: 'http://help-center.test/lovelyhelpcenter/old-page',
        description:
          "The source URL that is redirected. This is an absolute URL within the help center's URL space, or a relative path such as `/old-page` for some existing redirects.",
      }),
    ),
    locale: t.Optional(
      t.String({
        example: 'en',
        description:
          "The locale of the redirect's target. For article targets this is the bound translation's locale, which may differ from the requested locale if no translation exists in that locale.",
      }),
    ),
    help_center_id: t.Optional(
      t.String({
        example: '7',
        description: 'The unique identifier for the help center the redirect belongs to.',
      }),
    ),
    target_type: t.Optional(
      t.UnionEnum(['article', 'collection'], {
        example: 'article',
        description: 'The type of the redirect target.',
        default: undefined,
      }),
    ),
    target_id: t.Optional(
      t.String({
        example: '11',
        description:
          'The unique identifier of the target article or collection. For article targets this is the Article ID.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1781619405,
        description: 'The time the redirect was created as a UTC Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1781619405,
        description: 'The time the redirect was last updated as a UTC Unix timestamp.',
      }),
    ),
  },
  {
    title: 'Help Center Redirect',
    description:
      'A redirect maps a source URL (`from_url`) to an article or collection within a\nhelp center, so that links to old or external URLs resolve to live content.\n',
  },
)

export const HelpCenterRedirectListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the total number of redirects.',
      }),
    ),
    data: t.Optional(
      t.Array(HelpCenterRedirectSchema, {
        description: 'An array of help center redirect objects.',
      }),
    ),
  },
  {
    title: 'Help Center Redirects',
    description: 'This will return a list of redirects for the help center.',
  },
)

export const CreateHelpCenterRedirectRequestSchema = t.Object(
  {
    from_url: t.String({
      example: 'http://help-center.test/lovelyhelpcenter/old-page',
      description:
        "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
    }),
    locale: t.String({
      example: 'en',
      description:
        'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
    }),
    target_type: t.UnionEnum(['article', 'collection'], {
      example: 'article',
      description: 'The type of the redirect target.',
      default: undefined,
    }),
    target_id: t.String({
      example: '11',
      description:
        'The unique identifier of the target article or collection. The target must be a member of the help center.',
    }),
  },
  {
    title: 'Create Help Center Redirect Request Payload',
    description: 'You can create a help center redirect.',
  },
)

export const DeletedHelpCenterRedirectObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '26',
        description: 'The unique identifier for the redirect which you provided in the URL.',
      }),
    ),
    object: t.Optional(
      t.Literal('help_center_redirect', {
        example: 'help_center_redirect',
        description: 'The type of object which was deleted. - `help_center_redirect`',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the redirect was deleted successfully or not.',
      }),
    ),
  },
  {
    title: 'Deleted Help Center Redirect Object',
    description: 'Response returned when a redirect is deleted.',
  },
)

export const CollectionListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the total number of collections.',
      }),
    ),
    data: t.Optional(t.Array(CollectionSchema, { description: 'An array of collection objects' })),
  },
  { title: 'Collections', description: 'This will return a list of Collections for the App.' },
)

export const BulkCreateContactsRequestSchema = t.Object(
  {
    contacts: t.Array(
      t.Object({
        external_id: t.Optional(
          t.String({
            example: 'abc123',
            description: 'A unique identifier for the contact which you have defined.',
          }),
        ),
        email: t.Optional(
          t.String({ example: 'joe@example.com', description: "The contact's email address." }),
        ),
        email_verified: t.Optional(
          t.Union([
            t.Boolean({
              example: true,
              description:
                "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
            }),
            t.Null(),
          ]),
        ),
        name: t.Optional(t.String({ example: 'Joe Bloggs', description: "The contact's name." })),
        role: t.Optional(
          t.String({
            example: 'user',
            description:
              "The contact's role. One of `user` or `lead`. Leads are exempt from the uniqueness check described above.",
          }),
        ),
        phone: t.Optional(t.String({ description: "The contact's phone number." })),
        avatar: t.Optional(
          t.String({
            example: 'https://www.example.com/avatar_image.jpg',
            description: 'An image URL containing the avatar of the contact.',
          }),
        ),
        language_override: t.Optional(
          t.String({
            example: 'fr',
            description:
              'A preferred language setting for the contact, used by the Intercom Messenger.',
          }),
        ),
        custom_attributes: t.Optional(
          t.Object({}, { description: 'Custom attributes to set on the contact.' }),
        ),
        signed_up_at: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The time the contact signed up, in Unix timestamp format.',
          }),
        ),
        last_seen_at: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The time the contact was last seen, in Unix timestamp format.',
          }),
        ),
        owner_id: t.Optional(
          t.String({
            example: '321',
            description:
              'The ID of an admin that has been assigned account ownership of the contact.',
          }),
        ),
        unsubscribed_from_emails: t.Optional(
          t.Boolean({
            example: true,
            description: 'Whether the contact is unsubscribed from emails.',
          }),
        ),
        companies: t.Optional(
          t.Array(
            t.Object({
              company_id: t.String({
                example: '6',
                description: 'The company ID you have defined for the company.',
              }),
              name: t.Optional(
                t.String({ example: 'Blue Sun', description: 'The name of the company.' }),
              ),
            }),
            {
              description:
                'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
            },
          ),
        ),
        tags: t.Optional(
          t.Object(
            {
              add: t.Optional(
                t.Array(
                  t.Object({
                    id: t.String({
                      example: '123',
                      description: 'The ID of an existing tag to add to the contact.',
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
    job: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: 'job_v2_1',
              description: 'The ID of an existing bulk job to append to.',
            }),
          ),
        },
        { description: 'Optional. Include to append tasks to an existing job.' },
      ),
    ),
  },
  {
    title: 'Bulk Create Contacts Request',
    description: 'Request body for bulk creating contacts.',
  },
)

export const BulkDeleteContactsRequestSchema = t.Object(
  {
    contacts: t.Array(
      t.Object({
        id: t.String({ example: 'abc123', description: 'The unique identifier for the contact.' }),
      }),
      {
        maxItems: 1000,
        description:
          'An array of contacts to delete, each identified by `id`. Maximum 1,000 contacts per request.',
      },
    ),
    job: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: 'job_v2_1',
              description: 'The ID of an existing bulk job to append to.',
            }),
          ),
        },
        { description: 'Optional. Include to append tasks to an existing job.' },
      ),
    ),
  },
  {
    title: 'Bulk Delete Contacts Request',
    description: 'Request body for permanently bulk deleting contacts.',
  },
)

export const BulkUpdateContactsRequestSchema = t.Object(
  {
    contacts: t.Array(
      t.Object({
        id: t.String({ example: 'abc123', description: 'The unique identifier for the contact.' }),
        external_id: t.Optional(
          t.String({
            example: 'abc123',
            description: 'A unique identifier for the contact which you have defined.',
          }),
        ),
        email: t.Optional(
          t.String({ example: 'joe@example.com', description: "The contact's email address." }),
        ),
        email_verified: t.Optional(
          t.Union([
            t.Boolean({
              example: true,
              description:
                "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
            }),
            t.Null(),
          ]),
        ),
        name: t.Optional(t.String({ example: 'Joe Bloggs', description: "The contact's name." })),
        phone: t.Optional(t.String({ description: "The contact's phone number." })),
        avatar: t.Optional(
          t.String({
            example: 'https://www.example.com/avatar_image.jpg',
            description: 'An image URL containing the avatar of the contact.',
          }),
        ),
        owner_id: t.Optional(
          t.String({
            example: '321',
            description:
              'The ID of an admin that has been assigned account ownership of the contact.',
          }),
        ),
        unsubscribed_from_emails: t.Optional(
          t.Boolean({
            example: true,
            description: 'Whether the contact is unsubscribed from emails.',
          }),
        ),
        language_override: t.Optional(
          t.String({
            example: 'fr',
            description:
              'A preferred language setting for the contact, used by the Intercom Messenger.',
          }),
        ),
        custom_attributes: t.Optional(
          t.Object({}, { description: 'Custom attributes to update on the contact.' }),
        ),
        companies: t.Optional(
          t.Array(
            t.Object({
              company_id: t.String({
                example: '6',
                description: 'The company ID you have defined for the company.',
              }),
              name: t.Optional(
                t.String({ example: 'Blue Sun', description: 'The name of the company.' }),
              ),
              remove: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'Set to true to detach this company from the contact instead of attaching it.',
                }),
              ),
            }),
            {
              description:
                'A list of companies to associate with the contact. Each company is identified by the `company_id` you have defined. A company that does not exist is created, and one that already exists has the supplied attributes applied to it.',
            },
          ),
        ),
        tags: t.Optional(
          t.Object(
            {
              add: t.Optional(
                t.Array(
                  t.Object({
                    id: t.String({
                      example: '123',
                      description: 'The ID of an existing tag to add to the contact.',
                    }),
                  }),
                  { description: 'Tags to add to the contact.' },
                ),
              ),
              remove: t.Optional(
                t.Array(
                  t.Object({
                    id: t.String({
                      example: '789',
                      description: 'The ID of an existing tag to remove from the contact.',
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
    job: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: 'job_v2_1',
              description: 'The ID of an existing bulk job to append to.',
            }),
          ),
        },
        { description: 'Optional. Include to append tasks to an existing job.' },
      ),
    ),
  },
  {
    title: 'Bulk Update Contacts Request',
    description: 'Request body for bulk updating contacts.',
  },
)

export const TagBasicSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'tag', description: 'value is "tag"' })),
    id: t.Optional(t.String({ example: '123456', description: 'The id of the tag' })),
    name: t.Optional(t.String({ example: 'Test tag', description: 'The name of the tag' })),
  },
  {
    title: 'Tag',
    description:
      'A tag allows you to label your contacts, companies, and conversations and list them using that tag.',
  },
)

export const SegmentSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('segment', { example: 'segment', description: 'The type of object.' }),
    ),
    id: t.Optional(
      t.String({
        example: '56203d253cba154d39010062',
        description: 'The unique identifier representing the segment.',
      }),
    ),
    name: t.Optional(t.String({ example: 'Active', description: 'The name of the segment.' })),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1394621988,
        description: 'The time the segment was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1394622004,
        description: 'The time the segment was updated.',
      }),
    ),
    person_type: t.Optional(
      t.UnionEnum(['contact', 'user'], {
        example: 'contact',
        description: 'Type of the contact: contact (lead) or user.',
        default: undefined,
      }),
    ),
    count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description:
            "The number of items in the user segment. It's returned when the request has `include_count` with a value. A company segment only gets a count when a contact segment has the same name, and it shows that segment's count.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Segment',
    description: 'A segment is a group of your contacts defined by the rules that you set.',
  },
)

export const CompanyNoteSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'note',
        description: "String representing the object's type. Always has the value `note`.",
      }),
    ),
    id: t.Optional(t.String({ example: '17495962', description: 'The id of the note.' })),
    url: t.Optional(
      t.String({ example: '/notes/17495962', description: 'The relative URL of the note.' }),
    ),
    body: t.Optional(
      t.String({ example: '<p>Text for the note.</p>', description: 'The body text of the note.' }),
    ),
  },
  {
    title: 'Company Note',
    description:
      "A note as it appears inside a company's `notes` list. Fetch the full note with the retrieve note endpoint.",
  },
)

export const CompanySchema = t.Object(
  {
    type: t.Optional(
      t.Literal('company', { example: 'company', description: 'Value is `company`' }),
    ),
    id: t.Optional(
      t.String({
        example: '531ee472cce572a6ec000006',
        description: 'The Intercom defined id representing the company.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Blue Sun',
        description: 'The name of the company. Returned HTML-escaped, for example `&` as `&amp;`.',
      }),
    ),
    app_id: t.Optional(
      t.String({
        example: 'ecahpwf5',
        description: 'The Intercom defined code of the workspace the company is associated to.',
      }),
    ),
    plan: t.Optional(
      t.Object({
        type: t.Optional(t.String({ example: 'plan', description: 'Value is always "plan"' })),
        id: t.Optional(t.String({ example: '269315', description: 'The id of the plan' })),
        name: t.Optional(t.String({ example: 'Pro', description: 'The name of the plan' })),
      }),
    ),
    company_id: t.Optional(
      t.String({
        example: '6',
        description:
          'The company id you have defined for the company. Returned HTML-escaped, for example `&` as `&amp;`.',
      }),
    ),
    remote_created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the company was created by you.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the company was added in Intercom.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The last time the company was updated.',
      }),
    ),
    last_request_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the company last recorded making a request.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The number of employees in the company.',
      }),
    ),
    website: t.Optional(
      t.String({
        example: 'https://www.intercom.com',
        description: 'The URL for the company website.',
      }),
    ),
    industry: t.Optional(
      t.String({ example: 'Software', description: 'The industry that the company operates in.' }),
    ),
    monthly_spend: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'How much revenue the company generates for your business.',
      }),
    ),
    session_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'How many sessions the company has recorded.',
      }),
    ),
    user_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The number of users in the company.',
      }),
    ),
    custom_attributes: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Union([t.String(), t.Null()]),
          t.Integer({ maximum: 9007199254740991 }),
          t.Number(),
          t.Boolean(),
        ]),
        {
          example: { paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 },
          description: 'The custom attributes you have set on the company.',
        },
      ),
    ),
    tags: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('tag.list', { description: 'The type of the object' })),
          tags: t.Optional(t.Array(TagBasicSchema)),
        },
        { description: 'The list of tags associated with the company' },
      ),
    ),
    segments: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('segment.list', { description: 'The type of the object' })),
          segments: t.Optional(t.Array(SegmentSchema)),
        },
        {
          description:
            "Always returned empty. Fetch a company's segments with the list attached segments endpoint.",
        },
      ),
    ),
    notes: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('note.list', { description: 'The type of the object' })),
          data: t.Optional(
            t.Array(CompanyNoteSchema, { description: 'The notes on the company, newest first.' }),
          ),
          url: t.Optional(
            t.String({
              example: '/companies/531ee472cce572a6ec000006/notes',
              description: "The relative URL of the company's notes.",
            }),
          ),
          total_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of notes in `data`.',
            }),
          ),
          has_more: t.Optional(
            t.Boolean({
              example: false,
              description: 'Always `false`. Every note on the company is returned in `data`.',
            }),
          ),
        },
        { description: 'The list of notes associated with the company' },
      ),
    ),
  },
  {
    title: 'Company',
    description:
      'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
  },
)

export const ContactTagsSchema = t.Union([
  t.Object(
    {
      data: t.Optional(
        t.Array(AddressableListSchema, {
          description: 'This object represents the tags attached to a contact.',
        }),
      ),
      url: t.Optional(
        t.String({
          format: 'uri',
          example: '/contacts/5ba682d23d7cf92bef87bfd4/tags',
          description: 'url to get more tag resources for this contact',
        }),
      ),
      total_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description: 'Int representing the total number of tags attached to this contact',
        }),
      ),
      has_more: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
        }),
      ),
    },
    {
      title: 'Contact Tags',
      description:
        'An object containing tags meta data about the tags that a contact has. Up to 10 will be displayed here. Use the url to get more.',
    },
  ),
  t.Null(),
])

export const ContactNotesSchema = t.Object(
  {
    data: t.Optional(
      t.Array(AddressableListSchema, {
        description: 'This object represents the notes attached to a contact.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: '/contacts/5ba682d23d7cf92bef87bfd4/notes',
        description: 'Url to get more company resources for this contact',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Int representing the total number of companyies attached to this contact',
      }),
    ),
    has_more: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
      }),
    ),
  },
  {
    title: 'Contact notes',
    description:
      'An object containing notes meta data about the notes that a contact has. Up to 10 will be displayed here. Use the url to get more.',
  },
)

export const CompanyDataSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd4',
        description: 'The unique identifier for the company which is given by Intercom.',
      }),
    ),
    type: t.Optional(
      t.Literal('company', {
        example: 'company',
        description: 'The type of the object. Always company.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: '/companies/5ba682d23d7cf92bef87bfd4',
        description: 'The relative URL of the company.',
      }),
    ),
  },
  {
    title: 'Company Data',
    description: 'An object containing data about the companies that a contact is associated with.',
  },
)

export const ContactCompaniesSchema = t.Object(
  {
    data: t.Optional(
      t.Array(CompanyDataSchema, {
        description: 'An array of company data objects attached to the contact.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: '/contacts/5ba682d23d7cf92bef87bfd4/companies',
        description: 'Url to get more company resources for this contact',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Integer representing the total number of companies attached to this contact',
      }),
    ),
    has_more: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
      }),
    ),
  },
  {
    title: 'Contact companies',
    description:
      'An object with metadata about companies attached to a contact . Up to 10 will be displayed here. Use the url to get more.',
  },
)

export const ContactLocationSchema = t.Object(
  {
    type: t.Optional(
      t.Union([t.String({ example: 'location', description: 'Always location' }), t.Null()]),
    ),
    country: t.Optional(
      t.Union([
        t.String({ example: 'Ireland', description: 'The country that the contact is located in' }),
        t.Null(),
      ]),
    ),
    region: t.Optional(
      t.Union([
        t.String({
          example: 'Dublin',
          description: 'The overal region that the contact is located in',
        }),
        t.Null(),
      ]),
    ),
    city: t.Optional(
      t.Union([
        t.String({ example: 'Dublin', description: 'The city that the contact is located in' }),
        t.Null(),
      ]),
    ),
    country_code: t.Optional(
      t.Union([
        t.String({
          example: 'IRL',
          description: 'The ISO 3166-1 alpha-3 code of the country that the contact is located in',
        }),
        t.Null(),
      ]),
    ),
    continent_code: t.Optional(
      t.Union([
        t.String({
          example: 'EU',
          description: 'The code of the continent that the contact is located in',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Contact Location',
    description: 'An object containing location meta data about a Intercom contact.',
  },
)

export const SocialProfileSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'social_profile', description: 'value is "social_profile"' }),
    ),
    name: t.Optional(
      t.String({ example: 'Facebook', description: 'The name of the Social media profile' }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: 'http://twitter.com/th1sland',
        description: 'The name of the Social media profile',
      }),
    ),
  },
  {
    title: 'Social Profile',
    description:
      'A Social Profile allows you to label your contacts, companies, and conversations and list them using that Social Profile.',
  },
)

export const ContactSocialProfilesSchema = t.Object(
  {
    data: t.Optional(
      t.Array(SocialProfileSchema, {
        description: 'A list of social profiles objects associated with the contact.',
      }),
    ),
  },
  {
    title: 'Social Profile',
    description: 'An object containing social profiles that a contact has.',
  },
)

export const ContactSubscriptionTypesSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of the object' })),
    data: t.Optional(
      t.Array(AddressableListSchema, {
        description: 'This object represents the subscriptions attached to a contact.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: '/contacts/5ba682d23d7cf92bef87bfd4/subscriptions',
        description: 'Url to get more subscription type resources for this contact',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description:
          'Int representing the total number of subscription types attached to this contact',
      }),
    ),
    has_more: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether there's more Addressable Objects to be viewed. If true, use the url to view all",
      }),
    ),
  },
  {
    title: 'Contact Subscription Types',
    description:
      'An object containing Subscription Types meta data about the SubscriptionTypes that a contact has.',
  },
)

export const MergeHistoryItemSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'merge_history', description: 'The type of object.' })),
    source_contact_id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd3',
        description: 'The Intercom ID of the contact that was merged into this contact.',
      }),
    ),
    source_contact_role: t.Optional(
      t.UnionEnum(['lead', 'user'], {
        example: 'lead',
        description: 'The role of the contact that was merged in.',
        default: undefined,
      }),
    ),
    merged_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description: '(Unix timestamp in seconds) The time when the merge occurred.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Merge History Item',
    description: 'A record of a contact that was merged into another contact.',
  },
)

export const ContactSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'contact', description: 'The type of object.' })),
    id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd4',
        description: 'The unique identifier for the contact which is given by Intercom.',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          example: 'f3b87a2e09d514c6c2e79b9a',
          description: 'The unique identifier for the contact which is provided by the Client.',
        }),
        t.Null(),
      ]),
    ),
    workspace_id: t.Optional(
      t.String({
        example: 'ecahpwf5',
        description: 'The id of the workspace which the contact belongs to.',
      }),
    ),
    role: t.Optional(t.String({ example: 'user', description: 'The role of the contact.' })),
    email: t.Optional(
      t.String({ example: 'joe@example.com', description: "The contact's email." }),
    ),
    email_domain: t.Optional(
      t.String({ example: 'example.com', description: "The contact's email domain." }),
    ),
    email_verified: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Whether the contact has proved they own their current email address. `true` only when this address was marked verified through the Contacts API (`email_verified: true` on create or update) and has not changed since; it becomes `false` again if the contact's email changes, until the new address is verified. Intercom reuses a lead with a verified email when it later matches an inbound email, or an outbound conversation or ticket, to that address, instead of creating a new lead. In List contacts and Search contacts responses it is left out only if the contact can't be loaded, for example when it is deleted while the request runs.",
      }),
    ),
    phone: t.Optional(
      t.Union([t.String({ example: '+1123456789', description: 'The contacts phone.' }), t.Null()]),
    ),
    name: t.Optional(
      t.Union([t.String({ example: 'John Doe', description: 'The contacts name.' }), t.Null()]),
    ),
    owner_id: t.Optional(
      t.Union([
        t.String({
          example: '321',
          description:
            'The id of an admin that has been assigned account ownership of the contact.',
        }),
        t.Null(),
      ]),
    ),
    has_hard_bounced: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the contact has had an email sent to them hard bounce.',
      }),
    ),
    marked_email_as_spam: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the contact has marked an email sent to them as spam.',
      }),
    ),
    unsubscribed_from_emails: t.Optional(
      t.Boolean({ example: true, description: 'Whether the contact is unsubscribed from emails.' }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1571672154,
        description: '(Unix timestamp in seconds) The time when the contact was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1571672154,
        description: '(Unix timestamp in seconds) The time when the contact was last updated.',
      }),
    ),
    signed_up_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            '(Unix timestamp in seconds) The time specified for when a contact signed up.',
        }),
        t.Null(),
      ]),
    ),
    last_seen_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
        }),
        t.Null(),
      ]),
    ),
    last_replied_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description: '(Unix timestamp in seconds) The time when the contact last messaged in.',
        }),
        t.Null(),
      ]),
    ),
    last_contacted_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description: '(Unix timestamp in seconds) The time when the contact was last messaged.',
        }),
        t.Null(),
      ]),
    ),
    last_email_opened_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            '(Unix timestamp in seconds) The time when the contact last opened an email.',
        }),
        t.Null(),
      ]),
    ),
    last_email_clicked_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            '(Unix timestamp in seconds) The time when the contact last clicked a link in an email.',
        }),
        t.Null(),
      ]),
    ),
    language_override: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
        }),
        t.Null(),
      ]),
    ),
    browser: t.Optional(
      t.Union([
        t.String({
          example: 'Chrome',
          description: 'The name of the browser which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    browser_version: t.Optional(
      t.Union([
        t.String({
          example: '80.0.3987.132',
          description: 'The version of the browser which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    browser_language: t.Optional(
      t.Union([
        t.String({
          example: 'en-US',
          description: 'The language set by the browser which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    os: t.Optional(
      t.Union([
        t.String({
          example: 'Mac OS X',
          description: 'The operating system which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    android_app_name: t.Optional(
      t.Union([
        t.String({
          example: 'Intercom',
          description: 'The name of the Android app which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    android_app_version: t.Optional(
      t.Union([
        t.String({
          example: '5.0.0',
          description: 'The version of the Android app which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    android_device: t.Optional(
      t.Union([
        t.String({
          example: 'Pixel 3',
          description: 'The Android device which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    android_os_version: t.Optional(
      t.Union([
        t.String({
          example: '10',
          description: 'The version of the Android OS which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    android_sdk_version: t.Optional(
      t.Union([
        t.String({
          example: '28',
          description: 'The version of the Android SDK which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    android_last_seen_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            '(Unix timestamp in seconds) The time when the contact was last seen on an Android device.',
        }),
        t.Null(),
      ]),
    ),
    ios_app_name: t.Optional(
      t.Union([
        t.String({
          example: 'Intercom',
          description: 'The name of the iOS app which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    ios_app_version: t.Optional(
      t.Union([
        t.String({
          example: '5.0.0',
          description: 'The version of the iOS app which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    ios_device: t.Optional(
      t.Union([
        t.String({
          example: 'iPhone 11',
          description: 'The iOS device which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    ios_os_version: t.Optional(
      t.Union([
        t.String({
          example: '13.3.1',
          description: 'The version of iOS which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    ios_sdk_version: t.Optional(
      t.Union([
        t.String({
          example: '13.3.1',
          description: 'The version of the iOS SDK which the contact is using.',
        }),
        t.Null(),
      ]),
    ),
    ios_last_seen_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description: '(Unix timestamp in seconds) The last time the contact used the iOS app.',
        }),
        t.Null(),
      ]),
    ),
    custom_attributes: t.Optional(
      t.Object({}, { description: 'The custom attributes which are set for the contact.' }),
    ),
    avatar: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://example.org/128Wash.jpg',
          description: 'An image URL containing the avatar of a contact.',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(ContactTagsSchema),
    notes: t.Optional(ContactNotesSchema),
    companies: t.Optional(ContactCompaniesSchema),
    location: t.Optional(ContactLocationSchema),
    social_profiles: t.Optional(ContactSocialProfilesSchema),
    opted_out_subscription_types: t.Optional(ContactSubscriptionTypesSchema),
    opted_in_subscription_types: t.Optional(ContactSubscriptionTypesSchema),
    utm_campaign: t.Optional(
      t.Union([
        t.String({
          example: 'spring_launch',
          description: 'The `utm_campaign` value recorded for the contact.',
        }),
        t.Null(),
      ]),
    ),
    utm_content: t.Optional(
      t.Union([
        t.String({
          example: 'banner_ad',
          description: 'The `utm_content` value recorded for the contact.',
        }),
        t.Null(),
      ]),
    ),
    utm_medium: t.Optional(
      t.Union([
        t.String({
          example: 'email',
          description: 'The `utm_medium` value recorded for the contact.',
        }),
        t.Null(),
      ]),
    ),
    utm_source: t.Optional(
      t.Union([
        t.String({
          example: 'newsletter',
          description: 'The `utm_source` value recorded for the contact.',
        }),
        t.Null(),
      ]),
    ),
    utm_term: t.Optional(
      t.Union([
        t.String({
          example: 'support_software',
          description: 'The `utm_term` value recorded for the contact.',
        }),
        t.Null(),
      ]),
    ),
    referrer: t.Optional(
      t.Union([
        t.String({
          example: 'https://example.com/pricing',
          description: 'The URL of the page the contact came from, as recorded by the Messenger.',
        }),
        t.Null(),
      ]),
    ),
    sms_consent: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the contact has consented to receive SMS messages.',
      }),
    ),
    unsubscribed_from_sms: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the contact is unsubscribed from SMS messages.',
      }),
    ),
    enabled_push_messaging: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Whether the contact has a mobile device registered to receive push messages.',
        }),
        t.Null(),
      ]),
    ),
    merge_history: t.Optional(
      t.Union([
        t.Array(MergeHistoryItemSchema, {
          description:
            'A list of contacts that were merged into this contact, most recent first, capped at 10. Only included in the response when `include_merge_history=true` is passed as a query parameter.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Contact', description: 'Contacts represent your leads and users in Intercom.' },
)

export const CursorPagesSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Literal('pages', { example: 'pages', description: 'the type of object `pages`.' }),
      ),
      page: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 1, description: 'The current page' }),
      ),
      next: t.Optional(
        t.Union([
          t.Object(
            {
              page: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'The number of the next page',
                }),
              ),
              starting_after: t.Optional(
                t.String({
                  example: 'your-cursor-from-response',
                  description:
                    'The cursor to send in the next request to get the next page of results.',
                }),
              ),
            },
            {
              description:
                'Fetch the next page by sending this `starting_after` cursor. Omitted on the last page.',
            },
          ),
          t.Null(),
        ]),
      ),
      per_page: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'Number of results per page',
        }),
      ),
      total_pages: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 13, description: 'Total number of pages' }),
      ),
    },
    {
      title: 'Cursor based pages',
      description:
        'Cursor-based pagination is a technique used in the Intercom API to navigate through large amounts of data.\nA "cursor" or pointer is used to keep track of the current position in the result set, allowing the API to return the data in small chunks or "pages" as needed.\n',
    },
  ),
  t.Null(),
])

export const CompanyAttachedContactsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of object - `list`' }),
    ),
    data: t.Optional(
      t.Array(ContactSchema, { description: 'An array containing Contact Objects' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The total number of contacts',
      }),
    ),
    pages: t.Optional(CursorPagesSchema),
  },
  { title: 'Company Attached Contacts', description: 'A list of Contact Objects' },
)

export const CompanyAttachedSegmentsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of object - `list`' }),
    ),
    data: t.Optional(
      t.Array(SegmentSchema, { description: 'An array containing Segment Objects' }),
    ),
  },
  { title: 'Company Attached Segments', description: 'A list of Segment Objects' },
)

export const CompanyListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The total number of companies.',
      }),
    ),
    data: t.Optional(
      t.Array(CompanySchema, { description: 'An array containing Company Objects.' }),
    ),
  },
  {
    title: 'Companies',
    description:
      'This will return a list of companies for the App. On the last page, `pages.next` is `null`.',
  },
)

export const CompanySearchResponseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of object - `list`.' }),
    ),
    pages: t.Optional(CursorPagesSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The total number of companies.',
      }),
    ),
    data: t.Optional(
      t.Array(CompanySchema, { description: 'An array containing Company Objects.' }),
    ),
  },
  {
    title: 'Company Search Response',
    description: 'This will return a list of companies matching a search query.',
  },
)

export const CompanyScrollSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Literal('list', { example: 'list', description: 'The type of object - `list`' }),
      ),
      data: t.Optional(t.Array(CompanySchema)),
      pages: t.Optional(
        t.Union([
          t.Object(
            {},
            { description: 'Always `null`. Page through a scroll with `scroll_param` instead.' },
          ),
          t.Null(),
        ]),
      ),
      total_count: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Always `null`. The scroll endpoint does not count the companies it returns.',
          }),
          t.Null(),
        ]),
      ),
      scroll_param: t.Optional(
        t.String({
          example: '25b649f7-4d33-4ef6-88f5-60e5b8244309',
          description:
            'The scroll parameter to use in the next request to fetch the next page of results.',
        }),
      ),
    },
    {
      title: 'Company Scroll',
      description:
        'Companies allow you to represent organizations using your product. Each company will have its own description and be associated with contacts. You can fetch, create, update and list companies.',
    },
  ),
  t.Null(),
])

export const CompanyUserListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('user.list', {
        example: 'user.list',
        description: 'The type of object - `user.list`.',
      }),
    ),
    users: t.Optional(
      t.Array(t.Object({}), {
        description: 'The contacts attached to the company, in the legacy user format.',
      }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of contacts attached to the company.',
      }),
    ),
    limited: t.Optional(
      t.Boolean({ example: false, description: 'Always `false` for this list.' }),
    ),
  },
  {
    title: 'Company Users',
    description:
      'The contacts attached to one company, returned when `type` is `user` or `users` and the request names a single company. Contacts are in the legacy user format. On the last page, `pages.next` is `null`.',
  },
)

export const ContactAttachedCompaniesSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of object' })),
    data: t.Optional(
      t.Array(CompanySchema, { description: 'An array containing Company Objects' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The total number of companies associated to this contact',
      }),
    ),
    pages: t.Optional(PagesLinkSchema),
  },
  { title: 'Contact Attached Companies', description: 'A list of Company Objects' },
)

export const ContactReferenceSchema = t.Object(
  {
    type: t.Optional(t.Literal('contact', { example: 'contact', description: 'always contact' })),
    id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd4',
        description: 'The unique identifier for the contact which is given by Intercom.',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          example: '70',
          description: 'The unique identifier for the contact which is provided by the Client.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Contact Reference', description: 'reference to contact object' },
)

export const ContactDeletedSchema = ContactReferenceSchema

export const ContactActivitySchema = t.Object(
  {
    type: t.Optional(
      t.Literal('contact_activity', {
        example: 'contact_activity',
        description: 'Always contact_activity',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '1717000000000.0000a1',
        description: 'The unique identifier for the activity event.',
      }),
    ),
    event_type: t.Optional(
      t.UnionEnum(
        [
          'contact.created',
          'contact.role_updated',
          'contact.deleted',
          'contact.merged',
          'contact.merge_failed',
        ],
        {
          example: 'contact.created',
          description: 'The type of activity event.',
          default: undefined,
        },
      ),
    ),
    contact_id: t.Optional(
      t.String({
        example: '6329bd9ffe4e2e91dc5d6a1e',
        description: 'The unique identifier for the contact the event relates to.',
      }),
    ),
    external_id: t.Optional(
      t.String({
        example: 'user-42',
        description: 'The external identifier of the contact. Omitted when not set.',
      }),
    ),
    role: t.Optional(
      t.String({
        example: 'user',
        description:
          'The role of the contact at the time of the event, either user, lead, or visitor. Omitted when not recorded.',
      }),
    ),
    merge_source_id: t.Optional(
      t.String({
        example: '5f7f0d217c3f2e001a4e8b12',
        description:
          'For merge events, the identifier of the contact that was merged away. Omitted on other events.',
      }),
    ),
    merge_target_id: t.Optional(
      t.String({
        example: '6329bd9ffe4e2e91dc5d6a1e',
        description:
          'For merge events, the identifier of the contact that was merged into. Omitted on other events.',
      }),
    ),
    failure_reason: t.Optional(
      t.String({
        example: 'duplicate_external_id',
        description:
          'For failed events, the reason the activity did not succeed. Omitted on other events.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1717000000,
        description: 'The time the activity event occurred, as a Unix timestamp in seconds.',
      }),
    ),
  },
  {
    title: 'Contact Activity',
    description:
      'An activity event that occurred for a contact, such as creation, merge, or deletion.',
  },
)

export const ContactActivityListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'Always list' })),
    data: t.Optional(
      t.Array(ContactActivitySchema, { description: 'The list of contact activity objects.' }),
    ),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('pages', { example: 'pages' })),
          per_page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of results per page.',
            }),
          ),
          next: t.Optional(
            t.Object(
              {
                starting_after: t.Optional(
                  t.String({
                    example: '1717000000000.0000a1',
                    description: 'The cursor value to use for the next page.',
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
  { title: 'Contact Activity List', description: 'A paginated list of contact activity events.' },
)

export const ContactListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'Always list' })),
    data: t.Optional(t.Array(ContactSchema, { description: 'The list of contact objects' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'A count of the total number of objects.',
      }),
    ),
    pages: t.Optional(CursorPagesSchema),
  },
  { title: 'Contact List', description: 'Contacts are your users in Intercom.' },
)

export const ContactsBulkJobSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: 'job_v2_1', description: 'The unique identifier for the bulk job.' }),
    ),
    type: t.Optional(
      t.Literal('contacts.bulk.job', {
        example: 'contacts.bulk.job',
        description: 'The type of the object.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['running', 'completed', 'completed_with_errors'], {
        example: 'running',
        description: 'The current state of the job.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1713360000,
        description: 'The time the job was created as a Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1713360060,
        description: 'The time the job was last updated as a Unix timestamp.',
      }),
    ),
    completed_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1713360120,
          description:
            'The time the most recent task completed as a Unix timestamp. Set as soon as any task completes, so check `state` to know whether the whole job has finished. Null until a task completes.',
        }),
        t.Null(),
      ]),
    ),
    tasks: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({ example: 'task_v2_1', description: 'The unique identifier for the task.' }),
          ),
          item_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3,
              description: 'The number of items in this task.',
            }),
          ),
          state: t.Optional(
            t.UnionEnum(['pending', 'running', 'completed', 'completed_with_errors'], {
              example: 'pending',
              description: 'The current state of the task.',
              default: undefined,
            }),
          ),
          created_at: t.Optional(
            t.Integer({
              format: 'date-time',
              maximum: 9007199254740991,
              example: 1713360000,
              description: 'The time the task was created as a Unix timestamp.',
            }),
          ),
          started_at: t.Optional(
            t.Union([
              t.Integer({
                format: 'date-time',
                maximum: 9007199254740991,
                example: 1713360060,
                description:
                  'The time the task started as a Unix timestamp. Null if not yet started.',
              }),
              t.Null(),
            ]),
          ),
          completed_at: t.Optional(
            t.Union([
              t.Integer({
                format: 'date-time',
                maximum: 9007199254740991,
                example: 1713360120,
                description:
                  'The time the task completed as a Unix timestamp. Null if not yet completed.',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'The tasks that make up this bulk job.' },
      ),
    ),
    url: t.Optional(
      t.String({
        example: 'https://api.intercom.io/contacts/bulk/job_v2_1',
        description: 'The URL to check the job status.',
      }),
    ),
  },
  {
    title: 'Contacts Bulk Job',
    description:
      'A bulk job for updating contacts asynchronously. Track the job status using the `state` field.',
  },
)

export const ContactReplyBaseRequestSchema = t.Object(
  {
    message_type: t.Literal('comment'),
    type: t.Literal('user'),
    body: t.Optional(
      t.String({
        description:
          'The text body of the comment. Required unless the reply includes attachments. Always required when replying to a ticket.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1590000000,
        description:
          'The time the reply was created. If not provided, the current time will be used.',
      }),
    ),
    attachment_urls: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        maxItems: 10,
        title: 'Attachment URLs',
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    reply_options: t.Optional(
      t.Array(
        t.Object(
          {
            text: t.String({ description: 'The text of the chosen reply option.' }),
            uuid: t.String({
              format: 'uuid',
              description: 'The unique identifier for the quick reply option selected.',
            }),
          },
          { title: 'Quick Reply Option' },
        ),
        {
          title: 'Contact Quick Reply',
          description:
            'The quick reply selection the contact wishes to respond with. These map to buttons displayed in the Messenger UI if sent by a bot, or the reply options sent by an Admin via the API.',
        },
      ),
    ),
  },
  { title: 'Contact Reply Base Object' },
)

export const ContactReplyIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema

export const ContactReplyEmailRequestSchema = ContactReplyBaseRequestSchema

export const ContactReplyUserIdRequestSchema = ContactReplyBaseRequestSchema

export const ContactReplyConversationRequestSchema = t.Union(
  [
    ContactReplyIntercomUserIdRequestSchema,
    ContactReplyEmailRequestSchema,
    ContactReplyUserIdRequestSchema,
  ],
  { title: 'Contact Reply' },
)

export const ContactReplyTicketEmailRequestSchema = ContactReplyBaseRequestSchema

export const ContactReplyTicketIntercomUserIdRequestSchema = ContactReplyBaseRequestSchema

export const ContactReplyTicketUserIdRequestSchema = ContactReplyBaseRequestSchema

export const ContactReplyTicketRequestSchema = t.Union(
  [
    ContactReplyTicketIntercomUserIdRequestSchema,
    ContactReplyTicketUserIdRequestSchema,
    ContactReplyTicketEmailRequestSchema,
  ],
  { title: 'Contact Reply on ticket' },
)

export const SingleFilterSearchRequestSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        example: 'created_at',
        description: 'The accepted field that you want to search on.',
      }),
    ),
    operator: t.Optional(
      t.UnionEnum(['=', '!=', 'IN', 'NIN', '<', '<=', '>', '>=', '~', '!~', '^', '$'], {
        example: '>',
        description:
          "The accepted operators you can use to define how you want to search for the value. Operator support depends on the field's data type. The breakdown below is for Contacts search; the other search endpoints that share this schema accept a different set per field:\n- `string` fields: `=`, `!=`, `IN`, `NIN`, `~`, `!~`, `^`, `$`\n- `tag_id`: `=` and `!=` only. Every other operator returns an error.\n- `boolean` fields: `=`, `!=`, `IN`, `NIN`\n- `integer` fields: `=`, `!=`, `IN`, `NIN`, `<`, `>`, `<=`, `>=`\n- `datetime` fields (standard contact timestamps such as `created_at` and `last_seen_at`): `=`, `!=`, `<`, `>`, `<=`, `>=`. Filtering is on the exact second, in UTC.\n- `date` fields (Date custom attributes): `=`, `<`, `>` only. `!=`, `<=`, and `>=` are not supported and return an error. Values are truncated to a whole UTC day.",
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Union(
          [
            t.String(),
            t.Integer({ maximum: 9007199254740991 }),
            t.Boolean(),
            t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })])),
          ],
          { example: '73732934', description: 'The value that you want to search on.' },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Single Filter Search Request',
    description: 'Search using Intercoms Search APIs with a single filter.',
  },
)

export const MultipleFilterSearchRequestSchema = t.Recursive((Self) =>
  t.Object(
    {
      operator: t.Optional(
        t.UnionEnum(['AND', 'OR'], {
          example: 'AND',
          description: 'An operator to allow boolean inspection between multiple fields.',
          default: undefined,
        }),
      ),
      value: t.Optional(
        t.Union([
          t.Array(Self, {
            title: 'multiple filter search request',
            description: 'Add mutiple filters.',
          }),
          t.Array(SingleFilterSearchRequestSchema, {
            title: 'single filter search request',
            description: 'Add a single filter field.',
          }),
        ]),
      ),
    },
    {
      title: 'Multiple Filter Search Request',
      description: 'Search using Intercoms Search APIs with more than one filter.',
    },
  ),
)

export const StartingAfterPagingSchema = t.Union([
  t.Object(
    {
      per_page: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'The number of results to fetch per page.',
        }),
      ),
      starting_after: t.Optional(
        t.Union([
          t.String({
            example: 'your-cursor-from-response',
            description: 'The cursor to use in the next request to get the next page of results.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Pagination: Starting After' },
  ),
  t.Null(),
])

export const ContactSearchRequestSchema = t.Object(
  {
    query: t.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: t.Optional(StartingAfterPagingSchema),
    sort: t.Optional(
      t.Object(
        {
          field: t.Optional(
            t.String({ example: 'created_at', description: 'The field to sort the results on.' }),
          ),
          order: t.Optional(
            t.UnionEnum(['ascending', 'descending'], {
              example: 'descending',
              description:
                'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
              default: 'descending',
            }),
          ),
        },
        { description: 'An optional object to sort the results by.' },
      ),
    ),
  },
  {
    title: 'Contact search request',
    description: "Search for contacts using Intercom's Search API.",
  },
)

export const ContactSegmentsSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of the object' })),
    data: t.Optional(
      t.Array(SegmentSchema, { description: 'Segment objects associated with the contact.' }),
    ),
  },
  { title: 'Segments', description: 'A list of segments objects attached to a specific contact.' },
)

export const ContactArchivedSchema = ContactReferenceSchema

export const ContactUnarchivedSchema = ContactReferenceSchema

export const DeletedContactSchema = t.Object(
  {
    type: t.Optional(t.Literal('contact', { example: 'contact', description: 'always contact' })),
    id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd4',
        description: 'The unique identifier for the contact which is given by Intercom.',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          example: '70',
          description:
            'The unique identifier for the contact which is provided by the Client. `null` for permanently deleted contacts.',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          example: 'joe@example.com',
          description: "The contact's email address. `null` for permanently deleted contacts.",
        }),
        t.Null(),
      ]),
    ),
    role: t.Optional(
      t.UnionEnum(['user', 'lead'], {
        example: 'user',
        description: 'The role of the contact.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['archived', 'blocked', 'merged', 'pending_deletion', 'permanently_deleted'], {
        example: 'archived',
        description: 'Why the contact is no longer active.',
        default: undefined,
      }),
    ),
    merged_into_id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd9',
        description:
          'The id of the contact this one was merged into. Present only when `status` is `merged`.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1756636800,
        description:
          'The time the contact record was last updated as a UNIX timestamp. This is a last-modified time, not a deletion time.',
      }),
    ),
  },
  {
    title: 'Deleted Contact',
    description:
      'A contact that is no longer active, returned by the list deleted contacts endpoint.',
  },
)

export const DeletedContactListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'Always list' })),
    data: t.Optional(
      t.Array(DeletedContactSchema, {
        example: [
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
        description: 'The list of deleted contact objects.',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'A count of the total number of deleted contacts.',
      }),
    ),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('pages', { example: 'pages' })),
          page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
          total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
        },
        {
          example: { type: 'pages', page: 1, per_page: 10, total_pages: 1 },
          description: 'Offset-based pagination metadata.',
        },
      ),
    ),
  },
  { title: 'Deleted Contact List', description: 'A paginated list of deleted contacts.' },
)

export const ContactBlockedSchema = ContactReferenceSchema

export const ContentBulkActionRequestSchema = t.Object(
  {
    action: t.UnionEnum(
      ['publish', 'unpublish', 'delete', 'set_availability', 'set_audience', 'update_tags'],
      {
        example: 'publish',
        description:
          'The bulk action to perform. Allowed `content_ids[].type` values vary per action:\n  * `publish`, `unpublish`: `article_content`\n  * `delete`: `article_content`, `content_snippet`, `file_source_content`, `internal_article`\n  * `set_availability`, `set_audience`: `article_content`, `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n  * `update_tags`: `article` (the parent Article id, not `article_content`), `content_snippet`, `external_content`, `file_source_content`, `internal_article`\n',
        default: undefined,
      },
    ),
    content_ids: t.Array(
      t.Object({
        type: t.UnionEnum(
          [
            'article',
            'article_content',
            'content_snippet',
            'external_content',
            'file_source_content',
            'internal_article',
          ],
          { example: 'article_content', default: undefined },
        ),
        id: t.String({ example: '12345678' }),
      }),
      { maxItems: 1000, description: 'Up to 1,000 content items to apply the action to.' },
    ),
    availability: t.Optional(
      t.Object(
        {
          ai_agent: t.Optional(t.Boolean({ description: 'Toggle Fin AI Agent availability.' })),
          copilot: t.Optional(t.Boolean({ description: 'Toggle Copilot availability.' })),
          sales_agent: t.Optional(t.Boolean({ description: 'Toggle Sales Agent availability.' })),
        },
        {
          description:
            'Required when `action` is `set_availability`. Each field is optional — only the\nproperties present in the request are toggled.\n',
        },
      ),
    ),
    audience: t.Optional(
      t.Object(
        {
          add_segment_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991 }), {
              example: [100],
              description: 'Segment IDs to assign to the selected content.',
            }),
          ),
          remove_segment_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991 }), {
              example: [200],
              description: 'Segment IDs to remove from the selected content.',
            }),
          ),
          remove_all: t.Optional(
            t.Boolean({
              example: false,
              description: 'When `true`, removes all segments from the selected content.',
            }),
          ),
        },
        { description: 'Required when `action` is `set_audience`. Manages segment membership.' },
      ),
    ),
    tags: t.Optional(
      t.Object(
        {
          add_tag_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991 }), {
              example: [100],
              description: 'Tag IDs to apply to the selected content.',
            }),
          ),
          remove_tag_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991 }), {
              example: [200],
              description: 'Tag IDs to remove from the selected content.',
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
  { title: 'Content Bulk Action Request Payload' },
)

export const ContentBulkActionResponseSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'content_bulk_action' })),
    status: t.Optional(t.String({ example: 'queued' })),
  },
  {
    title: 'Content Bulk Action Response Envelope',
    description:
      'Phase 1 envelope returned immediately after the request is enqueued. A future\nPreview release will replace this with a polling-friendly job resource that\nsurfaces progress and per-item results (updated, unchanged, skipped, failed).\n',
  },
)

export const ContentImportSourceSchema = t.Object(
  {
    type: t.Literal('content_import_source', {
      example: 'content_import_source',
      description: 'Always content_import_source',
      default: 'content_import_source',
    }),
    id: t.Integer({
      maximum: 9007199254740991,
      example: 1234,
      description:
        'The unique identifier for the content import source which is given by Intercom.',
    }),
    last_synced_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1672928610,
      description: 'The time when the content import source was last synced.',
    }),
    sync_behavior: t.UnionEnum(['api', 'automatic', 'manual'], {
      example: 'api',
      description:
        'If you intend to create or update External Pages via the API, this should be set to `api`.',
      default: undefined,
    }),
    status: t.UnionEnum(['active', 'deactivated', 'deletion_in_progress'], {
      example: 'active',
      description:
        'The status of the content import source. A source that is being deleted has the status `deletion_in_progress`.',
      default: 'active',
    }),
    url: t.String({
      example: 'https://help.example.com/',
      description: 'The URL of the root of the external source.',
    }),
    created_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1672928359,
      description: 'The time when the content import source was created.',
    }),
    updated_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1672928610,
      description: 'The time when the content import source was last updated.',
    }),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [5678],
          description:
            'The unique identifiers for the audiences associated with this content import source.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Content Import Source',
    description: 'An external source for External Pages that you add to your Fin Content Library.',
  },
)

export const ContentImportSourcesListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'A count of the total number of content import sources, including deleted ones that the list leaves out.',
      }),
    ),
    data: t.Optional(
      t.Array(ContentImportSourceSchema, {
        description: 'An array of Content Import Source objects',
      }),
    ),
  },
  {
    title: 'Content Import Sources',
    description: 'This will return a list of the content import sources for the App.',
  },
)

export const ContentSnippetSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'content_snippet',
        description:
          "String representing the object's type. Always has the value `content_snippet`.",
      }),
    ),
    id: t.Optional(
      t.String({ example: '123', description: 'The unique identifier for the content snippet.' }),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'How to reset your password',
          description: 'The title of the content snippet.',
        }),
        t.Null(),
      ]),
    ),
    locale: t.Optional(
      t.String({ example: 'en', description: 'The locale of the content snippet.' }),
    ),
    json_blocks: t.Optional(
      t.Array(t.Object({}), {
        example: [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        description:
          'The content blocks that make up the body of the snippet. In responses, the blocks are returned as a JSON-encoded string rather than as an array.',
      }),
    ),
    body_markdown: t.Optional(
      t.Union([
        t.String({
          example: 'Navigate to Settings \\> Security \\> Reset password.\n',
          description: 'The body of the content snippet in markdown.',
        }),
        t.Null(),
      ]),
    ),
    chatbot_availability: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Deprecated. Use ai_chatbot_availability instead.',
        deprecated: true,
      }),
    ),
    copilot_availability: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Deprecated. Use ai_copilot_availability instead.',
        deprecated: true,
      }),
    ),
    ai_chatbot_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the content snippet is available for AI Chatbot (Fin).',
      }),
    ),
    ai_copilot_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the content snippet is available for AI Copilot.',
      }),
    ),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the content snippet is available for AI Sales Agent.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the snippet was created as a UNIX timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the snippet was last updated as a UNIX timestamp.',
      }),
    ),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [1, 2],
          description:
            'The list of audience IDs this content snippet is targeted to for Fin AI Agent. Empty array means no audience targeting is set.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Content Snippet',
    description: 'A content snippet is a reusable piece of content for your AI agent and Copilot.',
  },
)

export const ContentSnippetListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list' })),
    data: t.Optional(
      t.Array(ContentSnippetSchema, { description: 'An array of content snippet objects.' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of content snippets.',
      }),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'The current page number.' }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'The number of results per page.',
      }),
    ),
    total_pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of pages.',
      }),
    ),
  },
  { title: 'Content Snippet List', description: 'A paginated list of content snippets.' },
)

export const ContentSnippetCreateRequestSchema = t.Object(
  {
    title: t.String({
      maxLength: 255,
      example: 'How to reset your password',
      description:
        'The title of the content snippet. The API accepts a missing, `null` or empty title.',
    }),
    json_blocks: t.Optional(
      t.Array(t.Object({}), {
        example: [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        description:
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
      }),
    ),
    body_markdown: t.Optional(
      t.String({
        example: '# Hello\n\nSome content.\n',
        description:
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
      }),
    ),
    locale: t.Optional(
      t.String({
        example: 'en',
        description: 'The locale of the content snippet. Defaults to `en`.',
        default: 'en',
      }),
    ),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [1, 2],
          description:
            'The list of audience IDs to target this content snippet to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
        }),
        t.Null(),
      ]),
    ),
    ai_chatbot_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the content snippet should be available for AI Chatbot (Fin). Defaults to true.',
        default: true,
      }),
    ),
    ai_copilot_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the content snippet should be available for AI Copilot. Defaults to true.',
        default: true,
      }),
    ),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the content snippet should be available for AI Sales Agent. Defaults to true.',
        default: true,
      }),
    ),
  },
  {
    title: 'Create Content Snippet Request',
    description:
      'The request payload for creating a content snippet. You can provide either `json_blocks` or `body_markdown` for the snippet content — they are mutually exclusive. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.',
  },
)

export const ContentSnippetUpdateRequestSchema = t.Object(
  {
    title: t.Optional(
      t.String({
        maxLength: 255,
        example: 'How to reset your password',
        description: 'The title of the content snippet.',
      }),
    ),
    json_blocks: t.Optional(
      t.Array(t.Object({}), {
        example: [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
        description:
          'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
      }),
    ),
    body_markdown: t.Optional(
      t.String({
        example: '## Updated heading\n\nNew content.\n',
        description:
          'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
      }),
    ),
    locale: t.Optional(
      t.String({ example: 'en', description: 'The locale of the content snippet.' }),
    ),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [1, 2],
          description:
            'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
        }),
        t.Null(),
      ]),
    ),
    ai_chatbot_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the content snippet should be available for AI Chatbot (Fin).',
      }),
    ),
    ai_copilot_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the content snippet should be available for AI Copilot.',
      }),
    ),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the content snippet should be available for AI Sales Agent.',
      }),
    ),
  },
  {
    title: 'Update Content Snippet Request',
    description:
      'The request payload for updating a content snippet. All fields are optional — only provided fields will be updated. `json_blocks` and `body_markdown` are mutually exclusive.',
  },
)

export const DynamicContentVariationSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'dynamic_content_variation',
        description:
          "String representing the object's type. Always has the value `dynamic_content_variation`.",
      }),
    ),
    id: t.Optional(
      t.String({ example: '456', description: 'The unique identifier for the variation.' }),
    ),
    locale: t.Optional(t.String({ example: 'en', description: 'The locale of the variation.' })),
    brand_id: t.Optional(
      t.Union([
        t.String({
          example: '42',
          description:
            'The unique identifier for the brand the variation applies to. `null` for a variation that applies to all brands.',
        }),
        t.Null(),
      ]),
    ),
    text_content: t.Optional(
      t.Union([
        t.String({
          example: '+1-555-0100',
          description: 'The value of an inline variation. `null` for block dynamic content.',
        }),
        t.Null(),
      ]),
    ),
    json_blocks: t.Optional(
      t.Union([
        t.Array(t.Object({}), {
          example: [
            { type: 'paragraph', text: 'You can request a refund within 30 days of purchase.' },
          ],
          description:
            'The content blocks of a block variation. `null` for inline dynamic content.',
        }),
        t.Null(),
      ]),
    ),
    intentionally_empty: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the variation is intentionally empty. An intentionally empty variation shows nothing instead of falling back to the default content, and has an empty `text_content` or `json_blocks`.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the variation was created as a Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the variation was last updated as a Unix timestamp.',
      }),
    ),
  },
  {
    title: 'Dynamic Content Variation',
    description: 'The value of a dynamic content for one locale, and optionally one brand.',
  },
)

export const DynamicContentSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'dynamic_content',
        description:
          "String representing the object's type. Always has the value `dynamic_content`.",
      }),
    ),
    id: t.Optional(
      t.String({ example: '123', description: 'The unique identifier for the dynamic content.' }),
    ),
    name: t.Optional(
      t.String({
        example: 'Support phone number',
        description:
          'The name of the dynamic content. Returned HTML-escaped, for example `&` as `&amp;`.',
      }),
    ),
    key: t.Optional(
      t.String({
        example: 'support-phone-number',
        description:
          'The identifier that articles use to reference the dynamic content. Derived from the name when the dynamic content is created, and never changes.',
      }),
    ),
    content_type: t.Optional(
      t.UnionEnum(['inline', 'block'], {
        example: 'inline',
        description:
          'Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`).',
        default: undefined,
      }),
    ),
    default_locale: t.Optional(
      t.String({
        example: 'en',
        description:
          "The locale whose variation is used when there's no variation for the requested locale.",
      }),
    ),
    variations: t.Optional(
      t.Array(DynamicContentVariationSchema, {
        description: 'The variations of the dynamic content.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the dynamic content was created as a Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the dynamic content was last updated as a Unix timestamp.',
      }),
    ),
  },
  {
    title: 'Dynamic Content',
    description:
      'Dynamic content is a reusable piece of content that you can insert into Help Center articles. It holds one variation per locale, and optionally per brand.',
  },
)

export const DynamicContentListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list' })),
    data: t.Optional(
      t.Array(DynamicContentSchema, { description: 'An array of dynamic content objects.' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of dynamic content.',
      }),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'The current page number.' }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'The number of results per page.',
      }),
    ),
    total_pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of pages.',
      }),
    ),
  },
  { title: 'Dynamic Content List', description: 'A paginated list of dynamic content.' },
)

export const DynamicContentVariationRequestSchema = t.Object(
  {
    locale: t.String({
      example: 'en',
      description: 'The locale of the variation. Each locale can appear once per brand.',
    }),
    brand_id: t.Optional(
      t.Union([
        t.String({
          example: '42',
          description:
            'The unique identifier for the brand the variation applies to. Omit for a variation that applies to all brands.',
        }),
        t.Null(),
      ]),
    ),
    text_content: t.Optional(
      t.String({ example: '+1-555-0100', description: 'The value of an inline variation.' }),
    ),
    body: t.Optional(
      t.String({
        example: '<p>You can request a refund within 30 days of purchase.</p>',
        description: 'The content of a block variation in HTML.',
      }),
    ),
    intentionally_empty: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Set to `true` to make the variation show nothing instead of falling back to the default content. Any `text_content` or `body` sent with it is ignored.',
        default: false,
      }),
    ),
  },
  {
    title: 'Dynamic Content Variation Request',
    description:
      'A variation of a dynamic content. Provide `text_content` for inline dynamic content, or `body` for block dynamic content.',
  },
)

export const DynamicContentCreateRequestSchema = t.Object(
  {
    name: t.String({
      maxLength: 255,
      example: 'Support phone number',
      description: 'The name of the dynamic content. Must be unique in the workspace.',
    }),
    content_type: t.UnionEnum(['inline', 'block'], {
      example: 'inline',
      description:
        "Whether the dynamic content is a short inline value (`inline`) or one or more blocks of content (`block`). Can't be changed later.",
      default: undefined,
    }),
    default_locale: t.String({
      example: 'en',
      description:
        "The locale whose variation is used when there's no variation for the requested locale. `variations` must include a variation for this locale that applies to all brands.",
    }),
    variations: t.Array(DynamicContentVariationRequestSchema, {
      minItems: 1,
      description:
        'The variations of the dynamic content, one per locale and optionally per brand. Set `brand_id` on a variation to override the all-brands value for that brand. At least one is required.',
    }),
  },
  {
    title: 'Create Dynamic Content Request',
    description: 'The request payload for creating dynamic content.',
  },
)

export const DynamicContentUpdateRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Support phone number',
        description:
          "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
      }),
    ),
    default_locale: t.Optional(
      t.String({
        example: 'en',
        description:
          "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
      }),
    ),
    variations: t.Optional(
      t.Array(DynamicContentVariationRequestSchema, {
        minItems: 1,
        description:
          "The full set of variations. Existing variations that aren't included are deleted.",
      }),
    ),
  },
  {
    title: 'Update Dynamic Content Request',
    description:
      'The request payload for updating dynamic content. All fields are optional — only provided fields are updated.',
  },
)

export const ContentSearchArticleContentItemSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('article_content', {
        example: 'article_content',
        description: 'Always `article_content`.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '678', description: 'The unique identifier of the article content.' }),
    ),
    title: t.Optional(
      t.String({ example: 'Billing FAQ', description: 'The localized title of the article.' }),
    ),
    locale: t.Optional(
      t.String({ example: 'en', description: 'The locale of this article content.' }),
    ),
  },
  {
    title: 'Content Search Article Content Item',
    description:
      'A single locale variant of a help center article returned from Knowledge Hub search.',
  },
)

export const ContentSearchArticleItemSchema = t.Object(
  {
    type: t.Literal('article', { example: 'article', description: 'Always `article`.' }),
    id: t.Optional(
      t.String({ example: '345', description: 'The unique identifier of the article.' }),
    ),
    title: t.Optional(
      t.String({ example: 'Billing FAQ', description: "The article's canonical title." }),
    ),
    contents: t.Optional(
      t.Array(ContentSearchArticleContentItemSchema, {
        description: 'One entry per locale of the article.',
      }),
    ),
  },
  {
    title: 'Content Search Article Item',
    description:
      'A help center article result from Knowledge Hub search, with one nested `article_content` entry per locale.',
  },
)

export const ContentSearchDefaultItemSchema = t.Object(
  {
    type: t.UnionEnum(
      ['content_snippet', 'external_content', 'file_source_content', 'internal_article'],
      { example: 'content_snippet', description: 'The kind of content item.', default: undefined },
    ),
    id: t.Optional(
      t.String({ example: '123', description: 'The unique identifier of the content item.' }),
    ),
    title: t.Optional(
      t.String({ example: 'Billing FAQ', description: 'The display title of the content item.' }),
    ),
  },
  {
    title: 'Content Search Default Item',
    description:
      'The flat result shape returned from Knowledge Hub search for content snippets, external pages, uploaded files, and internal articles.',
  },
)

export const ContentSearchResultSchema = t.Union(
  [ContentSearchDefaultItemSchema, ContentSearchArticleItemSchema],
  {
    title: 'Content Search Result',
    description:
      'A single search result. The `type` field discriminates between the flat shape used for snippets, external pages, files, and internal articles, and the nested shape used for help center articles.',
  },
)

export const ContentSearchResponseSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'Always `list`.' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'Total number of results matching the query.',
      }),
    ),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('pages', { example: 'pages' })),
          page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The current page number.',
            }),
          ),
          per_page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'Number of results per page.',
            }),
          ),
          total_pages: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'Total number of pages of results.',
            }),
          ),
          next: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://api.intercom.io/content/search?query=billing&per_page=10&page=2',
              description: 'A link to the next page of results. Omitted when on the last page.',
            }),
          ),
          prev: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://api.intercom.io/content/search?query=billing&per_page=10&page=1',
              description:
                'A link to the previous page of results. Omitted when on the first page.',
            }),
          ),
        },
        { description: 'Pagination metadata, including links to neighbouring pages.' },
      ),
    ),
    data: t.Optional(
      t.Array(ContentSearchResultSchema, {
        description:
          "The list of matched content items. Each item's `type` field determines its shape.",
      }),
    ),
  },
  {
    title: 'Content Search Response',
    description: 'A paginated list of Knowledge Hub content results matching a search query.',
  },
)

export const ConversationRatingSchema = t.Union([
  t.Object(
    {
      rating: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 5,
          description: 'The rating, between 1 and 5, for the conversation.',
        }),
      ),
      remark: t.Optional(
        t.String({
          example: '',
          description: 'An optional field to add a remark to correspond to the number rating',
        }),
      ),
      created_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1671028894,
          description: 'The time the rating was requested in the conversation being rated.',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1671028894,
          description: 'The time the rating was last updated.',
        }),
      ),
      contact: t.Optional(ContactReferenceSchema),
      teammate: t.Optional(
        t.Union([
          t.Object(
            {
              type: t.Optional(
                t.UnionEnum(['admin', 'team', 'bot', 'workflow'], {
                  example: 'admin',
                  description:
                    'The type of the rated actor. `workflow` when a workflow requested the rating and no teammate took part.',
                  default: undefined,
                }),
              ),
              id: t.Optional(
                t.String({
                  example: '123',
                  description: 'The unique identifier for the rated actor.',
                }),
              ),
            },
            {
              title: 'Conversation Rating Teammate',
              description: 'The teammate, bot or workflow the rating is attributed to.',
            },
          ),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Conversation Rating',
      description:
        'The Conversation Rating object which contains information on the rating and/or remark added by a Contact and the Admin assigned to the conversation.',
    },
  ),
  t.Null(),
])

export const ConversationSourceAuthorSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'admin', description: 'The type of the author.' })),
    id: t.Optional(
      t.Union([t.String({ example: '274', description: 'The id of the author.' }), t.Null()]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Jane Doe', description: 'The name of the author.' }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'jane.doe@example.com',
          description: 'The email of the author.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Conversation source author',
    description: 'The author who started the conversation. Can be a Contact, Admin, or Bot.',
  },
)

export const PartAttachmentSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'upload', description: 'The type of attachment' })),
    name: t.Optional(
      t.String({ example: 'example.png', description: 'The name of the attachment' }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://picsum.photos/200/300',
        description: 'The URL of the attachment',
      }),
    ),
    content_type: t.Optional(
      t.String({ example: 'image/png', description: 'The content type of the attachment' }),
    ),
    filesize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The size of the attachment',
      }),
    ),
    width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The width of the attachment',
      }),
    ),
    height: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The height of the attachment',
      }),
    ),
  },
  { title: 'Part attachment', description: 'The file attached to a part' },
)

export const EmailAddressHeaderSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'from', description: 'The type of email address header' }),
    ),
    email_address: t.Optional(
      t.String({ example: 'jdoe@example.com', description: 'The email address' }),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Joe Example',
          description: 'The name associated with the email address',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Email Address Header',
    description:
      'Contains data for an email address header for a conversation part that was sent as an email.',
  },
)

export const SourceEmailMessageMetadataSchema = t.Object(
  {
    message_id: t.Optional(
      t.Union([
        t.String({
          example: '<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>',
          description:
            'The unique identifier for the email message as specified in the Message-ID header',
        }),
        t.Null(),
      ]),
    ),
    subject: t.Optional(
      t.String({ example: 'Question about my order', description: 'The subject of the email' }),
    ),
    email_address_headers: t.Optional(
      t.Array(EmailAddressHeaderSchema, {
        title: 'Email Address Headers',
        description: 'A list of an email address headers.',
      }),
    ),
    history: t.Optional(
      t.String({
        example:
          '<div><span>On Jan 28, wrote:</span><blockquote>Previous thread</blockquote></div>',
        description:
          'The HTML content of any quoted or forwarded email history from the initial inbound message',
      }),
    ),
  },
  {
    title: 'Email Message Metadata',
    description: 'Contains metadata if the message was sent as an email',
  },
)

export const ConversationSourceSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'email', description: 'The origin of this conversation.' }),
    ),
    id: t.Optional(
      t.Union([t.String({ example: '3', description: 'The id of the source message.' }), t.Null()]),
    ),
    delivered_as: t.Optional(
      t.String({
        example: 'operator_initiated',
        description: 'How the conversation was initiated.',
      }),
    ),
    recipients: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            type: t.Optional(
              t.String({
                example: 'to',
                description: 'The recipient type. One of `to`, `cc`, or `bcc`.',
              }),
            ),
            email: t.Optional(
              t.String({
                format: 'email',
                example: 'user@example.com',
                description: 'The recipient email address.',
              }),
            ),
            drop_reason: t.Optional(
              t.Union([
                t.String({
                  example: null,
                  description: 'The reason this recipient was dropped, if applicable.',
                }),
                t.Null(),
              ]),
            ),
          }),
          {
            description:
              'The recipients of the source message. Only present for email conversations.',
          },
        ),
        t.Null(),
      ]),
    ),
    reply_to: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            email: t.Optional(
              t.String({
                format: 'email',
                example: 'replies@example.com',
                description: 'The Reply-To email address.',
              }),
            ),
            name: t.Optional(
              t.Union([
                t.String({
                  example: 'Support Team',
                  description: 'The display name associated with the Reply-To address.',
                }),
                t.Null(),
              ]),
            ),
          }),
          {
            description:
              "The Reply-To header addresses of the source message, where a reply will be routed. Can differ from the sender's From address. Only present for email conversations.",
          },
        ),
        t.Null(),
      ]),
    ),
    subject: t.Optional(
      t.String({
        example: '',
        description:
          'Optional. The message subject. For Twitter, this will show a generic message regarding why the subject is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
      }),
    ),
    body: t.Optional(
      t.String({
        example: '<p>Hey there!</p>',
        description:
          'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
      }),
    ),
    author: t.Optional(ConversationSourceAuthorSchema),
    attachments: t.Optional(
      t.Array(PartAttachmentSchema, { description: 'A list of attachments for the part.' }),
    ),
    url: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'The URL where the conversation was started. For Twitter, Email, and Bots, this will be blank.',
        }),
        t.Null(),
      ]),
    ),
    redacted: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether or not the source message has been redacted. Only applicable for contact initiated messages.',
      }),
    ),
    email_message_metadata: t.Optional(SourceEmailMessageMetadataSchema),
  },
  {
    title: 'Conversation source',
    description:
      'The type of the conversation part that started this conversation. Can be Contact, Admin, Campaign, Automated or Operator initiated.',
  },
)

export const ConversationContactsSchema = t.Object(
  {
    type: t.Optional(t.Literal('contact.list', { example: 'contact.list', description: '' })),
    contacts: t.Optional(
      t.Array(ContactReferenceSchema, {
        description:
          'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
      }),
    ),
  },
  {
    title: 'Contacts',
    description:
      'The list of contacts (users or leads) involved in this conversation. This will only contain one customer unless more were added via the group conversation feature.',
  },
)

export const ConversationTeammatesSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({ example: 'admin.list', description: 'The type of the object - `admin.list`.' }),
      ),
      admins: t.Optional(
        t.Array(ReferenceSchema, {
          description:
            'The list of teammates who participated in the conversation (wrote at least one conversation part).',
        }),
      ),
    },
    {
      title: 'Conversation teammates',
      description:
        'The list of teammates who participated in the conversation (wrote at least one conversation part).',
    },
  ),
  t.Null(),
])

export const AiTopicSubtopicSchema = t.Object(
  {
    topic_name: t.Optional(
      t.String({ example: 'Billing', description: 'The name of the AI-generated topic.' }),
    ),
    subtopic_name: t.Optional(
      t.Union([
        t.String({
          example: 'Payment Issues',
          description: 'The name of the AI-generated subtopic, if any.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 42,
          description: 'The id of the subtopic.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'AI Topic and Subtopic',
    description:
      'A single AI-generated topic and subtopic classification for a conversation. Surfaced inside `custom_attributes` under the "AI Topic and Subtopic" key as an array of these objects. Requires the AI add-on; the key is omitted when the conversation has no classification.',
  },
)

export const CxScoreReasonSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Resolution speed', description: 'The name of the reason.' }),
    ),
    value: t.Optional(
      t.String({ example: 'Fast', description: 'The value recorded for the reason.' }),
    ),
  },
  {
    title: 'CX Score reason',
    description:
      'A single reason behind a conversation\'s CX Score. Surfaced inside `custom_attributes` under the "CX Score reasons" key as an array of these objects.',
  },
)

export const CustomObjectInstanceSchema = t.Union([
  t.Object(
    {
      id: t.Optional(
        t.String({
          example: 16032025,
          description: 'The Intercom defined id representing the custom object instance.',
        }),
      ),
      external_id: t.Optional(
        t.String({
          example: '0001d1c1e65a7a19e9f59ae2',
          description: 'The id you have defined for the custom object instance.',
        }),
      ),
      external_created_at: t.Optional(
        t.Union([
          t.Integer({
            format: 'date-time',
            maximum: 9007199254740991,
            example: 1571672154,
            description:
              'The time when the Custom Object instance was created in the external system it originated from.',
          }),
          t.Null(),
        ]),
      ),
      external_updated_at: t.Optional(
        t.Union([
          t.Integer({
            format: 'date-time',
            maximum: 9007199254740991,
            example: 1571672154,
            description:
              'The time when the Custom Object instance was last updated in the external system it originated from.',
          }),
          t.Null(),
        ]),
      ),
      created_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1671028894,
          description: 'The time the attribute was created as a UTC Unix timestamp',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1671028894,
          description: 'The time the attribute was last updated as a UTC Unix timestamp',
        }),
      ),
      type: t.Optional(
        t.String({
          example: 'Order',
          description:
            'The identifier of the custom object type that defines the structure of the custom object instance.',
        }),
      ),
      custom_attributes: t.Optional(
        t.Record(
          t.String(),
          t.Union([
            t.Union([t.String(), t.Null()]),
            t.Integer({ maximum: 9007199254740991 }),
            t.Number(),
            t.Boolean(),
            t.Object({}),
          ]),
          {
            example: { order_number: 'ORDER-12345', total_amount: 99.99 },
            description:
              'The custom attributes you have set on the custom object instance.\n\nEach value is returned with the type of the attribute it is set on: a string, integer, number or boolean, or `null` when the attribute is unset. A list attribute returns the label of the selected option. A reference attribute returns an object holding the referenced records, under `contacts` for a contact reference, `conversations` for a conversation reference, or `instances` for a reference to another custom object type.',
          },
        ),
      ),
    },
    {
      title: 'Custom Object Instance',
      description:
        'A Custom Object Instance represents an instance of a custom object type. This allows you to create and set custom attributes to store data about your customers that is not already captured by Intercom. The parent object includes recommended default attributes and you can add your own custom attributes.',
    },
  ),
  t.Null(),
])

export const CustomObjectInstanceListSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'order.list' })),
    instances: t.Optional(
      t.Array(CustomObjectInstanceSchema, {
        description:
          'The list of associated custom object instances for a given reference attribute on the parent object.',
      }),
    ),
  },
  {
    title: 'Custom Object Instances',
    description:
      'The list of associated custom object instances for a given reference attribute on the parent object.',
  },
)

export const CustomAttributesSchema = t.Object(
  {
    'AI Topic and Subtopic': t.ReadonlyOptional(
      t.Array(AiTopicSubtopicSchema, {
        example: [{ topic_name: 'Billing', subtopic_name: 'Payment Issues', id: 42 }],
        description:
          'Read-only AI Insights classification of the conversation. Present only with the AI add-on; omitted when the conversation has no classification.',
        readOnly: true,
      }),
    ),
    'CX Score reasons': t.ReadonlyOptional(
      t.Array(CxScoreReasonSchema, {
        example: [{ name: 'Resolution speed', value: 'Fast' }],
        description:
          "Read-only reasons behind the conversation's CX Score. Intercom generates this attribute, so it cannot be set. Omitted when the conversation has no CX Score reasons.",
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: t.Union([
      t.String(),
      t.Integer({ maximum: 9007199254740991 }),
      t.Number(),
      t.Boolean(),
      DatetimeSchema,
      CustomObjectInstanceListSchema,
    ]),
    example: {
      paid_subscriber: true,
      monthly_spend: 155.5,
      team_mates: 9,
      start_date_iso8601: '2023-03-04T09:46:14Z',
      end_date_timestamp: 1677923174,
      'CX Score rating': 4,
      'CX Score explanation':
        'The conversation was resolved quickly and the customer expressed satisfaction with the outcome.',
      'AI Topic and Subtopic': [{ topic_name: 'Billing', subtopic_name: 'Payment Issues', id: 42 }],
      'CX Score reasons': [{ name: 'Resolution speed', value: 'Fast' }],
    },
    title: 'Custom Attributes',
    description:
      'An object containing the custom attributes on a conversation as key-value pairs. For relationship attributes the value is a list of custom object instance models. System-defined attributes such as "AI Topic and Subtopic", "CX Score rating", "CX Score explanation" and "CX Score reasons" may also be included.',
  },
)

export const ConversationFirstContactReplySchema = t.Union([
  t.Object(
    {
      created_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597223,
          description: '',
        }),
      ),
      type: t.Optional(t.String({ example: 'conversation', description: '' })),
      url: t.Optional(
        t.Union([
          t.String({ example: 'https://developers.intercom.com/', description: '' }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'First contact reply',
      description:
        'An object containing information on the first users message. For a contact initiated message this will represent the users original message.',
    },
  ),
  t.Null(),
])

export const SlaAppliedSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({ example: 'conversation_sla_summary', description: 'object type' }),
      ),
      sla_name: t.Optional(
        t.String({
          example: '',
          description: 'The name of the SLA as given by the teammate when it was created.',
        }),
      ),
      sla_status: t.Optional(
        t.UnionEnum(['hit', 'missed', 'canceled', 'active'], {
          example: 'hit',
          description:
            'SLA statuses:\n            - `hit`: If there’s at least one hit event in the underlying sla_events table, and no “missed” or “canceled” events for the conversation.\n            - `missed`: If there are any missed sla_events for the conversation and no canceled events. If there’s even a single missed sla event, the status will always be missed. A missed status is not applied when the SLA expires, only the next time a teammate replies.\n            - `active`: An SLA has been applied to a conversation, but has not yet been fulfilled. SLA status is active only if there are no “hit, “missed”, or “canceled” events.',
          default: undefined,
        }),
      ),
    },
    {
      title: 'Applied SLA',
      description:
        'The SLA Applied object contains the details for which SLA has been applied to this conversation.\nImportant: if there are any canceled sla_events for the conversation - meaning an SLA has been manually removed from a conversation, the sla_status will always be returned as null.\n',
    },
  ),
  t.Null(),
])

export const ConversationResponseTimeSchema = t.Object(
  {
    team_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Id of the assigned team.',
      }),
    ),
    team_name: t.Optional(
      t.String({
        example: 'Team One',
        description:
          'Name of the assigned Team, null if team does not exist, Unassigned if no team is assigned.',
      }),
    ),
    response_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2310,
        description: 'First response time of assigned team in seconds.',
      }),
    ),
  },
  {
    title: 'Conversation response time',
    description: 'Details of first response time of assigned team in seconds.',
  },
)

export const ConversationStatisticsSchema = t.Union([
  t.Object(
    {
      type: t.Optional(t.String({ example: 'conversation_statistics', description: '' })),
      time_to_assignment: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2310,
          description: 'Duration until last assignment before first admin reply. In seconds.',
        }),
      ),
      time_to_admin_reply: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2310,
          description:
            'Duration until first admin reply. Subtracts out of business hours. In seconds.',
        }),
      ),
      time_to_first_close: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2310,
          description:
            'Duration until conversation was closed first time. Subtracts out of business hours. In seconds.',
        }),
      ),
      time_to_last_close: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2310,
          description:
            'Duration until conversation was closed last time. Subtracts out of business hours. In seconds.',
        }),
      ),
      median_time_to_reply: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2310,
          description:
            'Median based on all admin replies after a contact reply. Subtracts out of business hours. In seconds.',
        }),
      ),
      first_contact_reply_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of first text conversation part from a contact.',
        }),
      ),
      first_assignment_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of first assignment after first_contact_reply_at.',
        }),
      ),
      first_admin_reply_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of first admin reply after first_contact_reply_at.',
        }),
      ),
      first_close_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of first close after first_contact_reply_at.',
        }),
      ),
      last_assignment_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of last assignment after first_contact_reply_at.',
        }),
      ),
      last_assignment_admin_reply_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of first admin reply since most recent assignment.',
        }),
      ),
      last_contact_reply_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of the last conversation part from a contact.',
        }),
      ),
      last_admin_reply_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of the last conversation part from an admin.',
        }),
      ),
      last_close_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597233,
          description: 'Time of the last conversation close.',
        }),
      ),
      last_closed_by_id: t.Optional(
        t.String({
          example: 'c3po',
          description:
            'The last admin who closed the conversation. Returns a reference to an Admin object.',
        }),
      ),
      count_reopens: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of reopens after first_contact_reply_at.',
        }),
      ),
      count_assignments: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of assignments after first_contact_reply_at.',
        }),
      ),
      count_conversation_parts: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Total number of conversation parts.',
        }),
      ),
      assigned_team_first_response_time: t.Optional(
        t.Array(ConversationResponseTimeSchema, {
          description: 'An array of conversation response time objects',
        }),
      ),
      assigned_team_first_response_time_in_office_hours: t.Optional(
        t.Array(ConversationResponseTimeSchema, {
          description: 'An array of conversation response time objects within office hours',
        }),
      ),
      handling_time: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2310,
          description: 'Time from conversation assignment to conversation close in seconds.',
        }),
      ),
      adjusted_handling_time: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 1800,
            description:
              'Adjusted handling time for conversation in seconds. This is the active handling time excluding idle periods when teammates are not actively working on the conversation.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Conversation statistics',
      description:
        'A Statistics object containing all information required for reporting, with timestamps and calculated metrics.',
    },
  ),
  t.Null(),
])

export const LinkedObjectSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['ticket', 'conversation'], {
        example: 'ticket',
        description: 'ticket or conversation',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ example: '7583', description: 'The ID of the linked object' })),
    category: t.Optional(
      t.Union([
        t.Union([t.Literal('Customer'), t.Literal('Back-office'), t.Literal('Tracker'), t.Null()], {
          example: 'Customer',
          description: 'Category of the Linked Ticket Object.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Linked Object', description: 'A linked conversation or ticket.' },
)

export const LinkedObjectListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'Always list.' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'The total number of linked objects.',
      }),
    ),
    has_more: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether or not there are more linked objects than returned.',
      }),
    ),
    data: t.Optional(
      t.Array(LinkedObjectSchema, {
        description: 'An array containing the linked conversations and linked tickets.',
      }),
    ),
  },
  {
    title: 'Linked Objects',
    description:
      'An object containing metadata about linked conversations and linked tickets. Up to 1000 can be returned.',
  },
)

export const ConversationChannelSchema = t.Object(
  {
    initial: t.Optional(
      t.Union([
        t.String({
          example: 'messenger',
          description:
            'The channel through which the conversation was originally initiated. Possible values include `messenger`, `zendesk_sunshine`, `zendesk_ticket`, `twitter`, `email`. Returns `null` if channel data is unavailable.',
        }),
        t.Null(),
      ]),
    ),
    current: t.Optional(
      t.Union([
        t.String({
          example: 'messenger',
          description:
            'The current channel of the conversation. May differ from `initial` if the conversation was migrated between channels. Returns `null` if channel data is unavailable.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Conversation Channel',
    description:
      'The channel through which a conversation was originally initiated and its current channel.',
  },
)

export const FileAttributeSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'upload' })),
    name: t.Optional(t.String({ example: 'Screenshot.png', description: 'The name of the file' })),
    url: t.Optional(
      t.String({
        example: 'https://intercom-attachments-1.com/.../Screenshot.png',
        description:
          'The url of the file. This is a temporary URL and will expire after 30 minutes.',
      }),
    ),
    content_type: t.Optional(t.String({ example: 'image/png', description: 'The type of file' })),
    filesize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 11308309,
        description: 'The size of the file in bytes',
      }),
    ),
    width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3024,
        description: 'The width of the file in pixels, if applicable',
      }),
    ),
    height: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1964,
        description: 'The height of the file in pixels, if applicable',
      }),
    ),
  },
  { title: 'File', description: 'The value describing a file upload set for a custom attribute' },
)

export const ConversationExternalReferenceSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'zendesk_ticket',
        description:
          'The type of external system the reference points to. Possible values include `zendesk_ticket`, `zendesk_sunshine_conversation`, `salesforce_case`, `salesforce_in_app_message_conversation`, `freshdesk_ticket`, `freshchat_conversation`, `hubspot_conversation`, `custom_helpdesk_conversation`, `api_conversation`.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '3633338',
        description:
          'The identifier of the record in the external system. Always serialized as a string, since some external IDs exceed 32-bit integer range.',
      }),
    ),
  },
  {
    title: 'Conversation External Reference',
    description:
      'A reference linking a conversation to a record in an external helpdesk or CRM system, surfaced for Fin Standalone workspaces.',
  },
)

export const ConversationMonitorEvaluationSchema = t.Object(
  {
    monitor_id: t.Optional(
      t.String({
        example: '12345',
        description: 'The unique identifier of the monitor that produced this evaluation.',
      }),
    ),
    monitor_name: t.Optional(
      t.Union([
        t.String({
          example: 'Customer complaint handling',
          description:
            'The name of the monitor at the time of evaluation. Null if the monitor has since been deleted.',
        }),
        t.Null(),
      ]),
    ),
    monitor_type: t.Optional(
      t.Union([
        t.String({
          example: 'prompt',
          description: 'The type of the monitor. Null if the monitor has since been deleted.',
        }),
        t.Null(),
      ]),
    ),
    result: t.Optional(
      t.String({
        example: 'included',
        description:
          "The evaluation outcome reported by the monitor: `included` (the conversation matches the monitor's criteria), `excluded`, `error` or `awaiting_async_data`.",
      }),
    ),
    explanation: t.Optional(
      t.Union([
        t.String({
          example: 'The customer mentioned wanting a refund without resolution.',
          description:
            'The reasoning provided by the monitor for its result. May be null if no reasoning was generated.',
        }),
        t.Null(),
      ]),
    ),
    evaluated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1719493065,
          description:
            "The time the monitor evaluated this conversation. Null in the rare case the underlying record's timestamp is not yet set.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Conversation Monitor Evaluation',
    description:
      'A QA monitor evaluation of this conversation. Returned in the `monitor_evaluations` array on conversation responses when `include_monitors=true` is passed.',
  },
)

export const ConversationScorecardReviewedTeammateSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['ai', 'admin'], {
        example: 'admin',
        description:
          'The kind of reviewee. `ai` if the conversation was handled by Fin or scored without a specific teammate; `admin` if a specific teammate was reviewed.',
        default: undefined,
      }),
    ),
    admin_id: t.Optional(
      t.Union([
        t.String({
          example: '991267715',
          description: 'The id of the admin who was reviewed. Present only when `type` is `admin`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Reviewed Teammate',
    description:
      'The teammate (or AI agent) whose handling of the conversation was reviewed by this scorecard.',
  },
)

export const ConversationScorecardReviewerSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['ai', 'admin'], {
          example: 'admin',
          description:
            'The kind of reviewer. `ai` if the review is assigned to Fin; `admin` if it is assigned to a teammate.',
          default: undefined,
        }),
      ),
      admin_id: t.Optional(
        t.Union([
          t.String({
            example: '884120017',
            description:
              'The id of the admin the review is assigned to. Present only when `type` is `admin`.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Reviewer',
      description:
        'Who the review of this scorecard is assigned to. `ai` when it is assigned to Fin; `admin` when it is assigned to a teammate. Null when no review exists for this scorecard or the review is unassigned.',
    },
  ),
  t.Null(),
])

export const ConversationScorecardSubmittedBySchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['ai', 'admin'], {
          example: 'admin',
          description:
            'The kind of submitter. `ai` if Fin submitted the review; `admin` if a teammate did.',
          default: undefined,
        }),
      ),
      admin_id: t.Optional(
        t.Union([
          t.String({
            example: '884120017',
            description:
              'The id of the admin who submitted the review. Present only when `type` is `admin`.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Submitted By',
      description:
        'Who last submitted the review of this scorecard, which can differ from the `reviewer` it is assigned to. `ai` when Fin submitted it; `admin` when a teammate did. Null while the review is unreviewed or when no review exists for this scorecard.',
    },
  ),
  t.Null(),
])

export const ConversationScorecardRevisedBySchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['ai', 'admin'], {
          example: 'admin',
          description:
            'The kind of reviser. `ai` if Fin changed the review; `admin` if a teammate did.',
          default: undefined,
        }),
      ),
      admin_id: t.Optional(
        t.Union([
          t.String({
            example: '884120017',
            description:
              'The id of the admin who last changed the review. Present only when `type` is `admin`.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Revised By',
      description:
        'Who last changed the review of this scorecard after it was submitted. `ai` when Fin made the change; `admin` when a teammate did. Null while the review is unreviewed, when it has not been changed since it was submitted, or when no review exists for this scorecard.',
    },
  ),
  t.Null(),
])

export const ConversationScorecardNoteAuthorSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.UnionEnum(['ai', 'admin'], {
          example: 'admin',
          description:
            'The kind of author. `admin` when a teammate wrote the note; `ai` when Fin did.',
          default: undefined,
        }),
      ),
      admin_id: t.Optional(
        t.Union([
          t.String({
            example: '884120017',
            description:
              'The id of the admin who wrote the note. Present only when `type` is `admin`.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Note Author',
      description:
        'Who wrote the note. Null when the teammate who wrote it has since been deleted.',
    },
  ),
  t.Null(),
])

export const ConversationScorecardNoteSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '9001', description: 'The id of the note.' })),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1734537900,
        description: 'The time the note was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1734537900,
        description:
          'The time the note was last edited. Equal to `created_at` when the note has never been edited.',
      }),
    ),
    author: t.Optional(ConversationScorecardNoteAuthorSchema),
    body: t.Optional(
      t.String({
        example: 'Great empathy in the second reply.',
        description:
          'The text of the note exactly as the teammate entered it. Plain text; it is not rendered as HTML.',
      }),
    ),
  },
  {
    title: 'Scorecard Note',
    description: 'A note a teammate left on the QA review of this scorecard.',
  },
)

export const ConversationScorecardEvaluatorReasonSchema = t.Object(
  {
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Clear and concise',
          description: "The name of the reason. Null if the reason's name could not be resolved.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Evaluator Reason',
    description: "A single structured reason assigned to an evaluator's result.",
  },
)

export const ConversationScorecardEvaluatorResultSchema = t.Object(
  {
    value: t.Optional(
      t.Union([
        t.String({
          example: 'pass',
          description:
            "The evaluator's selected value (typically a label such as `pass`, `fail`, or a category identifier).",
        }),
        t.Null(),
      ]),
    ),
    value_label: t.Optional(
      t.String({
        example: 'Pass',
        description:
          'The label of the rating option matching `value` (for example `Needs improvement`). Omitted when the label could not be resolved.',
      }),
    ),
    source: t.Optional(
      t.Union([
        t.String({
          example: 'ai',
          description: 'The origin of the result (for example, `ai` or `human`).',
        }),
        t.Null(),
      ]),
    ),
    reasoning: t.Optional(
      t.Union([
        t.String({
          example: 'The agent acknowledged the issue and resolved it within the same response.',
          description: 'A free-text explanation of the result.',
        }),
        t.Null(),
      ]),
    ),
    reason_ids: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['101', '102'],
          description: 'Identifiers for structured reasons assigned to the result, if any.',
        }),
        t.Null(),
      ]),
    ),
    reasons: t.Optional(
      t.Array(ConversationScorecardEvaluatorReasonSchema, {
        example: [{ name: 'Clear and concise' }, { name: 'Empathetic tone' }],
        description:
          'The structured reasons chosen for this result. Omitted when none were chosen.',
      }),
    ),
    other_text: t.Optional(
      t.Union([
        t.String({
          example: 'Agent acknowledged the issue but missed the follow-up question about billing.',
          description:
            'Free-text entered by the reviewer to supplement or stand in for the structured `reason_ids` — typically captured when the reviewer selects an "Other" option or adds a custom note. Null when not provided.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Conversation Scorecard Evaluator Result',
    description: 'The outcome of a single evaluator within a scorecard.',
  },
)

export const ConversationScorecardEvaluatorSchema = t.Object(
  {
    evaluator_id: t.Optional(
      t.String({
        example: '54321',
        description: 'The unique identifier of the evaluator (criterion) within the scorecard.',
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Tone of voice',
          description:
            "The name of the evaluator (criterion). Null if the evaluator's name could not be resolved.",
        }),
        t.Null(),
      ]),
    ),
    result: t.Optional(t.Union([ConversationScorecardEvaluatorResultSchema, t.Null()])),
  },
  {
    title: 'Conversation Scorecard Evaluator',
    description:
      'A single evaluator within a scorecard, including its result for this conversation.',
  },
)

export const ConversationScorecardSchema = t.Object(
  {
    scorecard_id: t.Optional(
      t.String({
        example: '67890',
        description: 'The unique identifier of the scorecard definition.',
      }),
    ),
    scorecard_version_id: t.Optional(
      t.String({
        example: '67891',
        description:
          'The unique identifier of the specific scorecard version that produced this result.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Standard QA Review', description: 'The name of the scorecard.' }),
    ),
    scorecard_type: t.Optional(
      t.String({ example: 'human', description: 'The type of scorecard.' }),
    ),
    passed: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Whether the conversation passed the scorecard. Null when the scorecard has not been scored.',
        }),
        t.Null(),
      ]),
    ),
    score: t.Optional(
      t.Union([
        t.Number({
          example: 0.85,
          description:
            'The numeric score for the scorecard. Null when the scorecard has not been scored.',
        }),
        t.Null(),
      ]),
    ),
    ai_score: t.Optional(
      t.Union([
        t.Number({
          example: 0.9,
          description:
            'The numeric score produced by AI evaluation, if applicable. Null when not AI-scored.',
        }),
        t.Null(),
      ]),
    ),
    evaluated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1719493065,
          description:
            "The time the scorecard was last evaluated. Null in the rare case the underlying record's timestamp is not yet set.",
        }),
        t.Null(),
      ]),
    ),
    reviewed_teammate: t.Optional(ConversationScorecardReviewedTeammateSchema),
    reviewer: t.Optional(ConversationScorecardReviewerSchema),
    review_status: t.Optional(
      t.Union([
        t.UnionEnum(
          ['unreviewed', 'submitted', 'passed_review', 'needs_fix', 'wont_fix', 'fix_complete'],
          {
            example: 'submitted',
            description:
              "The status of the review of this scorecard, as shown in the QA reviews list in Intercom. `unreviewed` while the review is waiting for a reviewer's verdict; `submitted` once the review has been submitted; `passed_review`, `needs_fix`, `wont_fix` or `fix_complete` when a teammate set a specific outcome. Null when no review exists for this scorecard.",
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    submitted_by: t.Optional(ConversationScorecardSubmittedBySchema),
    revised_by: t.Optional(ConversationScorecardRevisedBySchema),
    notes: t.Optional(
      t.Array(ConversationScorecardNoteSchema, {
        example: [
          {
            id: '9001',
            created_at: 1734537900,
            updated_at: 1734537900,
            author: { type: 'admin', admin_id: '884120017' },
            body: 'Great empathy in the second reply.',
          },
        ],
        description:
          'The notes teammates left on the QA review linked to this scorecard entry. Empty when the scorecard has no linked review.',
      }),
    ),
    evaluators: t.Optional(
      t.Array(ConversationScorecardEvaluatorSchema, {
        description: 'Per-evaluator results within this scorecard.',
      }),
    ),
  },
  {
    title: 'Conversation Scorecard',
    description:
      'A QA scorecard result for this conversation. Returned in the `scorecards` array on conversation responses when `include_scorecards=true` is passed.',
  },
)

export const ConversationListItemSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'conversation', description: 'Always conversation.' })),
    id: t.Optional(
      t.String({ example: '1295', description: 'The id representing the conversation.' }),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Conversation Title',
          description: 'The title given to the conversation.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the conversation was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597260,
        description: 'The last time the conversation was updated.',
      }),
    ),
    waiting_since: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description:
            'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
        }),
        t.Null(),
      ]),
    ),
    snoozed_until: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description:
            'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
        }),
        t.Null(),
      ]),
    ),
    open: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates whether a conversation is open (true) or closed (false).',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['open', 'closed', 'snoozed'], {
        example: 'open',
        description: 'Can be set to "open", "closed" or "snoozed".',
        default: undefined,
      }),
    ),
    read: t.Optional(
      t.Boolean({ example: true, description: 'Indicates whether a conversation has been read.' }),
    ),
    priority: t.Optional(
      t.UnionEnum(['none', 'low', 'medium', 'high', 'urgent'], {
        example: 'high',
        description:
          'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
        default: undefined,
      }),
    ),
    admin_assignee_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
      }),
    ),
    team_assignee_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5017691,
        description:
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
      }),
    ),
    company: t.Optional(CompanySchema),
    tags: t.Optional(TagsSchema),
    conversation_rating: t.Optional(ConversationRatingSchema),
    source: t.Optional(ConversationSourceSchema),
    contacts: t.Optional(ConversationContactsSchema),
    teammates: t.Optional(ConversationTeammatesSchema),
    custom_attributes: t.Optional(CustomAttributesSchema),
    first_contact_reply: t.Optional(ConversationFirstContactReplySchema),
    sla_applied: t.Optional(SlaAppliedSchema),
    statistics: t.Optional(ConversationStatisticsSchema),
    linked_objects: t.Optional(LinkedObjectListSchema),
    ai_agent_participated: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates whether the AI Agent participated in the conversation.',
      }),
    ),
    ai_agent: t.Optional(AiAgentSchema),
    sales_agent_participated: t.Optional(
      t.Boolean({
        example: false,
        description: 'Indicates whether the Sales Agent participated in the conversation.',
      }),
    ),
    sales_agent: t.Optional(SalesAgentSchema),
    channel: t.Optional(t.Union([ConversationChannelSchema, t.Null()])),
    topics: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.String({ example: 'topic.list', description: 'Always `topic.list`.' }),
          ),
          topics: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(t.String({ example: 'topic', description: 'Always `topic`.' })),
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 4521,
                    description: 'The id of the topic.',
                  }),
                ),
                name: t.Optional(
                  t.String({ example: 'Billing', description: 'The name of the topic.' }),
                ),
              }),
              { description: 'The topics of the conversation.' },
            ),
          ),
          total_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of topics.',
            }),
          ),
        },
        {
          description:
            "The topics of the conversation. An empty object when the workspace doesn't use topics.",
        },
      ),
    ),
    ticket: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.Optional(t.String({ example: 'ticket', description: 'Always `ticket`.' })),
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1295,
                description: "The id of the ticket's conversation.",
              }),
            ),
            url: t.Optional(
              t.String({
                example: 'https://app.intercom.com/a/apps/abcd1234/conversations/1295',
                description: 'The link to the ticket in the inbox.',
              }),
            ),
            custom_attributes: t.Optional(
              t.Record(
                t.String(),
                t.Object({
                  value: t.Optional(
                    t.Union(
                      [
                        t.Union([t.String(), t.Null()]),
                        t.Number(),
                        t.Boolean(),
                        t.Array(t.Integer({ maximum: 9007199254740991 })),
                        FileAttributeSchema,
                      ],
                      { description: 'The value of the attribute.' },
                    ),
                  ),
                  type: t.Optional(
                    t.String({ example: 'string', description: 'The data type of the attribute.' }),
                  ),
                }),
                { description: "The ticket's attributes, keyed by attribute name." },
              ),
            ),
            state: t.Optional(
              t.String({ example: 'submitted', description: 'The current state of the ticket.' }),
            ),
            ticket_type: t.Optional(
              t.String({ example: 'Bug report', description: 'The name of the ticket type.' }),
            ),
            ticket_type_description: t.Optional(
              t.String({
                example: 'Something is broken',
                description: 'The description of the ticket type.',
              }),
            ),
            ticket_type_emoji: t.Optional(
              t.Union([
                t.String({ example: '🐛', description: 'The emoji of the ticket type.' }),
                t.Null(),
              ]),
            ),
            ticket_custom_state_admin_label: t.Optional(
              t.Union([
                t.String({
                  example: 'Submitted',
                  description: "The label of the ticket's state as teammates see it.",
                }),
                t.Null(),
              ]),
            ),
            ticket_custom_state_user_label: t.Optional(
              t.Union([
                t.String({
                  example: 'Received',
                  description: "The label of the ticket's state as the customer sees it.",
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'The ticket details when the conversation is a ticket. `null` for any other conversation.',
          },
        ),
        t.Null(),
      ]),
    ),
    external_references: t.Optional(
      t.Array(ConversationExternalReferenceSchema, {
        example: [
          { type: 'zendesk_ticket', id: '3633338' },
          { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
        ],
        description:
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
      }),
    ),
    monitor_evaluations: t.Optional(
      t.Array(ConversationMonitorEvaluationSchema, {
        description:
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
      }),
    ),
    scorecards: t.Optional(
      t.Array(ConversationScorecardSchema, {
        description:
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
      }),
    ),
  },
  {
    title: 'Conversation List Item',
    description: 'The data returned about your conversations when you list or search them.',
  },
)

export const ConversationPartAuthorSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'admin', description: 'The type of the author' })),
    id: t.Optional(t.String({ example: '274', description: 'The id of the author' })),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Operator',
          description:
            'The name of the author. `null` if the author is a contact that has since been archived or deleted.',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'operator+abcd1234@intercom.io',
          description:
            'The email of the author. `null` if the author is a contact that has since been archived or deleted.',
        }),
        t.Null(),
      ]),
    ),
    from_ai_agent: t.Optional(
      t.Boolean({
        example: true,
        description: 'If this conversation part was sent by the AI Agent',
      }),
    ),
    is_ai_answer: t.Optional(
      t.Boolean({
        example: false,
        description: 'If this conversation part body was generated by the AI Agent',
      }),
    ),
  },
  {
    title: 'Conversation part author',
    description:
      'The object who initiated the conversation, which can be a Contact, Admin or Team. Bots and campaigns send messages on behalf of Admins or Teams. For Twitter, this will be blank.',
  },
)

export const EmailMessageMetadataSchema = t.Object(
  {
    subject: t.Optional(
      t.String({ example: 'Question about my order', description: 'The subject of the email' }),
    ),
    email_address_headers: t.Optional(
      t.Array(EmailAddressHeaderSchema, {
        title: 'Email Address Headers',
        description: 'A list of an email address headers.',
      }),
    ),
    message_id: t.Optional(
      t.Union([
        t.String({
          example: '<CADKw7xrXzqSn8v3mP8K8Q8yZ6K8Q8yZ6@mail.gmail.com>',
          description:
            'The unique identifier for the email message as specified in the Message-ID header',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Email Message Metadata',
    description: 'Contains metadata if the message was sent as an email',
  },
)

export const ConversationPartMetadataSchema = t.Object(
  {
    quick_reply_options: t.Optional(
      t.Array(QuickReplyOptionSchema, {
        description:
          'The quick reply options sent by the Admin or bot, presented in this conversation part.',
      }),
    ),
    quick_reply_option_uuid: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description:
          'The unique identifier for the quick reply option that was clicked by the end user.',
      }),
    ),
  },
  { title: 'Conversation Part Metadata', description: 'Metadata for a conversation part' },
)

export const ConversationAttributeUpdatedByWorkflowSchema = t.Object(
  {
    workflow: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'Workflow 1', description: 'Name of the workflow' })),
      }),
    ),
    attribute: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'flight_category', description: 'Name of the CDA updated' }),
        ),
      }),
    ),
    value: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'vip_status', description: 'Value of the CDA updated' }),
        ),
      }),
    ),
  },
  {
    title: 'Part type - conversation_attribute_updated_by_workflow',
    description:
      'Contains details about the workflow that was triggered and any Custom Data Attributes (CDAs) that were modified during the workflow execution for conversation part type <code>conversation_attribute_updated_by_workflow</code>.',
  },
)

export const ConversationAttributeUpdatedByAdminSchema = t.Object(
  {
    attribute: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'jira_issue_key', description: 'Name of the CDA updated' }),
        ),
      }),
    ),
    value: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'PROJ-007', description: 'Current value of the CDA updated' }),
        ),
        previous: t.Optional(
          t.Union([
            t.String({ example: 'PROJ-006', description: 'Previous value of the CDA' }),
            t.Null(),
          ]),
        ),
      }),
    ),
  },
  {
    title: 'Part type - conversation_attribute_updated_by_admin',
    description:
      'Contains details about Custom Data Attributes (CDAs) that were modified by an admin (operator) for conversation part type <code>conversation_attribute_updated_by_admin</code>.',
  },
)

export const ConversationAttributeUpdatedByUserSchema = t.Object(
  {
    attribute: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'Priority', description: 'Name of the CDA updated' })),
      }),
    ),
    value: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'High', description: 'Current value of the CDA updated' }),
        ),
        previous: t.Optional(
          t.Union([
            t.String({
              example: 'Medium',
              description: 'Previous value of the CDA (null for older events)',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  },
  {
    title: 'Part type - conversation_attribute_updated_by_user',
    description:
      'Contains details about Custom Data Attributes (CDAs) that were modified by a user for conversation part type <code>conversation_attribute_updated_by_user</code>.',
  },
)

export const CustomActionStartedSchema = t.Object(
  {
    action: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'Jira Create Issue', description: 'Name of the action' }),
        ),
      }),
    ),
  },
  {
    title: 'Part type - custom_action_started',
    description:
      'Contains details about name of the action that was initiated for conversation part type <code>custom_action_started</code>.',
  },
)

export const CustomActionFinishedSchema = t.Object(
  {
    action: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'Jira Create Issue', description: 'Name of the action' }),
        ),
        result: t.Optional(
          t.UnionEnum(['success', 'failed'], {
            example: 'success',
            description: 'Status of the action',
            default: undefined,
          }),
        ),
      }),
    ),
  },
  {
    title: 'Part type - custom_action_finished',
    description:
      'Contains details about final status of the completed action for conversation part type <code>custom_action_finished</code>.',
  },
)

export const OperatorWorkflowEventSchema = t.Object(
  {
    workflow: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'Custom Bot 1', description: 'The name of the workflow' }),
        ),
      }),
    ),
    event: t.Optional(
      t.Object({
        type: t.Optional(
          t.String({
            example: 'wait_finished',
            description: 'Type of the workflow event initiated',
          }),
        ),
        result: t.Optional(
          t.String({ example: 'Finsihed waiting', description: 'Result of the workflow event' }),
        ),
      }),
    ),
  },
  {
    title: 'Part type - operator_workflow_event',
    description:
      'Contains details about name of the workflow for conversation part type <code>operator_workflow_event</code>.',
  },
)

export const CallSummarySchema = t.Object(
  {
    call_id: t.Optional(
      t.String({ example: '3822007689', description: 'The id of the call the summary describes' }),
    ),
  },
  {
    title: 'Part type - call_summary',
    description:
      'Contains the id of the call the summary describes, for conversation part type <code>call_summary</code>. A conversation can contain several calls, and therefore several call summaries, so this identifies which call each summary belongs to. The id matches the <code>id</code> returned by the Calls API and by the <code>call.started</code>, <code>call.ended</code>, <code>call.recording_available</code> and <code>call.transcription_available</code> webhook topics.',
  },
)

export const AiAgentEventOtpEmailVerificationFailedSchema = t.Object(
  {
    event: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.String({ example: 'otp_email_verification_failed', description: 'The event type' }),
          ),
          value: t.Optional(
            t.String({
              example: 'OTP email verification failed',
              description: 'A readable label for the event',
            }),
          ),
          data: t.Optional(
            t.Object(
              {
                otp_email_verification_failed: t.Optional(
                  t.Object(
                    {
                      reason: t.Optional(
                        t.String({
                          example: 'no_email',
                          description:
                            'Why the one-time passcode email could not verify the contact. Treat this as a free-form string and fall back to <code>value</code> for a reason you do not recognise. <code>no_email</code> means the contact has no email address on record.',
                        }),
                      ),
                    },
                    {
                      example: { reason: 'no_email' },
                      description: 'Details of the failed verification',
                    },
                  ),
                ),
              },
              {
                example: { otp_email_verification_failed: { reason: 'no_email' } },
                description:
                  'Data recorded with the event. Empty when the failure was recorded without a reason.',
              },
            ),
          ),
        },
        {
          example: {
            type: 'otp_email_verification_failed',
            value: 'OTP email verification failed',
            data: { otp_email_verification_failed: { reason: 'no_email' } },
          },
          description: 'The event the part records',
        },
      ),
    ),
  },
  {
    title: 'Part type - ai_agent_event (otp_email_verification_failed)',
    description:
      'Contains the reason Fin could not verify a contact by one-time passcode email, for conversation part type <code>ai_agent_event</code> when the event type is <code>otp_email_verification_failed</code>. Other <code>ai_agent_event</code> event types are not described here.',
  },
)

export const EventDetailsSchema = t.Union(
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
  { title: 'Event details of Workflow & actions' },
)

export const ConversationPartSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'conversation_part', description: 'Always conversation_part' }),
    ),
    id: t.Optional(
      t.String({ example: '3', description: 'The id representing the conversation part.' }),
    ),
    part_type: t.Optional(
      t.String({ example: 'comment', description: 'The type of conversation part.' }),
    ),
    body: t.Optional(
      t.Union([
        t.String({
          example: '<p>Okay!</p>',
          description:
            'The message body, which may contain HTML. For Twitter, this will show a generic message regarding why the body is obscured. In webhook payloads for API version 2.15+, this field returns plain text.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the conversation part was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597260,
        description: 'The last time the conversation part was updated.',
      }),
    ),
    notified_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597260,
        description: 'The time the user was notified with the conversation part.',
      }),
    ),
    assigned_to: t.Optional(ReferenceSchema),
    admin_assignee_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 991267715,
          description:
            'The id of the teammate that this conversation_part assigned the conversation to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
        }),
        t.Null(),
      ]),
    ),
    team_assignee_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 5017691,
          description:
            'The id of the team that this conversation_part assigned the conversation to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
        }),
        t.Null(),
      ]),
    ),
    author: t.Optional(ConversationPartAuthorSchema),
    attachments: t.Optional(
      t.Array(PartAttachmentSchema, {
        title: 'Conversation part attachments',
        description: 'A list of attachments for the part.',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({ example: 'abcd1234', description: 'The external id of the conversation part' }),
        t.Null(),
      ]),
    ),
    redacted: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether or not the conversation part has been redacted.',
      }),
    ),
    email_message_metadata: t.Optional(EmailMessageMetadataSchema),
    metadata: t.Optional(ConversationPartMetadataSchema),
    state: t.Optional(
      t.UnionEnum(['open', 'closed', 'snoozed'], {
        example: 'open',
        description:
          'Indicates the current state of conversation when the conversation part was created.',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(TagBasicSchema, {
          description: 'A list of tags objects associated with the conversation part.',
        }),
        t.Null(),
      ]),
    ),
    event_details: t.Optional(EventDetailsSchema),
    app_package_code: t.Optional(
      t.Union([
        t.String({
          example: 'test-integration',
          description:
            'The app package code if this part was created via API. null if the part was not created via API.',
        }),
        t.Null(),
      ]),
    ),
    translations: t.Optional(
      t.Union([
        t.Object(
          {
            original: t.Optional(
              t.String({
                example: 'en',
                description:
                  'The locale code identifying the language the reply was originally written in.',
              }),
            ),
          },
          {
            additionalProperties: t.String(),
            example: { original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' },
            description:
              'A map of the reply text keyed by locale code. Backs the `conversation.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Conversation Part',
    description: 'A Conversation Part represents a message in the conversation.',
  },
)

export const ConversationPartsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation_part.list', { example: 'conversation_part.list', description: '' }),
    ),
    conversation_parts: t.Optional(
      t.Array(ConversationPartSchema, {
        title: 'Conversation Parts',
        description:
          'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
      }),
    ),
    total_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, description: '' })),
  },
  {
    title: 'Conversation Parts',
    description:
      'A list of Conversation Part objects for each part message in the conversation. This is only returned when Retrieving a Conversation, and ignored when Listing all Conversations. There is a limit of 500 parts.',
  },
)

export const ConversationSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'conversation', description: 'Always conversation.' })),
    id: t.Optional(
      t.String({ example: '1295', description: 'The id representing the conversation.' }),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Conversation Title',
          description: 'The title given to the conversation.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the conversation was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597260,
        description: 'The last time the conversation was updated.',
      }),
    ),
    waiting_since: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description:
            'The last time a Contact responded to an Admin. In other words, the time a customer started waiting for a response. Set to null if last reply is from an Admin.',
        }),
        t.Null(),
      ]),
    ),
    snoozed_until: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description:
            'If set this is the time in the future when this conversation will be marked as open. i.e. it will be in a snoozed state until this time. i.e. it will be in a snoozed state until this time.',
        }),
        t.Null(),
      ]),
    ),
    open: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates whether a conversation is open (true) or closed (false).',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['open', 'closed', 'snoozed'], {
        example: 'open',
        description: 'Can be set to "open", "closed" or "snoozed".',
        default: undefined,
      }),
    ),
    read: t.Optional(
      t.Boolean({ example: true, description: 'Indicates whether a conversation has been read.' }),
    ),
    priority: t.Optional(
      t.UnionEnum(['none', 'low', 'medium', 'high', 'urgent'], {
        example: 'high',
        description:
          'The priority level of the conversation. Returns one of none, low, medium, high, or urgent.',
        default: undefined,
      }),
    ),
    admin_assignee_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          "The id of the admin assigned to the conversation. If it's not assigned to an admin it will return 0.",
      }),
    ),
    team_assignee_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5017691,
        description:
          "The id of the team assigned to the conversation. If it's not assigned to a team it will return 0.",
      }),
    ),
    company: t.Optional(CompanySchema),
    tags: t.Optional(TagsSchema),
    conversation_rating: t.Optional(ConversationRatingSchema),
    source: t.Optional(ConversationSourceSchema),
    contacts: t.Optional(ConversationContactsSchema),
    teammates: t.Optional(ConversationTeammatesSchema),
    custom_attributes: t.Optional(CustomAttributesSchema),
    first_contact_reply: t.Optional(ConversationFirstContactReplySchema),
    sla_applied: t.Optional(SlaAppliedSchema),
    statistics: t.Optional(ConversationStatisticsSchema),
    conversation_parts: t.Optional(ConversationPartsSchema),
    linked_objects: t.Optional(LinkedObjectListSchema),
    ai_agent_participated: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates whether the AI Agent participated in the conversation.',
      }),
    ),
    ai_agent: t.Optional(AiAgentSchema),
    sales_agent_participated: t.Optional(
      t.Boolean({
        example: false,
        description: 'Indicates whether the Sales Agent participated in the conversation.',
      }),
    ),
    sales_agent: t.Optional(SalesAgentSchema),
    channel: t.Optional(t.Union([ConversationChannelSchema, t.Null()])),
    external_references: t.Optional(
      t.Array(ConversationExternalReferenceSchema, {
        example: [
          { type: 'zendesk_ticket', id: '3633338' },
          { type: 'zendesk_sunshine_conversation', id: 'abc-def-uuid' },
        ],
        description:
          'References linking this conversation to records in an external helpdesk or CRM system. Populated for Fin Standalone workspaces synced from an external platform; an empty array otherwise. Sorted alphabetically by `type` and capped at 20 entries.',
      }),
    ),
    monitor_evaluations: t.Optional(
      t.Array(ConversationMonitorEvaluationSchema, {
        description:
          'The latest QA monitor evaluation for each monitor that has evaluated this conversation, whatever its result. Only included when `include_monitors=true` is passed as a query parameter.',
      }),
    ),
    scorecards: t.Optional(
      t.Array(ConversationScorecardSchema, {
        description:
          'QA scorecard results for this conversation. Only included when `include_scorecards=true` is passed as a query parameter.',
      }),
    ),
  },
  {
    title: 'Conversation',
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  },
)

export const ConversationDeletedSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd4',
        description: 'The unique identifier for the conversation.',
      }),
    ),
    object: t.Optional(
      t.UnionEnum(['conversation', 'ticket'], {
        example: 'conversation',
        description: '`conversation`, or `ticket` when the deleted item is a ticket.',
        default: undefined,
      }),
    ),
    deleted: t.Optional(
      t.Boolean({ example: true, description: 'Whether the conversation is deleted or not.' }),
    ),
  },
  { title: 'Conversation Deleted', description: 'deleted conversation object' },
)

export const DeletedConversationItemSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'conversation',
        description: "String representing the object's type. Always has the value `conversation`.",
      }),
    ),
    id: t.Optional(
      t.String({ example: '512', description: 'The ID of the deleted conversation.' }),
    ),
    metrics_retained: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether reporting metrics are retained for this conversation ID',
      }),
    ),
    deleted_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1734537745,
        description: 'The time when the conversation was deleted.',
      }),
    ),
  },
  {
    title: 'Conversation',
    description:
      'A deleted conversation record containing its ID, metrics retained status and deletion timestamp.',
  },
)

export const CreateConversationStreamTokenRequestSchema = t.Object(
  {
    external_id: t.String({
      example: 'contact-1234',
      description: 'The external ID of the contact to issue a token for.',
    }),
  },
  { title: 'Create conversation stream token request' },
)

export const ConversationStreamTokenSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation_stream_token', {
        example: 'conversation_stream_token',
        description:
          "String representing the object's type. Always has the value `conversation_stream_token`.",
      }),
    ),
    expires_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1731241200,
        description: 'The time the token expires, as a UNIX timestamp.',
      }),
    ),
    stream: t.Optional(
      t.Object(
        {
          provider: t.Optional(
            t.String({
              example: 'ably',
              description: 'The realtime provider that delivers the stream.',
            }),
          ),
          url: t.Optional(
            t.String({ example: 'main.realtime.ably.net', description: 'The host to connect to.' }),
          ),
          channel: t.Optional(
            t.String({
              example: 'conversation_stream:abc123:6710a1b2c3d4e5f6a7b8c9d0',
              description: 'The channel to subscribe to.',
            }),
          ),
          token: t.Optional(
            t.String({ example: '<stream token>', description: 'The token to connect with.' }),
          ),
        },
        { description: 'What the client needs to connect to the stream.' },
      ),
    ),
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(
            t.Object(
              {
                href: t.Optional(
                  t.String({
                    example: 'https://api.intercom.io/conversations/stream/token',
                    description: 'The URL to request.',
                  }),
                ),
                method: t.Optional(
                  t.String({ example: 'POST', description: 'The HTTP method to use.' }),
                ),
              },
              { description: 'The request that issues a new token for the contact.' },
            ),
          ),
          revoke: t.Optional(
            t.Object(
              {
                href: t.Optional(
                  t.String({
                    example:
                      'https://api.intercom.io/conversations/stream/token?external_id=contact-1234',
                    description: 'The URL to request.',
                  }),
                ),
                method: t.Optional(
                  t.String({ example: 'DELETE', description: 'The HTTP method to use.' }),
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
    title: 'Conversation stream token',
    description:
      "A token that lets a contact's client subscribe to a realtime stream of their conversation events.",
  },
)

export const DeletedConversationListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'conversations.list',
        description:
          "String representing the object's type. Always has the value `conversations.list`.",
      }),
    ),
    conversations: t.Optional(
      t.Array(DeletedConversationItemSchema, {
        description: 'The list of deleted conversation IDs.',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Total number of items available.',
      }),
    ),
    pages: t.Optional(PagesLinkSchema),
  },
  { title: 'Conversations', description: 'A paginated list of deleted conversation IDs.' },
)

export const ConversationListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation.list', {
        example: 'conversation.list',
        description: 'Always conversation.list',
      }),
    ),
    conversations: t.Optional(
      t.Array(ConversationListItemSchema, { description: 'The list of conversation objects' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'A count of the total number of objects.',
      }),
    ),
    pages: t.Optional(CursorPagesSchema),
  },
  {
    title: 'Conversation List',
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  },
)

export const RateConversationRequestSchema = t.Object(
  {
    intercom_user_id: t.String({
      example: '6541f0a2c3d4e5f607182930',
      description: 'The unique identifier for the contact the rating request was sent to.',
    }),
    rating: t.Integer({
      minimum: 1,
      maximum: 5,
      example: 4,
      description: 'The rating, from 1 to 5.',
    }),
    remark: t.Optional(
      t.String({
        example: 'Fast and friendly',
        description: 'Free text from the contact to go with the rating.',
      }),
    ),
  },
  { title: 'Rate conversation request' },
)

export const RatedConversationSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation_rating', {
        example: 'conversation_rating',
        description:
          "String representing the object's type. Always has the value `conversation_rating`.",
      }),
    ),
    conversation_id: t.Optional(
      t.String({
        example: '215471234567890',
        description: 'The unique identifier for the conversation.',
      }),
    ),
    rating: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 4, description: 'The rating, from 1 to 5.' }),
    ),
    remark: t.Optional(
      t.Union([
        t.String({
          example: 'Fast and friendly',
          description: 'The free text left with the rating.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1793664000,
        description: 'The time the rating request was created, as a UNIX timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1793664120,
        description: 'The time the rating or remark last changed, as a UNIX timestamp.',
      }),
    ),
    customer: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.UnionEnum(['user', 'lead', 'visitor'], {
              example: 'user',
              description: 'The type of contact.',
              default: undefined,
            }),
          ),
          id: t.Optional(
            t.String({
              example: '6541f0a2c3d4e5f607182930',
              description: 'The unique identifier for the contact.',
            }),
          ),
        },
        { description: 'The contact who answered.' },
      ),
    ),
    teammate: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.UnionEnum(['admin', 'bot', 'workflow'], {
              example: 'admin',
              description: '`admin` for a teammate, `bot` for Fin, or `workflow` for a workflow.',
              default: undefined,
            }),
          ),
          id: t.Optional(
            t.String({
              example: '12345',
              description:
                'The unique identifier for the teammate, Fin or workflow. For a deleted workflow, this is the identifier recorded with the rating.',
            }),
          ),
        },
        { description: 'Who was rated.' },
      ),
    ),
  },
  { title: 'Rated conversation', description: 'The CSAT rating recorded on a conversation.' },
)

export const TicketRequestCustomAttributesSchema = t.Record(
  t.String(),
  t.Union([
    t.Union([t.String(), t.Null()]),
    t.Number(),
    t.Boolean(),
    t.Array(t.Integer({ maximum: 9007199254740991 })),
    t.Array(t.String()),
  ]),
  {
    example: { _default_title_: 'Found a bug', _default_description_: 'The button is not working' },
    title: 'Ticket Attributes',
    description:
      'The attributes set on the ticket. When setting the default title and description attributes, the attribute keys that should be used are `_default_title_` and `_default_description_`. When setting ticket type attributes of the list attribute type, the key should be the attribute name and the value of the attribute should be the list item id, obtainable by [listing the ticket type](ref:get_ticket-types). For example, if the ticket type has an attribute called `priority` of type `list`, the key should be `priority` and the value of the attribute should be the guid of the list item (e.g. `de1825a0-0164-4070-8ca6-13e22462fa7e`). For a `files` attribute, pass an array of upload ids; for a `relationship` attribute, pass an array of related object ids as strings.',
  },
)

export const ConvertConversationToTicketRequestSchema = t.Object(
  {
    ticket_type_id: t.String({
      example: '1234',
      description: 'The ID of the type of ticket you want to convert the conversation to',
    }),
    ticket_state_id: t.Optional(
      t.String({ description: 'The ID of the ticket state associated with the ticket type.' }),
    ),
    attributes: t.Optional(TicketRequestCustomAttributesSchema),
  },
  {
    title: 'Convert Ticket Request Payload',
    description: 'You can convert a Conversation to a Ticket',
  },
)

export const ConvertVisitorRequestSchema = t.Object(
  {
    type: t.String({
      example: 'user',
      description: 'Represents the role of the Contact model. Accepts `lead` or `user`.',
    }),
    user: t.Optional(
      t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
        description:
          'The unique identifiers retained after converting or merging. Required when `type` is `user`; not read when `type` is `lead`.',
      }),
    ),
    visitor: t.Union([t.Unknown(), t.Unknown()], {
      description:
        'The unique identifiers to convert a single Visitor. One of `id` or `user_id` is required; an `email` on its own does not identify a visitor.',
    }),
  },
  {
    title: 'Convert Visitor Request Payload',
    description: 'You can merge a Visitor to a Contact of role type lead or user.',
  },
)

export const CreateAudienceRequestSchema = t.Object(
  {
    name: t.String({ example: 'VIP Customers', description: 'The name of the audience.' }),
    predicates: t.Optional(
      t.Array(PredicateSchema, {
        example: [
          { attribute: 'company.name', type: 'string', comparison: 'contains', value: 'Acme' },
        ],
        description: 'The predicates that define which contacts belong to the audience.',
      }),
    ),
    role_predicates: t.Optional(
      t.Array(PredicateSchema, {
        example: [
          {
            attribute: 'role',
            type: 'role',
            comparison: 'in',
            value: ['user_role', 'contact_role', 'visitor_role'],
          },
        ],
        description:
          'Role-based predicates that further filter audience membership by contact role. Defaults to all three contact roles when omitted.',
      }),
    ),
  },
  {
    title: 'Create Audience Request',
    description: 'The request payload for creating an audience.',
  },
)

export const CreateArticleRequestSchema = t.Union([
  t.Object(
    {
      title: t.Optional(
        t.String({
          example: 'Thanks for everything',
          description:
            "The title of the article. For multilingual articles, this will be the title of the default language's content. Required unless a title is provided in `translated_content` under the workspace's default Help Center locale.",
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'Description of the Article',
          description:
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        }),
      ),
      body: t.Optional(
        t.String({
          example: '<p>This is the body in html</p>',
          description:
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        }),
      ),
      body_markdown: t.Optional(
        t.String({
          example: '# Hello\n\nA paragraph with **bold** text.\n',
          description:
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        }),
      ),
      author_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1295,
          description:
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. Required unless an `author_id` is provided in `translated_content` under the workspace's default Help Center locale.",
        }),
      ),
      state: t.Optional(
        t.UnionEnum(['published', 'draft'], {
          example: 'draft',
          description:
            "Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content.",
          default: undefined,
        }),
      ),
      parent_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 18,
          description:
            "The id of the article's parent collection or section. An article without this field stands alone.",
        }),
      ),
      parent_ids: t.Optional(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [18, 19],
          description:
            'The ids of the parent collections to place this article in. Send an empty array to leave the article without a collection. When provided, this takes precedence over `parent_id`.',
        }),
      ),
      locale: t.Optional(
        t.String({
          example: 'en',
          description:
            "The locale of the article's default content, for example `en`. Defaults to the locale of the help center that the parent collection belongs to when `parent_id` is sent, and otherwise to the default Help Center locale. Must be a locale supported by the workspace's Help Center.",
        }),
      ),
      translated_content: t.Optional(ArticleTranslatedContentSchema),
      folder_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 6,
            description:
              'The ID of the folder to place this article in, or null to leave it without a folder.',
          }),
          t.Null(),
        ]),
      ),
      audience_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2],
            description:
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
          }),
          t.Null(),
        ]),
      ),
      ai_chatbot_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        }),
      ),
      ai_copilot_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        }),
      ),
      ai_sales_agent_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        }),
      ),
      scheduled_publish_at: t.Optional(
        t.Union([
          t.Date({
            example: '2026-12-31T09:00:00Z',
            description:
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          }),
          t.Null(),
        ]),
      ),
      scheduled_unpublish_at: t.Optional(
        t.Union([
          t.Date({
            example: '2026-12-31T17:00:00Z',
            description:
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The same request must also publish the article (`state: "published"`), otherwise it returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Create Article Request Payload', description: 'You can create an Article' },
  ),
  t.Null(),
])

export const CreateInternalArticleRequestSchema = t.Union([
  t.Object(
    {
      title: t.String({
        example: 'Thanks for everything',
        description: 'The title of the article.',
      }),
      body: t.Optional(
        t.String({
          example: '<p>This is the body in html</p>',
          description:
            'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
        }),
      ),
      body_markdown: t.Optional(
        t.String({
          example: '# Internal Guide\n\nSome instructions.\n',
          description:
            'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
        }),
      ),
      json_blocks: t.Optional(
        t.Array(t.Object({}), {
          description:
            'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`.',
        }),
      ),
      locale: t.Optional(
        t.String({ example: 'en', description: 'The locale of the article. Defaults to `en`.' }),
      ),
      author_id: t.Integer({
        maximum: 9007199254740991,
        example: 1295,
        description: 'The id of the author of the article.',
      }),
      owner_id: t.Integer({
        maximum: 9007199254740991,
        example: 1295,
        description: 'The id of the owner of the article.',
      }),
      folder_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 6,
            description:
              'The ID of the folder to place this article in. Pass `null` to leave it without a folder.',
          }),
          t.Null(),
        ]),
      ),
      audience_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2],
            description:
              'The list of audience IDs to target this internal article to for Fin AI Agent. Pass an empty array or omit the field for no audience targeting. Unknown audience IDs return a `404` error with no partial commit.',
          }),
          t.Null(),
        ]),
      ),
      ai_chatbot_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether the internal article should be available for AI Chatbot (Fin). Defaults to false.',
          default: false,
        }),
      ),
      ai_copilot_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether the internal article should be available for AI Copilot. Defaults to false.',
          default: false,
        }),
      ),
      ai_sales_agent_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether the internal article should be available for AI Sales Agent. Defaults to false.',
          default: false,
        }),
      ),
    },
    {
      title: 'Create Internal Article Request Payload',
      description: 'You can create an Internal Article',
    },
  ),
  t.Null(),
])

export const CreateCollectionRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'collection 51',
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content. Required unless a name is provided in `translated_content` under the workspace's default Help Center locale.",
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'English description',
        description:
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
      }),
    ),
    icon: t.Optional(
      t.String({
        example: 'book-bookmark',
        description:
          'The icon of the collection, for example `book-bookmark`. Defaults to `book-bookmark`.',
      }),
    ),
    translated_content: t.Optional(GroupTranslatedContentSchema),
    parent_id: t.Optional(
      t.Union([
        t.String({
          example: '6871118',
          description:
            'The id of the parent collection. If `null` then it will be created as the first level collection.',
        }),
        t.Null(),
      ]),
    ),
    help_center_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: '123',
          description:
            'The id of the help center where the collection will be created. If `null` then it will be created in the default help center.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Create Collection Request Payload', description: 'You can create a collection' },
)

export const CreateContactRequestSchema = t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
  title: 'Create Contact Request Payload',
  description: 'Payload to create a contact',
})

export const CreateContentImportSourceRequestSchema = t.Object(
  {
    sync_behavior: t.Literal('api', {
      example: 'api',
      description:
        'If you intend to create or update External Pages via the API, this should be set to `api`.',
    }),
    status: t.Optional(
      t.UnionEnum(['active', 'deactivated'], {
        example: 'active',
        description: 'The status of the content import source.',
        default: 'active',
      }),
    ),
    url: t.String({
      example: 'https://help.example.com',
      description:
        'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name.',
    }),
    audience_ids: t.Optional(
      t.Union([
        t.Union(
          [
            t.Integer({ maximum: 9007199254740991 }),
            t.Array(t.Integer({ maximum: 9007199254740991 })),
          ],
          {
            example: [5678],
            description:
              'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Create Content Import Source Payload',
    description: 'You can add an Content Import Source to your Fin Content Library.',
  },
)

export const CreateConversationRequestSchema = t.Object(
  {
    from: t.Object({
      type: t.UnionEnum(['lead', 'user'], {
        example: 'user',
        description: 'The role associated to the contact - user or lead.',
        default: undefined,
      }),
      id: t.Optional(
        t.String({
          minLength: 24,
          maxLength: 24,
          example: '536e564f316c83104c000020',
          description:
            'The identifier for the contact which is given by Intercom. Provide one of `id`, `user_id` or `email`. If you send more than one, `id` is used first, then `user_id`.',
        }),
      ),
      user_id: t.Optional(
        t.String({
          example: '25',
          description:
            'The external identifier you gave the user. Matches users only; for a lead, use `id` or `email`.',
        }),
      ),
      email: t.Optional(
        t.String({
          example: 'joe@example.com',
          description:
            "The contact's email. Matches a user or a lead, depending on `type`. Used only when `user_id` isn't sent. If several leads share the email and it's the only identifier sent, the request fails with `multiple_users`; use `id` instead.",
        }),
      ),
    }),
    body: t.String({
      example: 'Hello',
      description: 'The content of the message. HTML is not supported.',
    }),
    subject: t.Optional(
      t.String({
        example: 'Thanks for everything',
        description: 'The title of the email. Only applicable if the message type is email.',
      }),
    ),
    attachment_urls: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        maxItems: 10,
        description:
          'A list of image URLs that will be added as attachments. You can include up to 10 URLs.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1671028894,
        description:
          'The time the conversation was created as a UTC Unix timestamp. If not provided, the current time will be used. This field is only recommneded for migrating past conversations from another source into Intercom.',
      }),
    ),
    brand_id: t.Optional(
      t.String({
        example: '123',
        description: 'The unique identifier of the brand to associate with this conversation.',
      }),
    ),
  },
  {
    title: 'Create Conversation Request Payload',
    description:
      'Conversations are how you can communicate with users in Intercom. They are created when a contact replies to an outbound message, or when one admin directly sends a message to a single contact.',
  },
)

export const CreateDataAttributeRequestSchema = t.Union(
  [
    t.Object(
      {
        data_type: t.Optional(t.Literal('options')),
        options: t.Array(t.Object({ value: t.Optional(t.String()) }), {
          example: [{ value: '1-10' }, { value: '11-50' }],
          description:
            'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
        }),
      },
      { title: 'list attribute' },
    ),
    t.Object(
      {
        data_type: t.Optional(
          t.UnionEnum(['string', 'integer', 'float', 'boolean', 'date'], { default: undefined }),
        ),
      },
      { title: 'other type' },
    ),
  ],
  { title: 'Create Data Attribute Request', description: '' },
)

export const CreateDataEventRequestSchema = t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
  title: 'Create Data Event Request',
  description: '',
})

export const CreateDataEventSummariesRequestSchema = t.Union(
  [t.Unknown(), t.Unknown(), t.Unknown()],
  {
    title: 'Create Data Event Summaries Request',
    description:
      'You can send a list of event summaries for a user. Each event summary should contain the event name, the time the event occurred, and the number of times the event occurred. The event name should be a past tense "verb-noun" combination, to improve readability, for example `updated-plan`.',
  },
)

export const CreateDataExportsRequestSchema = t.Object(
  {
    created_at_after: t.Integer({
      maximum: 9007199254740991,
      example: 1527811200,
      description:
        'The start date that you request data for. It must be formatted as a unix timestamp.',
    }),
    created_at_before: t.Integer({
      maximum: 9007199254740991,
      example: 1527811200,
      description:
        'The end date that you request data for. It must be formatted as a unix timestamp.',
    }),
  },
  { title: 'Create Data Export Request', description: 'Request for creating a data export' },
)

export const CreateExternalPageRequestSchema = t.Object(
  {
    title: t.String({
      example: 'Getting started with...',
      description: 'The title of the external page.',
    }),
    html: t.String({
      example: '<p>Hello world!</p>',
      description: 'The body of the external page in HTML.',
    }),
    url: t.Optional(
      t.String({
        example: 'https://help.example.com/en/articles/1234-getting-started',
        description:
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. When a URL is not present, Fin will not reference the source.',
      }),
    ),
    ai_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the external page should be used to answer questions by AI Agent. Will not default when updating an existing external page.',
        default: false,
      }),
    ),
    ai_copilot_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the external page should be used to answer questions by AI Copilot. Will not default when updating an existing external page.',
        default: false,
      }),
    ),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent. Will not default when updating an existing external page.',
        default: false,
      }),
    ),
    locale: t.String({
      example: 'en',
      description:
        'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
    }),
    source_id: t.Integer({
      maximum: 9007199254740991,
      example: 1234,
      description:
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
    }),
    external_id: t.String({
      example: '5678',
      description:
        'The identifier for the external page which was given by the source. Must be unique for the source.',
    }),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [1, 2],
          description:
            'The list of audience IDs to target this external page to for Fin AI Agent. Omitting the field keeps the default audience inherited from the source. Pass `[]` to clear all audience memberships, including the inherited ones. If an external page already exists with the specified source_id and external_id, omitting the field leaves its audience memberships unchanged. Unknown audience IDs return a `404` error.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Create External Page Payload',
    description: 'You can add an External Page to your Fin Content Library.',
  },
)

export const RecipientSchema = t.Object(
  {
    type: t.UnionEnum(['user', 'lead'], {
      example: 'user',
      description: 'The role associated to the contact - `user` or `lead`.',
      default: undefined,
    }),
    id: t.String({
      example: '536e564f316c83104c000020',
      description: 'The identifier for the contact which is given by Intercom.',
    }),
  },
  { title: 'Recipient', description: 'A recipient of a message' },
)

export const CreateMessageRequestSchema = t.Union([
  t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
    title: 'Create Message Request Payload',
    description: 'You can create a message',
  }),
  t.Null(),
])

export const CreateOrUpdateCompanyRequestSchema = t.Union([
  t.Object(
    {
      name: t.Optional(
        t.String({
          example: 'Intercom',
          description: 'The name of the Company. Leading and trailing whitespace is removed.',
        }),
      ),
      company_id: t.Optional(
        t.String({
          example: '625e90fc55ab113b6d92175f',
          description: "The company id you have defined for the company. Can't be updated",
        }),
      ),
      id: t.Optional(
        t.String({
          example: '625e90fc55ab113b6d92175f',
          description: 'An alternative name for `company_id`. Supply this or `company_id`.',
        }),
      ),
      plan: t.Optional(
        t.String({
          example: 'Enterprise',
          description: 'The name of the plan you have associated with the company.',
        }),
      ),
      size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description: 'The number of employees in this company.',
        }),
      ),
      website: t.Optional(
        t.String({
          example: 'https://www.example.com',
          description:
            "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
        }),
      ),
      industry: t.Optional(
        t.String({
          example: 'Manufacturing',
          description: 'The industry that this company operates in.',
        }),
      ),
      custom_attributes: t.Optional(
        t.Record(
          t.String(),
          t.Union([
            t.Union([t.String(), t.Null()]),
            t.Integer({ maximum: 9007199254740991 }),
            t.Number(),
            t.Boolean(),
          ]),
          {
            example: { paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 },
            description:
              "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
          },
        ),
      ),
      remote_created_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1394531169,
          description: 'The time the company was created by you.',
        }),
      ),
      update_last_request_at: t.Optional(
        t.Boolean({
          example: true,
          description: "Set to true to update the company's last seen time to now.",
        }),
      ),
      monthly_spend: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1000,
          description:
            'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
        }),
      ),
    },
    {
      title: 'Create Or Update Company Request Payload',
      description:
        'You can create or update a Company. Send either `company_id` or `id`; a request with neither returns a `400` error.',
    },
  ),
  t.Null(),
])

export const UpdateCompanyRequestSchema = t.Union([
  t.Object(
    {
      name: t.Optional(
        t.String({
          example: 'Intercom',
          description: 'The name of the Company. Leading and trailing whitespace is removed.',
        }),
      ),
      update_last_request_at: t.Optional(
        t.Boolean({
          example: true,
          description: "Set to true to update the company's last seen time to now.",
        }),
      ),
      plan: t.Optional(
        t.String({
          example: 'Enterprise',
          description: 'The name of the plan you have associated with the company.',
        }),
      ),
      size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description: 'The number of employees in this company.',
        }),
      ),
      website: t.Optional(
        t.String({
          example: 'https://www.example.com',
          description:
            "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
        }),
      ),
      industry: t.Optional(
        t.String({
          example: 'Manufacturing',
          description: 'The industry that this company operates in.',
        }),
      ),
      custom_attributes: t.Optional(
        t.Record(
          t.String(),
          t.Union([
            t.Union([t.String(), t.Null()]),
            t.Integer({ maximum: 9007199254740991 }),
            t.Number(),
            t.Boolean(),
          ]),
          {
            example: { paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 },
            description:
              "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
          },
        ),
      ),
      remote_created_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1394531169,
          description: 'The time the company was created by you.',
        }),
      ),
      monthly_spend: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1000,
          description:
            'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
        }),
      ),
    },
    { title: 'Update Company Request Payload', description: 'You can update a Company' },
  ),
  t.Null(),
])

export const CreateOrUpdateCustomObjectInstanceRequestSchema = t.Object(
  {
    external_id: t.Optional(
      t.String({
        description:
          'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
      }),
    ),
    external_created_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        }),
        t.Null(),
      ]),
    ),
    external_updated_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
        }),
        t.Null(),
      ]),
    ),
    custom_attributes: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Union([
            t.Union([t.String(), t.Null()]),
            t.Integer({ maximum: 9007199254740991 }),
            t.Number(),
            t.Boolean(),
            t.Array(t.String()),
          ]),
          {
            example: { order_number: 'ORDER-12345', total_amount: 99.99 },
            description:
              'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Create Or Update Custom Object Instance Request Payload',
    description: 'Payload to create or update a Custom Object instance',
  },
)

export const CreateOrUpdateTagRequestSchema = t.Object(
  {
    name: t.String({
      maxLength: 191,
      example: 'Independent',
      description:
        'The name of the tag, which will be created if not found, or the new name for the tag if this is an update request. Names are case insensitive and can be at most 191 characters long. Creating a tag with a longer name returns a 400. When updating by `id`, a longer name or one that another tag already has returns 200 with the new name, but the tag keeps its old name.',
    }),
    id: t.Optional(t.String({ example: '656452352', description: 'The id of tag to updates.' })),
    ids_to_add: t.Optional(
      t.Array(t.String(), {
        example: ['536e564f316c83104c000020'],
        description:
          'The Intercom ids of the contacts or companies to apply the tag to. A contact id that does not exist returns a 404; a company id that does not exist is skipped. A 404 still leaves the tag created or renamed. The `users` and `companies` arrays in the response are always empty when this field is used.',
      }),
    ),
    taggable_type: t.Optional(
      t.UnionEnum(['user', 'company'], {
        example: 'user',
        description:
          'Whether the ids in `ids_to_add` are contacts or companies. Defaults to `user`.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Create or Update Tag Request Payload',
    description:
      'You can create or update an existing tag, and optionally apply it to a list of contact or company ids.',
  },
)

export const CreatePhoneSwitchRequestSchema = t.Union([
  t.Object(
    {
      phone: t.String({
        example: '+1 1234567890',
        description:
          'Phone number in E.164 format, that will receive the SMS to continue the conversation in the Messenger.',
      }),
      custom_attributes: t.Optional(
        t.Record(t.String(), t.Union([t.Union([t.String(), t.Null()]), t.Number(), t.Boolean()]), {
          example: { issue_type: 'Billing', priority: 'High' },
          description:
            "Custom attributes to add to the user or lead's custom data attributes. Values are strings. Numbers and booleans are converted to strings. An empty string, or any array or object value, returns a `422` error with the key `context`. A `null` value is ignored.",
        }),
      ),
      body: t.Optional(
        t.String({
          example: 'I need help with my invoice',
          description:
            "The text of the contact's first message. When you send it, a conversation is created straight away with this text as its first message.",
        }),
      ),
      send_notification: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether to send the SMS with the link to the Messenger. When `false`, no SMS is sent.',
          default: true,
        }),
      ),
      user_input_phone: t.Optional(
        t.Union([
          t.String({
            example: '087 234 5678',
            description:
              'The phone number as the contact typed it, in national format. When sent with `country`, used in place of `phone` to read the number. `phone` is still required.',
          }),
          t.Null(),
        ]),
      ),
      country: t.Optional(
        t.Union([
          t.String({
            example: 'IE',
            description:
              'The two-letter country code used to read `user_input_phone`. When `country` is `US`, Intercom also looks up the carrier to detect landlines.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Create Phone Switch Request Payload', description: 'You can create an phone switch' },
  ),
  t.Null(),
])

export const CreateTicketReplyWithCommentRequestSchema = t.Union(
  [ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema],
  { title: 'Create Ticket Reply Request Payload' },
)

export const CreateTicketRequestSchema = t.Object(
  {
    ticket_type_id: t.String({
      example: '1234',
      description: 'The ID of the type of ticket you want to create',
    }),
    contacts: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              id: t.String({ description: 'The identifier for the contact as given by Intercom.' }),
            },
            { title: 'ID' },
          ),
          t.Object(
            {
              external_id: t.String({
                description:
                  'The external_id you have defined for the contact who is being added as a participant.',
              }),
            },
            { title: 'External ID' },
          ),
          t.Object(
            {
              email: t.String({
                description:
                  'The email you have defined for the contact who is being added as a participant. If a contact with this email does not exist, one will be created.',
              }),
            },
            { title: 'Email' },
          ),
        ]),
        {
          example: [{ id: '1234' }],
          description:
            'The list of contacts (users or leads) affected by this ticket. Currently only one is allowed. Required for Customer and Back-office ticket types, and optional for Tracker ticket types.',
        },
      ),
    ),
    conversation_to_link_id: t.Optional(
      t.String({
        example: '1234',
        description:
          'The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:\n - conversation | back-office ticket\n - customer tickets | non-shared back-office ticket\n - conversation | tracker ticket\n - customer ticket | tracker ticket',
      }),
    ),
    company_id: t.Optional(
      t.String({
        example: '5f4d3c1c-7b1b-4d7d-a97e-6095715c6632',
        description:
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1590000000,
        description:
          'The time the ticket was created. If not provided, the current time will be used.',
      }),
    ),
    ticket_attributes: t.Optional(TicketRequestCustomAttributesSchema),
    assignment: t.Optional(
      t.Object({
        admin_assignee_id: t.Optional(
          t.String({
            example: '123',
            description:
              'The ID of the admin to which the ticket is assigned. If not provided, the ticket will be unassigned.',
          }),
        ),
        team_assignee_id: t.Optional(
          t.String({
            example: '8',
            description:
              'The ID of the team to which the ticket is assigned. If not provided, the ticket will be unassigned.',
          }),
        ),
      }),
    ),
    channel: t.Optional(
      t.Literal('email', {
        example: 'email',
        description:
          'The channel for the ticket. Only supported for customer ticket types. Defaults to messenger if not provided.',
      }),
    ),
  },
  { title: 'Create Ticket Request Payload', description: 'You can create a Ticket' },
)

export const CreateTicketTypeAttributeRequestSchema = t.Object(
  {
    name: t.String({
      example: 'Bug Priority',
      description: 'The name of the ticket type attribute',
    }),
    description: t.Optional(
      t.String({
        example: 'Priority level of the bug',
        description: 'The description of the attribute presented to the teammate or contact',
      }),
    ),
    data_type: t.UnionEnum(
      ['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files'],
      { example: 'string', description: 'The data type of the attribute', default: undefined },
    ),
    required_to_create: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        default: false,
      }),
    ),
    required_to_create_for_contacts: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        default: false,
      }),
    ),
    visible_on_create: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        default: true,
      }),
    ),
    visible_to_contacts: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        default: true,
      }),
    ),
    multiline: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
      }),
    ),
    list_items: t.Optional(
      t.String({
        example: 'Low Priority,Medium Priority,High Priority',
        description:
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
      }),
    ),
    allow_multiple_values: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
      }),
    ),
  },
  {
    title: 'Create Ticket Type Attribute Request Payload',
    description: 'You can create a Ticket Type Attribute',
  },
)

export const CreateTicketTypeRequestSchema = t.Union([
  t.Object(
    {
      name: t.String({ example: 'Bug', description: 'The name of the ticket type.' }),
      description: t.Optional(
        t.String({
          example: 'Used for tracking bugs',
          description: 'The description of the ticket type.',
        }),
      ),
      category: t.UnionEnum(['Customer', 'Back-office', 'Tracker'], {
        example: 'Customer',
        description: 'Category of the Ticket Type.',
        default: undefined,
      }),
      icon: t.Optional(
        t.String({ example: '🐞', description: 'The icon of the ticket type.', default: '🎟️' }),
      ),
      is_internal: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
          default: false,
        }),
      ),
    },
    {
      title: 'Create Ticket Type Request Payload',
      description:
        'The request payload for creating a ticket type.\n  You can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
    },
  ),
  t.Null(),
])

export const CallSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'call',
        description: "String representing the object's type. Always has the value `call`.",
      }),
    ),
    id: t.Optional(t.String({ example: '123', description: 'The id of the call.' })),
    conversation_id: t.Optional(
      t.Union([
        t.String({
          example: '456',
          description: 'The id of the conversation associated with the call, if any.',
        }),
        t.Null(),
      ]),
    ),
    admin_id: t.Optional(
      t.Union([
        t.String({
          example: '789',
          description: 'The id of the admin associated with the call, if any.',
        }),
        t.Null(),
      ]),
    ),
    contact_id: t.Optional(
      t.Union([
        t.String({
          example: '6762f0dd1bb69f9f2193bb83',
          description: 'The id of the contact associated with the call, if any.',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.String({ example: 'ended', description: 'The current state of the call.' }),
    ),
    initiated_at: t.Optional(DatetimeSchema),
    answered_at: t.Optional(DatetimeSchema),
    ended_at: t.Optional(DatetimeSchema),
    created_at: t.Optional(DatetimeSchema),
    updated_at: t.Optional(DatetimeSchema),
    recording_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://api.intercom.io/calls/123/recording',
          description: 'API URL to download or redirect to the call recording if available.',
        }),
        t.Null(),
      ]),
    ),
    transcription_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://api.intercom.io/calls/123/transcript',
          description: 'API URL to download or redirect to the call transcript if available.',
        }),
        t.Null(),
      ]),
    ),
    call_type: t.Optional(t.String({ example: 'phone', description: 'The type of call.' })),
    direction: t.Optional(
      t.String({ example: 'outbound', description: 'The direction of the call.' }),
    ),
    ended_reason: t.Optional(
      t.Union([
        t.String({ example: 'missed', description: 'The reason for the call end, if applicable.' }),
        t.Null(),
      ]),
    ),
    phone: t.Optional(
      t.Union([
        t.String({
          example: '+15551234567',
          description: 'The phone number involved in the call, in E.164 format.',
        }),
        t.Null(),
      ]),
    ),
    fin_recording_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description: 'API URL to the AI Agent (Fin) call recording if available.',
        }),
        t.Null(),
      ]),
    ),
    fin_transcription_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description: 'API URL to the AI Agent (Fin) call transcript if available.',
        }),
        t.Null(),
      ]),
    ),
    duration: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 900,
          description:
            "Total call duration in seconds from the caller's perspective. For inbound calls, measured from initiated to ended. For outbound calls, measured from answered to ended. Null until the call ends, and for outbound calls that were never answered.",
        }),
        t.Null(),
      ]),
    ),
    talk_time: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 300,
          description: 'Total time in seconds the agent and customer were connected.',
        }),
        t.Null(),
      ]),
    ),
    queue_time: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 45,
          description:
            'Total time in seconds the caller waited in queue before connecting, when assigned to a team.',
        }),
        t.Null(),
      ]),
    ),
    hold_time: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 60,
          description: 'Total time in seconds the caller was placed on hold during the call.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Call', description: 'Represents a phone call in Intercom' },
)

export const CallListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'list',
        description: "String representing the object's type. Always has the value `list`.",
      }),
    ),
    data: t.Optional(t.Array(CallSchema, { description: 'A list of calls.' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Total number of items available.',
      }),
    ),
    pages: t.Optional(PagesLinkSchema),
  },
  { title: 'Calls', description: 'A paginated list of calls.' },
)

export const CallTranscriptTurnSchema = t.Object(
  {
    start_time: t.Optional(
      t.Union([t.String(), t.Number()], {
        example: '0.0',
        description:
          'The start time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
      }),
    ),
    end_time: t.Optional(
      t.Union([t.String(), t.Number()], {
        example: '3.00',
        description:
          'The end time of the turn, as a seconds offset from the start of the call. A string on calls transcribed by Amazon Transcribe, a number on Fin Voice calls.',
      }),
    ),
    speaker_label: t.Optional(
      t.String({ example: 'Teammate 1', description: 'The diarization label for the speaker.' }),
    ),
    speaker: t.Optional(
      t.String({
        example: 'Teammate 1',
        description: 'The diarization label for the speaker. Same value as `speaker_label`.',
      }),
    ),
    content: t.Optional(
      t.String({
        example: 'Hello, thanks for calling. How can I help today?',
        description: 'The transcribed text spoken during this turn.',
      }),
    ),
    speaker_type: t.Optional(
      t.String({
        example: 'admin',
        description:
          'The type of the speaker - either `admin` for a teammate or `user` for a contact. Absent on Fin Voice call transcripts and on calls transcribed before speaker attribution shipped, where only `speaker_label` identifies the speaker.',
      }),
    ),
    speaker_id: t.Optional(
      t.String({
        example: '789',
        description: 'The id of the teammate or contact who is the speaker.',
      }),
    ),
    article_sources: t.Optional(
      t.Array(
        t.Object({
          title: t.Optional(
            t.String({
              example: 'Password Reset Guide',
              description: 'The title of the cited source.',
            }),
          ),
          entity_type: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 120,
              description: 'The type of the cited entity.',
            }),
          ),
          entity_id: t.Optional(
            t.String({ example: '8185560', description: 'The id of the cited entity.' }),
          ),
        }),
        {
          example: [{ title: 'Password Reset Guide', entity_type: 120, entity_id: '8185560' }],
          description:
            'Sources Fin cited during this turn. Only present on Fin Voice call transcripts.',
        },
      ),
    ),
    triggered_guidance: t.Optional(
      t.Array(
        t.Object({
          match_type: t.Optional(
            t.String({ example: 'clarification', description: 'How the rule was matched.' }),
          ),
          rule_id: t.Optional(
            t.String({ example: '3', description: 'The id of the matched guidance rule.' }),
          ),
          rule_text: t.Optional(
            t.String({
              example:
                "If the customer asks about pricing, ask which plan they're interested in before answering",
              description: 'The text of the matched guidance rule.',
            }),
          ),
        }),
        {
          example: [
            {
              match_type: 'clarification',
              rule_id: '3',
              rule_text:
                "If the customer asks about pricing, ask which plan they're interested in before answering",
            },
          ],
          description:
            'Guidance rules that Fin matched during this turn. Only present on Fin Voice call transcripts.',
        },
      ),
    ),
  },
  { title: 'Call Transcript Turn', description: 'A single turn in a call transcript.' },
)

export const CustomAttributesRequestSchema = t.Record(
  t.String(),
  t.Union([
    t.String(),
    t.Integer({ maximum: 9007199254740991 }),
    t.Number(),
    t.Boolean(),
    DatetimeSchema,
    CustomObjectInstanceListSchema,
  ]),
  {
    example: {
      paid_subscriber: true,
      monthly_spend: 155.5,
      team_mates: 9,
      start_date_iso8601: '2023-03-04T09:46:14Z',
      end_date_timestamp: 1677923174,
    },
    title: 'Custom Attributes (write)',
    description:
      'The custom attributes which are set on this object, as key-value pairs. For relationship attributes the value should be a list of custom object instance models. Only attributes a caller may set should be sent here — attributes Intercom generates are returned in responses only.',
  },
)

export const CustomObjectInstanceDeletedSchema = t.Object(
  {
    object: t.Optional(
      t.String({
        example: 'Order',
        description:
          'The unique identifier of the Custom Object type that defines the structure of the Custom Object instance.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '123',
        description: 'The Intercom defined id representing the Custom Object instance.',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the Custom Object instance is deleted or not.',
      }),
    ),
  },
  { title: 'Custom Object Instance Deleted', description: 'deleted custom object instance object' },
)

export const CustomObjectInstanceNotFoundSchema = t.Object(
  {
    found: t.Boolean({
      example: false,
      description: 'Always `false`. Only present on this response.',
    }),
    id: t.Optional(
      t.Union([
        t.String({
          description: 'The requested id, echoed back. Null when looked up by `external_id`.',
        }),
        t.Null(),
      ]),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          description: 'The requested external_id, echoed back. Null when looked up by `id`.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.String({
        example: 'Order',
        description: 'The identifier of the custom object type that was queried.',
      }),
    ),
    custom_attributes: t.Optional(t.Object({}, { description: 'Always an empty object.' })),
    external_created_at: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    external_updated_at: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    created_at: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    updated_at: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  },
  {
    title: 'Custom Object Instance Not Found',
    description:
      'Returned with HTTP 200 (not 404) when the custom object type exists but no instance matches the requested id or external_id.',
  },
)

export const CustomObjectInstancesPaginatedListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'A count of the total number of custom object instances.',
      }),
    ),
    data: t.Optional(
      t.Array(CustomObjectInstanceSchema, {
        description: 'An array of Custom Object Instance objects.',
      }),
    ),
  },
  { title: 'Custom Object Instances', description: 'A paginated list of custom object instances.' },
)

export const DataAttributeSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('data_attribute', {
        example: 'data_attribute',
        description: 'Value is `data_attribute`.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12878,
        description:
          'The unique identifier for the data attribute which is given by Intercom. Only available for custom attributes.',
      }),
    ),
    model: t.Optional(
      t.UnionEnum(['contact', 'company'], {
        example: 'contact',
        description:
          'Value is `contact` for user/lead attributes and `company` for company attributes.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'paid_subscriber', description: 'Name of the attribute.' }),
    ),
    full_name: t.Optional(
      t.String({
        example: 'custom_attributes.paid_subscriber',
        description:
          "Full name of the attribute. Should match the name unless it's a nested attribute. We can split full_name on `.` to access nested user object values.",
      }),
    ),
    label: t.Optional(
      t.String({
        example: 'Paid Subscriber',
        description: 'Readable name of the attribute (i.e. name you see in the UI)',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Whether the user is a paid subscriber.',
        description: 'Readable description of the attribute.',
      }),
    ),
    data_type: t.Optional(
      t.UnionEnum(['string', 'integer', 'float', 'boolean', 'date', 'datetime', 'relationship'], {
        example: 'boolean',
        description:
          'The data type of the attribute. A list attribute created with the `options` data type is returned as `string`, with its choices in `options`. `relationship` is a reference to a custom object.',
        default: undefined,
      }),
    ),
    options: t.Optional(
      t.Array(t.String(), {
        example: ['true', 'false'],
        description: 'List of predefined options for attribute value.',
      }),
    ),
    api_writable: t.Optional(
      t.Boolean({ example: true, description: 'Can this attribute be updated through API' }),
    ),
    messenger_writable: t.Optional(
      t.Boolean({ example: false, description: 'Can this attribute be updated by the Messenger' }),
    ),
    ui_writable: t.Optional(
      t.Boolean({ example: true, description: 'Can this attribute be updated in the UI' }),
    ),
    custom: t.Optional(t.Boolean({ example: true, description: 'Set to true if this is a CDA' })),
    archived: t.Optional(
      t.Boolean({
        example: false,
        description: 'Is this attribute archived. (Only applicable to CDAs)',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1671028894,
        description: 'The time the attribute was created as a UTC Unix timestamp',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1671028894,
        description: 'The time the attribute was last updated as a UTC Unix timestamp',
      }),
    ),
    admin_id: t.Optional(
      t.String({
        example: '5712945',
        description: 'Teammate who created the attribute. Only applicable to CDAs',
      }),
    ),
  },
  {
    title: 'Data Attribute',
    description:
      'Data Attributes are metadata used to describe your contact and company models. These include standard and custom attributes. By using the data attributes endpoint, you can get the global list of attributes for your workspace, as well as create and archive custom attributes.',
  },
)

export const DataAttributeListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of the object' })),
    data: t.Optional(t.Array(DataAttributeSchema, { description: 'A list of data attributes' })),
  },
  {
    title: 'Data Attribute List',
    description:
      'A list of all data attributes belonging to a workspace for contacts or companies.',
  },
)

export const ConversationAttributeBaseSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('conversation_attribute', {
        example: 'conversation_attribute',
        description: 'Value is `conversation_attribute`.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 8,
        description: 'The unique identifier for the conversation attribute.',
      }),
    ),
    name: t.Optional(t.String({ example: 'api_test_attr', description: 'Name of the attribute.' })),
    description: t.Optional(
      t.String({
        example: 'Created via API test',
        description: 'Readable description of the attribute.',
      }),
    ),
    data_type: t.Optional(
      t.UnionEnum(
        ['string', 'integer', 'list', 'decimal', 'boolean', 'datetime', 'relationship', 'files'],
        {
          example: 'string',
          description:
            'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
          default: undefined,
        },
      ),
    ),
    required: t.Optional(
      t.Boolean({ example: false, description: 'Whether this attribute is required.' }),
    ),
    visible_to_team_ids: t.Optional(
      t.Array(t.String(), {
        example: [],
        description: 'Team IDs that can see this attribute. Empty array means all teams.',
      }),
    ),
    archived: t.Optional(
      t.Boolean({ example: false, description: 'Whether this attribute is archived.' }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1778239701,
        description: 'The time the attribute was created as a UTC Unix timestamp.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1778239701,
        description: 'The time the attribute was last updated as a UTC Unix timestamp.',
      }),
    ),
    admin_id: t.Optional(
      t.Union([
        t.String({
          example: '16',
          description: "ID of the admin who created the attribute, or `null` if there isn't one.",
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Conversation Attribute Base' },
)

export const ConversationAttributeStringTypeSchema = t.Intersect(
  [
    ConversationAttributeBaseSchema,
    t.Object({
      data_type: t.Optional(t.Literal('string')),
      multiline: t.Optional(
        t.Boolean({ example: false, description: 'Whether this string attribute is multiline.' }),
      ),
    }),
  ],
  { title: 'Conversation Attribute (String)' },
)

export const ConversationAttributeIntegerTypeSchema = t.Intersect(
  [ConversationAttributeBaseSchema, t.Object({ data_type: t.Optional(t.Literal('integer')) })],
  { title: 'Conversation Attribute (Integer)' },
)

export const ConversationAttributeOptionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        description:
          'The unique UUID identifier for this option. Use this value as `option_id` in the options management endpoints.',
      }),
    ),
    label: t.Optional(
      t.String({ example: 'High', description: 'The display label for the option.' }),
    ),
    archived: t.Optional(
      t.Boolean({ example: false, description: 'Whether this option is archived (soft-deleted).' }),
    ),
  },
  {
    title: 'Conversation Attribute Option',
    description: 'A single option on a list-type conversation attribute.',
  },
)

export const ConversationAttributeListTypeSchema = t.Intersect(
  [
    ConversationAttributeBaseSchema,
    t.Object({
      data_type: t.Optional(t.Literal('list')),
      options: t.Optional(
        t.Array(ConversationAttributeOptionSchema, {
          description:
            'Predefined options for this attribute. Each option has a unique UUID used to identify it in the options management endpoints.',
        }),
      ),
    }),
  ],
  { title: 'Conversation Attribute (List)' },
)

export const ConversationAttributeDecimalTypeSchema = t.Intersect(
  [ConversationAttributeBaseSchema, t.Object({ data_type: t.Optional(t.Literal('decimal')) })],
  { title: 'Conversation Attribute (Decimal)' },
)

export const ConversationAttributeBooleanTypeSchema = t.Intersect(
  [ConversationAttributeBaseSchema, t.Object({ data_type: t.Optional(t.Literal('boolean')) })],
  { title: 'Conversation Attribute (Boolean)' },
)

export const ConversationAttributeDatetimeTypeSchema = t.Intersect(
  [ConversationAttributeBaseSchema, t.Object({ data_type: t.Optional(t.Literal('datetime')) })],
  { title: 'Conversation Attribute (Datetime)' },
)

export const ConversationAttributeRelationshipTypeSchema = t.Intersect(
  [
    ConversationAttributeBaseSchema,
    t.Object({
      data_type: t.Optional(t.Literal('relationship')),
      reference: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.UnionEnum(['one', 'many'], {
                example: 'many',
                description: 'The cardinality of the relationship: `one` or `many`.',
                default: undefined,
              }),
            ),
            object_type_id: t.Optional(
              t.String({
                example: 'Test_Object',
                description: 'The ID of the related custom object type.',
              }),
            ),
          },
          { description: 'Reference configuration for related objects.' },
        ),
      ),
    }),
  ],
  { title: 'Conversation Attribute (Relationship)' },
)

export const ConversationAttributeFilesTypeSchema = t.Intersect(
  [ConversationAttributeBaseSchema, t.Object({ data_type: t.Optional(t.Literal('files')) })],
  { title: 'Conversation Attribute (Files)' },
)

export const ConversationAttributeSchema = t.Union(
  [
    ConversationAttributeStringTypeSchema,
    ConversationAttributeIntegerTypeSchema,
    ConversationAttributeListTypeSchema,
    ConversationAttributeDecimalTypeSchema,
    ConversationAttributeBooleanTypeSchema,
    ConversationAttributeDatetimeTypeSchema,
    ConversationAttributeRelationshipTypeSchema,
    ConversationAttributeFilesTypeSchema,
  ],
  {
    title: 'Conversation Attribute',
    description:
      'Conversation Attributes represent custom metadata fields for conversations. They support type-specific properties: strings (multiline), lists (options), and relationships (reference).',
  },
)

export const ConversationAttributeListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object.' }),
    ),
    data: t.Optional(
      t.Array(ConversationAttributeSchema, { description: 'A list of conversation attributes.' }),
    ),
  },
  {
    title: 'Conversation Attribute List',
    description: 'A list of all conversation attributes belonging to a workspace.',
  },
)

export const CreateConversationAttributeOptionRequestSchema = t.Object(
  { label: t.String({ example: 'High', description: 'The label for the new option.' }) },
  {
    title: 'Create Conversation Attribute Option Request',
    description: 'Payload for adding a new option to a list-type conversation attribute.',
  },
)

export const UpdateConversationAttributeOptionRequestSchema = t.Object(
  { label: t.String({ example: 'Renamed', description: 'The updated label for the option.' }) },
  {
    title: 'Update Conversation Attribute Option Request',
    description: 'Payload for renaming a list option on a conversation attribute.',
  },
)

export const CreateConversationAttributeRequestBaseSchema = t.Object(
  {
    name: t.String({ example: 'api_test_attr', description: 'Name of the attribute.' }),
    description: t.Optional(
      t.String({
        example: 'Created via API test',
        description: 'Readable description of the attribute.',
      }),
    ),
    data_type: t.UnionEnum(
      ['string', 'integer', 'list', 'decimal', 'boolean', 'datetime', 'relationship', 'files'],
      {
        example: 'string',
        description:
          'The data type of the attribute. Allowed types: string, integer, list, decimal, boolean, datetime, relationship, files.',
        default: undefined,
      },
    ),
    required: t.Optional(
      t.Boolean({ example: false, description: 'Whether this attribute is required.' }),
    ),
    visible_to_team_ids: t.Optional(
      t.Array(t.String(), {
        example: [],
        description: 'Team IDs that can see this attribute. Empty array means all teams.',
      }),
    ),
  },
  { title: 'Create Conversation Attribute Request Base' },
)

export const CreateConversationAttributeStringRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({
      data_type: t.Optional(t.Literal('string')),
      multiline: t.Optional(
        t.Boolean({ example: false, description: 'Whether this string attribute is multiline.' }),
      ),
    }),
  ],
  { title: 'Create Conversation Attribute Request (String)' },
)

export const CreateConversationAttributeIntegerRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({ data_type: t.Optional(t.Literal('integer')) }),
  ],
  { title: 'Create Conversation Attribute Request (Integer)' },
)

export const CreateConversationAttributeListRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({
      data_type: t.Optional(t.Literal('list')),
      options: t.Array(CreateConversationAttributeOptionRequestSchema, {
        minItems: 2,
        description:
          'Initial options for this list attribute. Each option must have a `label`. A list attribute needs at least 2 options.',
      }),
    }),
  ],
  { title: 'Create Conversation Attribute Request (List)' },
)

export const CreateConversationAttributeDecimalRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({ data_type: t.Optional(t.Literal('decimal')) }),
  ],
  { title: 'Create Conversation Attribute Request (Decimal)' },
)

export const CreateConversationAttributeBooleanRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({ data_type: t.Optional(t.Literal('boolean')) }),
  ],
  { title: 'Create Conversation Attribute Request (Boolean)' },
)

export const CreateConversationAttributeDatetimeRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({ data_type: t.Optional(t.Literal('datetime')) }),
  ],
  { title: 'Create Conversation Attribute Request (Datetime)' },
)

export const CreateConversationAttributeRelationshipRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({
      data_type: t.Optional(t.Literal('relationship')),
      reference: t.Object(
        {
          type: t.UnionEnum(['one', 'many'], {
            description: 'The cardinality of the relationship: `one` or `many`.',
            default: undefined,
          }),
          object_type_id: t.String({
            description:
              'The ID of the related custom object type. It must match an existing custom object type.',
          }),
        },
        { description: 'Reference configuration for related objects.' },
      ),
    }),
  ],
  { title: 'Create Conversation Attribute Request (Relationship)' },
)

export const CreateConversationAttributeFilesRequestSchema = t.Intersect(
  [
    CreateConversationAttributeRequestBaseSchema,
    t.Object({ data_type: t.Optional(t.Literal('files')) }),
  ],
  { title: 'Create Conversation Attribute Request (Files)' },
)

export const CreateConversationAttributeRequestSchema = t.Union(
  [
    CreateConversationAttributeStringRequestSchema,
    CreateConversationAttributeIntegerRequestSchema,
    CreateConversationAttributeListRequestSchema,
    CreateConversationAttributeDecimalRequestSchema,
    CreateConversationAttributeBooleanRequestSchema,
    CreateConversationAttributeDatetimeRequestSchema,
    CreateConversationAttributeRelationshipRequestSchema,
    CreateConversationAttributeFilesRequestSchema,
  ],
  {
    title: 'Create Conversation Attribute Request',
    description: 'Payload for creating a new conversation attribute.',
  },
)

export const UpdateConversationAttributeRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'api_test_renamed', description: 'Name of the attribute.' }),
    ),
    description: t.Optional(
      t.String({
        example: 'Updated via API',
        description: 'Readable description of the attribute.',
      }),
    ),
    multiline: t.Optional(
      t.Boolean({
        example: false,
        description: '(String data type only) Whether this string attribute is multiline.',
      }),
    ),
    required: t.Optional(
      t.Boolean({ example: false, description: 'Whether this attribute is required.' }),
    ),
    visible_to_team_ids: t.Optional(
      t.Array(t.String(), {
        example: [],
        description: 'Team IDs that can see this attribute. Empty array means all teams.',
      }),
    ),
    reference: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(['one', 'many'], {
            description: 'The cardinality of the relationship: `one` or `many`.',
            default: undefined,
          }),
          object_type_id: t.Optional(
            t.String({ description: 'The ID of the related custom object type.' }),
          ),
        },
        {
          description: '(Relationship data type only) Reference configuration for related objects.',
        },
      ),
    ),
  },
  {
    title: 'Update Conversation Attribute Request',
    description: 'Payload for updating a conversation attribute.',
  },
)

export const CreateDataConnectorRequestSchema = t.Object(
  {
    name: t.String({ example: 'Get Order Status', description: 'The name of the data connector.' }),
    description: t.Optional(
      t.String({
        example: 'Looks up order status from an external service',
        description: 'A description of what this data connector does.',
      }),
    ),
    internal_description: t.Optional(
      t.String({
        description:
          'The internal description of the data connector. If omitted, it is an empty string.',
      }),
    ),
    http_method: t.Optional(
      t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
        example: 'get',
        description: 'The HTTP method used when calling the external API.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://api.example.com/orders/{{order_id}}/status',
        description:
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
      }),
    ),
    body: t.Optional(
      t.String({ description: 'The request body template. Supports template variables.' }),
    ),
    direct_fin_usage: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the connector is used directly by Fin (true) or only in workflows (false). Defaults to false.',
      }),
    ),
    audiences: t.Optional(
      t.Array(t.UnionEnum(['leads', 'users', 'visitors'], { default: undefined }), {
        example: ['leads', 'visitors'],
        description: 'The user types this connector is available for.',
      }),
    ),
    headers: t.Optional(
      t.Array(
        t.Object({
          name: t.String({ example: 'Content-Type', description: 'The header name.' }),
          value: t.String({
            example: 'application/json',
            description: 'The header value. Supports template variables.',
          }),
        }),
        {
          description:
            "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        },
      ),
    ),
    data_inputs: t.Optional(
      t.Array(
        t.Object({
          name: t.String({ example: 'order_id', description: 'The parameter name.' }),
          type: t.UnionEnum(['string', 'integer', 'decimal', 'boolean'], {
            example: 'string',
            description: 'The parameter type.',
            default: undefined,
          }),
          description: t.String({
            example: 'The order ID to look up',
            description: 'A description of the parameter.',
          }),
          required: t.Boolean({ example: true, description: 'Whether the parameter is required.' }),
          default_value: t.Optional(
            t.String({
              description:
                'The default value for the parameter. Defaults to an empty string if omitted.',
            }),
          ),
        }),
        { description: 'Input parameters accepted by the connector.' },
      ),
    ),
    customer_authentication: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the connector requires customer authentication before executing. Defaults to false.',
      }),
    ),
    bypass_authentication: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether authentication is bypassed entirely (public endpoint). Defaults to false.',
      }),
    ),
    enforce_auth: t.Optional(
      t.Boolean({
        description:
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
      }),
    ),
    validate_missing_attributes: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether to validate that all required data inputs have values before executing.',
      }),
    ),
    mock_response: t.Optional(
      t.Object(
        {},
        {
          example: { order: { id: 12345, status: 'shipped' } },
          description:
            'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
        },
      ),
    ),
    token_ids: t.Optional(
      t.Array(t.String(), {
        example: ['1234', '5678'],
        description: 'IDs of authentication tokens to attach to this data connector.',
      }),
    ),
  },
  {
    title: 'Create Data Connector Request',
    description: 'You can create a data connector by providing the required parameters.',
  },
)

export const UpdateDataConnectorRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Updated Connector Name',
        description: 'The name of the data connector.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Updated description',
        description: 'A description of what this data connector does.',
      }),
    ),
    internal_description: t.Optional(
      t.String({
        description:
          "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['draft', 'live'], {
        description: 'The desired state of the connector.',
        default: undefined,
      }),
    ),
    http_method: t.Optional(
      t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
        example: 'post',
        description: 'The HTTP method used by the data connector.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://api.example.com/orders/{{order_id}}/status',
        description:
          'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
      }),
    ),
    body: t.Optional(
      t.String({ description: 'The request body template. Supports template variables.' }),
    ),
    direct_fin_usage: t.Optional(
      t.Boolean({ example: false, description: 'Whether this connector is used directly by Fin.' }),
    ),
    audiences: t.Optional(
      t.Array(t.UnionEnum(['leads', 'users', 'visitors'], { default: undefined }), {
        example: ['leads', 'users'],
        description: 'The audience types this connector targets.',
      }),
    ),
    headers: t.Optional(
      t.Array(
        t.Object({
          name: t.String({ example: 'Content-Type', description: 'The header name.' }),
          value: t.String({
            example: 'application/json',
            description: 'The header value. Supports template variables.',
          }),
        }),
        {
          description:
            "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
        },
      ),
    ),
    data_inputs: t.Optional(
      t.Array(
        t.Object({
          name: t.String({ example: 'order_id', description: 'The name of the input parameter.' }),
          type: t.UnionEnum(['string', 'integer', 'decimal', 'boolean'], {
            example: 'string',
            description: 'The data type of the input.',
            default: undefined,
          }),
          description: t.String({
            example: 'The order ID to look up',
            description: 'A description of the input parameter. Required for each input.',
          }),
          required: t.Boolean({ example: true, description: 'Whether this input is required.' }),
          default_value: t.Optional(
            t.String({ description: 'The default value for this input, if any.' }),
          ),
        }),
        {
          description:
            'The input parameters accepted by this data connector. Replaces all existing inputs.',
        },
      ),
    ),
    customer_authentication: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether OTP authentication is enabled for this connector.',
      }),
    ),
    bypass_authentication: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether authentication is bypassed for this connector.',
      }),
    ),
    enforce_auth: t.Optional(
      t.Boolean({
        description:
          'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
      }),
    ),
    validate_missing_attributes: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to validate missing attributes before execution.',
      }),
    ),
    mock_response: t.Optional(
      t.Object(
        {},
        {
          example: { order: { id: 12345, status: 'shipped' } },
          description:
            'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
        },
      ),
    ),
    token_ids: t.Optional(
      t.Array(t.String(), {
        example: ['1234', '5678'],
        description:
          'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
      }),
    ),
  },
  {
    title: 'Update Data Connector Request',
    description:
      "Update an existing data connector. All fields are optional — only provided fields will be updated. Set `state` to `live` or `draft` to change the connector's state.\n",
  },
)

export const DataConnectorSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('data_connector', {
        example: 'data_connector',
        description: 'The type of object - `data_connector`.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '12345', description: 'The unique identifier for the data connector.' }),
    ),
    name: t.Optional(
      t.String({ example: 'Order Status Service', description: 'The name of the data connector.' }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Fetches order status from external fulfillment API',
          description: 'A description of what this data connector does.',
        }),
        t.Null(),
      ]),
    ),
    internal_description: t.Optional(
      t.String({ description: 'The internal description of the data connector.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['draft', 'live'], {
        example: 'live',
        description: 'The current state of the data connector.',
        default: undefined,
      }),
    ),
    http_method: t.Optional(
      t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
        example: 'post',
        description: 'The HTTP method used by the data connector.',
        default: undefined,
      }),
    ),
    enforce_auth: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether authentication is enforced for this connector.',
      }),
    ),
    direct_fin_usage: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether this data connector is assigned to Fin for direct usage.',
      }),
    ),
    created_by_admin_id: t.Optional(
      t.String({
        example: '12345',
        description: 'The ID of the admin who created this data connector.',
      }),
    ),
    updated_by_admin_id: t.Optional(
      t.String({
        example: '12345',
        description: 'The ID of the admin who last updated this data connector.',
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2025-11-15T09:30:00Z',
        description: 'The time the data connector was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2026-01-20T14:22:15Z',
        description: 'The time the data connector was last updated.',
      }),
    ),
    execution_results_url: t.Optional(
      t.String({
        example: '/data_connectors/12345/execution_results',
        description: 'The URL path to fetch execution results for this connector.',
      }),
    ),
  },
  {
    title: 'Data Connector',
    description:
      'A data connector allows you to make HTTP requests to external APIs from Intercom workflows and AI agents.\n',
  },
)

export const DataConnectorDetailSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('data_connector', {
        example: 'data_connector',
        description: 'The type of object - `data_connector`.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '12345', description: 'The unique identifier for the data connector.' }),
    ),
    name: t.Optional(
      t.String({ example: 'Order Status Service', description: 'The name of the data connector.' }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Fetches order status from external fulfillment API',
          description: 'A description of what this data connector does.',
        }),
        t.Null(),
      ]),
    ),
    internal_description: t.Optional(
      t.String({ description: 'The internal description of the data connector.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['draft', 'live'], {
        example: 'live',
        description: 'The current state of the data connector.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.Union([
        t.String({
          example: 'https://api.example.com/orders/{{order_id}}/status',
          description:
            'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
        }),
        t.Null(),
      ]),
    ),
    body: t.Optional(
      t.String({
        example: '{"text": "{{message}}"}',
        description: 'The request body template. Supports template variables.',
      }),
    ),
    headers: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'Authorization', description: 'The header name.' })),
          value: t.Optional(
            t.String({ example: '****', description: 'Always `"****"` in responses.' }),
          ),
        }),
        {
          example: [{ name: 'Authorization', value: '****' }],
          description:
            'HTTP headers for the request. Header values are always redacted as `"****"` in responses.',
        },
      ),
    ),
    http_method: t.Optional(
      t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
        example: 'post',
        description: 'The HTTP method used by the data connector.',
        default: undefined,
      }),
    ),
    direct_fin_usage: t.Optional(
      t.Boolean({ example: false, description: 'Whether this connector is used directly by Fin.' }),
    ),
    audiences: t.Optional(
      t.Array(t.UnionEnum(['users', 'leads', 'visitors'], { default: undefined }), {
        example: ['users', 'leads'],
        description: 'The audience types this connector targets.',
      }),
    ),
    execution_type: t.Optional(
      t.UnionEnum(['server_side', 'client_side'], {
        example: 'server_side',
        description: 'How the connector executes.',
        default: undefined,
      }),
    ),
    configuration_response_type: t.Optional(
      t.UnionEnum(['test_response_type', 'mock_response_type'], {
        example: 'test_response_type',
        description: 'The expected response format from the connector.',
        default: undefined,
      }),
    ),
    data_transformation_type: t.Optional(
      t.UnionEnum(['full_access', 'redacted_access', 'code_block_transformation'], {
        description: 'The type of data transformation applied to the response.',
        default: undefined,
      }),
    ),
    transform_code_block: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({
              example:
                'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
              description:
                "The source code of the transform code block. The API response body is available as `inputs['data']`. The code must `return` the transformed value.",
            }),
          ),
          language: t.Optional(
            t.String({
              example: 'python',
              description:
                'The programming language of the transform code block. Currently always `python`.',
            }),
          ),
        },
        {
          example: {
            code: 'def transform(response):\n    return {"status": response["order_status"]}\n\nreturn transform(inputs[\'data\'])\n',
            language: 'python',
          },
          description:
            "The code block used to transform the connector's response. Present only when `data_transformation_type` is\n`code_block_transformation` and a code block exists; otherwise omitted.\n",
        },
      ),
    ),
    client_function_name: t.Optional(
      t.Union([
        t.String({ description: 'The name of the client-side function, if applicable.' }),
        t.Null(),
      ]),
    ),
    client_function_timeout_ms: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Timeout in milliseconds for the client function, if applicable.',
        }),
        t.Null(),
      ]),
    ),
    data_inputs: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({
              example: 'conversation_id',
              description: 'The name of the input parameter.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['string', 'integer', 'decimal', 'boolean'], {
              example: 'string',
              description: 'The data type of the input.',
              default: undefined,
            }),
          ),
          description: t.Optional(
            t.Union([t.String({ description: 'A description of the input parameter.' }), t.Null()]),
          ),
          required: t.Optional(
            t.Boolean({ example: true, description: 'Whether this input is required.' }),
          ),
          default_value: t.Optional(
            t.String({ description: 'The default value for this input, if any.' }),
          ),
        }),
        { description: 'The input parameters accepted by this data connector.' },
      ),
    ),
    response_fields: t.Optional(
      t.Array(
        t.Object({
          path: t.Optional(
            t.String({ example: 'status', description: 'The JSON path of the response field.' }),
          ),
          type: t.Optional(
            t.UnionEnum(['unknown', 'string', 'integer', 'decimal', 'datetime', 'boolean'], {
              example: 'string',
              description: 'The data type of the response field.',
              default: undefined,
            }),
          ),
          example_value: t.Optional(t.Unknown()),
          redacted: t.Optional(
            t.Boolean({ example: false, description: 'Whether this field is redacted in logs.' }),
          ),
        }),
        { description: 'The fields returned in the connector response.' },
      ),
    ),
    object_mappings: t.Optional(
      t.Array(
        t.Object({
          response_object_path: t.Optional(t.String()),
          intercom_object_type: t.Optional(
            t.UnionEnum(['conversation', 'user'], { default: undefined }),
          ),
          attribute_mappings: t.Optional(
            t.Array(
              t.Object({
                response_attribute_path: t.Optional(t.String()),
                intercom_attribute_identifier: t.Optional(t.String()),
                mapping_type: t.Optional(
                  t.UnionEnum(['primitive_mapping', 'context_mapping'], { default: undefined }),
                ),
              }),
            ),
          ),
          reference_mappings: t.Optional(
            t.Array(
              t.Object({
                intercom_object_type: t.Optional(
                  t.UnionEnum(['conversation', 'user'], { default: undefined }),
                ),
                intercom_attribute_identifier: t.Optional(t.String()),
              }),
            ),
          ),
        }),
        { description: 'Mappings from connector response objects to Intercom objects.' },
      ),
    ),
    token_ids: t.Optional(
      t.Array(t.String(), {
        example: [],
        description: 'IDs of authentication tokens associated with this connector.',
      }),
    ),
    customer_authentication: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether OTP authentication is enabled for this connector.',
      }),
    ),
    bypass_authentication: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether authentication is bypassed for this connector.',
      }),
    ),
    enforce_auth: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether authentication is enforced for this connector.',
      }),
    ),
    validate_missing_attributes: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether to validate missing attributes before execution.' }),
        t.Null(),
      ]),
    ),
    created_by_admin_id: t.Optional(
      t.Union([
        t.String({
          example: '456',
          description: 'The ID of the admin who created this connector.',
        }),
        t.Null(),
      ]),
    ),
    updated_by_admin_id: t.Optional(
      t.Union([
        t.String({
          example: '456',
          description: 'The ID of the admin who last updated this connector.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2025-11-15T09:30:00Z',
        description: 'The time the data connector was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2026-01-20T14:22:15Z',
        description: 'The time the data connector was last updated.',
      }),
    ),
    execution_results_url: t.Optional(
      t.String({
        example: '/data_connectors/12345/execution_results',
        description: 'The URL path to fetch execution results for this connector.',
      }),
    ),
  },
  {
    title: 'Data Connector (Detail)',
    description:
      'Full detail view of a data connector, returned by `GET /data_connectors/{id}`, `POST /data_connectors`, and `PATCH /data_connectors/{id}`.\nIncludes configuration, data inputs, response fields, and object mappings.\n',
  },
)

export const DataConnectorExecutionResultSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('data_connector.execution', {
        example: 'data_connector.execution',
        description: 'The type of object - `data_connector.execution`.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '99001',
        description: 'The unique identifier for the execution result.',
      }),
    ),
    data_connector_id: t.Optional(
      t.String({
        example: '12345',
        description: 'The unique identifier of the data connector that produced this result.',
      }),
    ),
    success: t.Optional(
      t.Boolean({ example: true, description: 'Whether the execution was successful.' }),
    ),
    http_status: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 200,
          description: 'The HTTP status code returned by the external API.',
        }),
        t.Null(),
      ]),
    ),
    http_method: t.Optional(
      t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
        example: 'post',
        description: 'The HTTP method used for the request.',
        default: undefined,
      }),
    ),
    error_type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          {
            example: '3rd_party_error',
            description: 'The type of error that occurred, if any.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    error_message: t.Optional(
      t.Union([
        t.String({
          example: 'Connection refused',
          description:
            'A human-readable error message. Any http or https URLs in it are redacted the same way as `request_url`; the rest of the message is returned as is.',
        }),
        t.Null(),
      ]),
    ),
    execution_time_ms: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 245,
          description: 'The execution time in milliseconds.',
        }),
        t.Null(),
      ]),
    ),
    source_type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          {
            example: 'workflow',
            description: 'The type of source that triggered this execution.',
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    source_id: t.Optional(
      t.Union([
        t.String({
          example: '5001',
          description: 'The identifier of the source that triggered this execution.',
        }),
        t.Null(),
      ]),
    ),
    conversation_id: t.Optional(
      t.Union([
        t.String({
          example: '8001',
          description: 'The conversation associated with this execution, if any.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Date({ example: '2026-02-10T18:15:32Z', description: 'The time the execution occurred.' }),
    ),
    request_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://api.example.com/webhook',
          description:
            'The request URL. Query parameters, userinfo, and fragments are redacted. For some hosts that put credentials in the path, the path is removed too. A suffix such as ` [query params redacted]` or ` [credentials redacted]` is appended when anything is redacted, and a URL that cannot be parsed becomes `[invalid URL redacted]`.',
        }),
        t.Null(),
      ]),
    ),
    request_body: t.Optional(
      t.Union([
        t.String({
          example: '{"message": "hello"}',
          description: 'The request body sent to the external API.',
        }),
        t.Null(),
      ]),
    ),
    response_body: t.Optional(
      t.Union([
        t.String({
          example: '{"status": "ok"}',
          description: 'The response body from the external API.',
        }),
        t.Null(),
      ]),
    ),
    raw_response_body: t.Optional(
      t.Union([
        t.String({ example: '{"status": "ok"}', description: 'The raw (unmapped) response body.' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Data Connector Execution Result',
    description: 'An execution result from a data connector HTTP request.',
  },
)

export const DataConnectorExecutionResultListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of object - `list`.' }),
    ),
    data: t.Optional(
      t.Array(DataConnectorExecutionResultSchema, {
        description: 'An array of execution result objects.',
      }),
    ),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('pages', { example: 'pages' })),
          per_page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of results per page.',
            }),
          ),
          next: t.Optional(
            t.Union([
              t.Object(
                {
                  starting_after: t.Optional(
                    t.String({
                      example: 'WzE3NzA3NDU1MTUuMCw5OTAwMCxudWxsXQ==',
                      description: 'The cursor value to use for the next page.',
                    }),
                  ),
                },
                { description: 'Cursor for the next page of results.' },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Pagination information.' },
      ),
    ),
  },
  {
    title: 'Data Connector Execution Result List',
    description: 'A paginated list of data connector execution results.',
  },
)

export const DataConnectorListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of object - `list`.' }),
    ),
    data: t.Optional(
      t.Array(DataConnectorSchema, { description: 'An array of data connector objects.' }),
    ),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('pages', { example: 'pages' })),
          per_page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 20,
              description: 'The number of results per page.',
            }),
          ),
          next: t.Optional(
            t.Union([
              t.Object(
                {
                  starting_after: t.Optional(
                    t.String({
                      example: 'WzE3Njg5MTg5MzUuMCwxMjM0NSxudWxsXQ==',
                      description: 'The cursor value to use for the next page.',
                    }),
                  ),
                },
                { description: 'Cursor for the next page of results.' },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Pagination information.' },
      ),
    ),
  },
  { title: 'Data Connector List', description: 'A paginated list of data connectors.' },
)

export const DataConnectorVersionSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('data_connector_version', {
        example: 'data_connector_version',
        description: 'The type of object - `data_connector_version`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['live', 'paused', 'draft', 'previously_live'], {
        example: 'live',
        description: 'The status of this version today.',
        default: undefined,
      }),
    ),
    note: t.Optional(
      t.Union([
        t.String({
          example: 'Switched to the v2 orders endpoint',
          description: 'A note describing this version, if one has been set.',
        }),
        t.Null(),
      ]),
    ),
    author: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 456,
                description: 'The unique identifier of the teammate.',
              }),
            ),
            name: t.Optional(
              t.String({ example: 'Alice Admin', description: 'The name of the teammate.' }),
            ),
          },
          { description: 'The teammate who created this version.' },
        ),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2026-09-14T10:02:11Z',
        description: 'The time this version was created.',
      }),
    ),
    entity_version_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 9821,
        description:
          'The identifier of this version. Use it as `version_id` when retrieving or updating a version.',
      }),
    ),
    definition: t.Optional(
      t.Union([
        t.Object(
          {
            name: t.Optional(
              t.String({
                example: 'Order Status Service',
                description: 'The name of the data connector.',
              }),
            ),
            description: t.Optional(
              t.Union([
                t.String({ description: 'A description of what this data connector does.' }),
                t.Null(),
              ]),
            ),
            internal_description: t.Optional(
              t.Union([
                t.String({ description: 'The internal description of the data connector.' }),
                t.Null(),
              ]),
            ),
            state: t.Optional(
              t.String({
                example: 'live',
                description: 'The state of the data connector at this version.',
              }),
            ),
            url: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
                }),
                t.Null(),
              ]),
            ),
            body: t.Optional(
              t.Union([
                t.String({
                  description: 'The request body template. Supports template variables.',
                }),
                t.Null(),
              ]),
            ),
            headers: t.Optional(
              t.Array(
                t.Object({
                  name: t.Optional(t.String({ example: 'Authorization' })),
                  value: t.Optional(
                    t.String({ example: '****', description: 'Always `"****"` in responses.' }),
                  ),
                }),
                {
                  description:
                    'HTTP headers for the request. Header values are always redacted as `"****"`.',
                },
              ),
            ),
            http_method: t.Optional(
              t.String({
                example: 'get',
                description: 'The HTTP method used by the data connector.',
              }),
            ),
            direct_fin_usage: t.Optional(
              t.Boolean({ description: 'Whether this connector is used directly by Fin.' }),
            ),
            audiences: t.Optional(
              t.Array(t.String(), { description: 'The audience types this connector targets.' }),
            ),
            execution_type: t.Optional(
              t.Union([
                t.String({
                  description:
                    'How the connector executes, for example `server_side` or `client_side`.',
                }),
                t.Null(),
              ]),
            ),
            configuration_response_type: t.Optional(
              t.Union([
                t.String({ description: 'The expected response format from the connector.' }),
                t.Null(),
              ]),
            ),
            data_transformation_type: t.Optional(
              t.Union([
                t.String({
                  description: 'The type of data transformation applied to the response.',
                }),
                t.Null(),
              ]),
            ),
            client_function_name: t.Optional(
              t.Union([
                t.String({ description: 'The name of the client-side function, if applicable.' }),
                t.Null(),
              ]),
            ),
            client_function_timeout_ms: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Timeout in milliseconds for the client function, if applicable.',
                }),
                t.Null(),
              ]),
            ),
            data_inputs: t.Optional(
              t.Array(
                t.Object({
                  name: t.Optional(t.String()),
                  type: t.Optional(t.String()),
                  description: t.Optional(t.Union([t.String(), t.Null()])),
                  required: t.Optional(t.Boolean()),
                  default_value: t.Optional(t.Unknown()),
                }),
                { description: 'The input parameters accepted by this data connector.' },
              ),
            ),
            response_fields: t.Optional(
              t.Array(
                t.Object({
                  path: t.Optional(t.String()),
                  type: t.Optional(t.String()),
                  example_value: t.Optional(t.Unknown()),
                  redacted: t.Optional(t.Boolean()),
                }),
                { description: 'The fields returned in the connector response.' },
              ),
            ),
            object_mappings: t.Optional(
              t.Array(
                t.Object({
                  response_object_path: t.Optional(t.String()),
                  intercom_object_type: t.Optional(t.String()),
                  attribute_mappings: t.Optional(
                    t.Array(
                      t.Object({
                        response_attribute_path: t.Optional(t.String()),
                        intercom_attribute_identifier: t.Optional(t.String()),
                        mapping_type: t.Optional(t.String()),
                      }),
                    ),
                  ),
                  reference_mappings: t.Optional(
                    t.Array(
                      t.Object({
                        intercom_object_type: t.Optional(t.String()),
                        intercom_attribute_identifier: t.Optional(t.String()),
                      }),
                    ),
                  ),
                }),
                { description: 'Mappings from connector response objects to Intercom objects.' },
              ),
            ),
            token_ids: t.Optional(
              t.Array(t.String(), {
                description: 'IDs of authentication tokens associated with this connector.',
              }),
            ),
            customer_authentication: t.Optional(
              t.Boolean({
                description: 'Whether OTP authentication is enabled for this connector.',
              }),
            ),
            bypass_authentication: t.Optional(
              t.Boolean({ description: 'Whether authentication is bypassed for this connector.' }),
            ),
            enforce_auth: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether authentication is enforced for this connector.',
                }),
                t.Null(),
              ]),
            ),
            validate_missing_attributes: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether to validate missing attributes before execution.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              "The data connector's configuration at this version. `null` if the snapshot is no longer available. Mirrors the response of [Retrieve a data connector](/docs/references/rest-api/api.intercom.io/data-connectors/retrievedataconnector), without `id`, `type`, `created_by_admin_id`, `updated_by_admin_id`, `created_at`, `updated_at`, `execution_results_url` and `transform_code_block`.",
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Data Connector Version',
    description:
      "A point-in-time snapshot of a data connector's configuration, with the version's status and an optional note.",
  },
)

export const DataConnectorVersionListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of object - `list`.' }),
    ),
    data: t.Optional(
      t.Array(DataConnectorVersionSchema, {
        description: 'An array of data connector version objects.',
      }),
    ),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('pages', { example: 'pages' })),
          per_page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 20,
              description: 'The number of results per page.',
            }),
          ),
          next: t.Optional(
            t.Object(
              {
                starting_after: t.Optional(
                  t.String({
                    example: 'WzQ0MDksNDQwOSxudWxsXQ==',
                    description: 'The cursor value to use for the next page.',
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
    title: 'Data Connector Version List',
    description: 'A paginated list of data connector versions, newest first.',
  },
)

export const UpdateDataConnectorVersionRequestSchema = t.Object(
  {
    note: t.Union([
      t.String({
        example: 'Switched to the v2 orders endpoint',
        description:
          'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Update Data Connector Version Request',
    description: 'Payload for updating a data connector version.',
  },
)

export const DeletedDataConnectorObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '125', description: 'The unique identifier for the data connector.' }),
    ),
    object: t.Optional(
      t.Literal('data_connector', {
        example: 'data_connector',
        description: 'The type of object which was deleted.',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the data connector was deleted successfully.',
      }),
    ),
  },
  {
    title: 'Deleted Data Connector Object',
    description: 'Response returned when a data connector is deleted.',
  },
)

export const DataEventSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('event', { example: 'event', description: 'The type of the object' }),
    ),
    event_name: t.String({
      example: 'invited-friend',
      description:
        "The name of the event that occurred. This is presented to your App's admins when filtering and creating segments - a good event name is typically a past tense 'verb-noun' combination, to improve readability, for example `updated-plan`.",
    }),
    created_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1671028894,
      description: 'The time the event occurred as a UTC Unix timestamp',
    }),
    user_id: t.Optional(
      t.String({ example: '314159', description: 'Your identifier for the user.' }),
    ),
    id: t.Optional(
      t.String({
        example: '8a88a590-e1c3-41e2-a502-e0649dbf721c',
        description: 'Your identifier for a lead or a user.',
      }),
    ),
    intercom_user_id: t.Optional(
      t.String({
        example: '63a0979a5eeebeaf28dd56ba',
        description: 'The Intercom identifier for the user.',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'frodo.baggins@example.com',
        description:
          'An email address for your user. An email should only be used where your application uses email to uniquely identify users.',
      }),
    ),
    metadata: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.String(),
          t.Integer({ maximum: 9007199254740991 }),
          t.Number(),
          t.Boolean(),
          t.Object({}),
        ]),
        {
          example: { invite_code: 'ADDAFRIEND' },
          description:
            'Optional metadata about the event. Values keep the type they were sent with.',
        },
      ),
    ),
  },
  {
    title: 'Data Event',
    description: 'Data events are used to notify Intercom of changes to your data.',
  },
)

export const DataEventListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('event.list', { example: 'event.list', description: 'The type of the object' }),
    ),
    events: t.Optional(t.Array(DataEventSchema, { description: 'A list of data events' })),
    pages: t.Optional(
      t.Object(
        {
          next: t.Optional(
            t.String({
              example:
                'https://api.intercom.io/events?per_page=2&before=1389913941064&intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user"',
            }),
          ),
          since: t.Optional(
            t.String({
              example:
                'https://api.intercom.io/events?intercom_user_id=63a0979a5eeebeaf28dd56ba&type=user&since=1389913941065',
            }),
          ),
        },
        { description: 'Pagination' },
      ),
    ),
  },
  { title: 'Data Event List', description: 'This will return a list of data events for the App.' },
)

export const DataEventSummaryItemSchema = t.Union([
  t.Object(
    {
      name: t.Optional(t.String({ example: 'placed-order', description: 'The name of the event' })),
      first: t.Optional(
        t.String({
          example: '2014-01-16T23:12:21.000+00:00',
          description: 'The first time the event was sent',
        }),
      ),
      last: t.Optional(
        t.String({
          example: '2014-01-16T23:12:21.000+00:00 ',
          description: 'The last time the event was sent',
        }),
      ),
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The number of times the event was sent',
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'A user placed an order',
          description: 'The description of the event',
        }),
      ),
    },
    {
      title: 'Data Event Summary Item',
      description: 'This will return a summary of a data event for the App.',
    },
  ),
  t.Null(),
])

export const DataEventSummarySchema = t.Object(
  {
    type: t.Optional(
      t.Literal('event.summary', {
        example: 'event.summary',
        description: 'The type of the object',
      }),
    ),
    email: t.Optional(
      t.String({ example: 'Sam.Sung@example.com', description: 'The email address of the user' }),
    ),
    intercom_user_id: t.Optional(
      t.String({
        example: '63a0979a5eeebeaf28dd56ba',
        description: 'The Intercom user ID of the user',
      }),
    ),
    user_id: t.Optional(
      t.String({ example: '62b997f288e14803c5006932', description: 'The user ID of the user' }),
    ),
    events: t.Optional(
      t.Array(DataEventSummaryItemSchema, { description: 'A summary of data events' }),
    ),
  },
  {
    title: 'Data Event Summary',
    description: 'This will return a summary of data events for the App.',
  },
)

export const DataExportSchema = t.Object(
  {
    job_identifier: t.Optional(
      t.String({ example: 'orzzsbd7hk67xyu', description: 'The identifier for your job.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'in_progress', 'failed', 'completed', 'no_data', 'canceled'], {
        example: 'pending',
        description: 'The current state of your job.',
        default: undefined,
      }),
    ),
    download_expires_at: t.Optional(
      t.String({
        example: '1674917488',
        description:
          'The time after which you will not be able to access the data, as a Unix timestamp. It is one week from the time the job was created. Empty until the job completes.',
      }),
    ),
    download_url: t.Optional(
      t.String({
        example: 'https://api.intercom.io/download/content/data/orzzsbd7hk67xyu',
        description:
          'The location where you can download your data. Empty until the job completes.',
      }),
    ),
  },
  {
    title: 'Data Export',
    description:
      'The data export API is used to export message delivery and engagement statistics for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more) sent in a given timeframe. The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces).',
  },
)

export const DataExportCsvSchema = t.Object(
  {
    user_id: t.Optional(
      t.String({ description: 'The user_id of the user who was sent the message.' }),
    ),
    user_external_id: t.Optional(
      t.String({ description: 'The external_user_id of the user who was sent the message' }),
    ),
    company_id: t.Optional(
      t.String({
        description:
          'The company ID of the user in relation to the message that was sent. Will return -1 if no company is present.',
      }),
    ),
    email: t.Optional(t.String({ description: 'The users email who was sent the message.' })),
    name: t.Optional(t.String({ description: 'The full name of the user receiving the message' })),
    ruleset_id: t.Optional(t.String({ description: 'The id of the message.' })),
    content_id: t.Optional(
      t.String({
        description:
          'The specific content that was received. In an A/B test each version has its own Content ID.',
      }),
    ),
    content_type: t.Optional(t.String({ description: 'Email, Chat, Post etc.' })),
    content_title: t.Optional(
      t.String({ description: 'The title of the content you see in your Intercom workspace.' }),
    ),
    ruleset_version_id: t.Optional(
      t.String({
        description:
          'As you edit content we record new versions. This ID can help you determine which version of a piece of content that was received.',
      }),
    ),
    receipt_id: t.Optional(
      t.String({
        description:
          'ID for this receipt. Will be included with any related stats in other files to identify this specific delivery of a message.',
      }),
    ),
    received_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Timestamp for when the receipt was recorded.',
      }),
    ),
    series_id: t.Optional(
      t.String({
        description:
          'The id of the series that this content is part of. Will return -1 if not part of a series.',
      }),
    ),
    series_title: t.Optional(
      t.String({ description: 'The title of the series that this content is part of.' }),
    ),
    node_id: t.Optional(
      t.String({
        description:
          'The id of the series node that this ruleset is associated with. Each block in a series has a corresponding node_id.',
      }),
    ),
    first_reply: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time a user replied to this message if the content was able to receive replies. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_completion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time a user completed this message if the content was able to be completed e.g. Tours, Surveys. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_series_completion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the series this message was a part of was completed by the user. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_series_disengagement: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the series this message was a part of was disengaged by the user. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_series_exit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the series this message was a part of was exited by the user. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_goal_success: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the user met this messages associated goal if one exists. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_open: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the user opened this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_click: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the series the user clicked on a link within this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_dismisall: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the series the user dismissed this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_unsubscribe: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time the user unsubscribed from this message. Only events within the export job's requested date range are counted.",
      }),
    ),
    first_hard_bounce: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The first time this message hard bounced for this user. Only events within the export job's requested date range are counted.",
      }),
    ),
  },
  { title: 'Data Export CSV', description: 'A CSV output file' },
)

export const DeletedArticleObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '6890762',
        description: 'The unique identifier for the article which you provided in the URL.',
      }),
    ),
    object: t.Optional(
      t.Literal('article', {
        example: 'article',
        description: 'The type of object which was deleted. - article',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the article was deleted successfully or not.',
      }),
    ),
  },
  { title: 'Deleted Article Object', description: 'Response returned when an object is deleted' },
)

export const DeletedInternalArticleObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '6890762',
        description:
          'The unique identifier for the internal article which you provided in the URL.',
      }),
    ),
    object: t.Optional(
      t.Literal('internal_article', {
        example: 'internal_article',
        description: 'The type of object which was deleted. - internal_article',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the internal article was deleted successfully or not.',
      }),
    ),
  },
  {
    title: 'Deleted Internal Article Object',
    description: 'Response returned when an object is deleted',
  },
)

export const DeletedCollectionObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '6890762',
        description: 'The unique identifier for the collection which you provided in the URL.',
      }),
    ),
    object: t.Optional(
      t.Literal('collection', {
        example: 'collection',
        description: 'The type of object which was deleted. - `collection`',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the collection was deleted successfully or not.',
      }),
    ),
  },
  {
    title: 'Deleted Collection Object',
    description: 'Response returned when an object is deleted',
  },
)

export const DeletedCompanyObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '5b7e8b2f-7a1a-4e6c-8e1b-4f9d4f4c4d4f',
        description: 'The unique identifier for the company which is given by Intercom.',
      }),
    ),
    object: t.Optional(
      t.Literal('company', {
        example: 'company',
        description: 'The type of object which was deleted. - `company`',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Always `true`. The contacts are detached after the response is sent.',
      }),
    ),
  },
  { title: 'Deleted Company Object', description: 'Response returned when an object is deleted' },
)

export const DeletedObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '6890762',
        description: 'The unique identifier for the news item which you provided in the URL.',
      }),
    ),
    object: t.Optional(
      t.Literal('news-item', {
        example: 'news-item',
        description: 'The type of object which was deleted - news-item.',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the news item was deleted successfully or not.',
      }),
    ),
  },
  { title: 'Deleted Object', description: 'Response returned when an object is deleted' },
)

export const DeletedNoteObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '34',
        description: 'The unique identifier for the note which you provided in the URL.',
      }),
    ),
    type: t.Optional(
      t.Literal('note', {
        example: 'note',
        description: 'The type of object which was deleted. - `note`',
      }),
    ),
    deleted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the note was deleted successfully or not.',
      }),
    ),
  },
  { title: 'Deleted Note Object', description: 'Response returned when an object is deleted' },
)

export const DetachContactFromConversationRequestSchema = t.Object({
  admin_id: t.String({
    example: '5017690',
    description: 'The `id` of the admin who is performing the action.',
  }),
})

export const EmailSettingSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'email_setting', description: 'The type of object' })),
    id: t.Optional(t.String({ example: '10', description: 'Unique email setting identifier' })),
    email: t.Optional(
      t.String({ example: 'support@company.com', description: 'Full sender email address' }),
    ),
    verified: t.Optional(
      t.Boolean({ example: true, description: 'Whether the email address has been verified' }),
    ),
    domain: t.Optional(
      t.String({ example: 'company.com', description: 'Domain portion of the email address' }),
    ),
    brand_id: t.Optional(t.String({ example: '10', description: 'Associated brand identifier' })),
    forwarding_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Whether email forwarding is active' }),
    ),
    forwarded_email_last_received_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1710498600,
          description: 'Unix timestamp of last forwarded email received (null if never)',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1692530400,
        description: 'Unix timestamp of creation',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1710498600,
        description: 'Unix timestamp of last modification',
      }),
    ),
  },
  { title: 'Email Setting', description: 'Represents a sender email address configuration' },
)

export const EmailListSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'list', description: 'The type of object' })),
    data: t.Optional(t.Array(EmailSettingSchema)),
  },
  { title: 'Email List', description: 'A list of email settings' },
)

export const ErrorSchema = t.Object(
  {
    type: t.String({ example: 'error.list', description: 'The type is error.list' }),
    request_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: 'f93ecfa8-d08a-4325-8694-89aeb89c8f85',
          description: '',
        }),
        t.Null(),
      ]),
    ),
    errors: t.Array(
      t.Object({
        code: t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
          example: 'unauthorized',
          description:
            'A string indicating the kind of error, used to further qualify the HTTP response code. A few request validation errors send an HTTP status code as an integer here instead, for example `422`.',
        }),
        message: t.Optional(
          t.Union([
            t.String({
              example: 'Access Token Invalid',
              description: 'Optional. Human readable description of the error.',
            }),
            t.Null(),
          ]),
        ),
        data: t.Optional(
          t.Union([
            t.Object(
              {},
              {
                example: { required_permissions: ['read_conversations'] },
                description:
                  'Optional. Extra detail about the error, for example `required_permissions` on a 403 `action_forbidden` error.',
              },
            ),
            t.Null(),
          ]),
        ),
      }),
      { description: 'An array of one or more error objects' },
    ),
  },
  {
    title: 'Error',
    description:
      'The API will return an Error List for a failed request, which will contain one or more Error objects.',
  },
)

export const ExternalPageSchema = t.Object(
  {
    type: t.Literal('external_page', {
      example: 'external_page',
      description: 'Always external_page',
      default: 'external_page',
    }),
    id: t.String({
      example: '1234',
      description: 'The unique identifier for the external page which is given by Intercom.',
    }),
    title: t.String({
      example: 'Getting started with...',
      description: 'The title of the external page.',
    }),
    html: t.String({
      example: '<p>Hello world!</p>',
      description: 'The body of the external page in HTML.',
    }),
    url: t.Optional(
      t.String({
        example: 'https://help.example.com/en/articles/1234-getting-started',
        description:
          'The URL of the external page. This will be used by Fin to link end users to the page it based its answer on.',
      }),
    ),
    ai_agent_availability: t.Boolean({
      example: true,
      description: 'Whether the external page should be used to answer questions by AI Agent.',
    }),
    ai_copilot_availability: t.Boolean({
      example: true,
      description: 'Whether the external page should be used to answer questions by AI Copilot.',
    }),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent.',
      }),
    ),
    fin_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Deprecated. Use ai_agent_availability and ai_copilot_availability instead.',
      }),
    ),
    locale: t.String({
      example: 'en',
      description: 'The language code of the external page, for example `en` or `fr`.',
    }),
    source_id: t.Integer({
      maximum: 9007199254740991,
      example: 1234,
      description:
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
    }),
    external_id: t.String({
      example: '5678',
      description:
        'The identifier for the external page which was given by the source. Must be unique for the source.',
    }),
    audience_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [1, 2],
        description:
          'The list of audience IDs that this external page is targeted to for Fin AI Agent. Empty when the external page has no audience targeting.',
      }),
    ),
    created_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1672928359,
      description: 'The time when the external page was created.',
    }),
    updated_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1672928610,
      description: 'The time when the external page was last updated.',
    }),
    last_ingested_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1672928610,
      description: 'The time when the external page was last ingested.',
    }),
    tags: t.Optional(TagsSchema),
  },
  {
    title: 'External Page',
    description: 'External pages that you have added to your Fin Content Library.',
  },
)

export const ExternalPagesListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the total number of external pages.',
      }),
    ),
    data: t.Optional(
      t.Array(ExternalPageSchema, { description: 'An array of External Page objects' }),
    ),
  },
  {
    title: 'External Pages',
    description: 'This will return a list of external pages for the App.',
  },
)

export const FinAgentMessageSchema = t.Object(
  {
    author: t.UnionEnum(['user', 'agent', 'fin'], {
      example: 'user',
      description:
        'The author that created the message. In `conversation_metadata.history`, only `user` and `agent` are accepted.',
      default: undefined,
    }),
    body: t.String({
      example: 'How can I see my account details?',
      description:
        "The body of the message. Accepts both plain text and HTML format.\nFor the message you send to Fin, this is the user's message. For an `agent` item in `conversation_metadata.history`, it is the agent's message.\nFin's response is returned in the format set by `response_format` (HTML by default).\n",
    }),
    timestamp: t.Optional(
      t.Date({
        example: '2025-01-24T10:01:20.000Z',
        description:
          'The timestamp when the message was created.\nUsed to deduplicate messages sent within a 5 minute window.\nIdeally should include milliseconds for higher precision.\nSend `timestamp` or `timestamp_ms`; at least one is required. If you send both, `timestamp_ms` is used.\nOn the top-level `message`, sending neither fails with a 422 error (`message: timestamp_ms is required`). In `conversation_metadata.history`, an item with neither causes the whole history to be ignored.\n',
      }),
    ),
    timestamp_ms: t.Optional(
      t.Date({
        example: '2025-01-24T10:01:20.456Z',
        description:
          'The timestamp when the message was created, with millisecond precision.\nAccepted in place of `timestamp` when you send a message, and also present in webhook event responses (fin_replied). At least one of `timestamp` or `timestamp_ms` is required.\n',
      }),
    ),
  },
  {
    title: 'Fin Agent Message',
    description: 'A message exchanged within a Fin Agent conversation.',
  },
)

export const FinAgentUserSchema = t.Object(
  {
    id: t.String({
      example: '123456',
      description:
        'The ID of the user. This value will be used to uniquely identify the user\nduring a conversation with Fin. Maps to the user_id field on the Intercom User object.\n',
    }),
    name: t.Optional(t.String({ example: 'John Doe', description: 'The name of the user.' })),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'john.doe@example.com',
        description: 'The email of the user.',
      }),
    ),
    attributes: t.Optional(
      t.Object(
        {},
        {
          example: { plan_type: 'Pro', subscription_status: 'active' },
          description:
            'A hash of attributes associated with the user.\nAttributes can be used by Fin to target content and responses.\nLimit to 10 attributes.\n',
        },
      ),
    ),
  },
  {
    title: 'Fin Agent User',
    description: 'A user object representing the user in a Fin Agent conversation.',
  },
)

export const FinAgentAttachmentSchema = t.Object(
  {
    type: t.UnionEnum(['url', 'file'], {
      example: 'url',
      description: 'The type of attachment.',
      default: undefined,
    }),
    url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com/document.pdf',
        description:
          "The URL of the attachment. Required when type is 'url'. Must be publicly accessible.",
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'screenshot.png',
        description: "The name of the file. Required when type is 'file'.",
      }),
    ),
    content_type: t.Optional(
      t.String({
        example: 'image/png',
        description: "The MIME type of the file. Required when type is 'file'.",
      }),
    ),
    data: t.Optional(
      t.String({
        format: 'byte',
        example: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk...',
        description: "Base64-encoded file data. Required when type is 'file'.",
      }),
    ),
  },
  {
    title: 'Fin Agent Attachment',
    description:
      'An attachment object representing a file or URL attachment included with a message.\nAttachments can be used to provide additional context to Fin.\nMaximum of 10 attachments per request.\n',
  },
)

export const FinAgentConversationMetadataSchema = t.Object(
  {
    history: t.Optional(
      t.Array(FinAgentMessageSchema, {
        maxItems: 10,
        description:
          'An array of previous messages in the conversation before Fin is initialized.\nThis data provides context to Fin and helps generate a better answer.\nLimit to the last 10 messages.\nOnly `user` and `agent` authors are accepted. If any item is invalid, for example it has no `timestamp` or `timestamp_ms`, or has another author, the whole history is ignored.\n',
      }),
    ),
    attributes: t.Optional(
      t.Object(
        {},
        {
          maxProperties: 20,
          example: { priority_level: 'high', department: 'sales' },
          description:
            'A hash of attributes associated with the conversation.\nThese attributes can be used by Fin to provide more contextual responses.\nLimit to 20 attributes.\n',
        },
      ),
    ),
  },
  {
    title: 'Fin Agent Conversation Metadata',
    description: 'Metadata about the conversation, including history and attributes.',
  },
)

export const FinAgentAttributeErrorsSchema = t.Object(
  {
    user: t.Optional(
      t.Object(
        {
          attributes: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { invalid_attr: "User attribute 'invalid_attr' does not exist" },
              description: 'Map of user attribute names to error messages.',
            }),
          ),
        },
        { description: 'User-related attribute errors.' },
      ),
    ),
    conversation: t.Optional(
      t.Object(
        {
          attributes: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { bad_attr: "Conversation attribute 'bad_attr' does not exist" },
              description: 'Map of conversation attribute names to error messages.',
            }),
          ),
        },
        { description: 'Conversation-related attribute errors.' },
      ),
    ),
  },
  {
    title: 'Fin Agent Attribute Errors',
    description: 'Contains error details if any user or conversation attribute updates failed.',
  },
)

export const FinAgentStatusUpdatedEventSchema = t.Object(
  {
    event_name: t.Literal('fin_status_updated', {
      example: 'fin_status_updated',
      description: 'The name of the event.',
    }),
    conversation_id: t.String({ example: '123456', description: 'The ID of the conversation.' }),
    user_id: t.String({ example: '7891', description: 'The ID of the user.' }),
    status: t.UnionEnum(['thinking', 'awaiting_user_reply', 'escalated', 'resolved', 'complete'], {
      example: 'escalated',
      description:
        "Fin's current status.\n- thinking: Fin has started running a procedure. Not sent on every turn\n- awaiting_user_reply: Fin has finished replying and is waiting for the user to respond\n- escalated: The conversation has been escalated to a human\n- resolved: The user's query has been resolved\n- complete: Fin has completed its workflow. When CSAT is enabled a csat_requested event may follow\n",
      default: undefined,
    }),
    reason: t.Optional(
      t.String({
        example: 'Escalation requested via API',
        description:
          'Optional. A human-readable explanation of why the conversation was escalated.\nOnly present when status is \'escalated\'.\n\nWhen you escalate deterministically with `/fin/escalate`, the reason is always\n"Escalation requested via API".\n\nThe following reasons apply to Fin-decided escalations when Fin owns the\nconversation (`/fin/start`, `/fin/procedures/{procedure_id}/run`, and\n`/fin/reply` on a conversation that was started that way). `/fin/ask` can\nreport any of them, because escalation rules still apply and the conversation\ncan still be routed to a team or finish without resolution. On an Ask,\n"Escalation requested by user" normally only follows an escalation rule match.\n- "Escalation requested by user"\n- "Escalation rule: {rule_name}"\n- "Escalation rule matched"\n- "Routed to team"\n- "Conversation finished without resolution"\n\n"Escalation requested by user" is sent whenever Fin decides to hand over, not\nonly when the user asks for a human, for example on a procedure handoff or a\ncustom answer handover. It also follows an escalation rule match, as a second\n`escalated` event after the rule\'s reason. While a procedure is running, every\nescalation Fin decides on reports it.\n',
      }),
    ),
    created_at_ms: t.Date({
      example: '2025-01-24T10:00:00.123Z',
      description: 'The timestamp the event was created at, with millisecond precision.',
    }),
  },
  {
    title: 'Fin Agent Status Updated Event',
    description:
      "Event fired when Fin's status changes during a conversation.\nDelivered via webhooks. Fin will report its status to the client via this event.\n",
  },
)

export const FinAgentRepliedEventSchema = t.Object(
  {
    event_name: t.Literal('fin_replied', {
      example: 'fin_replied',
      description: 'The name of the event.',
    }),
    conversation_id: t.String({ example: '123456', description: 'The ID of the conversation.' }),
    user_id: t.String({ example: '7891', description: 'The ID of the user.' }),
    message: t.Object(
      {
        id: t.Optional(
          t.String({ example: '98765', description: 'A unique identifier for this message.' }),
        ),
        author: t.Literal('fin', {
          example: 'fin',
          description: "The author of the message (always 'fin' for this event).",
        }),
        body: t.String({
          example:
            '<p>You can see your account details by clicking on the <em>Account</em> tab in the top right corner of the screen.</p>',
          description:
            "The body of Fin's response, in the format given by `format` (HTML by default).",
        }),
        format: t.Optional(
          t.UnionEnum(['html', 'markdown'], {
            description:
              'Present only when the request set `response_format` to `markdown`. `markdown` when Fin converted the reply to Markdown, or `html` if it could not convert the reply and sent HTML instead. When absent, `body` is HTML.',
            default: undefined,
          }),
        ),
        timestamp_ms: t.Date({
          example: '2025-01-24T09:01:00.456Z',
          description: 'The timestamp the message was created at, with millisecond precision.',
        }),
        sources: t.Optional(
          t.Array(
            t.Object({
              title: t.String({
                example: 'Managing your account',
                description: 'The title of the source.',
              }),
              type: t.UnionEnum(['article', 'external'], {
                example: 'article',
                description: 'Whether the source is an Intercom article or external content.',
                default: undefined,
              }),
              url: t.String({
                example: 'https://www.example.com/help/en/articles/1-managing-your-account',
                description: 'The URL of the source.',
              }),
            }),
            {
              example: [
                {
                  title: 'Managing your account',
                  type: 'article',
                  url: 'https://www.example.com/help/en/articles/1-managing-your-account',
                },
              ],
              description:
                'The content sources Fin used to generate this reply, in the same order as the\n[n] citation markers in the body. Present only when Fin cited content.\n',
            },
          ),
        ),
      },
      { description: "Fin's answer to the user's query." },
    ),
    status: t.UnionEnum(['replying', 'awaiting_user_reply', 'complete'], {
      example: 'replying',
      description:
        "Fin's current status.\n- replying: Intermediate reply part; more parts may follow\n- awaiting_user_reply: Legacy status; instead use the fin_status_updated event with 'awaiting_user_reply', which fires once Fin's reply is done\n- complete: Fin's reply is final and no user reply is expected. Sent for one-shot Ask replies only\n",
      default: undefined,
    }),
    created_at_ms: t.Date({
      example: '2025-01-24T10:00:00.123Z',
      description: 'The timestamp the event was created at, with millisecond precision.',
    }),
  },
  {
    title: 'Fin Agent Replied Event',
    description:
      "Event fired when Fin replies to a user.\nDelivered via webhooks. The content of the response will be contained in the message object.\nIntermediate replies have status 'replying'; a separate fin_status_updated event with 'awaiting_user_reply' fires once Fin's reply is done.\n",
  },
)

export const FinAgentCsatRequestedEventSchema = t.Object(
  {
    event_name: t.Literal('csat_requested', {
      example: 'csat_requested',
      description: 'The name of the event.',
    }),
    conversation_id: t.String({ example: '123456', description: 'The ID of the conversation.' }),
    user_id: t.String({ example: '7891', description: 'The ID of the user.' }),
    csat: t.Object(
      {
        options: t.Array(
          t.Object({
            key: t.UnionEnum(['terrible', 'bad', 'ok', 'good', 'amazing'], {
              example: 'amazing',
              description: "The stable key to send back as 'rating' on POST /fin/csat.",
              default: undefined,
            }),
            emoji: t.String({ example: '🤩', description: 'The emoji representing this rating.' }),
            label: t.String({
              example: 'Amazing',
              description:
                "The human-readable label for this rating, localised to the conversation's\ndetected language. Distinct from 'key' — display the label, but send back\nthe key.\n",
            }),
          }),
          {
            example: [
              { key: 'good', emoji: '😃', label: 'Great' },
              { key: 'amazing', emoji: '🤩', label: 'Amazing' },
            ],
            description: 'The ordered rating options to show the user.',
          },
        ),
      },
      {
        example: {
          options: [
            { key: 'good', emoji: '😃', label: 'Great' },
            { key: 'amazing', emoji: '🤩', label: 'Amazing' },
          ],
        },
        description: 'The rating survey to present to the user.',
      },
    ),
    created_at_ms: t.Date({
      example: '2025-01-24T10:00:00.123Z',
      description: 'The timestamp the event was created at, with millisecond precision.',
    }),
  },
  {
    title: 'Fin Agent CSAT Requested Event',
    description:
      "Event fired when Fin asks the user to rate the conversation.\nDelivered via webhooks. Carries the rating options to present to the user; submit\nthe user's choice with POST /fin/csat. Unlike the reply events it has no message — a\nrating survey is a set of options to choose from, not readable text.\n",
  },
)

export const TeammateReferenceSchema = t.Object(
  {
    type: t.UnionEnum(['admin', 'team', 'bot'], {
      example: 'admin',
      description: 'The type of teammate',
      default: undefined,
    }),
    id: t.Integer({
      maximum: 9007199254740991,
      example: 123,
      description: 'The unique identifier of the teammate',
    }),
    name: t.String({ example: 'Jane Example', description: 'The display name of the teammate' }),
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'jane@example.com',
          description: 'The email address of the teammate (optional for teams/bots)',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Teammate Reference', description: 'A reference to a teammate' },
)

export const HandlingEventSchema = t.Object(
  {
    teammate: TeammateReferenceSchema,
    type: t.UnionEnum(['paused', 'resumed'], {
      example: 'paused',
      description: 'The type of handling event',
      default: undefined,
    }),
    timestamp: t.Date({
      example: '2026-01-09T09:00:00Z',
      description: 'ISO8601 timestamp when the event occurred',
    }),
    reason: t.Optional(
      t.Union([
        t.String({
          example: 'Paused',
          description: 'Optional reason for the event (e.g., "Paused", "Away")',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Handling Event', description: 'A pause or resume event for a conversation' },
)

export const HandlingEventListSchema = t.Object(
  {
    handling_events: t.Optional(
      t.Array(HandlingEventSchema, { description: 'Array of handling events' }),
    ),
  },
  { title: 'Handling Event List', description: 'A list of handling events for a conversation' },
)

export const HitlEventSchema = t.Object(
  {
    hitl_cycle_id: t.Optional(
      t.String({
        example: '3f2a91c4-8e77-4d61-9a2b-0c5d7e1f4a80',
        description:
          'Identifies the consultation this event belongs to. The same on every event of one consultation, so it is not unique per event.',
      }),
    ),
    event_type: t.Optional(
      t.UnionEnum(
        [
          'fin_consultation_started',
          'fin_draft_proposed',
          'fin_teammate_input_received',
          'fin_draft_revised',
          'fin_consultation_finished',
        ],
        { example: 'fin_consultation_started', description: 'What happened.', default: undefined },
      ),
    ),
    conversation_part_id: t.Optional(
      t.Union([
        t.String({
          example: '4471002',
          description: 'The conversation part this event relates to, where one exists.',
        }),
        t.Null(),
      ]),
    ),
    rule_id: t.Optional(
      t.Union([
        t.String({
          example: '88',
          description:
            'The escalation rule that triggered the consultation, as recorded when it began. Null if no rule triggered it.',
        }),
        t.Null(),
      ]),
    ),
    rule_name: t.Optional(
      t.Union([
        t.String({
          example: 'Refunds over $100',
          description:
            "The rule's name as recorded when the consultation began, which may differ from its current name.",
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1767225600,
        description:
          'Unix timestamp for when the event occurred. Approximate on `fin_draft_proposed`.',
      }),
    ),
    data: t.Optional(
      t.Object(
        {
          channel: t.Optional(
            t.UnionEnum(['email', 'chat', 'voice', 'unknown'], {
              example: 'email',
              description: 'The channel the conversation was on when Fin consulted a teammate.',
              default: undefined,
            }),
          ),
          rule_threshold_percent: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 60,
                description: 'The confidence threshold the rule required, as a percentage.',
              }),
              t.Null(),
            ]),
          ),
          confidence_percent: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 42,
                description:
                  'How confident Fin was in its answer, as a percentage. Compare against `rule_threshold_percent`.',
              }),
              t.Null(),
            ]),
          ),
          sharp_ask: t.Optional(
            t.Union([
              t.String({
                example: 'How long do refunds take?',
                description: 'The question Fin put to the teammate.',
              }),
              t.Null(),
            ]),
          ),
          ask_rationale: t.Optional(
            t.Union([
              t.String({
                example: 'No article covers refund timelines.',
                description: 'Why Fin needed to ask.',
              }),
              t.Null(),
            ]),
          ),
          issue_summary: t.Optional(
            t.Union([
              t.String({
                example: 'Customer chasing a refund.',
                description: "Fin's summary of what the customer needs.",
              }),
              t.Null(),
            ]),
          ),
          customer_question: t.Optional(
            t.Union([
              t.String({
                example: 'Where is my refund?',
                description: "The customer's message that prompted the consultation.",
              }),
              t.Null(),
            ]),
          ),
          draft: t.Optional(
            t.Union([
              t.String({
                example: 'Refunds are processed within 30 days.',
                description: 'The reply Fin proposed to the teammate.',
              }),
              t.Null(),
            ]),
          ),
          round_index: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'Which round of teammate feedback this event belongs to, starting at 1.',
            }),
          ),
          teammate_input: t.Optional(
            t.Union([
              t.String({
                example: 'Tell them 5 business days.',
                description: 'The feedback the teammate gave Fin.',
              }),
              t.Null(),
            ]),
          ),
          reviewer_admin_id: t.Optional(
            t.Union([
              t.String({
                example: '4001',
                description:
                  'The teammate involved in this event — who gave the feedback, or who approved the draft or took over.',
              }),
              t.Null(),
            ]),
          ),
          regeneration_outcome: t.Optional(
            t.Union([
              t.String({
                example: 'answer',
                description:
                  'How Fin responded to the feedback. `answer` means it produced a revised draft, and is the only value accompanied by a `fin_draft_revised` event. `no_answer` means it had nothing to send, `failed` that regeneration failed, `consult_teammate` that it asked the teammate again, and `pending` that the consultation ended before Fin responded.',
              }),
              t.Null(),
            ]),
          ),
          revised_draft: t.Optional(
            t.Union([
              t.String({
                example: 'Refunds take 5 business days.',
                description: "The reply Fin produced after the teammate's feedback.",
              }),
              t.Null(),
            ]),
          ),
          outcome: t.Optional(
            t.UnionEnum(
              ['approved', 'taken_over', 'timed_out_sent', 'timed_out_escalated', 'superseded'],
              {
                example: 'approved',
                description: 'How the consultation ended.',
                default: undefined,
              },
            ),
          ),
          approved_draft_type: t.Optional(
            t.Union([
              t.UnionEnum(['original', 'revised'], {
                example: 'revised',
                description:
                  "Whether the teammate approved Fin's original draft or the one it revised after their feedback.",
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          final_draft: t.Optional(
            t.Union([
              t.String({
                example: 'Refunds take 5 business days.',
                description: 'The reply as it stood when the consultation ended.',
              }),
              t.Null(),
            ]),
          ),
          sent_text: t.Optional(
            t.Union([
              t.String({
                example: 'Refunds take 5 business days.',
                description: 'What was sent to the customer. Null when nothing was sent.',
              }),
              t.Null(),
            ]),
          ),
          duration_seconds: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 180,
                description: 'How long the consultation took, in seconds.',
              }),
              t.Null(),
            ]),
          ),
          rounds_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description:
                'How many rounds of teammate feedback the consultation had. Only the ten most recent are returned as events, so this can exceed the number of `fin_teammate_input_received` events.',
            }),
          ),
          payload_truncated: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether any text on this consultation was too long to store in full and was cut.',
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
    title: 'HITL Event',
    description: 'A single event in a Fin human-in-the-loop consultation on a conversation.',
  },
)

export const HitlEventListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object.' }),
    ),
    data: t.Optional(t.Array(HitlEventSchema, { description: 'An array of HITL event objects.' })),
  },
  {
    title: 'HITL Event List',
    description: 'A list of human-in-the-loop events for a conversation, oldest first.',
  },
)

export const SideConversationSummarySchema = t.Object(
  {
    side_conversation_id: t.Optional(
      t.String({ example: '456', description: 'The unique identifier for the side conversation.' }),
    ),
    conversation_parts: t.Optional(
      t.Array(ConversationPartSchema, {
        description: 'The conversation parts (messages) in this side conversation.',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of conversation parts in this side conversation.',
      }),
    ),
  },
  {
    title: 'Side Conversation Summary',
    description: 'A side conversation with its conversation parts.',
  },
)

export const SideConversationListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('side_conversation.list', {
        example: 'side_conversation.list',
        description: 'The type of the response object.',
      }),
    ),
    side_conversations: t.Optional(
      t.Array(SideConversationSummarySchema, {
        description: 'An array of side conversation objects.',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The total number of side conversations.',
      }),
    ),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('pages', { example: 'pages' })),
          page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The current page number.',
            }),
          ),
          per_page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 25,
              description: 'The number of results per page.',
            }),
          ),
          total_pages: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The total number of pages.',
            }),
          ),
        },
        { description: 'Pagination metadata.' },
      ),
    ),
  },
  {
    title: 'Side Conversation List',
    description: 'A paginated list of side conversations for a conversation.',
  },
)

export const HelpCenterSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '123',
        description: 'The unique identifier for the Help Center which is given by Intercom.',
      }),
    ),
    workspace_id: t.Optional(
      t.String({
        example: 'hfi1bx4l',
        description: 'The id of the workspace which the Help Center belongs to.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928359,
        description: 'The time when the Help Center was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1672928610,
        description: 'The time when the Help Center was last updated.',
      }),
    ),
    identifier: t.Optional(
      t.String({
        example: 'intercom',
        description:
          'The identifier of the Help Center. This is used in the URL of the Help Center.',
      }),
    ),
    website_turned_on: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the Help Center is turned on or not. This is controlled in your Help Center settings.',
      }),
    ),
    display_name: t.Optional(
      t.String({
        example: 'Intercom Help Center',
        description: 'The display name of the Help Center only seen by teammates.',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://help.mycompany.com',
        description:
          'The URL for the help center, if you have a custom domain then this will show the URL using the custom domain.',
      }),
    ),
    custom_domain: t.Optional(
      t.Union([
        t.String({
          example: 'help.mycompany.com',
          description: 'Custom domain configured for the help center',
        }),
        t.Null(),
      ]),
    ),
    default: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether this help center is the default for the workspace.',
      }),
    ),
    locales: t.Optional(
      t.Array(t.String(), {
        example: ['en', 'fr'],
        description: 'The locales in which the help center is available.',
      }),
    ),
  },
  { title: 'Help Center', description: 'Help Centers contain collections' },
)

export const HelpCenterListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('list', { example: 'list', description: 'The type of the object - `list`.' }),
    ),
    data: t.Optional(t.Array(HelpCenterSchema, { description: 'An array of Help Center objects' })),
  },
  { title: 'Help Centers', description: 'A list of Help Centers belonging to the App' },
)

export const JobsSchema = t.Object(
  {
    type: t.Optional(t.Literal('job', { description: 'The type of the object' })),
    id: t.String({
      example: '20',
      description: "The id of the job that's currently being processed or has completed.",
    }),
    url: t.Optional(
      t.String({
        example: 'https://api.intercom.io/jobs/status/20',
        description: 'API endpoint URL to check the job status.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['pending', 'success', 'failed'], {
        description: 'The status of the job execution.',
        default: undefined,
      }),
    ),
    resource_type: t.Optional(
      t.String({
        example: 'ticket',
        description: 'The type of resource created during job execution.',
      }),
    ),
    resource_id: t.Optional(
      t.Union([
        t.String({
          example: '123',
          description:
            'The id of the resource created during job execution (e.g. ticket id). Only set once the job has succeeded.',
        }),
        t.Null(),
      ]),
    ),
    resource_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://api.intercom.io/tickets/123',
          description:
            'The url of the resource created during job execution. Use this url to fetch the resource. Only set once the job has succeeded.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Jobs',
    description:
      'Jobs are tasks that are processed asynchronously by the Intercom system after being enqueued via the API. This allows for efficient handling of operations that may take time to complete, such as data imports or exports. You can check the status of your jobs to monitor their progress and ensure they are completed successfully.',
  },
)

export const IpAllowlistSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'ip_allowlist',
        description: "String representing the object's type. Always has the value `ip_allowlist`.",
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the IP allowlist is enabled for the workspace.',
      }),
    ),
    ip_allowlist: t.Optional(
      t.Array(t.String(), {
        example: ['192.168.1.0/24', '10.0.0.1'],
        description:
          'List of allowed IP addresses and/or IP ranges in CIDR notation.\nExamples:\n- Single IP: `192.168.0.1`\n- IP range: `192.168.0.1/24` (allows 192.168.0.0 - 192.168.0.255)\n',
      }),
    ),
  },
  { title: 'IP Allowlist', description: 'IP allowlist settings for the workspace.' },
)

export const IntercomVersionSchema = t.UnionEnum(
  [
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
  ],
  {
    example: '2.17',
    description:
      'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
    default: undefined,
  },
)

export const MacroSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Literal('macro', {
          example: 'macro',
          description: "String representing the object's type. Always has the value `macro`.",
        }),
      ),
      id: t.Optional(
        t.String({ example: '123', description: 'The unique identifier for the macro.' }),
      ),
      name: t.Optional(
        t.String({ example: 'Order Status Update', description: 'The name of the macro.' }),
      ),
      body: t.Optional(
        t.String({
          example: '<p>Hi <attribute key="user.name" default="there"/>, your order is ready!</p>',
          description:
            'The body of the macro in HTML format with placeholders transformed to XML-like format.',
        }),
      ),
      body_text: t.Optional(
        t.String({
          example: 'Hi {{user.name|fallback:"there"}}, your order is ready!',
          description:
            'The plain text version of the macro body with original Intercom placeholder format.',
        }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2025-07-17T11:18:08.000Z',
          description: 'The time the macro was created in ISO 8601 format.',
        }),
      ),
      updated_at: t.Optional(
        t.Date({
          example: '2025-07-17T15:30:24.000Z',
          description: 'The time the macro was last updated in ISO 8601 format.',
        }),
      ),
      visible_to: t.Optional(
        t.UnionEnum(['everyone', 'specific_teams'], {
          example: 'everyone',
          description: 'Who can view this macro.',
          default: undefined,
        }),
      ),
      visible_to_team_ids: t.Optional(
        t.Array(t.String(), {
          example: ['456', '789'],
          description:
            'The team IDs that can view this macro when visible_to is set to specific_teams.',
        }),
      ),
      available_on: t.Optional(
        t.Array(t.UnionEnum(['inbox', 'messenger'], { default: undefined }), {
          example: ['inbox', 'messenger'],
          description: 'Where the macro is available for use.',
        }),
      ),
    },
    {
      title: 'Macro',
      description:
        'A macro is a pre-defined response template (saved reply) that can be used to quickly reply to conversations.',
    },
  ),
  t.Null(),
])

export const MacroListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'Always list' })),
    data: t.Optional(t.Array(MacroSchema, { description: 'The list of macro objects' })),
    pages: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.Literal('pages', { example: 'pages', description: 'The type of pagination' }),
          ),
          per_page: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 50,
              description: 'Number of results per page',
            }),
          ),
          next: t.Optional(
            t.Union([
              t.Object(
                {
                  starting_after: t.Optional(
                    t.String({
                      example: 'WzE3MTk0OTM3NTcuMCwgIjEyMyJd',
                      description:
                        'Base64-encoded cursor containing [updated_at, id] for pagination',
                    }),
                  ),
                },
                { description: 'Cursor for the next page' },
              ),
              t.Null(),
            ]),
          ),
        },
        { description: 'Pagination information' },
      ),
    ),
  },
  {
    title: 'Macro List',
    description: 'A paginated list of macros (saved replies) in the workspace.',
  },
)

export const MergeContactsRequestSchema = t.Object(
  {
    from: t.String({
      example: '5d70dd30de4efd54f42fd526',
      description: 'The unique identifier for the contact to merge away from. Must be a lead.',
    }),
    into: t.String({
      example: '5ba682d23d7cf92bef87bfd4',
      description: 'The unique identifier for the contact to merge into. Must be a user.',
    }),
    skip_duplicate_validation: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
      }),
    ),
  },
  { title: 'Merge contact data', description: 'Merge contact data.' },
)

export const MergeHistoryListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of object.' })),
    data: t.Optional(
      t.Array(MergeHistoryItemSchema, { description: 'An array of merge history entries.' }),
    ),
    next_cursor: t.Optional(
      t.Union([
        t.String({
          example: 'WyIxNjM0NTY3ODkwIl0',
          description:
            'A cursor to pass as the `cursor` query parameter to fetch the next page of results. `null` when there are no more pages.',
        }),
        t.Null(),
      ]),
    ),
    has_more: t.Optional(
      t.Boolean({ example: false, description: 'Whether there are more results to fetch.' }),
    ),
  },
  {
    title: 'Merge History List',
    description: 'A paginated list of merge history entries for a contact.',
  },
)

export const MergePreviewRequestSchema = t.Object(
  {
    from: t.String({
      example: '6762f0d51bb69f9f2193bb7f',
      description: 'The unique identifier for the contact to merge away from (the source contact).',
    }),
    into: t.String({
      example: '6762f0d51bb69f9f2193bb80',
      description:
        'The unique identifier for the contact to merge into (the destination contact). Must have a `role` of `user`.',
    }),
    skip_duplicate_validation: t.Optional(
      t.Boolean({
        description:
          'When `true`, previews the merge even if the contacts don\'t share a common identifier. Must be a JSON boolean; the string `"true"` does not bypass the check. Defaults to false.',
        default: false,
      }),
    ),
    custom_attribute_names: t.Optional(
      t.Array(t.String(), {
        description: 'Custom attribute names to include in the previewed attribute changes.',
      }),
    ),
  },
  { title: 'Merge preview request', description: 'Preview a contact merge.' },
)

export const MergePreviewAttributeChangeSchema = t.Object(
  {
    field: t.Optional(
      t.String({ example: 'name', description: 'The contact field that would change.' }),
    ),
    outcome: t.Optional(
      t.UnionEnum(['adopted', 'discarded', 'merged'], {
        description:
          "How the value is resolved. adopted = the source's value is taken; discarded = the source's value is dropped and the target's kept; merged = the two values are combined.",
        default: undefined,
      }),
    ),
    from_value: t.Optional(t.Unknown()),
    into_value: t.Optional(t.Unknown()),
    new_into_value: t.Optional(t.Unknown()),
  },
  {
    title: 'Merge preview attribute change',
    description: 'A single attribute change on the surviving contact.',
  },
)

export const MergePreviewAttributeChangesSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(MergePreviewAttributeChangeSchema, {
        description:
          'The individual attribute changes. At most 50 custom attribute changes are included; changes to standard fields are always included, so this array can hold more than 50 items. total_count reflects the full number of changes.',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description:
          'The total number of attribute changes detected, which may exceed the number of items in attributes.',
      }),
    ),
  },
  {
    title: 'Merge preview attribute changes',
    description: 'The attribute changes the merge would make to the surviving contact.',
  },
)

export const MergePreviewReassignmentsSchema = t.Object(
  {
    conversations: t.Optional(
      t.Object(
        {
          from: t.Integer({
            maximum: 9007199254740991,
            example: 12,
            description:
              'The number of non-ticket conversations on the lead that would be reassigned to the surviving contact.',
          }),
          into: t.Integer({
            maximum: 9007199254740991,
            example: 5,
            description:
              'The number of non-ticket conversations the surviving contact already has.',
          }),
        },
        {
          description:
            'Distinct non-ticket conversations, counting both conversations the contact owns and conversations it participates in. Tickets are excluded here and reported separately under `tickets`.',
        },
      ),
    ),
    tickets: t.Optional(
      t.Object(
        {
          from: t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description:
              'The number of tickets on the lead that would be reassigned to the surviving contact.',
          }),
          into: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'The number of tickets the surviving contact already has.',
          }),
        },
        {
          description:
            'Tickets, meaning conversations of any ticket type. Counted separately from `conversations` so a single conversation is never counted twice.',
        },
      ),
    ),
    phone_calls: t.Optional(
      t.Object(
        {
          from: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'The number of phone calls on the lead that would be reassigned to the surviving contact.',
          }),
          into: t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'The number of phone calls the surviving contact already has.',
          }),
        },
        { description: 'Phone calls. Present only for phone-lead merges.' },
      ),
    ),
    tags: t.Optional(
      t.Object(
        {
          from: t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description:
              'The number of tags on the lead that would be added to the surviving contact.',
          }),
          into: t.Integer({
            maximum: 9007199254740991,
            example: 4,
            description: 'The number of tags the surviving contact already has.',
          }),
        },
        {
          description: 'Tags. `from` counts only tags the surviving contact does not already have.',
        },
      ),
    ),
    notes: t.Optional(
      t.Object(
        {
          from: t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description:
              'The number of notes on the lead that would be reassigned to the surviving contact.',
          }),
          into: t.Integer({
            maximum: 9007199254740991,
            example: 6,
            description: 'The number of notes the surviving contact already has.',
          }),
        },
        { description: 'Notes attached to the contact.' },
      ),
    ),
  },
  {
    title: 'Merge preview reassignments',
    description:
      'Two counts per object type — `from`, how many are on the lead and would move to the surviving contact, and `into`, how many the surviving contact already has. Only types with reassignments are included, and both counts are always present on a type that is included.',
  },
)

export const MergePreviewSummarySchema = t.Object(
  {
    attribute_changes: t.Optional(MergePreviewAttributeChangesSchema),
    reassignments: t.Optional(MergePreviewReassignmentsSchema),
  },
  {
    title: 'Merge preview summary',
    description: 'A summary of the changes the merge would make to the surviving contact.',
  },
)

export const MergePreviewAllowedSchema = t.Object(
  {
    allowed: t.Optional(t.Literal(true, { description: 'Always true. The merge is allowed.' })),
    summary: t.Optional(MergePreviewSummarySchema),
  },
  { title: 'Merge preview allowed', description: 'Returned when the merge is allowed.' },
)

export const MergePreviewReasonSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'A stable code identifying the reason. Branch on this value.',
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({
        description:
          'A human-readable explanation. Display this to people; do not match on it, as the wording may change.',
      }),
    ),
  },
  { title: 'Merge preview reason', description: 'A reason a merge is not allowed.' },
)

export const MergePreviewBlockedSchema = t.Object(
  {
    allowed: t.Optional(
      t.Literal(false, { description: 'Always false. The merge is not allowed.' }),
    ),
    reasons: t.Optional(
      t.Array(MergePreviewReasonSchema, {
        description: 'One or more reasons the merge is not allowed.',
      }),
    ),
  },
  { title: 'Merge preview not allowed', description: 'Returned when the merge is not allowed.' },
)

export const MergePreviewResponseSchema = t.Union(
  [MergePreviewAllowedSchema, MergePreviewBlockedSchema],
  {
    title: 'Merge preview response',
    description:
      'The result of a merge preview. Either the merge is allowed (with a summary of the changes) or it is not (with reasons).',
  },
)

export const MergeConversationsRequestSchema = t.Object(
  {
    merge_into_conversation_id: t.Integer({
      maximum: 9007199254740991,
      example: 456,
      description: 'The ID of the primary (target) conversation to merge into.',
    }),
  },
  {
    title: 'Merge Conversations Request',
    description: 'Payload to merge a secondary conversation into a primary conversation.',
  },
)

export const MessageSchema = t.Object(
  {
    type: t.String({ example: 'user_message', description: 'The type of the message' }),
    id: t.String({ example: '1488971108', description: 'The id representing the message.' }),
    created_at: t.Integer({
      format: 'date-time',
      maximum: 9007199254740991,
      example: 1667560812,
      description: 'The time the conversation was created.',
    }),
    subject: t.Optional(
      t.String({
        example: 'Greetings',
        description: 'The subject of the message. Only present if message_type: email.',
      }),
    ),
    body: t.String({ example: 'Hello', description: 'The message body, which may contain HTML.' }),
    message_type: t.UnionEnum(['email', 'inapp', 'facebook', 'twitter', 'whatsapp'], {
      example: 'inapp',
      description:
        'The type of message that was sent. Can be email, inapp, facebook, twitter or whatsapp.',
      default: undefined,
    }),
    conversation_id: t.Optional(
      t.String({ example: '64619700005570', description: 'The associated conversation_id' }),
    ),
    owner: t.Optional(AdminSchema),
    template: t.Optional(
      t.String({
        example: 'plain',
        description:
          'The style of the email, such as `plain` or `personal`. Only present when `message_type` is `email`.',
      }),
    ),
    external_id: t.Optional(
      t.String({
        example: 'api:order-1234',
        description:
          'The external identifier of the message, if one was set when the message was created. Only returned for messages started by a contact.',
      }),
    ),
    whatsapp_message_id: t.Optional(
      t.String({
        example: 'wamid.EXAMPLE123',
        description:
          'The id WhatsApp gave the message. Only present for `whatsapp` messages that WhatsApp accepted.',
      }),
    ),
  },
  {
    title: 'Message',
    description:
      'Message are how you reach out to contacts in Intercom. They are created when an admin sends an outbound message to a contact.',
  },
)

export const WhatsappMessageStatusSchema = t.Object(
  {
    conversation_id: t.Optional(
      t.String({ example: '123456789', description: 'ID of the conversation' }),
    ),
    status: t.Optional(
      t.UnionEnum(['sent', 'delivered', 'read', 'failed'], {
        example: 'delivered',
        description: 'Current delivery status of the message',
        default: undefined,
      }),
    ),
    type: t.Optional(t.String({ example: 'broadcast_outbound', description: 'Event type' })),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1734537980,
        description: 'Creation timestamp',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1734538000,
        description: 'Last update timestamp',
      }),
    ),
    template_name: t.Optional(
      t.String({
        example: 'appointment_reminder',
        description: 'Name of the WhatsApp template used',
      }),
    ),
    message_id: t.Optional(
      t.String({ example: 'wamid_abc123', description: 'The WhatsApp message ID' }),
    ),
    error: t.Optional(
      t.Union([
        t.Object(
          {
            message: t.Optional(t.String({ description: 'Error message' })),
            details: t.Optional(t.String({ description: 'Detailed error information' })),
          },
          { description: 'Error details, present only when status is "failed"' },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'The delivery status of a specific WhatsApp message.' },
)

export const WhatsappMessageStatusListSchema = t.Object({
  type: t.Literal('list'),
  ruleset_id: t.String({ description: 'The provided ruleset ID' }),
  pages: t.Object({
    type: t.Literal('pages'),
    per_page: t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    total_pages: t.Integer({ maximum: 9007199254740991, description: 'Total number of pages' }),
    next: t.Optional(
      t.Union([
        t.Object(
          { starting_after: t.Optional(t.String({ description: 'Cursor for the next page' })) },
          { description: 'Information for fetching next page (null if no more pages)' },
        ),
        t.Null(),
      ]),
    ),
  }),
  total_count: t.Integer({ maximum: 9007199254740991, description: 'Total number of events' }),
  events: t.Array(
    t.Object({
      id: t.String({ description: 'Event ID' }),
      conversation_id: t.String({ description: 'ID of the conversation' }),
      status: t.UnionEnum(['sent', 'delivered', 'read', 'failed'], {
        description: 'Current status of the message',
        default: undefined,
      }),
      type: t.Literal('broadcast_outbound', { description: 'Event type' }),
      created_at: t.Integer({ maximum: 9007199254740991, description: 'Creation timestamp' }),
      updated_at: t.Integer({ maximum: 9007199254740991, description: 'Last update timestamp' }),
      whatsapp_message_id: t.String({ description: "WhatsApp's message identifier" }),
      template_name: t.Optional(t.String({ description: 'Name of the WhatsApp template used' })),
    }),
  ),
})

export const NewsfeedAssignmentSchema = t.Object(
  {
    newsfeed_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 198313,
        description: 'The unique identifier for the newsfeed which is given by Intercom.',
      }),
    ),
    published_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'timestamp',
          maximum: 9007199254740991,
          example: 1674917488,
          description:
            'Publish date of the news item on the newsfeed, use this field if you want to set a publish date in the past (e.g. when importing existing news items). On write, this field will be ignored if the news item state is "draft", and a date in the future is rejected with a `400`. Null while the news item isn\'t live.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Newsfeed Assignment', description: 'Assigns a news item to a newsfeed.' },
)

export const NewsItemSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('news-item', { example: 'news-item', description: 'The type of object.' }),
    ),
    id: t.Optional(
      t.String({
        example: '141',
        description: 'The unique identifier for the news item which is given by Intercom.',
      }),
    ),
    workspace_id: t.Optional(
      t.String({
        example: 't74hdn32',
        description: 'The id of the workspace which the news item belongs to.',
      }),
    ),
    title: t.Optional(
      t.String({ example: 'New feature: News Items', description: 'The title of the news item.' }),
    ),
    body: t.Optional(
      t.String({
        example:
          'We are excited to announce the launch of News Items, a new content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
        description: 'The news item body, which may contain HTML.',
      }),
    ),
    sender_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['draft', 'live'], {
        example: 'live',
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        default: undefined,
      }),
    ),
    newsfeed_assignments: t.Optional(
      t.Array(NewsfeedAssignmentSchema, {
        description: 'A list of newsfeed_assignments to assign to the specified newsfeed.',
      }),
    ),
    labels: t.Optional(
      t.Array(t.String({ example: 'Product Update', description: 'The label name.' }), {
        description:
          'Label names displayed to users to categorize the news item, sorted with uppercase letters before lowercase.',
      }),
    ),
    cover_image_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://example.com/cover.jpg',
          description:
            'URL of the image used as cover. Must have .jpg or .png extension. Intercom copies the image you send on write, so the URL returned here is a signed Intercom URL that expires; fetch the news item again for a fresh one.',
        }),
        t.Null(),
      ]),
    ),
    reactions: t.Optional(
      t.Array(t.String({ example: '👍', description: 'The emoji reaction to the news item.' }), {
        description:
          'Ordered list of emoji reactions to the news item. When empty, reactions are disabled. An update that leaves out `reactions` also disables them but leaves this list as it was.',
      }),
    ),
    deliver_silently: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When set to true, the news item will appear in the messenger newsfeed without showing a notification badge.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'timestamp',
        maximum: 9007199254740991,
        example: 1610589632,
        description: 'Timestamp for when the news item was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'timestamp',
        maximum: 9007199254740991,
        example: 1610589632,
        description: 'Timestamp for when the news item was last updated.',
      }),
    ),
    published_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'timestamp',
          maximum: 9007199254740991,
          example: 1610589632,
          description:
            'Timestamp for when the news item last went live. Null if the news item has never been live.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'News Item',
    description:
      'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  },
)

export const NewsItemRequestSchema = t.Object(
  {
    title: t.String({ example: 'Halloween is here!', description: 'The title of the news item.' }),
    body: t.Optional(
      t.String({
        example: '<p>New costumes in store for this spooky season</p>',
        description: 'The news item body, which may contain HTML.',
      }),
    ),
    sender_id: t.Integer({
      maximum: 9007199254740991,
      example: 123,
      description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
    }),
    state: t.Optional(
      t.UnionEnum(['draft', 'live'], {
        example: 'live',
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        default: undefined,
      }),
    ),
    deliver_silently: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
      }),
    ),
    labels: t.Optional(
      t.Array(t.String(), {
        example: ['Product', 'Update', 'New'],
        description: 'Label names displayed to users to categorize the news item.',
      }),
    ),
    cover_image_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com/cover.jpg',
        description:
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
      }),
    ),
    reactions: t.Optional(
      t.Array(t.String(), {
        example: ['😆', '😅'],
        description:
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected. More than five returns a 400, but the news item is still saved as a draft, with no reactions or cover image.',
      }),
    ),
    newsfeed_assignments: t.Optional(
      t.Array(NewsfeedAssignmentSchema, {
        description: 'A list of newsfeed_assignments to assign to the specified newsfeed.',
      }),
    ),
  },
  {
    title: 'Create News Item Request',
    description:
      'A News Item is a content type in Intercom enabling you to announce product updates, company news, promotions, events and more with your customers.',
  },
)

export const UpdateNewsItemRequestSchema = t.Object(
  {
    title: t.Optional(
      t.String({ example: 'Halloween is here!', description: 'The title of the news item.' }),
    ),
    body: t.Optional(
      t.String({
        example: '<p>New costumes in store for this spooky season</p>',
        description: 'The news item body, which may contain HTML.',
      }),
    ),
    sender_id: t.Integer({
      maximum: 9007199254740991,
      example: 123,
      description: 'The id of the sender of the news item. Must be a teammate on the workspace.',
    }),
    state: t.Optional(
      t.UnionEnum(['draft', 'live'], {
        example: 'live',
        description:
          'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
        default: undefined,
      }),
    ),
    deliver_silently: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
      }),
    ),
    labels: t.Optional(
      t.Array(t.String(), {
        example: ['Product', 'Update', 'New'],
        description:
          'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
      }),
    ),
    cover_image_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com/cover.jpg',
        description:
          'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
      }),
    ),
    reactions: t.Optional(
      t.Array(t.String(), {
        example: ['😆', '😅'],
        description:
          'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
      }),
    ),
    newsfeed_assignments: t.Optional(
      t.Array(NewsfeedAssignmentSchema, {
        description:
          'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
      }),
    ),
  },
  {
    title: 'Update News Item Request',
    description:
      'The body of a request that updates an existing news item. Leaving `labels` or `newsfeed_assignments` out clears them, and leaving `reactions` out disables reactions; every other optional field keeps its current value when left out.',
  },
)

export const NewsfeedSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '12312',
        description: 'The unique identifier for the newsfeed which is given by Intercom.',
      }),
    ),
    type: t.Optional(
      t.Literal('newsfeed', { example: 'newsfeed', description: 'The type of object.' }),
    ),
    name: t.Optional(
      t.String({
        example: 'My Newsfeed',
        description:
          'The name of the newsfeed. This name will never be visible to your users. Returned HTML-escaped, for example `&` as `&amp;`. The News Center newsfeed always returns the name `News center newsfeed`.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'timestamp',
        maximum: 9007199254740991,
        example: 1674917488,
        description: 'Timestamp for when the newsfeed was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'timestamp',
        maximum: 9007199254740991,
        example: 1674917488,
        description: 'Timestamp for when the newsfeed was last updated.',
      }),
    ),
  },
  {
    title: 'Newsfeed',
    description:
      'A newsfeed is a collection of news items, targeted to a specific audience.\n\nNewsfeeds currently cannot be edited through the API, please refer to [this article](https://www.intercom.com/help/en/articles/6362267-getting-started-with-news) to set up your newsfeeds in Intercom.\n',
  },
)

export const NoteSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'note',
        description: "String representing the object's type. Always has the value `note`.",
      }),
    ),
    id: t.Optional(t.String({ example: '17495962', description: 'The id of the note.' })),
    created_at: t.Optional(
      t.Integer({
        format: 'timestamp',
        maximum: 9007199254740991,
        example: 1674589321,
        description: 'The time the note was created.',
      }),
    ),
    contact: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.Optional(
              t.String({
                description:
                  "String representing the object's type. Always has the value `contact`.",
              }),
            ),
            id: t.Optional(
              t.String({
                example: '214656d0c743eafcfde7f248',
                description: 'The id of the contact.',
              }),
            ),
          },
          { description: 'Represents the contact that the note was created about.' },
        ),
        t.Null(),
      ]),
    ),
    company: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.Optional(
              t.String({
                description:
                  "String representing the object's type. Always has the value `company`.",
              }),
            ),
            id: t.Optional(
              t.String({
                example: '5f4d3c1c-7b1b-4d7d-a97e-6095715c6632',
                description: 'The id of the company.',
              }),
            ),
          },
          { description: 'Represents the company that the note was created about.' },
        ),
        t.Null(),
      ]),
    ),
    author: t.Optional(t.Union([AdminSchema, t.Null()])),
    body: t.Optional(
      t.String({ example: '<p>Text for the note.</p>', description: 'The body text of the note.' }),
    ),
  },
  {
    title: 'Note',
    description:
      'Notes allow you to annotate and comment on your contacts and companies. A note is attached to either a contact or a company, never both.',
  },
)

export const NoteListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'list',
        description: "String representing the object's type. Always has the value `list`.",
      }),
    ),
    data: t.Optional(t.Array(NoteSchema, { description: 'An array of notes.' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the total number of notes.',
      }),
    ),
    pages: t.Optional(PagesLinkSchema),
  },
  {
    title: 'Paginated Response',
    description:
      'A paginated list of notes associated with a contact or a company. On the last page, `pages.next` is `null`. These lists never send `pages.prev`.',
  },
)

export const OpenConversationRequestSchema = t.Object(
  {
    message_type: t.Literal('open', { example: 'open' }),
    admin_id: t.String({
      example: '5017690',
      description: 'The id of the admin who is performing the action.',
    }),
    assignee_id: t.Optional(
      t.String({
        example: '4324241',
        description:
          'The `id` of the `admin` or `team` to assign the conversation to when it is opened. Set `0` to unassign it, which clears both the teammate and the team assignee.',
      }),
    ),
    skip_notifications: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Option to disable notifications when opening a conversation. Available from API version 2.15.',
      }),
    ),
  },
  {
    title: 'Open Conversation Request',
    description: 'Payload of the request to open a conversation',
  },
)

export const PaginatedResponseSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of object' })),
    pages: t.Optional(PagesLinkSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'A count of the total number of objects.',
      }),
    ),
    data: t.Optional(
      t.Array(t.Union([NewsItemSchema, NewsfeedSchema]), { description: 'An array of Objects' }),
    ),
  },
  { title: 'Paginated Response', description: 'Paginated Response' },
)

export const PhoneSwitchSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Literal('phone_call_redirect', {
          example: 'phone_call_redirect',
          description: '',
          default: 'phone_call_redirect',
        }),
      ),
      url: t.Optional(
        t.String({
          example: 'http://via.intercom.io/msgr/1add3dd1-a75e-4a96-96fd-984d16aba059',
          description:
            'The Messenger link for the phone call redirect, which is also the link sent by SMS to the phone number.',
        }),
      ),
    },
    { title: 'Phone Switch', description: 'Phone Switch Response' },
  ),
  t.Null(),
])

export const RegisterFinVoiceCallRequestSchema = t.Union([
  t.Object(
    {
      phone_number: t.String({
        example: '+1234567890',
        description: 'Phone number in E.164 format for the call',
      }),
      call_id: t.String({
        example: 'call-123-abc',
        description: 'External call identifier from the call provider',
      }),
      source: t.Optional(
        t.UnionEnum(['five9', 'zoom_phone', 'nice_cxone', 'dialpad', 'generic', 'aws_connect'], {
          example: 'aws_connect',
          description:
            'Source of the call. Can be "five9", "zoom_phone", "nice_cxone", "dialpad", "generic", or "aws_connect". Defaults to "aws_connect", and any other value is treated as "aws_connect".',
          default: undefined,
        }),
      ),
      vendor_internal_id: t.Optional(
        t.Union([
          t.String({
            maxLength: 191,
            example: 'vendor-internal-abc-123',
            description:
              "Optional vendor-supplied identifier for linking the Fin Voice session to records in the vendor's own systems. Stored as-is and returned on every lookup. Cannot exceed 191 characters.",
          }),
          t.Null(),
        ]),
      ),
      data: t.Optional(
        t.Union([t.Union([t.Object({}), t.Null()]), t.String({ example: 'abc123' })], {
          example: { key: 'value' },
          description:
            'Customer-defined data about the call, as an object or a string. Stored as sent and returned unchanged in the register and collect responses.',
        }),
      ),
    },
    {
      title: 'Register Fin Voice Call Request Payload',
      description: 'Register a Fin Voice call with Intercom',
    },
  ),
  t.Null(),
])

export const RedactConversationRequestSchema = t.Union([
  t.Object(
    {
      type: t.Literal('conversation_part', {
        example: 'conversation_part',
        description: 'The type of resource being redacted.',
      }),
      conversation_id: t.String({
        example: '19894788788',
        description: 'The id of the conversation.',
      }),
      conversation_part_id: t.String({
        example: '19381789428',
        description: 'The id of the conversation_part.',
      }),
    },
    {
      title: 'Redact Conversation Part Request',
      description: 'Payload of the request to redact a conversation part',
    },
  ),
  t.Object(
    {
      type: t.Literal('source', {
        example: 'source',
        description: 'The type of resource being redacted.',
      }),
      conversation_id: t.String({
        example: '19894788788',
        description: 'The id of the conversation.',
      }),
      source_id: t.String({ example: '19894781231', description: 'The id of the source.' }),
    },
    {
      title: 'Redact Conversation Source Request',
      description: 'Payload of the request to redact a conversation source',
    },
  ),
])

export const ReplyConversationRequestSchema = t.Union([
  ContactReplyConversationRequestSchema,
  AdminReplyConversationRequestSchema,
  BotReplyConversationRequestSchema,
])

export const SearchRequestSchema = t.Object(
  {
    query: t.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: t.Optional(StartingAfterPagingSchema),
    sort: t.Optional(
      t.Object(
        {
          field: t.String({
            example: 'updated_at',
            description:
              "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
          }),
          order: t.Optional(
            t.UnionEnum(['ascending', 'descending'], {
              example: 'descending',
              description: 'The sort order.',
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
  { title: 'Search data', description: 'Search using Intercoms Search APIs.' },
)

export const CompanySearchRequestSchema = t.Object(
  {
    query: t.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
    pagination: t.Optional(StartingAfterPagingSchema),
    sort: t.Optional(
      t.Object(
        {
          field: t.Optional(
            t.String({ example: 'created_at', description: 'The field to sort the results on.' }),
          ),
          order: t.Optional(
            t.UnionEnum(['ascending', 'descending'], {
              example: 'descending',
              description:
                'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
              default: 'descending',
            }),
          ),
        },
        { description: 'An optional object to sort the results by.' },
      ),
    ),
  },
  {
    title: 'Company search request',
    description: "Search for companies using Intercom's Search API.",
  },
)

export const SegmentListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('segment.list', { example: 'segment.list', description: 'The type of the object' }),
    ),
    segments: t.Optional(t.Array(SegmentSchema, { description: 'A list of Segment objects' })),
  },
  {
    title: 'Segment List',
    description: 'This will return a list of Segment Objects. The list is not paginated.',
  },
)

export const SnoozeConversationRequestSchema = t.Object(
  {
    message_type: t.Literal('snoozed', { example: 'snoozed' }),
    admin_id: t.String({
      example: '5017691',
      description: 'The id of the admin who is performing the action.',
    }),
    snoozed_until: t.Integer({
      format: 'timestamp',
      maximum: 9007199254740991,
      example: 1673609604,
      description: 'The time you want the conversation to reopen.',
    }),
  },
  {
    title: 'Snooze Conversation Request',
    description: 'Payload of the request to snooze a conversation',
  },
)

export const TranslationSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Announcements',
        description: 'The localised name of the subscription type.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Offers, product and feature announcements',
        description: 'The localised description of the subscription type.',
      }),
    ),
    locale: t.Optional(
      t.String({
        example: 'en',
        description: 'The two character identifier for the language of the translation object.',
      }),
    ),
  },
  {
    title: 'Translation',
    description: 'A translation object contains the localised details of a subscription type.',
  },
)

export const SubscriptionTypeSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'subscription', description: 'The type of the object - subscription' }),
    ),
    id: t.Optional(
      t.String({
        example: '123456',
        description: 'The unique identifier representing the subscription type.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['live', 'draft', 'archived'], {
        example: 'live',
        description: 'The state of the subscription type.',
        default: undefined,
      }),
    ),
    default_translation: t.Optional(TranslationSchema),
    translations: t.Optional(
      t.Array(TranslationSchema, {
        description:
          'An array of translations objects with the localised version of the subscription type in each available locale within your translation settings.',
      }),
    ),
    consent_type: t.Optional(
      t.UnionEnum(['opt_out', 'opt_in'], {
        example: 'opt_in',
        description: 'Describes the type of consent.',
        default: undefined,
      }),
    ),
    content_types: t.Optional(
      t.Array(t.UnionEnum(['email', 'sms_message'], { example: 'email', default: undefined }), {
        description:
          'The message types that this subscription supports - can contain `email` or `sms_message`.',
      }),
    ),
  },
  {
    title: 'Subscription Types',
    description:
      "A subscription type lets customers easily opt out of non-essential communications without missing what's important to them.",
  },
)

export const SubscriptionTypeListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of the object' })),
    data: t.Optional(
      t.Array(SubscriptionTypeSchema, {
        description: 'A list of subscription type objects associated with the workspace .',
      }),
    ),
  },
  { title: 'Subscription Types', description: 'A list of subscription type objects.' },
)

export const TagCreateResponseSchema = t.Intersect(
  [
    TagBasicSchema,
    t.Object({
      users: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              id: t.Optional(
                t.String({
                  example: '6329e838deab40166d1a53f7',
                  description: 'The Intercom ID of the user.',
                }),
              ),
              tagged: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Whether the user was tagged (true) or untagged (false).',
                }),
              ),
            }),
            { example: [], description: 'The users that were tagged or untagged.' },
          ),
          t.Null(),
        ]),
      ),
      companies: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              id: t.Optional(
                t.String({
                  example: '6329e838deab40166d1a5400',
                  description: 'The Intercom ID of the company.',
                }),
              ),
              tagged: t.Optional(
                t.Boolean({
                  example: true,
                  description: 'Whether the company was tagged (true) or untagged (false).',
                }),
              ),
            }),
            { example: [], description: 'The companies that were tagged or untagged.' },
          ),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Create or Update Tag Response',
    description:
      'The response for creating or updating a tag, including the entities that were tagged or untagged.',
  },
)

export const TagCompanyRequestSchema = t.Object(
  {
    name: t.String({
      maxLength: 191,
      example: 'Independent',
      description:
        'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
    }),
    companies: t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: '531ee472cce572a6ec000006',
            description: 'The Intercom defined id representing the company.',
          }),
        ),
        company_id: t.Optional(
          t.String({
            example: '6',
            description: 'The company id you have defined for the company.',
          }),
        ),
        name: t.Optional(
          t.String({
            example: 'Intercom',
            description:
              'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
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
    title: 'Tag Company Request Payload',
    description: 'You can tag a single company or a list of companies.',
  },
)

export const TagListSchema = t.Object(
  {
    type: t.Optional(t.Literal('list', { example: 'list', description: 'The type of the object' })),
    data: t.Optional(
      t.Array(TagSchema, { description: 'A list of tags objects associated with the workspace .' }),
    ),
  },
  { title: 'Tags', description: 'A list of tags objects in the workspace.' },
)

export const TagMultipleUsersRequestSchema = t.Object(
  {
    name: t.String({
      maxLength: 191,
      example: 'Independent',
      description:
        'The name of the tag, which will be created if not found. Names can be at most 191 characters long.',
    }),
    users: t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: '5f7f0d217289f8d2f4262080',
            description: 'The Intercom defined id representing the user.',
          }),
        ),
        user_id: t.Optional(
          t.String({
            example: '25',
            description:
              'The user id you have defined for the user, used to look it up when `id` is not given.',
          }),
        ),
        email: t.Optional(
          t.String({
            example: 'jane@example.com',
            description:
              'The email address of the user, used to look it up when neither `id` nor `user_id` is given.',
          }),
        ),
        untag: t.Optional(
          t.Boolean({
            example: true,
            description: 'Set to true to remove the tag from this user instead of applying it.',
          }),
        ),
      }),
      {
        description:
          'The id, user_id or email of the user can be passed as input parameters. Users that cannot be found are skipped.',
      },
    ),
  },
  { title: 'Tag Users Request Payload', description: 'You can tag or untag a list of users.' },
)

export const TeamSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'team', description: 'Value is always "team"' })),
    id: t.Optional(t.String({ example: '814865', description: 'The id of the team' })),
    name: t.Optional(t.String({ example: 'Example Team', description: 'The name of the team' })),
    admin_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        example: [493881],
        description: 'The list of admin IDs that are a part of the team.',
      }),
    ),
    admin_priority_level: t.Optional(AdminPriorityLevelSchema),
    assignment_limit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description:
            "The assignment limit for the team. This field is only present when the team's distribution type is load balanced.",
        }),
        t.Null(),
      ]),
    ),
    distribution_method: t.Optional(
      t.Union([
        t.String({
          example: 'round_robin',
          description: 'Describes how assignments are distributed among the team members',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Team', description: 'Teams are groups of admins in Intercom.' },
)

export const TeamListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('team.list', { example: 'team.list', description: 'The type of the object' }),
    ),
    teams: t.Optional(t.Array(TeamSchema, { description: 'A list of team objects' })),
  },
  { title: 'Team List', description: 'This will return a list of team objects for the App.' },
)

export const TicketCustomAttributesSchema = t.Record(
  t.String(),
  t.Union([
    t.Union([t.String(), t.Null()]),
    t.Number(),
    t.Boolean(),
    t.Array(FileAttributeSchema),
    FileAttributeSchema,
  ]),
  {
    example: { _default_title_: 'Found a bug', _default_description_: "The button's not working" },
    title: 'Ticket Attributes',
    description:
      'An object containing the different attributes associated to the ticket as key-value pairs. For the default title and description attributes, the keys are `_default_title_` and `_default_description_`.',
  },
)

export const TicketStateSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({
          example: 'ticket_state',
          description:
            "String representing the object's type. Always has the value `ticket_state`.",
        }),
      ),
      id: t.Optional(t.String({ example: '12', description: 'The id of the ticket state' })),
      category: t.Optional(
        t.UnionEnum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'], {
          example: 'in_progress',
          description: 'The category of the ticket state',
          default: undefined,
        }),
      ),
      internal_label: t.Optional(
        t.String({
          example: 'With Dev Team',
          description:
            'The state the ticket is currently in, in a human readable form - visible in Intercom',
        }),
      ),
      external_label: t.Optional(
        t.String({
          example: 'In Progress',
          description:
            'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
        }),
      ),
    },
    { title: 'Ticket State', description: 'A ticket state, used to define the state of a ticket.' },
  ),
  t.Null(),
])

export const TicketTypeAttributeSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({
          example: 'ticket_type_attribute',
          description:
            "String representing the object's type. Always has the value `ticket_type_attribute`.",
        }),
      ),
      id: t.Optional(
        t.String({ example: '1', description: 'The id representing the ticket type attribute.' }),
      ),
      workspace_id: t.Optional(
        t.String({
          example: 'ecahpwf5',
          description: 'The id of the workspace that the ticket type attribute belongs to.',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'Title', description: 'The name of the ticket type attribute' }),
      ),
      description: t.Optional(
        t.String({
          example: 'Bug title.',
          description: 'The description of the ticket type attribute',
        }),
      ),
      data_type: t.Optional(
        t.String({
          example: 'string',
          description:
            'The type of the data attribute (allowed values: "string list integer decimal boolean datetime files")',
        }),
      ),
      input_options: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              example: { multiline: true },
              description:
                "Input options for the attribute. For a string attribute this holds `multiline` when it was set; for a list attribute it holds the list's options. When the attribute has no input options, this is `null`, or left out of the create and update ticket type attribute responses.",
            },
          ),
          t.Null(),
        ]),
      ),
      order: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The order of the attribute against other attributes',
        }),
      ),
      required_to_create: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the attribute is required or not for teammates.',
          default: false,
        }),
      ),
      required_to_create_for_contacts: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the attribute is required or not for contacts.',
          default: false,
        }),
      ),
      visible_on_create: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the attribute is visible or not to teammates.',
          default: true,
        }),
      ),
      visible_to_contacts: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the attribute is visible or not to contacts.',
          default: true,
        }),
      ),
      default: t.Optional(
        t.Boolean({ example: true, description: 'Whether the attribute is built in or not.' }),
      ),
      ticket_type_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 42,
          description: 'The id of the ticket type that the attribute belongs to.',
        }),
      ),
      archived: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the ticket type attribute is archived or not.',
        }),
      ),
      created_at: t.Optional(
        t.Integer({
          format: 'timestamp',
          maximum: 9007199254740991,
          description: 'The date and time the ticket type attribute was created.',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          format: 'timestamp',
          maximum: 9007199254740991,
          description: 'The date and time the ticket type attribute was last updated.',
        }),
      ),
    },
    {
      title: 'Ticket Type Attribute',
      description:
        'Ticket type attribute, used to define each data field to be captured in a ticket.',
    },
  ),
  t.Null(),
])

export const TicketTypeAttributeListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'list',
        description: "String representing the object's type. Always has the value `list`.",
      }),
    ),
    data: t.Optional(
      t.Array(TicketTypeAttributeSchema, {
        description: 'A list of ticket type attributes associated with a given ticket type.',
      }),
    ),
  },
  {
    title: 'Ticket Type Attributes',
    description: 'A list of attributes associated with a given ticket type.',
  },
)

export const TicketTypeSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({
          example: 'ticket_type',
          description: "String representing the object's type. Always has the value `ticket_type`.",
        }),
      ),
      id: t.Optional(
        t.String({ example: '1295', description: 'The id representing the ticket type.' }),
      ),
      category: t.Optional(
        t.UnionEnum(['Customer', 'Back-office', 'Tracker'], {
          example: 'Customer',
          description: 'Category of the Ticket Type.',
          default: undefined,
        }),
      ),
      name: t.Optional(t.String({ example: 'Bug', description: 'The name of the ticket type' })),
      description: t.Optional(
        t.String({
          example: 'A bug that has been reported.',
          description: 'The description of the ticket type',
        }),
      ),
      icon: t.Optional(t.String({ example: '🐞', description: 'The icon of the ticket type' })),
      workspace_id: t.Optional(
        t.String({
          example: 'ecahpwf5',
          description: 'The id of the workspace that the ticket type belongs to.',
        }),
      ),
      ticket_type_attributes: t.Optional(TicketTypeAttributeListSchema),
      ticket_states: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.String({
                example: 'list',
                description: "String representing the object's type. Always has the value `list`.",
              }),
            ),
            data: t.Optional(
              t.Array(TicketStateSchema, {
                description: 'A list of ticket states associated with a given ticket type.',
              }),
            ),
          },
          {
            title: 'Ticket States',
            description: 'A list of ticket states associated with a given ticket type.',
          },
        ),
      ),
      archived: t.Optional(
        t.Boolean({ example: false, description: 'Whether the ticket type is archived or not.' }),
      ),
      is_internal: t.Optional(
        t.Boolean({
          example: false,
          description:
            '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
        }),
      ),
      created_at: t.Optional(
        t.Integer({
          format: 'timestamp',
          maximum: 9007199254740991,
          description: 'The date and time the ticket type was created.',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          format: 'timestamp',
          maximum: 9007199254740991,
          description: 'The date and time the ticket type was last updated.',
        }),
      ),
    },
    {
      title: 'Ticket Type',
      description: 'A ticket type, used to define the data fields to be captured in a ticket.',
    },
  ),
  t.Null(),
])

export const TicketContactsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('contact.list', { example: 'contact.list', description: 'always contact.list' }),
    ),
    contacts: t.Optional(
      t.Array(ContactReferenceSchema, {
        description: 'The list of contacts affected by this ticket.',
      }),
    ),
  },
  { title: 'Contacts', description: 'The list of contacts affected by a ticket.' },
)

export const TicketPartAuthorSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['admin', 'bot', 'team', 'user'], {
        example: 'admin',
        description: 'The type of the author',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ example: '274', description: 'The id of the author' })),
    name: t.Optional(
      t.Union([t.String({ example: 'Operator', description: 'The name of the author' }), t.Null()]),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'operator+abcd1234@intercom.io',
        description: 'The email of the author',
      }),
    ),
  },
  {
    title: 'Ticket part author',
    description: 'The author that wrote or triggered the part. Can be a bot, admin, team or user.',
  },
)

export const TicketPartSchema = t.Object(
  {
    type: t.Optional(t.String({ example: 'ticket_part', description: 'Always ticket_part' })),
    id: t.Optional(t.String({ example: '3', description: 'The id representing the ticket part.' })),
    part_type: t.Optional(
      t.String({ example: 'comment', description: 'The type of ticket part.' }),
    ),
    body: t.Optional(
      t.Union([
        t.String({
          example: '<p>Okay!</p>',
          description: 'The message body, which may contain HTML.',
        }),
        t.Null(),
      ]),
    ),
    previous_ticket_state: t.Optional(
      t.UnionEnum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'], {
        example: 'submitted',
        description: 'The previous state of the ticket.',
        default: undefined,
      }),
    ),
    ticket_state: t.Optional(
      t.UnionEnum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'], {
        example: 'submitted',
        description: 'The state of the ticket.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the ticket part was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597260,
        description: 'The last time the ticket part was updated.',
      }),
    ),
    assigned_to: t.Optional(ReferenceSchema),
    admin_assignee_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 991268013,
          description:
            'The id of the teammate that this ticket_part assigned the ticket to, or 0 if the part removed the teammate. Null or absent when the part did not change the teammate, including an unassignment that did not name which assignee it cleared. A bot is reported here, because assignment treats anything that is not a team as a teammate.',
        }),
        t.Null(),
      ]),
    ),
    team_assignee_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 5017691,
          description:
            'The id of the team that this ticket_part assigned the ticket to, or 0 if the part removed the team. Null or absent when the part did not change the team, including an unassignment that did not name which assignee it cleared. A part can assign a team and a teammate at the same time, for example when the team uses Round Robin distribution and the teammate is resolved inline. In that case assigned_to reports only the teammate, and these two fields report each assignee separately.',
        }),
        t.Null(),
      ]),
    ),
    author: t.Optional(TicketPartAuthorSchema),
    attachments: t.Optional(
      t.Array(PartAttachmentSchema, {
        title: 'Ticket part attachments',
        description: 'A list of attachments for the part.',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({ example: 'abcd1234', description: 'The external id of the ticket part' }),
        t.Null(),
      ]),
    ),
    redacted: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether or not the ticket part has been redacted.',
      }),
    ),
    app_package_code: t.Optional(
      t.String({
        example: 'text-integration',
        description:
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
      }),
    ),
    translations: t.Optional(
      t.Union([
        t.Object(
          {
            original: t.Optional(
              t.String({
                example: 'en',
                description:
                  'The locale code identifying the language the reply was originally written in.',
              }),
            ),
          },
          {
            additionalProperties: t.String(),
            example: { original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' },
            description:
              'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
          },
        ),
        t.Null(),
      ]),
    ),
    updated_attribute_data: t.Optional(
      t.Union([
        t.Object(
          {
            attribute: t.Object(
              {
                type: t.Literal('attribute', {
                  example: 'attribute',
                  description: "The type of the object. Always 'attribute'.",
                }),
                id: t.String({
                  example: '7',
                  description: 'The unique identifier of the attribute.',
                }),
                label: t.String({
                  example: 'Progress',
                  description: 'The human-readable name of the attribute.',
                }),
              },
              { description: 'Information about the attribute that was updated.' },
            ),
            value: t.Object(
              {
                type: t.Literal('value', {
                  example: 'value',
                  description: "The type of the object. Always 'value'.",
                }),
                id: t.Union([
                  t.Union([
                    t.String({
                      example: 'Fast',
                      description:
                        'The value for text/number/decimal/boolean/date attributes, or the ID of the list option for list attributes.',
                    }),
                    t.Null(),
                  ]),
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    example: [2],
                    description: 'Array of file IDs for file attributes.',
                  }),
                ]),
                label: t.Union([
                  t.String({
                    example: 'Fast',
                    description:
                      'The display value for text/number/decimal/boolean/date/list attributes.',
                  }),
                  t.Array(t.String(), {
                    example: ['photo.png'],
                    description: 'Array of file names for file attributes.',
                  }),
                ]),
              },
              { description: 'The new value of the attribute.' },
            ),
          },
          {
            title: 'Updated Attribute',
            description:
              'The updated attribute data of the ticket part. Only present for attribute update parts.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { title: 'Ticket Part', description: 'A Ticket Part represents a message in the ticket.' },
)

export const TicketPartsSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('ticket_part.list', { example: 'ticket_part.list', description: '' }),
    ),
    ticket_parts: t.Optional(
      t.Array(TicketPartSchema, {
        title: 'Tickt Parts',
        description:
          'A list of Ticket Part objects for each ticket. There is a limit of 500 parts.',
      }),
    ),
    total_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, description: '' })),
  },
  {
    title: 'Ticket Parts',
    description:
      'A list of Ticket Part objects for each note and event in the ticket. There is a limit of 500 parts.',
  },
)

export const TicketSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.Literal('ticket', { example: 'ticket', description: 'Always ticket', default: 'ticket' }),
      ),
      id: t.Optional(
        t.String({
          example: '1295',
          description: 'The unique identifier for the ticket which is given by Intercom.',
        }),
      ),
      ticket_id: t.Optional(
        t.String({
          example: '1390',
          description:
            'The ID of the Ticket used in the Intercom Inbox and Messenger. Do not use ticket_id for API queries.',
        }),
      ),
      category: t.Optional(
        t.UnionEnum(['Customer', 'Back-office', 'Tracker'], {
          example: 'Customer',
          description: 'Category of the Ticket.',
          default: undefined,
        }),
      ),
      channel: t.Optional(
        t.Union([
          t.String({
            example: 'messenger',
            description:
              'The channel the ticket was created through. Defaults to messenger when no channel is specified at creation.',
          }),
          t.Null(),
        ]),
      ),
      ticket_attributes: t.Optional(TicketCustomAttributesSchema),
      ticket_state: t.Optional(TicketStateSchema),
      ticket_type: t.Optional(TicketTypeSchema),
      contacts: t.Optional(TicketContactsSchema),
      admin_assignee_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1295,
          description:
            "The id representing the admin assigned to the ticket. If it's not assigned to an admin it will return 0.",
        }),
      ),
      team_assignee_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1295,
          description:
            "The id representing the team assigned to the ticket. If it's not assigned to a team it will return 0.",
        }),
      ),
      created_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597223,
          description: 'The time the ticket was created as a UTC Unix timestamp.',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description: 'The last time the ticket was updated as a UTC Unix timestamp.',
        }),
      ),
      open: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether or not the ticket is open. If false, the ticket is closed.',
        }),
      ),
      snoozed_until: t.Optional(
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1663597260,
          description:
            'The time the ticket will be snoozed until as a UTC Unix timestamp. If null, the ticket is not currently snoozed.',
        }),
      ),
      linked_objects: t.Optional(LinkedObjectListSchema),
      ticket_parts: t.Optional(TicketPartsSchema),
      is_shared: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether or not the ticket is shared with the customer.',
        }),
      ),
      company_id: t.Optional(
        t.Union([
          t.String({
            example: '531ee472cce572a6ec000006',
            description:
              'The ID of the company the ticket is associated with. Omitted when the ticket has no company.',
          }),
          t.Null(),
        ]),
      ),
      previous_ticket_state_id: t.Optional(
        t.Union([
          t.String({
            example: '7493',
            description:
              'The ID of the previous ticket state from the most recent state change. Returns null if no state change history exists. Useful for tracking state transitions for reporting and compliance.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Ticket', description: 'Tickets are how you track requests from your users.' },
  ),
  t.Null(),
])

export const TicketDeletedSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '5ba682d23d7cf92bef87bfd4',
        description: 'The unique identifier for the ticket.',
      }),
    ),
    object: t.Optional(t.Literal('ticket', { example: 'ticket', description: 'always ticket' })),
    deleted: t.Optional(
      t.Boolean({ example: true, description: 'Whether the ticket is deleted or not.' }),
    ),
  },
  { title: 'Ticket Deleted', description: 'deleted ticket object' },
)

export const TicketListSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('ticket.list', { example: 'ticket.list', description: 'Always ticket.list' }),
    ),
    tickets: t.Optional(t.Array(TicketSchema, { description: 'The list of ticket objects' })),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'A count of the total number of objects.',
      }),
    ),
    pages: t.Optional(CursorPagesSchema),
  },
  { title: 'Ticket List', description: 'Tickets are how you track requests from your users.' },
)

export const TicketReplySchema = t.Object(
  {
    type: t.Optional(
      t.Literal('ticket_part', { example: 'ticket_part', description: 'Always ticket_part' }),
    ),
    id: t.Optional(t.String({ example: '3', description: 'The id representing the part.' })),
    part_type: t.Optional(
      t.UnionEnum(['note', 'comment', 'quick_reply'], {
        example: 'note',
        description: 'Type of the part',
        default: undefined,
      }),
    ),
    body: t.Optional(
      t.Union([
        t.String({
          example: '<p>Okay!</p>',
          description: 'The message body, which may contain HTML.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597223,
        description: 'The time the note was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1663597260,
        description: 'The last time the note was updated.',
      }),
    ),
    author: t.Optional(TicketPartAuthorSchema),
    attachments: t.Optional(
      t.Array(PartAttachmentSchema, {
        title: 'Ticket part attachments',
        description: 'A list of attachments for the part.',
      }),
    ),
    redacted: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether or not the ticket part has been redacted.',
      }),
    ),
    app_package_code: t.Optional(
      t.String({
        example: 'text-integration',
        description:
          "The app package code if this part was created via API. Note this field won't show if the part was not created via API.",
      }),
    ),
    translations: t.Optional(
      t.Union([
        t.Object(
          {
            original: t.Optional(
              t.String({
                example: 'en',
                description:
                  'The locale code identifying the language the reply was originally written in.',
              }),
            ),
          },
          {
            additionalProperties: t.String(),
            example: { original: 'en', en: '<p>Hello</p>', fr: '<p>Bonjour</p>' },
            description:
              'A map of the reply text keyed by locale code. Backs the `ticket.admin.replied.translated` webhook topic. `original` holds the locale code the reply was written in, when it is known; every other key holds the reply translated into that locale.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'A Ticket Part representing a note, comment, or quick_reply on a ticket',
    description: 'A Ticket Part representing a note, comment, or quick_reply on a ticket',
  },
)

export const TicketStateDetailedSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({
          example: 'ticket_state',
          description:
            "String representing the object's type. Always has the value `ticket_state`.",
        }),
      ),
      id: t.Optional(t.String({ example: '12', description: 'The id of the ticket state' })),
      category: t.Optional(
        t.UnionEnum(['submitted', 'in_progress', 'waiting_on_customer', 'resolved'], {
          example: 'in_progress',
          description: 'The category of the ticket state',
          default: undefined,
        }),
      ),
      internal_label: t.Optional(
        t.String({
          example: 'With Dev Team',
          description:
            'The state the ticket is currently in, in a human readable form - visible in Intercom',
        }),
      ),
      external_label: t.Optional(
        t.String({
          example: 'In Progress',
          description:
            'The state the ticket is currently in, in a human readable form - visible to customers, in the messenger, email and tickets portal.',
        }),
      ),
      archived: t.Optional(
        t.Boolean({ example: false, description: 'Whether the ticket state is archived' }),
      ),
      ticket_types: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.String({
                example: 'list',
                description: "String representing the object's type. Always has the value `list`.",
              }),
            ),
            data: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(
                    t.String({
                      example: 'ticket_type',
                      description:
                        "String representing the object's type. Always has the value `ticket_type`.",
                    }),
                  ),
                  id: t.Optional(
                    t.String({
                      example: '1295',
                      description: 'The id representing the ticket type.',
                    }),
                  ),
                  name: t.Optional(
                    t.String({ example: 'Bug', description: 'The name of the ticket type' }),
                  ),
                  description: t.Optional(
                    t.String({
                      example: 'A bug that has been reported.',
                      description: 'The description of the ticket type',
                    }),
                  ),
                  icon: t.Optional(
                    t.String({ example: '🐞', description: 'The icon of the ticket type' }),
                  ),
                  archived: t.Optional(
                    t.Boolean({
                      example: false,
                      description: 'Whether the ticket type is archived or not.',
                    }),
                  ),
                  is_internal: t.Optional(
                    t.Boolean({
                      example: false,
                      description:
                        '`true` if tickets of this type are internal only and can never be shared with customers; `false` if they are, or can be, shared.',
                    }),
                  ),
                  category: t.Optional(
                    t.UnionEnum(['Customer', 'Back-office', 'Tracker'], {
                      example: 'Customer',
                      description: 'Category of the Ticket Type.',
                      default: undefined,
                    }),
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
    { title: 'Ticket State', description: 'A ticket state, used to define the state of a ticket.' },
  ),
  t.Null(),
])

export const TicketStateListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'list',
        description: "String representing the object's type. Always has the value `list`.",
      }),
    ),
    data: t.Optional(
      t.Array(TicketStateDetailedSchema, {
        description: 'A list of ticket states associated with a given ticket type.',
      }),
    ),
  },
  {
    title: 'Ticket States',
    description: 'A list of ticket states associated with a given ticket type.',
  },
)

export const TicketTypeListSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        example: 'list',
        description: "String representing the object's type. Always has the value `list`.",
      }),
    ),
    data: t.Optional(
      t.Array(TicketTypeSchema, {
        description: 'A list of ticket_types associated with a given workspace.',
      }),
    ),
  },
  {
    title: 'Ticket Types',
    description: 'A list of ticket types associated with a given workspace.',
  },
)

export const UntagCompanyRequestSchema = t.Object(
  {
    name: t.String({
      maxLength: 191,
      example: 'Independent',
      description:
        'The name of the tag which will be untagged from the company. Names can be at most 191 characters long.',
    }),
    companies: t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: '531ee472cce572a6ec000006',
            description: 'The Intercom defined id representing the company.',
          }),
        ),
        company_id: t.Optional(
          t.String({
            example: '6',
            description: 'The company id you have defined for the company.',
          }),
        ),
        name: t.Optional(
          t.String({
            example: 'Intercom',
            description:
              'The name of the company, used to look it up when neither `id` nor `company_id` is given.',
          }),
        ),
        untag: t.Boolean({ example: true, description: 'Always set to true' }),
      }),
      {
        description:
          'The id, company_id or name of the company can be passed as input parameters. Companies that cannot be found are skipped.',
      },
    ),
  },
  {
    title: 'Untag Company Request Payload',
    description: 'You can tag a single company or a list of companies.',
  },
)

export const UpdateAudienceRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Enterprise Accounts', description: 'The name of the audience.' }),
    ),
    predicates: t.Optional(
      t.Array(PredicateSchema, {
        example: [
          {
            attribute: 'custom_attributes.plan',
            type: 'string',
            comparison: 'eq',
            value: 'enterprise',
          },
        ],
        description: 'The predicates that define which contacts belong to the audience.',
      }),
    ),
    role_predicates: t.Optional(
      t.Array(PredicateSchema, {
        example: [
          {
            attribute: 'role',
            type: 'role',
            comparison: 'in',
            value: ['user_role', 'contact_role', 'visitor_role'],
          },
        ],
        description:
          'Role-based predicates that further filter audience membership by contact role.',
      }),
    ),
  },
  {
    title: 'Update Audience Request',
    description:
      'The request payload for updating an audience. All fields are optional — only provided fields will be updated.',
  },
)

export const PublishArticleDraftRequestSchema = t.Union([
  t.Object(
    {
      locales: t.Optional(
        t.Array(t.String(), {
          example: ['en', 'fr'],
          description:
            'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
        }),
      ),
      author_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1295,
          description:
            'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
        }),
      ),
    },
    {
      title: 'Publish Article Draft Request Payload',
      description:
        "Optional body for publishing a staged article draft. On a single-language\nworkspace the body can be omitted. On a multilingual workspace, `locales`\nis required and lists which locales' drafts to publish.\n",
    },
  ),
  t.Null(),
])

export const UpdateArticleRequestSchema = t.Union([
  t.Object(
    {
      title: t.Optional(
        t.String({
          example: 'Thanks for everything',
          description:
            "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        }),
      ),
      description: t.Optional(
        t.String({
          example: 'Description of the Article',
          description:
            "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        }),
      ),
      body: t.Optional(
        t.String({
          example: '<p>This is the body in html</p>',
          description:
            "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        }),
      ),
      body_markdown: t.Optional(
        t.String({
          example: '## Updated heading\n\nNew content.\n',
          description:
            "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        }),
      ),
      author_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1295,
          description:
            "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        }),
      ),
      state: t.Optional(
        t.UnionEnum(['published', 'draft'], {
          example: 'draft',
          description:
            "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
          default: undefined,
        }),
      ),
      parent_id: t.Optional(
        t.Union([
          t.String({
            example: '18',
            description:
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
          }),
          t.Null(),
        ]),
      ),
      parent_ids: t.Optional(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [18, 19],
          description:
            'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
        }),
      ),
      translated_content: t.Optional(ArticleTranslatedContentSchema),
      folder_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 6,
            description:
              'The ID of the folder to place this article in, or null to remove it from its folder.',
          }),
          t.Null(),
        ]),
      ),
      audience_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2],
            description:
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
          }),
          t.Null(),
        ]),
      ),
      ai_chatbot_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        }),
      ),
      ai_copilot_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        }),
      ),
      ai_sales_agent_availability: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        }),
      ),
      scheduled_publish_at: t.Optional(
        t.Union([
          t.Date({
            example: '2026-12-31T09:00:00Z',
            description:
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          }),
          t.Null(),
        ]),
      ),
      scheduled_unpublish_at: t.Optional(
        t.Union([
          t.Date({
            example: '2026-12-31T17:00:00Z',
            description:
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'Update Article Request Payload', description: 'You can Update an Article' },
  ),
  t.Null(),
])

export const UpdateInternalArticleRequestSchema = t.Union([
  t.Object(
    {
      title: t.Optional(
        t.String({ example: 'Thanks for everything', description: 'The title of the article.' }),
      ),
      body: t.Optional(
        t.String({
          description:
            'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
        }),
      ),
      body_markdown: t.Optional(
        t.String({
          example: '## Updated\n\nNew content.\n',
          description:
            'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
        }),
      ),
      json_blocks: t.Optional(
        t.Array(t.Object({}), {
          description:
            'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
        }),
      ),
      locale: t.Optional(
        t.String({
          example: 'en',
          description: 'The locale of the article. If omitted, the existing locale is kept.',
        }),
      ),
      author_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1295,
          description: 'The id of the author of the article.',
        }),
      ),
      owner_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1295,
          description: 'The id of the author of the article.',
        }),
      ),
      folder_id: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 6,
            description:
              'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
          }),
          t.Null(),
        ]),
      ),
      audience_ids: t.Optional(
        t.Union([
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2],
            description:
              'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
          }),
          t.Null(),
        ]),
      ),
      ai_chatbot_availability: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the internal article should be available for AI Chatbot (Fin).',
        }),
      ),
      ai_copilot_availability: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the internal article should be available for AI Copilot.',
        }),
      ),
      ai_sales_agent_availability: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether the internal article should be available for AI Sales Agent.',
        }),
      ),
    },
    {
      title: 'Update Internal Article Request Payload',
      description: 'You can Update an Internal Article',
    },
  ),
  t.Null(),
])

export const UpdateCollectionRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'collection 51',
        description:
          "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'English description',
        description:
          "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
      }),
    ),
    icon: t.Optional(
      t.String({
        example: 'book-bookmark',
        description:
          "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
      }),
    ),
    translated_content: t.Optional(GroupTranslatedContentSchema),
    parent_id: t.Optional(
      t.Union([
        t.String({
          example: '6871118',
          description:
            'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
        }),
        t.Null(),
      ]),
    ),
    help_center_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 123,
          description:
            "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Update Collection Request Payload', description: 'You can update a collection' },
)

export const UpdateContactRequestSchema = t.Object(
  {
    role: t.Optional(
      t.String({
        description:
          "The role of the contact, either `user` or `lead`. Any other value is ignored. A user can't be changed to a lead; sending `lead` for a user returns a `400` error.",
      }),
    ),
    external_id: t.Optional(
      t.String({ description: 'A unique identifier for the contact which is given to Intercom' }),
    ),
    email: t.Optional(t.String({ example: 'jdoe@example.com', description: 'The contacts email' })),
    email_verified: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            "Whether the contact has proved they own this email address, for example through a confirmation link or one-time code you sent. Send it together with `email`. `email_verified` without `email` is rejected.\n\nChanging a contact's email resets it to not verified. Intercom reuses leads with a verified email when an inbound email, conversation or ticket matches the address.",
        }),
        t.Null(),
      ]),
    ),
    phone: t.Optional(
      t.Union([
        t.String({ example: '+353871234567', description: 'The contacts phone' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([t.String({ example: 'John Doe', description: 'The contacts name' }), t.Null()]),
    ),
    avatar: t.Optional(
      t.Union([
        t.String({
          example: 'https://www.example.com/avatar_image.jpg',
          description: 'An image URL containing the avatar of a contact',
        }),
        t.Null(),
      ]),
    ),
    signed_up_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            '(Unix timestamp in seconds) The time specified for when a contact signed up.',
        }),
        t.Null(),
      ]),
    ),
    last_seen_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'date-time',
          maximum: 9007199254740991,
          example: 1571672154,
          description:
            '(Unix timestamp in seconds) The time when the contact was last seen (either where the Intercom Messenger was installed or when specified manually).',
        }),
        t.Null(),
      ]),
    ),
    owner_id: t.Optional(
      t.Union([
        t.String({
          example: '321',
          description: 'The id of an admin that has been assigned account ownership of the contact',
        }),
        t.Null(),
      ]),
    ),
    unsubscribed_from_emails: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description: 'Whether the contact is unsubscribed from emails',
        }),
        t.Null(),
      ]),
    ),
    sms_consent: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the contact has consented to receive SMS messages.',
      }),
    ),
    unsubscribed_from_sms: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the contact is unsubscribed from SMS messages.',
      }),
    ),
    language_override: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'A preferred language setting for the contact, used by the Intercom Messenger even if their browser settings change.',
        }),
        t.Null(),
      ]),
    ),
    custom_attributes: t.Optional(
      t.Union([
        t.Object({}, { description: 'The custom attributes which are set for the contact' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Update Contact Request Payload', description: 'You can update a contact' },
)

export const UpdateContentImportSourceRequestSchema = t.Object(
  {
    sync_behavior: t.UnionEnum(['api', 'automatic', 'manual'], {
      example: 'api',
      description:
        'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
      default: undefined,
    }),
    status: t.Optional(
      t.UnionEnum(['active', 'deactivated'], {
        example: 'active',
        description: 'The status of the content import source.',
        default: 'active',
      }),
    ),
    url: t.String({
      example: 'https://help.example.com',
      description:
        'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
    }),
    audience_ids: t.Optional(
      t.Union([
        t.Union(
          [
            t.Integer({ maximum: 9007199254740991 }),
            t.Array(t.Integer({ maximum: 9007199254740991 })),
          ],
          {
            example: [5678],
            description:
              'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
          },
        ),
        t.Null(),
      ]),
    ),
    apply_audience_to_existing_content: t.Optional(
      t.Boolean({
        example: false,
        description:
          'When true, the audience will be applied to all existing external pages belonging to this content import source.',
        default: false,
      }),
    ),
  },
  {
    title: 'Update Content Import Source Payload',
    description: 'You can modify a Content Import Source of your Fin Content Library.',
  },
)

export const UpdateConversationRequestSchema = t.Object(
  {
    read: t.Optional(
      t.Boolean({ example: true, description: 'Mark a conversation as read within Intercom.' }),
    ),
    title: t.Optional(
      t.String({
        example: 'Conversation Title',
        description: 'The title given to the conversation',
      }),
    ),
    custom_attributes: t.Optional(CustomAttributesRequestSchema),
    company_id: t.Optional(
      t.String({
        example: '5f4d3c1c-7b1b-4d7d-a97e-6095715c6632',
        description:
          'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
      }),
    ),
  },
  {
    title: 'Update Conversation Request',
    description: 'Payload of the request to update a conversation',
  },
)

export const UpdateDataAttributeRequestSchema = t.Union(
  [
    t.Object(
      {
        options: t.Array(t.Object({ value: t.Optional(t.String()) }), {
          example: [{ value: '1-10' }, { value: '11-50' }],
          description:
            'Array of objects representing the options of the list, with `value` as the key and the option as the value. At least two options are required.',
        }),
      },
      { title: 'list attribute' },
    ),
    t.Unknown(),
  ],
  { title: 'Update Data Attribute Request', description: '' },
)

export const UpdateExternalPageRequestSchema = t.Object(
  {
    title: t.String({
      example: 'Getting started with...',
      description: 'The title of the external page.',
    }),
    html: t.String({
      example: '<p>Hello world!</p>',
      description: 'The body of the external page in HTML.',
    }),
    url: t.Optional(
      t.String({
        example: 'https://help.example.com/en/articles/1234-getting-started',
        description:
          "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
      }),
    ),
    ai_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the external page should be used to answer questions by AI Agent.',
      }),
    ),
    ai_copilot_availability: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the external page should be used to answer questions by AI Copilot.',
      }),
    ),
    ai_sales_agent_availability: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the external page should be used to answer questions by AI Sales Agent.',
      }),
    ),
    locale: t.String({
      example: 'en',
      description:
        'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
    }),
    source_id: t.Integer({
      maximum: 9007199254740991,
      example: 1234,
      description:
        'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
    }),
    external_id: t.String({
      example: '5678',
      description:
        'The identifier for the external page which was given by the source. Must be unique for the source.',
    }),
    audience_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          example: [1, 2],
          description:
            'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Update External Page Payload',
    description: 'You can update an External Page in your Fin Content Library.',
  },
)

export const UpdateTicketRequestSchema = t.Object(
  {
    ticket_attributes: t.Optional(
      t.Object(
        {},
        {
          example: { _default_title_: 'example', _default_description_: 'having a problem' },
          description: 'The attributes set on the ticket.',
        },
      ),
    ),
    ticket_state_id: t.Optional(
      t.String({
        example: '123',
        description: 'The ID of the ticket state associated with the ticket type.',
      }),
    ),
    company_id: t.Optional(
      t.String({
        example: '5f4d3c1c-7b1b-4d7d-a97e-6095715c6632',
        description:
          'The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
      }),
    ),
    open: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specify if a ticket is open. Set to false to close a ticket. Closing a ticket will also unsnooze it.',
      }),
    ),
    is_shared: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Set to `true` to share a ticket with the customer. Only a ticket that isn't shared yet can be shared: a Back-office ticket, of a ticket type that isn't internal, that is linked to a conversation with no other shared linked ticket. Sending `false`, or `true` for a ticket that is already shared (Customer tickets are shared by default) or can't be shared (Tracker tickets), returns a `400`.",
      }),
    ),
    snoozed_until: t.Optional(
      t.Integer({
        format: 'timestamp',
        maximum: 9007199254740991,
        example: 1673609604,
        description: 'The time you want the ticket to reopen.',
      }),
    ),
    admin_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description:
          'The ID of the admin performing ticket update. Needed for workflows execution and attributing actions to specific admins.',
      }),
    ),
    assignee_id: t.Optional(
      t.String({
        example: '123',
        description:
          'The ID of the admin or team to which the ticket is assigned. Set this 0 to unassign it.',
      }),
    ),
  },
  { title: 'Update Ticket Request Payload', description: 'You can update a Ticket' },
)

export const UpdateTicketTypeAttributeRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Bug Priority', description: 'The name of the ticket type attribute' }),
    ),
    description: t.Optional(
      t.String({
        example: 'Priority level of the bug',
        description: 'The description of the attribute presented to the teammate or contact',
      }),
    ),
    required_to_create: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
        default: false,
      }),
    ),
    required_to_create_for_contacts: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
        default: false,
      }),
    ),
    visible_on_create: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
        default: true,
      }),
    ),
    visible_to_contacts: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
        default: true,
      }),
    ),
    multiline: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
      }),
    ),
    list_items: t.Optional(
      t.String({
        example: 'Low Priority,Medium Priority,High Priority',
        description:
          'A comma delimited list of items for the attribute value (only applicable to list attributes)',
      }),
    ),
    allow_multiple_values: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
      }),
    ),
  },
  {
    title: 'Update Ticket Type Attribute Request Payload',
    description: 'You can update a Ticket Type Attribute',
  },
)

export const UpdateTicketTypeRequestSchema = t.Union([
  t.Object(
    {
      name: t.Optional(t.String({ example: 'Bug', description: 'The name of the ticket type.' })),
      description: t.Optional(
        t.String({
          example: 'A bug has been occured',
          description: 'The description of the ticket type.',
        }),
      ),
      category: t.Optional(
        t.UnionEnum(['Customer', 'Back-office', 'Tracker'], {
          example: 'Customer',
          description: 'Category of the Ticket Type.',
          default: undefined,
        }),
      ),
      icon: t.Optional(
        t.String({ example: '🐞', description: 'The icon of the ticket type.', default: '🎟️' }),
      ),
      archived: t.Optional(
        t.Boolean({ example: false, description: 'The archived status of the ticket type.' }),
      ),
      is_internal: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
          default: false,
        }),
      ),
    },
    {
      title: 'Update Ticket Type Request Payload',
      description:
        'The request payload for updating a ticket type.\nYou can copy the `icon` property for your ticket type from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
    },
  ),
  t.Null(),
])

export const UpdateVisitorRequestSchema = t.Union([t.Unknown(), t.Unknown()], {
  title: 'Update Visitor Request Payload',
  description: 'Update an existing visitor.',
})

export const VisitorSchema = t.Union([
  t.Object(
    {
      type: t.Optional(
        t.String({ example: 'visitor', description: "Value is 'visitor'", default: 'visitor' }),
      ),
      id: t.Optional(
        t.String({
          example: '530370b477ad7120001d',
          description: 'The Intercom defined id representing the Visitor.',
        }),
      ),
      user_id: t.Optional(
        t.String({
          example: '8a88a590-e1c3-41e2-a502-e0649dbf721c',
          description: 'Automatically generated identifier for the Visitor.',
        }),
      ),
      anonymous: t.Optional(
        t.Boolean({ example: false, description: 'Identifies if this visitor is anonymous.' }),
      ),
      email: t.Optional(
        t.String({
          format: 'email',
          example: 'jane.doe@example.com',
          description: 'The email of the visitor.',
        }),
      ),
      phone: t.Optional(
        t.Union([
          t.String({ example: '555-555-5555', description: 'The phone number of the visitor.' }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({ example: 'Jane Doe', description: 'The name of the visitor.' }),
          t.Null(),
        ]),
      ),
      pseudonym: t.Optional(
        t.Union([
          t.String({
            example: 'Red Duck from Dublin',
            description: 'The pseudonym of the visitor.',
          }),
          t.Null(),
        ]),
      ),
      avatar: t.Optional(
        t.Object({
          type: t.Optional(t.String({ example: 'avatar', description: '', default: 'avatar' })),
          image_url: t.Optional(
            t.Union([
              t.String({
                format: 'uri',
                example: 'https://example.com/avatar.png',
                description: 'This object represents the avatar associated with the visitor.',
              }),
              t.Null(),
            ]),
          ),
        }),
      ),
      app_id: t.Optional(
        t.String({
          example: 'hfi1bx4l',
          description: 'The id of the app the visitor is associated with.',
        }),
      ),
      companies: t.Optional(
        t.Object({
          type: t.Optional(
            t.Literal('company.list', {
              example: 'company.list',
              description: 'The type of the object',
            }),
          ),
          companies: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(
                  t.Literal('company', {
                    example: 'company',
                    description: 'The type of the object',
                  }),
                ),
                company_id: t.Optional(
                  t.Union([
                    t.String({
                      example: '625',
                      description: 'The company id you have defined for the company.',
                    }),
                    t.Null(),
                  ]),
                ),
                id: t.Optional(
                  t.String({
                    example: '531ee472cce572a6ec000006',
                    description: 'The Intercom defined id representing the company.',
                  }),
                ),
                name: t.Optional(
                  t.String({ example: 'Blue Sun', description: 'The name of the company.' }),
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
      location_data: t.Optional(
        t.Object({
          type: t.Optional(
            t.String({ example: 'location_data', description: '', default: 'location_data' }),
          ),
          city_name: t.Optional(
            t.String({ example: 'Dublin', description: 'The city name of the visitor.' }),
          ),
          continent_code: t.Optional(
            t.String({ example: 'EU', description: 'The continent code of the visitor.' }),
          ),
          country_code: t.Optional(
            t.String({ example: 'IRL', description: 'The country code of the visitor.' }),
          ),
          country_name: t.Optional(
            t.String({ example: 'Ireland', description: 'The country name of the visitor.' }),
          ),
          postal_code: t.Optional(
            t.String({ example: 'D02 N960', description: 'The postal code of the visitor.' }),
          ),
          region_name: t.Optional(
            t.String({ example: 'Leinster', description: 'The region name of the visitor.' }),
          ),
          timezone: t.Optional(
            t.String({ example: 'Europe/Dublin', description: 'The timezone of the visitor.' }),
          ),
        }),
      ),
      last_request_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1663597260,
          description: 'The time the Lead last recorded making a request.',
        }),
      ),
      created_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1663597223,
          description: 'The time the Visitor was added to Intercom.',
        }),
      ),
      remote_created_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1663597223,
          description: 'The time the Visitor was added to Intercom.',
        }),
      ),
      signed_up_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1663597223,
          description: 'The time the Visitor signed up for your product.',
        }),
      ),
      updated_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1663597260,
          description: 'The last time the Visitor was updated.',
        }),
      ),
      session_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The number of sessions the Visitor has had.',
        }),
      ),
      social_profiles: t.Optional(
        t.Object({
          type: t.Optional(
            t.Literal('social_profile.list', {
              example: 'social_profile.list',
              description: 'The type of the object',
            }),
          ),
          social_profiles: t.Optional(t.Array(t.String())),
        }),
      ),
      owner_id: t.Optional(
        t.Union([
          t.String({
            example: '5169261',
            description: 'The id of the admin that owns the Visitor.',
          }),
          t.Null(),
        ]),
      ),
      unsubscribed_from_emails: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether the Visitor is unsubscribed from emails.',
        }),
      ),
      marked_email_as_spam: t.Optional(
        t.Boolean({
          example: false,
          description: 'Identifies if this visitor has marked an email as spam.',
        }),
      ),
      has_hard_bounced: t.Optional(
        t.Boolean({
          example: false,
          description: 'Identifies if this visitor has had a hard bounce.',
        }),
      ),
      tags: t.Optional(
        t.Object({
          type: t.Optional(
            t.Literal('tag.list', { example: 'tag.list', description: 'The type of the object' }),
          ),
          tags: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(
                  t.Literal('tag', { example: 'tag', description: 'The type of the object' }),
                ),
                id: t.Optional(t.String({ example: '8482', description: 'The id of the tag.' })),
                name: t.Optional(
                  t.String({ example: 'tag_name', description: 'The name of the tag.' }),
                ),
              }),
            ),
          ),
        }),
      ),
      segments: t.Optional(
        t.Object({
          type: t.Optional(
            t.Literal('segment.list', {
              example: 'segment.list',
              description: 'The type of the object',
            }),
          ),
          segments: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(
                  t.Literal('segment', {
                    example: 'segment',
                    description: 'The type of the object',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    example: '56203d455f71e8285f000020',
                    description: 'The Intercom defined id representing the segment.',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      custom_attributes: t.Optional(
        t.Record(
          t.String(),
          t.Union([
            t.Union([t.String(), t.Null()]),
            t.Integer({ maximum: 9007199254740991 }),
            t.Number(),
            t.Boolean(),
          ]),
          { description: 'The custom attributes you have set on the Visitor.' },
        ),
      ),
      referrer: t.Optional(
        t.Union([
          t.String({
            example: 'https://www.google.com/',
            description: 'The referer of the visitor.',
          }),
          t.Null(),
        ]),
      ),
      utm_campaign: t.Optional(
        t.Union([
          t.String({ example: 'intercom-link', description: 'The utm_campaign of the visitor.' }),
          t.Null(),
        ]),
      ),
      utm_content: t.Optional(
        t.Union([
          t.String({ example: 'banner', description: 'The utm_content of the visitor.' }),
          t.Null(),
        ]),
      ),
      utm_medium: t.Optional(
        t.Union([
          t.String({ example: 'email', description: 'The utm_medium of the visitor.' }),
          t.Null(),
        ]),
      ),
      utm_source: t.Optional(
        t.Union([
          t.String({ example: 'Intercom', description: 'The utm_source of the visitor.' }),
          t.Null(),
        ]),
      ),
      utm_term: t.Optional(
        t.Union([
          t.String({ example: 'messenger', description: 'The utm_term of the visitor.' }),
          t.Null(),
        ]),
      ),
      do_not_track: t.Optional(
        t.Union([
          t.Boolean({
            example: false,
            description: 'Identifies if this visitor has do not track enabled.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      title: 'Visitor',
      description:
        'Visitors are useful for representing anonymous people that have not yet been identified. They usually represent website visitors. Visitors are not visible in Intercom platform. The Visitors resource provides methods to fetch, update, convert and delete.',
    },
  ),
  t.Null(),
])

export const VisitorDeletedObjectSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '530370b477ad7120001d',
        description: 'The unique identifier for the visitor which is given by Intercom.',
      }),
    ),
    type: t.Optional(
      t.Literal('visitor', {
        example: 'visitor',
        description: 'The type of object which was deleted',
      }),
    ),
    user_id: t.Optional(
      t.String({
        example: '8a88a590-e1c3-41e2-a502-e0649dbf721c',
        description: 'Automatically generated identifier for the Visitor.',
      }),
    ),
  },
  { title: 'Visitor Deleted Object', description: 'Response returned when an object is deleted' },
)

export const WorkflowExportSchema = t.Object(
  {
    export_version: t.Optional(
      t.String({ example: '1.0', description: 'The version of the export format.' }),
    ),
    exported_at: t.Optional(
      t.Date({
        example: '2026-01-26T12:00:00Z',
        description: 'The timestamp when the export was generated.',
      }),
    ),
    app_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'The workspace identifier.',
      }),
    ),
    workflow: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '67890',
              description:
                "The unique identifier for the workflow. This is not the ruleset ID that the export endpoint's `id` path parameter expects.",
            }),
          ),
          title: t.Optional(
            t.String({ example: 'My Workflow', description: 'The title of the workflow.' }),
          ),
          description: t.Optional(
            t.Union([
              t.String({
                example: 'A workflow that handles customer inquiries',
                description: 'The description of the workflow.',
              }),
              t.Null(),
            ]),
          ),
          trigger_type: t.Optional(
            t.String({
              example: 'inbound_conversation',
              description: 'The type of trigger that starts this workflow.',
            }),
          ),
          state: t.Optional(
            t.UnionEnum(['live', 'draft', 'paused'], {
              example: 'live',
              description: 'The current state of the workflow.',
              default: undefined,
            }),
          ),
          target_channels: t.Optional(
            t.Array(t.String(), {
              example: ['chat'],
              description: 'The channels this workflow targets.',
            }),
          ),
          preferred_devices: t.Optional(
            t.Array(t.String(), {
              example: ['desktop', 'mobile'],
              description: 'The preferred devices for this workflow.',
            }),
          ),
          created_at: t.Optional(
            t.Date({
              example: '2025-06-15T10:30:00Z',
              description: 'When the workflow was created.',
            }),
          ),
          updated_at: t.Optional(
            t.Date({
              example: '2026-01-20T14:45:00Z',
              description: 'When the workflow was last updated.',
            }),
          ),
          targeting: t.Optional(
            t.Union([
              t.Object({}, { description: 'The targeting rules for this workflow.' }),
              t.Null(),
            ]),
          ),
          snapshot: t.Optional(
            t.Union([
              t.Object(
                {},
                { description: 'The current snapshot of workflow steps and configuration.' },
              ),
              t.Null(),
            ]),
          ),
          attributes: t.Optional(
            t.Array(t.Object({}), { description: 'Custom attributes defined for this workflow.' }),
          ),
          embedded_rules: t.Optional(
            t.Array(t.Object({}), { description: 'Rules embedded within the workflow steps.' }),
          ),
        },
        { description: 'The workflow configuration.' },
      ),
    ),
  },
  {
    title: 'Workflow Export',
    description: 'A workflow export containing the complete workflow configuration.',
  },
)
